import React from 'react'
import { NavLink } from 'react-router-dom'

function Link({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 'navlink' + (isActive ? ' active' : '')}
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  return (
    <header className="header">
      <div className="navbar container">
        <div className="brand">Shipping Box</div>
        <nav className="navlinks">
          <Link to="/add">Add Box</Link>
          <Link to="/list">Box List</Link>
        </nav>
      </div>
    </header>
  )
}
