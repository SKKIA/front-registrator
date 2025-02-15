import React from "react";
import {created_year_copyright, year} from "@/config/show_varible";

export const Footer = () => {
	return (
		<footer className="flex flex-col w-full h-12 items-center justify-center relative bg-white border-t [border-top-style:solid] border-blue-30">
			<p className="relative w-fit font-normal text-gray-500 text-base text-center ">
				Регистратор © {created_year_copyright} - {year}
			</p>
		</footer>
	);
};
