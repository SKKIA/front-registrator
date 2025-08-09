import {userStore} from "@/stores";
import Logo, {LogoAdmin} from "@/widgets/Header/Logo";
import {
	ADMIN_CONFIGS_PAGE,
	ADMIN_OBJECTS_PAGE,
	ADMIN_USERS_PAGE,
	AUTHORIZATION_SITE,
	INFO_SITE,
	OBJECTS_SITE,
	PROFILE_SITE,
	STATISTICS_SITE
} from "@/config/links";
import React from "react";
import {NavigationBase} from "@/features/Navigation/main";
import {BuildDate} from "@/shared/ui/buildDate/BuildDate";

function HeaderUnlogin() {
	return (
		<div
			className={"HeaderUnlogin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
			<Logo/>
			<div className="flex items-center gap-4">
				<BuildDate/>
				<NavigationBase links={[
					{title: "FAQ", src: INFO_SITE},
					{title: "Вход / Регистрация", src: AUTHORIZATION_SITE}
				]}/>
			</div>
		</div>
	)
}

function HeaderLogin() {
	return (
		<div
			className={"HeaderUnlogin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
			<Logo/>
			<div className="flex items-center gap-4">
				<BuildDate/>
				<NavigationBase links={[
					{title: "Объекты", src: OBJECTS_SITE},
					{title: "Данные", src: STATISTICS_SITE},
					{title: "Профиль", src: PROFILE_SITE},
				]}/>
			</div>
		</div>
	)
}

export function 	HeaderAdmin() {
	return (
		<div
			className={"HeaderAdmin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
			<LogoAdmin/>
			<div className="flex items-center gap-4">
				<BuildDate/>
				<NavigationBase links={[
					{title: "Объекты", src: ADMIN_OBJECTS_PAGE},
					{title: "Пользователи", src: ADMIN_USERS_PAGE},
					{title: "Конфиги", src: ADMIN_CONFIGS_PAGE},
				]}/>
			</div>
		</div>
	)
}

export default function Header({isAuthenticated}: { isAuthenticated?: boolean | undefined }) {
	if (isAuthenticated !== undefined) {
		return isAuthenticated
			? <HeaderLogin/>
			: <HeaderUnlogin/>
	}
	return userStore.isAuthenticated
		? <HeaderLogin/>
		: <HeaderUnlogin/>
}