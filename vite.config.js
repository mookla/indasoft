import { defineConfig } from 'vite'
import vueStatic from './plugins/vue-static.js'

const virtualEntry = {
    name: 'virtual-build-entry',

    resolveId(id) {
        if (id === 'virtual:build-entry') {
            return '\0virtual:build-entry'
        }
    },

    load(id) {
        if (id === '\0virtual:build-entry') {
            return ''
        }
    },

    generateBundle(_, bundle) {
        for (const [fileName, output] of Object.entries(bundle)) {
            if (
                output.type === 'chunk' &&
                output.isEntry &&
                output.facadeModuleId === '\0virtual:build-entry'
            ) {
                delete bundle[fileName]
            }
        }
    },
}

export default defineConfig({
    plugins: [
        vueStatic({
            pagesDir: 'src/pages',
            layout: 'src/Layout.vue',
            globalStyles: [
                'src/assets/sass/_global.sass',
            ],
            pageMeta: {
                'index.vue': {
                    title: 'ИндаСофт — цифровые сервисы для промышленности',
                    description: '«ИндаСофт» — российский разработчик цифровых сервисов уровня MES с опытом в промышленной автоматизации с 1996 года.',
                },

                'about.vue': {
                    title: 'О компании — ИндаСофт',
                    description: 'История развития, продукты и преимущества компании «ИндаСофт».',
                },

                'training.vue': {
                    title: 'Тренинг-центр — ИндаСофт',
                    description: 'Расписание семинаров тренинг-центра «ИндаСофт» по программным продуктам.',
                },

                'event.vue': {
                    title: 'Управление производством I-DS/PC — ИндаСофт',
                    description: 'Семинар «Управление производством I-DS/PC»: расписание, описание и регистрация.',
                },
            },
        }),
        virtualEntry,
    ],

    build: {
        rollupOptions: {
            input: 'virtual:build-entry',
        },
    },
})