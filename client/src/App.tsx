import { useEffect, useState } from 'react'
import './App.css'

interface Post {
  id: number;
  content: string;
  author: string;
  created_at: string;
}

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [refresh, setRefresh] = useState(0)

  // Use environment variable or default to relative path for production
  // When running locally, if strict CORS, ensure backend allows origin
  const API_URL = import.meta.env.VITE_API_URL || '/api'

  useEffect(() => {
    fetchPosts()
  }, [refresh])

  const fetchPosts = async () => {
    try {
      setError(null)
      const response = await fetch(`${API_URL}/guestbook`)
      if (response.ok) {
        const data = await response.json()
        setPosts(data)
      } else {
        const errorText = await response.text()
        setError(`Failed to fetch posts: ${response.status} ${response.statusText} - ${errorText}`)
        console.error('Failed to fetch posts')
      }
    } catch (error) {
      setError(`Error fetching posts: ${error instanceof Error ? error.message : String(error)}`)
      console.error('Error fetching posts:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content) return

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/guestbook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, author: author || 'Anonymous' }),
      })

      if (response.ok) {
        setContent('')
        setAuthor('')
        setRefresh(prev => prev + 1)
      }
    } catch (error) {
      console.error('Error posting message:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Guestbook</h1>
      
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Your Name (Optional)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={{ padding: '8px' }}
          />
          <textarea
            placeholder="Write a message..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            style={{ padding: '8px', minHeight: '80px' }}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Posting...' : 'Post Message'}
          </button>
        </form>
      </div>

      <div className="posts-list" style={{ marginTop: '20px' }}>
        {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
        {posts.map((post) => (
          <div key={post.id} className="card" style={{ marginBottom: '10px', textAlign: 'left', padding: '10px', border: '1px solid #ddd' }}>
            <p><strong>{post.author}</strong> said:</p>
            <p>{post.content}</p>
            <small style={{ color: '#666' }}>{new Date(post.created_at).toLocaleString()}</small>
          </div>
        ))}
        {posts.length === 0 && <p>No messages yet.</p>}
      </div>
    </div>
  )
}

export default App
