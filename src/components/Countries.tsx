import { use } from "react";
import type { CountryType } from "../type";

export interface CountriesProp {
  countriesPromise: Promise<CountryType[]>;
}

const Countries = ({ countriesPromise }: CountriesProp) => {
  const countries = use(countriesPromise);

  console.log(countries);
  return (
    <div>
      <h2>Countries:</h2>
    
    </div>
  );
};

export default Countries;
