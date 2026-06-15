const express = require("express")
const cors=require("cors")
const multer = require("multer")
const { uploadFile } = require("../service/storage.service")
const postModel = require("../models/image.model")

const app = express()

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174",
    ],
    methods: ["GET", "POST", "OPTIONS"],
  })
)

const upload = multer({ storage: multer.memoryStorage() })

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "image file is required" })
    }

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
      image: result.url,
      caption: req.body.caption,
    })

    console.log("saved to mongodb:", post._id)

    res.status(201).json({
      message: "data saved successfully",
      post,
    })
  } catch (err) {
    console.error("create-post error:", err)
    res.status(500).json({
      message: "failed to create post",
      error: err.message,
    })
  }
})


app.get("/get-post", async (req, res) => {
  try {
    const posts = await postModel.find().sort({ _id: -1 })
    res.status(200).json({
      message: "data fetched successfully",
      post: posts,
    })
  } catch (err) {
    console.error("get-post error:", err)
    res.status(500).json({
      message: "failed to fetch posts",
      error: err.message,
    })
  }
})

module.exports = app
