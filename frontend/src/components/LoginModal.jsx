import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import InputField from './InputField';
import PasswordField from './PasswordField';
import Button from './Button';
import Card from './Card';
import Brand from './Brand';
import { API_URL } from '../config/api';
import { setAuth } from '../hooks/useAuth';

function LoginModal({ onSuccess, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  function validate() {
    const e = {};
    if (!email) e.email = 'Email is required';
    else if (!email.includes('@')) e.email = 'Enter a valid email';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'At least 6 characters';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/sign-in`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setErrors({ email: data.message }); return; }

      setAuth({ token: data.token, name: data.name, email: data.email });
      onSuccess();
    } catch {
      setErrors({ email: 'Something went wrong. Is the server running?' });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />

      <Card className="relative shadow-xl w-full max-w-sm p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex justify-center mb-6">
          <Brand iconClassName="w-4 h-4" />
        </div>

        <h2 className="text-xl font-bold text-slate-900 text-center mb-6">You need to log in first to continue</h2>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <InputField
            label="Email"
            id="modal-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: '' })); }}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
          />
          <PasswordField
            label="Password"
            id="modal-password"
            name="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, password: '' })); }}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
          />
          <Button
            type="submit"
            loading={isLoading}
            className="w-full py-3 rounded-xl mt-1"
          >
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-5">
          Don&apos;t have an account?{' '}
          <Link to="/sign-up" onClick={onClose} className="text-rose-500 font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default LoginModal;
