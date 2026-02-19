import Header from "./Components/Header";
import Footer from "./Components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>
              Transforming India into the
              <br />
              Global Development Hub
            </h1>

            <p>
              Empowering aspirants with world-class certifications,
              cutting-edge training, and global opportunities.
            </p>

            <button className="explore">
              Explore Programs
            </button>

            <small>
              We provide college & corporate training,
              faculty development programs and product
              engineering services.
            </small>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;



