import Breadcrumb from './Breadcrumb.jsx';

export default function PageHero({ eyebrow, title, intro, crumbs }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumb items={crumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </section>
  );
}
