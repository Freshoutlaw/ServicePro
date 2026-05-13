// PublicQuote.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "@/services/api";

export default function PublicQuote() {
  const { quoteId, token } = useParams();

  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  /* ========================= */
  /* 📥 FETCH QUOTE */
  /* ========================= */
  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await api.get(
          `/public/quotes/${quoteId}/${token}`
        );

        setQuote(res.data);

        // track view
        await api.post(
          `/public/quotes/${quoteId}/${token}/view`
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, [quoteId, token]);

  /* ========================= */
  /* ✅ ACCEPT / ❌ REJECT */
  /* ========================= */
  const handleAction = async (action) => {
    setActionLoading(true);

    try {
      await api.post(
        `/public/quotes/${quoteId}/${token}/${action}`
      );

      setQuote((prev) => ({
        ...prev,
        status: action,
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  /* ========================= */
  /* 💳 PAY */
  /* ========================= */
  const handlePay = async () => {
    setActionLoading(true);

    try {
      const res = await api.post("/payments/initialize", {
        quoteId,
      });

      // redirect to Paystack
      window.location.href = res.data.authorization_url;
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  /* ========================= */
  /* ⏳ LOADING */
  /* ========================= */
  if (loading) return <p className="p-6">Loading quote...</p>;
  if (!quote) return <p className="p-6">Quote not found</p>;

  /* ========================= */
  /* 🎯 UI */
  /* ========================= */
  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-6">
      <div className="max-w-2xl w-full card p-6 space-y-6">
        <h2 className="text-xl font-semibold">
          {quote.title || "Quote"}
        </h2>

        {/* ITEMS */}
        <div className="space-y-3">
          {quote.items.map((item, i) => (
            <div key={i} className="flex justify-between">
              <span>{item.name}</span>
              <span>
                {item.quantity} × {item.price}
              </span>
            </div>
          ))}
        </div>

        <hr />

        {/* TOTAL */}
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>
            {quote.total} {quote.currency}
          </span>
        </div>

        {/* STATUS */}
        <div className="text-sm">
          Status:{" "}
          <span className="font-medium capitalize">
            {quote.status}
          </span>
        </div>

        {/* ACTIONS */}
        {quote.status === "sent" || quote.status === "viewed" ? (
          <div className="flex gap-3">
            <button
              className="btn-primary flex-1"
              onClick={() => handleAction("accepted")}
              disabled={actionLoading}
            >
              Accept
            </button>

            <button
              className="border flex-1 rounded-lg"
              onClick={() => handleAction("rejected")}
              disabled={actionLoading}
            >
              Reject
            </button>
          </div>
        ) : null}

        {/* PAY */}
        {quote.status === "accepted" && (
          <button
            className="btn-primary w-full"
            onClick={handlePay}
            disabled={actionLoading}
          >
            Pay Now
          </button>
        )}
      </div>
    </div>
  );
}