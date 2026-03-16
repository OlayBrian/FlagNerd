function CardsSeen({ seenList}) {
  return (
    <>
      <div>
        <h2>Flags Seen</h2>
        {seenList.map((item, index) => (
          <div key={index}>
          <img src={item.flags.png} alt={item.name.common} width="100" />
        <p>{item.name.common}</p>
        </div>
      ))}
      </div>
    </>
  );
}

export default CardsSeen;
