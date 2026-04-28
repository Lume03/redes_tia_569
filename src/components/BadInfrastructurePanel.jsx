import AlertRail from './diagram/AlertRail';
import BadInfrastructureDiagram from './diagram/BadInfrastructureDiagram';

function BadInfrastructurePanel({ visualState, activeAlerts, activeAlertCount }) {
  return (
    <article className="surface-card p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-red-50 text-red-600 shadow-sm ring-1 ring-red-100">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
              </svg>
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Infraestructura improvisada</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-base">
                Cables mezclados, sin espacios dedicados y con multiples fallas de seguridad, acceso y crecimiento.
              </p>
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-600 ring-1 ring-red-100">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
          {activeAlertCount} alertas activas
        </div>
      </div>

      <div className="space-y-4">
        <BadInfrastructureDiagram visualState={visualState} />
        <AlertRail alerts={activeAlerts} />
      </div>

      <div className="mt-4 grid gap-2 text-sm leading-6 text-slate-600">
        <p>- El escenario incorrecto conserva riesgos visibles mientras no se apliquen criterios de la norma.</p>
        <p>- Al marcar criterios, las alertas se reducen y el desorden del cableado pierde severidad visual.</p>
      </div>
    </article>
  );
}

export default BadInfrastructurePanel;
