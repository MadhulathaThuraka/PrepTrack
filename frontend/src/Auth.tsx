
import { useState } from 'react';
import './Auth.css';

interface AuthProps {
  onLogin: (user: {
    id: number;
    name: string;
    email: string;
    token: string;
  }) => void;
}

function Auth({ onLogin }: AuthProps) {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    const endpoint = isSignup ? 'signup' : 'login';

    const body = isSignup
      ? { name, email, password }
      : { email, password };

    try {
      const response = await fetch(
        `http://localhost:8080/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

    if (!isSignup) {
  sessionStorage.setItem('token', data.token);

 onLogin({
  id: data.id,
  name: data.name,
  email: data.email,
  token: data.token
});

      } else {
        setMessage('Signup successful! Please login.');
        setIsSignup(false);
        setPassword('');
      }

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>PrepTrack</h1>
        <p>Your Placement Preparation Companion</p>

        <h2>{isSignup ? 'Create Account' : 'Welcome Back!'}</h2>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />

          <button type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isSignup
                ? 'Sign Up'
                : 'Login'}
          </button>

        </form>

        {message && <p className="auth-message">{message}</p>}

        <p>
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            className="auth-switch"
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage('');
            }}
          >
            {isSignup ? ' Login' : ' Sign Up'}
          </button>
        </p>

      </div>
    </div>
  );
}

export default Auth;
