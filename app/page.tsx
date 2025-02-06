import { permanentRedirect } from 'next/navigation'
import {LANDING_PAGE} from "@/config/links";

export default function Home() {
	permanentRedirect(LANDING_PAGE)
}
