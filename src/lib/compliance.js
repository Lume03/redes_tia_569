const complianceLevels = [
  {
    key: 'danger',
    min: 0,
    max: 49,
    label: 'No cumple TIA-569',
    accent: 'danger',
    impact:
      'La infraestructura sigue expuesta a interferencias, sobrecalentamiento, desorden y mantenimiento reactivo.',
  },
  {
    key: 'warning',
    min: 50,
    max: 79,
    label: 'Cumplimiento parcial',
    accent: 'warning',
    impact:
      'Hay mejoras visibles en espacios y rutas, pero todavia existen debilidades operativas importantes.',
  },
  {
    key: 'success',
    min: 80,
    max: 100,
    label: 'Cumple con TIA-569',
    accent: 'success',
    impact:
      'La infraestructura queda organizada, segura, accesible y preparada para crecer sin improvisaciones.',
  },
];

const riskLevels = {
  danger: {
    label: 'Riesgo alto',
    accent: 'danger',
    explanation: 'Persisten riesgos fisicos y operativos en seguridad, temperatura, accesibilidad y escalabilidad.',
  },
  warning: {
    label: 'Riesgo medio',
    accent: 'warning',
    explanation: 'Parte de la infraestructura se ordena, pero aun hay puntos vulnerables que requieren correccion.',
  },
  success: {
    label: 'Riesgo bajo',
    accent: 'success',
    explanation: 'Las condiciones fisicas de la instalacion minimizan fallas, interferencias y costos de mantenimiento.',
  },
};

const badAlertDefinitions = [
  {
    id: 'interference',
    title: 'Interferencia electromagnetica',
    description: 'Datos y energia comparten tramos y generan ruido.',
    resolvedBy: 'cable-separation',
  },
  {
    id: 'thermal',
    title: 'Riesgo termico',
    description: 'No existe control ambiental para equipos activos.',
    resolvedBy: 'hvac',
  },
  {
    id: 'maintenance',
    title: 'Mantenimiento dificil',
    description: 'Las rutas no son accesibles ni faciles de inspeccionar.',
    resolvedBy: 'maintenance',
  },
  {
    id: 'no-room',
    title: 'Sin cuarto tecnico definido',
    description: 'No hay espacio dedicado para telecomunicaciones del piso.',
    resolvedBy: 'telecom-room',
  },
  {
    id: 'mixed',
    title: 'Datos y energia mezclados',
    description: 'Los tendidos comparten recorridos sin separacion fisica.',
    resolvedBy: 'cable-separation',
  },
  {
    id: 'growth',
    title: 'Sin capacidad de crecimiento',
    description: 'No hay reserva para ampliaciones ni nuevos servicios.',
    resolvedBy: 'growth',
  },
  {
    id: 'firestop',
    title: 'Penetraciones sin firestopping',
    description: 'Cruces estructurales sin sellado ni proteccion adecuada.',
    resolvedBy: 'firestopping',
  },
];

function getComplianceLevel(percentage) {
  return complianceLevels.find((level) => percentage >= level.min && percentage <= level.max);
}

function buildVisualState(selectedSet, percentage) {
  return {
    telecomRoom: selectedSet.has('telecom-room'),
    equipmentRoom: selectedSet.has('equipment-room'),
    backbone: selectedSet.has('backbone'),
    horizontalRoutes: selectedSet.has('horizontal-route'),
    cableSeparation: selectedSet.has('cable-separation'),
    hvac: selectedSet.has('hvac'),
    firestopping: selectedSet.has('firestopping'),
    growth: selectedSet.has('growth'),
    maintenance: selectedSet.has('maintenance'),
    order: selectedSet.has('order'),
    cleanScale: percentage / 100,
    allApplied: percentage === 100,
  };
}

export function getComplianceSnapshot(criteria, selectedSet) {
  const completedCriteria = criteria.filter((criterion) => selectedSet.has(criterion.id));
  const missingCriteria = criteria.filter((criterion) => !selectedSet.has(criterion.id));
  const completionCount = completedCriteria.length;
  const totalCriteria = criteria.length;
  const percentage = Math.round((completionCount / totalCriteria) * 100);
  const compliance = getComplianceLevel(percentage);
  const risk = riskLevels[compliance.key];
  const activeAlerts = badAlertDefinitions.map((alert) => ({
    ...alert,
    active: !selectedSet.has(alert.resolvedBy),
  }));

  const activeAlertCount = activeAlerts.filter((alert) => alert.active).length;

  return {
    completionCount,
    totalCriteria,
    percentage,
    compliance,
    risk,
    activeAlertCount,
    missingCriteria,
    completedCriteria,
    activeAlerts,
    impactMessage: compliance.impact,
    visualState: buildVisualState(selectedSet, percentage),
  };
}
