<template lang="pug">
	section.hero
		div.wrap
			nav.crumbs.intro
				a(href="/") Главная
				img(src="src/assets/images/icon-chevron-right.svg" alt="" width="16" height="16")
				span Тренинг-центр
			h1.title.intro Тренинг-центр
			p.lead.intro
				span.green На базе компании «ИндаСофт» работает тренинг-центр,<br>
				| в котором регулярно проводятся семинары по предлагаемому нами программному обеспечению.
</template>

<style lang="sass" scoped>
	.green
		color: var(--green)

	.hero
		padding-top: 40px
		padding-bottom: 80px
		background: var(--bg)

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

	.hero .title
		margin-top: 40px
		font-family: "Jura", sans-serif
		font-size: 50px
		font-weight: 700
		line-height: 110%
		text-transform: uppercase
		color: var(--green)

	.hero .lead
		max-width: 1110px
		margin-top: 60px
		font-family: "Jura", sans-serif
		font-size: 30px
		font-weight: 700
		line-height: 110%
		text-transform: uppercase
		color: var(--dark)

	+s(l)
		.hero .lead
			font-size: 26px

	+s(m)
		.hero
			padding-top: 24px
			padding-bottom: 32px
		.crumbs
			font-size: 13px
		.hero .title
			margin-top: 24px
			font-size: 36px
		.hero .lead
			margin-top: 8px
			font-size: 18px
</style>
