import {ILink} from "@/features/Navigation/types";
import {CLink} from "@/shared/ui/link/Link";
import {Typography} from "@/shared/ui/typography";
import React, {useState} from "react";

export function MobileNavigation({links}: { links: ILink[] }) {

	const [openMenu, setOpenMenu] = useState(false);

	return (
		<nav className={`text-[32px]`}>
			<div className="flex items-center">
				<button className="right-4 absolute" onClick={() => setOpenMenu(!openMenu)}>
					<svg className="w-[30px] h-[30px]" xmlns="http://www.w3.org/2000/svg" width="30"
						 height="30" viewBox="0 0 30 30" fill="none">
						<path d="M4 23H26H4Z" fill="#212529"/>
						<path d="M4 7H26M4 15H26M4 23H26" stroke="#212529" strokeWidth="2"/>
					</svg>
				</button>
				<div
					onClick={() => setOpenMenu(!openMenu)}
					className={`transition origin-right ease-linear delay-300 absolute right-0 top-14 h-full z-10 w-full bg-white px-[12px] pt-[20px] ${openMenu ? ' scale-x-100' : 'scale-x-0'}`}>
					{links.map(function (link) {
						return (
							<CLink href={link.src} key={link.title} data-testid={link.testId}>
								<Typography className="h-12 items-center w-full text-center text-3xl">{link.title}</Typography>
							</CLink>
						)
					})}
				</div>
			</div>
		</nav>
	);
}