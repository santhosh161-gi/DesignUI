import React from 'react'
import { FaHome, FaBook, FaClock, FaVideo, FaFolder, FaCog, FaQuestion } from "react-icons/fa";
import DashBoard from './DashBoard';
import Design from './Design';
import { useNavigate } from 'react-router-dom';
import { FastForward } from 'lucide-react';

const Sidebar=()=> {

    const navigate=useNavigate();
  return (
   <>
    <div className="card d-flex flex-column bg-white p-3 shadow" style={{width: '220px', height: '100vh',position:"fixed"}}>
      <h3 className="fw-bold mb-4">Project!</h3>
      <ul className="nav flex-column gap-2"style={{cursor:"pointer"}}>
        <li className="nav-item" ><a className='nav-link' onClick={()=>{navigate('/')}}> <FastForward size={15}/> Demo 1</a></li>
        <li className="nav-item" onClick={()=>{navigate('/design')}}><a className="nav-link"> <FastForward size={15}/> Demo 2</a></li>
        <li className="nav-item"><a className="nav-link"> <FastForward size={15}/> Demo 3</a></li>
        <li className="nav-item"><a className="nav-link"> <FastForward size={15}/> Demo 4</a></li>
        <li className="nav-item"><a className="nav-link"> <FastForward size={15}/> Demo 5</a></li>
      </ul>
      <hr />
      <ul className="nav flex-column gap-3">
        <li><a className="nav-link"><FaCog /> Settings</a></li>
        <li><a className="nav-link"><FaQuestion /> Help</a></li>
      </ul>
    </div>
   </>
  )
}

export default Sidebar
