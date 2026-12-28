// Segundo caso práctico en cada calculadora. Valores numéricos independientes del idioma
// y del formato monetario, reutilizados por todas las traducciones.
// No son datos de clientes y no se envían a ningún servidor.
export const TRY_EXAMPLES = Object.freeze({
  margen: { mode: 0, values: { cost: 45, price: 75, quantity: 25 } },
  precio: { mode: 0, values: { cost: 32, extra: 3, margin: 30, commission: 5, discount: 10, vat: 21 } },
  rentabilidad: { mode: 0, values: { sales: 85000, returns: 2000, cogs: 42000, operating: 26000, finance: 1500, tax: 2500 } },
  recargo: { mode: 0, values: { cost: 80, markup: 35 } },
  descuento: { mode: 0, values: { price: 250, first: 20, second: 5 } },
  equilibrio: { mode: 0, values: { fixed: 3200, price: 80, variable: 20, units: 65 } },
  roi: { mode: 0, values: { investment: 4500, total: 6300 } },
  iva: { mode: 0, values: { base: 200, vat: 21 } },
});
