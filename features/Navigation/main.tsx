"use client"
import { isMobile } from 'react-device-detect';
import React, { useState, useEffect } from "react"; // Импортируем хуки
import { ILink } from "@/features/Navigation/types";
import { InlineNavigation } from "@/features/Navigation/Inline";
import { MobileNavigation } from "@/features/Navigation/Mobile";

export const NavigationBase = ({ links }: { links: ILink[] }) => {

    const [isClientMobile, setIsClientMobile] = useState(false);
    useEffect(() => {
        setIsClientMobile(isMobile);
    }, []);
    return !isClientMobile
        ? <InlineNavigation links={links} />
        : <MobileNavigation links={links} />
}