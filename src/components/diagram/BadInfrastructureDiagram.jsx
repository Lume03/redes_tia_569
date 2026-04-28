function Desk({ x, y, title, subtitle }) {
  return (
    <g>
      <rect x={x} y={y} width="104" height="58" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.08)" />
      <text x={x + 14} y={y + 24} fill="#f8fafc" fontSize="15" fontWeight="700">
        {title}
      </text>
      <text x={x + 14} y={y + 43} fill="#cbd5e1" fontSize="13">
        {subtitle}
      </text>
    </g>
  );
}

function Pill({ x, y, color, label }) {
  return (
    <g>
      <rect x={x} y={y} rx="12" width="68" height="28" fill={color} opacity="0.94" />
      <text x={x + 34} y={y + 18} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

function BadInfrastructureDiagram({ visualState }) {
  const messyOpacity = visualState.order ? 0.18 : 0.92;
  const mixedCableOpacity = visualState.cableSeparation ? 0.18 : 0.95;
  const separatedGuideOpacity = visualState.cableSeparation ? 0.75 : 0.02;
  const telecomRoomOpacity = visualState.telecomRoom ? 0.82 : 0.16;
  const equipmentRoomOpacity = visualState.equipmentRoom ? 0.82 : 0.14;
  const hvacOpacity = visualState.hvac ? 0.86 : 0.1;
  const backboneOpacity = visualState.backbone ? 0.65 : 0.08;
  const routeGuideOpacity = visualState.horizontalRoutes ? 0.64 : 0.04;
  const firestopOpacity = visualState.firestopping ? 0.95 : 0.08;
  const growthOpacity = visualState.growth ? 0.85 : 0.08;
  const maintenanceOpacity = visualState.maintenance ? 0.9 : 0.08;

  return (
    <div className="diagram-card h-[320px] overflow-hidden bg-slate-950 p-3 sm:h-[360px] xl:h-[390px]">
      <svg viewBox="0 0 640 390" className="h-full w-full" role="img" aria-label="Diagrama de infraestructura improvisada con riesgos activos">
        <defs>
          <linearGradient id="bad-bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#273548" />
            <stop offset="100%" stopColor="#18212d" />
          </linearGradient>
        </defs>

        <rect x="10" y="10" width="620" height="370" rx="26" fill="url(#bad-bg)" stroke="rgba(255,255,255,0.08)" />

        {Array.from({ length: 16 }).map((_, index) => (
          <line
            key={`v-${index}`}
            x1={34 + index * 36}
            y1="20"
            x2={34 + index * 36}
            y2="370"
            stroke="rgba(255,255,255,0.05)"
          />
        ))}
        {Array.from({ length: 10 }).map((_, index) => (
          <line
            key={`h-${index}`}
            x1="24"
            y1={38 + index * 34}
            x2="616"
            y2={38 + index * 34}
            stroke="rgba(255,255,255,0.05)"
          />
        ))}

        <g opacity="0.92">
          <rect x="30" y="32" width="210" height="36" rx="14" fill="rgba(239,68,68,0.18)" stroke="rgba(252,165,165,0.38)" />
          <text x="48" y="55" fill="#fee2e2" fontSize="15" fontWeight="700">
            Sin cuarto de telecomunicaciones
          </text>
          <rect x="514" y="32" width="94" height="36" rx="14" fill="rgba(239,68,68,0.18)" stroke="rgba(252,165,165,0.38)" />
          <text x="535" y="55" fill="#fee2e2" fontSize="15" fontWeight="700">
            Sin HVAC
          </text>
        </g>

        <g opacity="0.75">
          <rect x="40" y="88" width="148" height="84" rx="16" fill="rgba(255,255,255,0.03)" stroke="#fca5a5" strokeDasharray="8 7" />
          <text x="58" y="117" fill="#e2e8f0" fontSize="15">Area improvisada</text>
          <text x="58" y="138" fill="#e2e8f0" fontSize="15">sin control tecnico</text>
        </g>

        <g opacity={telecomRoomOpacity} className={visualState.telecomRoom ? 'animate-pulseglow' : ''}>
          <rect x="28" y="82" width="182" height="96" rx="18" fill="rgba(16,185,129,0.18)" stroke="rgba(52,211,153,0.9)" />
          <text x="46" y="114" fill="#bbf7d0" fontSize="16" fontWeight="700">
            Cuarto tecnico del piso
          </text>
          <text x="46" y="137" fill="#dcfce7" fontSize="13">
            distribucion horizontal
          </text>
        </g>

        <g opacity={equipmentRoomOpacity} className={visualState.equipmentRoom ? 'animate-pulseglow' : ''}>
          <rect x="44" y="286" width="170" height="78" rx="18" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.86)" />
          <text x="62" y="316" fill="#bbf7d0" fontSize="16" fontWeight="700">
            Rack central / equipos
          </text>
          <text x="62" y="339" fill="#dcfce7" fontSize="13">
            zona ahora definida
          </text>
        </g>

        <g opacity={backboneOpacity}>
          <path d="M318 54 L318 344" className="diagram-line diagram-line--static" stroke="#38bdf8" strokeWidth="6" />
          <text x="333" y="74" fill="#7dd3fc" fontSize="13" fontWeight="700">
            Backbone temporal
          </text>
        </g>

        <g opacity={routeGuideOpacity}>
          <path d="M318 136 H538" className="diagram-line diagram-line--static" stroke="#60a5fa" strokeWidth="5" />
          <path d="M318 248 H534" className="diagram-line diagram-line--static" stroke="#60a5fa" strokeWidth="5" />
          <text x="420" y="128" fill="#bfdbfe" fontSize="13">
            rutas mas controladas
          </text>
        </g>

        <path d="M52 236 C154 206 232 178 386 114" className="diagram-line diagram-line--data" style={{ opacity: mixedCableOpacity }} />
        <path d="M96 126 C162 214 236 274 304 374" className="diagram-line diagram-line--power" style={{ opacity: messyOpacity }} />
        <path d="M104 338 C88 264 74 226 58 182" className="diagram-line diagram-line--power" style={{ opacity: messyOpacity }} />
        <path d="M160 278 C252 262 340 244 424 232" className="diagram-line diagram-line--data" style={{ opacity: messyOpacity }} />
        <path d="M216 228 C282 168 332 130 388 76" className="diagram-line diagram-line--power" style={{ opacity: mixedCableOpacity }} />
        <path d="M214 292 C304 320 356 334 412 356" className="diagram-line diagram-line--power" style={{ opacity: messyOpacity }} />
        <path d="M176 108 C268 148 338 196 420 230" className="diagram-line diagram-line--data" style={{ opacity: mixedCableOpacity }} />

        <g opacity={separatedGuideOpacity}>
          <path d="M62 274 C160 270 224 270 314 268" className="diagram-line diagram-line--data" />
          <path d="M62 300 C154 304 220 306 308 306" className="diagram-line diagram-line--power" />
          <text x="72" y="262" fill="#bfdbfe" fontSize="12">Datos separados</text>
          <text x="72" y="326" fill="#fed7aa" fontSize="12">Energia separada</text>
        </g>

        <Pill x="288" y="137" color="#3b82f6" label="Datos" />
        <Pill x="310" y="188" color="#f97316" label="Energia" />
        <Pill x="448" y="250" color="#3b82f6" label="Datos" />
        <Pill x="466" y="235" color="#f97316" label="Energia" />

        <Desk x={50} y={246} title="PC A" subtitle="conexion" />
        <Desk x={222} y={280} title="PC C" subtitle="sin orden" />
        <Desk x={454} y={114} title="Panel" subtitle="mezcla de rutas" />
        <Desk x={472} y={198} title="Tramo" subtitle="sin separacion" />
        <Desk x={494} y={314} title="Impresora" subtitle="sin ruta fija" />

        <g opacity={hvacOpacity} className={visualState.hvac ? 'animate-pulseglow' : ''}>
          <rect x="484" y="74" width="114" height="72" rx="18" fill="rgba(34,197,94,0.16)" stroke="rgba(74,222,128,0.86)" />
          <text x="502" y="103" fill="#bbf7d0" fontSize="15" fontWeight="700">
            HVAC basico
          </text>
          <text x="502" y="124" fill="#dcfce7" fontSize="13">
            riesgo termico baja
          </text>
        </g>

        <g opacity={firestopOpacity}>
          <rect x="306" y="146" width="24" height="8" rx="4" fill="#fda4af" />
          <rect x="306" y="260" width="24" height="8" rx="4" fill="#fda4af" />
          <text x="334" y="154" fill="#fecdd3" fontSize="12" fontWeight="700">
            sellado
          </text>
        </g>

        <g opacity={growthOpacity}>
          <rect x="474" y="288" width="120" height="68" rx="16" fill="rgba(255,255,255,0.03)" stroke="#86efac" strokeDasharray="8 6" />
          <text x="492" y="316" fill="#bbf7d0" fontSize="14" fontWeight="700">
            Reserva futura
          </text>
          <text x="492" y="336" fill="#dcfce7" fontSize="12">
            capacidad disponible
          </text>
        </g>

        <g opacity={maintenanceOpacity}>
          <circle cx="320" cy="136" r="6" fill="#67e8f9" />
          <circle cx="320" cy="248" r="6" fill="#67e8f9" />
          <circle cx="420" cy="248" r="6" fill="#67e8f9" />
          <text x="344" y="242" fill="#a5f3fc" fontSize="12" fontWeight="700">
            puntos de inspeccion
          </text>
        </g>
      </svg>
    </div>
  );
}

export default BadInfrastructureDiagram;
