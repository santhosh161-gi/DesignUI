import { Check } from "lucide-react";
import React from "react";
import { Table, ProgressBar } from "react-bootstrap";

const Courses = () => {
  const courses = [
    { name: "Physics 1", color: "danger", chapters: 5, lectures: 30, progress: 30, score: 80, status: "In progress" },
    { name: "Physics 2", color: "danger", chapters: 5, lectures: 30, progress: 30, score: 80, status: "In progress" },
    { name: "Chemistry 1", color: "info", chapters: 5, lectures: 30, progress: 30, score: 70, status: "In progress" },
    { name: "Chemistry 2", color: "info", chapters: 5, lectures: 30, progress: 30, score: 80, status: "In progress" },
    { name: "Higher Math 1", color: "primary", chapters: 5, lectures: 30, progress: 100, score: 90, status: "Completed" },
  ];

  return (
    <div className="card p-3  mt-4 " style={{borderRadius:"12px"}}>
      <h5 className="fw-bold mb-3">Total Courses ({courses.length})</h5>

      <Table responsive hover borderless className="align-middle mb-0">
        <thead className="text-muted small text-center">
          <tr>
            <th>Course name</th>
            <th>Progress</th>
            <th>Overall score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course, index) => (
            <tr key={index}>
              {courses.name}
              <td>
                <div className="d-flex align-items-center">
                  <div
                    className={`rounded-circle bg-${course.color} d-flex align-items-center justify-content-center text-white me-2`}
                    style={{ width: "35px", height: "35px", fontWeight: "bold" }}
                  >
                    {course.name.charAt(0)}
                  </div>
                  <div>
                    <div className="fw-semibold">{course.name}</div>
                    <div className="text-muted small">
                      {course.chapters} chapters • {course.lectures} lectures
                    </div>
                  </div>
                </div>
              </td>

             
              <td style={{ width: "30%" }}>
                <ProgressBar
                  now={course.progress}
                  variant={course.color === "primary" ? "success" : "warning"}
                  className="rounded-pill"
                  style={{ height: "8px" }}
                />
                <span className="small text-muted ms-1">{course.progress}%</span>
              </td>

             
              <td className="fw-bold text-center">{course.score}%</td>

              
              <td className="text-center">
                {course.status === "Completed" ? (
                  <span className="badge bg-light text-success border rounded-pill  d-flex flex-row gap-2">
                    <h5>   <Check/> Completed</h5>
                  </span>
                ) : (
                  <span className="badge bg-light text-warning border rounded-pill d-flex flex-row gap-2 ">
                    <div class="spinner-border " role="status">
                    <span class="visually-hidden">Loading...</span>
                    </div>
                    <h5>Loading</h5>
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Courses;
