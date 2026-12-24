<template lang="pug">
	section.cta
		video(src="src/assets/background.mp4" autoplay muted loop) 
		div.wrap
			div.panel.reveal
				h2 Проанализируем Ваши задачи<br>и предложим решение
				div.side
					p Оставьте запрос для обсуждения Ваших задач, и мы свяжемся с Вами в ближайшее время
					button.button(type="button" data-popup="request") Отправить запрос
</template>

<style lang="sass" scoped>
	video
		grid-column: full
		position: absolute
		top: 0
		left: 0
		width: 100%
		height: 100%
		object-fit: cover
		object-position: center center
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

	.cta
		padding: 138px 0
		color: #ffffff

	.cta .panel
		display: flex
		align-items: flex-start
		justify-content: space-between
		gap: 40px
		padding: 48px
		border: 1px solid rgba(255, 255, 255, 0.25)
		border-radius: 32px
		background: rgba(36, 116, 244, 0.5)
		backdrop-filter: blur(16px)

	.cta h2
		max-width: 742px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px

	.cta .side
		flex-shrink: 0
		width: 516px
		p
			font-family: "Manrope", sans-serif
			font-size: 20px
			font-weight: 400
			line-height: 130%
			letter-spacing: 0.5px
		.button
			min-width: 300px
			margin-top: 32px

	+s(l)
		.cta h2
			font-size: 40px
		.cta .side
			width: 420px

	+s(m)
		.cta
			padding: 48px 0
		.cta .panel
			flex-direction: column
			align-items: stretch
			gap: 16px
			padding: 20px
			border-radius: 24px
		.cta h2
			font-size: 22px
			font-weight: 500
			line-height: 120%
		.cta .side
			width: 100%
			p
				font-size: 16px
			.button
				width: 100%
				min-width: 0
				min-height: 56px
				margin-top: 24px
				font-size: 18px
</style>
