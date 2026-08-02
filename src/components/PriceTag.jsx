function PriceTag({ original, offer, lifetime, compact = false }) {
  return (
    <div className={`price-tag ${compact ? 'compact' : ''}`}>
      {original ? <span className="price-old">{original}</span> : null}
      <span className="price-new">{offer}</span>
      {lifetime ? (
        <span className="price-life">
          + Lifetime <strong>{lifetime}</strong>
        </span>
      ) : null}
    </div>
  );
}

export default PriceTag;
