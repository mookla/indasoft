<template lang="pug">
	section.hero
		div.wrap
			nav.crumbs.intro
				a(href="/") Главная
				img(src="src/assets/images/icon-arrow-right.svg" alt="" width="16" height="16")
				span О компании
			h1.title.intro О компании
			p.lead.intro
				span.green «ИндаCофт» разрабатывает и внедряет цифровые производственные системы
				|  на основе многолетнего опыта решения сложных задач предприятий-заказчиков.
			div.benefits.stagger
				article.benefit
					img(src="src/assets/images/icon-benefit-1.svg" alt="" width="45" height="56")
					div.text
						h3 Профессионализм
						p Высокопрофессиональный коллектив
				article.benefit
					img(src="src/assets/images/icon-benefit-2.svg" alt="" width="67" height="56")
					div.text
						h3 Богатый опыт
						p Более 30 лет опыта создания систем эффективного управления производством
				article.benefit
					img(src="src/assets/images/icon-benefit-3.svg" alt="" width="56" height="56")
					div.text
						h3 Решения
						p Собственные программные решения
				article.benefit
					img(src="src/assets/images/icon-benefit-4.svg" alt="" width="56" height="56")
					div.text
						h3 Научные разработки
						p Методологические и прикладные научные разработки
</template>

<style lang="sass" scoped>
	.green
		color: var(--green)

	.hero
		padding-top: 184px
		padding-bottom: 54px
		background: var(--bg)

	.crumbs
		display: flex
		align-items: center
		gap: 8px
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
		margin-top: 34px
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

	.benefits
		display: grid
		grid-template-columns: repeat(4, minmax(0, 1fr))
		gap: 32px
		margin-top: 120px

	.benefit
		img
			display: block
			height: 56px
			width: auto
			margin-bottom: 24px
		h3
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 400
			line-height: 130%
			letter-spacing: 0.3px
			color: var(--dark)
		p
			margin-top: 12px
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--muted)

	+s(l)
		.hero .lead
			font-size: 26px

	+s(m)
		.hero
			padding-top: 172px
			padding-bottom: 40px
		.crumbs
			font-size: 13px
		.hero .title
			margin-top: 24px
			font-size: 32px
		.hero .lead
			margin-top: 24px
			font-size: 18px
		.benefits
			grid-template-columns: 1fr
			gap: 16px
			margin-top: 24px
		.benefit
			display: flex
			align-items: center
			gap: 24px
			img
				height: 70px
				width: auto
				max-width: 70px
				margin-bottom: 0
				object-fit: contain
				flex-shrink: 0
			h3
				font-size: 18px
			p
				margin-top: 6px
				font-size: 14px
</style>
