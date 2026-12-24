
import { io } from "socket.io-client"

const SOCKET_URL = "http://localhost:8000"

export const createSocket = () => {
  return io(SOCKET_URL, {
    autoConnect: false
  })
}
