import { useParams } from 'react-router-dom'

function PostDetailsPage() {
  const { postId } = useParams<{ postId: string }>()

  return (
    <main>
      <h1>Post details</h1>
      <p>Post ID: {postId}</p>
    </main>
  )
}

export default PostDetailsPage
