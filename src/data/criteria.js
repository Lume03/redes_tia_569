export const categoryMeta = {
  espacios: {
    label: 'Espacios',
    description: 'Cuartos tecnicos y areas dedicadas para la infraestructura.',
  },
  rutas: {
    label: 'Rutas',
    description: 'Canalizaciones y recorridos verticales y horizontales.',
  },
  seguridad: {
    label: 'Seguridad',
    description: 'Separacion fisica, proteccion y control de riesgo.',
  },
  climatizacion: {
    label: 'Climatizacion',
    description: 'Condiciones ambientales para equipos y cableado.',
  },
  escalabilidad: {
    label: 'Escalabilidad',
    description: 'Reserva de espacio y capacidad de crecimiento.',
  },
  mantenimiento: {
    label: 'Mantenimiento',
    description: 'Accesibilidad, orden y facilidad de operacion.',
  },
};

export const categoryOrder = [
  'espacios',
  'rutas',
  'seguridad',
  'climatizacion',
  'escalabilidad',
  'mantenimiento',
];

export const criteria = [
  {
    id: 'telecom-room',
    title: 'Existe cuarto de telecomunicaciones por piso',
    description: 'Espacio dedicado para la distribucion horizontal y las terminaciones del piso.',
    recommendation: 'Definir un cuarto de telecomunicaciones dedicado para distribucion horizontal.',
    category: 'espacios',
    visualKeys: ['telecomRoom'],
    impact: 'Ordena la distribucion del piso y mejora la intervencion tecnica.',
  },
  {
    id: 'equipment-room',
    title: 'Existe cuarto de equipos o area central de red',
    description: 'Area central con racks, paneles y equipos activos.',
    recommendation: 'Establecer un cuarto de equipos o area central para concentrar el nucleo de red.',
    category: 'espacios',
    visualKeys: ['equipmentRoom'],
    impact: 'Centraliza la infraestructura principal y reduce improvisaciones.',
  },
  {
    id: 'backbone',
    title: 'Hay ruta vertical/backbone definida',
    description: 'Canal principal para interconectar niveles o zonas del edificio.',
    recommendation: 'Disenar una ruta vertical para interconectar pisos y permitir expansion.',
    category: 'rutas',
    visualKeys: ['backbone'],
    impact: 'Da continuidad estructurada entre zonas y facilita ampliaciones.',
  },
  {
    id: 'horizontal-route',
    title: 'Hay ruta horizontal hacia las areas de trabajo',
    description: 'Recorridos ordenados hacia puestos y estaciones de trabajo.',
    recommendation: 'Definir rutas horizontales hasta las estaciones de trabajo para ordenar la distribucion.',
    category: 'rutas',
    visualKeys: ['horizontalRoutes'],
    impact: 'Evita tendidos improvisados y facilita el mantenimiento del cableado.',
  },
  {
    id: 'cable-separation',
    title: 'Los cables de datos estan separados de energia electrica',
    description: 'Canalizaciones independientes para reducir interferencia y riesgo electrico.',
    recommendation: 'Separar telecomunicaciones de energia para reducir interferencias y riesgos electricos.',
    category: 'seguridad',
    visualKeys: ['cableSeparation'],
    impact: 'Reduce ruido electromagnetico y mejora la seguridad operativa.',
  },
  {
    id: 'hvac',
    title: 'Existe control de temperatura/HVAC',
    description: 'Control termico para proteger equipos y mantener condiciones estables.',
    recommendation: 'Agregar control termico para proteger equipos activos.',
    category: 'climatizacion',
    visualKeys: ['hvac'],
    impact: 'Reduce el riesgo de fallas por temperatura o ventilacion deficiente.',
  },
  {
    id: 'firestopping',
    title: 'Hay sellado o firestopping en penetraciones',
    description: 'Proteccion en pasos entre muros o pisos para limitar propagacion de riesgo.',
    recommendation: 'Implementar sellado o firestopping en penetraciones entre muros o pisos.',
    category: 'seguridad',
    visualKeys: ['firestopping'],
    impact: 'Mejora la seguridad fisica en penetraciones y cruces estructurales.',
  },
  {
    id: 'growth',
    title: 'Se dejo espacio para crecimiento futuro',
    description: 'Reserva fisica para nuevos equipos, cables o ampliaciones.',
    recommendation: 'Reservar capacidad para futuras ampliaciones sin demoliciones.',
    category: 'escalabilidad',
    visualKeys: ['growth'],
    impact: 'Permite ampliar la infraestructura sin rehacer la obra fisica.',
  },
  {
    id: 'maintenance',
    title: 'Las rutas son accesibles para mantenimiento',
    description: 'Los recorridos pueden inspeccionarse y mantenerse sin dificultad.',
    recommendation: 'Disenar rutas accesibles para inspeccion, mantenimiento y cambios futuros.',
    category: 'mantenimiento',
    visualKeys: ['maintenance'],
    impact: 'Reduce tiempos de soporte y mejora la gestion de cambios.',
  },
  {
    id: 'order',
    title: 'No hay cableado improvisado o desordenado',
    description: 'El tendido es limpio, identificable y consistente.',
    recommendation: 'Eliminar cableado improvisado y documentar rutas ordenadas y etiquetadas.',
    category: 'mantenimiento',
    visualKeys: ['order'],
    impact: 'Disminuye errores, facilita diagnostico y mejora la imagen tecnica.',
  },
];

export const criteriaGroups = categoryOrder.map((category) => ({
  key: category,
  ...categoryMeta[category],
  items: criteria.filter((criterion) => criterion.category === category),
}));
