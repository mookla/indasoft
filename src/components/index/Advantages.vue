<template lang="pug">
	section.advantages#advantages
		img.art.full(src="src/assets/images/cube.webp" alt="" width="1132" height="837")
		div.wrap
			p.eyebrow.intro
				span.brace {
				|  преимущества
				span.brace  }
			h2.heading.intro Почему цифровая промышленная платформа «ИндаСофт»
			div.cards.stagger
				article.card.one
					h3 Современные информационные системы
					p Создание современных информационных систем для управления производством и лабораторной деятельностью с учетом отраслевой специфики и задач конкретного предприятия.
				article.card.two
					h3 Открытая архитектура
					p Развитие решений за счет дополнительных сервисов «ИндаСофт», а также интеграции со сторонними сервисами и платформенными компонентами.
				article.card.three
					h3 Самостоятельное создание и развитие решений
					p Возможность конечным заказчикам и системным интеграторам самостоятельно создавать, развивать и масштабировать собственные решения. На их базе информационные системы могут строиться как в on-premise инфраструктуре, так и в облачной среде.
				article.card.four
					h3 Гибкая цифровая основа
					p Не закрытый программный продукт, а гибкая цифровая основа для поэтапного развития производственного управления.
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
		position: relative
		min-height: 1100px
		padding: 80px 0 60px
		overflow: hidden
		color: #ffffff
		background: radial-gradient(ellipse 65% 60% at 50% 58%, #2368e6 0%, #124bc6 40%, #082f90 74%, #041c62 100%)

	.advantages .art
		position: absolute
		left: 50%
		bottom: -12px
		z-index: 0
		width: 1132px
		max-width: none
		height: auto
		transform: translateX(-46%)
		pointer-events: none

	.advantages .wrap
		position: relative
		z-index: 1

	.advantages .eyebrow
		color: #ffffff
		text-align: center

	.advantages .heading
		margin-top: 32px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		text-align: center
		color: #ffffff

	.advantages .cards
		position: relative
		height: 691px
		margin-top: 100px

	.advantages .card
		position: absolute
		width: 600px
		min-height: 236px
		padding: 24px
		border: 1px solid rgba(255, 255, 255, 0.22)
		border-radius: 16px
		background: rgba(36, 116, 244, 0.5)
		backdrop-filter: blur(18px)
		color: #ffffff
		h3
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 600
			line-height: 130%
			letter-spacing: -0.5px
		p
			margin-top: 16px
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
		&.one
			top: 0
			left: 50px
		&.two
			top: 286px
			left: 50px
		&.three
			top: 117px
			left: 790px
		&.four
			top: 403px
			left: 790px

	+s(l)
		.advantages .heading
			font-size: 40px
		.advantages .card
			width: 48%
			&.one,
			&.two
				left: 0
			&.three,
			&.four
				left: 52%

	+s(m)
		.eyebrow
			font-size: 16px
		.advantages
			min-height: 0
			padding: 56px 0 0
		.advantages .heading
			margin-top: 24px
			font-size: 28px
		.advantages .cards
			height: auto
			display: grid
			gap: 16px
			margin-top: 36px
			padding-bottom: 150px
		.advantages .card
			position: static
			width: 100%
			min-height: 0
			padding: 24px
			h3
				font-size: 20px
			p
				margin-top: 12px
				font-size: 15px
		.advantages .art
			width: 720px
			max-width: none
			bottom: 0
			transform: translateX(-54%)
</style>
