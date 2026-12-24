<template lang="pug">
	section.news
		div.wrap
			div.headline.intro
				p.eyebrow
					span.brace {
					|  новости
					span.brace  }
				a.more(href="#") Все новости
			div.cards.stagger
				button.card.promo(type="button" data-popup="subscribe")
					div.top
						div.mail
							include ../../assets/images/icon-mail-box.svg
						img.arrow(src="src/assets/images/icon-arrow-white.svg" alt="" width="24" height="24")
					p.text Подпишитесь на нашу рассылку, чтобы не пропустить важные мероприятия, анонсы и новости!
				a.card.event(href="/event")
					div.top
						span.date 04.07.26
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					h3.title Семинар «Контроль качества I-DS/LDS»
					p.text Построение системы автоматизации контроля качества и внутрилабораторного контроля. 5 дней, онлайн и очно.
				a.card.event(href="#")
					div.top
						span.date 04.05.26
						img.arrow(src="src/assets/images/icon-arrow-green.svg" alt="" width="24" height="24")
					h3.title Сертификат соответствия на ЛИМС I-DS/LDS получен
					p.text Сертификат № ТП 444-26 от ФБУ «НИЦ ПМ – Ростест» в Системе добровольной сертификации ПО средств измерений.
			div.center.intro
				button.button(type="button") Новости обновления ПО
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

	.button
		display: inline-flex
		align-items: center
		justify-content: center
		min-height: 64px
		padding: 0 34px
		border-radius: 12px
		background: var(--green)
		color: #ffffff
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 700
		line-height: 140%
		letter-spacing: 1px
		text-transform: uppercase
		white-space: nowrap
		transition: background 0.25s, transform 0.25s
		+h
			background: #00b356
			transform: translateY(-2px)

	.news
		padding: 80px 0
		background: #ffffff

	.headline
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px

	.more
		font-family: "JetBrains Mono", monospace
		font-size: 18px
		font-weight: 700
		line-height: 140%
		letter-spacing: 0.9px
		color: var(--dark)
		transition: all 0.5s
		+h
			color: var(--green)
			text-decoration: underline
			text-underline-offset: 5px

	.news .cards
		display: grid
		grid-template-columns: repeat(3, minmax(0, 1fr))
		gap: 32px
		margin-top: 48px

	.news .card
		display: flex
		flex-direction: column
		min-height: 220px
		padding: 24px
		border-radius: 16px
		text-align: left
		transition: transform 0.25s, box-shadow 0.25s
		+h
			transform: translateY(-4px)
			.mail
				svg
					path
						fill: var(--green)
			.arrow
				transform: translateX(6px)

		.mail
			display: grid
			align-items: center
			justify-items: center
			background: white
			width: 44px
			height: 44px
			border-radius: 12px
			svg
				path
					transition: all 0.5s

	.news .card.promo
		position: relative
		background: radial-gradient(182.33% 250.27% at 92.2% 100%, #1f5adf 25.58%, #002e95 100%)
		color: #ffffff
		overflow: hidden
		+h
			&:after
				opacity: 1
		& > *
			position: relative
			z-index: 1
		&::after
			content: ''
			display: block
			position: absolute
			top: 0
			left: 0
			width: 100%
			height: 100%
			background: radial-gradient(182.33% 250.27% at 92.2% 100%, #4076f1 40.19%, #002e95 100%)
			opacity: 0
			transition: opacity 0.5s

	.news .card.event
		background: var(--card)
		color: var(--dark)
		transition: background 0.5s
		+h
			background: #E5F9EF

	.news .top
		display: flex
		align-items: center
		justify-content: space-between
		gap: 16px
		img
			flex-shrink: 0
			transition: all 0.4s

	.news .date
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 110%
		letter-spacing: 0.58px
		color: var(--green)

	.news .card.promo .text
		margin-top: 26px
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 600
		line-height: 130%
		letter-spacing: -0.5px

	.news .card.event .title
		margin-top: 46px
		font-family: "Manrope", sans-serif
		font-size: 20px
		font-weight: 500
		line-height: 130%
		color: var(--dark)

	.news .card.event .text
		margin-top: 16px
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 400
		line-height: 140%
		letter-spacing: 0.3px
		color: rgba(0, 2, 17, 0.7)

	.center
		margin-top: 48px
		text-align: center

	+s(m)
		.eyebrow
			font-size: 16px
		.news
			padding: 48px 0
		.more
			font-size: 16px
			letter-spacing: 0.89px
		.news .cards
			grid-template-columns: 1fr
			gap: 8px
			margin-top: 32px
		.news .card
			min-height: 0
			padding: 20px
		.news .card .mail
			width: 30px
			height: 30px
			border-radius: 8px
			svg
				width: 16px
				height: 16px
		.news .card.promo .text
			margin-top: 14px
			font-size: 18px
			font-weight: 400
			line-height: 130%
			letter-spacing: 0.3px
		.news .card.event .title
			margin-top: 16px
			font-size: 16px
			font-weight: 500
			line-height: 120%
		.news .card.event .text
			margin-top: 16px
		.center
			margin-top: 32px
		.button
			min-height: 56px
			font-size: 18px
</style>
