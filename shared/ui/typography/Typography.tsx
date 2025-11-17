import {HTMLAttributes, ReactNode} from "react";


type ITypographyHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
	size?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
	children?: ReactNode
};
type ITypographyParagraphProps = HTMLAttributes<HTMLParagraphElement> & {
	size?: 'p';
	children?: ReactNode;
	bold?: boolean;
	italic?: boolean;
	underline?: boolean;
};
type ITypographyProps = ITypographyParagraphProps | ITypographyHeadingProps

export function Typography(props: ITypographyProps) {
	const {
		size = 'p',
		className,
		children,
		...other
	} = props;

	switch (props.size) {
		case 'h1':
			return <h1 className='font-bold text-4xl' {...other}>{children}</h1>
		case 'h2':
			return <h2 className='font-bold text-3xl' {...other}>{children}</h2>
		case 'h3':
			return <h3 className='font-bold text-[1.625rem]' {...other}>{children}</h3>
		case 'h4':
			return <h4 className='font-bold text-2xl' {...other}>{children}</h4>
		case 'h5':
			return <h5 className='font-semibold text-[1.375rem]' {...other}>{children}</h5>
		case 'h6':
			return <h6 className='font-semibold text-xl' {...other}>{children}</h6>
		case 'p':
			const paragraphProps = props as ITypographyParagraphProps;
			const {
				bold,
				italic,
				underline,
				...cleanOther
			} = paragraphProps;
			return <p
				className={
					(bold ? 'font-bold ' : '') +
					(italic ? 'italic ' : '') +
					(underline ? 'underline ' : '') +
					" text-[18px] " + className
				}
				{...cleanOther}
			>
				{children}
			</p>
		default:
			return <p className={className} {...other}>{children}</p>
	}
}