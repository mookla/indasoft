<template lang="pug">
	section.further
		div.wrap
			h2.heading.reveal Ближайшие семинары по другим продуктам
			div.list.stagger
				a.card(href="#")
					p.code Согласование данных I‑DS/DR
					h3.name Разработка моделей и построение системы автоматизации сведения материальных балансов
					span.link
						span Подробнее
						img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					p.code Контроль качества I‑DS/LDS
					h3.name Построение системы автоматизации процессов контроля качества и внутрилабораторного контроля
					span.link
						span Подробнее
						img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					p.code Контроль качества I‑DS/LDS
					h3.name Построение системы автоматизации процессов контроля качества и внутрилабораторного контроля
					span.link
						span Подробнее
						img(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
</template>

<style lang="sass" scoped>
	.further
		padding: 80px 0
		background: var(--card)

	.further .heading
		max-width: 1140px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--green)

	.list
		display: grid
		gap: 16px
		margin-top: 40px

	.card
		display: block
		padding: 32px
		border-radius: 16px
		background: #ffffff
		transition: transform 0.25s, box-shadow 0.25s
		+h
			transform: translateY(-3px)
			box-shadow: 0 18px 40px rgba(0, 2, 17, 0.08)
			.link
				color: var(--green)
				img
					transform: translateX(5px)

	.code
		font-family: "Manrope", sans-serif
		font-size: 18px
		font-weight: 500
		line-height: 120%
		color: var(--green)

	.name
		margin-top: 10px
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 600
		line-height: 130%
		letter-spacing: -0.5px
		color: var(--dark)

	.link
		display: inline-flex
		align-items: center
		gap: 8px
		margin-top: 24px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 700
		line-height: 140%
		letter-spacing: 0.9px
		text-transform: uppercase
		color: var(--dark)
		transition: color 0.2s
		img
			display: block
			width: 24px
			height: 24px
			transition: transform 0.25s

	+s(l)
		.further .heading
			font-size: 40px

	+s(m)
		.further
			padding: 48px 0
		.further .heading
			font-size: 32px
		.list
			gap: 16px
			margin-top: 32px
		.card
			padding: 24px
		.code
			font-size: 16px
		.name
			margin-top: 10px
			font-size: 18px
		.link
			margin-top: 24px
			font-size: 16px
</style>
