// CreateQuote.jsx
import { useState } from "react";
import { useCreateQuote } from "@/hooks/useQuotes";
import { useNavigate } from "react-router-dom";

export default function CreateQuote() {
  const navigate = useNavigate();
  const { mutate, isLoading } = useCreateQuote();

  const [items, setItems] = useState([
    { name: "", quantity: 1, price: 0 },
  ]);

  const [currency, setCurrency] = useState("NGN");

  /* ========================= */
  /* ➕ ADD ITEM */
  /* ========================= */
  const addItem = () => {
    setItems([...items, { name: "", quantity: 1, price: 0 }]);
  };

  /* ========================= */
  /* ✏️ UPDATE ITEM */
  /* ========================= */
  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  /* ========================= */
  /* ❌ REMOVE ITEM */
  /* ========================= */
  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  /* ========================= */
  /* 🧮 TOTAL */
  /* ========================= */
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  /* ========================= */
  /* 🚀 SUBMIT */
  /* ========================= */
  const handleSubmit = () => {
    mutate(
      {
        items,
        currency,
        total,
      },
      {
        onSuccess: () => navigate("/quotes"),
      }
    );
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h2>Create Quote</h2>

      {/* Currency */}
      <select
        className="border p-2 rounded"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="NGN">NGN</option>
        <option value="USD">USD</option>
      </select>

      {/* Items */}
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              placeholder="Item"
              className="border p-2 rounded w-full"
              onChange={(e) =>
                updateItem(i, "name", e.target.value)
              }
            />

            <input
              type="number"
              className="border p-2 w-20"
              value={item.quantity}
              onChange={(e) =>
                updateItem(i, "quantity", Number(e.target.value))
              }
            />

            <input
              type="number"
              className="border p-2 w-28"
              value={item.price}
              onChange={(e) =>
                updateItem(i, "price", Number(e.target.value))
              }
            />

            <button onClick={() => removeItem(i)}>❌</button>
          </div>
        ))}
      </div>

      <button onClick={addItem} className="btn-secondary">
        + Add Item
      </button>

      {/* Total */}
      <div className="text-lg font-semibold">
        Total: {total} {currency}
      </div>

      <button
        onClick={handleSubmit}
        className="btn-primary"
        disabled={isLoading}
      >
        {isLoading ? "Saving..." : "Create Quote"}
      </button>
    </div>
  );
}