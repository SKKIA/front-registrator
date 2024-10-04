import type {Metadata} from 'next'
import React from "react";
import Header from "@/widgets/Header/Header";
import {Footer} from "@/entities/footer/Footer";


export const metadata: Metadata = {
  title: 'Вход',
  description: 'Система, которая позволяет определять тип и мощность подключенной нагрузки, проводить оценку загрузки сетей и контроль подключений. Устанавливается в электрической сети на вводе кабеля в помещение (объект инфраструктуры) и определяет тип нагрузки, а также потребляемую мощность в режиме реального времени при большом количестве разнотипной нагрузки, включенной в сеть. Отображение результатов работы системы производится через веб-интерфейс.',
}

export default function RootLayout({children}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-screen flex flex-col justify-between">
      <Header isAuthenticated={false}/>
      {children}
      <Footer/>
    </div>

  )
}
