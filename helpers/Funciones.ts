import {Nivel} from "../models/Nivel"
import datos from "../datos.json";

export const NIVELES:Array<Nivel> = datos as Array<Nivel>;

export function getNivel(imc: number): Nivel {
  const nivel = NIVELES.find(
    (n) => imc >= n.extremoInferior && imc < n.extremoSuperior
  );
  if (!nivel) {
    throw new Error("No se encontró un nivel para el IMC: ${imc}");
  }

  return nivel;
}