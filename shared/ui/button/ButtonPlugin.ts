import plugin from "tailwindcss/plugin";
import {GlobalColorsConfig} from "../../../config/colors";

const components = {
	'.cBtn': {
		fontFamily: 'Open Sans',
		wordWrap: 'break-word',
		borderRadius: '0.25rem',
		display: 'flex',
		justifyContent: 'center', alignItems: 'center',
		paddingLeft: '1rem', paddingRight: '1rem', paddingTop: '0.125rem', paddingBottom: '0.125rem',
		margin: '0.25rem',
		transition: 'background-color 0.2s ease-out',
	},
	'.cBtn-primary': {
		background: GlobalColorsConfig.main,
		color: GlobalColorsConfig.white,
	},
	'.cBtn-primary:hover': {
		background: GlobalColorsConfig["main:hover"],
	},
	'.cBtn-link': {
		background: GlobalColorsConfig.white,
		color: GlobalColorsConfig.main,
		border: `2px ${GlobalColorsConfig.main} solid`
	},
	'.cBtn-link:hover': {
		color: GlobalColorsConfig["main:hover"],
		boxShadow: `0px 0px 3px 0px ${GlobalColorsConfig["main:hover"]} inset`,
	},
	'.cBtn-danger': {
		background: GlobalColorsConfig.danger,
		color: GlobalColorsConfig.white,
	},
	'.cBtn-danger:hover': {
		background: GlobalColorsConfig["danger:hover"],
	},
	'.cBtn-sm': {
		height: '2rem',
		fontSize: '1rem',
		fontStyle: 'normal',
		fontWeight: '400',
	},
	'.cBtn-md': {
		height: '3rem',
		fontSize: '1.25rem',
		fontStyle: 'normal',
		fontWeight: '400',
	},
	'.cBtn-lg': {
		height: '4rem',
		fontSize: '2rem',
		fontStyle: 'normal',
		fontWeight: '600',
	}
}
export const ButtonPluginSafeList = Object.keys(components)
export const ButtonPlugin = plugin(function ({addComponents}) {
		addComponents(components)
	}
)
