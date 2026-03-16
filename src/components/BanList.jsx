function BanList({ banList }) {
  

  return (
    <div>
      <h2>Ban List</h2>
      {banList.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  )
}

export default BanList;
