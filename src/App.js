import './App.css';
import { Navbar } from './components/Navbar';
import Profile from './components/Profile';
import Login from './components/Login';
import Products from './components/Products';
import About from './components/About';
import Home from './components/Home';
import Cart from './components/Cart';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './components/auth';
import { RequireAuth } from './components/RequireAuth';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <main className="app-content">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='profile' element={<RequireAuth><Profile /></RequireAuth>} />
              <Route path='login' element={<Login />} />
              <Route path='products' element={<Products />} />
              <Route path='about' element={<About />} />
              <Route path='cart' element={<Cart />} />
            </Routes>
          </main>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;