<template lang="pug">
	section.hero
		video(src="../../assets/background.mp4" autoplay muted loop) 
		div.wrap
			h1.title.intro
				span.green Помогаем промышленным предприятиям
				|  превращать цифровые технологии, данные и математические алгоритмы в эффективность, управляемость и стратегическое преимущество
			div.tags.intro
				a.tag.first(href="#about") Цифровизация производства
				a.tag.second(href="#advantages") Открытая индустриальная платформа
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
		margin-top: 33px

	.hero .tag
		position: absolute
		display: inline-flex
		align-items: center
		height: 63px
		padding: 0 20px
		border: 1px solid transparent
		border-radius: 12px
		background: rgba(22, 79, 169, 0.3) padding-box, linear-gradient(135deg, #ffffff, rgba(255, 255, 255, 0)) border-box
		backdrop-filter: blur(12px)
		font-family: "Manrope", sans-serif
		font-size: 22px
		font-weight: 500
		line-height: 140%
		color: #ffffff
		white-space: nowrap
		transition: transform 0.25s, background 0.25s
		+h
			transform: translateY(-3px)
			background: rgba(22, 79, 169, 0.5) padding-box, linear-gradient(135deg, #ffffff, rgba(255, 255, 255, 0)) border-box
		&.first
			top: 35px
			left: 30px
		&.second
			top: 0
			left: 596px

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
			font-size: 30px
		.hero .tags
			display: flex
			flex-direction: column
			align-items: flex-start
			height: auto
			margin-top: 24px
		.hero .tag
			position: static
			height: auto
			min-height: 52px
			padding: 10px 16px
			font-size: 16px
			white-space: normal
			&.first
				order: 2
				align-self: flex-end
				margin-top: -4px
			&.second
				order: 1
		.hero .bottom
			flex-direction: column
			align-items: stretch
			gap: 24px
			margin-top: 8px
			padding-bottom: 0
		.hero .note
			max-width: none
			font-size: 15px
		.hero .button
			width: 100%
			min-width: 0
			min-height: 56px
			font-size: 18px
</style>
