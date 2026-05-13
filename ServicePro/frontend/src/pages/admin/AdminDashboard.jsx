import { useClients } from "@/hooks/useClients";
import { useQuotes } from "@/hooks/useQuotes";

export default function AdminDashboard() {
  const { data: clients } = useClients();
  const { data: quotes } = useQuotes();

  return (
    <div className="space-y-6">
      <h2>Admin Overview</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <p>Total Users</p>
          <p className="text-xl">{clients?.length || 0}</p>
        </div>

        <div className="card p-4">
          <p>Total Quotes</p>
          <p className="text-xl">{quotes?.length || 0}</p>
        </div>

        <div className="card p-4">
          <p>Total Revenue</p>
          <p className="text-xl">
            {quotes?.reduce((a, q) => a + q.total, 0) || 0}
          </p>
        </div>
      </div>
    </div>
  );
}