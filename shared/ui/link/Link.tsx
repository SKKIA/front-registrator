import React from 'react';
import cn from 'classnames';
import Link, {LinkProps} from "next/link";

type CLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & LinkProps & {
	children?: React.ReactNode;
	variant?: 'primary' | 'accent';
	href: string;
} & React.RefAttributes<HTMLAnchorElement>;

export function CLink(props: CLinkProps) {
	const {
		variant = 'primary',
		href,
		className,
		...other
	} = props;

	const classes = cn(
		{
			cLink: true,
			[`cLink-${variant}`]: variant,
		},
		className
	);

	return <Link href={href} className={''+classes} {...other}/>;
}