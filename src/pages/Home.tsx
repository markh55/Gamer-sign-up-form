import logo from "../assets/images/logo.svg";
import Form from "../components/form";

const Home = () => {
  return (
    <div className="page">
      <header className="header">
        <img className="logo" src={logo} alt="Neoncore" />
        <span className="ready-count">0/5 READY</span>
      </header>

      <main className="hero">
        <h1>
          <span className="slashes" aria-hidden="true">
            //
          </span>
          JOIN THE
          <br />
          NEXUS
        </h1>
        <p className="hero-subtext">INITIALIZE YOUR NEONCORE IDENTITY</p>
      </main>
      <div className="operator-row">
        <section className="operator">OPERATOR ID</section>
        <section className="unassigned">UNASSIGNED</section>
      </div>
      <section className="card">
        <div className="operator-row">
          <section className="operator">NEW OPERATOR</section>
          <section className="required">ALL REQUIRED</section>
        </div>
        <div>
          <Form />
        </div>
      </section>
    </div>
  );
};

export default Home;
