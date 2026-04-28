function categoryTone(categoryKey) {
  const tones = {
    espacios: 'bg-blue-50 text-blue-700 ring-blue-100',
    rutas: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
    seguridad: 'bg-red-50 text-red-700 ring-red-100',
    climatizacion: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    escalabilidad: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    mantenimiento: 'bg-amber-50 text-amber-700 ring-amber-100',
  };

  return tones[categoryKey] ?? 'bg-slate-50 text-slate-700 ring-slate-100';
}

function ComplianceChecklist({ groups, selectedSet, onToggle }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {groups.map((group) => (
        <section key={group.key} className="rounded-[24px] border border-slate-200/80 bg-slate-50/80 p-5">
          <div className="mb-4">
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ring-1 ${categoryTone(group.key)}`}>
              {group.label}
            </span>
            <p className="mt-3 text-sm leading-6 text-slate-600">{group.description}</p>
          </div>

          <div className="space-y-3">
            {group.items.map((criterion) => {
              const checked = selectedSet.has(criterion.id);

              return (
                <label
                  key={criterion.id}
                  className={`block cursor-pointer rounded-2xl border p-4 transition duration-200 ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/80 shadow-sm shadow-emerald-500/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(criterion.id)}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div>
                      <p className="text-sm font-semibold leading-6 text-slate-900">{criterion.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{criterion.description}</p>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ComplianceChecklist;
