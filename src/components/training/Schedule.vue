<script>
(() => {
	document.querySelectorAll('.schedule .grouphead').forEach(head => {
		head.addEventListener('click', () => {
			head.closest('.group').classList.toggle('active')
		})
	})
})()
</script>

<template lang="pug">
	section.schedule
		div.wrap
			h2.heading.reveal Расписание семинаров
			div.group.active.reveal
				button.grouphead(type="button")
					span.icon
						img(src="src/assets/images/icon-chevron-right.svg" alt="" width="24" height="24")
					span.title Комплексные семинары по продуктам компании «ИндаСофт».<br>Цифровые сервисы I-DS
				div.courses
					article.course
						div.coursehead
							p.code Управление производством I-DS/PC
							h3.title Построение системы автоматизации процессов управления производством. Технологический мониторинг
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date 28 сен – 02 окт
								span.date 19–23 окт
								span.year 2027
								span.date 19–23 окт
								span.date 24–30 янв
								span.date 01–05 фев
								span.date 07–10 фев
								span.date 12–16 фев
								span.date 28 фев – 03 мар
								span.date 05–10 марта
								span.date 11–13 мар
								span.date 18–21 мар
								span.date 24–28 мар
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Контроль качества I-DS/LDS
							h3.title Работа пользователей в системе автоматизации процессов контроля качества и внутрилабораторного контроля
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date 07–10 фев
								span.date 12–16 фев
								span.date 28 фев – 03 мар
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Контроль качества I-DS/LDS
							h3.title Построение системы автоматизации процессов контроля качества и внутрилабораторного контроля
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date.soon Скоро
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Согласование данных I-DS/DR
							h3.title Разработка моделей и построение системы автоматизации сведения материальных балансов
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date.soon Скоро
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")

			div.group.active.reveal
				button.grouphead(type="button")
					span.icon
						img(src="src/assets/images/icon-chevron-right.svg" alt="" width="24" height="24")
					span.title Специализированные семинары по продуктам «ИндаСофт».<br>Цифровые сервисы I-DS
				div.courses
					article.course
						div.coursehead
							p.code Формирование мнемосхем I-DS/PC-RO
							h3.title Разработка пользовательских расширений мнемосхем I-DS/PC-RO
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date 28 сен – 02 окт
								span.date 19–23 окт
								span.year 2027
								span.date 19–23 окт
								span.date 24–30 янв
								span.date 01–05 фев
								span.date 07–10 фев
								span.date 12–16 фев
								span.date 28 фев – 03 мар
								span.date 05–10 марта
								span.date 11–13 мар
								span.date 18–21 мар
								span.date 24–28 мар
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Формирование отчётов I-DS/RS
							h3.title Разработка отчётов MS Excel, LibreOffice Calc с использованием I-DS/Datalink, SDK, API
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date 28 сен – 2 окт
								span.date 19–23 окт
								span.year 2027
								span.date 19–23 янв
								span.date 24–30 янв
								span.date 01–05 фев
								span.date 07–10 фев
								span.date 12–16 фев
								span.date 28 фев – 03 мар
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Цифровой сервис I-DS/PC-BTM
							h3.title Управление партиями и прослеживаемость
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date.soon Скоро
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Цифровой сервис I-DS/PC-МОМ
							h3.title Управление производственными заданиями и операциями
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date.soon Скоро
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					article.course
						div.coursehead
							p.code Цифровой сервис I-DS/PC-OEE
							h3.title Эффективность использования оборудования. Учет простоев оборудования и расчет OEE
						hr.divider
						div.coursebody
							p.label Даты проведения семинаров:
							div.dates
								span.date.soon Скоро
							a.link(href="/event")
								span Программа и регистрация на семинар
								img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")

			p.note.reveal
				span.brace {
				|  Выберите семинар, оставьте заявку – мы подберем оптимальную программу и формат участия для вашей компании.
				span.brace  }
</template>

<style lang="sass" scoped>
	.schedule
		padding: 80px 0 70px
		background: var(--card)

	.schedule .heading
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--green)

	.schedule .group
		margin-top: 48px

	.grouphead
		display: flex
		align-items: center
		gap: 24px
		width: 100%
		text-align: left
		.icon
			display: flex
			align-items: center
			justify-content: center
			flex-shrink: 0
			width: 64px
			height: 64px
			border: 1.5px solid var(--border)
			border-radius: 10px
			transition: background 0.25s, border-color 0.25s
			img
				display: block
				width: 28px
				height: 28px
				transition: transform 0.25s
		+h
			.icon
				border-color: var(--green)
				background: var(--green)
			.icon img
				filter: brightness(0) invert(1)
		.title
			font-family: "Manrope", sans-serif
			font-size: 28px
			font-weight: 500
			line-height: 115%
			letter-spacing: -0.28px
			color: var(--dark)

	.group:not(.active) .grouphead .icon img
		transform: rotate(0deg)

	.group.active .grouphead .icon
		border-color: var(--green)
		background: var(--green)
		img
			filter: brightness(0) invert(1)
			transform: rotate(90deg)

	.courses
		display: grid
		gap: 24px
		margin-top: 32px

	.group:not(.active) .courses
		display: none

	.course
		border-radius: 16px
		background: #ffffff
		overflow: hidden

	.coursehead
		padding: 32px 32px 22px
		.code
			font-family: "Manrope", sans-serif
			font-size: 20px
			font-weight: 500
			line-height: 130%
			color: var(--green)
		.title
			margin-top: 8px
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 600
			line-height: 130%
			letter-spacing: -0.5px
			color: var(--dark)

	.divider
		height: 1px
		background: var(--bg)

	.coursebody
		padding: 24px 32px 32px
		.label
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 500
			line-height: 110%
			letter-spacing: 0.58px
			text-transform: uppercase
			color: var(--muted)

	.dates
		display: flex
		flex-wrap: wrap
		align-items: center
		gap: 12px
		margin-top: 12px

	.date
		display: inline-flex
		align-items: center
		height: 44px
		padding: 0 16px
		border-radius: 8px
		background: #e5f9ef
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		color: var(--dark)
		white-space: nowrap
		text-transform: uppercase
		&.soon
			text-transform: uppercase

	.year
		padding: 0 8px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 110%
		letter-spacing: 0.58px
		color: var(--muted)

	.link
		display: inline-flex
		align-items: center
		gap: 8px
		margin-top: 32px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 700
		line-height: 140%
		letter-spacing: 0.9px
		text-transform: uppercase
		color: var(--dark)
		img
			display: block
			width: 24px
			height: 24px
			flex-shrink: 0
			transition: transform 0.25s
		+h
			color: var(--green)
			img
				transform: translateX(5px)

	.schedule .note
		margin-top: 56px
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		text-align: center
		color: var(--dark)
		text-transform: uppercase
		.brace
			color: var(--green)

	+s(l)
		.schedule .heading
			font-size: 40px

	+s(m)
		.schedule
			padding: 48px 0
		.schedule .heading
			font-size: 26px
		.schedule .group
			margin-top: 32px
		.grouphead
			align-items: flex-start
			gap: 16px
			.icon
				width: 32px
				height: 32px
				border-radius: 8px
				img
					width: 16px
					height: 16px
			.title
				font-size: 18px
				line-height: 120%
				letter-spacing: 0
		.courses
			margin-top: 20px
			gap: 10px
		.coursehead
			padding: 16px
			.code
				font-size: 14px
				line-height: 120%
			.title
				margin-top: 6px
				font-size: 16px
				font-weight: 500
				line-height: 120%
				letter-spacing: 0
		.coursebody
			padding: 16px
			.label
				font-size: 14px
		.dates
			gap: 4px
			margin-top: 16px
		.date
			height: 32px
			padding: 5px 8px
			font-size: 16px
		.year
			display: inline-flex
			align-items: center
			height: 32px
			font-size: 14px
			padding: 5px 8px
		.link
			justify-content: space-between
			width: 100%
			gap: 12px
			margin-top: 24px
			font-size: 14px
		.schedule .note
			margin-top: 32px
			font-size: 16px
</style>
