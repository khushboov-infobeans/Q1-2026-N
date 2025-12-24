'use client';
import axios from 'axios';

export default function Register() {
  const submit = async (e: any) => {
    e.preventDefault();
    const form = e.target;
    await axios.post('http://localhost:3001/auth/register', {
      name: form.name.value,
      email: form.email.value,
      password: form.password.value,
      phone: form.phone.value,
    });
    alert('Registered successfully');
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" />
      <input name="email" placeholder="Email" />
      <input name="phone" placeholder="Phone" />
      <input name="password" type="password" placeholder="Password" />
      <button>Register</button>
    </form>
  );
}
