import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const CircleStat = ({ value = 0, color}) => {
  return (
    <div style={{ width: "50px", height: "50px" }}>
      <CircularProgressbar
        value={value}
        text={`${value}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: "black",
          trailColor: "#f0f0f0",
          textSize: "28px",
        })}
      />
    </div>
  );
};

export default CircleStat;