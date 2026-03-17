function BanList({ banList, removeFromBanList }) {
  return (
    <div>
      <h2>Ban List</h2>
      {banList.map((item, index) => (
        <button key={index} onClick={() => removeFromBanList(item)}>{item}</button>
      ))}
    </div>
  )
}

export default BanList;
