import type {Config} from 'tailwindcss'
import {ButtonPlugin, ButtonPluginSafeList} from "./shared/ui/button/ButtonPlugin";
import {LinkPlugin, LinkPluginSafeList,} from "./shared/ui/link/LinkPlugin";
import {GlobalColorsConfig} from "./config/colors";

const config: Config = {
	content: [
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
		'./shared/**/*.{js,ts,jsx,tsx,mdx}',
		'./entities/**/*.{js,ts,jsx,tsx,mdx}',
		'./features/**/*.{js,ts,jsx,tsx,mdx}',
		'./widgets/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: GlobalColorsConfig,
			spacing: {
				'13': '3.25rem',
				'15': '3.75rem',
				'128': '32rem',
				'144': '36rem',
			},
			animation: {
				'click': 'click-keyframes 0.3s ease',
				'spin': 'spin-keyframes 2s linear infinite',
			},
			keyframes: {
				'click-keyframes': {
					'0%, 100%': {transform: 'rotate(-1deg)'},
					'50%': {transform: 'rotate(1deg)'},
				},
				'spin-keyframes': {
					'0%': {transform: 'rotate(0deg)'},
					'100%': {transform: 'rotate(-360deg)'},
				}
			}
		},
	},
	plugins: [
		ButtonPlugin,
		LinkPlugin
	],
	safelist: [
		...ButtonPluginSafeList,
		...LinkPluginSafeList
	],
}
export default config;
