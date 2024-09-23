'use client'
import {InputHTMLAttributes} from "react";

type ITextInputProps = { labelText?: string } & InputHTMLAttributes<HTMLInputElement>

/**
 * The TextInput with an optional label and accepts all HTML input attributes.
 * @param className
 * @param id
 * @param labelText
 * @param other
 */
export function TextInput({className, id, labelText, ...other}: ITextInputProps) {

	return (
		<div className={className || " relative mt-3 h-max w-full"}>
			{labelText &&
          <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-900">
						{labelText}
          </label>
			}

			<input
				className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-1 h-8 hover:bg-gray-100 hover:border-gray-300 focus:bg-gray-100 focus:border-gray-400"
				type={other.type || "text"} id={id} {...other}/>
		</div>
	);
}