"use client"

import {useEffect, useState} from "react";
import {Typography} from "@/shared/ui/typography";
import {PasswordInput, TextInput} from "@/shared/ui/input";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {FROM_AUTH_REDIRECT, REGISTRATION_SITE} from "@/config/links";
import {userStore} from "@/stores";
import ErrorMessage from "@/shared/message/error";
import {redirect} from 'next/navigation'

export default function LoginWidget() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorText, setErrorText] = useState<string>();
  const [doRedirect, setDoRedirect] = useState(false);

  useEffect(() => {
    doRedirect && redirect(FROM_AUTH_REDIRECT)
  }, [doRedirect])

  const onSubmit = async () => {
    const state = await userStore.loginUser(username, password);
    if (state.status == "ok") {
      setErrorText(undefined)
      setDoRedirect(true)
    }
    if (state.status == "unlogin") {
      setErrorText("Неправильный логин или пароль")
      return
    }
    setErrorText("Произошла ошибка, смотри консоль")
    console.error("login error: " + state.message)
  }

  return (
    <form className={"w-[300px] flex flex-col text-center gap-5"}>
      <Typography size="h1">Вход</Typography>
      <div className={"flex flex-col gap-2 text-left"}>
        <TextInput
          data-testid="username-input"
          labelText="Логин"
          className=" "
          onChange={e => setUsername(e.target.value)}
        />
        <PasswordInput
          data-testid="password-input"
          labelText="Пароль"
          className=" "
          onChange={e => setPassword(e.target.value)}
        />
      </div>
      {errorText && <ErrorMessage data-testid="error-message" text={errorText}/>}
      <div className={"flex flex-col gap-2"}>
        <CButton onClick={onSubmit} data-testid="submit-button">
          Войти
        </CButton>
        <Link href={REGISTRATION_SITE} data-testid="to-registration-link">
          <Typography size='p'>Зарегистрироваться</Typography>
        </Link>
      </div>
    </form>
  )
}