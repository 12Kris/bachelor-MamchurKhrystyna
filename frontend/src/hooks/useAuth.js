import { useState, useEffect } from 'react';

const AUTH_EVENT = 'auth-change';

function readAuth() {
  return {
    token: localStorage.getItem('token'),
    name: localStorage.getItem('name'),
    email: localStorage.getItem('email'),
    isLoggedIn: !!localStorage.getItem('token'),
  };
}

export function setAuth({ token, name, email }) {
  localStorage.setItem('token', token);
  localStorage.setItem('name', name);
  localStorage.setItem('email', email);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function updateAuth(patch) {
  if (patch?.name != null) localStorage.setItem('name', patch.name);
  if (patch?.email != null) localStorage.setItem('email', patch.email);
  if (patch?.token != null) localStorage.setItem('token', patch.token);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('name');
  localStorage.removeItem('email');
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function useAuth() {
  const [auth, setAuthState] = useState(readAuth);

  useEffect(() => {
    function sync() { setAuthState(readAuth()); }
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return auth;
}
