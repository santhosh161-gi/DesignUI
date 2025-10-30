
import PerformanceCard from './Components/PerformanceCard'
import StatsCard from './Components/StatsCard'
import Percentage from './Components/Percentage'
import UpcomingClassCard1 from './Components/UpcomingClassCard1'
import UpcomingClassCard2 from './Components/UpcomingClassCard2'
import Weekdays from './Components/Weekdays'
import AssignmentCard from './Components/Assignment'
import Courses from './Components/Courses'
import Pending from './Components/Pending'
import { Bell } from 'lucide-react'
import img from '../../project/src/assets/image.png'
import Header from './Common/Header'
import image from '../../project/src/assets/playicon.png'

const DashBoard =()=> {
  return (
    <div className='p-4 w-100' style={{marginLeft:"200px"}}>
      <Header/>
      <hr></hr>
      <div className="alert alert-success d-flex ">
        <div>
        <strong>Great effort so far Anika!</strong> Keep up the hard work..
        </div>
        <div style={{marginLeft:"75%"}}>
        <button type="button" class="btn-close" aria-label="Close"></button>
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <PerformanceCard percentage={80}/>
        </div>
        <div className='col'>
          <Percentage value1="5" value2="4" value3="11h"/>
        </div>
        <div className='col'>
          <StatsCard value1="5" value2="6" value3="11h"/>
        </div>
      </div>
      <br></br>
      
    <div className=" mt-2">
     <div className="row">
      <div className="col-8">
       <div className="mb-3">
        
      <div className='card p-2 m-0 'style={{borderRadius:"10px",justifyItems:"center"}}>
        <h5 className=" fw-bold p-2">Upcoming Classes</h5>
        <UpcomingClassCard1
          subject="Newtonian Mechanics"
          teacher="Rakesh Ahmed"
          date="15th Oct, 2025 | 12:00PM"
          time="2 min left"
          btnText="Join"   
          img={image} 
        /><hr></hr>
         <UpcomingClassCard2
          subject="Newtonian Mechanics"
          teacher="Rakesh Ahmed"
          date="15th Oct, 2025 | 12:00PM"
          time="2 min left"
          btnText="Join"
          img={image}    
        />
        </div>
        <Courses/>
      </div>
    </div>
    <div className="col-lg-4 col-md-12">
      <div className="mb-3">
        <Weekdays />
      </div>
      <div>
        <AssignmentCard/>
      </div>
      <div>
        <Pending/>
      </div>
    </div>
   </div>
   </div>

  
      </div>
   
  )
}

export default DashBoard
