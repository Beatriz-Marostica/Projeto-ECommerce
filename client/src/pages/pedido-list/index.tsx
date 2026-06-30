import { useEffect, useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Toast } from "primereact/toast";
import OrderService from "@/services/pedido-service";
import { IOrder } from "@/commons/types";

type ToastState = {
  severity: "success" | "info" | "warn" | "error";
  summary: string;
  detail: string;
  life?: number;
};

const fmt = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });


const computeTotal = (order: IOrder): number => {
  const anyOrder = order as any;

  if (typeof anyOrder.total === "number") {
    return anyOrder.total;
  }

  const itens = anyOrder.pedidoItens ?? anyOrder.itens ?? [];
  if (!Array.isArray(itens) || itens.length === 0) {
    return 0;
  }

  return itens.reduce((acc: number, it: any) => {
    const preco = it.produto?.preco ?? it.preco ?? 0;
    const qtd = it.quantidade ?? it.qty ?? 0;
    return acc + preco * qtd;
  }, 0);
};

export const OrderListPage = () => {
  const [data, setData] = useState<IOrder[]>([]);
  const { findAll } = OrderService;
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useRef<Toast>(null);

  const toastState = (location.state as { toast?: ToastState } | null)?.toast;

  const toastShownRef = useRef(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (toastState && !toastShownRef.current) {
      toastShownRef.current = true;
      toast.current?.show(toastState);
    }
  }, [toastState]);

  const loadData = async () => {
    const response = await findAll();

    if (response.status === 200) {
      setData(Array.isArray(response.data) ? response.data : []);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível carregar a lista de pedidos.",
        life: 3000,
      });
    }
  };

  const handleViewDetails = (order: IOrder) => {
    navigate(`/orders/${order.id}`);
  };

  const dateTemplate = (rowData: IOrder) => {
    if (!rowData.data) return "";

    const d = new Date(rowData.data);
    if (Number.isNaN(d.getTime())) return rowData.data as unknown as string;

    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalTemplate = (rowData: IOrder) => {
    const total = computeTotal(rowData);
    if (!total) return "";
    return fmt(total);
  };

  const actionTemplate = (rowData: IOrder) => (
    <div className="flex gap-2">
      <Button
        icon="pi pi-eye"
        className="p-button-sm p-button-text"
        onClick={() => handleViewDetails(rowData)}
        tooltip="Ver Detalhes"
      />
    </div>
  );

  return (
    <div className="card">
      <Toast ref={toast} />
      <h2 className="text-xl mb-3">Lista de Pedidos</h2>
      <DataTable
        value={data}
        stripedRows
        emptyMessage="Nenhum pedido encontrado."
      >
        <Column field="id" header="ID" style={{ width: "10%" }} />
        <Column field="data" header="Data" body={dateTemplate} />
        <Column
          header="Total"
          body={totalTemplate}
          style={{ width: "15%"}}
        />
        <Column
          body={actionTemplate}
          header="Detalhes"
          style={{ width: "15%" }}
        />
      </DataTable>
    </div>
  );
};
