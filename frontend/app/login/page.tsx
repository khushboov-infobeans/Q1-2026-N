'use client';
import axios from 'axios';

export default function Login() {
  const submit = async (e: any) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:3001/auth/login', {
      email: e.target.email.value,
      password: e.target.password.value,
    });
    localStorage.setItem('token', res.data.token);
    window.location.href = '/profile';
  };

  return (
    <form onSubmit={submit}>
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />
      <button>Login</button>
    </form>
  );
}
