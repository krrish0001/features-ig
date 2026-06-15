import { useState, useEffect, useCallback } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

const Feed = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchPosts = useCallback(() => {
    setLoading(true)
    setError("")
    axios
      .get("/api/get-post")
      .then((res) => {
        setPosts(res.data.post || [])
      })
      .catch(() => {
        setError("Could not load posts. Is the backend running?")
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Feed</h1>
        <Link to="/" className="link-btn">
          Create Post
        </Link>
      </div>

      {loading && <p className="status-text">Loading posts...</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && posts.length === 0 && (
        <p className="status-text">No posts yet. Create your first post!</p>
      )}

      <div className="feed-list">
        {posts.map((item) => (
          <article key={item._id} className="feed-card">
            <img
              className="feed-img"
              src={item.image}
              alt={item.caption || "Post image"}
              loading="lazy"
            />
            <p className="feed-caption">{item.caption}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Feed
