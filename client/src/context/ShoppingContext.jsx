import { createContext, useEffect, useState } from "react"
import { createSocket } from "../socket/socket"

export const ShoppingContext = createContext(null)

export function ShoppingProvider({ children }) {
  const [socket] = useState(() => createSocket())
  const [items, setItems] = useState([])
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    function handleConnect() {
      setIsConnected(true)
    }

    function handleDisconnect() {
      setIsConnected(false)
    }

    function handleItemsSync(serverItems) {
      setItems(serverItems)
    }

    socket.on("connect", handleConnect)
    socket.on("disconnect", handleDisconnect)
    socket.on("items:sync", handleItemsSync)

    socket.connect()

    return () => {
      socket.off("connect", handleConnect)
      socket.off("disconnect", handleDisconnect)
      socket.off("items:sync", handleItemsSync)
      socket.disconnect()
    }
  }, [socket])

  function canSend() {
    if (!socket.connected) {
      alert("אין חיבור לשרת. נסה שוב לאחר חידוש החיבור")
      return false
    }

    return true
  }

  function addItem(name, quantity) {
    if (!canSend()) {
      return false
    }

    socket.emit("item:add", {
      name: name,
      quantity: quantity
    })

    return true
  }

  function updateItem(id, changes) {
    if (!canSend()) {
      return false
    }

    socket.emit("item:update", {
      id: id,
      name: changes.name,
      quantity: changes.quantity
    })

    return true
  }

  function deleteItem(id) {
    if (!canSend()) {
      return false
    }

    socket.emit("item:delete", { id: id })

    return true
  }

  function togglePurchased(id) {
    if (!canSend()) {
      return false
    }

    socket.emit("item:toggle", { id: id })

    return true
  }

  return (
    <ShoppingContext.Provider
      value={{
        items,
        isConnected,
        addItem,
        updateItem,
        deleteItem,
        togglePurchased
      }}
    >
      {children}
    </ShoppingContext.Provider>
  )
}