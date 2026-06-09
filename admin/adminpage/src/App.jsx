import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardPage from './pages/DashboardPage';
import ProductionsPage from './pages/ProductionsPage';
import TeamPage from './pages/TeamPage';
import PlaceholderPage from './pages/PlaceholderPage';
import './App.css';

import { recentMovies } from './data/mockData';

// Initial team mock data
const initialTeam = [
  { id: 1, name: 'Alice Smith', role: 'Director', avatar: 'https://i.pravatar.cc/150?u=10' },
  { id: 2, name: 'Bob Jones', role: 'Cinematographer', avatar: 'https://i.pravatar.cc/150?u=11' }
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [movies, setMovies] = useState(recentMovies);
  const [team, setTeam] = useState(initialTeam);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        <div className="main-content-wrapper">
          <Header setSidebarOpen={setSidebarOpen} />
          
          <Routes>
            <Route path="/" element={<DashboardPage movies={movies} team={team} />} />
            <Route path="/productions" element={<ProductionsPage movies={movies} setMovies={setMovies} />} />
            <Route path="/upcoming" element={<PlaceholderPage title="Upcoming Movies" />} />
            <Route path="/latest" element={<PlaceholderPage title="Latest Releases" />} />
            <Route path="/team" element={<TeamPage team={team} setTeam={setTeam} />} />
            <Route path="/services" element={<PlaceholderPage title="Services" />} />
            <Route path="/gallery" element={<PlaceholderPage title="Gallery" />} />
            <Route path="/messages" element={<PlaceholderPage title="Messages" />} />
            <Route path="/testimonials" element={<PlaceholderPage title="Testimonials" />} />
            <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
            <Route path="/profile" element={<PlaceholderPage title="Profile" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
