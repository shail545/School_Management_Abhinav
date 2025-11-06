import { Link, NavLink } from 'react-router-dom'

export default function Navbar(){
  const linkClass = ({ isActive }) => isActive ? "font-semibold" : ""
  return (
    <header className="bg- border-b">
      <div className="container flex items-center justify-between h-14">
        <Link to="/" className="font-bold " ><img src="https://res.cloudinary.com/dt9jubdky/image/upload/v1753970860/abhinav_wmgv1d.jpg" alt="" className="inline-block w-8 h-8 mr-2" />Abhinav H.S.School</Link>
        <nav className="flex gap-4">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/admissions" className={linkClass}>Admissions</NavLink>
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/payments" className={linkClass}>Pay Fees</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
          <NavLink to="/admin" className={linkClass}>Admin</NavLink>
        </nav>
      </div>
    </header>
  )
}
