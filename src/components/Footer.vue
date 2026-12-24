<script>
(() => {
const footer = document.querySelector('.footer')

if (footer) {
	footer.querySelectorAll('.toggle').forEach(toggle => {
		toggle.addEventListener('click', () => {
			toggle.closest('.group').classList.toggle('active')
		})
	})

	const up = footer.querySelector('.up')

	if (up) {
		up.addEventListener('click', () => {
			window.scrollTo({ top: 0, behavior: 'smooth' })
		})
	}
}
})()
</script>

<template lang="pug">
	footer.footer#contacts
		div.strip.full
			video(src="src/assets/background.mp4" autoplay muted loop) 
		div.main
			div.head
				a.logo(href="/" aria-label="ИндаСофт")
					img(src="src/assets/images/logo.svg" alt="ИндаСофт" width="259" height="64")
				button.up(type="button" aria-label="Наверх")
					include ../assets/images/icon-top.svg
			div.cols
				div.col
					div.group.active
						button.toggle(type="button") О компании
						div.links
							a(href="#") Новости
							a(href="#") Проекты
							a(href="#") Заказчики
							a(href="#") Отрасли
							a(href="#") Отзывы
							a(href="#") Опыт работы с мировыми вендорами
							a(href="#") Импортозамещение
							a(href="#") Партнеры
							a(href="#") ИндаСофт Инновации
							a(href="#") Техническая поддержка
							a(href="#") Вакансии
				div.col
					div.group
						button.toggle(type="button") MES
						div.links
							a(href="#") Диспетчеризация производства
							a(href="#") Управление качеством
							a(href="#") Календарное планирование
							a(href="#") Производственный учет
							a(href="#") MES для предприятий с дискретными и периодическими процессами
					div.group
						button.toggle(type="button") Продукты
						div.links
							a(href="#") Цифровые сервисы I-DS
							a(href="#") Классические продукты
				div.col
					div.group
						button.toggle(type="button") Отрасли
						div.links
							a(href="#") Нефтяная промышленность
							a(href="#") Газовая промышленность
							a(href="#") Химическая промышленность
							a(href="#") Машиностроение
							a(href="#") Атомная промышленность
							a(href="#") Металлургия
							a(href="#") Транспорт
							a(href="#") Пищевая промышленность
							a(href="#") Целлюлозно-бумажная промышленность
							a(href="#") Энергетика
							a(href="#") Водно-коммунальное хозяйство
				div.col
					div.group
						button.toggle(type="button") Медиацентр
						div.links
							a(href="#") Онлайн и оффлайн мероприятия
							a(href="#") Записи прошедших вебинаров
							a(href="#") Брошюры
							a(href="#") Статьи
							a(href="#") Видео
					div.group
						button.toggle(type="button") Тренинг-центр
			hr.line
			div.info
				div.item.primary
					h3.title Контакты
					div.rows
						a.phone(href="tel:+74993009987")
							img(src="src/assets/images/icon-footer-phone.svg" alt="" width="24" height="24")
							span +7 499 300-99-87
						a.phone(href="mailto:info@indusoft.ru")
							img(src="src/assets/images/icon-footer-mail.svg" alt="" width="24" height="24")
							span info@indusoft.ru
				div.item.extra
					h3.title Главный офис
					p.text 117342, Москва,<br>ул. Бутлерова, д. 17, оф. 4105,<br>Бизнес-центр NEO GEO
				div.item.extra
					h3.title Юридическая информация
					p.text ИНН: 7721103816<br>ОКВЭД: 62.01<br>Код вида деятельности в области ИТ 1.01
				div.item.extra
					h3.title Представительства
					div.cities
						a(href="#") Москва
						a(href="#") Санкт-Петербург
						a(href="#") Пермь
						a(href="#") Иваново
						a(href="#") Волгоград
						a(href="#") Томск
						a(href="#") Иннополис
			hr.line.bottomline
			div.bottom
				p.copy © 1996-2026 OOO «ИндаСофт»
				div.policies
					a(href="#") Политика обработки персональных данных
					a(href="#") Лицензионное соглашение
					a(href="#") Политика конфиденциальности
				img.credit(src="src/assets/images/icon-mwi.svg" alt="Дизайн, разработка — MWI" width="189" height="20")
</template>

<style lang="sass" scoped>
	.footer
		background: #000211
		color: #ffffff

	.strip
		height: 67px
		overflow: hidden
		video
			display: block
			width: 100%
			height: 67px
			object-fit: cover
			object-position: center top
			max-width: none

	.main
		padding: 72px 0 56px

	.head
		display: flex
		align-items: flex-start
		justify-content: space-between

	.logo
		display: block
		img
			display: block
			width: 259px
			height: 64px

	.up
		display: grid
		align-items: center
		justify-items: center
		width: 72px
		height: 72px
		transition: transform 0.25s
		border-radius: 12px
		border: 1px solid rgba(255,255,255,0.6)
		transition: all 0.5s
		+h
			transform: translateY(-4px)
			background: var(--green)
			border-color: transparent
			svg
				path
					stroke: white
					stroke-opacity: 1
		svg
			width: 24px
			height: 24px

	.cols
		display: grid
		grid-template-columns: repeat(4, minmax(0, 1fr))
		gap: 32px
		margin-top: 72px

	.group + .group
		margin-top: 57px

	.toggle
		display: flex
		align-items: center
		justify-content: space-between
		width: 100%
		font-family: "Manrope", sans-serif
		font-size: 22px
		font-weight: 500
		line-height: 120%
		text-align: left
		color: #ffffff
		pointer-events: none
		&::after
			content: ''
			display: none

	.links
		display: grid
		gap: 16px
		margin-top: 16px
		a
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 400
			line-height: 140%
			letter-spacing: -0.2px
			color: rgba(255, 255, 255, 0.7)
			+h
				color: #ffffff

	.line
		height: 1px
		margin-top: 56px
		background: rgba(220, 229, 248, 0.5)

	.info
		display: grid
		grid-template-columns: repeat(4, minmax(0, 1fr))
		gap: 32px
		padding-top: 56px

	.info .title
		font-family: "Manrope", sans-serif
		font-size: 22px
		font-weight: 500
		line-height: 120%
		color: #ffffff

	.rows
		display: grid
		gap: 16px
		margin-top: 16px

	.rows .phone
		display: flex
		align-items: center
		gap: 17px
		font-family: "Manrope", sans-serif
		font-size: 22px
		font-weight: 500
		line-height: 120%
		color: #ffffff
		white-space: nowrap
		transition: all 0.5s
		+h
			color: var(--green)
			text-decoration: underline
			text-underline-offset: 4px
		img
			width: 24px
			height: 24px
			flex-shrink: 0

	.info .text
		margin-top: 16px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 400
		line-height: 140%
		letter-spacing: -0.2px
		color: rgba(255, 255, 255, 0.7)

	.cities
		display: flex
		flex-wrap: wrap
		gap: 16px
		margin-top: 16px
		a
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 400
			line-height: 140%
			letter-spacing: -0.2px
			color: rgba(255, 255, 255, 0.7)
			+h
				color: #ffffff

	.bottomline
		margin-top: 54px

	.bottom
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px
		padding-top: 56px
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 400
		line-height: 140%
		letter-spacing: -0.25px
		color: rgba(255, 255, 255, 0.7)

	.policies
		flex-wrap: wrap
		gap: 24px 40px
		display: contents
		a
			+h
				color: #ffffff

	.credit
		display: block
		width: 189px
		height: 20px
		flex-shrink: 0

	+s(l)
		.info .rows .phone
			font-size: 18px
		.cols
			gap: 24px
		.policies
			display: grid
			grid-gap: 5px

	+s(m)
		.strip
			height: 44px
			img
				height: 44px
		.main
			padding: 32px 0
		.logo img
			width: 178px
			height: 44px
		.up
			width: 44px
			height: 44px
			img
				width: 44px
				height: 44px
		.cols
			display: block
			margin-top: 28px
		.col
			display: contents
		.group + .group
			margin-top: 0
		.toggle
			min-height: 42px
			font-size: 22px
			pointer-events: auto
			&::after
				display: block
				width: 9px
				height: 9px
				margin-right: 6px
				border-right: 1.5px solid #ffffff
				border-bottom: 1.5px solid #ffffff
				transform: rotate(45deg)
				transition: transform 0.2s
			&:last-child
				&:after
					display: none
		.group.active .toggle::after
			transform: rotate(-135deg)
			margin-top: 6px
		.links
			display: none
			gap: 0
			margin: 6px 0 14px
			a
				padding: 5px 0
				font-size: 16px
		.group.active .links
			display: grid
		.line
			margin-top: 32px
		.info
			display: block
			padding-top: 32px
		.info .extra
			display: none
		.info .title
			font-size: 18px
		.rows
			gap: 16px
			margin-top: 16px
		.rows .phone
			gap: 12px
			font-size: 20px
			img
				filter: brightness(0) invert(1)
		.bottomline
			margin-top: 32px
		.bottom
			flex-direction: column
			align-items: flex-start
			gap: 0
			padding-top: 32px
			font-size: 14px
		.policies
			display: grid
			gap: 12px
			margin-top: 12px
		.credit
			height: auto
			margin-top: 32px
</style>
