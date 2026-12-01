import { useEffect } from "react";
import { useState } from 'react'

const Country = ({ country }) => {
    return (
        <div>
            <h2>{country.name.common}</h2>
            <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
            <p>Area: {country.area} km2</p>
            <p>Population: {country.population}</p>
            <h3>Languages:</h3>
            <ul>
                {country.languages ? Object.values(country.languages).map((language, index) => (
                    <li key={index}>{language}</li>
                )) : <li>N/A</li>}
                </ul>
            <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
        </div>
    );
}

const CountryShort = ({ country, countries, setCountryFilter}) => {
    return (
        <div>
            {country.name.common}
            <ShowCountryButton country={country} setCountryFilter={(filter) => {
                const filteredCountries = countries.filter(c => c.name.common.toLowerCase() === filter.toLowerCase());
                if (filteredCountries.length > 0) {
                    const selectedCountry = filteredCountries[0];
                    setCountryFilter(selectedCountry.name.common);
                }
            }} />

        </div>
    );
}

const CountryList = ({ countries, setCountryFilter }) => {
    if (countries.length === 0) {
        return <p>No countries found.</p>;
    }

    if (countries.length === 1) {
        const country = countries[0];
        return (
            <Country country={country} />
        );
    }

    if (countries.length > 10) {
        return <p>Too many matches, specify another filter.</p>;
    }
    return (
        <div>
            {countries.map(country => (
                <CountryShort key={country.cca3} country={country} countries={countries} setCountryFilter={setCountryFilter } />
            ))}
        </div>
    );
}

const ShowCountryButton = ({ country, setCountryFilter }) => {
    const handleClick = () => {
        setCountryFilter(country.name.common);
    }

    return (
        <button onClick={handleClick}>Show</button>
    );
}

const App = () => {
    const [countries, setCountries] = useState([]);
    const [countryFilter, setCountryFilter] = useState('');

    useEffect(() => {
        fetch('https://studies.cs.helsinki.fi/restcountries/api/all')
            .then(response => response.json())
            .then(data => setCountries(data))
            .catch(error => console.error('Error fetching countries:', error));

    }
        , []);

    const handleFilterChange = (event) => {
        setCountryFilter(event.target.value);
    }


    return (
        <div>
            <input type="text" placeholder="Search for a country..."  
               onChange={handleFilterChange}  
            />  
            <CountryList countries={countryFilter.trim() === '' ? [] : countries.filter(country =>
                country.name.common.toLowerCase().includes(countryFilter.toLowerCase())
            )} setCountryFilter={setCountryFilter } />
        </div>
    );
}

export default App;