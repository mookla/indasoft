<script>
(() => {
	const box = document.querySelector('.industries .slider')

	if (!box || !window.Swiper) return

	const wrap = box.closest('.wrap')

	new window.Swiper(box.querySelector('.swiper'), {
		slidesPerView: 'auto',
		spaceBetween: 16,
		speed: 600,
		navigation: {
			prevEl: wrap.querySelector('.prev'),
			nextEl: wrap.querySelector('.next'),
		},
		breakpoints: {
			768: { spaceBetween: 32 },
		},
	})
})()
</script>

<template lang="pug">
	section.industries
		div.wrap
			div.head
				p.eyebrow
					span.brace {
					|  Отрасли
					span.brace  }
			div.grid
				div.intro
					h2.heading Комплексные отраслевые решения
					p.lead «Индасофт» совершенствует отраслевые решения для автоматизации производства и интеграции с ERP, BI, EAM. Для обеспечения надёжности и функциональности подбирается оптимальный состав модулей из собственных продуктов компании и решений партнёров.
				div.controls
					button.prev(type="button" aria-label="Назад")
						include ../../assets/images/icon-arrow-button.svg
					button.next(type="button" aria-label="Вперёд")
						include ../../assets/images/icon-arrow-button.svg
			div.slider.reveal
				div.swiper
					div.swiper-wrapper
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-1.webp" alt="Нефтяная промышленность" width="470" height="380")
							div.foot
								span.text Нефтяная промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-2.webp" alt="Газовая промышленность" width="470" height="380")
							div.foot
								span.text Газовая промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-3.webp" alt="Химическая промышленность" width="470" height="380")
							div.foot
								span.text Химическая промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-4.webp" alt="Машиностроение" width="470" height="380")
							div.foot
								span.text Машиностроение
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-5.webp" alt="Атомная промышленность" width="470" height="380")
							div.foot
								span.text Атомная промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-6.webp" alt="Металлургия" width="470" height="380")
							div.foot
								span.text Металлургия
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-7.webp" alt="Транспорт" width="470" height="380")
							div.foot
								span.text Транспорт
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-8.webp" alt="Пищевая промышленность" width="470" height="380")
							div.foot
								span.text Пищевая промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-9.webp" alt="Целлюлозно-бумажная промышленность" width="470" height="380")
							div.foot
								span.text Целлюлозно-бумажная промышленность
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-10.webp" alt="Энергетика" width="470" height="380")
							div.foot
								span.text Энергетика
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
						a.swiper-slide.slide(href="#")
							div.frame
								img(src="src/assets/images/industry-11.webp" alt="Водно-коммунальное хозяйство" width="470" height="380")
							div.foot
								span.text Водно-коммунальное хозяйство
								img.arrow(src="src/assets/images/icon-arrow-right.svg" alt="" width="24" height="24")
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

	.industries
		position: relative
		padding: 80px 0
		overflow: hidden
		color: #ffffff
		background: radial-gradient(ellipse 85% 100% at 55% 38%, #0040d0 0%, #0040d0 48%, #002e95 100%)

	.industries .wrap
		position: relative
		display: flex
		flex-direction: column

	.industries .eyebrow
		color: #ffffff
		order: 1

	.industries .grid
		display: grid
		grid-template-columns: 1fr max-content
		grid-gap: 32px
		align-items: end

	.industries .controls
		display: flex
		gap: 8px
		.prev,
		.next
			display: block
			width: 72px
			height: 48px
			border-radius: 12px
			transition: transform 0.2s, opacity 0.2s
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
				path
					fill: white
					&:last-child
						fill: transparent
						stroke: white
			&.swiper-button-disabled
				opacity: 0.35
				pointer-events: none
		.next svg
			transform: rotate(180deg)

	.industries .intro
		margin-top: 32px
		.heading
			font-family: "Manrope", sans-serif
			font-size: 48px
			font-weight: 700
			line-height: 115%
			letter-spacing: -0.48px
		.lead
			max-width: 1336px
			margin-top: 32px
			font-family: "Manrope", sans-serif
			font-size: 32px
			font-weight: 500
			line-height: 120%
			color: #ffffff

	.industries .slider
		order: 3
		margin-top: 48px
		margin-right: -40px
		.swiper
			overflow: visible
		.slide
			display: block
			width: 470px
			flex-shrink: 0
			+h
				.frame:after
					opacity: 0.2
				.foot
					opacity: 1
		.frame 
			position: relative
			border-radius: 16px
			overflow: hidden
			img
				display: block
				width: 470px
				height: 380px
				object-fit: cover
			&::after
				content: ''
				display: block
				position: absolute
				top: 0
				left: 0
				width: 100%
				height: 100%
				background: white
				opacity: 0
				transition: opacity 0.2s
		.foot
			display: flex
			align-items: center
			justify-content: space-between
			gap: 16px
			margin-top: 24px
			padding: 0 16px
			opacity: 0.6
			transition: opacity 0.4s
		.text
			font-family: "Manrope", sans-serif
			font-size: 18px
			font-weight: 400
			line-height: 120%
			color: #ffffff
		.arrow
			flex-shrink: 0
			width: 24px
			height: 24px
			filter: brightness(0) invert(1)
			opacity: 0.85

	+s(l)
		.industries .intro .heading
			font-size: 40px
		.industries .intro .lead
			font-size: 24px

	+s(m)
		.eyebrow
			font-size: 16px
		.industries
			padding: 60px 0
		.industries .wrap
			display: grid
			grid-template-columns: 1fr auto
			row-gap: 24px
			align-items: center
		.industries .head
			display: block
			grid-column: 1
			grid-row: 1
			order: 0
		.industries .grid
			display: contents
		.industries .controls
			grid-column: 2
			grid-row: 1
			justify-self: end
			position: static
			.prev,
			.next
				width: 64px
				height: 42px
				svg
					width: 64px
					height: 42px
					rect
						// stroke: var(--dark)
		.industries .intro
			grid-column: 1 / -1
			grid-row: 3
			order: 0
			margin-top: 0
			.heading
				font-size: 26px
				line-height: 115%
			.lead
				margin-top: 16px
				font-size: 16px
				line-height: 120%
		.industries .slider
			grid-column: 1 / -1
			grid-row: 2
			order: 0
			margin-top: 0
			margin-right: -16px
			.slide
				width: 240px
			.frame img
				width: 240px
				height: 194px
			.foot
				margin-top: 14px
				padding: 0 4px
				opacity: 1
			.text
				font-size: 15px
</style>
