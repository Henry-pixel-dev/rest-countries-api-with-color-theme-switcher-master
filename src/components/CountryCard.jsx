import React from 'react'
import {Link} from 'react-router-dom'


const CountryCard = ({ country }) => {
  return (
    <div className='w-full max-w-64 bg-white dark:bg-blue-900 rounded-md shadow-md overflow-hidden'>
      <img src={country.flags.png} alt={country.name.common} className='w-full h-48 object-cover' />
      <div className='p-4'>
        <h2 className='text-xl font-bold mb-2'>
            <Link to={`/country/${country.name.common}`} className='text-gray-900 dark:text-white hover:underline'>
                {country.name.common}
            </Link>
        </h2>
        <p className='text-gray-600 dark:text-gray-300'>Population: {country.population.toLocaleString()}</p>
        <p className='text-gray-600 dark:text-gray-300'>Region: {country.region}</p>
        <p className='text-gray-600 dark:text-gray-300'>Capital: {country.capital}</p>
      </div>
    </div>
  )
}

export default CountryCard