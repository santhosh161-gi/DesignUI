import { Flame } from "lucide-react";
import fire1 from '../../src/assets/fire1.png'
import fire2 from '../../src/assets/fire2.png'

const Weekdays=()=>{
     return(
        <div className="card p-3 " style={{borderRadius:"12px"}}>
            <h5 className="fw-bold">5 Days without a break</h5>
            <p>The record is 16 days without break</p>
            <div className="d-flex justify-content-evenly gap-3">
            <div>
                <img src={fire1} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Sat</b>
            </div>
            <div>
                <img src={fire1}  style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Sun</b>
            </div>
            <div>
                <img src={fire1} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Mon</b>
            </div>
            <div>
                <img src={fire1} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Tue</b>
            </div>
            <div>
                <img src={fire1} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Wed</b>
            </div>
            <div>
                <img src={fire2} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Thu</b>
            </div>
            <div>
                <img src={fire2} style={{height:"30px" ,right:"10px"}}></img><br></br>
                <b>Fri</b>
            </div>
            </div>
            <br></br>
            <ul className="d-flex flex-row gap-5">
                <li><b>6</b> Class covered</li>
                <li><b>4</b> Assignment Comleted</li>
            </ul>

        </div>
     )
}
 export default Weekdays;