function Card({ title, subtitle, color }) {
  return (
    <div className="card" style={{ border: '1px solid', borderColor: color, padding: '8px', borderRadius: '8px' }}>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export default Card;