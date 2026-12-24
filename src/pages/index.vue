<script>
import Hero from '../components/index/Hero.vue'
import News from '../components/index/News.vue'
import About from '../components/index/About.vue'
import Ecosystem from '../components/index/Ecosystem.vue'
import Partners from '../components/Partners.vue'
import Advantages from '../components/index/Advantages.vue'
import Solutions from '../components/index/Solutions.vue'
import Customers from '../components/index/Customers.vue'
import Cta from '../components/index/Cta.vue'
</script>

<template lang="pug">
	Hero
	News
	About
	Ecosystem
	Partners
	Advantages
	Solutions
	Customers
	Cta
</template>

<style lang="sass">
	.header
		position: absolute !important
		top: 0 !important
		left: 0 !important
		right: 0 !important
		z-index: 100 !important
		video
			display: none
	.footer
		.strip
			display: none
</style>
