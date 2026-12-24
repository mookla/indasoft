<script>
(() => {
	const box = document.querySelector('.partners .slider')

	if (!box || !window.Swiper) return

	const wrap = box.closest('.wrap')

	new window.Swiper(box.querySelector('.swiper'), {
		slidesPerView: 1.85,
		spaceBetween: -1,
		speed: 600,
		navigation: {
			prevEl: wrap.querySelector('.prev'),
			nextEl: wrap.querySelector('.next'),
		},
		breakpoints: {
			480: { slidesPerView: 2.3 },
			768: { slidesPerView: 3 },
			1100: { slidesPerView: 4 },
			1440: { slidesPerView: 5 },
		},
	})
})()
</script>

<template lang="pug">
	section.partners
		div.wrap
			div.headline.reveal
				p.eyebrow
					span.brace {
					|  Партнеры
					span.brace  }
				div.controls
					button.prev(type="button" aria-label="Назад")
						include ../assets/images/icon-arrow-button.svg
					button.next(type="button" aria-label="Вперёд")
						include ../assets/images/icon-arrow-button.svg
			div.slider.reveal
				div.swiper
					div.swiper-wrapper
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/reksoft-grey.svg" alt="Рексофт" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/reksoft-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/k2tech-grey.svg" alt="К2ТЕХ" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/k2tech-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/axenix-grey.svg" alt="Аксеникс" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/axenix-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/vekas-grey.svg" alt="Векас" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/vekas-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/simple-grey.svg" alt="Симпл" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/simple-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/ibs-grey.svg" alt="IBS" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/ibs-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/arpp-grey.svg" alt="АРПП" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/arpp-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/komita-grey.svg" alt="Комита" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/komita-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/bfg-grey.svg" alt="БФГ Групп" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/bfg-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/sapran-grey.svg" alt="САПРАН" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/sapran-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/t1-grey.svg" alt="Т1 Интеграция" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/t1-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/intertech-grey.svg" alt="Интертех" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/intertech-color.svg" alt="" width="320" height="240")
						div.swiper-slide.slide
							img.wide.grey(src="src/assets/images/partners/itps-grey.svg" alt="ITPS" width="320" height="240")
							img.wide.hover(src="src/assets/images/partners/itps-color.svg" alt="" width="320" height="240")
			div.center.reveal
				a.button.ghost(href="#") Все партнеры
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

	.partners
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
		border: 0
		background: transparent
		transition: background 0.5s
		+h
			background: white

		img
			display: block
			max-width: 190px
			max-height: 80px
			width: auto
			height: auto
			object-fit: contain
		img.wide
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

	.mark
		font-family: "Manrope", sans-serif
		font-size: 26px
		font-weight: 700
		letter-spacing: 1px
		text-transform: uppercase
		color: var(--muted)
		&.plain
			font-size: 21px

	.center
		margin-top: 48px
		text-align: center

	+s(l)
		.swiper
			overflow: visible

	+s(m)
		.eyebrow
			font-size: 16px
		.partners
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
			height: auto
			aspect-ratio: 304 / 240
			img
				max-width: 150px
				max-height: 60px
			img.wide
				max-width: none
				max-height: none
		.mark
			font-size: 20px
			&.plain
				font-size: 16px
		.center
			margin-top: 32px
		.button
			min-height: 56px
			font-size: 18px
</style>
