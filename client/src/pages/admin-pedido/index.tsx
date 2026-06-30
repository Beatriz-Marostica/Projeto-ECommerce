import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { useNavigate, useSearchParams } from "react-router-dom";

import OrderService from "@/services/pedido-service";
import type { IOrder, StatusPedido } from "@/commons/types";

const statusOptions: { label: string; value: StatusPedido }[] = [
  { label: "Aguardando pagamento", value: "AGUARDANDO_PAGAMENTO" },
  { label: "Pago", value: "PAGO" },
  { label: "Cancelado", value: "CANCELADO" },
  { label: "Em transporte", value: "EM_TRANSPORTE" },
  { label: "Concluído", value: "CONCLUIDO" },
];

const formatStatus = (status?: StatusPedido) => {
  const labels: Record<StatusPedido, string> = {
    AGUARDANDO_PAGAMENTO: "Aguardando pagamento",
    PAGO: "Pago",
    CANCELADO: "Cancelado",
    EM_TRANSPORTE: "Em transporte",
    CONCLUIDO: "Concluído",
  };

  return status ? labels[status] : "";
};

const getValidStatus = (status: string | null): StatusPedido | undefined => {
  const option = statusOptions.find((item) => item.value === status);

  return option?.value;
};

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<
    StatusPedido | undefined
  >();
  const [clienteFiltro, setClienteFiltro] = useState("");
  const [dataFiltro, setDataFiltro] = useState("");

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { findAllByFilters } = OrderService;

  const loadOrders = async (
    status = selectedStatus,
    cliente = clienteFiltro,
    data = dataFiltro,
  ) => {
    const response = await findAllByFilters({
      status,
      cliente,
      data,
    });

    if (response.success && response.status === 200) {
      setOrders(Array.isArray(response.data) ? response.data : []);
    } else {
      setOrders([]);
    }
  };

  useEffect(() => {
    const statusUrl = getValidStatus(searchParams.get("status"));

    setSelectedStatus(statusUrl);
    loadOrders(statusUrl, clienteFiltro, dataFiltro);
  }, [searchParams]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (selectedStatus) {
      params.set("status", selectedStatus);
    }

    const currentStatusParam = searchParams.get("status") ?? "";
    const newStatusParam = selectedStatus ?? "";

    if (currentStatusParam !== newStatusParam) {
      setSearchParams(params);
    } else {
      loadOrders(selectedStatus, clienteFiltro, dataFiltro);
    }
  };

  const handleClearFilters = () => {
    setSelectedStatus(undefined);
    setClienteFiltro("");
    setDataFiltro("");
    setSearchParams({});

    loadOrders(undefined, "", "");
  };

  const dateTemplate = (rowData: IOrder) => {
    if (!rowData.data) return "";

    const data = new Date(rowData.data);

    if (Number.isNaN(data.getTime())) {
      return rowData.data;
    }

    return data.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const clienteTemplate = (rowData: IOrder) => {
    return (
      rowData.user?.displayName ??
      rowData.user?.username ??
      "Cliente não informado"
    );
  };

  const statusTemplate = (rowData: IOrder) => {
    return formatStatus(rowData.status);
  };

  const actionsTemplate = (rowData: IOrder) => {
    return (
      <Button
        label="Detalhes"
        icon="pi pi-eye"
        className="p-button-sm p-button-outlined"
        onClick={() => navigate(`/admin/orders/${rowData.id}`)}
      />
    );
  };

  return (
    <div className="card">
      <h2 className="text-xl mb-3">Administração de Pedidos</h2>

      <div className="grid mb-3">
        <div className="col-12 md:col-3">
          <Dropdown
            value={selectedStatus}
            options={statusOptions}
            onChange={(e) => setSelectedStatus(e.value)}
            placeholder="Filtrar por status"
            showClear
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-3">
          <InputText
            value={clienteFiltro}
            onChange={(e) => setClienteFiltro(e.target.value)}
            placeholder="Filtrar por cliente"
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-3">
          <input
            type="date"
            value={dataFiltro}
            onChange={(e) => setDataFiltro(e.target.value)}
            className="p-inputtext p-component w-full"
          />
        </div>

        <div className="col-12 md:col-3 flex gap-2">
          <Button
            label="Buscar"
            icon="pi pi-search"
            className="w-full"
            onClick={handleSearch}
          />

          <Button
            icon="pi pi-filter-slash"
            className="p-button-outlined"
            onClick={handleClearFilters}
            tooltip="Limpar filtros"
          />
        </div>
      </div>

      <DataTable
        value={orders}
        stripedRows
        paginator
        rows={10}
        emptyMessage="Nenhum pedido encontrado."
      >
        <Column field="id" header="ID" style={{ width: "8%" }} />
        <Column header="Cliente" body={clienteTemplate} />
        <Column field="data" header="Data" body={dateTemplate} />
        <Column header="Status" body={statusTemplate} />
        <Column
          header="Detalhes"
          body={actionsTemplate}
          style={{ width: "12%" }}
        />
      </DataTable>
    </div>
  );
};