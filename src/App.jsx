import "./App.css";
import CountryCard from "./components/CountryCard.jsx";
import BanList from "./components/BanList.jsx";
import CardsSeen from "./components/CardsSeen.jsx";

import { useState, useEffect } from "react";

function App() {

  useEffect(() => {
  getRandomCountry();
    }, []);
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
      .filter(c => c.languages && !Object.values(c.languages).some(lang => banList.includes(lang))
      );

    const random = filtered[Math.floor(Math.random() * filtered.length)];
    if (country) {
      setSeenList([...seenList, country])
}
    setCountry(random);
  };

  const addToBanList = (value) => {
    if (banList.includes(value)) return;
    setBanList([...banList, value]);
    console.log(banList);
  };

  const removeFromBanList = (value) => {
  setBanList(banList.filter(item => item !== value))
  }; 


  return (
    <>
      <h1 className="projTitle">FlagNerd</h1>
      <div className = "allCards">
        <div className="cardsSeen">
          <CardsSeen seenList = {seenList}/>
        </div>
        <div className="countryCard">
          {country && (
            <CountryCard country={country} addToBanList={addToBanList} />
          )}
          <button className ="discoverButton" onClick={getRandomCountry}>Discover a New Flag!</button>
        </div>
        <div className = 'banListCard'>
          <BanList banList = {banList} removeFromBanList={removeFromBanList} />
        </div>
        
      </div>
    </>
  );
}

export default App;
