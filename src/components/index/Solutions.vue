<template lang="pug">
	section.solutions
		div.wrap
			div.intro
				p.eyebrow
					span.brace {
					|  Решения
					span.brace  }
				h2.heading «ИндаСофт» предлагает
					span.green  высокотехнологичные решения, автоматизирующие бизнес-процессы управления производством
			div.grid.stagger
				a.card(href="#")
					img(src="src/assets/images/solution-1.webp" alt="Диспетчеризация производства" width="485" height="364")
					div.foot
						span.text Диспетчеризация производства, технологический мониторинг
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					img(src="src/assets/images/solution-2.webp" alt="Производственный учет" width="485" height="364")
					div.foot
						span.text Производственный учет, расчет материальных и энергетических балансов
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					img(src="src/assets/images/solution-3.webp" alt="Управление качеством" width="485" height="364")
					div.foot
						span.text Управление качеством, автоматизация лабораторной деятельности
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					img(src="src/assets/images/solution-4.webp" alt="Календарное планирование" width="485" height="364")
					div.foot
						span.text Календарное планирование, составление производственных расписаний
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				a.card(href="#")
					img(src="src/assets/images/solution-5.webp" alt="MES для предприятий" width="485" height="364")
					div.foot
						span.text MES для предприятий с дискретными и периодическими процессами
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
</template>

<style lang="sass" scoped>
	.green
		color: var(--green)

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

	.solutions
		padding: 80px 0
		background: #ffffff

	.solutions .eyebrow
		margin-top: 20px

	.solutions .heading
		max-width: 1200px
		margin-top: 32px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px

	.solutions .grid
		display: grid
		grid-template-columns: repeat(3, minmax(0, 1fr))
		gap: 32px
		margin-top: 100px

	.solutions .card
		display: block
		& > img
			display: block
			width: 100%
			height: auto
			aspect-ratio: 485 / 364
			object-fit: cover
			border-radius: 16px
			transition: opacity 0.5s

	.solutions .foot
		display: flex
		align-items: flex-start
		justify-content: space-between
		gap: 20px
		margin-top: 20px

	.solutions .text
		font-family: "Manrope", sans-serif
		font-weight: 500
		font-size: 18px
		line-height: 120%
		overflow: hidden
		display: -webkit-box
		-webkit-box-orient: vertical
		-webkit-line-clamp: 2
		color: var(--dark)

	.solutions .arrow
		flex-shrink: 0
		width: 32px
		height: 32px
		transition: transform 0.25s

	.solutions .card
		+h
			img
				opacity: 0.8
			.arrow
				transform: translateX(6px)
			.text
				color: var(--green)

	+s(l)
		.solutions .heading
			font-size: 40px

	+s(m)
		.eyebrow
			font-size: 16px
		.solutions
			padding: 48px 0
		.solutions .eyebrow
			margin-top: 0
		.solutions .heading
			margin-top: 24px
			font-size: 26px
		.solutions .grid
			grid-template-columns: 1fr
			gap: 24px
			margin-top: 32px
		.solutions .card > img
			border-radius: 16px
			height: 200px
			aspect-ratio: unset
		.solutions .foot
			margin-top: 12px
			gap: 16px
		.solutions .text
			font-size: 16px
</style>
