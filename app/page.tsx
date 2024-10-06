'use client' //todo remove
import {Typography} from "@/shared/ui/typography";
import Link from "next/link";

export default function Home() {

	return (
		<div className="w-[500px] flex flex-col justify-center items-center text-center text-2xl">
			<div><Typography size="h1">По задачам</Typography></div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/260"}>260 - карточка информации о объекте(страница объектов)</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/261"}>261 - карточка информации о объекте(страница статистики)</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/262"}>262 - график 1 - потребление сейчас</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/263"}>263 - график 2 - потребление по времени</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/264"}>264 - nav (в шапке)</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/265"}>265 - выбор объекта | 266 - перейти к статистике</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/268"}>268 - Ввод состояния + ввод комментария по состоянию</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/269"}>269 - настройки графика 1</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/270"}>270 - настройки графика 2</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/272"}>272 - Шапка</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/273"}>273 - Авторизация</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/284"}>284 - хранить пользователя</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/285"}>285 - хранить объекты</Link>
			</div>
			<div><Typography size="h1">По страницам</Typography></div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/register"}>279 - регистрация</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/login"}>280 - вход</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/objects"}>281 - объекты</Link>
			</div>
			<div className={"py-2 w-full border rounded-full flex justify-center items-center"}>
				<Link href={"/profile"}>283 - объекты</Link>
			</div>
		</div>
	)
}
