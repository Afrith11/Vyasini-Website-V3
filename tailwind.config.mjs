/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#00D4FF',
				secondary: '#7C3AED',
				darkbg: '#0F172A',
				lightgray: '#F8FAFC',
			},
			fontFamily: {
				heading: ['Sora', 'sans-serif'],
				body: ['Manrope', 'sans-serif'],
			},
			animation: {
				'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
			}
		},
	},
	plugins: [],
}
