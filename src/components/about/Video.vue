<script>
(() => {
	const banner = document.querySelector('div.banner')
	const video = banner.querySelector('video')
	banner.addEventListener('click', event => {
		banner.classList.toggle('play')
		banner.classList.contains('play') ? video.play() : video.pause()
	})
})()
</script>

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
			div.banner
				div.control
					img(src="src/assets/images/logo.svg").logo
					hr
					div.watch
						img(src="src/assets/images/icon-play.svg")
						span Смотреть видео
				video(src="src/assets/background.mp4" poster="src/assets/images/hero.webp" preload="none" muted loop)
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
			min-width: 221px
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
		cursor: pointer
		position: relative
		display: block
		margin-top: 24px
		video
			width: 100%
			border-radius: 24px
		div.control
			display: grid
			grid-auto-flow: column
			grid-auto-columns: max-content
			align-items: center
			grid-gap: clamp(24px, 6.25vw, 100px)
			position: absolute
			top: 50%
			left: 50%
			transform: translate(-50%, -50%)
			transition: grid-gap 0.5s
			img.logo
				width: clamp(100px, 25.375vw, 406px)
				min-width: 140px
				height: auto
			hr
				width: 1px
				height: clamp(40px, 10vw, 160px)
				background: white
				opacity: 0.5
			div.watch
				display: grid
				grid-auto-flow: column
				grid-auto-columns: max-content
				align-items: center
				grid-gap: clamp(12px, 2.875vw, 46px)

				img
					width: clamp(16px, 4vw, 64px)
					min-width: 16px
					aspect-ratio: 1 / 1

				span
					font-family: "JetBrains Mono", monospace
					font-weight: 700
					font-size: 20px
					line-height: 140%
					letter-spacing: 1px
					text-transform: uppercase
					color: white
					+s(l)
						font-size: 18px
					+s(m)
						font-size: 16px
					+s(s)
						font-size: 14px
					+s(xs)
						font-size: 12px
		+h
			div.control
				grid-gap: clamp(32px, 8vw, 140px)

		&.play
			div.control
				display: none
	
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
			video
				border-radius: 16px
			div.control
				img.logo
					width: clamp(99px, 27.5vw, 244px)
					min-width: 0
		.center
			margin-top: 32px
		.button
			min-height: 56px
			font-size: 18px
</style>
