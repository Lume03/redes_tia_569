function Header() {
  return (
    <header className="surface-card mb-6 overflow-hidden p-6 sm:p-8 lg:p-10">
      <div className="max-w-4xl">
        <p className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
          Infraestructura fisica para telecomunicaciones
        </p>
        <h1 className="text-balance text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Simulador Visual de Cumplimiento TIA-569
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          La norma TIA-569 define espacios y rutas fisicas para telecomunicaciones: cuartos, canalizaciones, rutas horizontales y
          verticales, separacion electrica, climatizacion, seguridad fisica y escalabilidad.
        </p>
      </div>
    </header>
  );
}

export default Header;
