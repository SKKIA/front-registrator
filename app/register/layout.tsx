import type {Metadata} from 'next'
import React from "react";
import Header from "@/widgets/Header/Header";
import {Footer} from "@/entities/footer/Footer";
import {PAGE_DESCRIPTION} from "@/config/text";


export const metadata: Metadata = {
  title: 'Регистрация',
  description: PAGE_DESCRIPTION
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
