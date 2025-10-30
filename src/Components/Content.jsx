import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Badge ,Col,Row} from "react-bootstrap";
import arrow from '../../src/assets/arrow.png'
const lectures=[
    { id: 1, title: "Welcome to our exciting User experience journey!", tag: "Free", duration: "02:05" },
    { id: 2, title: "Getting started with Figma easy.", tag: "Preview", duration: "04:08" },
    { id: 3, title: "Essential tools", tag: null, duration: "02:18" },
    { id: 4, title: "What is the difference between UI and UX in Figma?", tag: null, duration: "04:11" },
]

function Content(){
    return (
        <div className="card " style={{borderRadius:"12px"}}>
           <Accordion>
              <AccordionItem>
                <AccordionHeader>
                    <div className="w-100 d-flex justify-content-between align-items-center">
                        <h5 className="fw-bold">1. Getting started</h5>
                        <h6 className="text-muted">12 lectures • 25 min</h6>
                    </div>
                </AccordionHeader>
                <AccordionBody>
                    {lectures.map((lec)=>(
              <Row 
                key={lec.id}
                className="d-flex flex-row border-bottom  px-3 py-2 card"
                style={{ fontSize: "1.05rem" }}
              >
                <Col md={6}>
                  <img src={arrow} width="30px" height="30px"></img>
                  {lec.title}
                </Col>

                <Col md={5} className="text-end" style={{}}>
                  {lec.tag && (
                    <Badge bg="light" text="primary" className="border px-2 py-1">
                      {lec.tag}
                    </Badge>
                  )}
                </Col>

                <Col md={1} className="text-end text-muted small px-1">
                  {lec.duration}
                </Col>
              </Row>
                    ))}
                </AccordionBody>
              </AccordionItem>
           </Accordion>
        </div>
    )
}

export default Content