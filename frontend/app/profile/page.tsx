'use client';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Profile() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    axios.get('http://localhost:3001/users/profile', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }).then(res => setUser(res.data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}
