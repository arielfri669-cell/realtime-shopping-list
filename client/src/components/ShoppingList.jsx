import ShoppingItem from "./ShoppingItem"

export default function ShoppingList({
  items,
  togglePurchased,
  deleteItem,
  updateItem,
  filter
}) {
  const emptyMessage = filter === "remaining"
    ? "אין מוצרים שנותרו לקנייה"
    : filter === "purchased"
      ? "אין מוצרים שנקנו"
      : "רשימת הקניות ריקה"

  return (
    <div className="mt-4">
      {items.length === 0 ? (
        <p className="text-center text-gray-500">
          {emptyMessage}
        </p>
      ) : (
        <ul>
          {items.map((item) => (
            <ShoppingItem
              key={item.id}
              item={item}
              togglePurchased={togglePurchased}
              deleteItem={deleteItem}
              updateItem={updateItem}
            />
          ))}
        </ul>
      )}
    </div>
  )
}