import { NavLink } from 'react-router-dom';
import { useAuth } from './auth';
import { useCart } from '../context/CartContext';
import { useEffect, useRef, useState } from 'react';

export function Navbar() {

    const auth = useAuth();
    const { totalQuantity } = useCart();
    const [pulse, setPulse] = useState(false);
    const prevQuantity = useRef(totalQuantity);

    useEffect(() => {
        if (totalQuantity > prevQuantity.current) {
            setPulse(true);
            const timeout = setTimeout(() => setPulse(false), 500);
            prevQuantity.current = totalQuantity;
            return () => clearTimeout(timeout);
        }
        prevQuantity.current = totalQuantity;
    }, [totalQuantity]);

  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
      <div className="container-fluid">
        <NavLink to="/" className="navbar-brand">
          Thrift Goods
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Profile
              </NavLink>
            </li>
          </ul>
          <ul className="navbar-nav align-items-center">
            {!auth.user && (
              <li className="nav-item">
                <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Login
                </NavLink>
              </li>
            )}
            {auth.user && (
              <li className="nav-item">
                <button type="button" className="btn btn-outline-light me-3" onClick={auth.logout}>
                  Logout
                </button>
              </li>
            )}
            <li className="nav-item">
              <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Cart
                {totalQuantity > 0 && (
                  <span className="badge bg-light text-primary ms-2">{totalQuantity}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;