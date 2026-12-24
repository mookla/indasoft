<script>
(() => {
const registration = document.querySelector('.registration')

if (registration) {
	const curtain = registration.querySelector('.curtain')
	const form = registration.querySelector('form')
	let syncSeminar = () => {}

	const close = () => {
		registration.classList.remove('open')
		document.body.classList.remove('lock')
	}

	const open = () => {
		registration.classList.add('open')
		document.body.classList.add('lock')
	}

	document.addEventListener('click', event => {
		const trigger = event.target.closest('[data-registration]')

		if (trigger) {
			event.preventDefault()
			open()
		}
	})

	curtain.addEventListener('click', close)
	registration.querySelector('.close').addEventListener('click', close)

	document.addEventListener('keydown', event => {
		if (event.key === 'Escape' && registration.classList.contains('open')) close()
	})

	registration.querySelectorAll('select').forEach(select => {
		select.addEventListener('change', () => {
			select.classList.toggle('filled', Boolean(select.value))
		})
	})

	const seminarSelect = form.querySelector('select.seminar')

	if (seminarSelect) {
		const wrap = document.createElement('div')
		wrap.className = 'custom-select'
		const button = document.createElement('button')
		button.type = 'button'
		button.className = 'field seminar'
		const value = document.createElement('span')
		value.className = 'value'
		const arrow = document.createElement('span')
		arrow.className = 'arrow'
		button.append(value, arrow)
		const list = document.createElement('ul')
		list.className = 'options'
		const options = Array.from(seminarSelect.options)

		options.forEach((option, index) => {
			const item = document.createElement('li')
			const choice = document.createElement('button')
			choice.type = 'button'
			choice.textContent = option.textContent
			choice.addEventListener('click', () => {
				seminarSelect.selectedIndex = index
				seminarSelect.dispatchEvent(new Event('change', { bubbles: true }))
				update()
				wrap.classList.remove('open')
			})
			item.append(choice)
			list.append(item)
		})

		const update = () => {
			const current = options[seminarSelect.selectedIndex] || options[0]
			value.textContent = current ? current.textContent : ''
			list.querySelectorAll('button').forEach((choice, index) => {
				choice.classList.toggle('selected', index === seminarSelect.selectedIndex)
			})
		}

		syncSeminar = update
		update()
		seminarSelect.parentNode.insertBefore(wrap, seminarSelect)
		seminarSelect.classList.add('native')
		wrap.append(button, list, seminarSelect)

		button.addEventListener('click', event => {
			event.stopPropagation()
			wrap.classList.toggle('open')
		})

		document.addEventListener('click', event => {
			if (!wrap.contains(event.target)) wrap.classList.remove('open')
		})
	}

	form.addEventListener('submit', event => {
		event.preventDefault()

		if (!form.checkValidity()) {
			form.reportValidity()
			return
		}

		registration.querySelector('.done').classList.add('show')
		form.reset()
		syncSeminar()
		form.querySelectorAll('select').forEach(select => select.classList.toggle('filled', Boolean(select.value)))
	})
}
})()
</script>

<template lang="pug">
	div.registration
		div.curtain
		div.window(role="dialog" aria-modal="true" aria-label="Записаться на семинар")
			button.close(type="button" aria-label="Закрыть")
				img(src="src/assets/images/icon-close-dark.svg" alt="" width="24" height="24")
			div.drag
			h2.title Записаться на семинар
			p.subtitle Управление производством I‑DS/PC
			form(novalidate)
				div.fields
					label.caption.seminar-caption(for="reg-seminar") Семинар
					div.select-block
						select.field.seminar.filled#reg-seminar(name="seminar" required aria-label="Семинар")
							option(value="pc-accounting" selected) Построение системы автоматизации процессов управления производством. Первичный производственный учет
							option(value="pc-monitoring") Построение системы автоматизации процессов управления производством. Технологический мониторинг
							option(value="lds-users") Работа пользователей в системе автоматизации процессов контроля качества и внутрилабораторного контроля
							option(value="lds-build") Построение системы автоматизации процессов контроля качества и внутрилабораторного контроля
							option(value="dr") Разработка моделей и построение системы автоматизации сведения материальных балансов
							option(value="pc-ro") Разработка пользовательских расширений мнемосхем I-DS/PC-RO
							option(value="rs") Разработка отчётов MS Excel, LibreOffice Calc с использованием I-DS/Datalink, SDK, API
							option(value="btm") Управление партиями и прослеживаемость
							option(value="mom") Управление производственными заданиями и операциями
							option(value="oee") Эффективность использования оборудования. Учет простоев оборудования и расчет OEE
					div.row
						div.group
							label.caption(for="reg-date") Дата участия
								span.req *
							div.select
								select.field.control#reg-date(name="date" required)
									option(value="" selected disabled) Выберите дату
									option 07–11 ДЕК
									option 19–23 ОКТ
									option 24–30 ЯНВ
									option 01–05 ФЕВ
									option 07–10 ФЕВ
									option 12–16 ФЕВ
									option 28 ФЕВ – 03 МАР
									option 05–10 МАРТА
									option 11–13 МАР
									option 18–21 МАР
									option 24–28 МАР
								img.arrow(src="src/assets/images/icon-chevron-down.svg" alt="" width="24" height="24")
						div.group
							label.caption(for="reg-format") Форма участия
								span.req *
							div.select
								select.field.control#reg-format(name="format" required)
									option(value="" selected disabled) Выберите очный или онлайн
									option Очный
									option Онлайн
								img.arrow(src="src/assets/images/icon-chevron-down.svg" alt="" width="24" height="24")
					div.row
						label.fieldwrap
							input.field(type="text" name="company" placeholder="Компания*" aria-label="Компания*" required)
							span.hint Компания
								i *
						label.fieldwrap
							input.field(type="text" name="position" placeholder="Должность*" aria-label="Должность*" required)
							span.hint Должность
								i *
					div.row
						label.fieldwrap
							input.field(type="text" name="person" placeholder="Контактное лицо*" aria-label="Контактное лицо*" required)
							span.hint Контактное лицо
								i *
						label.fieldwrap
							input.field(type="tel" name="phone" placeholder="Телефон*" aria-label="Телефон*" required)
							span.hint Телефон
								i *
					label.fieldwrap
						input.field.mailfield(type="email" name="email" placeholder="E-mail*" aria-label="E-mail*" required)
						span.hint E-mail
							i *
					div.row
						label.fieldwrap
							textarea.field.area(name="comment" placeholder="Комментарии" aria-label="Комментарии")
							span.hint Комментарии
						label.fieldwrap
							textarea.field.area(name="listeners" placeholder="ФИО слушателей" aria-label="ФИО слушателей")
							span.hint ФИО слушателей
					div.verify
						label.check.captcha
							input(type="checkbox" name="robot" required)
							span.box
							span.text Я не робот
								small Yandex SmartCaptcha
						label.check.agree
							input(type="checkbox" name="agree" required)
							span.box
							span.text Согласие на обработку персональных данных и с <a href="#">Политикой конфиденциальности</a>
				button.submit(type="submit") Отправить заявку
				p.note
					span.req *
					|  — обязательные поля
				p.done Заявка отправлена! Мы свяжемся с вами в ближайшее время.
</template>

<style lang="sass" scoped>
	.registration
		position: fixed
		inset: 0
		z-index: 300
		pointer-events: none

	.curtain
		position: fixed
		inset: 0
		background: rgba(0, 2, 17, 0.45)
		opacity: 0
		visibility: hidden
		transition: opacity 0.3s, visibility 0.3s

	.window
		position: fixed
		top: 50%
		left: 50%
		display: flex
		flex-direction: column
		width: 960px
		max-width: calc(100vw - 32px)
		max-height: 94vh
		padding: 32px
		overflow: hidden
		background: var(--bg)
		border-radius: 24px
		color: var(--dark)
		opacity: 0
		visibility: hidden
		transform: translate(-50%, -46%) scale(0.98)
		transition: opacity 0.3s, transform 0.3s, visibility 0.3s

	.drag
		display: none

	.registration.open
		pointer-events: auto
		.curtain
			opacity: 1
			visibility: visible
		.window
			opacity: 1
			visibility: visible
			transform: translate(-50%, -50%)

	.close
		position: absolute
		top: 32px
		right: 32px
		width: 24px
		height: 24px
		img
			display: block
			width: 24px
			height: 24px

	.title
		padding-right: 44px
		font-family: "Manrope", sans-serif
		font-size: 32px
		font-weight: 500
		line-height: 120%
		color: var(--dark)

	.subtitle
		margin-top: 12px
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 600
		line-height: 130%
		letter-spacing: -0.5px
		color: var(--green)

	form
		display: flex
		flex-direction: column
		flex: 1
		min-height: 0
		gap: 12px
		margin-top: 24px

	.fields
		display: flex
		flex-direction: column
		gap: 12px
		min-height: 0
		overflow-y: auto
		padding-right: 4px

	.select
		position: relative
		.arrow
			position: absolute
			top: 50%
			right: 16px
			width: 24px
			height: 24px
			margin-top: -12px
			pointer-events: none

	select.field
		padding-right: 52px
		color: var(--dark)
		background-image: none
		option
			color: var(--dark)
			background: #ffffff

	.caption
		.req
			color: var(--green)

	.req
		color: var(--green)

	.seminar-caption
		display: none

	.select-block
		position: relative

	.custom-select
		position: relative
		.seminar
			display: flex
			align-items: center
			width: 100%
			height: auto
			min-height: 75px
			padding: 16px 52px 16px 16px
			border: 1px solid var(--border)
			background: #ffffff
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 400
			line-height: 140%
			text-align: left
			color: var(--dark)
			white-space: normal
			.value
				display: block
				width: 100%
		.arrow
			position: absolute
			top: 50%
			right: 18px
			width: 10px
			height: 10px
			margin-top: -8px
			border-right: 2px solid var(--green)
			border-bottom: 2px solid var(--green)
			transform: rotate(45deg)
			transition: transform 0.2s
			pointer-events: none
		&.open .arrow
			margin-top: -3px
			transform: rotate(-135deg)
		.options
			display: none
			position: absolute
			top: calc(100% + 4px)
			left: 0
			right: 0
			z-index: 20
			max-height: 260px
			padding: 4px
			overflow-y: auto
			background: #ffffff
			border: 1px solid var(--border)
			border-radius: 8px
			box-shadow: 0 12px 30px rgba(0, 2, 17, 0.12)
		&.open .options
			display: block
		.options button
			width: 100%
			padding: 10px 12px
			border-radius: 6px
			font-family: "Manrope", sans-serif
			font-size: 14px
			font-weight: 400
			line-height: 140%
			text-align: left
			color: var(--dark)
			&:hover,
			&.selected
				background: var(--card)
				color: var(--green)

	.native
		position: absolute
		width: 1px
		height: 1px
		overflow: hidden
		opacity: 0
		pointer-events: none

	.control
		height: 56px

	.mailfield
		height: 52px

	.area
		height: 104px
		padding: 12px 16px

	.row
		display: grid
		grid-template-columns: repeat(2, minmax(0, 1fr))
		gap: 16px

	.fieldwrap
		position: relative
		display: block
		width: 100%
		.hint
			position: absolute
			left: 16px
			top: 50%
			display: flex
			gap: 1px
			transform: translateY(-50%)
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 400
			line-height: 140%
			color: var(--muted)
			pointer-events: none
			i
				font-style: normal
				color: var(--green)
		.field
			&::placeholder
				color: transparent
			&:focus + .hint,
			&:not(:placeholder-shown) + .hint
				display: none
		.area + .hint
			top: 12px
			transform: none

	.group
		display: grid
		gap: 8px

	.caption
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--muted)

	.verify
		display: flex
		align-items: flex-start
		gap: 16px
		margin-top: 4px

	.check
		position: relative
		display: flex
		align-items: flex-start
		gap: 12px
		cursor: pointer
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--dark)
		input
			position: absolute
			width: 0
			height: 0
			opacity: 0
		.box
			position: relative
			flex-shrink: 0
			width: 22px
			height: 22px
			border: 1px solid var(--border)
			border-radius: 4px
			background: rgba(255, 255, 255, 0.5)
			transition: background 0.2s, border-color 0.2s
		input:checked + .box
			background: var(--green)
			border-color: var(--green)
			&::after
				content: ''
				position: absolute
				top: 3px
				left: 7px
				width: 5px
				height: 10px
				border-right: 2px solid #ffffff
				border-bottom: 2px solid #ffffff
				transform: rotate(45deg)
		a
			color: var(--green)
			+h
				text-decoration: underline

	.captcha
		align-items: center
		width: 457px
		max-width: 100%
		height: 72px
		padding: 0 17px
		border: 1px solid var(--border)
		background: #ffffff
		.text
			small
				display: block
				margin-top: 2px
				font-size: 10px
				font-weight: 500
				letter-spacing: 0.3px
				color: var(--muted)

	.agree
		padding-top: 10px

	.submit
		display: flex
		align-items: center
		justify-content: center
		width: 100%
		height: 64px
		min-height: 64px
		flex-shrink: 0
		margin-top: 8px
		border-radius: 12px
		background: var(--green)
		color: #ffffff
		font-family: "JetBrains Mono", monospace
		font-size: 20px
		font-weight: 700
		line-height: 140%
		letter-spacing: 1px
		text-transform: uppercase
		transition: background 0.2s, transform 0.2s
		+h
			background: #00b356
			transform: translateY(-2px)

	.note
		font-family: "Manrope", sans-serif
		font-size: 12px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--muted)

	.done
		display: none
		font-family: "JetBrains Mono", monospace
		font-size: 14px
		line-height: 140%
		color: var(--green)
		&.show
			display: block

	+s(m)
		.window
			top: auto
			right: 0
			bottom: 0
			left: 0
			width: 100%
			max-width: 100vw
			height: min(700px, 87dvh)
			max-height: 87dvh
			padding: 8px 16px 16px
			border-radius: 24px 24px 0 0
			transform: translateY(100%)
		.registration.open .window
			transform: none
		.drag
			display: block
			flex-shrink: 0
			width: 40px
			height: 4px
			margin: 0 auto 12px
			border-radius: 2px
			background: var(--border)
		.close
			top: 24px
			right: 16px
		.title
			font-size: 24px
			font-weight: 600
			line-height: 130%
			letter-spacing: -0.5px
		.subtitle
			margin-top: 12px
			font-size: 20px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
		form
			gap: 0
			margin-top: 16px
		.fields
			gap: 8px
			padding-right: 4px
		.seminar-caption
			display: block
			font-size: 14px
			font-weight: 500
			line-height: 140%
			letter-spacing: 0.3px
			color: var(--muted)
		.custom-select
			.seminar
				min-height: 0
				padding: 20px 44px 20px 16px
				font-size: 16px
				line-height: 140%
			.arrow
				right: 18px
		.row
			grid-template-columns: 1fr
			gap: 8px
		.fieldwrap
			.hint
				font-size: 16px
		.verify
			flex-direction: column
		.captcha
			width: 100%
		.agree
			padding-top: 0
		.submit
			flex-shrink: 0
			height: 56px
			min-height: 56px
			margin-top: 12px
			font-size: 18px
		.note
			flex-shrink: 0
			margin-top: 8px
		.done
			flex-shrink: 0
</style>

<style lang="sass">
	.custom-select
		position: relative
		.seminar
			display: flex
			align-items: center
			width: 100%
			height: auto
			min-height: 75px
			padding: 16px 52px 16px 16px
			border: 1px solid var(--border)
			background: #ffffff
			font-family: "Manrope", sans-serif
			font-size: 16px
			font-weight: 400
			line-height: 140%
			text-align: left
			color: var(--dark)
			white-space: normal
			.value
				display: block
				width: 100%
		.arrow
			position: absolute
			top: 50%
			right: 18px
			width: 10px
			height: 10px
			margin-top: -8px
			border-right: 2px solid var(--green)
			border-bottom: 2px solid var(--green)
			transform: rotate(45deg)
			transition: transform 0.2s
			pointer-events: none
		&.open .arrow
			margin-top: -3px
			transform: rotate(-135deg)
		.options
			display: none
			position: absolute
			top: calc(100% + 4px)
			left: 0
			right: 0
			z-index: 20
			max-height: 260px
			padding: 4px
			overflow-y: auto
			background: #ffffff
			border: 1px solid var(--border)
			border-radius: 8px
			box-shadow: 0 12px 30px rgba(0, 2, 17, 0.12)
		&.open .options
			display: block
		.options button
			width: 100%
			padding: 10px 12px
			border-radius: 6px
			font-family: "Manrope", sans-serif
			font-size: 14px
			font-weight: 400
			line-height: 140%
			text-align: left
			color: var(--dark)
			&:hover,
			&.selected
				background: var(--card)
				color: var(--green)

	@media (max-width: 960px)
		.custom-select
			.seminar
				min-height: 0
				padding: 20px 44px 20px 16px
				font-size: 16px
				line-height: 140%
</style>
