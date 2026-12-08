import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

export default function NotFoundPage() {
  return (
    <>
      <Seo path="/404" title="Page not found" description="The page you were looking for could not be found." />
      <section className="section">
        <div className="container narrow empty-state">
          <h1>Page not found</h1>
          <p>The page you requested does not exist or has moved.</p>
          <p><Link className="btn btn-primary" to="/">Return to the home page</Link></p>
        </div>
      </section>
    </>
  );
}
