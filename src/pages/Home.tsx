import logo from "../assets/images/logo.svg";
import Form from "../components/form";

const Home = () => {
  return (
    <div className="page">
      <div className="left">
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
          <span className="desktop-ready">0/5 READY</span>
        </div>
        <ul className="checklist">
          <li>
            <span>CALLSIGN</span>
            <span className="leader" />
            <span>PENDING</span>
          </li>
          <li>
            <span>EMAIL</span>
            <span className="leader" />
            <span>PENDING</span>
          </li>
          <li>
            <span>PASSWORD</span>
            <span className="leader" />
            <span>PENDING</span>
          </li>
          <li>
            <span>CONFIRM</span>
            <span className="leader" />
            <span>PENDING</span>
          </li>
          <li>
            <span>TERMS</span>
            <span className="leader" />
            <span>REQUIRED</span>
          </li>
        </ul>
      </div>

      <div className="right">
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
    </div>
  );
};

export default Home;
