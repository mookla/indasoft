<template lang="pug">
	section.seminars
		img.art(src="src/assets/images/rings.webp" alt="" width="1141" height="1287")
		div.wrap.reveal
			div.text
				p.eyebrow
					span.brace {
					|  Семинары по программным продуктам
					span.brace  }
				p.paragraph Семинары ориентированы на разработчиков и пользователей автоматизированных систем управления технологическими процессами.
				p.paragraph Каждый семинар включает лекции и практические задания для закрепления навыков работы с ПО. Их ведут опытные инструкторы, помогая участникам не только разобраться в возможностях ПО, но и научиться эффективно применять его в работе.
				p.formats
					span.accent Форматы участия:
					|  очный, онлайн, гибридный, выездной.
				p.accent Что получают участники?
				ul.gains
					li практические навыки работы с ПО;
					li комплект фирменных учебных материалов;
					li сертификат участника.
				p.formats
					span.accent Время занятий:
					|  с 10 часов до 18 часов.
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

	.seminars
		min-height: 642px
		padding: 80px 0
		overflow: hidden
		background: #ffffff

	.seminars .art
		position: absolute
		top: 0
		left: 50%
		z-index: 0
		width: 1141px
		max-width: none
		height: 1287px
		pointer-events: none
		transform: translate(-15%, -20%)

	.seminars .wrap
		position: relative
		z-index: 1

	.seminars .text
		max-width: 615px

	.paragraph
		margin-top: 40px
		font-family: "Manrope", sans-serif
		font-size: 18px
		font-weight: 500
		line-height: 128%
		color: var(--dark)
		& + .paragraph
			margin-top: 16px

	.formats
		margin-top: 24px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--dark)

	.accent
		color: var(--green)
		font-size: 16px
		font-weight: 600
		margin-top: 24px

	.gains
		display: grid
		gap: 8px
		margin: 8px 0 20px

	.gains li
		position: relative
		padding-left: 30px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--dark)
		&::before
			content: ''
			position: absolute
			top: 7px
			left: 8px
			width: 6px
			height: 6px
			border-radius: 50%
			background: var(--green)

	+s(l)
		.seminars .art
			width: 800px
			height: 901px
			transform: translate(0, -18%)
			opacity: 0.9

	+s(m)
		.seminars
			min-height: 0
			padding: 48px 0
		.seminars .art
			display: none
		.eyebrow
			font-size: 16px
		.paragraph
			margin-top: 28px
			font-size: 16px
		.formats
			font-size: 14px
			margin-top: 16px
		.accent
			margin-top: 16px
			font-size: 14px
		.gains li
			font-size: 14px
</style>
