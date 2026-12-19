import { describe, expect, it } from "vitest";
import { getPaymentTotals } from "@/lib/pagos";

describe("totales por medio de pago", () => {
  it("separa Go Cuotas, Otros y medios futuros sin duplicar el general", () => {
    const totales = getPaymentTotals([
      { medioPago: "GO_CUOTAS", subtotal: 200 },
      { medioPago: "OTRO", subtotal: 50 },
      { medioPago: "GO_CUOTAS", subtotal: 100 },
      { medioPago: "NUEVO_MEDIO", subtotal: 75 },
    ]);
    expect(totales).toEqual([
      { medioPago: "GO_CUOTAS", label: "Go Cuotas", total: 300 },
      { medioPago: "OTRO", label: "Otros", total: 50 },
      { medioPago: "NUEVO_MEDIO", label: "NUEVO_MEDIO", total: 75 },
    ]);
    expect(totales.reduce((total, pago) => total + pago.total, 0)).toBe(425);
  });
});
