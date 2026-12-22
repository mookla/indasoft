<script>
(() => {
const registration = document.querySelector('.registration')

if (registration) {
	const curtain = registration.querySelector('.curtain')
	const form = registration.querySelector('form')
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

	form.addEventListener('submit', event => {
		event.preventDefault()

		if (!form.checkValidity()) {
			form.reportValidity()
			return
		}

		registration.querySelector('.done').classList.add('show')
		form.reset()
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
			h2.title Записаться на семинар
			p.subtitle Управление производством I‑DS/PC
			form(novalidate)
				div.select
					select.field.seminar.filled(name="seminar" required aria-label="Семинар")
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
					img.arrow(src="src/assets/images/icon-chevron-down.svg" alt="" width="24" height="24")
				div.row
					div.group
						label.caption(for="reg-date") Дата участия*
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
						label.caption(for="reg-format") Форма участия*
						div.select
							select.field.control#reg-format(name="format" required)
								option(value="" selected disabled) Выберите очный или онлайн
								option Очный
								option Онлайн
							img.arrow(src="src/assets/images/icon-chevron-down.svg" alt="" width="24" height="24")
				div.row
					input.field(type="text" name="company" placeholder="Компания*" required)
					input.field(type="text" name="position" placeholder="Должность*" required)
				div.row
					input.field(type="text" name="person" placeholder="Контактное лицо*" required)
					input.field(type="tel" name="phone" placeholder="Телефон*" required)
				input.field.mailfield(type="email" name="email" placeholder="E-mail*" required)
				div.row
					textarea.field.area(name="comment" placeholder="Комментарии")
					textarea.field.area(name="listeners" placeholder="ФИО слушателей")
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
				p.note * — обязательные поля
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
		width: 960px
		max-width: calc(100vw - 32px)
		max-height: 94vh
		padding: 32px
		overflow-y: auto
		background: var(--bg)
		border-radius: 24px
		color: var(--dark)
		opacity: 0
		visibility: hidden
		transform: translate(-50%, -46%) scale(0.98)
		transition: opacity 0.3s, transform 0.3s, visibility 0.3s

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
		display: grid
		gap: 12px
		margin-top: 24px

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

	.seminar
		height: 75px
		font-size: 16px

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
			bottom: 0
			left: 0
			width: 100%
			max-width: 100vw
			max-height: 94dvh
			padding: 24px 16px 28px
			border-radius: 24px 24px 0 0
			transform: translateY(100%)
		.registration.open .window
			transform: none
		.close
			top: 24px
			right: 16px
		.title
			font-size: 24px
		.subtitle
			font-size: 18px
		form
			margin-top: 20px
		.seminar
			height: 84px
			font-size: 14px
		.row
			grid-template-columns: 1fr
			gap: 12px
		.verify
			flex-direction: column
		.captcha
			width: 100%
		.agree
			padding-top: 0
		.submit
			height: 56px
			font-size: 18px
</style>
