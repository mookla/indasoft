<script>
(() => {
const popups = Array.from(document.querySelectorAll('.popup'))
const shade = document.querySelector('.shade')

const openPopup = name => {
	popups.forEach(popup => {
		popup.classList.toggle('open', popup.id === 'popup-' + name)
	})
	if (shade) shade.classList.add('show')
	document.body.classList.add('lock')
}

const closePopups = () => {
	popups.forEach(popup => popup.classList.remove('open'))
	if (shade) shade.classList.remove('show')
	document.body.classList.remove('lock')
}

document.addEventListener('click', event => {
	const trigger = event.target.closest('[data-popup]')

	if (trigger) {
		event.preventDefault()
		openPopup(trigger.dataset.popup)
		return
	}

	if (event.target === shade || event.target.closest('.popup .close')) {
		closePopups()
	}
})

document.addEventListener('keydown', event => {
	if (event.key === 'Escape') closePopups()
})

document.querySelectorAll('.popup form').forEach(form => {
	form.addEventListener('submit', event => {
		event.preventDefault()

		if (!form.checkValidity()) {
			form.reportValidity()
			return
		}

		const done = form.querySelector('.done')
		if (done) done.classList.add('show')
		form.reset()
	})
})
})()
</script>

<template lang="pug">
	div.shade
	aside.popup.request#popup-request
		button.close(type="button" aria-label="Закрыть")
			img(src="src/assets/images/icon-close-white.svg" alt="" width="36" height="36")
		h2.title Обратиться к нам
		form(novalidate)
			div.fields
				label.fieldwrap
					input.field(type="text" name="company" placeholder="Компания*" aria-label="Компания*" required)
					span.hint Компания
						i *
				label.fieldwrap
					input.field(type="text" name="name" placeholder="Имя*" aria-label="Имя*" required)
					span.hint Имя
						i *
				label.fieldwrap
					input.field(type="tel" name="phone" placeholder="Телефон*" aria-label="Телефон*" required)
					span.hint Телефон
						i *
				label.fieldwrap
					input.field(type="email" name="email" placeholder="E-mail*" aria-label="E-mail*" required)
					span.hint E-mail
						i *
				label.fieldwrap
					input.field(type="text" name="position" placeholder="Должность" aria-label="Должность")
					span.hint Должность
				label.fieldwrap
					textarea.field.message(name="message" placeholder="Сообщение" aria-label="Сообщение")
					span.hint Сообщение
			label.check
				input(type="checkbox" name="agree" required)
				span.box
				span.text Согласие на обработку персональных данных и с <a href="#">Политикой конфиденциальности</a>
			button.submit(type="submit") Отправить запрос
			p.done Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.
	aside.popup.subscribe#popup-subscribe
		button.close(type="button" aria-label="Закрыть")
			img(src="src/assets/images/icon-close-white.svg" alt="" width="36" height="36")
		h2.title Подписка на рассылку
		p.lead Подпишитесь на новости и будьте в курсе наших мероприятий и обновлений ПО.
		form(novalidate)
			div.fields
				label.fieldwrap
					input.field(type="email" name="email" placeholder="Email*" aria-label="Email*" required)
					span.hint Email
						i *
			div.checks
				label.check
					input(type="checkbox" name="news")
					span.box
					span.text Новости компании
				label.check
					input(type="checkbox" name="updates")
					span.box
					span.text Обновление программного обеспечения
				label.check
					input(type="checkbox" name="agree" required)
					span.box
					span.text Согласие на обработку персональных данных и с <a href="#">Политикой конфиденциальности</a>
			button.submit(type="submit") Отправить запрос
			p.done Спасибо! Вы подписаны на рассылку.
</template>

<style lang="sass" scoped>
	.shade
		position: fixed
		inset: 0
		z-index: 200
		background: rgba(0, 2, 17, 0.45)
		opacity: 0
		visibility: hidden
		transition: opacity 0.3s, visibility 0.3s
		&.show
			opacity: 1
			visibility: visible

	.popup
		position: fixed
		top: 0
		right: 0
		z-index: 210
		display: flex
		flex-direction: column
		justify-content: center
		width: 546px
		max-width: 100vw
		height: 100vh
		height: 100dvh
		padding: 36px
		background: var(--card)
		color: var(--dark)
		visibility: hidden
		transform: translateX(105%)
		transition: transform 0.4s cubic-bezier(0.22, 0.61, 0.36, 1), visibility 0.4s
		&.open
			visibility: visible
			transform: none

	.close
		position: absolute
		top: 10px
		left: -46px
		display: block
		width: 36px
		height: 36px
		img
			display: block
			width: 36px
			height: 36px

	.title
		font-family: "Manrope", sans-serif
		font-size: 32px
		font-weight: 500
		line-height: 120%
		color: var(--dark)

	.lead
		max-width: 474px
		margin-top: 28px
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		color: var(--dark)

	form
		display: flex
		flex-direction: column
		align-items: flex-start
		max-width: 474px
		margin-top: 36px

	.fields
		display: grid
		gap: 16px
		width: 100%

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
				color: #ff3b30
		.field
			&::placeholder
				color: transparent
			&:focus + .hint,
			&:not(:placeholder-shown) + .hint
				display: none
		.field.message + .hint
			top: 14px
			transform: none

	.field.message
		height: 120px
		padding: 14px 16px

	.checks
		display: grid
		gap: 10px
		margin-top: 16px

	.check
		position: relative
		display: flex
		align-items: flex-start
		gap: 10px
		cursor: pointer
		font-family: "Manrope", sans-serif
		font-size: 14px
		font-weight: 400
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
		input:focus-visible + .box
			border-color: var(--dark)
		a
			color: var(--green)
			+h
				text-decoration: underline

	form > .check
		margin-top: 24px

	.submit
		display: flex
		align-items: center
		justify-content: center
		width: 300px
		height: 64px
		margin-top: 16px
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

	.done
		display: none
		margin-top: 18px
		font-family: "JetBrains Mono", monospace
		font-size: 14px
		line-height: 140%
		color: var(--green)
		&.show
			display: block

	@media (max-height: 820px) and (min-width: 961px)
		.popup
			justify-content: flex-start
			padding-top: 72px
			overflow-y: auto
		.close
			top: 20px
			left: 20px
			img
				filter: brightness(0)

	+s(m)
		.popup
			top: auto
			right: 0
			bottom: 0
			justify-content: flex-start
			width: 100%
			height: auto
			max-height: 85dvh
			padding: 36px 16px
			border-radius: 20px 20px 0 0
			overflow-y: auto
			transform: translateY(105%)
			&.open
				transform: none
		.close
			top: 36px
			right: 16px
			left: auto
			width: 26px
			height: 26px
			img
				width: 26px
				height: 26px
				filter: brightness(0)
		.title
			padding-right: 36px
			font-size: 22px
			font-weight: 500
			line-height: 120%
		.lead
			margin-top: 24px
			font-size: 14px
			font-weight: 400
		form
			margin-top: 24px
		.submit
			width: 100%
			height: 56px
			font-size: 18px
</style>
