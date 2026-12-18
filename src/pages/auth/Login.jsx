
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="brand-icon"><Users size={25} /></div>
          <span>CircleUp</span>
        </div>

        <div className="login-content">
          <span className="eyebrow">YOUR PEOPLE. YOUR SPACE.</span>
          <h1>Life is better<br />when we're <span>together.</span></h1>
          <p>
            Bring your favourite people closer. Share moments,
            plan events, manage expenses and create memories together.
          </p>

          <div className="login-benefits">
            <div><span>✓</span> Stay connected with your groups</div>
            <div><span>✓</span> Share memories and experiences</div>
            <div><span>✓</span> Make every moment count</div>
          </div>
        </div>

        <div className="login-bottom">
          © 2026 CircleUp. Made for togetherness.
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon"><Users size={23} /></div>
            <span>CircleUp</span>
          </div>

          <div className="welcome-label">WELCOME BACK</div>
          <h2>Sign in to CircleUp</h2>
          <p className="login-subtitle">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email address</label>
            <div className="login-input">
              <Mail size={19} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>
            <div className="login-input">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <div className="forgot-row">
              <a href="#" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="login-button">
              Sign in <ArrowRight size={19} />
            </button>
          </form>

          <div className="secure-note">
            <ShieldCheck size={17} />
            Your space is private and secure.
          </div>

          <p className="signup-note">
            Don't have an account? <a href="#" onClick={(e) => e.preventDefault()}>Contact your group admin</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
