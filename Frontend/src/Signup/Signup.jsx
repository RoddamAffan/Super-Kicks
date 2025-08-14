import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Signup.css'; // Import the external CSS file

function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', image: null });
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImage = e => {
    setForm(prev => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', form.name);
    data.append('email', form.email);
    data.append('password', form.password);
    data.append('image', form.image);

    try {
      await axios.post('http://localhost:5000/api/users/signup', data);
      alert('Signup successful!');
      navigate('/login');
    } catch (err) {
      alert('Signup failed! Maybe email is already used.');
    }
  };

  return (
    <div className='signup-container-main'>
    <form onSubmit={handleSubmit} className="signup-form">
      <h2 className="signup-title">User Signup</h2>
      <input 
        name="name" 
        placeholder="Name" 
        onChange={handleChange} 
        required 
        className="signup-input"
      /><br />
      <input 
        name="email" 
        type="email" 
        placeholder="Email" 
        onChange={handleChange} 
        required 
        className="signup-input"
      /><br />
      <input 
        name="password" 
        type="password" 
        placeholder="Password" 
        onChange={handleChange} 
        required 
        className="signup-input"
      /><br />
      <input 
        type="file" 
        onChange={handleImage} 
        required 
        className="signup-file"
      /><br />
      <button type="submit" className="signup-button">Sign Up</button>
    </form>
    </div>
  );
}

export default Signup;
