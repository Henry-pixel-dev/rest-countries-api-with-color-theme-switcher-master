import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { RiMoonFill, RiMoonLine } from "react-icons/ri";


const NavBar = () => {
    const { theme, toggleTheme } = useTheme()

  return (
    <div className="bg-white dark:bg-blue-900 shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-grey-950 dark:text-white font-bold">Where in the world?</h1>
        <button onClick={toggleTheme} className="flex items-center space-x-4 border-none bg-transparent cursor-pointer">
            {theme === 'dark' ? <RiMoonFill /> : <RiMoonLine />}
            <p className="text-base text-grey-950 dark:text-white font-medium">
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </p>
        </button>
    </div>
  )
}

export default NavBar