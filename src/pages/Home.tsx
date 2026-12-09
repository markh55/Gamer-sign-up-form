import logo from "../assets/images/logo.svg";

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

        <form className="form">
          <div className="input">
            <label htmlFor="game-tag">Callsign</label>
            <input id="game-tag" type="text" placeholder="e.g. Vortex_07" />
            <p className="hint">Helper text goes here</p>
          </div>

          <div className="input">
            <label htmlFor="email">Email</label>
            <input id="email" type="text" placeholder="e.g. you@example.com" />
          </div>

          <div className="input">
            <label htmlFor="password">Password</label>
            <input id="password" type="text" />
          </div>

          <div className="input">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input id="confirm-password" type="text" />
          </div>
        </form>
      </section>
    </div>
  );
};

export default Home;
