import React from 'react'
import { useLoaderData, Link } from 'react-router-dom';
import { FaLongArrowAltLeft } from 'react-icons/fa';
import api from '../api/countriesApi'


const CountryPage = () => {
  const { country, borderCountries } = useLoaderData();

  const nativeName = country.name.nativeName
    ? Object.values(country.name.nativeName)[0].common
    : country.name.common;

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => c.name).join(', ')
    : 'N/A';

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A';

  const tld = country.tld ? country.tld.join(', ') : 'N/A';

  return (
    <div className="container mx-auto flex flex-col items-start space-y-16">
      <Link
        to="/"
        className="bg-white dark:bg-blue-900 text-gray-900 dark:text-white px-6 py-2 max-w-32 shadow-md rounded-md flex items-center justify-center space-x-2"
      >
        <FaLongArrowAltLeft />
        <span>Back</span>
      </Link>

      <div className="w-full flex flex-col space-y-8 md:flex-row md:space-y-0 md:space-x-8 md:justify-between">
        <img
          src={country.flags.svg || country.flags.png}
          alt={country.name.common}
          className="w-full md:w-1/2 h-64 md:h-96 object-cover"
        />

        <div className="flex flex-col space-y-6 md:w-1/2">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {country.name.common}
          </h1>

          <div className="flex flex-col space-y-6 md:flex-row md:justify-between md:space-x-8 md:space-y-0">
            <div className="flex flex-col space-y-3">
              <p className="text-base"><span className="font-bold">Native Name:</span> {nativeName}</p>
              <p className="text-base"><span className="font-bold">Population:</span> {country.population.toLocaleString()}</p>
              <p className="text-base"><span className="font-bold">Region:</span> {country.region}</p>
              <p className="text-base"><span className="font-bold">Sub Region:</span> {country.subregion}</p>
              <p className="text-base"><span className="font-bold">Capital:</span> {country.capital?.[0]}</p>
            </div>

            <div className="flex flex-col space-y-3">
              <p className="text-base"><span className="font-bold">Top Level Domain:</span> {tld}</p>
              <p className="text-base"><span className="font-bold">Currencies:</span> {currencies}</p>
              <p className="text-base"><span className="font-bold">Languages:</span> {languages}</p>
            </div>
          </div>

          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <span className="font-bold text-base whitespace-nowrap">Border Countries:</span>
            <div className="flex flex-wrap gap-2">
              {borderCountries.length > 0 ? borderCountries.map((border) => (
                <Link
                  key={border}
                  to={`/country/${border}`}
                  className="bg-white dark:bg-blue-900 text-gray-900 dark:text-white px-6 py-1 shadow-md rounded-md text-sm"
                >
                  {border}
                </Link>
              )) : (
                <span className="text-gray-600 dark:text-gray-300">None</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


const CountryLoader = async ({ params }) => {
  const res = await api.get(`/name/${params.name}?fullText=true`);
  const country = res.data[0];

  let borderCountries = [];
  if (country.borders && country.borders.length > 0) {
    const borderRes = await api.get(`/alpha?codes=${country.borders.join(',')}&fields=name`);
    borderCountries = borderRes.data.map(b => b.name.common);
  }

  return { country, borderCountries };
};


export { CountryPage as default, CountryLoader }