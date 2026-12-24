// Компонент: src\components\Partners.vue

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

;
// Компонент: src\components\Header.vue

(() => {
const header = document.querySelector('.header')

if (header) {
	const items = Array.from(header.querySelectorAll('.menu .item'))
	const city = header.querySelector('.city')
	const mobile = document.querySelector('.mobile')

	const closeMenus = () => {
		items.forEach(item => item.classList.remove('active'))
	}

	const desktop = window.matchMedia('(min-width: 961px)')

	const toggleStuck = () => {
		if (!desktop.matches) {
			header.classList.remove('stuck')
			document.body.style.paddingTop = ''
			return
		}

		if (window.scrollY > 140) {
			if (!header.classList.contains('stuck')) {
				const position = getComputedStyle(header).position
				if (position !== 'absolute') document.body.style.paddingTop = header.offsetHeight + 'px'
				header.classList.add('stuck')
			}
		} else {
			header.classList.remove('stuck')
			document.body.style.paddingTop = ''
		}
	}

	window.addEventListener('scroll', toggleStuck, { passive: true })
	window.addEventListener('resize', toggleStuck)
	toggleStuck()

	items.forEach(item => {
		const link = item.querySelector('.link')

		link.addEventListener('click', event => {
			event.stopPropagation()
			const isActive = item.classList.contains('active')
			closeMenus()
			if (!isActive) item.classList.add('active')
		})

		item.addEventListener('mouseenter', () => {
			if (!desktop.matches) return
			closeMenus()
			item.classList.add('active')
		})

		item.addEventListener('mouseleave', () => {
			if (!desktop.matches) return
			item.classList.remove('active')
		})

		item.querySelectorAll('.panel a').forEach(link => {
			link.addEventListener('click', closeMenus)
		})
	})

	if (city) {
		const town = city.querySelector('.town')
		const options = city.querySelectorAll('.cities button')

		town.addEventListener('click', event => {
			event.stopPropagation()
			city.classList.toggle('open')
		})

		options.forEach(option => {
			option.addEventListener('click', event => {
				event.stopPropagation()
				town.childNodes[0].textContent = option.textContent + ' '
				city.classList.remove('open')
			})
		})
	}

	document.addEventListener('click', event => {
		if (!event.target.closest('.menu .item')) closeMenus()
		if (city && !event.target.closest('.city')) city.classList.remove('open')
	})

	document.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			closeMenus()
			if (city) city.classList.remove('open')
			if (mobile) mobile.classList.remove('open')
			document.body.classList.remove('lock')
		}
	})

	header.querySelectorAll('.search').forEach(form => {
		form.addEventListener('submit', event => event.preventDefault())
	})

	if (mobile) {
		const burger = header.querySelector('.burger')
		const shut = mobile.querySelector('.shut')

		burger.addEventListener('click', () => {
			closeMenus()
			mobile.classList.add('open')
			document.body.classList.add('lock')
		})

		shut.addEventListener('click', () => {
			mobile.classList.remove('open')
			document.body.classList.remove('lock')
		})

		mobile.querySelectorAll('.group .entry').forEach(entry => {
			entry.addEventListener('click', () => {
				entry.closest('.group').classList.toggle('active')
			})
		})

		mobile.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', () => {
				mobile.classList.remove('open')
				document.body.classList.remove('lock')
			})
		})
	}
}
})()

;
// Компонент: src\components\Footer.vue

(() => {
const footer = document.querySelector('.footer')

if (footer) {
	footer.querySelectorAll('.toggle').forEach(toggle => {
		toggle.addEventListener('click', () => {
			toggle.closest('.group').classList.toggle('active')
		})
	})

	const up = footer.querySelector('.up')

	if (up) {
		up.addEventListener('click', () => {
			window.scrollTo({ top: 0, behavior: 'smooth' })
		})
	}
}
})()

;
// Компонент: src\components\Modal.vue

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

;
// Компонент: src\Layout.vue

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


