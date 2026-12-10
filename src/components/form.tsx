const Form = () => {
  return (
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

      <div className="terms">
        <input id="terms" type="checkbox" />
        <label htmlFor="terms">
          I accept the <a href="/terms">Terms</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </label>
      </div>

      <div className="account-btn">
        <button type="submit">INITIALIZE ACCOUNT</button>
      </div>

      <div className="got-account">
        <p>
          Already an operator? <a href="/login">Log in</a>
        </p>
      </div>
    </form>
  );
};

export default Form;
