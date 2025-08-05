import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './components/Home';
import Signup from './components/Signup';
import LogX from './components/LogX';
import { useAuth } from  './context/AuthProvider'; // ✅ Correct import



function App() {
  const [authUser]  =useAuth()
  console.log(authUser)
  return (
    <>
    <div>
      <Routes>
        <Route path="/" element={authUser?  <Home />: <Navigate to={"/login"}/>} />
        <Route path="/login" element={ authUser?<Navigate to={"/"}/>: <LogX />} />
        <Route path="/signup" element={authUser?<Navigate to={"/"}/>:<Signup />} />
      </Routes>
    </div>
    </>
  );
}

export default App;
