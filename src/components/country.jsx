export default function Country({countryName}) {
    console.log(countryName)
    return(
        <>
            <h3>Name: {countryName.name.common}</h3>
        </>
    )
}