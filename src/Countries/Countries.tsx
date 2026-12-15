import { use, useState } from "react";
import type { CountryType } from "../type";
import Country from "../components/Country/Country";
import "./countries.css";

export interface CountriesProps {
  countriesPromise: Promise<CountryType[]>;
}

export default function Countries({ countriesPromise }: CountriesProps) {
  
  const countries = use(countriesPromise);

  const [visitedCountriesList,setVisitedCountriesList]= useState<CountryType[]>([]);
  
  // function to count visited country number......
    const handleVisitedCountry = (country: CountryType):void =>{

      const newVisitedCountry = [...visitedCountriesList, country];
  
      setVisitedCountriesList(newVisitedCountry);
}

  // console.log(countries);
  return (
    <div>
      <h2>Countries:{countries.length} </h2>
      <h4>Visited Countries: {visitedCountriesList.length}</h4>
      <div className="countries">
        {countries.map((country) => (
          <Country 
          key={country.ccn3.ccn3} 
          country={country} 
          handleVisitedCountry= {handleVisitedCountry}/>
        ))}
      </div>
    </div>
  );
}
