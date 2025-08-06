import { Route, Routes } from 'react-router-dom';
import './App.css';
import { Home } from './Home';
import { About } from './About';
import { Register } from './Register';
import { Navbar } from './Navbar';
import { FAQ } from './FAQ';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path='/' index element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/register' element={<Register />} />
        <Route path='/FAQ' element={<FAQ />} />
      </Routes>
    </div>
  );
}

export default App;
