
function ShoppingFilters({ filter, setFilter }) {
  return (
    <div className="flex justify-center gap-3 my-4">
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded ${
          filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        הכול
      </button>

      <button
        onClick={() => setFilter("remaining")}
        className={`px-4 py-2 rounded ${
          filter === "remaining" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        נותרו
      </button>

      <button
        onClick={() => setFilter("purchased")}
        className={`px-4 py-2 rounded ${
          filter === "purchased" ? "bg-blue-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        נקנו
      </button>
    </div>
  )
}

export default ShoppingFilters
