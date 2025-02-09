import Image from 'next/image'
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {INFO_SITE, REGISTRATION_SITE} from "@/config/links";
import {Roboto} from "next/font/google";
import dynamic from "next/dynamic";
import {CLink} from "@/shared/ui/link/Link";

const roboto = Roboto({weight: "400", subsets: ['latin'], display: 'swap'});
const blueColor = "#5277F7";
const grayColor = "#F0F0F0";
const DarkGrayTextColor = "#414042";
const BlueButtonStyle = {color: blueColor, borderColor: blueColor}

const StartButton = () =>
	<Link href={REGISTRATION_SITE}>
		<CButton className={"w-[222px] xl:w-[300px]"} size="md" variant="link" style={BlueButtonStyle}>
			Начать
		</CButton>
	</Link>

const SimpleBagelChart = dynamic(() => import("./feature/SimpleBagelChart"), {ssr: false});

export default function Home() {

	return (
		<main className={`w-full overflow-hidden flex flex-col px-5 xl:px-13 ${roboto.className}`}>
			{/* about registrator */}
			<section className="flex flex-row items-center w-full self-center overflow-hidden
			p-5 justify-center
			sm:max-w-[800px] sm:min-w-[600px] sm:h-[397px] sm:p-0 sm:justify-start
			xl:max-w-[1300px] xl:min-w-[1158px] xl:h-[833px]">
				<div className="flex flex-col items-center sm:items-start w-[348px] xl:min-w-[650px] gap-2.5">
					<h1 className={"relative w-[300px] h-[40px] xl:w-[618px] xl:h-[80px]"}>
						<Image src='/land/1/registrator_text.svg' fill alt="Registrator"/>
					</h1>
					<h2 className={`text-center sm:text-start text-[26px] xl:text-5xl`} style={{color: blueColor}}>
						Комплексный контроль технического состояния электромеханического оборудования
					</h2>
					<StartButton/>
				</div>
				<div className={"ml-[-99px] opacity-35 sm:opacity-100 xl:ml-[-334px] absolute sm:relative -z-10" +
					" min-w-[453px] min-h-[391px] xl:min-w-[1024px] xl:min-h-[833px]"}>
					<Image src='/land/1/city_1.svg' fill alt=""/>
				</div>
			</section>
			{/*about site */}
			<section className={`flex flex-col gap-5 sm:gap-0 sm:p-0 sm:flex-row w-full max-w-[1540px] self-center ` +
				`h-[654px] sm:h-[600px] mt-20 items-center justify-center`}>
				<div className={"flex flex-col w-[300px] xl:w-[467px] gap-2.5 sm:gap-5 text-center " +
					"sm:text-start items-center sm:items-start"}>
					<h2 className={`text-2xl xl:text-4xl font-bold`} style={{color: DarkGrayTextColor}}>
						Диагностика и прогнозирование технического состояния
					</h2>
					<p className={`text-[18px] xl:text-xl`} style={{color: DarkGrayTextColor}}>
						Обеспечим постепенный переход к ремонту по фактическому состоянию и прогнозным ремонтам
					</p>
					<StartButton/>
				</div>
				<div className={"relative w-full sm:min-w-[300px] sm:max-w-[400px] xl:min-w-[600px] xl:max-w-[789px] h-full"}>
					<Image src='/land/1/site_cards.svg' fill alt=""/>
				</div>
			</section>
			{/* pie charts */}
			<section className="flex flex-col mt-2.5 xl:mt-15 w-full max-w-[1540px] self-center">
				<div className={"flex flex-col sm:flex-row justify-between gap-5 items-center"}>
					<p className={`text-3xl text-center sm:text-2xl sm:text-start lg:text-4xl xl:text-6xl sm:w-1/3`}
						 style={{color: DarkGrayTextColor}}>
						Уменьшите ваши расходы
					</p>
					<SimpleBagelChart
						centerText={"26%"}
						textStyle={{fontSize: "64px", fontWeight: 600, letterSpacing: "-4px", fill: blueColor}}
						data={[
							{name: "in", value: 26, color: blueColor},
							{name: "out", value: 74, color: grayColor}
						]}/>
					<p className={`text-3xl text-center sm:text-2xl sm:text-start lg:text-4xl xl:text-6xl sm:w-1/3`}
						 style={{color: DarkGrayTextColor}}>
						Улучшите безопасность
					</p>
					<SimpleBagelChart
						centerText={"78%"}
						textStyle={{fontSize: "64px", fontWeight: 600, letterSpacing: "-4px", fill: blueColor}}
						data={[
							{name: "in", value: 78, color: blueColor},
							{name: "out", value: 22, color: grayColor}
						]}/>
				</div>
				<div className={"w-max mt-15"}>
					<CLink variant={"accent"} href={INFO_SITE} className={"sm:text-2xl xl:text-4xl font-medium"}
								 style={{color: blueColor}}>
						Узнайте больше о нашем продукте→
					</CLink>
				</div>
			</section>
			{/*bye registrator*/}
			<section className={`flex flex-col-reverse items-center justify-center gap-0 lg:gap-15
			mt-15 w-full max-w-[1540px] self-center h-[490px] sm:flex-row sm:h-[370px]`}>
				<div className={"w-full xl:w-[755px] flex flex-col items-center justify-center gap-8"}>
					<p className={`w-[440px] xl:w-full text-[30px] xl:text-[40px] text-center`}
						 style={{color: DarkGrayTextColor}}>
						Ещё не приобрели регистратор?
						Выберите удобный для Вас тариф и стоимость
					</p>
					<Link href={INFO_SITE}>
						<CButton variant="link" size="md" style={BlueButtonStyle} className={"w-[268px] lg:w-[300px]"}>
							Выбрать
						</CButton>
					</Link>
				</div>
				<div className={"w-[253px] h-full relative"}>
					<Image src='/land/1/box.svg' fill alt=""/>
				</div>
			</section>
			{/* us contacts */}
			<section className="flex flex-col h-[354px] sm:h-[163px] xl:h-[438px] justify-center">
				<div className={"bg-[#5277F7] absolute -mx-5 xl:-mx-13 w-full mt-10 sm:mt-0 " +
					"h-[354px] sm:h-[163px] xl:h-[254px] overflow-hidden -z-10"}/>
				<div className={"flex flex-col sm:flex-row items-center justify-between w-full max-w-[1540px] self-center sm:p-13 xl:p-0"}>
					<div className={"flex flex-col justify-center w-max xl:gap-9"}>
						<p className={"text-3xl xl:text-6xl text-white"}>
							Остались вопросы?
						</p>
						<Link href={"https://skkia.ru/index.php#product_contact"}>
							<button className="cBtn bg-transparent w-[268px] h-[48px] text-xl text-white"
											style={{border: `2px white solid`}}>
								Свяжитесь с нами
							</button>
						</Link>
					</div>
					<div className={"relative w-[230px] h-[192px] xl:w-[525px] xl:h-[439px]"}>
						<Image src='/land/1/contact_us.svg' fill alt=""/>
					</div>
				</div>
			</section>
		</main>
	)
}
