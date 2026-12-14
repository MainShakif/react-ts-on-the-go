import type { CountryType } from "../../type";
import "./country.css";

export interface CountryProps {
  country: CountryType;
}

export default function Country({ country }: CountryProps) {
  return (
    <div className="country">
      <h2>{country.name.common}</h2>
    </div>
  );
}
