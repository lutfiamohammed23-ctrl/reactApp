import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
// import About from "./pages/About";
import Login from './pages/Login';
import ExploreMore from './pages/ExploreMore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Table from './pages/Table';
import About from './pages/about';
// import About from './pages/about';


export default function App() {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/exploremore' element={<ExploreMore />}/>
          <Route path='/table' element={<Table />}/>
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

