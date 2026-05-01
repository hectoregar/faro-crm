import { obtenerReglasComerciales, guardarReglasComerciales } from "./reglasComercialesService";

describe("reglasComercialesService", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test("devuelve la configuración por defecto cuando no existe una previa", () => {
        const resultado = obtenerReglasComerciales();

        expect(resultado.ok).toBe(true);
        expect(resultado.datos.diasRecontactoPerdida).toBe(15);
        expect(resultado.datos.fechaActualizacion).toBeTruthy();
    });

    test("guarda una única configuración y la actualiza en localStorage", () => {
        const resultado = guardarReglasComerciales("30");

        expect(resultado.ok).toBe(true);
        expect(resultado.datos.diasRecontactoPerdida).toBe(30);

        const almacenado = JSON.parse(localStorage.getItem("reglas-comerciales-prod"));
        expect(almacenado).toEqual(resultado.datos);
    });
});
