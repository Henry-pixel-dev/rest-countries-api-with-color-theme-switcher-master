import React from 'react'
import {useState, useEffect} from 'react'
import { FaSearch } from "react-icons/fa"  
import { FaChevronDown } from "react-icons/fa" 
import RegionList from './RegionList'

const SearchAndFilter = ({ countries, onSearch, onQuery, onRegionSelect }) => {
  const [query, setQuery] = useState('')
  const [isRegionListOpen, setIsRegionListOpen] = useState(false)

   const handleChange = (e) => {
        const value = e.target.value
        setQuery(value)
        onQuery(value)

        // filter and send back up on every keystroke
        const filtered = countries.filter(country =>
            country.name.common.toLowerCase().startsWith(value.toLowerCase())
        )
        onSearch(filtered) // returns filtered list to homepage
        console.log(filtered)
    }

  return (
    <div className="w-full flex flex-col space-y-8 md:flex-row md:space-y-0 md:justify-between">
      <div className='w-full max-w-lg bg-white dark:bg-blue-900  flex flex-row space-x-3 items-center pl-6 rounded-md shadow-md'>
        <FaSearch  className='text-grey-400 dark:white'/>
        <input type="text"  className='h-full py-6 w-full text-sm font-bold focus:outline-none' placeholder='Search for a country...'
        value={query}
        onChange={handleChange}
        />
      </div>

      <div className='relative '>
        <button className='w-full max-w-64 bg-white dark:bg-blue-900  flex flex-row space-x-5 items-center p-6 rounded-md shadow-md justify-between cursor-pointer' onClick={() => setIsRegionListOpen(!isRegionListOpen)}>
          <p className='text-sm font-bold  text-grey-400 dark:text-white'>
            Fliter by Region
          </p>
          <FaChevronDown />
        </button>

        <div className='absolute top-25 left-0 w-full z-20'>
          {isRegionListOpen && <RegionList  countries={countries} handleRegionSelect={onRegionSelect}/>}
        </div>
      </div>

      
    </div>
  )
}

export default SearchAndFilter