// Casos prácticos por modo, compartidos por todos los idiomas. No son datos de clientes.
export const TRY_EXAMPLES = Object.freeze({
  margen: [
    { cost: 45, price: 75, quantity: 25 },
    { cost: 48, margin: 40, quantity: 25 },
    { price: 80, margin: 35, quantity: 25 },
  ],
  precio: [
    { cost: 32, extra: 3, margin: 30, commission: 5, discount: 10, vat: 21 },
    { cost: 32, extra: 3, markup: 50, commission: 5, discount: 10, vat: 21 },
    { cost: 32, extra: 3, given: 60.5, commission: 5, vat: 21, included: 'yes' },
  ],
  rentabilidad: [{ sales: 85000, returns: 2000, cogs: 42000, operating: 26000, finance: 1500, tax: 2500 }],
  recargo: [{ cost: 80, markup: 35 }],
  descuento: [{ price: 250, first: 20, second: 5 }],
  equilibrio: [{ fixed: 3200, price: 80, variable: 20, units: 65 }],
  roi: [{ investment: 4500, total: 6300 }],
  iva: [
    { base: 200, vat: 21 },
    { total: 242, vat: 21 },
    { qty1: 2, unit1: 50, disc1: 10, vat1: 21, qty2: 3, unit2: 20.5, vat2: 10, qty3: 0, unit3: 0, vat3: 0 },
  ],
});
