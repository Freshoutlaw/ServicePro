// Dashboard.jsx
import { useClients } from "@/hooks/useClients";
import { useQuotes } from "@/hooks/useQuotes";

export default function Dashboard() {
  const { data: clients } = useClients();
  const { data: quotes } = useQuotes();

  const totalQuotes = quotes?.length || 0;
  const totalClients = clients?.length || 0;

  const revenue = quotes?.reduce((sum, q) => {
    if (q.status === "paid") return sum + q.total;
    return sum;
  }, 0) || 0;

  const accepted = quotes?.filter(q => q.status === "accepted").length || 0;

  return (
    <div className="space-y-6">
      <h2>Dashboard</h2>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-sm text-muted-foreground">Clients</p>
          <p className="text-xl font-semibold">{totalClients}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-muted-foreground">Quotes</p>
          <p className="text-xl font-semibold">{totalQuotes}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-muted-foreground">Accepted</p>
          <p className="text-xl font-semibold">{accepted}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-muted-foreground">Revenue</p>
          <p className="text-xl font-semibold">{revenue}</p>
        </div>
      </div>

      {/* Activity */}
      <div className="card p-4">
        <h3 className="mb-3">Recent Quotes</h3>

        <div className="space-y-2">
          {quotes?.slice(0, 5).map((q) => (
            <div key={q.id} className="flex justify-between text-sm">
              <span>{q.title}</span>
              <span>{q.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}