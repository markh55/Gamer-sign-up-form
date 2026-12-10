import { useState } from "react";
import "../styles/form.css";
import eyeIcon from "../assets/images/icon-eye.svg";
import eyeOffIcon from "../assets/images/icon-eye-off.svg";

const getStrength = (value: string) => {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score;
};

const Form = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const strength = getStrength(password);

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
        <div className="password-field">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="eye-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            <img
              src={showPassword ? eyeOffIcon : eyeIcon}
              alt={showPassword ? "Hide password" : "Show password"}
            />
          </button>
        </div>
        <div className="strength-bars">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={i < strength ? "strength-bar active" : "strength-bar"}
            />
          ))}
        </div>
        <p className="hint">
          At least 8 characters. Containing letters, numbers and special
          characters
        </p>
      </div>

      <div className="input">
        <label htmlFor="confirm-password">Confirm Password</label>
        <div className="password-field">
          <input
            id="confirm-password"
            type={showConfirm ? "text" : "password"}
          />
          <button
            type="button"
            className="eye-btn"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            <img
              src={showConfirm ? eyeOffIcon : eyeIcon}
              alt={showConfirm ? "Hide password" : "Show password"}
            />
          </button>
        </div>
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
