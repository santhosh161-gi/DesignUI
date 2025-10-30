import React from "react";
import { Card, Button } from "react-bootstrap";
import { CloudUpload, File, Globe, PlayCircle } from "react-bootstrap-icons";
import img from '../../src/assets/bgimage.jpeg'
import { ALargeSmall, DollarSign, Ellipsis, Monitor, NotebookPen, SquarePlay ,Infinity} from "lucide-react";
 function CourseCard() {
  return (
    <Card className="border-0 rounded-4 overflow-hidden " style={{ width: "25rem", top:"150px" ,right:"20px"}}>
   
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={img}
          
        />
        <div className="position-absolute top-50 start-50 translate-middle">
          <PlayCircle size={48} color="white" />
        </div>
      </div>

      
      <Card.Body className="border-top">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold mb-0">$29.99</h2>
           <Ellipsis style={{color:"black"}}/>
        </div>

        <div className="d-flex gap-3 mb-3">
          <Button variant="dark" className="rounded-pill px-3">
            Buy this course
          </Button>
          <Button variant="link" className="text-decoration-none text-primary p-0">
            Add to the cart
          </Button>
        </div>

        
            
    <div className="container px-1" style={{ width: "22rem" }}>
     
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <Globe size={20} className="text-dark" />
        </div>
        <div className="col  fw-bold">English</div>
      </div>

    
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <ALargeSmall size={20} className="text-dark" />
        </div>
        <div className="col  fw-bold">Spanish and English subtitles</div>
      </div>

      
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <SquarePlay size={20} className="text-muted" />
        </div>
        <div className="col fw-bold">30.5 total video lectures</div>
      </div>

      
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <File size={20} className="text-muted" />
        </div>
        <div className="col  fw-bold">Certificate after completion</div>
      </div>

    
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <Monitor size={20} className="text-muted" />
        </div>
        <div className="col fw-bold">Access on TV and mobile</div>
      </div>

      
      <div className="row align-items-center mb-2">
        <div className="col-1 ">
          <Infinity size={20} className="text-muted" />
        </div>
        <div className="col  fw-bold">Full lifetime access</div>
      </div>

     
      <div className="row align-items-center mb-2">
        <div className="col-1 ">
          <NotebookPen size={20} className="text-muted" />
        </div>
        <div className="col  fw-bold">Homework check</div>
      </div>

     
      <div className="row align-items-center mb-2">
        <div className="col-1 ">
          <CloudUpload size={20} className="text-muted" />
        </div>
        <div className="col  fw-bold">Offline access</div>
      </div>

      
      <div className="row align-items-center mb-2">
        <div className="col-1">
          <DollarSign size={20} className="text-muted" />
        </div>
        <div className="col  fw-bold">30-day money-back guarantee</div>
      </div>
           </div>
       
      </Card.Body>
    </Card>
  );
}
export default CourseCard