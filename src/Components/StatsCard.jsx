import { Crosshair, GraduationCap, Hourglass } from "lucide-react";
import CircleStat from "../Common/CircleStat";
import React from "react";

const StatsCard = () => {
  return (
 <div className="card p-3 mb-2" style={{height:"100%",borderRadius:"12px" , justifyContent:"space-around"}}>
  {/* Live class attended */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h6 className="mb-0 d-flex align-items-center gap-2">
      <GraduationCap strokeWidth={1} style={{backgroundColor:"lightcyan", color:"red", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/>
       <b>Total Enroll Course</b>
    </h6>
    <CircleStat value={75} color="red"/> 
  </div>

  {/* Quiz practised */}
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h6 className=" mb-0 d-flex align-items-center gap-2">
      <Crosshair strokeWidth={1}  style={{backgroundColor:"lightcyan", color:"$indigo-500", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/> <b>Course Completed</b>
    </h6>
    <CircleStat value={50} color="$indigo-500"/> 
  </div>

  {/* Assignment Done */}
  <div className="d-flex justify-content-between align-items-center">
    <h6 className=" mb-0 d-flex align-items-center gap-2">
      <Hourglass strokeWidth={1} style={{backgroundColor:"lightcyan", color:"navyBlue", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/> <b>Hour Spent</b>
    </h6>
    <CircleStat value={40}  color="navyBlue"/> 
  </div>
</div>
    
  );
};

export default StatsCard;