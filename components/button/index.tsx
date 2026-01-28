import { ReactNode } from "react";

type Props = {
    children: ReactNode
    type: 'button' | 'submit' | 'reset',
    onClick?: () => void
    className?: string
}

export const ButtonPrimary = ({ children, type, onClick, className}: Props) => {
    return(
        <button className={`text-sm bg-white text-black rounded-md py-2 px-4 hover:bg-gray-200 font-bold ${className}`}
            type={type} onClick={ () => { if (onClick) onClick() }}> {children} </button>
    )
}

export const ButtonSuccess = ({ children, type, onClick, className}: Props) => {
    return(
        <button className={`text-sm bg-green-600 text-white rounded-md py-2 px-4 hover:bg-green-700 font-bold ${className}`}
            type={type} onClick={ () => { if (onClick) onClick() }}> 
            {children} 
        </button>
    )
}

export const ButtonWarning = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-yellow-500 text-white rounded-md py-2 px-4 hover:bg-yellow-600 font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 } 

export const ButtonDanger = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-red-600 text-white rounded-md py-2 px-4 hover:bg-red-700 font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }

 export const ButtonInfo = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-blue-600 text-white rounded-md py-2 px-4 hover:bg-blue-700 font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }

 export const ButtonEdit = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-yellow-600 text-white rounded-md py-2 px-4 hover:bg-yellow-700 font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }

 export const SuccesOutline = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-white text-green-600 rounded-md py-2 px-4 hover:bg-green-600 hover:text-white font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }

 export const DangerOutline = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-white text-red-800 rounded-md py-2 px-4 hover:bg-red-700 hover:text-white font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }
 
 export const InfoOutline = ({ children, type, onClick, className }: Props) => {
    return (
        <button className={`text-sm bg-white text-blue-600 rounded-md py-2 px-4 hover:bg-blue-500 hover:text-white font-bold ${className}`}
            type={type} onClick={() => { if (onClick) onClick() }}>
            {children}
        </button>
    )
 }
 