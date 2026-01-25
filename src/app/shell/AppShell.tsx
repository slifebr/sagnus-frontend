// src/app/shell/AppShell.tsx
import { Outlet } from "@tanstack/react-router";

export function AppShell() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header global */}
      <header className="h-14 border-b flex items-center px-4">
        <span className="font-semibold">Sagnus ERP</span>
      </header>

      {/* Corpo principal */}
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}
