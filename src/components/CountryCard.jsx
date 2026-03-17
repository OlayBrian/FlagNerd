function CountryCard({ country, addToBanList }) {

  const getPopulationRange = (population) => {
  if (population < 1000) return "Population: Small (< 1,000)"
  else if (population <= 1000000) return "Population: Medium (< 1,000,000)"
  else if (population <= 50000000) return "Population: Big (< 50,000,000)"
  else return "Big (<100,000,000)"
  };

  const getLanguages = (languages) => {
  const langs = Object.values(languages)
  if (langs.length > 2) return langs.slice(0, 2).join(", ") + "..."
  return langs.join(", ")
 };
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
          {country.capital[0] && (
          <button
            onClick={() => addToBanList(country.capital[0])}
            className="countryCapital"
          >
            {country.capital[0]}
            </button>
          )}
          <button
            onClick={() => addToBanList(getPopulationRange(country.population))}
            className="countryPopulation"
          >
            {getPopulationRange(country.population)}
          </button>
          <button
            onClick={() => addToBanList(country.region)}
            className="countryRegion"
          >
            {country.region}
          </button>
          <button
            onClick={() => addToBanList(getLanguages(country.languages))}
            className="countryLanguages"
          >
            Languages: {getLanguages(country.languages)}
          </button>{" "}
        </div>
      </div>
    </>
  );
}

export default CountryCard;
