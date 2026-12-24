import { useState } from "react"
import useShopping from "../hooks/useShopping"
import ShoppingList from "../components/ShoppingList"
import ItemForm from "../components/ItemForm"
import ShoppingFilters from "../components/ShoppingFilters"

export default function ShoppingPage() {
  const {
    items,
    isConnected,
    addItem,
    togglePurchased,
    deleteItem,
    updateItem
  } = useShopping()

  const [filter, setFilter] = useState("all")

  const filteredItems = items.filter((item) => {
    if (filter === "remaining") {
      return !item.purchased
    }

    if (filter === "purchased") {
      return item.purchased
    }

    return true
  })

  const remainingCount = items.filter((item) => !item.purchased).length

  return (
    <div className="mx-auto mt-6 max-w-xl rounded-lg bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-green-700">
        רשימת הקניות
      </h2>

      <p className={`mt-2 text-sm ${isConnected ? "text-green-700" : "text-red-600"}`}>
        {isConnected ? "מחובר לשרת" : "מנותק מהשרת"}
      </p>

      <p className="mt-2 text-gray-600">
        מוצרים שנותרו לקנייה: {remainingCount}
      </p>

      <fieldset disabled={!isConnected} className="min-w-0">
        <ItemForm addItem={addItem} />
      </fieldset>

      <ShoppingFilters filter={filter} setFilter={setFilter} />

      <fieldset disabled={!isConnected} className="min-w-0">
        <ShoppingList
          items={filteredItems}
          filter={filter}
          togglePurchased={togglePurchased}
          deleteItem={deleteItem}
          updateItem={updateItem}
        />
      </fieldset>
    </div>
  )
}