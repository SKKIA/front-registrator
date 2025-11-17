'use client'
import {useEffect, useState} from "react";
import {Typography} from "@/shared/ui/typography";
import {PasswordInput, TextInput} from "@/shared/ui/input";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {AUTHORIZATION_SITE, FROM_AUTH_REDIRECT} from "@/config/links";
import {redirect} from "next/navigation";
import {registerUser} from "@/helpers/registerUser";
import ErrorMessage from "@/shared/message/error";

export default function RegisterWidget() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [errorText, setErrorText] = useState<string>();
  const [doRedirect, setDoRedirect] = useState(false);

  useEffect(() => {
    doRedirect && redirect(FROM_AUTH_REDIRECT)
  }, [doRedirect])

  const onSubmit = async () => {
    if (passwordConfirm != password) {
      setErrorText("Пароли не совпадают");
      return
    }
    const state = await registerUser(username, email, password)
    if (state != "ok") {
      if (state == "RegisterApi: registration failed with an error: creation of a new user failed") {
        setErrorText("Произошла ошибка, вероятно логин занят");
        return
      }
      setErrorText("Произошла ошибка, смотри консоль");
      console.error("login error: " + state)
      return
    }
    setErrorText(undefined)
    setDoRedirect(true)
  }


  return (
    <form className={"w-[300px] flex flex-col text-center gap-5"}>
      <Typography size="h1">Регистрация</Typography>
      <div className={"flex flex-col gap-2 text-left"}>
        <TextInput labelText="Логин" className=" " data-testid="username-input"
                   onChange={e => setUsername(e.target.value)}/>
        <TextInput labelText="Email" className=" " data-testid="email-input"
                   type="email"
                   onChange={e => setEmail(e.target.value)}/>
        <PasswordInput labelText="Пароль" className=" " data-testid="password-input"
                       onChange={e => setPassword(e.target.value)}/>
        <PasswordInput labelText="Подтверждение пароля" className=" " data-testid="password-repeat-input"
                       onChange={e => setPasswordConfirm(e.target.value)}/>
      </div>
      {errorText && <ErrorMessage text={errorText} data-testid="error-message"/>}
      <div className={"flex flex-col gap-2"}>
        <CButton
          onClick={onSubmit}
          data-testid="submit-button"
        >Регистрация</CButton>
        <Link href={AUTHORIZATION_SITE} data-testid="to-login-link">
          <Typography size='p'>Вход</Typography>
        </Link>
      </div>
    </form>
  )
}