import { useState } from "react";
import type { CountryType } from "../../type";
import "./country.css";

export interface CountryProps {
  country: CountryType;
  handleVisitedCountry : (country:CountryType)=>void
}

export default function Country({ country,handleVisitedCountry }: CountryProps) {
  const [visited,setVisited] = useState<boolean>(false);

  const handleVisited = () =>{
    // setVisited(true);
   // **toogle
    // if(visited===true){
    //   setVisited(false);
    // }
    // else{
      
    //   setVisited(true)
    // }

    setVisited(!visited);
    handleVisitedCountry(country);
} 

  
  return (
    <div className={`country  ${visited ? "country-visited" : ''}`}>
      <h2>{country.name.common}</h2>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <p>Population: {country.population.population}</p>
      <p>Capital: {country.capital.capital}</p>

      <button onClick={handleVisited} >{visited ? "Visited": "Mark as visited"}</button>
    </div>
  );
}
