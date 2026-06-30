import type { IAddress, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const addressURL = "/enderecos";

const save = async (address: IAddress): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const { data } = await api.post(addressURL, address);
    response = {
      status: 200,
      success: true,
      message: "Endereço salvo com sucesso!",
      data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status ?? 500,
      success: false,
      message: "Falha ao salvar endereço",
      data: err.response?.data,
    };
  }
  return response;
};

const update = async (id: number, address: IAddress): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const { data } = await api.put(`${addressURL}/${id}`, address);
    response = {
      status: 200,
      success: true,
      message: "Endereço atualizado com sucesso!",
      data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status ?? 500,
      success: false,
      message: "Falha ao atualizar endereço",
      data: err.response?.data,
    };
  }
  return response;
};

const findAll = async (): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const { data } = await api.get(`${addressURL}/meus_enderecos`);
    response = {
      status: 200,
      success: true,
      message: "Lista de endereços carregada com sucesso!",
      data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status ?? 500,
      success: false,
      message: "Falha ao carregar a lista de endereços",
      data: err.response?.data,
    };
  }
  return response;
};

const remove = async (id: number): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const { data } = await api.delete(`${addressURL}/${id}`);
    response = {
      status: 200,
      success: true,
      message: "Endereço removido com sucesso!",
      data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status ?? 500,
      success: false,
      message: "Falha ao remover endereço",
      data: err.response?.data,
    };
  }
  return response;
};

const findById = async (id: number): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const { data } = await api.get(`${addressURL}/${id}`);
    response = {
      status: 200,
      success: true,
      message: "Endereço carregado com sucesso!",
      data,
    };
  } catch (err: any) {
    response = {
      status: err.response?.status ?? 500,
      success: false,
      message: "Falha ao carregar endereço",
      data: err.response?.data,
    };
  }
  return response;
};

const EnderecoService = {
  save,
  update,
  findAll,
  remove,
  findById,
};

export default EnderecoService;
