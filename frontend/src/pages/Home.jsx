import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <h1 className="hero__title">Campus Lost & Found</h1>
          <p className="hero__subtitle">Lost something? Found something? Help your fellow students find it.</p>

          <div className="hero__actions">
            <Link to="/post?type=lost" className="btn btn--lost hero__btn">
              I Lost Something
            </Link>
            <Link to="/post?type=found" className="btn btn--found hero__btn">
              I Found Something
            </Link>
          </div>
        </section>

        <section className="how-it-works">
          <div className="how-it-works__step">
            <span className="how-it-works__num">1</span>
            <h3>Post it</h3>
            <p>Add a photo, description, and where it was lost or found.</p>
          </div>
          <div className="how-it-works__step">
            <span className="how-it-works__num">2</span>
            <h3>Get noticed</h3>
            <p>Your post shows up for every student browsing lost & found items.</p>
          </div>
          <div className="how-it-works__step">
            <span className="how-it-works__num">3</span>
            <h3>Reconnect</h3>
            <p>Anyone who recognizes the item can contact you directly.</p>
          </div>
        </section>

        <section className="quick-links">
          <Link to="/lost" className="quick-links__card">
            <h3>Browse Lost Items</h3>
            <p>See what other students have lost on campus.</p>
          </Link>
          <Link to="/found" className="quick-links__card">
            <h3>Browse Found Items</h3>
            <p>See what other students have found on campus.</p>
          </Link>
        </section>
      </div>
    </div>
  );
}

export default Home;
