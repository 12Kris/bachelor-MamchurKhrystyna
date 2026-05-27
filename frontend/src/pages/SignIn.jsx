import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';
import Card from '../components/Card';
import Brand from '../components/Brand';
import GradientPage from '../components/GradientPage';
import { API_URL } from '../config/api';
import { setAuth } from '../hooks/useAuth';

function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  function validate() {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!email.includes('@')) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    const hasErrors = Object.keys(newErrors).length > 0;

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/sign-in`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ email: data.message });
        setIsLoading(false);
        return;
      }

      setAuth({ token: data.token, name: data.name, email: data.email });

      navigate('/vacancies');
    } catch {
      setErrors({ email: 'Something went wrong. Is the server running?' });
    }

    setIsLoading(false);
  }

  return (
    <GradientPage className="flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-sm p-6 sm:p-8 md:p-10">

        <div className="flex justify-center mb-8">
          <Link to="/">
            <Brand className="text-lg" />
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 text-center mb-1">Welcome back</h1>
        <p className="text-slate-500 text-sm text-center mb-8">Sign in to your account to continue</p>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

          <InputField
            label="Email"
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: '' });
            }}
            placeholder="you@example.com"
            autoComplete="email"
            error={errors.email}
          />

          <PasswordField
            label="Password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: '' });
            }}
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

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{' '}
          <Link to="/sign-up" className="text-rose-500 font-semibold hover:underline">
            Sign up
          </Link>
        </p>

      </Card>
    </GradientPage>
  );
}

export default SignIn;
