<script>
(() => {
	const box = document.querySelector('.customers .slider')

	if (!box || !window.Swiper) return

	const wrap = box.closest('.wrap')

	new window.Swiper(box.querySelector('.swiper'), {
		slidesPerView: 'auto',
		centeredSlides: true,
		spaceBetween: -1,
		loop: true,
		speed: 600,
		navigation: {
			prevEl: wrap.querySelector('.prev'),
			nextEl: wrap.querySelector('.next'),
		},
		breakpoints: {
			480: { slidesPerView: 2.3, centeredSlides: false, spaceBetween: -1 },
			768: { slidesPerView: 3, centeredSlides: false, spaceBetween: -1 },
			1100: { slidesPerView: 4, centeredSlides: false, spaceBetween: -1 },
			1440: { slidesPerView: 5, centeredSlides: false, spaceBetween: -1 },
		},
	})
})()
</script>

<template lang="pug">
	section.customers
		div.wrap
			div.headline.reveal
				p.eyebrow
					span.brace {
					|  Заказчики
					span.brace  }
				div.controls
					button.prev(type="button" aria-label="Назад")
						include ../../assets/images/icon-arrow-button.svg
					button.next(type="button" aria-label="Вперёд")
						include ../../assets/images/icon-arrow-button.svg
			div.slider.reveal
				div.swiper
					div.swiper-wrapper
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-1.svg" alt="Газпром" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-1-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-2.svg" alt="Лукойл" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-2-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-3.svg" alt="Сибур" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-3-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-4.svg" alt="Роснефть" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-4-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-5.svg" alt="Новатэк" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-5-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-1.svg" alt="Газпром" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-1-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-2.svg" alt="Лукойл" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-2-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-3.svg" alt="Сибур" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-3-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-4.svg" alt="Роснефть" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-4-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/customer-5.svg" alt="Новатэк" width="320" height="240")
							img.wide.hover(src="src/assets/images/customer-5-color.svg" alt="" width="320" height="240")
			div.center.reveal
				a.button.ghost(href="#") Все заказчики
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

	.button
		display: inline-flex
		align-items: center
		justify-content: center
		min-height: 64px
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
		white-space: nowrap
		transition: background 0.25s, transform 0.25s, border-color 0.25s, color 0.25s
		+h
			background: #00b356
			transform: translateY(-2px)
		&.ghost
			background: transparent
			border: 1px solid var(--border)
			color: var(--dark)
			+h
				background: var(--green)
				border-color: var(--green)
				color: #ffffff

	.customers
		padding: 80px 0
		background: var(--bg)

	.headline
		display: flex
		align-items: center
		justify-content: space-between
		gap: 24px

	.controls
		display: flex
		gap: 8px
		flex-shrink: 0

	.prev,
	.next
		display: block
		width: 72px
		height: 48px
		border-radius: 12px
		transition: all 0.2s
		+h
			background: var(--green)
			svg
				path
					fill: white
					&:last-child
						fill: transparent
						stroke: white
				rect:first-child
					stroke: var(--green)
		svg
			display: block
			width: 72px
			height: 48px
		&.swiper-button-disabled
			opacity: 0.35
			pointer-events: none

	.next svg
		transform: rotate(180deg)

	.slider
		margin-top: 48px

	.swiper
		overflow: hidden

	.slide
		position: relative
		cursor: pointer
		display: flex
		align-items: center
		justify-content: center
		height: 240px
		border: 1px solid var(--border)
		background: transparent
		transition: background 0.5s
		+h
			background: white

		img.wide
			display: block
			width: 100%
			height: 100%
			max-width: none
			max-height: none
			object-fit: contain
		img.hover
			position: absolute
			inset: 0
			opacity: 0
			transition: opacity 0.3s
		+h
			img.hover
				opacity: 1

	.center
		margin-top: 48px
		text-align: center

	+s(l)
		.swiper
			overflow: visible


	+s(m)
		.eyebrow
			font-size: 16px
		.customers
			padding: 48px 0
		.prev,
		.next
			width: 64px
			height: 42px
			svg
				width: 64px
				height: 42px
				rect
					stroke: var(--dark)
		.slider
			margin-top: 28px
		.slide
			width: 280px
			height: auto
			aspect-ratio: 280 / 200
			flex-shrink: 0
		.center
			margin-top: 32px
		.button
			min-height: 56px
			font-size: 18px
</style>
