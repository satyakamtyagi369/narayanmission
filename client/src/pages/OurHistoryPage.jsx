import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Timeline from '../components/Timeline.jsx';
import { TIMELINE } from '../data/content.js';

export default function OurHistoryPage() {
  return (
    <>
      <Seo
        path="/our-history"
        title="Our History"
        description="A timeline of Swami Narayan Mission Society, from the 1979 guru initiation and 1989 clinic to the 1991 Society and later expansion in Rishikesh."
      />
      <PageHero
        eyebrow="Our history"
        title="Our History"
        intro="Key milestones from the Society's historical record."
        crumbs={[{ label: 'Our History', to: '/our-history' }]}
      />

      <section className="section">
        <div className="container narrow">

          <Timeline items={TIMELINE} />

        </div>
      </section>
    </>
  );
}
