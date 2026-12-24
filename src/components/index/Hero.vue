<script>
(() => {
	const hero = document.querySelector('.hero')

	if (!hero) return

	const tagsBlock = hero.querySelector('.tags.intro')

	if (!tagsBlock) return

	const tags = Array.from(tagsBlock.querySelectorAll('.tag'))

	if (!tags.length) return

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

	const groups = []

	for (let i = 0; i < tags.length; i += 2) {
		groups.push(tags.slice(i, i + 2))
	}

	let current = 0
	let timeoutId = null

	const hideAll = () => {
		tags.forEach(tag => tag.classList.remove('show'))
	}

	const showGroup = () => {
		hideAll()
		groups[current].forEach(tag => tag.classList.add('show'))
	}

	const showNext = () => {
		hideAll()
		window.clearTimeout(timeoutId)
		timeoutId = window.setTimeout(() => {
			current = (current + 1) % groups.length
			groups[current].forEach(tag => tag.classList.add('show'))
		}, 450)
	}

	tagsBlock.classList.add('cycling')
	showGroup()
	window.setInterval(showNext, 2400)
})()
</script>

<template lang="pug">
	section.hero
		video(src="src/assets/background.mp4" autoplay muted loop)
		div.wrap
			h1.title.intro
				span.green Помогаем промышленным предприятиям
				|  превращать цифровые технологии, данные и математические алгоритмы в эффективность, управляемость и стратегическое преимущество
			div.tags.intro
				a.tag.first(href="#about") Цифровизация производства
				a.tag.second(href="#advantages") Открытая индустриальная платформа
				a.tag.extra(href="#") Партнерская экосистема
				a.tag.extra(href="#") Цифровые сервисы I-DS
				a.tag.extra(href="#") Диспетчеризация
				a.tag.extra(href="#") Технологический мониторинг
				a.tag.extra(href="#") Производственный учет
				a.tag.extra(href="#") ЛИМС
				a.tag.extra(href="#") Календарное планирование
			div.bottom.intro
				p.note «ИндаСофт» — российский разработчик цифровых сервисов уровня MES с опытом в промышленной автоматизации с 1996 года.
				a.button(href="/about") О компании
</template>

<style lang="sass" scoped>
	.green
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

	.hero
		min-height: 900px
		background: #0a2aa0
		color: #ffffff
		overflow: hidden

	.hero video
		grid-column: full
		position: absolute
		inset: 0
		z-index: 0
		width: 100%
		height: 100%
		max-width: none
		object-fit: cover
		object-position: center center

	.hero .wrap
		position: relative
		z-index: 1
		display: flex
		flex-direction: column
		min-height: 900px
		padding-top: 191px

	.hero .title
		max-width: 1291px
		font-family: "Jura", sans-serif
		font-size: 50px
		font-weight: 700
		line-height: 110%
		text-transform: uppercase
		color: #ffffff

	.hero .tags
		position: relative
		height: 153px
		margin-top: 54px

	.hero .tag
		position: absolute
		display: inline-flex
		align-items: center
		height: 63px
		padding: 0 20px
		border-radius: 12px
		font-family: "Manrope", sans-serif
		font-size: 22px
		font-weight: 500
		line-height: 140%
		color: #ffffff
		white-space: nowrap
		transition: transform 0.25s, background 0.25s, opacity 0.45s, visibility 0.45s
		border: 1px solid rgba(255, 255, 255, 0.22)
		background: rgba(36, 116, 244, 0.3)
		backdrop-filter: blur(10px)
		+h
			transform: translateY(-3px)
			background: linear-gradient(#164fa980, #164fa980) padding-box, linear-gradient(135deg, #ffffff, rgba(255, 255, 255, 0)) border-box
		&.first
			top: 35px
			left: 30px
		&.second
			top: 0
			left: 596px
		&.extra
			opacity: 0
			visibility: hidden
			pointer-events: none
			&:nth-of-type(3)
				top: 90px
				left: 161px
			&:nth-of-type(4)
				top: 45px
				left: 734.5px
			&:nth-of-type(5)
				top: 15px
				left: 87.5px
			&:nth-of-type(6)
				top: 80px
				left: 638px
			&:nth-of-type(7)
				top: 55px
				left: 222px
			&:nth-of-type(8)
				top: 10px
				left: 826.5px
			&:nth-of-type(9)
				top: 70px
				left: 332px
			&.show
				opacity: 1
				visibility: visible
				pointer-events: auto

	.hero .tags.cycling .tag:not(.show)
		opacity: 0
		visibility: hidden
		pointer-events: none

	.hero .bottom
		display: flex
		align-items: center
		justify-content: space-between
		gap: 32px
		margin-top: auto
		padding-bottom: 62px

	.hero .note
		max-width: 672px
		font-family: "Manrope", sans-serif
		font-size: 20px
		font-weight: 400
		line-height: 130%
		letter-spacing: 0.5px
		color: #ffffff

	.hero .button
		min-width: 313px

	+s(l)
		.hero .title
			font-size: 42px
		.hero .tag
			font-size: 18px
		.hero .tag.second
			left: 440px

	+s(m)
		.hero
			min-height: 0
		.hero .wrap
			min-height: 0
			padding-top: 172px
			padding-bottom: 32px
		.hero .title
			font-size: 18px
			line-height: 110%
			.green
				display: block
				margin-bottom: 8px
				font-size: 36px
				line-height: 110%
		.hero .tags
			height: 137px
			margin-top: 24px
		.hero .tag
			height: auto
			padding: 14px 16px
			font-size: 16px
			white-space: normal
			&.first
				top: 87px
				left: 60px
				max-width: 262px
				white-space: nowrap
			&.second
				top: 0
				left: 0
				max-width: 269px
			&.extra
				white-space: nowrap
				&:nth-of-type(3)
					top: 87px
					left: 0
				&:nth-of-type(4)
					top: 10px
					left: 110px
				&:nth-of-type(5)
					top: 10px
					left: 0
				&:nth-of-type(6)
					top: 87px
					left: 55px
				&:nth-of-type(7)
					top: 87px
					left: 98px
				&:nth-of-type(8)
					top: 10px
					left: 20px
				&:nth-of-type(9)
					top: 0
					left: 0
		.hero .bottom
			flex-direction: column
			align-items: stretch
			gap: 24px
			margin-top: 24px
			padding-bottom: 0
		.hero .note
			max-width: none
			font-size: 16px
			font-weight: 500
			line-height: 120%
		.hero .button
			width: 100%
			min-width: 0
			min-height: 56px
			font-size: 18px
</style>
