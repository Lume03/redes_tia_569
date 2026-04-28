function AlertIcon({ active }) {
  return (
    <span
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ring-1 ${
        active ? 'bg-red-50 text-red-600 ring-red-100' : 'bg-emerald-50 text-emerald-600 ring-emerald-100'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
        <path d="M10.3 3.8L2.9 16.7A2 2 0 004.6 20h14.8a2 2 0 001.7-3.3L13.7 3.8a2 2 0 00-3.4 0z" />
      </svg>
    </span>
  );
}

function AlertRail({ alerts }) {
  return (
    <aside className="rounded-[24px] border border-slate-200/70 bg-slate-50/90 p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Errores activos</p>
          <h3 className="mt-2 text-base font-bold tracking-tight text-slate-900 sm:text-lg">Riesgos del escenario improvisado</h3>
        </div>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {alerts.map((alert) => (
          <li
            key={alert.id}
            className={`rounded-2xl border p-3 transition duration-300 ${
              alert.active
                ? 'border-red-200 bg-white text-slate-900 shadow-sm shadow-red-500/10'
                : 'border-emerald-200 bg-emerald-50/60 text-slate-600'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertIcon active={alert.active} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold leading-5">{alert.title}</p>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      alert.active ? 'bg-red-50 text-red-600' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {alert.active ? 'Activa' : 'Controlado'}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">{alert.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default AlertRail;
