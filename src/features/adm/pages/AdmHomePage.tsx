export function AdmHomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard Administrativo</h1>
      <p className="text-muted-foreground">
        Bem-vindo à área administrativa do Sagnus ERP.
      </p>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Total de Usuários</h3>
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">128</div>
          </div>
        </div>
      </div>
    </div>
  );
}
