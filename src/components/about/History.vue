<template lang="pug">
	section.history
		div.wrap
			div.titlebox.reveal
				h2 История развития направлений деятельности
			div.timeline.reveal
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 1996
						div.list
							p Активное продвижение на российский рынок передовых решений ведущих мировых вендоров (АСУТП, MES)
							p Локализация ПО, техническая поддержка
							p Обучение заказчиков
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 2002
						div.list
							p Локальные Windows приложения
							p Клиент — серверные приложения Windows
							p.accent Разработка и внедрение собственного ПО
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 2010
						div.list
							p Наукоёмкие приложения (НИОКР)
							p Локализация программных продуктов, техническая поддержка, обучение заказчиков.
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 2014
							span.tag
								| Первое поколение 
								b I-DS/P
						div.list
							p Информационная платформа РВ
							p БДРВ
							p Потоковые вычисления
							p Тонкий WEB клиент
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 2019
						div.list
							p Переход на ОС Linux
							p Перевод ПО на Open Source решения
				article.era
					div.scale
					div.mark
					div.content
						div.head
							h3.year 2021-2026
							span.tag
								| Второе поколение 
								b I-DS (Open)
						div.list
							p.big Единая цифровая информационная платформа
</template>

<style lang="sass" scoped>
	.history
		padding-top: 80px
		background: #ffffff

	.history .wrap
		display: grid
		grid-template-columns: 615px minmax(0, 1fr)
		gap: 32px
		align-items: start

	.titlebox h2
		max-width: 615px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--dark)

	.timeline
		background: repeating-linear-gradient(to bottom, transparent 0 6px, #e7f0fb 6px 7px) left top / 32px 100% no-repeat

	.era
		display: grid
		grid-template-columns: 32px 40px minmax(0, 1fr)
		padding-bottom: 32px
		&:last-child
			padding-bottom: 80px

	.scale
		padding-top: 20px
		&::before
			content: ''
			display: block
			width: 32px
			height: 1px
			background: var(--green)

	.mark
		position: relative
		&::before
			content: ''
			position: absolute
			top: 13px
			left: 15px
			width: 10px
			height: 10px
			border-radius: 50%
			background: var(--green)
			box-shadow: 0 0 0 3px #b9f2d4
		&::after
			content: ''
			position: absolute
			top: 26px
			bottom: -80px
			left: 19px
			width: 1px
			background: #e7f0fb

	.head
		display: flex
		flex-wrap: wrap
		align-items: center
		gap: 8px 12px
		min-height: 38px

	.year
		font-family: "JetBrains Mono", monospace
		font-size: 32px
		font-weight: 500
		line-height: 120%
		color: var(--dark)

	.tag
		display: inline-flex
		align-items: center
		height: 36px
		padding: 8px 16px
		border-radius: 8px
		background: #e5f9ef
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 400
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--dark)
		white-space: nowrap
		b
			margin-left: 4px
			font-weight: 700

	.list
		display: grid
		gap: 8px
		margin-top: 16px
		p
			font-family: "Manrope", sans-serif
			font-size: 14px
			font-weight: 400
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--muted)
		.accent
			color: var(--green)
		.big
			font-size: 20px
			font-weight: 500
			line-height: 130%
			color: var(--green)

	+s(l)
		.history .wrap
			grid-template-columns: 400px minmax(0, 1fr)
		.titlebox h2
			font-size: 40px

	+s(m)
		.history
			padding-top: 48px
		.history .wrap
			display: block
		.titlebox h2
			font-size: 32px
		.timeline
			margin-top: 40px
			background-size: 24px 100%
		.era
			grid-template-columns: 24px 30px minmax(0, 1fr)
			padding-bottom: 36px
			&:last-child
				padding-bottom: 40px
		.scale
			padding-top: 16px
			&::before
				width: 24px
		.mark
			&::before
				top: 10px
				left: 6px
				width: 9px
				height: 9px
			&::after
				top: 22px
				bottom: -40px
				left: 10px
		.head
			gap: 8px
		.year
			font-size: 28px
		.tag
			height: auto
			min-height: 36px
			padding: 8px 16px
			background: var(--card)
			font-size: 14px
		.list
			margin-top: 12px
			p
				font-size: 14px
			.big
				font-size: 20px
</style>
