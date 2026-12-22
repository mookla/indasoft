<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import Modal from './components/Modal.vue'
</script>

<script>
(() => {
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (window.gsap && !reduce) {
	const gsap = window.gsap

	if (window.ScrollTrigger) {
		gsap.registerPlugin(window.ScrollTrigger)
		window.addEventListener('load', () => window.ScrollTrigger.refresh())
	}

	gsap.from('.header', {
		y: -26,
		opacity: 0,
		duration: 0.8,
		ease: 'power2.out',
	})

	gsap.from('.intro', {
		y: 34,
		opacity: 0,
		duration: 1,
		stagger: 0.12,
		delay: 0.1,
		ease: 'power3.out',
	})

	gsap.utils.toArray('.reveal').forEach(element => {
		gsap.set(element, { y: 44, opacity: 0 })

		gsap.to(element, {
			y: 0,
			opacity: 1,
			duration: 0.9,
			ease: 'power2.out',
			scrollTrigger: {
				trigger: element,
				start: 'top 88%',
				once: true,
			},
		})
	})

	gsap.utils.toArray('.stagger').forEach(group => {
		gsap.set(group.children, { y: 36, opacity: 0 });
		
		gsap.to(group.children, {
			y: 0,
			opacity: 1,
			duration: 0.8,
			stagger: 0.1,
			ease: 'power2.out',
			scrollTrigger: {
				trigger: group,
				start: 'top 86%',
				once: true,
			},
		});
	});

	// Важно: refresh после инициализации всех триггеров,
	// чтобы элементы в зоне видимости при загрузке корректно сработали
	if (window.ScrollTrigger) {
		window.ScrollTrigger.refresh()
		window.addEventListener('load', () => window.ScrollTrigger.refresh())
	}
	
}
})()
</script>

<template lang="pug">
	doctype html
	html(lang="ru")
		head
			meta(charset="UTF-8")
			meta(name="viewport" content="width=device-width, initial-scale=1")
			meta(name="description" content=description)
			title= title

			link(rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css")
			script(src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js")
			script(src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js")
			script(src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js")

			if head
				!= head

		body
			Header
			main
				!= content
			Footer
			Modal
</template>
