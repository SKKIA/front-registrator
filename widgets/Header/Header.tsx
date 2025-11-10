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

function HeaderUnlogin() {
  return (
    <div data-testid="header-unlogin"
         className={"HeaderUnlogin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
      <Logo/>
      <NavigationBase links={[
        {title: "FAQ", src: INFO_SITE, testId: 'header-link-faq'},
        {title: "Вход / Регистрация", src: AUTHORIZATION_SITE, testId: 'header-link-login'}
      ]}/>
    </div>
  )
}

function HeaderLogin() {
  return (
    <div data-testid="header-login"
         className={"HeaderLogin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
      <Logo/>
      <NavigationBase links={[
        {title: "Объекты", src: OBJECTS_SITE, testId: 'header-link-objects'},
        {title: "Данные", src: STATISTICS_SITE, testId: 'header-link-statistics'},
        {title: "Профиль", src: PROFILE_SITE, testId: 'header-profile'},
      ]}/>
    </div>
  )
}

export function HeaderAdmin() {
  return (
    <div data-testid="header-admin"
         className={"HeaderAdmin flex flex-row items-center justify-between px-2.5 md:px-24 h-14 md:h-20 border-b-2 border-main/30 bg-white"}>
      <LogoAdmin/>
      <NavigationBase links={[
        {title: "Объекты", src: ADMIN_OBJECTS_PAGE, testId: 'header-link-admin-objects'},
        {title: "Пользователи", src: ADMIN_USERS_PAGE, testId: 'header-link-admin-users'},
        {title: "Конфиги", src: ADMIN_CONFIGS_PAGE, testId: 'header-link-admin-configs'},
      ]}/>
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