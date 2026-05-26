import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar'

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-grey-50 dark:bg-blue-950 text-gray-900 dark:text-gray-100">
      <NavBar />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout