import React, { useState } from 'react';
import axios from 'axios';
import Validation from './Validation';
import './App.css'

function Register() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({...values, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = Validation(values);
    setErrors(err);
    if (err.name === "" && err.email === "" && err.password === "") {
      axios.post('http://localhost:8081/register', values)
        .then(res => {
          alert("User registered!");
          setValues({name:'', email:'', password:''});
        })
        .catch(err => alert("Registration failed"));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={handleChange} value={values.name} placeholder="Name"/>
      {errors.name && <p>{errors.name}</p>}
      <input name="email" onChange={handleChange} value={values.email} placeholder="Email"/>
      {errors.email && <p>{errors.email}</p>}
      <input name="password" onChange={handleChange} value={values.password} placeholder="Password" type="password"/>
      {errors.password && <p>{errors.password}</p>}
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
