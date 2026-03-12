import { Especialidade } from "/workspaces/sistema-consultas-typescript/src/types/src/types/especialidade.ts";
export interface Medico {
  id: number;
  nome: string;
  crm: string;
  especialidade: Especialidade;
  ativo: boolean;
}