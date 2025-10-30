import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import DashBoard from './DashBoard';
import Design from './Design';


const App = () => {
  return (
    <Router>
      <div className='d-flex'>
        <Sidebar />
        <Routes>
          <Route path='/' element={<DashBoard />} />
          <Route path='/design' element={<Design />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

