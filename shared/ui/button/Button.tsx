'use client'
import React, {ButtonHTMLAttributes, useState} from 'react';
import cn from 'classnames';

export type IButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'primary' | 'link' | 'danger';
	size?: 'sm' | 'md' | 'lg';
};

export function CButton(props: IButtonProps) {
	const [clickAnimate, setClickAnimate] = useState(false);
	const {
		type = 'button',
		size = 'sm',
		variant = 'primary',
		className,
		onClick,
		...other
	} = props;

	const classes = cn(
		{
			cBtn: true,
			[`cBtn-${variant}`]: variant,
			[`cBtn-${size}`]: size,
			'animate-click': clickAnimate,
		},
		className,
	);
	const clickHandler = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>,) => {
		setClickAnimate(true);
		setTimeout(() => setClickAnimate(false), 1000);
		onClick && onClick(event);
	}

	return <button className={classes} type={type} onClick={clickHandler} {...other}/>;
}