import { Routes, Route, Navigate } from "react-router-dom"
import Post from "./pages/Post.jsx"
import Feed from "./pages/Feed.jsx"
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Post />} />
      <Route path="/Feed" element={<Feed />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
