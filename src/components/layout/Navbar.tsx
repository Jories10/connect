import { Link } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="app-navbar">
      <div className="app-navbar__inner">
        <Link className="app-navbar__brand" to="/" aria-label="Connect home">
          Connect
        </Link>
      </div>
    </header>
  )
}