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
    <nav className='primary-nav'>
      <NavLink to='/' className={'brand'}>
        Thrift Goods
      </NavLink>
      <NavLink to='/' className={'nav-link'}>
        Home
      </NavLink>

      <NavLink to='/about' className={'nav-link'}>
        About
      </NavLink>

      <NavLink to='/products' className={'nav-link'}>
        Products
      </NavLink>

      <NavLink to='/profile' className={'nav-link'}>
        Profile
      </NavLink>
        {
            !auth.user && (
      <NavLink to='/login' className={'nav-link'}>
        Login
      </NavLink>)
        }

      <NavLink to='/cart' className={`cart-button${pulse ? ' cart-pulse' : ''}`}>
        Cart
        {totalQuantity > 0 && <span className='cart-badge'>{totalQuantity}</span>}
      </NavLink>
    </nav>
  );
}
export default Navbar;