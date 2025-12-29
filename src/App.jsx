import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Profile from './pages/Profile';
import GiveReference from './pages/GiveReference';
import JobDetails from './pages/JobDetails';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Routes will go here */}
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="browse" element={<Browse />} />
          <Route path="profile" element={<Profile />} />
          <Route path="give-reference" element={<GiveReference />} />
          <Route path="jobs/:id" element={<JobDetails />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
