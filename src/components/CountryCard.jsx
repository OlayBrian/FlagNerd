function CountryCard({ country, addToBanList }) {
  return (
    <>
      <div>
        <h2>{country.name.common}</h2>

        <img
          className="countryImage"
          src={country.flags.png}
          alt={country.name.common}
        />
        <div>
          <button
            onClick={() => addToBanList(country.capital[0])}
            className="countryCaptial"
          >
            {country.capital[0]}
          </button>
          <button
            onClick={() => addToBanList(country.population)}
            className="countryPopulation"
          >
            {country.population}
          </button>
          <button
            onClick={() => addToBanList(country.region)}
            className="countryRegion"
          >
            {country.region}
          </button>
          <button
            onClick={() => addToBanList(Object.values(country.languages).join(", "))}
            className="countryLanguages"
          >
            Languages: {Object.values(country.languages).join(", ")}
          </button>{" "}
        </div>
      </div>
    </>
  );
}

export default CountryCard;
