import BadInfrastructurePanel from './BadInfrastructurePanel';
import GoodInfrastructurePanel from './GoodInfrastructurePanel';

function ScenarioComparison({ visualState, percentage, activeAlerts, activeAlertCount }) {
  return (
    <section className="mb-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]" aria-label="Comparacion visual de escenarios">
      <BadInfrastructurePanel visualState={visualState} activeAlerts={activeAlerts} activeAlertCount={activeAlertCount} />
      <GoodInfrastructurePanel visualState={visualState} percentage={percentage} />
    </section>
  );
}

export default ScenarioComparison;
