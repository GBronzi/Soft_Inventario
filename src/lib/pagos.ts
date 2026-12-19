const PAYMENT_LABELS: Record<string, string> = {
  EFECTIVO: "Efectivo", TRANSFERENCIA: "Transferencia", TARJETA: "Tarjeta",
  GO_CUOTAS: "Go Cuotas", OTRO: "Otros", TIENDANUBE: "Tiendanube", MOVIMIENTO: "Ventas manuales",
};

export function getPaymentLabel(medio: string) {
  return PAYMENT_LABELS[medio] ?? medio;
}

export function getPaymentTotals(registros: Array<{ medioPago: string; subtotal: number }>) {
  const totals = new Map<string, number>();
  for (const item of registros) {
    totals.set(item.medioPago, (totals.get(item.medioPago) ?? 0) + Number(item.subtotal));
  }
  return Array.from(totals, ([medioPago, total]) => ({ medioPago, label: getPaymentLabel(medioPago), total }));
}
