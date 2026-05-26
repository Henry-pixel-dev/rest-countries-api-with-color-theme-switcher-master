import React, { use } from 'react'
import {
  Route,
  createBrowserRouter, 
  createRoutesFromElements,
  RouterProvider
} from 'react-router-dom';
import MainLayout from './layouts/MainLayout'
import { ThemeProvider } from './context/ThemeContext'
import HomePage from './pages/HomePage';
import CountryPage, {CountryLoader} from './pages/CountryPage';
import { useState, useEffect } from 'react';
import api from '../src/api/countriesApi'



const App = () => {
  const [countries, setCountries] = useState([])



 useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await api.get('/all?fields=name,flags,population,region,capital,subregion,tld,currencies,languages,borders')
      setCountries(res.data)
    } catch (error) {
      console.log(error)
    }
  }
  fetchData()
}, [])


   const router = createBrowserRouter(
    createRoutesFromElements(
    <Route path='/' element={<MainLayout />} >
    <Route index   element={<HomePage countries={countries} />} />
    <Route path='country/:name' element={<CountryPage />} loader={CountryLoader} />
    </Route>
    
    )
  )

  return <RouterProvider router={router} />
  
}

export default App