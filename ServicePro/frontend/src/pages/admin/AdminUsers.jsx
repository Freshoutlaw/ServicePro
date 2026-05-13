import { useClients } from "@/hooks/useClients";

export default function AdminUsers() {
  const { data, isLoading } = useClients();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="mb-4">Users</h2>

      <div className="card p-4 space-y-2">
        {data?.map((u) => (
          <div key={u.id} className="flex justify-between">
            <span>{u.name}</span>
            <span className="text-sm text-muted-foreground">
              {u.email}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}