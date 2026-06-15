const path = require("path")

require("dotenv").config({ path: path.join(__dirname, ".env") })
const app = require("./src/app")

const connectTodb = require("./db/db")

async function start() {
  await connectTodb()
  app.listen(3000, () => {
    console.log("server is running at port 3000")
  })
}

start().catch((err) => {
  console.error("Failed to start server:", err.message)
  process.exit(1)
})
