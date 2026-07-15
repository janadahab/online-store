import './App.css';
import { Navbar } from './components/Navbar';
import Profile from './components/Profile';
import Login from './components/Login';
import Products from './components/Products';
import About from './components/About';
import Home from './components/Home';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './components/auth';
import {RequireAuth} from './components/RequireAuth'


function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='profile' element={<RequireAuth><Profile /></RequireAuth>} />
          <Route path='login' element={<Login />} />
          <Route path='products' element={<Products />} />
          <Route path='about' element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

