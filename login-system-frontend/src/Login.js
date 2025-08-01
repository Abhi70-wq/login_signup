import React, { useState } from 'react';
import axios from 'axios';
import './App.css'

function Login() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:8081/login', values);
      alert("Login Success!");
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" onChange={handleChange} value={values.email} placeholder="Email"/>
      <input name="password" onChange={handleChange} value={values.password} placeholder="Password" type="password"/>
      {error && <p>{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
