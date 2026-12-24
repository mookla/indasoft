<template lang="pug">
	section.products
		img.art.full(src="src/assets/images/glass.webp" alt="" width="1247" height="720")
		div.wrap
			div.intro
				p.eyebrow
					span.brace {
					|  Продукты ИндаСофт
					span.brace  }
				h2.heading Цифровые сервисы I-DS
				p.lead Программное обеспечение, поставляемое компанией «ИндаСофт», за свою многолетнюю историю стало корпоративным стандартом для многих компаний в энергетике, нефтегазовой отрасли, химии, металлургии и других.
			div.catalog.stagger
				div.group
					h3.caption Прикладные цифровые сервисы I-DS
					div.items
						a.product(href="#")
							div.info
								span.code Цифровой сервис I-DS/PC
								span.name Управление производством
							img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
						a.product(href="#")
							div.info
								span.code Цифровой сервис I-DS/DR
								span.name Согласование данных
							img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
						a.product(href="#")
							div.info
								span.code Цифровой сервис I-DS/LDS
								span.name Управление лабораторией/ Контроль качества
							img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
						a.product(href="#")
							div.info
								span.code Цифровой сервис I-DS/PS
								span.name Календарное планирование
							img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
				div.more
					a.wide(href="#")
						span Базовые сервисы I-DS
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					a.wide(href="#")
						span Системные сервисы I-DS
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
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

	.products
		padding: 80px 0 120px
		background: #ffffff
		overflow: hidden

	.products .art
		position: absolute
		right: 0
		bottom: 0
		z-index: 0
		width: 1247px
		max-width: 85%
		height: auto
		pointer-events: none

	.products .wrap
		position: relative
		z-index: 1

	.products .heading
		margin-top: 32px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--green)

	.products .lead
		max-width: 1300px
		margin-top: 32px
		font-family: "Manrope", sans-serif
		font-size: 20px
		font-weight: 500
		line-height: 130%
		color: var(--dark)

	.catalog
		margin-top: 80px

	.group
		padding: 32px
		border-radius: 16px
		background: rgba(237, 243, 250, 0.7)
		backdrop-filter: blur(10px)

	.caption
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 600
		line-height: 130%
		letter-spacing: -0.5px
		color: var(--dark)

	.items
		display: grid
		grid-template-columns: repeat(4, minmax(0, 1fr))
		gap: 24px
		margin-top: 24px

	.product
		display: flex
		flex-direction: column
		justify-content: space-between
		height: 180px
		padding: 26px
		border-radius: 16px
		background: rgba(255, 255, 255, 0.7)
		backdrop-filter: blur(6px)
		transition: transform 0.25s, background 0.25s
		+h
			transform: translateY(-4px)
			background: #E5F9EF
		.arrow
			display: block
			width: 24px
			height: 24px
			transition: transform 0.4s
		+h
			.arrow
				transform: translateX(5px)

	.info
		display: flex
		flex-direction: column
		align-items: flex-start

	.code
		font-size: 16px
		font-weight: 400
		line-height: 140%
		letter-spacing: 0.5px
		text-transform: uppercase
		color: var(--green)

	.name
		margin-top: 10px
		font-family: "Manrope", sans-serif
		font-size: 20px
		font-weight: 500
		line-height: 130%
		color: var(--dark)

	.more
		display: grid
		gap: 24px
		width: 500px
		max-width: 100%
		margin-top: 24px

	.wide
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px
		min-height: 95px
		padding: 32px
		border-radius: 16px
		background: rgba(237, 243, 250, 0.7)
		backdrop-filter: blur(10px)
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 600
		line-height: 130%
		letter-spacing: -0.5px
		color: var(--dark)
		transition: background 0.25s, transform 0.25s
		+h
			background: #EDF3FA
			transform: translateY(-3px)
			img
				transform: translateX(5px)
		img
			display: block
			width: 24px
			height: 24px
			flex-shrink: 0
			transition: all 0.4s

	+s(l)
		.products .heading
			font-size: 40px

	+s(m)
		.eyebrow
			font-size: 16px
		.products
			padding: 48px 0 48px
		.products .heading
			margin-top: 24px
			max-width: 280px
			font-size: 26px
		.products .lead
			margin-top: 16px
			font-size: 16px
		.catalog
			margin-top: 20px
		.group
			padding: 16px
			background: var(--card)
		.caption
			font-size: 18px
			font-weight: 500
		.items
			grid-template-columns: 1fr
			gap: 8px
			margin-top: 16px
		.product
			flex-direction: row
			align-items: center
			gap: 12px
			height: auto
			min-height: 0
			padding: 18px 20px
			background: rgba(255, 255, 255, 0.85)
		.code
			font-size: 14px
		.name
			margin-top: 6px
			font-size: 12px
		.more
			gap: 8px
			width: 100%
			margin-top: 8px
		.wide
			min-height: 0
			padding: 16px 20px
			font-size: 16px
			background: rgba(237, 243, 250, 0.85)
		.products .art
			width: 760px
			max-width: none
			right: -320px
			opacity: 0.9
</style>
