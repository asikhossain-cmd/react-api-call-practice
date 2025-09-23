import './Components-styles/Country-style.css'

export default function Country({countryName}) {
    const flagImgStyle = {
        width: "200px",
        heigth: "200px",
    }
    return(
        <div className='country '>
            <img style={flagImgStyle} src={countryName.flags.flags.png} alt={countryName.flags.flags.alt} />
            <p>Name: {countryName.name.common}</p>
            <p>Capital: {countryName.capital.capital}</p>
            <p>Area: {countryName.area.area} {countryName.area.area > 300000 ? 'Big Country' : 'Small Country'}</p>
        </div>
    )
}