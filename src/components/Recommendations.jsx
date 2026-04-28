function Recommendations({ missingCriteria }) {
  return (
    <section className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Recomendaciones</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">Acciones pendientes</h3>
      </div>

      {missingCriteria.length === 0 ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-7 text-emerald-800">
          La infraestructura cubre todos los criterios del checklist y queda lista para una explicacion de cumplimiento completo.
        </div>
      ) : (
        <ul className="space-y-3">
          {missingCriteria.map((criterion, index) => (
            <li
              key={criterion.id}
              className="animate-fade-up rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <p className="text-sm font-semibold leading-6 text-slate-900">{criterion.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{criterion.recommendation}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Recommendations;
