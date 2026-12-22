<template lang="pug">
	section.video
		div.wrap.reveal
			p.eyebrow
				span.brace {
				|  Видео о нас
				span.brace  }
			div.tags
				span.tag #ЦИФРОВИЗАЦИЯ
				span.tag #ДИСПЕТЧЕРИЗАЦИЯ
				span.tag #ПРОИЗВОДСТВЕННЫЙ УЧЕТ
				span.tag #УПРАВЛЕНИЕ КАЧЕСТВОМ
				span.tag #ЭНЕРГОМЕНЕДЖМЕНТ
				span.tag #КАЛЕНДАРНОЕ ПЛАНИРОВАНИЕ
			a.banner(href="#" aria-label="Смотреть видео")
				img(src="src/assets/images/video.webp" alt="Видео о компании ИндаСофт" width="1520" height="855")
			div.center
				a.button.ghost(href="#") Все видео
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
		transition: background 0.25s, transform 0.25s, border-color 0.25s, color 0.25s
		+h
			background: #00b356
			transform: translateY(-2px)
		&.ghost
			background: transparent
			border: 1px solid var(--border)
			color: var(--dark)
			+h
				background: var(--green)
				border-color: var(--green)
				color: #ffffff

	.video
		padding: 80px 0
		background: var(--bg)
		text-align: center

	.video .tags
		display: flex
		flex-wrap: wrap
		justify-content: center
		gap: 16px 10px
		max-width: 1000px
		margin: 48px auto 0

	.video .tag
		display: grid
		align-items: center
		justify-items: center
		height: 56px
		padding: 0 20px
		border-radius: 16px
		background: rgba(255, 255, 255, 0.5)
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 0.5px
		color: var(--dark)
		text-transform: uppercase

	.banner
		display: block
		margin-top: 24px
		img
			display: block
			width: 100%
			height: auto
			aspect-ratio: 1520 / 855
			object-fit: cover
			border-radius: 24px

	.center
		margin-top: 48px
		text-align: center

	+s(m)
		.eyebrow
			font-size: 16px
		.video
			padding: 48px 0
		.video .tags
			gap: 4px
			margin-top: 28px
		.video .tag
			height: 38px
			padding: 0 12px
			border-radius: 8px
			font-size: 14px
			letter-spacing: 0.5px
		.banner
			margin-top: 24px
			img
				aspect-ratio: 328 / 208
				border-radius: 16px
		.center
			margin-top: 32px
		.button
			min-height: 56px
			font-size: 18px
</style>
