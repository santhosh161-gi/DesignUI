import React from "react";
import { PieChart, Pie, Cell, Legend } from "recharts";

const data = [
  { name: "Completed", value: 80 },
  { name: "Remaining", value: 20 },
];

const COLORS = ["#22c55e", "#E5E7EB"];
const PerformanceChart = () => {
  return (
    <>
  <div className="card p-4" style={{ width: "100%", borderRadius: "12px",height:"250px" }}>
  
  <h5 className="m-0"><b>Overall performance</b></h5>
  <p className="text-muted" style={{ fontSize: "12px", marginTop: "-2px" }}>
    Course completion rate
  </p>

  
  <div className="position-relative d-flex justify-content-center align-items-start" 
  style={{ bottom: "100px"}}>
    <PieChart width={400} height={250}> 
      <Pie
        data={data}
        cx="50%"
        cy="100%"
        startAngle={180}
        endAngle={0}
        innerRadius={100}   
        outerRadius={130}   
        stroke="none"
        dataKey="value"
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index]} />
        ))}
      </Pie>
    </PieChart>

    <div
      className="position-absolute text-center -mt-5"
      style={{ top: "80%", left: "50%", transform: "translate(-50%, -50%)" }}
    >
      <h2 className="fw-bold m-0" style={{ fontSize: "36px" }}>80%</h2>
      <p className="text-muted m-0" style={{ fontSize: "14px" }}>PRO LEARNER</p>
    </div>
  </div>
</div>

    </>
  );
};

export default PerformanceChart;
