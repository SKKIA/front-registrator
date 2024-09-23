import {ILink} from "@/features/Navigation/types";
import {CLink} from "@/shared/ui/link/Link";
import {Typography} from "@/shared/ui/typography";

export function InlineNavigation({links}: { links: ILink[] }) {
	return (
		<nav style={{display: "inline-flex", gap: "100px"}}>
			{links.map(link =>
				<CLink href={link.src} key={link.title}>
					<Typography className="text-xl">{link.title}</Typography>
				</CLink>
			)}
		</nav>
	);
}