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
          <p
            onClick={() => addToBanList(country.capital[0])}
            className="countryCaptial"
          >
            {country.capital[0]}
          </p>
          <p
            onClick={() => addToBanList(country.population)}
            className="countryPopulation"
          >
            {country.population}
          </p>
          <p
            onClick={() => addToBanList(country.region)}
            className="countryRegion"
          >
            {country.region}
          </p>
          <p
            onClick={() => addToBanList(country.languages)}
            className="countryLanguages"
          >
            Languages: {Object.values(country.languages).join(", ")}
          </p>{" "}
        </div>
      </div>
    </>
  );
}

export default CountryCard;
