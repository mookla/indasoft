<template lang="pug">
	section.content
		div.wrap
			div.schedule.reveal
				h2.heading Расписание
				div.calendar
					div.period
						p.year 2026
						div.dates
							span.date.current 07–11 ДЕК
					div.period
						p.year 2027
						div.dates
							span.date 19–23 окт
							span.date 24–30 янв
							span.date 01–05 фев
							span.date 07–10 фев
							span.date 12–16 фев
							span.date 28 фев – 03 мар
							span.date 05–10 марта
							span.date 11–13 мар
							span.date 18–21 мар
							span.date 24–28 мар
				button.button(type="button" data-registration) Оставить заявку
			aside.facts.reveal
				div.card
					div.fact
						p.label Продолжительность
						p.value 5 дней
					hr.line
					div.fact
						p.label Состав группы
						p.value От 4 человек
					hr.line
					div.fact
						p.label Формат участия
						p.value Очный / онлайн
			div.about.reveal
				p.eyebrow
					span.brace {
					|  Описание
					span.brace  }
				div.paragraphs
					p Семинар включает лекции и практические занятия на базе программного обеспечения I-DS/PC компании «ИндаСофт».
					p Программа ориентирована на ИТР системы диспетчеризации и администраторов по сопровождению системы.
			div.files.reveal
				h3.title Файлы программы семинара
				div.file
					img.icon(src="src/assets/images/icon-file.svg" alt="" width="32" height="32")
					div.info
						span.name Программа семинара
						span.meta PDF · 167 КБ
					a.download(href="#" download aria-label="Скачать программу семинара")
						img(src="src/assets/images/icon-download.svg" alt="" width="24" height="24")
			a.bottomlink(href="/training").reveal
				img(src="src/assets/images/icon-arrow-left.svg" alt="" width="24" height="24")
				span К списку семинаров
</template>

<style lang="sass" scoped>
	.content
		padding: 80px 0
		background: #ffffff

	.schedule
		grid-area: Schedule

	.wrap
		display: grid
		grid-template-areas: 'Schedule Facts' 'About Facts' 'Files Facts' 'Link Facts'
		grid-template-columns: 1fr 440px
		grid-gap: 50px 120px

	.schedule .heading
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px
		color: var(--green)

	.calendar
		display: grid
		gap: 20px
		margin-top: 32px

	.year
		font-family: "JetBrains Mono", monospace
		font-size: 14px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		color: var(--muted)

	.dates
		display: flex
		flex-wrap: wrap
		gap: 12px
		margin-top: 12px

	.date
		display: inline-flex
		align-items: center
		height: 44px
		padding: 0 16px
		border-radius: 8px
		background: #e5f9ef
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		color: var(--dark)
		white-space: nowrap
		transition: background 0.2s, transform 0.2s
		text-transform: uppercase
		+h
			background: #c9f2df
			transform: translateY(-2px)
		&.current
			background: #ccf3df
		&.soon
			text-transform: uppercase

	.button
		display: inline-flex
		align-items: center
		justify-content: center
		min-width: 313px
		min-height: 64px
		margin-top: 40px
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
		transition: background 0.25s, transform 0.25s
		+h
			background: #00b356
			transform: translateY(-2px)

	.details
		grid-area: Details
		display: grid
		grid-gap: 32px

	.eyebrow
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 400
		line-height: 140%
		letter-spacing: 1px
		text-transform: uppercase
		color: var(--dark)
		.brace
			color: var(--green)

	.paragraphs
		display: grid
		gap: 16px
		margin-top: 32px
		p
			font-family: "Manrope", sans-serif
			font-size: 18px
			font-weight: 500
			line-height: 145%
			color: var(--dark)

	.facts
		grid-area: Facts

	.facts .card
		position: sticky
		top: 80px
		display: grid
		gap: 24px
		padding: 32px
		border-radius: 16px
		background: var(--card)

	.fact
		.label
			font-family: "JetBrains Mono", monospace
			font-size: 14px
			font-weight: 400
			line-height: 140%
			letter-spacing: 1px
			text-transform: uppercase
			color: var(--muted)
		.value
			margin-top: 8px
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 600
			line-height: 130%
			color: var(--dark)

	.facts .line
		height: 1px
		background: var(--green)

	.about
		grid-area: About

	.files
		grid-area: Files
		.title
			font-family: "Manrope", sans-serif
			font-size: 24px
			font-weight: 600
			line-height: 130%
			letter-spacing: -0.5px
			color: var(--green)

	.file
		display: flex
		align-items: center
		gap: 17px
		min-height: 106px
		margin-top: 20px
		padding: 24px 25px
		border: 1px solid var(--border)
		border-radius: 12px
		background: #ffffff
		.icon
			flex-shrink: 0
			width: 32px
			height: 32px
		.info
			display: flex
			flex: 1
			flex-direction: column
			gap: 8px
			min-width: 0
		.name
			font-family: "Manrope", sans-serif
			font-size: 20px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--dark)
		.meta
			font-family: "Manrope", sans-serif
			font-size: 14px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--muted)
		.download
			display: block
			flex-shrink: 0
			width: 24px
			height: 24px
			img
				display: block
				width: 24px
				height: 24px
				transition: transform 0.25s
			+h
				img
					transform: translateY(3px)

	.bottomlink
		grid-area: Link
		justify-self: start
		display: inline-flex
		align-items: center
		gap: 12px
		margin-top: 18px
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

	+s(l)
		.wrap
			grid-gap: 40px
			grid-template-columns: 1fr 320px
		.schedule .heading
			font-size: 40px

	+s(m)
		.wrap
			grid-template-columns: 1fr
			grid-template-areas: 'Schedule' 'About' 'Facts' 'Files' 'Link'
			grid-gap: 24px
		.content
			padding: 48px 0
		.schedule .heading
			font-size: 28px
		.calendar
			gap: 16px
			margin-top: 24px
		.dates
			gap: 8px
			margin-top: 10px
		.date
			height: 36px
			padding: 0 12px
			font-size: 16px
		.button
			width: 100%
			min-width: 0
			min-height: 56px
			margin-top: 28px
			font-size: 18px
		.details
			display: flex
			flex-direction: column
			gap: 28px
			margin-top: 40px
		.eyebrow
			font-size: 16px
		.paragraphs
			gap: 16px
			margin-top: 24px
			p
				font-size: 15px
				line-height: 145%
		.about
			margin-top: 24px
		.facts .card
			gap: 16px
			padding: 24px
		.fact
			.value
				font-size: 18px
		.files .title
			font-size: 20px
		.file
			min-height: 100px
			margin-top: 16px
			padding: 20px 16px
			gap: 12px
			.name
				font-size: 16px
		.bottomlink
			margin-top: 24px
</style>
