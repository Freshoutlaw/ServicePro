import { useAuthStore } from "@/store/authStore";

export default function Settings() {
  const { user } = useAuthStore();

  return (
    <div className="max-w-xl space-y-6">
      <h2>Settings</h2>

      <div className="card p-6 space-y-3">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>

      <div className="card p-6">
        <p className="text-sm text-muted-foreground">
          More settings (branding, team, billing) coming soon.
        </p>
      </div>
    </div>
  );
}