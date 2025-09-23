import Country from "./country";
import { use } from "react"

export default function countries ({countries}) {
    const countriesName = use(countries);
    const countriesNameInd = countriesName.countries;
    console.log(countriesNameInd)
    return(
        <>
            <h1>Countries Name: {countriesNameInd.length}</h1>

            {
                countriesNameInd.map(country => <Country countryName = {country}></Country>)
            }
        </>
    )
}