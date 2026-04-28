function tone(accent) {
  const tones = {
    danger: 'border-red-200 bg-red-50/80 text-red-700',
    warning: 'border-amber-200 bg-amber-50/80 text-amber-700',
    success: 'border-emerald-200 bg-emerald-50/80 text-emerald-700',
  };

  return tones[accent];
}

function RiskIndicator({ risk, activeAlertCount }) {
  return (
    <section className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Impacto / Riesgo</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">{risk.label}</h3>
        </div>

        <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${tone(risk.accent)}`}>
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current" />
          {activeAlertCount} alertas
        </span>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-600">{risk.explanation}</p>
    </section>
  );
}

export default RiskIndicator;
