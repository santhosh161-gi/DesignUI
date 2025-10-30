import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import dot from '../../src/assets/dot.png'

const TwoColumnList = () => {
  const [expanded, setExpanded] = useState(false);

  const leftItems = [
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  ];

  const rightItems = [
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
  ];

  return (
    <div className="container mt-3">
  <div className="row">
    {/* LEFT COLUMN */}
    <div className="col-md-6">
      <ul className="list-unstyled m-0">
        {leftItems.map((item, i) => (
          <li
            key={i}
            className={`mb-3 d-flex align-items-center ${!expanded && i >= 3 ? 'text-muted opacity-50' : ''}`}
            style={{ transition: 'opacity 0.3s ease' }}
          >
            <img src={dot} alt="dot" className="me-2" style={{ width: '10px', height: '10px' }} />
            <h6 className="mb-0 text-muted">{item}</h6>
          </li>
        ))}
      </ul>
    </div>

    {/* RIGHT COLUMN */}
    <div className="col-md-6">
      <ul className="list-unstyled m-0">
        {rightItems.map((item, i) => (
          <li
            key={i}
            className={`mb-3 d-flex align-items-center ${!expanded && i >= 3 ? 'text-muted opacity-50' : ''}`}
            style={{ transition: 'opacity 0.3s ease' }}
          >
            <img src={dot} alt="dot" className="me-2" style={{ width: '10px', height: '10px' }} />
            <h6 className="mb-0 text-muted">{item}</h6>
          </li>
        ))}
      </ul>
    </div>
  </div>

  {/* BUTTON */}
  <button
    className="btn text-primary fw-semibold p-0 mt-2"
    onClick={() => setExpanded(!expanded)}
  >
    {expanded ? 'Show less ▲' : 'Show more ▼'}
  </button>
</div>

  );
};

export default TwoColumnList;
