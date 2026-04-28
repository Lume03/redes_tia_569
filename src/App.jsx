import { startTransition, useState } from 'react';
import Header from './components/Header';
import ScenarioComparison from './components/ScenarioComparison';
import ComplianceChecklist from './components/ComplianceChecklist';
import ComplianceScore from './components/ComplianceScore';
import RiskIndicator from './components/RiskIndicator';
import Recommendations from './components/Recommendations';
import ExplanationBox from './components/ExplanationBox';
import { criteria, criteriaGroups } from './data/criteria';
import { getComplianceSnapshot } from './lib/compliance';

function App() {
  const [selectedIds, setSelectedIds] = useState([]);

  const selectedSet = new Set(selectedIds);
  const snapshot = getComplianceSnapshot(criteria, selectedSet);

  const toggleCriterion = (criterionId) => {
    setSelectedIds((currentIds) => {
      if (currentIds.includes(criterionId)) {
        return currentIds.filter((currentId) => currentId !== criterionId);
      }

      return [...currentIds, criterionId];
    });
  };

  const applyAll = () => {
    startTransition(() => {
      setSelectedIds(criteria.map((criterion) => criterion.id));
    });
  };

  const resetAll = () => {
    startTransition(() => {
      setSelectedIds([]);
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_28%),linear-gradient(180deg,#f8fbff_0%,#edf4ff_100%)]">
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8">
        <Header />

        <ScenarioComparison
          visualState={snapshot.visualState}
          percentage={snapshot.percentage}
          activeAlerts={snapshot.activeAlerts}
          activeAlertCount={snapshot.activeAlertCount}
        />

        <section className="surface-card p-6 sm:p-7" aria-labelledby="checklist-title">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                Simulacion interactiva
              </p>
              <h2 id="checklist-title" className="text-2xl font-bold tracking-tight text-slate-900">
                Checklist de cumplimiento
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                Marca los criterios de la norma y observa como la instalacion improvisada reduce sus riesgos mientras la infraestructura planificada
                gana claridad, orden y capacidad de crecimiento.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={applyAll}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Aplicar diseno TIA-569
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2"
              >
                Reiniciar diseno
              </button>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.42fr)_340px]">
            <ComplianceChecklist groups={criteriaGroups} selectedSet={selectedSet} onToggle={toggleCriterion} />

            <aside className="space-y-4" aria-live="polite">
              <ComplianceScore
                percentage={snapshot.percentage}
                completionCount={snapshot.completionCount}
                totalCriteria={snapshot.totalCriteria}
                compliance={snapshot.compliance}
                impactMessage={snapshot.impactMessage}
              />

              <RiskIndicator risk={snapshot.risk} activeAlertCount={snapshot.activeAlertCount} />

              <Recommendations missingCriteria={snapshot.missingCriteria} />
            </aside>
          </div>
        </section>

        <ExplanationBox />
      </div>
    </div>
  );
}

export default App;
