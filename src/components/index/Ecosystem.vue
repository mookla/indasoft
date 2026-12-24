<template lang="pug">
	section.ecosystem
		div.wrap
			div.row.first
				h2.heading.reveal Партнерская
					span.green  экосистема
				article.cell.right.reveal
					div.top
						img(src="src/assets/images/icon-eco-1.svg" alt="" width="56" height="56")
						span.num 01
					p.text Ведущие системные интеграторы и технологические партнеры
			div.row
				article.cell.reveal
					div.top
						img(src="src/assets/images/icon-eco-2.svg" alt="" width="56" height="56")
						span.num 02
					p.text Объединение лучших отраслевых компетенций и технологий
				article.cell.right.reveal
					div.top
						img(src="src/assets/images/icon-eco-3.svg" alt="" width="56" height="56")
						span.num 03
					p.text Масштабирование внедрений и расширение прикладных возможностей платформы
</template>

<style lang="sass" scoped>
	.green
		color: var(--green)

	.ecosystem
		padding: 80px 0
		background: #ffffff

	.ecosystem .row
		display: grid
		grid-template-columns: 712px minmax(0, 1fr)
		column-gap: 32px
		min-height: 212px

	.ecosystem .row.first
		position: relative
		margin-bottom: 80px
		&::after
			content: ''
			position: absolute
			left: 0
			right: 0
			bottom: -40px
			height: 1px
			background: var(--border)

	.ecosystem .heading
		max-width: 402px
		padding-top: 16px
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px

	.ecosystem .cell
		display: flex
		flex-direction: column
		padding: 16px 13px 16px 0

	.ecosystem .cell.right
		padding: 16px 45px 16px 32px
		border-left: 1px solid var(--border)

	.ecosystem .top
		display: flex
		align-items: flex-start
		justify-content: space-between
		padding-top: 0
		img
			display: block
			width: 56px
			height: 56px
			flex-shrink: 0

	.ecosystem .num
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 110%
		letter-spacing: 0.58px
		color: var(--border)

	.ecosystem .text
		max-width: 634px
		margin-top: 40px
		padding-bottom: 0
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 400
		line-height: 130%
		letter-spacing: 0.3px
		color: var(--dark)

	.ecosystem .row.first .text
		max-width: 411px

	+s(l)
		.ecosystem .row
			grid-template-columns: 1fr 1fr

	+s(m)
		.ecosystem
			padding: 48px 0
		.ecosystem .row
			display: flex
			flex-direction: column
			min-height: 0
		.ecosystem .row.first
			margin-bottom: 0
			border-bottom: 0
			&::after
				display: none
		.ecosystem .heading
			max-width: none
			padding: 0 0 20px
			font-size: 26px
		.ecosystem .row.first .cell
			border-top: 0
		.ecosystem .cell
			padding: 24px 0
			border-top: 1px solid var(--border)
		.ecosystem .cell.right
			padding: 24px 0
			border-left: 0
		.ecosystem .top
			padding-top: 0
			img
				width: 42px
				height: 42px
		.ecosystem .text
			margin-top: 16px
			padding-bottom: 0
			font-size: 18px
</style>
