import { Dock } from "lucide-react";
import { Dot } from "recharts";
import dotpic from '../../src/assets/dot.png'

const AssignmentCard = () => {
  return (
    <div className="card p-3 " style={{borderRadius:"12px"}}>
      <h5 className="fw-bold mb-2">Assignment</h5>
      <div className="d-flex flex-row gap-2">
        <div style={{marginTop:"18px"}}>
      <Dock style={{backgroundColor:"lightcyan", color:"blue", width:"50px" ,height:"50px" ,borderRadius:"10px",padding:"10px",marginTop:"10px"}}/>
      </div>
      <div style={{paddingBottom:"10px" ,marginLeft:"10px"}}>
      <p className="fw-bold mb-1 mt-4">Advanced problem solving math</p>
      <div className="d-flex flex-row gap-2">
      <span className="badge bg-secondary text-white mb-3 " style={{width:"80px",marginTop:"5px"}}>H. Math 1</span>
      <div className=" small mb-1" style={{marginLeft:"10px"}}><b><img src={dotpic} style={{width:"30px"}}/>Assignment 5</b></div>
      </div>
       <p className="text-danger mb-0"><img src={dotpic} style={{width:"30px"}}/>Submit before: 15th Oct, 2025 | 12:00PM</p>
      </div>
      </div>
     <hr></hr>
     
      
      <div class="dropdown mt-3 d-flex flex-row ">
        <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            View
        </button>
         <ul class="dropdown-menu">
          <li><a class="dropdown-item" href="#">Action 1</a></li>
          <li><a class="dropdown-item" href="#">Action 2</a></li>
          <li><a class="dropdown-item" href="#">Action 3</a></li>
        </ul>
    
      <button type="button" className="btn btn-secondary" style={{marginLeft:"220px"}}>upload</button>
      
      </div>
      
    </div>
  );
};
export default AssignmentCard