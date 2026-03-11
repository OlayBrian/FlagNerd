function CountryCard({ country }) {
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
          <p className="countryCaptial">{country.capital[0]}</p>
          <p className="countryPopulation">{country.population}</p>
          <p className="countryRegion">{country.region}</p>
          <p className="countryLanguages">
            Languages: {Object.values(country.languages).join(", ")}
          </p>{" "}
        </div>
      </div>
    </>
  );
}

export default CountryCard;
