import { ChevronDown, ChevronRight } from "lucide-react"
import dot from '../../src/assets/dot.png'
import full from '../../src/assets/fullstar.png'
import half from '../../src/assets/halfstar.png'
import TwoColumnList from "../Components/TwoColumnList"
import Content from "../Components/Content"
const DesignDash=()=>{
    return (
        <div className="row">
        <div className="p-4 col-14">
         <div className=" d-flex flex-row">
            <h5 className="fw-bold text-muted">All Course <ChevronRight/></h5>
            <p className="fw-semibold">User experience design fundamentals</p>
         </div>
         <div>
            <h1 className="text-bold"><b>User experience design fundamentals</b></h1>
            <p className="text-muted ">Lorem ipsum dolor sit amet consectetur, adipisicing elit. A dolorem aut nostrum ad,<br></br> repudiandae ullam quasi. Excepturi possimus officia itaque.</p>
            <div className="d-flex flex-row gap-1 ">
                <b className="text-bold">Author :</b> 
                 <p style={{color:"blue"}}>Brendon Bolton-Korgins</p>
            </div>
         </div>
         <div className="d-flex flex-row justify-content-between align-items-start">
            <div className="d-flex flex-row">
            <p><img src={dot}></img>  30,5 total hours</p>
            <p><img src={dot}></img> 45 lectures</p>
            <p><img src={dot}></img>All levels</p>
            </div>
         <div  style={{marginTop:"-8px",marginRight:"30px", }} className="d-flex flex-row gap-2">
        
         <p style={{backgroundColor:"lightBlue", width:"50px",padding:"13px",borderRadius:"10px", height:"50px"}}>4,6</p>
           
         <div >
            <img src={full} style={{width:"20px", height:"20px"}}></img>
            <img src={full} style={{width:"20px", height:"20px"}}></img>
            <img src={full} style={{width:"20px", height:"20px"}}></img>
            <img src={full} style={{width:"20px", height:"20px"}}></img>
            <img src={half} style={{width:"20px", height:"20px"}}></img>
            <b className="small">(2036)</b>
            <p style={{color:"blue"}}>See reviews</p>
         </div>
            
         </div>
       
        </div>

        <div className="mt-2">
           <div>
               <h1 className="fw-bold">What will you learn ?</h1>
           </div>
          <TwoColumnList/>
        </div>

        <div className="p-2">
         <div className="fw-bold">
            <h1><b>Course content</b></h1>
         </div>
          <Content/>
        </div>

        </div>
        </div>
    )
}
export default DesignDash