import { useState } from "react"

export default function ShoppingItem({ item, togglePurchased, deleteItem, updateItem }) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(item.name)
  const [quantity, setQuantity] = useState(item.quantity)

  function handleSave() {
    const cleanName = name.trim()
    const itemQuantity = Number(quantity)

    if (cleanName === "") {
      alert("יש להזין שם מוצר")
      return
    }

    if (!Number.isInteger(itemQuantity) || itemQuantity < 1) {
      alert("יש להזין כמות שלמה וגדולה מאפס")
      return
    }

    const wasSent = updateItem(item.id, {
      name: cleanName,
      quantity: itemQuantity
    })

    if (!wasSent) {
      return
    }

    setIsEditing(false)
  }

  function handleCancel() {
    setName(item.name)
    setQuantity(item.quantity)
    setIsEditing(false)
  }

  function handleEdit() {
    setName(item.name)
    setQuantity(item.quantity)
    setIsEditing(true)
  }

  return (
    <li className="border-b p-2">
      {isEditing ? (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 p-2"
          />

          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-20 rounded-lg border border-gray-300 p-2"
          />

          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-green-700 px-3 py-1 text-white"
          >
            שמור
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="rounded-lg bg-gray-500 px-3 py-1 text-white"
          >
            ביטול
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={item.purchased}
              onChange={() => togglePurchased(item.id)}
            />

            <span className={item.purchased ? "text-gray-400 line-through" : ""}>
              {item.name}
            </span>
          </label>

          <div className="flex items-center gap-2">
            <span className="text-gray-600">
              כמות: {item.quantity}
            </span>

            <button
              type="button"
              onClick={handleEdit}
              className="rounded-lg bg-blue-600 px-3 py-1 text-white"
            >
              ערוך
            </button>

            <button
              type="button"
              onClick={() => deleteItem(item.id)}
              className="rounded-lg bg-red-600 px-3 py-1 text-white"
            >
              מחק
            </button>
          </div>
        </div>
      )}
    </li>
  )
}