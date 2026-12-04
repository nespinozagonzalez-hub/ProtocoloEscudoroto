"use strict";

globalThis.LuminaDecisiones = (() => {
  function interpreta(regla, historial, marcas) {
    if (!regla) return true;
    if (regla.marca) return marcas.has(regla.marca);
    if (regla.decision) return historial.get(regla.decision) === regla.opcion;
    if (regla.no) return !interpreta(regla.no, historial, marcas);
    if (regla.todas) return regla.todas.every(item => interpreta(item, historial, marcas));
    throw new Error("Regla de decisión desconocida.");
  }

  function opciones(datos, indice, historial) {
    const previas = new Map();
    const marcas = new Set();
    for (const [i, decision] of datos.decisiones.slice(0, indice).entries()) {
      const opcion = decision.opciones.find(item => item.id === historial[i]);
      if (opcion) {
        previas.set(decision.id, opcion.id);
        for (const marca of opcion.marcas || []) marcas.add(marca);
      }
    }
    return datos.decisiones[indice].opciones.map(opcion => ({
      opcion,
      disponible: interpreta(opcion.condicion, previas, marcas)
    }));
  }

  async function cargar(ruta) {
    const embebido = document.getElementById("datos-decisiones")?.textContent.trim();
    if (embebido) return JSON.parse(embebido);
    const respuesta = await fetch(ruta);
    if (!respuesta.ok) throw new Error("No se pudo abrir el árbol.");
    return respuesta.json();
  }

  return { opciones, cargar };
})();

