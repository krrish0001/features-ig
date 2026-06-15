import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"

const Post = () => {
  const navigate = useNavigate()
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) {
      setPreview(null)
      return
    }
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    const formData = new FormData(e.target)
    const image = formData.get("image")

    if (!image || !image.size) {
      setError("Please select an image")
      return
    }

    setLoading(true)
    try {
      await axios.post("/api/create-post", formData)
      e.target.reset()
      setPreview(null)
      navigate("/Feed")
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to create post"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <div className="post-section">
        <div className="create-post">
          <div className="page-header">
            <h1>Create Post</h1>
            <Link to="/Feed" className="link-btn">
              View Feed
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="post-form" encType="multipart/form-data">
            <label className="form-label" htmlFor="image">
              Image
            </label>
            <input
              id="image"
              type="file"
              name="image"
              accept="image/*"
              required
              onChange={handleImageChange}
              className="file-input"
            />

            {preview && (
              <img src={preview} alt="Preview" className="image-preview" />
            )}

            <label className="form-label" htmlFor="caption">
              Caption
            </label>
            <input
              id="caption"
              type="text"
              name="caption"
              placeholder="Enter caption"
              required
              className="text-input"
            />

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Uploading..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Post
