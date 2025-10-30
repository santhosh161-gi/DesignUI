import { CircleSlash, Dot } from "lucide-react"
import dotpic from '../../src/assets/dot.png'

const Pending=()=>{
    return(
       <div className="card p-3 mt-3" style={{ borderRadius: "12px" }}>
  {/* Header */}
  <div className="d-flex justify-content-between align-items-center">
    <h5 className="fw-bold mb-0">Pending Quizzes</h5>
    <button className="btn btn-outline-secondary">
      <b>See All</b>
    </button>
  </div>

  {/* Quiz Item 1 */}
  {[1, 2].map((_, index) => (
    <div key={index}>
      <div className="d-flex justify-content-between align-items-center mt-4">
        {/* Left Side: Icon + Details */}
        <div className="d-flex align-items-center gap-3">
          <CircleSlash
            style={{
              height: "50px",
              width: "50px",
              backgroundColor: "lightcyan",
              color: "blue",
              borderRadius: "10px",
              padding: "10px",
            }}
          />
          <div className="fw-semibold">
            <p className="mb-1">Vector Division</p>
            <div className="text-muted small">
              <div>
                <img src={dotpic} style={{ width: "10px" }} alt="dot" /> 10 Questions
              </div>
              <div>
                <img src={dotpic} style={{ width: "10px" }} alt="dot" /> 15 min
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Start Button */}
        <button
          className="btn btn-outline-secondary"
          style={{ height: "45px", width: "90px" }}
        >
          Start
        </button>
      </div>

      {/* Divider except after last item */}
      {index < 1 && <hr />}
    </div>
  ))}
</div>

    )
}
export default Pending