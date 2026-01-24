import { Link, Outlet } from "@tanstack/react-router";

export function AppShell() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="font-semibold">Sagnus ERP</div>

          <nav className="flex gap-4 text-sm">
            <Link to="/login" className="opacity-80 hover:opacity-100">
              Login
            </Link>
            <Link to="/adm" className="opacity-80 hover:opacity-100">
              ADM
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
