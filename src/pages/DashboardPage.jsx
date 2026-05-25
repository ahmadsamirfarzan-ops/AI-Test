export default function DashboardPage({ user }) {
  return <h1 className="text-2xl font-bold">Welcome {user?.name} ({user?.role})</h1>;
}
