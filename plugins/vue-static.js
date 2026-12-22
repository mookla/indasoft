/**
 * vue-static.js - Конвертирует Vue Single-File Components (SFC) в статический HTML.
 * 
 * Поддерживает:
 * - Pug шаблоны (.pug внутри .vue)
 * - Sass/SCSS стили
 * - Вложенные компоненты с передачей props
 * - Обёртку layout
 * - DEV-сервер и production сборку
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'
import pug from 'pug'
import sass from 'sass'
import prettier from 'prettier'
import sirv from 'sirv'
import { parse, compileStyle } from 'vue/compiler-sfc'
import { parseFragment, serialize } from 'parse5'

/**
 * Основной экспортируемый модуль.
 * @param {Object} options - Настройки (globalStyles, layout, pagesDir)
 * @returns {Object} Vite plugin с configureServer и generateBundle
 */
export default function vueStatic(options = {}) {
    const root = process.cwd()

    // Глобальные Sass-файлы для компиляции в global.css
    const globalStyles = options.globalStyles ?? []

    // Папка со страницей (по умолчанию src/pages)
    const pagesDir = path.resolve(
        root,
        options.pagesDir || 'src/pages',
    )

    // Файл layout для обёртки страницы (опционально)
    const layoutFile = options.layout
        ? path.resolve(root, options.layout)
        : null

    // Метаинформация страниц (title, description, head)
    const pageMeta = options.pageMeta ?? {}

    // Хранилища для CSS и JS компонентов
    const css = new Map()
    const js = new Map()

    // Кэш скомпилированных стилей (Sass и scoped CSS)
    const styleCache = new Map()
    const globalStyleCache = new Map()

    // Куда собирается production-сборка (нужно для фильтра watcher'а)
    let outDir = path.resolve(root, 'dist')

    // Компоненты, которым принадлежит CSS (для отслеживания shared components)
    const cssOwners = new Map()

    // Ключи scoped-стилей, которые будут вынесены в общий CSS
    const scopedCss = new Set()

    // Текущие компоненты при рендере страницы (для tracking зависимостей)
    let currentPageComponents = null


    /**
     * Создаёт постоянный идентификатор для scoped-стилей.
     * Используется Vue для генерации data-v-xxx атрибутов.
     * @param {string} filename - Путь к файлу компонента
     * @returns {string} ID в формате data-v-hex8chars
     */
    function scopeId(filename) {
        return (
            'data-v-' +
            createHash('sha1')
                .update(path.relative(root, filename))
                .digest('hex')
                .slice(0, 8)
        )
    }


    /**
     * Убирает общий отступ Sass, сохраняя вложенность.
     * Используется для компактного вывода CSS.
     * @param {string} source - Исходный Sass код
     * @returns {string} Обрезанный CSS код
     */
    function dedent(source) {
        const lines = source
            .replace(/^\r?\n/, '')
            .replace(/\r?\n\s*$/, '')
            .split(/\r?\n/)

        const nonEmptyLines = lines.filter(line => line.trim())

        if (!nonEmptyLines.length) {
            return ''
        }

        // Находим минимальный отступ всех строк
        const minIndent = Math.min(
            ...nonEmptyLines.map(
                line => line.match(/^[\t ]*/)[0].length,
            ),
        )

        // Убираем общий отступ из каждой строки
        return lines
            .map(line => (line.trim() ? line.slice(minIndent) : ''))
            .join('\n')
    }


    /**
     * Собирает абсолютные пути файлов, от которых зависит Sass-компиляция.
     * @param {Object} result - Результат sass.compileString
     * @param {string} filename - Путь к исходному файлу
     * @returns {Set<string>} Зависимости
     */
    function sassDeps(result, filename) {
        const deps = new Set([filename])

        for (const url of result.loadedUrls || []) {
            if (url.protocol === 'file:') {
                deps.add(path.resolve(fileURLToPath(url)))
            }
        }

        return deps
    }


    /**
     * Сбрасывает из кэша стили, зависящие от изменённого файла.
     * @param {string} file - Путь к изменённому файлу
     */
    function invalidateStyles(file) {
        const filename = path.resolve(file)

        for (const [key, entry] of styleCache) {
            if (entry.deps.has(filename)) {
                styleCache.delete(key)
            }
        }

        for (const [key, entry] of globalStyleCache) {
            if (entry.deps.has(filename)) {
                globalStyleCache.delete(key)
            }
        }
    }


    /**
     * Компилирует общие Sass-файлы в один CSS файл.
     * @returns {Promise<string>} Объединённый CSS код
     */
    async function compileGlobalStyles() {
        const results = await Promise.all(
            globalStyles.map(async file => {
                const filename = path.resolve(root, file)
                const cached = globalStyleCache.get(filename)

                if (cached) {
                    return cached.css
                }

                const source = await fs.readFile(filename, 'utf8')

                // Компилируем Sass в CSS с расширенным стилем
                const result = sass.compileString(
                    dedent(source),
                    {
                        syntax: 'indented',
                        style: 'expanded',
                        url: pathToFileURL(filename),
                        loadPaths: [
                            path.resolve(root, 'src/assets/sass'),
                        ],
                    },
                )

                globalStyleCache.set(filename, {
                    css: result.css,
                    deps: sassDeps(result, filename),
                })

                return result.css
            }),
        )

        // Объединяем все глобальные стили с переносами строк
        return results.join('\n')
    }


    /**
     * Преобразует пути src/assets в assets/.
     * Vue использует src/assets/, но в статическом HTML нужен assets/.
     * @param {string} html - HTML контент
     * @returns {string} HTML с нормализованными путями к asset'ам
     */
    function normalizeAssetPaths(html) {
        return html.replace(
            /(["'(])\/?src\/assets\//g,
            '$1assets/',
        )
    }


    /**
     * Позволяет использовать асинхронную функцию в String.replace().
     * Используется для замены компонентов на HTML-разметку.
     * @param {string} source - Исходный текст
     * @param {RegExp} regex - Регулярное выражение для поиска
     * @param {Function} replacer - Асинхронная функция-заменитель
     * @returns {Promise<string>} Заменённый текст
     */
    async function replaceAsync(source, regex, replacer) {
        const matches = [...source.matchAll(regex)]

        let result = ''
        let lastIndex = 0

        for (const match of matches) {
            result += source.slice(lastIndex, match.index)
            // Вызываем асинхронную функцию для замены каждого совпадения
            result += await replacer(...match)
            lastIndex = match.index + match[0].length
        }

        return result + source.slice(lastIndex)
    }


    /**
     * Рекурсивно ищет все .vue файлы в директории.
     * @param {string} dir - Путь к директории для поиска
     * @returns {Promise<string[]>[]} Массив путей к найденным .vue файлам
     */
    async function findPages(dir) {
        const entries = await fs.readdir(dir, {
            withFileTypes: true,
        })

        const files = []

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name)

            if (entry.isDirectory()) {
                // Рекурсивный поиск в поддиректориях
                files.push(...(await findPages(fullPath)))
            } else if (
                entry.isFile() &&
                entry.name.endsWith('.vue')
            ) {
                files.push(fullPath)
            }
        }

        return files.sort()
    }


    /**
     * Добавляет scope ко всем HTML-элементам компонента.
     * Используется parse5 для парсинга и модификации DOM.
     * @param {string} html - HTML контент
     * @param {string} id - ID scope (data-v-xxx)
     * @returns {string} HTML с добавленными scope атрибутами
     */
    function addScope(html, id) {
        const fragment = parseFragment(html)

        function walk(node) {
            if (node.tagName) {
                node.attrs ||= []

                // Добавляем data-v-xxx атрибут только если его нет
                if (!node.attrs.some(attr => attr.name === id)) {
                    node.attrs.push({
                        name: id,
                        value: '',
                    })
                }
            }

            for (const child of node.childNodes || []) {
                walk(child)
            }

            // Рекурсивно обрабатываем текст-контент
            if (node.content) {
                walk(node.content)
            }
        }

        walk(fragment)

        return serialize(fragment)
    }


    /**
     * Добавляет scope родителя только корневым элементам компонента.
     * Используется для вложенных компонентов без scoped стилей.
     * @param {string} html - HTML контент
     * @param {string} id - ID parent scope
     * @returns {string} HTML с добавленными parent scope атрибутами
     */
    function addRootScope(html, id) {
        const fragment = parseFragment(html)

        // Получаем только корневые элементы (не текст-контент)
        const rootElements = fragment.childNodes.filter(
            node => node.tagName,
        )

        for (const element of rootElements) {
            element.attrs ||= []

            // Добавляем parent scope атрибут
            if (!element.attrs.some(attr => attr.name === id)) {
                element.attrs.push({
                    name: id,
                    value: '',
                })
            }
        }

        return serialize(fragment)
    }


    /**
     * Компилирует Vue-компонент в статический HTML.
     * Выполняет 7 шагов обработки компонента:
     * 1. Pug-шаблон
     * 2. Scope стили
     * 3. Сборка script/scriptSetup
     * 4. Поиск импортов компонентов
     * 5. Замена компонентов на HTML
     * 6. Удаление импортов .vue из JS
     * 7. Компиляция стилей компонента
     * 
     * @param {string} filename - Путь к файлу компонента
     * @param {Object} props - Props для передачи компоненту
     * @param {Array<string>} stack - Стек для отслеживания циклических импортов
     * @returns {Promise<string>} Статический HTML компонента
     */
    async function renderComponent(filename, props = {}, stack = []) {
        filename = path.resolve(filename)

        currentPageComponents?.add(filename)

        // Защита от циклических импортов компонентов
        if (stack.includes(filename)) {
            const chain = [...stack, filename]
                .map(file => path.relative(root, file))
                .join(' → ')

            throw new Error(`Circular component import: ${chain}`)
        }

        stack = [...stack, filename]

        // Читаем исходный код компонента
        const source = await fs.readFile(filename, 'utf8')

        // Парсим Vue SFC на descriptor
        const { descriptor, errors } = parse(source, {
            filename,
        })

        if (errors.length) {
            throw errors[0]
        }

        if (!descriptor.template) {
            throw new Error(`Missing template: ${filename}`)
        }

        // 1. Компилируем Pug-шаблон (если используется)
        let html = descriptor.template.content

        if (descriptor.template.lang === 'pug') {
            html = pug.render(html, {
                ...props,
                filename,
            })
        }

        html = normalizeAssetPaths(html)

        // 2. Определяем scoped-стили компонента
        const id = scopeId(filename)

        const hasScopedStyle = descriptor.styles.some(
            style => style.scoped,
        )

        // Scope добавляется до подстановки дочерних компонентов
        if (hasScopedStyle) {
            html = addScope(html, id)
        }

        // 3. Собираем script и script setup в один блок JS
        let script = [
            descriptor.script?.content,
            descriptor.scriptSetup?.content,
        ]
            .filter(Boolean)
            .join('\n')

        // 4. Находим импорты Vue-компонентов из скрипта
        const imports = [
            ...script.matchAll(
                /import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)['"];?/g,
            ),
        ]

        // 5. Заменяем компоненты готовой HTML-разметкой (рекурсивно)
        for (const [, name, importPath] of imports) {
            const childPath = path.resolve(
                path.dirname(filename),
                importPath,
            )

            // Регулярка для поиска тега компонента с его содержимым
            const tag = new RegExp(
                `<${name}\\b[^>]*>(?:[\\s\\S]*?<\\/${name}\\s*>)?`,
                'gi',
            )

            html = await replaceAsync(
                html,
                tag,
                async match => {
                    const fragment = parseFragment(match)

                    // Получаем корневой элемент компонента-дочки
                    const element = fragment.childNodes.find(
                        node => node.tagName,
                    )

                    // Извлекаем props из атрибутов дочернего компонента
                    const childProps = Object.fromEntries(
                        (element?.attrs || []).map(
                            ({ name, value }) => [name, value],
                        ),
                    )

                    // Преобразуем строковые значения 'true'/'false' в булевы
                    for (const [key, value] of Object.entries(childProps)) {
                        if (value === 'true') {
                            childProps[key] = true
                        } else if (value === 'false') {
                            childProps[key] = false
                        }
                    }

                    // Рекурсивно рендерим дочерний компонент
                    const childHtml = await renderComponent(
                        childPath,
                        childProps,
                        stack,
                    )

                    // Добавляем parent scope если у родителя есть scoped стили
                    return hasScopedStyle
                        ? addRootScope(childHtml, id)
                        : childHtml
                },
            )
        }

        // 6. Удаляем импорты .vue из JS (они больше не нужны)
        script = script.replace(
            /^\s*import\s+\w+\s+from\s+['"][^'"]+\.vue['"];?\s*$/gm,
            '',
        )

        if (script.trim()) {
            js.set(filename, script)
        }

        // 7. Компилируем стили компонента (Sass + Vue compiler)
        for (const [index, style] of descriptor.styles.entries()) {
            // Храним CSS с ключом "filename:index"
            const key = `${filename}:${index}`
            const cached = styleCache.get(key)

            if (!cached) {
                let styleSource = style.content
                const deps = new Set([filename])

                // Компиляция Sass стилей
                if (style.lang === 'sass') {
                    const result = sass.compileString(
                        `@use "mixins" as *\n${dedent(styleSource)}`,
                        {
                            syntax: 'indented',
                            style: 'expanded',
                            url: pathToFileURL(filename),
                            loadPaths: [
                                path.resolve(root, 'src/assets/sass'),
                            ],
                        },
                    )

                    styleSource = result.css

                    for (const dep of sassDeps(result, filename)) {
                        deps.add(dep)
                    }
                }

                // Компиляция Vue стилей (scoped/unscooped)
                const result = compileStyle({
                    filename,
                    id,
                    source: styleSource,
                    scoped: style.scoped,
                })

                if (result.errors.length) {
                    throw result.errors[0]
                }

                styleCache.set(key, {
                    code: result.code,
                    deps,
                })
            }

            css.set(key, styleCache.get(key).code)
            cssOwners.set(key, filename)

            // Отмечаем scoped стили для возможного вынесения в общий CSS
            if (style.scoped) {
                scopedCss.add(key)
            }
        }

        return html
    }


    /**
     * Оборачивает HTML страницы в общий layout.
     * @param {string} content - Контент страницы из renderComponent
     * @param {string} pageFilename - Путь к файлу страницы
     * @returns {Promise<string>} HTML с обёрткой layout
     */
    async function renderLayout(content, pageFilename) {
        if (!layoutFile) {
            return content
        }

        // Относительный путь от pagesDir до текущей страницы
        const relativePage = path
            .relative(pagesDir, pageFilename)
            .split(path.sep)
            .join('/')

        const pageName = path.basename(pageFilename)

        // Метаинформация из pageMeta или по умолчанию
        const meta =
            pageMeta[relativePage] ??
            pageMeta[pageName] ??
            {}

        const title =
            meta.title ??
            (pageName === 'index.vue'
                ? 'MySite'
                : `${path.basename(pageFilename, '.vue')} — MySite`)

        // Рендерим layout с передачей контента страницы
        return renderComponent(layoutFile, {
            content,
            title,
            description: meta.description ?? '',
            head: meta.head ?? '',
        })
    }


    // Клиент для dev-режима: обновляет разметку и стили без полной перезагрузки,
    // не затирая изменения DOM, сделанные скриптами (Swiper, GSAP и т.п.).
    const devClientSource = `
import { createHotContext } from '/@vite/client'

const hot = createHotContext('/@vue-static/client')

let running = false
let queued = null

function keyOfNode(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) {
        return null
    }

    if (node.id) {
        return 'id:' + node.id
    }

    const key = node.getAttribute('data-key')
    return key ? 'key:' + key : null
}

function keyOfRecord(record) {
    if (record.type !== Node.ELEMENT_NODE) {
        return null
    }

    const id = record.attrs.get('id')
    if (id) {
        return 'id:' + id
    }

    const key = record.attrs.get('data-key')
    return key ? 'key:' + key : null
}

function makeRecord(node) {
    if (node.nodeType === Node.TEXT_NODE || node.nodeType === Node.COMMENT_NODE) {
        return { type: node.nodeType, node, text: node.nodeValue }
    }

    if (node.nodeType !== Node.ELEMENT_NODE) {
        return { type: node.nodeType, node }
    }

    const attrs = new Map()

    for (const attr of node.attributes) {
        attrs.set(attr.name, attr.value)
    }

    const tag = node.tagName
    const keepText = tag === 'STYLE' || tag === 'SCRIPT'

    return {
        type: Node.ELEMENT_NODE,
        node,
        tag,
        attrs,
        text: keepText ? node.textContent : null,
        children: keepText ? [] : [...node.childNodes].map(makeRecord),
    }
}

let rootRecord = makeRecord(document.documentElement)

function sameType(record, node) {
    if (record.type !== node.nodeType) {
        return false
    }

    return node.nodeType !== Node.ELEMENT_NODE || record.tag === node.tagName
}

function patchAttributes(live, oldAttrs, nextAttrs) {
    for (const name of oldAttrs.keys()) {
        if (!nextAttrs.has(name)) {
            live.removeAttribute(name)
        }
    }

    for (const [name, value] of nextAttrs) {
        if (oldAttrs.get(name) !== value) {
            live.setAttribute(name, value)
        }
    }
}

function patchRecord(record, nextNode) {
    if (!record || !nextNode) {
        return record
    }

    if (!sameType(record, nextNode)) {
        const clone = nextNode.cloneNode(true)
        record.node.replaceWith(clone)
        return makeRecord(clone)
    }

    if (nextNode.nodeType === Node.TEXT_NODE || nextNode.nodeType === Node.COMMENT_NODE) {
        if (record.text !== nextNode.nodeValue) {
            record.node.nodeValue = nextNode.nodeValue
            record.text = nextNode.nodeValue
        }
        return record
    }

    if (nextNode.nodeType !== Node.ELEMENT_NODE) {
        return record
    }

    if (nextNode.tagName === 'SCRIPT') {
        return record
    }

    if (nextNode.tagName === 'STYLE') {
        const nextText = nextNode.textContent
        if (record.text !== nextText) {
            record.node.textContent = nextText
            record.text = nextText
        }
        return record
    }

    const nextAttrs = new Map()

    for (const attr of nextNode.attributes) {
        nextAttrs.set(attr.name, attr.value)
    }

    patchAttributes(record.node, record.attrs, nextAttrs)
    record.attrs = nextAttrs
    patchChildren(record, nextNode)

    return record
}

function patchChildren(record, nextParent) {
    const liveParent = record.node
    const oldChildren = record.children
    const nextChildren = [...nextParent.childNodes]
    const oldByKey = new Map()

    for (const child of oldChildren) {
        const key = keyOfRecord(child)
        if (key) {
            if (!oldByKey.has(key)) {
                oldByKey.set(key, [])
            }
            oldByKey.get(key).push(child)
        }
    }

    const matched = new Set()
    const nextRecords = []

    for (const nextChild of nextChildren) {
        const key = keyOfNode(nextChild)
        let old = null

        if (key && oldByKey.get(key)?.length) {
            old = oldByKey.get(key).shift()
        } else if (key === null) {
            for (const candidate of oldChildren) {
                if (matched.has(candidate) || keyOfRecord(candidate) !== null) {
                    continue
                }

                if (sameType(candidate, nextChild)) {
                    old = candidate
                    break
                }
            }
        }

        if (old) {
            matched.add(old)
            nextRecords.push(patchRecord(old, nextChild))
        } else {
            nextRecords.push(makeRecord(nextChild.cloneNode(true)))
        }
    }

    for (const old of oldChildren) {
        if (!matched.has(old) && old.node.parentNode) {
            old.node.remove()
        }
    }

    let previous = null

    for (let index = 0; index < nextRecords.length; index++) {
        const node = nextRecords[index].node

        if (node.parentNode !== liveParent) {
            let reference = null

            for (let nextIndex = index + 1; nextIndex < nextRecords.length; nextIndex++) {
                const sibling = nextRecords[nextIndex].node

                if (sibling.parentNode === liveParent) {
                    reference = sibling
                    break
                }
            }

            if (reference) {
                liveParent.insertBefore(node, reference)
            } else if (previous && previous.parentNode === liveParent) {
                previous.after(node)
            } else {
                liveParent.insertBefore(node, liveParent.firstChild)
            }
        } else if (
            previous &&
            previous.parentNode === liveParent &&
            (previous.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) === 0
        ) {
            previous.after(node)
        }

        previous = node
    }

    record.children = nextRecords
}

function scriptsSignature(doc) {
    return JSON.stringify(
        [...doc.querySelectorAll('script')]
            .map(script => script.getAttribute('src') || script.textContent.trim())
            .filter(Boolean),
    )
}

async function refresh(info) {
    if (running) {
        queued = info
        return
    }

    running = true

    try {
        const url = new URL(location.href)
        url.searchParams.set('__vue_static', String(Date.now()))

        const response = await fetch(url, {
            headers: { accept: 'text/html' },
            cache: 'no-store',
        })

        if (!response.ok) {
            throw new Error('HTTP ' + response.status)
        }

        const nextDoc = new DOMParser().parseFromString(
            await response.text(),
            'text/html',
        )

        if (scriptsSignature(document) !== scriptsSignature(nextDoc)) {
            location.reload()
            return
        }

        rootRecord = patchRecord(rootRecord, nextDoc.documentElement)

        if (info?.style) {
            for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
                const href = link.getAttribute('href')
                if (href && href.includes('global.css')) {
                    link.setAttribute('href', href.split('?')[0] + '?t=' + Date.now())
                }
            }
        }
    } catch (error) {
        console.error('[vue-static] update failed:', error)
    } finally {
        running = false

        if (queued) {
            const next = queued
            queued = null
            refresh(next)
        }
    }
}

hot.on('vue-static:update', refresh)
`

    const devClientTag = `<script type="module">${devClientSource}</script>`


    /**
     * Создаёт документ или добавляет ресурсы в готовый layout.
     * @param {string} pageHtml - HTML страницы из renderLayout
     * @param {string} styles - Дополнительные стили для страницы
     * @param {boolean} dev - Режим разработки (включает Vite client)
     * @param {string} scripts - Дополнительные скрипты
     * @param {boolean} hasSharedComponentStyles - Есть ли shared CSS
     * @param {boolean} hasSharedComponentScripts - Есть ли shared JS
     * @returns {Promise<string>} Готовый HTML документ
     */
    async function createDocument(
        pageHtml,
        styles = '',
        dev = false,
        scripts = '',
        hasSharedComponentStyles = false,
        hasSharedComponentScripts = false,
    ) {
        const styleTag = styles
            ? `<style>\n${styles}\n</style>`
            : ''

        // Ссылка на shared CSS (если есть)
        const componentStyleTag = hasSharedComponentStyles
            ? '<link rel="stylesheet" href="assets/components.css">'
            : ''

        // В production используем обычные скрипты, чтобы страница
        // работала и при открытии по file:// (module-скрипты режет CORS)
        const scriptType = dev ? ' type="module"' : ''

        // Скрипт для shared JS (если есть)
        const componentScriptTag = hasSharedComponentScripts
            ? `<script${scriptType} src="assets/components.js"></script>`
            : ''

        // Vite client для разработки
        const viteClient = dev
            ? '<script type="module" src="/@vite/client"></script>'
            : ''

        // Дополнительные скрипты страницы
        const scriptTag = scripts
            ? `<script${scriptType}>\n${scripts}\n</script>`
            : ''

        // Проверяем, есть ли у HTML уже структура (doctype, html, head, body)
        const hasLayout =
            layoutFile &&
            /<html(?:\s|>)/i.test(pageHtml) &&
            /<\/head\s*>/i.test(pageHtml) &&
            /<\/body\s*>/i.test(pageHtml)

        let document

        if (hasLayout) {
            // Добавляем ресурсы в head и body для страниц с layout
            const headAssets = [
                '<link rel="stylesheet" href="assets/global.css">',
                componentStyleTag,
                viteClient,
                dev ? devClientTag : '',
                styleTag,
            ]
                .filter(Boolean)
                .join('\n')

            document = pageHtml.replace(
                /<\/head\s*>/i,
                `${headAssets}\n</head>`,
            )

            document = document.replace(
                /<\/body\s*>/i,
                `${componentScriptTag}\n${scriptTag}\n</body>`,
            )
        } else {
            // Старый режим без layout - создаём полный HTML документ
            document = `<!doctype html>
                    <html lang="ru">
                    <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <link rel="stylesheet" href="assets/global.css">
                    ${componentStyleTag}
                    ${viteClient}
                    ${dev ? devClientTag : ''}
                    ${styleTag}
                    </head>
                    <body>
                    ${pageHtml}
                    ${componentScriptTag}
                    ${scriptTag}
                    </body>
                    </html>`
        }

        // Форматируем HTML с prettier (используем табы)
        return prettier.format(document, {
            parser: 'html',
            printWidth: 100,
            tabWidth: 1,
            useTabs: true,
            htmlWhitespaceSensitivity: 'css',
        })
    }


    /**
     * Конфигурация DEV-сервера Vite.
     */
    return {
        name: 'vue-static-sfc',

        enforce: 'pre',

        configResolved(config) {
            outDir = path.resolve(config.root, config.build.outDir)
        },

        // DEV-СЕРВЕР.
        configureServer(server) {
            const updateExtensions =
                /\.(vue|pug|sass|scss|css|js|json)$/

            let updateTimer = null
            const pendingChanges = new Set()

            const scheduleUpdate = file => {
                pendingChanges.add(
                    path.relative(root, file).split(path.sep).join('/'),
                )

                clearTimeout(updateTimer)

                updateTimer = setTimeout(() => {
                    const files = [...pendingChanges]
                    pendingChanges.clear()

                    server.ws.send({
                        type: 'custom',
                        event: 'vue-static:update',
                        data: {
                            files,
                            style: files.some(file =>
                                /\.(sass|scss|css)$/.test(file),
                            ),
                        },
                    })
                }, 50)
            }

            const handleChange = file => {
                if (!file.startsWith(root + path.sep)) {
                    return
                }

                if (!updateExtensions.test(file)) {
                    return
                }

                if (
                    file.startsWith(outDir + path.sep) ||
                    file.includes(`${path.sep}node_modules${path.sep}`) ||
                    file.includes(`${path.sep}.git${path.sep}`)
                ) {
                    return
                }

                invalidateStyles(file)
                scheduleUpdate(file)
            }

            // Слушаем изменения в файловой системе
            server.watcher.on('change', handleChange)
            server.watcher.on('add', handleChange)
            server.watcher.on('unlink', handleChange)

            // Отдаём общий CSS (global.css из src/assets/sass/)
            server.middlewares.use(
                '/assets/global.css',
                async (req, res, next) => {
                    try {
                        const globalCss = await compileGlobalStyles()

                        res.setHeader(
                            'Content-Type',
                            'text/css; charset=utf-8',
                        )
                        res.setHeader('Cache-Control', 'no-store')

                        res.end(globalCss)
                    } catch (error) {
                        next(error)
                    }
                },
            )

            // Раздаём src/assets по URL /assets/
            server.middlewares.use(
                '/assets',
                sirv(path.resolve(root, 'src/assets'), {
                    dev: true,
                    etag: true,
                }),
            )

            // Обрабатываем запросы к страницам
            server.middlewares.use(
                async (req, res, next) => {
                    try {
                        const pathname = decodeURIComponent(
                            (req.url || '/').split('?')[0],
                        )

                        // Преобразуем путь в имя файла .vue
                        const relative =
                            pathname === '/'
                                ? 'index.vue'
                                : `${pathname.replace(/^\/+|\/+$/g, '')}.vue`

                        const filename = path.resolve(
                            pagesDir,
                            relative,
                        )

                        // Проверка: файл должен быть в pagesDir
                        if (
                            filename !== pagesDir &&
                            !filename.startsWith(pagesDir + path.sep)
                        ) {
                            return next()
                        }

                        try {
                            await fs.access(filename)
                        } catch {
                            // Файл не существует - пропускаем запрос
                            return next()
                        }

                        // Очищаем хранилища CSS и JS для новой страницы
                        css.clear()
                        js.clear()

                        const pageContent = await renderComponent(filename)
                        const pageHtml = await renderLayout(
                            pageContent,
                            filename,
                        )

                        const styles = [...css.values()].join('\n')
                        const scripts = [...js.values()].join('\n;\n')

                        res.statusCode = 200
                        res.setHeader(
                            'Content-Type',
                            'text/html; charset=utf-8',
                        )
                        res.setHeader('Cache-Control', 'no-store')

                        res.end(
                            await createDocument(
                                pageHtml,
                                styles,
                                true, // dev mode
                                scripts,
                            ),
                        )
                    } catch (error) {
                        next(error)
                    }
                },
            )
        },

        // PRODUCTION: генерируем отдельный HTML для каждой страницы.
        async generateBundle() {
            const pages = await findPages(pagesDir)
            const renderedPages = []

            // Первый проход: генерируем страницы и собираем зависимости
            for (const page of pages) {
                css.clear()
                js.clear()

                currentPageComponents = new Set()

                const pageContent = await renderComponent(page)
                const pageHtml = await renderLayout(pageContent, page)

                // Путь к выходному HTML файлу
                const relativePath = path.relative(pagesDir, page)

                const outputPath = relativePath
                    .replace(/\.vue$/, '.html')
                    .split(path.sep)
                    .join('/')

                renderedPages.push({
                    page,
                    outputPath,
                    pageHtml,
                    styles: [...css.entries()],
                    scripts: [...js.entries()],
                    components: new Set(currentPageComponents),
                })
            }

            currentPageComponents = null

            // Считаем, на скольких разных страницах используется компонент
            const componentPageCount = new Map()

            for (const renderedPage of renderedPages) {
                for (const filename of renderedPage.components) {
                    componentPageCount.set(
                        filename,
                        (componentPageCount.get(filename) || 0) + 1,
                    )
                }
            }

            // Выделяем компоненты, используемые на нескольких страницах
            const sharedComponents = new Set(
                [...componentPageCount]
                    .filter(([, count]) => count > 1)
                    .map(([filename]) => filename),
            )

            // Собираем скрипты компонентов, используемых на нескольких страницах
            const sharedScripts = new Map()

            for (const renderedPage of renderedPages) {
                for (const [filename, code] of renderedPage.scripts) {
                    if (sharedComponents.has(filename)) {
                        sharedScripts.set(filename, code)
                    }
                }
            }

            // Объединяем скрипты с комментариями об исходных компонентах
            const sharedScript = [...sharedScripts.entries()]
                .map(([filename, code]) => {
                    const component = path.relative(root, filename)

                    return `// Компонент: ${component}\n${code}`
                })
                .join('\n;\n')

            // Выпускаем общий JS только если есть что выносить
            if (sharedScript) {
                this.emitFile({
                    type: 'asset',
                    fileName: 'assets/components.js',
                    source: sharedScript,
                })
            }

            // Собираем scoped-стили компонентов, используемых на нескольких страницах
            const sharedStyles = new Map()

            for (const renderedPage of renderedPages) {
                for (const [key, code] of renderedPage.styles) {
                    const owner = cssOwners.get(key)

                    // Выносим в общий CSS только scoped стили shared компонентов
                    if (scopedCss.has(key) && sharedComponents.has(owner)) {
                        sharedStyles.set(key, code)
                    }
                }
            }

            // Объединяем стили с комментариями об исходных компонентах
            const sharedCss = [...sharedStyles.entries()]
                .map(([key, code]) => {
                    const filename = cssOwners.get(key)
                    const component = path.relative(root, filename)

                    return `/* Компонент: ${component} */\n${code}`
                })
                .join('\n\n')

            // Выпускаем общий CSS только если есть что выносить
            if (sharedCss) {
                this.emitFile({
                    type: 'asset',
                    fileName: 'assets/components.css',
                    source: sharedCss,
                })
            }

            // Второй проход: выпускаем HTML с индивидуальными стилями/скриптами
            for (const renderedPage of renderedPages) {
                // Собираем стили компонентов, не вынесенных в общий CSS
                const pageStyles = renderedPage.styles
                    .filter(([key]) => {
                        const owner = cssOwners.get(key)

                        return !(
                            scopedCss.has(key) &&
                            sharedComponents.has(owner)
                        )
                    })
                    .map(([key, code]) => {
                        const filename = cssOwners.get(key)
                        const component = path.relative(root, filename)

                        return `/* Компонент: ${component} */\n${code}`
                    })
                    .join('\n\n')

                // Объединяем скрипты уникальных для страницы компонентов с комментариями
                const pageScripts = renderedPage.scripts
                    .filter(([filename]) => !sharedComponents.has(filename))
                    .map(([filename, code]) => {
                        const component = path.relative(root, filename)

                        return `// Компонент: ${component}\n${code}`
                    })
                    .join('\n;\n')

                this.emitFile({
                    type: 'asset',
                    fileName: renderedPage.outputPath,
                    source: await createDocument(
                        renderedPage.pageHtml,
                        pageStyles,
                        false, // production mode
                        pageScripts,
                        Boolean(sharedCss),
                        Boolean(sharedScript),
                    ),
                })
            }
        },

        // Копируем assets в dist/assets и записывает global.css.
        async writeBundle() {
            const sourceDir = path.resolve(root, 'src/assets')
            const outputDir = path.resolve(root, 'dist/assets')

            try {
                await fs.access(sourceDir)

                // Копируем assets (исключая sass/) в dist/
                await fs.cp(sourceDir, outputDir, {
                    recursive: true,
                    force: true,
                    filter: source => {
                        const relative = path.relative(sourceDir, source)
                        return relative !== 'sass' && !relative.startsWith(`sass${path.sep}`)
                    },
                })

                // Записывает global.css в dist/assets/
                const globalCss = await compileGlobalStyles()

                await fs.writeFile(
                    path.resolve(outputDir, 'global.css'),
                    globalCss,
                    'utf8',
                )
            } catch (error) {
                if (error.code !== 'ENOENT') {
                    throw error
                }
            }
        },
    }
}