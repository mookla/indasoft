<template lang="pug">
	section.advantages
		div.wrap
			div.body
				div.left
					p.eyebrow
						span.brace {
						|  Преимущества
						span.brace  }
					h2.heading Почему MES от «ИндаСофт»
					div.picture.reveal
						img(src="src/assets/images/mes.webp" alt="Цифровая платформа MES от ИндаСофт" width="1009" height="806")
				div.list.stagger
					article.card
						h3 Функциональность
						ul
							li Автоматизация всех процессов оперативного управления производством.
							li Контроль, анализ и прогноз работы производства в режиме онлайн.
							li Оптимизация режимов работы производства.
					article.card
						h3 Технологичность
						ul
							li HTML 5 (визуализация данных: ПК, планшет, смартфон).
							li BIG DATA (аналитика всех накопленных данных предприятия).
							li SaaS (software as a service – программное обеспечение как услуга).
					article.card
						h3 Техническая поддержка
						ul
							li Высокий уровень сервиса технической поддержки созданных систем.
							li Широкий спектр программ обучения по продуктам «ИндаСофт».
					article.card
						h3 Комплексный подход
						ul
							li Сквозной анализ производственных, технологических и бизнес-процессов.
							li От проектирования систем и разработки концепций к промышленному консалтингу.
					article.card
						h3 Гибкость
						ul
							li Учёт специфики организации производства конкретного предприятия.
							li Доработка функциональности ПО под требования заказчика.
</template>

<style lang="sass" scoped>
	.eyebrow
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		color: var(--dark)
		text-transform: uppercase
		.brace
			color: var(--green)

	.advantages
		padding: 80px 0 50px
		background: #ffffff
		overflow: hidden

	.advantages .body
		display: grid
		grid-template-columns: minmax(0, 1fr) 760px
		gap: 40px
		align-items: start

	.advantages .heading
		margin-top: 32px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--dark)

	.picture
		position: relative
		margin-top: 90px
		margin-left: 90px
		margin-bottom: -140px
		img
			max-width: unset

	.advantages .list
		display: grid
		gap: 16px
		align-content: start

	.advantages .card
		padding: 20px
		border-radius: 16px
		background: rgba(237, 243, 250, 0.7)
		backdrop-filter: blur(10px)
		h3
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 600
			line-height: 130%
			letter-spacing: -0.5px
			color: var(--green)
		ul
			display: grid
			gap: 4px
			margin-top: 12px
		li
			position: relative
			padding-left: 30px
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--dark)
			&::before
				content: ''
				position: absolute
				top: 7px
				left: 8px
				width: 6px
				height: 6px
				border-radius: 50%
				background: var(--green)

	+s(l)
		.advantages .heading
			font-size: 40px
		.advantages .body
			grid-template-columns: minmax(0, 1fr) 620px
		.picture
			margin-left: -20px
			margin-bottom: unset
		.picture img
			max-width: 100%
			height: auto

	+s(m)
		.eyebrow
			font-size: 16px
		.advantages
			padding: 48px 0
		.advantages .body
			display: flex
			flex-direction: column
			gap: 24px
		.advantages .heading
			margin-top: 24px
			font-size: 28px
		.picture
			margin-top: 24px
			margin-left: 0
		.advantages .list
			width: 100%
			gap: 16px
		.advantages .card
			padding: 20px
			h3
				font-size: 20px
			li
				font-size: 15px
</style>
