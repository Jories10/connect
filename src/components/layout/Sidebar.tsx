import { NavLink } from 'react-router-dom'

export function Sidebar() {
  return (
    <nav className="app-sidebar" aria-label="Primary navigation">
      <NavLink
        className={({ isActive }) =>
          `app-sidebar__link${isActive ? ' is-active' : ''}`
        }
        to="/"
        end
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `app-sidebar__link${isActive ? ' is-active' : ''}`
        }
        to="/explore"
        end
      >
        Explore
      </NavLink>
    </nav>
  )
}