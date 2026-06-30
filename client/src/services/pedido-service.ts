import type {
  IOrder,
  IPedidoDocumento,
  IResponse,
  StatusPedido,
  TotalPedidosStatus,
} from "@/commons/types";

import { api } from "@/lib/axios";

const orderURL = "/pedidos";

type PedidoFilter = {
  status?: StatusPedido;
  cliente?: string;
  data?: string;
};

const saveOrder = async (order: IOrder): Promise<any> => {
  try {
    const response = await api.post(`${orderURL}`, order);
    return response.data;
  } catch (err: any) {
    return err.response;
  }
};

const findRequestsByUser = async (): Promise<any> => {
  let response;

  try {
    response = await api.get(`${orderURL}/list`);
  } catch (err: any) {
    response = err.response;
  }

  return response;
};

const findAll = async (): Promise<IResponse<IOrder[]>> => {
  let response = {} as IResponse<IOrder[]>;

  try {
    const data = await api.get(orderURL);

    response = {
      status: 200,
      success: true,
      message: "Lista de pedidos carregada com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar a lista de pedidos",
      data: err.response?.data,
    };
  }

  return response;
};

const findById = async (id: number): Promise<IResponse<IOrder>> => {
  let response = {} as IResponse<IOrder>;

  try {
    const data = await api.get(`${orderURL}/${id}`);

    response = {
      status: 200,
      success: true,
      message: "Pedido carregado com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar o pedido",
      data: err.response?.data,
    };
  }

  return response;
};

const findAllByFilters = async (
  filters: PedidoFilter,
): Promise<IResponse<IOrder[]>> => {
  let response = {} as IResponse<IOrder[]>;

  try {
    const params: any = {};

    if (filters.status) {
      params.status = filters.status;
    }

    if (filters.cliente && filters.cliente.trim() !== "") {
      params.cliente = filters.cliente.trim();
    }

    if (filters.data) {
      params.data = filters.data;
    }

    const data = await api.get(`${orderURL}/filtro`, { params });

    response = {
      status: 200,
      success: true,
      message: "Lista de pedidos carregada com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar a lista de pedidos",
      data: err.response?.data,
    };
  }

  return response;
};

const findAllByStatus = async (
  status?: StatusPedido,
): Promise<IResponse<IOrder[]>> => {
  return findAllByFilters({ status });
};

const updateStatus = async (
  id: number,
  status: StatusPedido,
): Promise<IResponse<IOrder>> => {
  let response = {} as IResponse<IOrder>;

  try {
    const data = await api.put(`${orderURL}/${id}/status`, { status });

    response = {
      status: 200,
      success: true,
      message: "Status atualizado com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao atualizar status do pedido",
      data: err.response?.data,
    };
  }

  return response;
};

const sendToTransportation = async (
  id: number,
  file: File,
): Promise<IResponse<IOrder>> => {
  let response = {} as IResponse<IOrder>;

  const formData = new FormData();
  formData.append("arquivo", file);

  try {
    const data = await api.put(`${orderURL}/${id}/enviar-transporte`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    response = {
      status: 200,
      success: true,
      message: "Pedido enviado para transporte com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao enviar pedido para transporte",
      data: err.response?.data,
    };
  }

  return response;
};

const getTotalByStatus = async (): Promise<IResponse<TotalPedidosStatus>> => {
  let response = {} as IResponse<TotalPedidosStatus>;

  try {
    const data = await api.get(`${orderURL}/total-status`);

    response = {
      status: 200,
      success: true,
      message: "Totalizadores carregados com sucesso!",
      data: data.data as TotalPedidosStatus,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar os totalizadores dos pedidos",
      data: err.response?.data,
    };
  }

  return response;
};

const listDocuments = async (
  orderId: number,
): Promise<IResponse<IPedidoDocumento[]>> => {
  let response = {} as IResponse<IPedidoDocumento[]>;

  try {
    const data = await api.get(`${orderURL}/${orderId}/documentos`);

    response = {
      status: 200,
      success: true,
      message: "Anexos carregados com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar os anexos do pedido",
      data: err.response?.data,
    };
  }

  return response;
};

const uploadDocument = async (
  orderId: number,
  file: File,
): Promise<IResponse<IPedidoDocumento>> => {
  let response = {} as IResponse<IPedidoDocumento>;

  const formData = new FormData();
  formData.append("arquivo", file);

  try {
    const data = await api.post(`${orderURL}/${orderId}/documentos`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    response = {
      status: 200,
      success: true,
      message: "Documento anexado com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao anexar documento ao pedido",
      data: err.response?.data,
    };
  }

  return response;
};

const downloadDocument = async (
  documentId: number,
): Promise<IResponse<Blob>> => {
  let response = {} as IResponse<Blob>;

  try {
    const data = await api.get(
      `${orderURL}/documentos/${documentId}/download`,
      {
        responseType: "blob",
      },
    );

    response = {
      status: 200,
      success: true,
      message: "Documento carregado com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao baixar o documento",
      data: err.response?.data,
    };
  }

  return response;
};

const OrderService = {
  saveOrder,
  findRequestsByUser,
  findAll,
  findById,
  findAllByFilters,
  findAllByStatus,
  updateStatus,
  sendToTransportation,
  getTotalByStatus,
  listDocuments,
  uploadDocument,
  downloadDocument,
};

export default OrderService;
