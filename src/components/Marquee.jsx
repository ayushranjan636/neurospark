function Marquee({ items, className = '', reverse = false }) {
  const loop = [...items, ...items];

  return (
    <div className={`marquee ${className} ${reverse ? 'reverse' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            {item}
            <span className="marquee-star">*</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
