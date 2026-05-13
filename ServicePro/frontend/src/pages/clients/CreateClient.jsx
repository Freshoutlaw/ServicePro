import { useState } from "react";
import { useCreateClient } from "@/hooks/useClients";
import { useNavigate } from "react-router-dom";

export default function CreateClient() {
  const navigate = useNavigate();
  const { mutate, isLoading } = useCreateClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(form, {
      onSuccess: () => {
        navigate("/clients");
      },
    });
  };

  return (
    <div className="max-w-xl">
      <h2 className="mb-4">Add Client</h2>

      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <input
          placeholder="Name"
          className="border p-2 rounded w-full"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="border p-2 rounded w-full"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          className="border p-2 rounded w-full"
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <textarea
          placeholder="Notes"
          className="border p-2 rounded w-full"
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
        />

        <button className="btn-primary" disabled={isLoading}>
          {isLoading ? "Saving..." : "Create Client"}
        </button>
      </form>
    </div>
  );
}