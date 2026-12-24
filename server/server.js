require("dotenv").config()

const express = require("express")
const http = require("http")
const cors = require("cors")
const { randomUUID } = require("crypto")
const { Server } = require("socket.io")

const app = express()

const PORT = process.env.PORT || 8000
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173"

let items = []

app.use(cors({
  origin: CLIENT_ORIGIN
}))

app.use(express.json())

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Shared Shopping List server is running"
  })
})

const httpServer = http.createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_ORIGIN
  }
})

function isValidItem(data) {
  return (
    data &&
    typeof data.name === "string" &&
    data.name.trim() !== "" &&
    Number.isInteger(data.quantity) &&
    data.quantity > 0
  )
}

function isValidId(data) {
  return (
    data &&
    typeof data.id === "string" &&
    data.id.trim() !== ""
  )
}

io.on("connection", (socket) => {
  console.log("משתמש התחבר:", socket.id)

  socket.emit("items:sync", items)

  socket.on("item:add", (data) => {
    if (!isValidItem(data)) {
      return
    }

    const newItem = {
      id: randomUUID(),
      name: data.name.trim(),
      quantity: data.quantity,
      purchased: false
    }

    items = [...items, newItem]

    io.emit("items:sync", items)
  })

  socket.on("item:update", (data) => {
    if (!isValidId(data) || !isValidItem(data)) {
      return
    }

    items = items.map((item) => {
      if (item.id === data.id) {
        return {
          ...item,
          name: data.name.trim(),
          quantity: data.quantity
        }
      }

      return item
    })

    io.emit("items:sync", items)
  })

  socket.on("item:delete", (data) => {
    if (!isValidId(data)) {
      return
    }

    items = items.filter((item) => item.id !== data.id)

    io.emit("items:sync", items)
  })

  socket.on("item:toggle", (data) => {
    if (!isValidId(data)) {
      return
    }

    items = items.map((item) => {
      if (item.id === data.id) {
        return {
          ...item,
          purchased: !item.purchased
        }
      }

      return item
    })

    io.emit("items:sync", items)
  })

  socket.on("disconnect", () => {
    console.log("משתמש התנתק:", socket.id)
  })
})

httpServer.listen(PORT, () => {
  console.log(`השרת פועל בכתובת http://localhost:${PORT}`)
})