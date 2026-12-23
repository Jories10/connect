import { useParams } from 'react-router-dom'

function ProfilePage() {
  const { userId } = useParams<{ userId: string }>()

  return (
    <main>
      <h1>Profile</h1>
      <p>User ID: {userId}</p>
    </main>
  )
}

export default ProfilePage
