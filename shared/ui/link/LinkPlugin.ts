import plugin from "tailwindcss/plugin";
import {GlobalColorsConfig} from "../../../config/colors";

const components = {
	'.cLink': {
		textAlign: 'center',
		fontFamily: 'Open Sans',
		fontSize: '1.125rem',
		fontStyle: 'normal',
		fontWeight: '400',
		lineHeight: 'normal',
		letterSpacing: '-0.03375rem',
		transition: '0.5s',
	},
	'.cLink-primary': {
		color: GlobalColorsConfig.black,
	},
	'.cLink-primary:hover': {
		boxShadow: `0 1px 0 ${GlobalColorsConfig.black}`,
	},
	'.cLink-accent': {
		color: GlobalColorsConfig.main,
	},
	'.cLink-accent:hover': {
		boxShadow: `0 1px 0 ${GlobalColorsConfig["main:hover"]}`,
		color: GlobalColorsConfig["main:hover"],
	},
}
export const LinkPluginSafeList = Object.keys(components)
export const LinkPlugin = plugin(function ({addComponents}) {
		addComponents(components)
	}
)