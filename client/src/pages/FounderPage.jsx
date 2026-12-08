import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';

export default function FounderPage() {
  return (
    <>
      <Seo
        path="/founder"
        title="Founder: Dr. Swami Narayan Das Ji Maharaj"
        description="Biography of Dr. Swami Narayan Das Ji Maharaj, founder of Swami Narayan Mission Society, drawn from the Society's historical record."
      />
      <PageHero
        eyebrow="Founder"
        title="Dr. Swami Narayan Das Ji Maharaj"
        intro="A physician and sadhu whose service to the sick became the foundation of the Society."
        crumbs={[{ label: 'Founder', to: '/founder' }]}
      />

      <section className="section">
        <div className="container founder-grid">
          <figure className="portrait">
            <img
              src="/assets/images/swamijiimage.JPG"
              alt="Dr. Swami Narayan Das Ji Maharaj"
              width="500"
              height="700"
            />
          </figure>

          <div className="prose">
            <p style={{ textAlign: "justify" }}>
              According to the Society's historical record, Dr. Swami Narayan Das completed his DHMS (Diploma in
              Homoeopathic Medicine and Surgery) from Sinha Medical College, Darbhanga. After finishing his studies he left
              home and went to Ayodhya.
            </p>
            <p style={{ textAlign: "justify" }}>
              In Ayodhya he met Shri Shri 108 Nritya Gopal Das Ji Maharaj and received Ramnaam mantra initiation from him
              in March 1979. He then remained at the ashram for about ten and a half years, studying the Ramayana of
              Tulsidas, the Bhaktamal of Nabhaji and other scriptures.
            </p>
            <p style={{ textAlign: "justify" }}>
              His guru then taught him to serve people as service to God. In response, he began medical care for elderly
              sadhus and saints at the Maniram Das Chhavni Seva Trust in Ayodhya. Later, on his guru's instruction, he
              went to Rishikesh.
            </p>
            <p style={{ textAlign: "justify" }}>
              The record links his later work to the guiding teaching that service is his dharma and his spiritual
              practice. In 1989 he began a charitable homoeopathic clinic at the ancient Shri Hanuman Temple in Muni Ki
              Reti. The Society was established in 1991.
            </p>
            <p style={{ textAlign: "justify" }}>
              Continuing our journey of selfless service and community care, we have successfully established our state-of-the-art N.G.D. Homoeopathic Pharmacy College and Hospital facility in 2025. Located at Nirmal Block-A, Aam Bag (Gali No. 02), Shivaji Nagar, Rishikesh, Uttarakhand, India, this new campus marks a major expansion in our healthcare mission.
            </p>

          </div>
        </div>
      </section>
    </>
  );
}
