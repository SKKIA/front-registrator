import styles from "./Simple.module.css"

export default function SimpleLoader(settings: { width: number, height: number }) {
	return <span style={settings} className={styles.SimpleLoader}></span>
}