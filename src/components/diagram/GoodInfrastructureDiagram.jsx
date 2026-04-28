function Room({ x, y, title, subtitle, active, accent = '#38bdf8' }) {
  return (
    <g className={active ? 'animate-pulseglow' : ''} opacity={active ? 1 : 0.28}>
      <rect x={x} y={y} width="190" height="86" rx="18" fill="rgba(255,255,255,0.9)" stroke={accent} strokeOpacity={active ? 0.85 : 0.22} />
      <text x={x + 18} y={y + 28} fill="#0f172a" fontSize="16" fontWeight="700">
        {title}
      </text>
      <text x={x + 18} y={y + 50} fill="#64748b" fontSize="13">
        {subtitle}
      </text>
    </g>
  );
}

function Workstation({ x, y, label }) {
  return (
    <g>
      <rect x={x} y={y} width="92" height="44" rx="14" fill="#eff6ff" stroke="#bfdbfe" />
      <text x={x + 46} y={y + 27} fill="#334155" fontSize="13" fontWeight="700" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function SmallTag({ x, y, label, active }) {
  return (
    <g opacity={active ? 1 : 0.25}>
      <rect x={x} y={y} width="116" height="30" rx="14" fill="white" stroke="#bfdbfe" />
      <text x={x + 58} y={y + 19} fill="#2563eb" fontSize="12" fontWeight="700" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function GoodInfrastructureDiagram({ visualState }) {
  return (
    <div className={`diagram-card h-[320px] overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#eef5ff_100%)] p-3 sm:h-[360px] xl:h-[390px] ${visualState.allApplied ? 'shadow-glow' : ''}`}>
      <svg viewBox="0 0 720 430" className="h-full w-full" role="img" aria-label="Diagrama de infraestructura planificada bajo TIA-569">
        <defs>
          <linearGradient id="good-bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#eff6ff" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="700" height="410" rx="28" fill="url(#good-bg)" stroke="rgba(37,99,235,0.18)" />
        <rect x="28" y="28" width="664" height="374" rx="24" fill="rgba(255,255,255,0.42)" stroke="rgba(37,99,235,0.14)" />
        <line x1="36" y1="144" x2="684" y2="144" stroke="rgba(37,99,235,0.14)" strokeWidth="2" />
        <line x1="36" y1="284" x2="684" y2="284" stroke="rgba(37,99,235,0.14)" strokeWidth="2" />

        <Room x={48} y={48} title="Cuarto de telecomunicaciones" subtitle="Distribucion por piso" active={visualState.telecomRoom} accent="#22c55e" />
        <Room x={48} y={296} title="Cuarto de equipos" subtitle="Racks y equipo activo" active={visualState.equipmentRoom} accent="#22c55e" />
        <Room x={500} y={48} title="HVAC / Control termico" subtitle="Temperatura y ventilacion" active={visualState.hvac} accent="#f59e0b" />

        <g opacity={visualState.backbone ? 1 : 0.24} className={visualState.backbone ? 'animate-pulseglow' : ''}>
          <path d="M360 38 V 390" className="diagram-line diagram-line--static" stroke="#2563eb" strokeWidth="8" />
          <rect x="298" y="44" width="124" height="30" rx="15" fill="white" stroke="#bfdbfe" />
          <text x="360" y="63" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="700">
            Backbone vertical
          </text>
        </g>

        <g opacity={visualState.firestopping ? 1 : 0.18} className={visualState.firestopping ? 'animate-pulseglow' : ''}>
          <rect x="348" y="138" width="24" height="10" rx="5" fill="#fca5a5" />
          <rect x="348" y="278" width="24" height="10" rx="5" fill="#fca5a5" />
          <rect x="386" y="182" width="108" height="30" rx="15" fill="white" stroke="#fecaca" />
          <text x="440" y="201" textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="700">
            Firestopping
          </text>
        </g>

        <g opacity={visualState.horizontalRoutes ? 1 : 0.22}>
          <path d="M360 124 H 566" className="diagram-line diagram-line--data" />
          <path d="M360 214 H 610" className="diagram-line diagram-line--data" />
          <path d="M360 314 H 610" className="diagram-line diagram-line--data" />
          <SmallTag x={472} y={128} label="Ruta horizontal" active={visualState.horizontalRoutes} />
        </g>

        <g opacity={visualState.cableSeparation ? 1 : 0.18} className={visualState.cableSeparation ? 'animate-pulseglow' : ''}>
          <path d="M60 372 H 260" className="diagram-line diagram-line--data" />
          <path d="M60 396 H 260" className="diagram-line diagram-line--power" />
          <text x="64" y="364" fill="#2563eb" fontSize="12" fontWeight="700">
            Datos separados
          </text>
          <text x="64" y="418" fill="#ea580c" fontSize="12" fontWeight="700">
            Energia separada
          </text>
        </g>

        <Workstation x={596} y={114} label="Puesto 1" />
        <Workstation x={596} y={204} label="Puesto 2" />
        <Workstation x={596} y={304} label="Puesto 3" />

        <g opacity={visualState.growth ? 1 : 0.18} className={visualState.growth ? 'animate-pulseglow' : ''}>
          <rect x="466" y="320" width="116" height="72" rx="18" fill="rgba(255,255,255,0.5)" stroke="#86efac" strokeDasharray="8 6" />
          <text x="524" y="350" textAnchor="middle" fill="#16a34a" fontSize="13" fontWeight="700">
            Expansion futura
          </text>
          <text x="524" y="370" textAnchor="middle" fill="#15803d" fontSize="11">
            espacio reservado
          </text>
        </g>

        <g opacity={visualState.maintenance ? 1 : 0.16}>
          <circle cx="500" cy="214" r="8" fill="#67e8f9" />
          <circle cx="500" cy="314" r="8" fill="#67e8f9" />
          <circle cx="390" cy="214" r="8" fill="#67e8f9" />
          <text x="402" y="248" fill="#0891b2" fontSize="12" fontWeight="700">
            inspeccion / acceso
          </text>
        </g>

        <g opacity={visualState.order ? 1 : 0.16}>
          <rect x="428" y="236" width="126" height="30" rx="15" fill="white" stroke="#c7d2fe" />
          <text x="491" y="255" textAnchor="middle" fill="#2563eb" fontSize="12" fontWeight="700">
            Cableado ordenado
          </text>
          <rect x="458" y="120" width="10" height="10" rx="3" fill="#2563eb" />
          <rect x="458" y="210" width="10" height="10" rx="3" fill="#2563eb" />
          <rect x="458" y="310" width="10" height="10" rx="3" fill="#2563eb" />
        </g>
      </svg>
    </div>
  );
}

export default GoodInfrastructureDiagram;
