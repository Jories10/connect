import { NavLink } from 'react-router-dom'

export function MobileNavigation() {
  return (
    <nav
      className="app-mobile-navigation"
      aria-label="Mobile primary navigation"
    >
      <NavLink
        className={({ isActive }) =>
          `app-mobile-navigation__link${isActive ? ' is-active' : ''}`
        }
        to="/"
        end
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          `app-mobile-navigation__link${isActive ? ' is-active' : ''}`
        }
        to="/explore"
        end
      >
        Explore
      </NavLink>
    </nav>
  )
}