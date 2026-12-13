
import React from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import "./Profile.css"
import AllProduct from '../../Components/AllProduct/AllProduct';

function Profile() {

 const location = useLocation();
  const navigate = useNavigate();
  const { id: routeUserId } = useParams();
  let storedUser = null;

  try {
    storedUser = JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );
  } catch {
    storedUser = null;
  }

  const user = location.state
    ? { ...location.state, id: routeUserId || location.state.id }
    : storedUser
      ? { ...storedUser, id: storedUser.id || storedUser.userId || routeUserId }
      : null;

  if (!user) {
    navigate('/');
    return null;
  }
const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <>
    <div className="Viewuser">
      <div className="desc">
        <h1>{user.username}</h1>
        <h2>Email: {user.email}</h2>
        <h2><span>Phone : {user.phone}</span></h2>
        <h4>Address : {user.address}</h4>
        <h3><span>{user.city}, {user.postalCode}</span></h3>
              <div className="button" style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => navigate(`/${user.id}/addproduct`)}>Add Your Product</button>
                <button onClick={handleLogout}>Logout</button>
              </div>
              
      </div>
     
    </div>
     <AllProduct showActions={true} title='Your Added Products' userId={user.id} />
    </>
  )
}

export default Profile