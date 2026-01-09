import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import api from '../api/axios';
import { useState } from 'react';
const About = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([])
  useEffect(()=>{
    fetchData();
  },[])

  const fetchData = async() =>{
    const res = await api.get('/users');
    console.log(res.data)
    setUsers(res.data);
    console.log("Users"+users)
  }

  const handleLogin = () => {
    navigate('/'); // Go back to login after logout
  };


  return (
    <div className="container-fluid mt-3">
        <div className=''>
          <h2>Users</h2>
          <hr />
          <table className="table table-striped m-2">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Phone Number</th>
                <th scope="col">OTP</th>
                <th scope="col">OTP Expiry</th>
                <th scope="col">_ID</th>
              </tr>
            </thead>
            <tbody>
            {
              users.map((user,index)=>
              <tr key={user._id}>
                <th>{index+1}</th>
                <td>{user.phone}</td>
                <td>{user.otp}</td>
                <td>{user.otpExpiration}</td>
                <td>{user._id}</td>
              </tr>
              )
            }
            </tbody>
          </table>
        </div>
      <div className=''>
        <button className='btn btn-success' onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default About;
