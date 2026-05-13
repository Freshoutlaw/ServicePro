// QuoteView.jsx
import { useParams } from "react-router-dom";
import { useQuote } from "@/hooks/useQuotes";

export default function QuoteView() {
  const { id } = useParams();
  const { data, isLoading } = useQuote(id);

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>Not found</p>;

  return (
    <div className="space-y-6">
      <h2>Quote</h2>

      <div className="card p-6 space-y-3">
        {data.items.map((item, i) => (
          <div key={i} className="flex justify-between">
            <span>{item.name}</span>
            <span>
              {item.quantity} × {item.price}
            </span>
          </div>
        ))}

        <hr />

        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>
            {data.total} {data.currency}
          </span>
        </div>
      </div>
    </div>
  );
}