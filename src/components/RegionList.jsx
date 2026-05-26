import React from 'react'
import { useState } from 'react'

const regions = ['Africa', 'Americas', 'Antarctic', 'Asia', 'Europe', 'Oceania']

const RegionList = ({ handleRegionSelect, countries }) => {
    const [selectedRegion, setSelectedRegion] = useState('')
    

    const handleRegionFilter = (region) => {
        setSelectedRegion(region)
        const filtered = countries.filter(country => country.region === region)
        handleRegionSelect(region, filtered)  // pass both up
        console.log('Region selected:', region)
        console.log('Countries in region:', filtered)
    }


  return (
    <div className='w-full max-w-64 bg-white dark:bg-blue-900 flex flex-col gap-2 p-6 rounded-md shadow-md'>
      {regions.map((region) => (
        <label key={region} className='text-sm font-bold text-grey-400 dark:text-white cursor-pointer'>
          <input type="radio" name="region" value={region} className='peer hidden' 
          value={region} 
          onChange={(e) => handleRegionFilter(e.target.value)}
          />
          <span className='block py-1 hover:font-extrabold peer-checked:font-extrabold'>{region}</span>
        </label>
      ))}
    </div>
  )
}

export default RegionList