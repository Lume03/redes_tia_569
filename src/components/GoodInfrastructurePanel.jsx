import GoodInfrastructureDiagram from './diagram/GoodInfrastructureDiagram';

function SupportCard({ title, description, active, accent = 'blue' }) {
  const tones = {
    blue: active
      ? 'border-blue-300 bg-blue-50/80 text-blue-900 shadow-lg shadow-blue-500/10'
      : 'border-slate-200 bg-white/70 text-slate-500',
    green: active
      ? 'border-emerald-300 bg-emerald-50/80 text-emerald-900 shadow-lg shadow-emerald-500/10'
      : 'border-slate-200 bg-white/70 text-slate-500',
    orange: active
      ? 'border-amber-300 bg-amber-50/80 text-amber-900 shadow-lg shadow-amber-500/10'
      : 'border-slate-200 bg-white/70 text-slate-500',
  };

  return (
    <div className={`rounded-2xl border p-3.5 transition duration-300 ${tones[accent]}`}>
      <h3 className="text-sm font-semibold leading-5 text-slate-900">{title}</h3>
      <p className="mt-1.5 text-xs leading-5 text-inherit sm:text-sm">{description}</p>
    </div>
  );
}

function GoodInfrastructurePanel({ visualState, percentage }) {
  return (
    <article className={`surface-card p-5 sm:p-6 ${visualState.allApplied ? 'shadow-glow' : ''}`}>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm ring-1 ring-emerald-100">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Infraestructura con TIA-569</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base">
                Diseno planificado con espacios dedicados, rutas limpias, seguridad fisica y capacidad de expansion.
              </p>
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 ring-1 ring-blue-100">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
          {percentage}% visualizado
        </div>
      </div>

      <div className="space-y-4">
        <GoodInfrastructureDiagram visualState={visualState} />

        <div className="grid gap-3 md:grid-cols-3">
          <SupportCard
            title="Separacion de servicios"
            description="Datos y energia aparecen en recorridos diferentes para minimizar interferencia y riesgo electrico."
            active={visualState.cableSeparation}
            accent="blue"
          />
          <SupportCard
            title="Mantenimiento y orden"
            description="Las rutas accesibles y el tendido etiquetado facilitan inspeccion, soporte y cambios futuros."
            active={visualState.maintenance || visualState.order}
            accent="green"
          />
          <SupportCard
            title="Seguridad y crecimiento"
            description="El firestopping y el espacio de reserva muestran una infraestructura fisica segura y escalable."
            active={visualState.firestopping || visualState.growth}
            accent="orange"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-sm leading-6 text-slate-600">
        <p>- El diagrama correcto se ilumina a medida que se consolidan espacios, rutas y condiciones fisicas.</p>
        <p>- A mayor cumplimiento, el diseno correcto desplaza visualmente los errores del escenario improvisado.</p>
      </div>
    </article>
  );
}

export default GoodInfrastructurePanel;
