// ClientDetails.jsx
import { useParams } from "react-router-dom";
import { useClient } from "@/hooks/useClients";

export default function ClientDetails() {
  const { id } = useParams();
  const { data, isLoading } = useClient(id);

  if (isLoading) return <p>Loading client...</p>;
  if (!data) return <p>Client not found</p>;

  return (
    <div className="space-y-6">
      <h2>Client Details</h2>

      <div className="card p-6 space-y-3">
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Phone:</strong> {data.phone || "N/A"}</p>
        <p><strong>Notes:</strong> {data.notes || "—"}</p>
      </div>
    </div>
  );
}