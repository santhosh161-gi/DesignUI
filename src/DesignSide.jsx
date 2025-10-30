import { Award, ChartNoAxesCombined, ClipboardList, ClipboardMinus, Heart, Info, Mail, Shapes, SwatchBook, Volleyball, Waypoints } from "lucide-react"


const DesignSide=()=>{
    return (
        <>
        <div className=" card d-flex flex-column bg-white p-4" style={{width: '300px', height:"auto"}}>
            <div className="rounded-circle" style={{width:"100px",height:"100px",backgroundColor:"black",color:"white",marginLeft:"40px"}}>
                <h1 className="mt-4  text-center">Di</h1>
            </div>
            <div style={{marginLeft:"20px"}}>
            <h5 className="mt-3 ">Design Academy</h5>
            <p>Learning with practice</p>
            <div className="d-flex flex-row gap-3">
                  <Info style={{backgroundColor:"lightcyan", color:"gray", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/>
                  <Mail style={{backgroundColor:"lightcyan", color:"gray", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/>
                   <Volleyball style={{backgroundColor:"lightcyan", color:"gray", width:"50px" ,height:"50px" ,borderRadius:"50%",padding:"10px"}}/>
            </div>
            </div>
            <hr></hr>
        <div className="d-flex flex-column">
        <h3 className="fw-bold">Overview</h3>
        <ul
            className="nav flex-column gap-3 mt-3"
            style={{ marginLeft: "40px", listStyle: "none", padding: 0 }}
        >
            <li
            className="nav-item d-flex align-items-center gap-3 p-2"
            
            >
            <ClipboardList /> <b className="text-muted">All Courses</b>
            </li>

            <li className="nav-item d-flex align-items-center gap-3 p-2">
            <ClipboardMinus /> <b className="text-muted">My Courses</b>
            </li>

            <li className="nav-item d-flex align-items-center gap-3 p-2">
            <ChartNoAxesCombined /> <b className="text-muted">Most Popular</b>
            </li>

            <li className="nav-item d-flex align-items-center gap-3 p-2">
            <ChartNoAxesCombined /> <b className="text-muted">Trending</b>
            </li>

            <li className="nav-item d-flex align-items-center gap-3 p-2">
            <Heart /> <b className="text-muted">Favourites</b>
            </li>

            <li className="nav-item d-flex align-items-center gap-3 p-2">
            <Award /> <b className="text-muted">Completed</b>
            </li>
        </ul>
        </div>
        <hr></hr>
        <div className="d-flex flex-column">
            <h3 className="fw-bold">Reminders</h3>
            <div className="d-flex flex-column p-2 mt-2" style={{cursor:"pointer"}}>
                <div className="d-flex flex-row gap-2">
                      <SwatchBook style={{backgroundColor:"lightBlue", color:"black", width:"50px" ,height:"50px" ,borderRadius:"20%",padding:"10px"}}/>
                      <div>
                        <h5 className="fw-bold">Homework</h5>
                        <p className="small">A/B Testing, New way</p>
                      </div>
                </div>
                <div className="d-flex flex-row gap-2">
                     <Waypoints style={{backgroundColor:"yellow", color:"black", width:"50px" ,height:"50px" ,borderRadius:"20%",padding:"10px"}}/>
                    <div>
                        <h5 className="fw-bold">Homework</h5>
                        <p className="small">User Experience Design <br></br>fundamentals</p>
                    </div>
                </div>
                <div className="d-flex flex-row gap-2">
                    <Shapes style={{backgroundColor:"pink", color:"black", width:"50px" ,height:"50px" ,borderRadius:"20%",padding:"10px"}}/>

                    <div>
                        <h5 className="fw-bold">Live session</h5>
                        <p className="small">Implement design thinking into <br></br>life with Jack Gardwell</p>
                    </div>
                </div>
            </div>
        </div>

            
        </div>
        </>
        
    )
}
export default DesignSide