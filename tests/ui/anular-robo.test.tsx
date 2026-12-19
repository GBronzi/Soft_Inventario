// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ getVentasAnulablesMensual: vi.fn(), anularVentaPorRobo: vi.fn(), anularVentaRegistro: vi.fn(), push: vi.fn() }));
vi.mock("@/database/ventas", () => mocks);
vi.mock("@/api/tiendanube", () => ({ pushInventarioIdATiendanube: mocks.push }));
import { AnularVentasPanel } from "@/components/shared/AnularVentasPanel";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("anular por robo", () => {
  it("pide confirmacion, registra perdida y no envia cambios de stock a Tiendanube", async () => {
    mocks.getVentasAnulablesMensual.mockResolvedValueOnce([{ registroKey: "PROGRAMA:1", origen: "PROGRAMA", fecha: "2026-07-01", producto: "Perfume", cantidad: 10, stockActual: 3, subtotal: 1000, numero: "V-1" }]).mockResolvedValue([]);
    mocks.anularVentaPorRobo.mockResolvedValue({ inventarioId: 1, stockResultante: 3 });
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<AnularVentasPanel open porRobo onClose={() => {}} formatCurrency={String} />);
    fireEvent.click(await screen.findByRole("button", { name: "Anular por robo" }));
    await waitFor(() => expect(mocks.anularVentaPorRobo).toHaveBeenCalledWith("PROGRAMA:1", ""));
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining("SIN devolver ni descontar stock"));
    expect(mocks.anularVentaRegistro).not.toHaveBeenCalled();
    expect(mocks.push).not.toHaveBeenCalled();
    expect(await screen.findByText(/Perdida registrada; stock sin cambios/)).toBeTruthy();
  });
});
