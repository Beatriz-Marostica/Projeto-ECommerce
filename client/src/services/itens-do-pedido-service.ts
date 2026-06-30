import { api } from "@/lib/axios";
import {IOrderItens } from "@/commons/types";

const orderItensURL = "/itensDoPedido";

const saveOrderItem = async (item: IOrderItens) => {
  const response = await api.post(`${orderItensURL}/add`, item);
  return response.data;
};

const listOrderItems = async (id: number): Promise<any> => {
  let response;
  try {
    response = await api.get(`${orderItensURL}/listarDetalhesDoPedido/${id}`);
  } catch (err: any) {
    response = err.response;
  }
  return response;
};

const OrderItensService = {
  listOrderItems,
  saveOrderItem,
};

export default OrderItensService;


