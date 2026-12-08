const STATUS_LABEL = {
  documented: 'Date in source',
  unspecified: 'Date not specified',
  proposed: 'Planned',
};

export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className={`timeline-item status-${item.status}`}>
          <div className="timeline-marker" aria-hidden="true" />
          <div className="timeline-body">
            <p className="timeline-date">{item.date}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="badge">{STATUS_LABEL[item.status]}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
