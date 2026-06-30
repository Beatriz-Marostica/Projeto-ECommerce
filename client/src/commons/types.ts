export interface IUserRegister {
  displayName: string;
  username: string;
  email: string;
  password: string;
}

export interface IResponse<T = any> {
  status?: number;
  success?: boolean;
  message?: string;
  data?: T;
}

export interface IUserLogin {
  username: string;
  password: string;
}

export interface Authorities {
  authority: string;
}

export interface AuthenticatedUser {
  id: number;
  displayName: string;
  username: string;
  email: string;
  authorities: Authorities[];
}

export interface AuthenticationResponse {
  token: string;
  user: AuthenticatedUser;
}

export interface ICategory {
  id?: number;
  nome: string;
}

export interface IProduct {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: ICategory;
  urlImagem?: string;
  contentType?: string;
}

export type StatusPedido =
  | "AGUARDANDO_PAGAMENTO"
  | "PAGO"
  | "CANCELADO"
  | "EM_TRANSPORTE"
  | "CONCLUIDO";

export interface IOrder {
  id?: number;
  data?: string;
  user?: any;
  pedidoItens: IOrderItens[];
  frete?: number;
  total?: number;
  status?: StatusPedido;
}

export interface IOrderItens {
  id?: number;
  produto: { id: number; nome: string; urlImagem: string };
  preco: number;
  quantidade: number;
}

export interface IAddress {
  id?: number;
  user: AuthenticatedUser;
  logradouro: string;
  complemento: string;
  cep: string;
  bairro: string;
  cidade: string;
  estado: string;
  numero: string;
}

export type TipoPedidoDocumento = "DOCUMENTO" | "NOTA_FISCAL";

export interface IPedidoDocumento {
  id: number;
  pedidoId: number;
  nomeOriginal: string;
  contentType: string;
  tamanho: number;
  dataUpload: string;
  tipo?: TipoPedidoDocumento;
}

export interface TotalPedidosStatus {
  aguardandoPagamento: number;
  pago: number;
  cancelado: number;
  emTransporte: number;
  concluido: number;
}

export interface IUserAdmin {
  id: number;
  displayName: string;
  username: string;
  email: string;
  ativo: boolean;
  authorities: Authorities[];
}

export interface IAuthority {
  id: number;
  authority: string;
}
