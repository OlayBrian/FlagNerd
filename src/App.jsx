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
    const random = data[Math.floor(Math.random() * data.length)];
    setCountry(random);
  };

  return (
    <>
      <h1 className="projTitle">FlagNerd</h1>
      <div className="countryCard">
        {country && <CountryCard country={country} />}
        <button onClick={getRandomCountry}>Discover a New Country!</button>
      </div>
      <div></div>
      <div></div>
    </>
  );
}

export default App;
