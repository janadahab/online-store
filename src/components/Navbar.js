import { NavLink } from 'react-router-dom';
import { useAuth } from './auth';

export function Navbar() {

    const auth = useAuth();

  return (
    <nav className='primary-nav'>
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


      
    </nav>
  );
}
export default Navbar;