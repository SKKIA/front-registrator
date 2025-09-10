import {ReactNode} from "react";

type IInfoCardParam = { name: string, value: string }
type IInfoCardProps = {
	title: string,
	params: IInfoCardParam[]
}

function InfoCard(props: IInfoCardProps) {
	return (
		<section
			className=' w-full h-max px-2 md:px-12 py-5 bg-white rounded-xl shadow-md flex-col justify-start items-center gap-4 inline-flex'>
			<h6 className='h-max text-center text-black text-2xl font-bold'>Информация о</h6>
			<h5 className='text-lg font-semibold'>{props.title}</h5>
			{props.params.map((param, index) =>
				<p key={index} className='flex flex-col sm:flex-row w-full '>
					<span className='text-lg font-semibold'>{param.name}:</span>
					<span className='text-lg sm:text-right pl-1'> {param.value}</span>
				</p>
			)}
		</section>
	);
}



type ICardsProps_InfoCard = { variant: 'InfoCard' } & IInfoCardProps;
type ICardsProps_Card = { variant: 'Card' } & { children: ReactNode };
type ICardsProps = ICardsProps_InfoCard | ICardsProps_Card;

export function Cards(props: ICardsProps) {
	if (props.variant == "InfoCard")
		return <InfoCard params={props.params} title={props.title}/>
	else
		return (
			<section
				className='w-full sm:w-max h-max px-12 py-5 bg-white rounded-xl shadow-md flex-col justify-start items-center gap-4 inline-flex'>
				{props.children}
			</section>
		)
}