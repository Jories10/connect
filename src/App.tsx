import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import ExplorePage from './pages/ExplorePage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PostDetailsPage from './pages/PostDetailsPage'
import ProfilePage from './pages/ProfilePage'
import { LikesProvider } from './context/LikesContext'
import { LocalCommentsProvider } from './context/LocalCommentsContext'
import { LocalPostsProvider } from './context/LocalPostsContext'

function App() {
  return (
    <BrowserRouter>
      <LocalPostsProvider>
        <LocalCommentsProvider>
          <LikesProvider>
            <AppLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/users/:userId" element={<ProfilePage />} />
                <Route path="/posts/:postId" element={<PostDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AppLayout>
          </LikesProvider>
        </LocalCommentsProvider>
      </LocalPostsProvider>
    </BrowserRouter>
  )
}

export default App
