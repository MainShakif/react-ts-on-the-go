import { Suspense } from "react";
import type { CountryType } from "./type";
import Countries from "./components/Countries";

const App = () => {
  // step-1: Create a promise to load data
  const countriesPromise = async (): Promise<CountryType[]> => {
    const res = await fetch("https://openapi.programming-hero.com/api/all");
    const data = await res.json();
    return data;
  };

  return (
    <div>
      <h2>World on the go</h2>
      <Suspense fallback={<div>Nadir loading......</div>}>
        <Countries countriesPromise={countriesPromise()} />
      </Suspense>
    </div>
  );
};

export default App;
