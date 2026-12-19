import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ROBO_SCHEMA } from "@/database/robo";

function fixture() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../../src/database/schema.sql", import.meta.url), "utf8"));
  ROBO_SCHEMA.forEach((sql) => db.exec(sql));
  db.exec(`INSERT INTO productos (id,nombre) VALUES (1,'Perfume');
    INSERT INTO inventario (id,producto_id,stock_actual) VALUES (1,1,3);
    INSERT INTO ventas (id,numero,medio_pago,total) VALUES (1,'V-1','GO_CUOTAS',1000);
    INSERT INTO venta_detalle (id,venta_id,inventario_id,cantidad,precio_unitario,subtotal) VALUES (1,1,1,10,100,1000);
    INSERT INTO movimientos_stock (id,inventario_id,tipo_movimiento,concepto,cantidad,stock_resultante,costo_unitario,importe_total,operacion_id)
    VALUES (1,1,'SALIDA','VENTA',10,3,40,1000,'V-1');`);
  return db;
}

describe("anulacion por robo atomica", () => {
  it("reclasifica 10 unidades como perdida sin alterar stock ni ingresos", () => {
    const db = fixture();
    try {
      db.exec(`INSERT INTO anulaciones_robo VALUES ('PROGRAMA:1',1,1,'Robo',CURRENT_TIMESTAMP)`);
      expect(db.prepare("SELECT stock_actual FROM inventario").get()).toMatchObject({ stock_actual: 3 });
      expect(db.prepare("SELECT estado FROM ventas").get()).toMatchObject({ estado: "ANULADA" });
      expect(db.prepare("SELECT concepto,cantidad,stock_resultante,importe_total,costo_unitario FROM movimientos_stock WHERE anulado_en IS NULL").all())
        .toEqual([expect.objectContaining({ concepto: "PERDIDA_FALTANTE", cantidad: 10, stock_resultante: 3, importe_total: 0, costo_unitario: 40 })]);
      expect(() => db.exec(`INSERT INTO anulaciones_robo VALUES ('PROGRAMA:1',1,1,'Robo',CURRENT_TIMESTAMP)`)).toThrow();
      expect(db.prepare("SELECT COUNT(*) AS total FROM movimientos_stock").get()).toMatchObject({ total: 2 });
    } finally { db.close(); }
  });

  it("anula movimiento Tiendanube sin tocar stock", () => {
    const db = fixture();
    try {
      db.exec(`INSERT INTO anulaciones_robo VALUES ('TIENDANUBE:1',NULL,1,'Robo',CURRENT_TIMESTAMP)`);
      expect(db.prepare("SELECT stock_actual FROM inventario").get()).toMatchObject({ stock_actual: 3 });
      expect(db.prepare("SELECT concepto FROM movimientos_stock WHERE anulado_en IS NULL").get()).toMatchObject({ concepto: "PERDIDA_FALTANTE" });
    } finally { db.close(); }
  });

  it("revierte todos los cambios si no se puede guardar la perdida", () => {
    const db = fixture();
    try {
      db.exec(`CREATE TRIGGER falla_perdida BEFORE INSERT ON movimientos_stock WHEN NEW.concepto='PERDIDA_FALTANTE' BEGIN SELECT RAISE(ABORT,'disco lleno'); END;`);
      expect(() => db.exec(`INSERT INTO anulaciones_robo VALUES ('PROGRAMA:1',1,1,'Robo',CURRENT_TIMESTAMP)`)).toThrow();
      expect(db.prepare("SELECT estado FROM ventas").get()).toMatchObject({ estado: "CONFIRMADA" });
      expect(db.prepare("SELECT anulada_en FROM venta_detalle").get()).toMatchObject({ anulada_en: null });
      expect(db.prepare("SELECT anulado_en FROM movimientos_stock").get()).toMatchObject({ anulado_en: null });
      expect(db.prepare("SELECT COUNT(*) AS total FROM anulaciones_robo").get()).toMatchObject({ total: 0 });
    } finally { db.close(); }
  });
});
