<script>
(() => {
	if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

	const gsap = window.gsap

	document.querySelectorAll('.about .count').forEach(element => {
		const raw = element.dataset.count || element.textContent
		const end = parseInt(raw.replace(/\D/g, ''), 10)
		const suffix = raw.replace(/[\d\s]/g, '')
		const state = { value: 0 }

		gsap.to(state, {
			value: end,
			duration: 1.6,
			ease: 'power2.out',
			scrollTrigger: {
				trigger: element,
				start: 'top 88%',
				once: true,
			},
			onUpdate: () => {
				const value = Math.round(state.value)
				const formatted = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
				element.textContent = formatted + suffix
			},
		})
	})
})()
</script>

<template lang="pug">
	section.about#about
		div.wrap.reveal
			p.eyebrow
				span.brace {
				|  О компании
				span.brace  }
			h2.heading Мы создаем и внедряем кросс-отраслевую открытую инфраструктуру
				span.green  цифровых производственных сервисов MES+ и LIMS+
			p.lead Экспертиза внедрения
			div.cards.stagger
				article.card
					div.top
						strong.count(data-count="30+") 30+
						span.label лет опыта
					p.note создания систем эффективного управления производством
				article.card
					div.top
						strong.count(data-count="350+") 350+
						span.label комплексных проектов
					p.note на промышленных предприятиях в России и за рубежом
				article.card
					div.top
						strong.count(data-count="30 000+") 30 000+
						span.label специалистов
					p.note ежедневно работают с решениями «ИндаСофт»
</template>

<style lang="sass" scoped>
	.green
		color: var(--green)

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

	.about
		padding: 80px 0
		background: var(--bg)
		text-align: center

	.about .heading
		max-width: 1260px
		margin: 32px auto 0
		font-family: "Manrope", sans-serif
		font-size: 48px
		font-weight: 700
		line-height: 115%
		letter-spacing: -0.48px

	.about .lead
		margin-top: 80px
		font-family: "Manrope", sans-serif
		font-size: 32px
		font-weight: 500
		line-height: 120%
		color: var(--dark)

	.about .cards
		display: grid
		grid-template-columns: repeat(3, minmax(0, 1fr))
		gap: 32px
		margin-top: 30px
		text-align: left

	.about .card
		display: flex
		flex-direction: column
		justify-content: space-between
		min-height: 270px
		padding: 24px
		border: 1px solid rgba(255, 255, 255, 0.25)
		border-radius: 16px
		color: #ffffff
		background: radial-gradient(circle at 78% 48%, rgba(88, 158, 255, 0.55), transparent 42%), linear-gradient(140deg, #0b3eb1 0%, #1b5be0 55%, #0b3eb1 100%)

	.about .count
		display: block
		font-family: "Manrope", sans-serif
		font-size: 80px
		font-weight: 500
		line-height: 120%
		letter-spacing: -2px

	.about .label
		display: block
		margin-top: 4px
		font-family: "Manrope", sans-serif
		font-size: 24px
		font-weight: 400
		line-height: 130%
		letter-spacing: 0.3px

	.about .note
		font-family: "Manrope", sans-serif
		font-size: 16px
		font-weight: 500
		line-height: 140%
		letter-spacing: 0.3px
		max-width: 360px

	+s(l)
		.about .heading
			font-size: 40px

	+s(m)
		.eyebrow
			font-size: 16px
		.aboutПосле боря они все как
			padding: 48px 0
		.about .heading
			margin-top: 24px
			font-size: 28px
			letter-spacing: -0.3px
		.about .lead
			margin-top: 48px
			font-size: 24px
		.about .cards
			grid-template-columns: 1fr
			gap: 8px
			margin-top: 24px
		.about .card
			min-height: 210px
		.about .count
			font-size: 60px
		.about .label
			font-size: 20px
</style>
