'use client'
import {Typography} from "@/shared/ui/typography";
import {userStore} from "@/stores";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {LogOutApi} from "@/api/login";
import {useEffect, useState} from "react";
import { useRouter } from 'next/navigation'
import {AUTHORIZATION_SITE} from "@/config/links";
import SimpleLoader from "@/shared/ui/loader/Simple";
import {observer} from "mobx-react-lite"

function Page() {

  useEffect(() => {
    userStore.loadUser();
  }, [])

  const [redirectToLogin, setRedirectToLogin] = useState(false);
  const router = useRouter()

  const LogOut = async () => {
    await LogOutApi();
    setRedirectToLogin(true);
  }

  if (userStore.isLoading) {
    return <SimpleLoader height={50} width={50}/>
  }

  if (redirectToLogin || !userStore.isAuthenticated) {
    console.log("Redirecting to login page from profile page");
    router.push(AUTHORIZATION_SITE)
  }

  return (
    <main className="h-full w-full flex flex-col mt-20 items-center gap-9 text-center px-3">
      <div className="flex flex-col gap-5">
        <Typography size="h1">Профиль</Typography>
        <Typography className="text-2xl" data-testid="profile-login">{userStore.user?.login}</Typography>
      </div>
      <div className="flex flex-col justify-center w-full max-w-[400px] gap-5">
        <Link href="https://skkia.ru/" className="w-full">
          <CButton className="w-full" size="md" variant="link" data-testid="profile-pay">Перейти к оплате</CButton>
        </Link>
        <Link href="/profile/ChangePassword" className="w-full">
          <CButton className="w-full" size="md" variant="primary" data-testid="profile-change-password">
            Сменить пароль
          </CButton>
        </Link>
        <CButton className="w-full" size="md" variant="danger" onClick={LogOut} data-testid="profile-logout">
          Выход
        </CButton>

      </div>
    </main>
  )
}

export default observer(Page);