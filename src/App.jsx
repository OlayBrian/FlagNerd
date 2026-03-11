import "./App.css";
import CountryCard from "./components/CountryCard.jsx";
import BanList from "./components/BanList.jsx";
import CardsSeen from "./components/CardsSeen.jsx";

import { useState } from "react";

function App() {
  const [country, setCountry] = useState(null);
  const [banList, setBanList] = useState([]);
  const [seenList, setSeenList] = useState([]);

  const getRandomCountry = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags,languages",
    );
    const data = await response.json();
    console.log(data);
    const filtered = data
      .filter((c) => !banList.includes(c.region))
      .filter((c) => !banList.includes(c.capital[0]))
      .filter(
        (c) =>
          !Object.values(c.languages).some((lang) => banList.includes(lang)),
      );

    const random = filtered[Math.floor(Math.random() * filtered.length)];
    setCountry(random);
  };

  const addToBanList = (value) => {
    setBanList([...banList, value]);
    console.log(banList);
  };

  return (
    <>
      <h1 className="projTitle">FlagNerd</h1>
      <div className="countryCard">
        {country && (
          <CountryCard country={country} addToBanList={addToBanList} />
        )}
        <button onClick={getRandomCountry}>Discover a New Country!</button>
      </div>
      <div></div>
      <div></div>
    </>
  );
}

export default App;
