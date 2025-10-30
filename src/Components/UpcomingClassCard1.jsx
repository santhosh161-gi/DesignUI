import React from "react";
import img1 from '../../src/assets/image.png'
import { ArrowBigRight } from "lucide-react";



const UpcomingClassCard1 = ({ subject, teacher, date, time ,btnText ,img}) => {
  return (
     <div className=" p-3 d-flex flex-row align-items-center justify-content-between ">
      <div>
      <img src={img1} style={{width:"70px"}} ></img>
      </div>
      <div >
        <h6 className="fw-bold mb-1">{subject}</h6>
        <p className="text-muted small mb-1">by {teacher}</p>

      </div>
        <div className="d-flex flex-row gap-5">
        <p className="medium mb-0 " style={{backgroundColor:"lightgoldenrodyellow" , color:"black", borderRadius:"5px" ,padding:"5px"}}>{date}</p>
        <h6 className="mb-1 mt-2 fw-bold ">{time}</h6>
        </div>

      <div className="text-end">
        
        <button className="btn btn-secondary " style={{width:"100px"}}><img src={img} style={{width:"20px",marginRight:"10px"}}></img>{btnText}</button>
      </div>
    </div>
  );
};

export default UpcomingClassCard1;
