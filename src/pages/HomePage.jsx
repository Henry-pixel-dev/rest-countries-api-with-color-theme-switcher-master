import React, { useState } from 'react'
import SearchAndFilter from '../components/SearchAndFliter'
import CountryCard from '../components/CountryCard'
import {useMemo} from 'react'

const HomePage = ({ countries }) => {
    const [displayCountries, setDisplayCountries]  = useState([])
    const [query, setQuery] = useState('')
    const [selectedRegion, setSelectedRegion] = useState('')
    const [regionCountries, setRegionCountries] = useState([])


     const newCountries = useMemo(() => {
        return [...countries]
        .sort(() => Math.random() - 0.5)
        .slice(0, 8)
    }, [countries])

    // const displayCountry = query ? displayCountries.slice(0, 8) : newCountries

    const displayCountry = query 
    ? displayCountries.slice(0, 8)      // search takes priority
    : selectedRegion 
    ? regionCountries      // then region filter
    : newCountries                       // else random 8

    const handleSearch = (filtered) => {
        setDisplayCountries(filtered) // update what's shown
    }

    const handleRegionSelect = (region, filtered) => {
        setSelectedRegion(region)
        setRegionCountries(filtered)
        
    }
    
  return (
    <div className="container mx-auto flex flex-col items-center justify-center space-y-8 ">
        <SearchAndFilter countries={countries} onSearch={handleSearch} onQuery={setQuery} onRegionSelect={handleRegionSelect} />
        <div className='dark:border-gray-600 flex flex-wrap justify-center  md:justify-between gap-4  md:items-start'>
            {displayCountry.map((country) => (
                <div key={country.name.common}>
                    <CountryCard country={country} />
                </div>
            ))}
        </div>
    </div>
  )
}

export default HomePage