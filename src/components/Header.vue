<script>
(() => {
const header = document.querySelector('.header')

if (header) {
	const items = Array.from(header.querySelectorAll('.menu .item'))
	const city = header.querySelector('.city')
	const mobile = document.querySelector('.mobile')

	const closeMenus = () => {
		items.forEach(item => item.classList.remove('active'))
	}

	const desktop = window.matchMedia('(min-width: 961px)')

	const toggleStuck = () => {
		if (!desktop.matches) {
			header.classList.remove('stuck')
			document.body.style.paddingTop = ''
			return
		}

		if (window.scrollY > 140) {
			if (!header.classList.contains('stuck')) {
				const position = getComputedStyle(header).position
				if (position !== 'absolute') document.body.style.paddingTop = header.offsetHeight + 'px'
				header.classList.add('stuck')
			}
		} else {
			header.classList.remove('stuck')
			document.body.style.paddingTop = ''
		}
	}

	window.addEventListener('scroll', toggleStuck, { passive: true })
	window.addEventListener('resize', toggleStuck)
	toggleStuck()

	items.forEach(item => {
		const link = item.querySelector('.link')

		link.addEventListener('click', event => {
			event.stopPropagation()
			const isActive = item.classList.contains('active')
			closeMenus()
			if (!isActive) item.classList.add('active')
		})

		item.addEventListener('mouseenter', () => {
			if (!desktop.matches) return
			closeMenus()
			item.classList.add('active')
		})

		item.addEventListener('mouseleave', () => {
			if (!desktop.matches) return
			item.classList.remove('active')
		})

		item.querySelectorAll('.panel a').forEach(link => {
			link.addEventListener('click', closeMenus)
		})
	})

	if (city) {
		const town = city.querySelector('.town')
		const options = city.querySelectorAll('.cities button')

		town.addEventListener('click', event => {
			event.stopPropagation()
			city.classList.toggle('open')
		})

		options.forEach(option => {
			option.addEventListener('click', event => {
				event.stopPropagation()
				town.childNodes[0].textContent = option.textContent + ' '
				city.classList.remove('open')
			})
		})
	}

	document.addEventListener('click', event => {
		if (!event.target.closest('.menu .item')) closeMenus()
		if (city && !event.target.closest('.city')) city.classList.remove('open')
	})

	document.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			closeMenus()
			if (city) city.classList.remove('open')
			if (mobile) mobile.classList.remove('open')
			document.body.classList.remove('lock')
		}
	})

	header.querySelectorAll('.search').forEach(form => {
		form.addEventListener('submit', event => event.preventDefault())
	})

	if (mobile) {
		const burger = header.querySelector('.burger')
		const shut = mobile.querySelector('.shut')

		burger.addEventListener('click', () => {
			closeMenus()
			mobile.classList.add('open')
			document.body.classList.add('lock')
		})

		shut.addEventListener('click', () => {
			mobile.classList.remove('open')
			document.body.classList.remove('lock')
		})

		mobile.querySelectorAll('.group .entry').forEach(entry => {
			entry.addEventListener('click', () => {
				entry.closest('.group').classList.toggle('active')
			})
		})

		mobile.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', () => {
				mobile.classList.remove('open')
				document.body.classList.remove('lock')
			})
		})
	}
}
})()
</script>

<template lang="pug">
	header.header
		video(src="src/assets/background.mp4" autoplay muted loop)
		div.bar
			div.top
				a.logo(href="/" aria-label="ИндаСофт")
					img.light-logo(src="src/assets/images/logo.svg" alt="ИндаСофт" width="179" height="44")
					img.dark-logo(src="src/assets/images/logo-dark.svg" alt="ИндаСофт" width="179" height="44")
				div.contacts
					a.phone(href="tel:+74993009987")
						include ../assets/images/icon-phone.svg
						span +7 499 300-99-87
					a.mail(href="mailto:info@indusoft.ru" aria-label="Написать на почту")
						include ../assets/images/icon-mail.svg
					div.city
						button.town(type="button") Москва
							img(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.cities
							button(type="button") Москва
							button(type="button") Санкт-Петербург
							button(type="button") Пермь
							button(type="button") Иваново
							button(type="button") Волгоград
							button(type="button") Томск
							button(type="button") Иннополис
				div.tools
					button.english(type="button") EN
					button.burger(type="button" aria-label="Открыть меню")
						img(src="src/assets/images/icon-menu.svg" alt="" width="20" height="20")
			div.bottom
				nav.menu
					div.item
						button.link(type="button") О компании
							img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.panel.company
							div.columns
								div.column
									a(href="#") Новости
									a(href="#") Проекты
									a(href="#") Заказчики
									a(href="#") Отрасли
									a(href="#") Отзывы
									a(href="#") Опыт работы с мировыми вендорами
									a(href="#") Импортозамещение
								div.column
									a(href="#") Партнеры
									a(href="#") Индасофт Инновации
									a(href="#") Техническая поддержка
									a(href="#") Вакансии
									a(href="#") Политики обработки персональных данных
									a(href="#") Лицензионное соглашение
							div.promo
								div.poster
									img(src="src/assets/images/menu-company.png" alt="" width="252" height="282")
								div.text
									p.heading Семинар «Контроль качества I-DS/LDS»
									p.note Построение системы автоматизации контроля качества и внутрилабораторного контроля. 5 дней, онлайн и очно.
					div.item
						button.link(type="button") Продукты
							img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.panel.products
							div.column
								p.caption Цифровые сервисы I-DS
								p.caption Прикладные цифровые сервисы I-DS
								a(href="#") Цифровой сервис I-DS/PC - Управление производством
								a(href="#") Цифровой сервис I-DS/DR - Согласование данных
								a(href="#") Цифровой сервис I-DS/LDS - Управление лабораторией/ Контроль качества
								a(href="#") Цифровой сервис I-DS/PS - Календарное планирование
								p.caption Базовые и Системные Цифровые сервисы I-DS
								a(href="#") Базовые цифровые сервисы
								a(href="#") Системные цифровые сервисы
							div.column
								p.caption Классические продукты
								a(href="#") Лабораторно-информационная система I-LDS
								a(href="#") Система диспетчеризации I-DS
								a(href="#") Система сведения материального баланса I-DRMS
					div.item
						button.link(type="button") Решения
							img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.panel.solutions
							a(href="#") Диспетчеризация производства
							a(href="#") Управление качеством
							a(href="#") Календарное планирование
							a(href="#") Производственный учет
							a(href="#") MES для предприятий с дискретными и периодическими процессами
					div.item
						button.link(type="button") Отрасли
							img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.panel.industries
							div.column
								p.caption Машиностроение
								a(href="#") Машиностроительные предприятия
								p.caption Нефтяная промышленность
								a(href="#") Добыча нефти
								a(href="#") Транспорт нефти
								a(href="#") Переработка нефти
								a(href="#") Реализация нефти
								p.caption Водно-коммунальное хозяйство
								a(href="#") Водоканалы городов
							div.column
								p.caption Пищевая промышленность
								a(href="#") Предприятия пищевой промышленности
								p.caption Энергетика
								a(href="#") Тепловая генерация
								a(href="#") Распределение
								p.caption Атомная промышленность
								a(href="#") Ядерный энергетический комплекс
								a(href="#") Производство углеродного волокна
							div.column
								p.caption Целлюлозно-бумажная промышленность
								a(href="#") Целлюлозно-бумажные комбинаты
								a(href="#") Производство фанеры
								p.caption Металлургия
								a(href="#") Обогащение
								a(href="#") Черная металлургия
								a(href="#") Цветная металлургия
								a(href="#") Комплектующие
							div.column
								p.caption Газовая промышленность
								a(href="#") Добыча газа
								a(href="#") Транспорт газа
								a(href="#") Переработка газа
								p.caption Транспорт
								a(href="#") Электрический транспорт
								a(href="#") Воздушный транспорт
							div.column
								p.caption Химическая промышленность
								a(href="#") Добыча и обогащение
								a(href="#") Производство компонентов
								a(href="#") Нефтехимия
								a(href="#") Производство минеральных удобрений
								a(href="#") Производство шин
								a(href="#") Производство пластиков
								a(href="#") Содовая промышленность
					a.link(href="/training") Тренинг-центр
					div.item
						button.link(type="button") Медиацентр
							img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
						div.panel.media
							div.columns
								div.column
									a(href="#") Онлайн- и офлайн- мероприятия
									a(href="#") Записи прошедших вебинаров
									a(href="#") Брошюры
								div.column
									a(href="#") Статьи
									a(href="#") Видео
							div.promo
								div.poster
									img(src="src/assets/images/menu-media.png" alt="" width="252" height="282")
								div.text
									p.heading Изменения в ПО Цифровые сервисы I-DS за 2 квартал 2026 года
									p.note Изменения в системных и базовых цифровых сервисах I-DS, а так же прикладных цифровых сервисах группы «Управление производством» I-DS/PC за 2 квартал 2026 года.
					a.link(href="#contacts") Контакты
				div.aside
					form.search
						img(src="src/assets/images/icon-search.svg" alt="" width="24" height="24")
						input(type="text" name="search" placeholder="Поиск" aria-label="Поиск")
					div.lang
						button.active(type="button") RU
						span /
						button(type="button") EN
	div.mobile
		div.head
			a.logo(href="/" aria-label="ИндаСофт")
				img(src="src/assets/images/logo-dark.svg" alt="ИндаСофт" width="179" height="44")
			div.side
				button.english(type="button") EN
				button.shut(type="button" aria-label="Закрыть меню")
					img(src="src/assets/images/icon-close.svg" alt="" width="24" height="24")
		div.body
			button.town(type="button") Москва
				img(src="src/assets/images/icon-chevron.svg" alt="" width="24" height="24")
			hr.line
			nav.list
				a.entry(href="/about") О компании
				div.group
					button.entry(type="button") Продукты
						img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
					div.sub
						p.label Прикладные цифровые сервисы I-DS
						a(href="#") I-DS/PC - Управление производством
						a(href="#") I-DS/DR - Согласование данных
						a(href="#") I-DS/LDS - Управление лабораторией. Контроль качества
						a(href="#") I-DS/PS - Календарное планирование
						p.label.split Базовые сервисы I-DS
						p.label.split Системные сервисы I-DS
						p.label.split Классические продукты
						a(href="#") Система диспетчеризации I-DS
						a(href="#") Система сведения материального баланса I-DRMS
						a(href="#") Лабораторно-информационная система I-LDS
				div.group
					button.entry(type="button") Решения
						img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
					div.sub
						a(href="#") Диспетчеризация производства
						a(href="#") Управление качеством
						a(href="#") Календарное планирование
						a(href="#") Производственный учет
						a(href="#") MES для предприятий с дискретными и периодическими процессами
				div.group
					button.entry(type="button") Отрасли
						img.chevron(src="src/assets/images/icon-chevron.svg" alt="" width="16" height="16")
					div.sub
						a(href="#") Нефтяная промышленность
						a(href="#") Газовая промышленность
						a(href="#") Химическая промышленность
						a(href="#") Машиностроение
						a(href="#") Металлургия
						a(href="#") Энергетика
				a.entry(href="/training") Тренинг-центр
				div.group
					button.entry(type="button") Медиацентр
					div.sub
						a(href="#") Онлайн- и офлайн- мероприятия
						a(href="#") Записи прошедших вебинаров
						a(href="#") Брошюры
						a(href="#") Статьи
						a(href="#") Видео
				a.entry(href="#contacts") Контакты
		div.foot
			a.phone(href="tel:+74993009987")
				img(src="src/assets/images/icon-phone.svg" alt="" width="24" height="24")
				span +7 499 300-99-87
			a.mail(href="mailto:info@indusoft.ru" aria-label="Написать на почту")
				img(src="src/assets/images/icon-mail.svg" alt="" width="24" height="24")
</template>

<style lang="sass" scoped>
	.header
		position: relative
		z-index: 100
		color: #ffffff

	video
		grid-column: full
		position: absolute
		top: 0
		left: 0
		width: 100%
		height: 100%
		object-fit: cover
		object-position: center center
		z-index: -1

	.bar
		padding: 23px 0

	.dark-logo
		display: none

	.header.stuck
		position: fixed !important
		top: 0 !important
		left: 0 !important
		right: 0 !important
		z-index: 200 !important
		background: #ffffff !important
		color: var(--dark)
		border-bottom: 1px solid var(--bg)
		video
			opacity: 0
			pointer-events: none
		.header-bg
			display: none
		.bar
			display: grid
			grid-template-columns: 179px minmax(0, 1fr) auto
			align-items: center
			gap: 24px
			height: 91px
			padding: 23px 0
		.top
			display: contents
		.logo
			grid-column: 1
			grid-row: 1
			.light-logo
				display: none
			.dark-logo
				display: block
		.contacts
			grid-column: 3
			grid-row: 1
			gap: 30px
			margin-left: 0
		.city
			display: none
		.phone
			color: var(--dark)
			svg
				path
					fill: var(--green)
		.mail
			border-color: var(--border)
			svg
				path
					fill: var(--green)
		.bottom
			grid-column: 2
			grid-row: 1
			margin-top: 0
			gap: 0
		.menu
			flex-wrap: nowrap
		.aside
			display: none
		.menu .link
			padding: 0 14px
			color: var(--dark)
			&:hover
				background: var(--card)
		.panel
			top: 100px
			max-height: calc(100vh - 120px)

	.top
		position: relative
		display: flex
		align-items: center
		justify-content: space-between
		height: 44px

	.logo
		display: block
		flex-shrink: 0
		img
			display: block
			width: 179px
			height: 44px
		.dark-logo
			display: none

	.contacts
		display: flex
		align-items: center
		gap: 24px
		margin-left: auto

	.phone
		display: flex
		align-items: center
		gap: 8px
		font-family: "Manrope", sans-serif
		font-size: 18px
		font-weight: 500
		line-height: 120%
		white-space: nowrap
		svg
			path
				transition: all 0.5s
		+h
			text-decoration: underline
			text-underline-offset: 4px
			svg
				path
					fill: var(--green)

	.mail
		display: grid
		align-items: center
		justify-items: center
		width: 44px
		height: 44px
		border: 1px solid white
		border-radius: 12px
		transition: all 0.5s
		svg
			path
				transition: all 0.5s

		+h
			background: var(--green)
			border-color: var(--green)
			svg
				path
					fill: white
			

	.city
		position: relative
		margin-left: 42px
		border-radius: 10px
		background: transparent
		transition: background 0.5s

		&:hover
			background: #D8E0E966

	.town
		display: flex
		align-items: center
		gap: 8px
		height: 42px
		padding: 0 14px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.5px
		text-transform: uppercase
		img
			width: 16px
			height: 16px
			transition: transform 0.2s

	.city.open .town img
		transform: rotate(180deg)

	.cities
		position: absolute
		top: calc(100% + 8px)
		right: 0
		z-index: 5
		display: grid
		gap: 2px
		width: 230px
		padding: 24px
		background: #ffffff
		border-radius: 12px
		box-shadow: 0 18px 50px rgba(0, 2, 17, 0.14)
		opacity: 0
		visibility: hidden
		transform: translateY(-6px)
		transition: opacity 0.2s, transform 0.2s, visibility 0.2s
		button
			padding: 6px 0px
			border-radius: 8px
			font-family: "JetBrains Mono", monospace
			font-size: 14px
			font-weight: 500
			text-align: left
			color: var(--dark)
			+h
				color: var(--green)

	.city.open .cities
		opacity: 1
		visibility: visible
		transform: none

	.tools
		display: none

	.bottom
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px
		margin-top: 10px

	.menu
		display: flex
		align-items: center
		flex-wrap: wrap

	.item
		position: relative

	.menu .link
		display: inline-flex
		align-items: center
		gap: 6px
		height: 42px
		padding: 0 14px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.5px
		color: #ffffff
		white-space: nowrap
		transition: color 0.2s
		border-radius: 10px
		background: transparent
		transition: background 0.5s
		&:hover
			background: #D8E0E966

	.chevron
		width: 16px
		height: 16px
		flex-shrink: 0
		transition: transform 0.2s

	.item.active .chevron
		transform: rotate(180deg)

	.panel
		position: fixed
		top: 144px
		left: 50%
		z-index: 60
		width: min(1520px, calc(100vw - 80px))
		max-height: calc(100vh - 170px)
		overflow: auto
		padding: 25px
		background: #ffffff
		border: 1px solid var(--bg)
		border-radius: 16px
		box-shadow: 0 30px 70px rgba(0, 2, 17, 0.16)
		color: var(--dark)
		opacity: 0
		visibility: hidden
		transform: translate(-50%, -10px)
		transition: opacity 0.22s, transform 0.22s, visibility 0.22s

	.item.active .panel
		opacity: 1
		visibility: visible
		transform: translate(-50%, 0)

	.company,
	.media
		display: flex
		gap: 50px
		.columns
			display: grid
			grid-template-columns: repeat(2, 400px)
			gap: 0 10px
			align-content: start
			.column
				display: grid

	.panel.company a,
	.panel.media a
		padding: 10px 14px
		border-radius: 8px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.5px
		color: var(--dark)
		+h
			background: var(--card)
			color: var(--green)

	.promo
		display: flex
		gap: 24px
		flex: 1
		max-width: 560px
		min-height: 330px
		padding: 24px
		background: var(--card)
		border-radius: 16px

	.poster
		flex-shrink: 0
		width: 252px
		border-radius: 8px
		overflow: hidden
		background: var(--card)
		img
			display: block
			width: 100%
			height: 100%
			object-fit: cover

	.promo .text
		display: grid
		align-content: start
		gap: 16px
		.heading
			font-family: "Manrope", sans-serif
			font-size: 20px
			font-weight: 500
			line-height: 130%
		.note
			font-family: "Manrope", sans-serif
			font-size: 14px
			font-weight: 400
			line-height: 140%
			letter-spacing: 0.3px
			color: rgba(0, 2, 17, 0.7)

	.products
		display: grid
		grid-template-columns: 650px 1fr
		gap: 40px
		.column
			display: grid
			align-content: start
			justify-items: start
		.caption
			padding: 12px 14px 8px
			font-family: "JetBrains Mono", monospace
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.5px
			color: var(--green)
		a
			padding: 8px 14px
			font-family: "Manrope", sans-serif
			font-size: 16px
			line-height: 140%
			color: var(--muted)
			+h
				color: var(--green)

	.solutions
		display: grid
		grid-template-columns: repeat(3, 1fr)
		gap: 8px 24px
		a
			padding: 10px 14px
			border-radius: 8px
			font-family: "JetBrains Mono", monospace
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.5px
			color: var(--dark)
			+h
				background: var(--card)
				color: var(--green)

	.industries
		display: grid
		grid-template-columns: repeat(5, minmax(0, 1fr))
		gap: 0 24px
		.column
			display: grid
			align-content: start
			justify-items: start
		.caption
			padding: 10px 14px 6px
			font-family: "JetBrains Mono", monospace
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.5px
			color: var(--green)
		a
			padding: 6px 14px
			font-family: "Manrope", sans-serif
			font-size: 16px
			line-height: 140%
			letter-spacing: -0.2px
			color: var(--muted)
			+h
				color: var(--green)

	.aside
		display: flex
		align-items: center
		gap: 32px

	.search
		display: flex
		align-items: center
		gap: 8px
		width: 320px
		height: 44px
		padding: 0 12px
		border: 1px solid #ffffff
		border-radius: 12px
		background: rgba(255, 255, 255, 0.1)
		transition: background 0.5s
		img
			width: 24px
			height: 24px
			flex-shrink: 0
		input
			flex: 1
			min-width: 0
			height: 100%
			font-family: "Manrope", sans-serif
			font-size: 16px
			color: #ffffff
			&::placeholder
				color: #ffffff
				opacity: 1

		&:hover
			background: rgba(255,255,255,0.2)

		&:has(input:focus)
			border: 2px solid #ffffff
			padding: 0 12px 0 11px

	.lang
		display: flex
		align-items: center
		gap: 8px
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		line-height: 140%
		span
			font-size: 18px
			letter-spacing: 1px
		button
			color: rgba(255, 255, 255, 0.7)
			transition: color 0.2s
			text-decoration: underline
			text-underline-offset: 4px
			+h
				color: #ffffff
			&.active
				color: #ffffff
				text-decoration: none

	.mobile
		position: fixed
		inset: 0
		z-index: 100
		display: flex
		flex-direction: column
		padding: 16px 16px 24px
		overflow-y: auto
		color: var(--dark)
		background: var(--bg)
		opacity: 0
		visibility: hidden
		transition: opacity 0.25s, visibility 0.25s
		&.open
			opacity: 1
			visibility: visible

	.mobile .head
		display: flex
		align-items: center
		justify-content: space-between
		.side
			display: flex
			align-items: center
			gap: 24px

	.english
		font-family: "JetBrains Mono", monospace
		font-size: 18px
		font-weight: 500
		line-height: 140%
		color: var(--dark)

	.shut
		display: flex
		align-items: center
		justify-content: center
		width: 44px
		height: 44px
		border: 1px solid rgba(0, 2, 17, 0.5)
		border-radius: 12px

	.mobile .body
		display: flex
		flex-direction: column
		flex: 1
		margin-top: 24px

	.mobile .town
		display: flex
		align-items: center
		justify-content: space-between
		width: 100%
		height: 42px
		padding: 0
		font-family: "JetBrains Mono", monospace
		font-size: 18px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.5px
		color: var(--dark)
		text-transform: uppercase

	.line
		height: 1px
		margin: 16px 0
		background: rgba(0, 2, 17, 0.15)

	.list
		display: flex
		flex-direction: column

	.entry
		display: flex
		align-items: center
		justify-content: space-between
		width: 100%
		min-height: 42px
		padding: 0
		font-family: "JetBrains Mono", monospace
		font-size: 18px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.5px
		text-align: left
		color: var(--dark)

	.group .chevron
		width: 16px
		height: 16px

	.group .sub
		display: none
		padding: 6px 0 12px

	.group.active > .entry .chevron
		transform: rotate(180deg)

	.group.active .sub
		display: flex
		flex-direction: column
		align-items: flex-start

	.sub .label
		padding: 8px 0 2px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 600
		line-height: 130%
		color: var(--green)

	.sub .split
		width: 100%
		margin-top: 10px
		padding-top: 12px
		border-top: 1px solid rgba(0, 2, 17, 0.15)

	.sub a
		padding: 3px 0
		font-family: "Manrope", sans-serif
		font-size: 14px
		line-height: 140%
		color: var(--dark)

	.mobile .foot
		display: flex
		align-items: center
		justify-content: space-between
		margin-top: 28px
		padding-top: 8px
		.phone
			gap: 8px
			font-family: "JetBrains Mono", monospace
			font-size: 18px
			font-weight: 400
			color: var(--dark)
			img
				filter: brightness(0)
		.mail
			display: grid
			align-items: center
			justify-items: center
			width: 44px
			height: 44px
			border: 1px solid var(--dark)
			border-radius: 12px
			img
				width: 24px
				height: 24px
				filter: brightness(0)

	+s(l)
		.contacts
			gap: 16px
		.city
			margin-left: 16px
		.search
			width: 240px
		.panel
			width: calc(100vw - 80px)
		.products
			grid-template-columns: 1fr 1fr
		.poster
			width: 200px

	@media (max-width: 1500px)
		.company .columns,
		.media .columns
			grid-template-columns: repeat(2, minmax(0, 1fr))
		.contacts
			gap: 16px
		.city
			margin-left: 16px
		.search
			width: 220px
		.menu .link
			padding: 0 10px
			font-size: 15px
		.bottom
			gap: 16px
		.aside
			gap: 16px
		.header.stuck
			.bar
				gap: 16px
				padding: 20px 0
			.menu .link
				padding: 0 8px
				font-size: 14px
				letter-spacing: 0
			.contacts
				gap: 16px
			.phone
				font-size: 16px

	@media (max-width: 1280px)
		.aside .lang
			display: none
		.search
			width: 180px
		.menu .link
			padding: 0 8px
			font-size: 14px
		.header.stuck
			.phone
				display: none
			.contacts
				gap: 0
			.menu .link
				padding: 0 5px
				letter-spacing: 0

	@media (max-width: 1080px)
		.search
			width: 120px
		.menu .link
			padding: 0 5px
			font-size: 13px
		.header.stuck
			.bar
				grid-template-columns: 150px minmax(0, 1fr) auto
				gap: 10px
				padding: 16px 0
			.logo img
				width: 150px
				height: 37px
			.menu .link
				padding: 0 3px
				font-size: 11px
				letter-spacing: 0

	@media (max-width: 1000px)
		.menu .link
			padding: 0 4px
			font-size: 12px
		.search
			width: 110px

	+s(m)
		.header
			background-position: center top
		.bar
			padding: 16px 0
		.top .contacts
			display: none
		.top .tools
			display: flex
			align-items: center
			gap: 24px
		.burger
			display: flex
			align-items: center
			justify-content: center
			width: 44px
			height: 44px
			border: 1px solid #ffffff
			border-radius: 12px
		.bottom
			margin-top: 20px
			gap: 0
		.menu
			display: none
		.aside
			width: 100%
			gap: 0
		.aside .lang
			display: none
		.aside .search
			width: 100%
			height: 52px
			padding: 0 12px
			background: rgba(255, 255, 255, 0.1)
		.english
			color: #ffffff
		.mobile
			padding: 16px
		.mobile .english
			color: var(--dark)
</style>
