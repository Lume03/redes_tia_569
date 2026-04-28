function ExplanationBox() {
  return (
    <section className="surface-card mt-6 p-6 sm:p-7">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Explicacion para la exposicion</h2>
      <p className="mt-4 max-w-5xl text-sm leading-8 text-slate-600 sm:text-base">
        Esta demo representa como la norma TIA-569 transforma una instalacion improvisada en una infraestructura fisica planificada. La
        norma no define la velocidad de red ni la categoria del cable; define los espacios, rutas, canalizaciones y condiciones fisicas
        necesarias para que el cableado sea ordenado, accesible, seguro y escalable.
      </p>
    </section>
  );
}

export default ExplanationBox;
