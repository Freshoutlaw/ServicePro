// Quotes.jsx
import { useQuotes, useDeleteQuote } from "@/hooks/useQuotes";
import { useNavigate } from "react-router-dom";

export default function Quotes() {
  const { data, isLoading } = useQuotes();
  const { mutate: deleteQuote } = useDeleteQuote();
  const navigate = useNavigate();

  if (isLoading) return <p>Loading quotes...</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2>Quotes</h2>

        <button
          className="btn-primary"
          onClick={() => navigate("/quotes/create")}
        >
          + Create Quote
        </button>
      </div>

      <div className="card p-4 space-y-3">
        {data?.map((q) => (
          <div
            key={q.id}
            className="flex justify-between items-center border p-3 rounded-lg"
          >
            <div
              onClick={() => navigate(`/quotes/${q.id}`)}
              className="cursor-pointer"
            >
              <p className="font-medium">{q.title}</p>
              <p className="text-sm text-muted-foreground">
                {q.total} {q.currency}
              </p>
            </div>

            <button
              className="text-red-500 text-sm"
              onClick={() => deleteQuote(q.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}