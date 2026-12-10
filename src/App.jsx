import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import TVDetail from './pages/TVDetail';
import Search from './pages/Search';

function App(){
  return (
    <div className="mobile-wrapper" style={{
      maxWidth: '480px',
      margin: '0 auto',
      minHeight: '100vh',
      backgroundColor: '#f4f4f4',
      boxShadow: '0 0 20px rgba(0,0,0,0.1)'
    }}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/tv/:id" element={<TVDetail />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App;