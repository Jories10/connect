import type { ReactNode } from 'react'
import { MobileNavigation } from './MobileNavigation'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import './AppLayout.css'

interface AppLayoutProps {
  children: ReactNode
  rightSidebar?: ReactNode
}

export function AppLayout({ children, rightSidebar }: AppLayoutProps) {
  const hasRightSidebar = rightSidebar !== undefined && rightSidebar !== null

  return (
    <div className="app-layout">
      <a className="app-layout__skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <div
        className={`app-layout__content${hasRightSidebar ? ' app-layout__content--with-aside' : ''}`}
      >
        <Sidebar />
        <div className="app-layout__route-region">{children}</div>
        {hasRightSidebar && (
          <aside
            className="app-layout__supplementary"
            aria-label="Supplementary content"
          >
            {rightSidebar}
          </aside>
        )}
      </div>
      <MobileNavigation />
    </div>
  )
}