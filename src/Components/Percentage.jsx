import { Crosshair, GraduationCap, Hourglass, Radio, School, Shapes } from "lucide-react";
import React from "react";
import StatsCard from "./StatsCard";
import CircleStat from "../Common/CircleStat";

const Percentage = () => {
  return (
  <div className="card p-4 mb-0" style={{height:"100%", borderRadius:"12px",justifyContent:"space-around"}}>

  <div className="d-flex justify-content-between align-items-center mb-3">
    <h6 className=" mb-0 d-flex align-items-center gap-2">
        <Radio strokeWidth={1}  style={{backgroundColor:"lightcyan", color:"gray", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/> <b>Live class attended</b>
    </h6>
    <CircleStat value={75}  color="gray"/> 
  </div>

 
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h6 className=" mb-0 d-flex align-items-center gap-2">
       <Shapes strokeWidth={1} style={{backgroundColor:"lightcyan", color:"purple", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/> <b>Quiz practised</b>
    </h6>
    <CircleStat value={50} color="purple" /> 
  </div>

  
  <div className="d-flex justify-content-between align-items-center">
    <h6 className=" mb-0 d-flex align-items-center gap-2">
       <School strokeWidth={1}  style={{backgroundColor:"lightcyan", color:"orange", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/> <b>Assignment Done</b>
    </h6>
    <CircleStat value={40} color="orange"/>
  </div>
</div>
  );
};

export default Percentage;