import { useState } from "react"

export default function ItemForm({ addItem }) {
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState(1)

  function handleSubmit(e) {
    e.preventDefault()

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

    const wasSent = addItem(cleanName, itemQuantity)

    if (!wasSent) {
      return
    }

    setName("")
    setQuantity(1)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <input
        type="text"
        placeholder="הכנס שם מוצר"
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
        type="submit"
        className="rounded-lg bg-green-700 px-4 py-2 text-white"
      >
        הוסף
      </button>
    </form>
  )
}