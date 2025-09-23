import Country from "./country";
import { use } from "react"
import './Components-styles/Country-style.css'

export default function countries ({countries}) {
    const countriesName = use(countries);
    const countriesNameInd = countriesName.countries;
    return(
        <>
            <h1>Countries Name: {countriesNameInd.length}</h1>
            <div className="cards-styles">    
                {
                    countriesNameInd.map(country => <Country key={country.cca3.cca3} countryName = {country}></Country>)
                }
            </div>
        </>
    )
}