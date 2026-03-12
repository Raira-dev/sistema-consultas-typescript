import { Medico } from "./medico";
import { Paciente } from "/workspaces/sistema-consultas-typescript/src/types/src/types/paciente.ts";
import { StatusConsulta } from "/workspaces/sistema-consultas-typescript/src/types/src/types/statusConsulta.ts";
export interface Consulta {
  id: number;
  medico: Medico;
  paciente: Paciente;
  data: Date;
  valor: number;
  status: StatusConsulta;
  observacoes?: string;
}