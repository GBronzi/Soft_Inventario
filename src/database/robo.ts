// Un solo INSERT ejecuta toda la anulacion en la misma transaccion de SQLite.
export const ROBO_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS anulaciones_robo (
    registro_key TEXT PRIMARY KEY,
    detalle_id INTEGER,
    movimiento_id INTEGER NOT NULL,
    motivo TEXT NOT NULL,
    creada_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TRIGGER IF NOT EXISTS registrar_anulacion_robo
  BEFORE INSERT ON anulaciones_robo BEGIN
    SELECT RAISE(ABORT, 'La venta no existe o ya fue anulada.')
    WHERE NOT EXISTS (SELECT 1 FROM movimientos_stock m WHERE m.id = NEW.movimiento_id
      AND m.tipo_movimiento = 'SALIDA' AND m.concepto = 'VENTA' AND m.anulado_en IS NULL);
    SELECT RAISE(ABORT, 'El detalle de venta no esta disponible.')
    WHERE NEW.detalle_id IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM venta_detalle vd JOIN ventas v ON v.id = vd.venta_id
      JOIN movimientos_stock m ON m.id = NEW.movimiento_id
      WHERE vd.id = NEW.detalle_id AND vd.anulada_en IS NULL AND v.estado = 'CONFIRMADA'
        AND m.operacion_id = v.numero AND m.inventario_id = vd.inventario_id
        AND ABS(m.cantidad) = vd.cantidad);
    UPDATE venta_detalle SET anulada_en = CURRENT_TIMESTAMP, anulacion_motivo = NEW.motivo
      WHERE id = NEW.detalle_id;
    UPDATE ventas SET estado = 'ANULADA'
      WHERE id = (SELECT venta_id FROM venta_detalle WHERE id = NEW.detalle_id)
      AND NOT EXISTS (SELECT 1 FROM venta_detalle vd WHERE vd.venta_id = ventas.id AND vd.anulada_en IS NULL);
    UPDATE movimientos_stock SET anulado_en = CURRENT_TIMESTAMP,
      anulacion_motivo = NEW.motivo, anulacion_operacion_id = 'ANULA:' || NEW.registro_key
      WHERE id = NEW.movimiento_id;
    INSERT INTO movimientos_stock (inventario_id, tipo_movimiento, concepto, cantidad,
      stock_resultante, motivo, referencia, precio_unitario, costo_unitario, importe_total, operacion_id)
      SELECT m.inventario_id, 'SALIDA', 'PERDIDA_FALTANTE', ABS(m.cantidad), i.stock_actual,
        NEW.motivo, m.referencia, m.precio_unitario, m.costo_unitario, 0, 'ANULA:' || NEW.registro_key
      FROM movimientos_stock m JOIN inventario i ON i.id = m.inventario_id WHERE m.id = NEW.movimiento_id;
  END`,
];
