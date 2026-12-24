<script>
(() => {
	const form = document.querySelector('.contact form')

	if (!form) return

	form.addEventListener('submit', event => {
		event.preventDefault()

		if (!form.checkValidity()) {
			form.reportValidity()
			return
		}

		form.querySelector('.done').classList.add('show')
		form.reset()
	})
})()
</script>

<template lang="pug">
	section.contact
		div.wrap
			div.panel.reveal
				h2.title Обратиться к нам
				form.form(novalidate)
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
						label.fieldwrap.full
							input.field.full(type="text" name="position" placeholder="Должность*" aria-label="Должность*" required)
							span.hint Должность
								i *
						label.fieldwrap.full
							textarea.field.full.area(name="message" placeholder="Сообщение" aria-label="Сообщение")
							span.hint Сообщение
					div.actions
						label.check
							input(type="checkbox" name="agree" required)
							span.box
							span.text Согласие на обработку персональных данных и с <a href="#">Политикой конфиденциальности</a>
						button.submit(type="submit") Отправить запрос
					p.done Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.
</template>

<style lang="sass" scoped>
	.contact
		padding: 60px 0
		border-radius: 24px
		background: var(--bg)

	.contact .wrap
		display: flex
		justify-content: center

	.contact .panel
		width: 900px
		max-width: 100%

	.contact .title
		font-family: "Manrope", sans-serif
		font-size: 32px
		font-weight: 500
		line-height: 120%
		text-align: center
		color: var(--dark)

	.form
		margin-top: 48px

	.fields
		display: grid
		grid-template-columns: repeat(2, minmax(0, 1fr))
		gap: 16px

	.fieldwrap
		position: relative
		display: block
		width: 100%
		&.full
			grid-column: 1 / -1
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
		.area + .hint
			top: 15px
			transform: none

	.field
		width: 100%
		height: 52px
		padding: 0 16px
		border-bottom: 1px solid var(--border)
		background: #ffffff
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 400
		line-height: 140%
		color: var(--dark)
		transition: border-color 0.2s
		&::placeholder
			color: var(--muted)
		&:focus
			border-color: var(--green)
		&.full
			grid-column: 1 / -1
		&.area
			height: 100px
			padding: 15px 16px

	.actions
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px
		margin-top: 24px

	.check
		position: relative
		display: flex
		align-items: flex-start
		gap: 16px
		max-width: 568px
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
		a
			color: var(--green)
			+h
				text-decoration: underline

	.submit
		flex-shrink: 0
		width: 300px
		height: 64px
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

	.done
		display: none
		margin-top: 16px
		font-family: "JetBrains Mono", monospace
		font-size: 14px
		line-height: 140%
		color: var(--green)
		&.show
			display: block

	+s(m)
		.contact
			padding: 48px 0
			border-radius: 24px 24px 0 0
		.contact .title
			font-size: 32px
		.form
			margin-top: 28px
		.fields
			grid-template-columns: 1fr
			gap: 12px
		.field
			height: 52px
		.actions
			flex-direction: column
			gap: 20px
			margin-top: 20px
		.submit
			width: 100%
			height: 56px
			font-size: 18px
</style>
