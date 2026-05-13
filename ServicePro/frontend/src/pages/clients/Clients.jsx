// Clients.jsx
import { useClients, useDeleteClient } from "@/hooks/useClients";
import { useNavigate } from "react-router-dom";

export default function Clients() {
  const { data, isLoading } = useClients();
  const { mutate: deleteClient } = useDeleteClient();
  const navigate = useNavigate();

  if (isLoading) return <p>Loading clients...</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2>Clients</h2>

        <button
          className="btn-primary"
          onClick={() => navigate("/clients/create")}
        >
          + Add Client
        </button>
      </div>

      <div className="card p-4">
        {data?.length === 0 && <p>No clients yet</p>}

        <div className="space-y-3">
          {data?.map((client) => (
            <div
              key={client.id}
              className="flex justify-between items-center border p-3 rounded-lg"
            >
              <div
                className="cursor-pointer"
                onClick={() => navigate(`/clients/${client.id}`)}
              >
                <p className="font-medium">{client.name}</p>
                <p className="text-sm text-muted-foreground">
                  {client.email}
                </p>
              </div>

              <button
                className="text-red-500 text-sm"
                onClick={() => deleteClient(client.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}