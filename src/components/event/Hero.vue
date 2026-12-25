<template lang="pug">
	section.hero
		img.art(src="src/assets/images/rings.webp" alt="" width="1141" height="1287")
		div.wrap
			nav.crumbs.intro
				a(href="/") Главная
				img(src="src/assets/images/icon-chevron-right.svg" alt="" width="16" height="16")
				a(href="training")  Тренинг-центр
				img(src="src/assets/images/icon-chevron-right.svg" alt="" width="16" height="16")
				span СЕМИНАР
			a.back.intro(href="/training")
				img(src="src/assets/images/icon-arrow-left.svg" alt="" width="24" height="24")
				span К списку семинаров
			h1.title.intro Управление производством <span class="nowrap">I–DS/PC</span>
			p.lead.intro Построение системы автоматизации процессов управления производством.<br>Первичный производственный учет
</template>

<style lang="sass" scoped>
	.hero
		padding-top: 40px
		padding-bottom: 80px
		overflow: hidden
		background: var(--bg)

	.hero .art
		position: absolute
		top: 0
		left: 50%
		z-index: 0
		width: 875px
		max-width: none
		height: 987px
		pointer-events: none
		transform: translate(15%, -12%)

	.hero .wrap
		position: relative
		z-index: 1

	.nowrap
		white-space: nowrap

	.crumbs
		display: flex
		align-items: center
		gap: 6px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		text-transform: uppercase
		color: var(--dark)
		img
			width: 16px
			height: 16px

	.back
		display: inline-flex
		align-items: center
		gap: 12px
		margin-top: 40px
		font-family: "JetBrains Mono", monospace
		font-size: 16px
		font-weight: 700
		line-height: 140%
		text-transform: uppercase
		color: var(--dark)
		img
			display: block
			width: 24px
			height: 24px
			transition: transform 0.25s
		+h
			color: var(--green)
			img
				transform: translateX(-4px)

	.hero .title
		max-width: 800px
		margin-top: 24px
		font-family: "Jura", sans-serif
		font-size: 50px
		font-weight: 700
		line-height: 110%
		text-transform: uppercase
		color: var(--green)

	.hero .lead
		max-width: 860px
		margin-top: 46px
		font-family: "Jura", sans-serif
		font-size: 30px
		font-weight: 700
		line-height: 120%
		text-transform: uppercase
		color: var(--dark)

	+s(l)
		.hero .art
			width: 700px
			height: 790px
			transform: translate(25%, -10%)
		.hero .title
			font-size: 42px
		.hero .lead
			font-size: 26px

	+s(m)
		.hero
			padding-top: 24px
			padding-bottom: 300px
		.hero .art
			left: 50%
			top: 100%
			width: 492px
			height: 555px
			transform: translate(-50%, -65%)
		.crumbs
			font-size: 12px
			line-height: 150%
		.back
			display: none
		.hero .title
			margin-top: 24px
			font-size: 36px
			line-height: 115%
		.hero .lead
			margin-top: 16px
			font-size: 22px
			line-height: 130%
</style>
