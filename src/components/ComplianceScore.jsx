function accentMap(accent) {
  const tones = {
    danger: {
      chip: 'bg-red-50 text-red-600 ring-red-100',
      bar: 'from-red-500 to-rose-500',
      glow: 'shadow-red-500/15',
    },
    warning: {
      chip: 'bg-amber-50 text-amber-700 ring-amber-100',
      bar: 'from-amber-500 to-orange-400',
      glow: 'shadow-amber-500/15',
    },
    success: {
      chip: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      bar: 'from-emerald-500 to-green-400',
      glow: 'shadow-emerald-500/15',
    },
  };

  return tones[accent];
}

function ComplianceScore({ percentage, completionCount, totalCriteria, compliance, impactMessage }) {
  const accent = accentMap(compliance.accent);

  return (
    <section className={`rounded-[26px] border border-slate-200 bg-white p-5 shadow-soft ${accent.glow}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Cumplimiento</p>
          <div className="mt-3 flex items-end gap-3">
            <span className="text-5xl font-black tracking-tight text-slate-900">{percentage}%</span>
            <span className="pb-2 text-sm text-slate-500">
              {completionCount}/{totalCriteria} criterios
            </span>
          </div>
        </div>

        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ring-1 ${accent.chip}`}>
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current" />
          {compliance.label}
        </span>
      </div>

      <div className="mt-5 h-4 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${accent.bar} transition-[width] duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-600">{impactMessage}</p>
    </section>
  );
}

export default ComplianceScore;
