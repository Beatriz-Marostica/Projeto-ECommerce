import { useEffect, useRef, useState } from "react";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";
import { ProgressSpinner } from "primereact/progressspinner";
import { useNavigate } from "react-router-dom";

import type { StatusPedido, TotalPedidosStatus } from "@/commons/types";
import OrderService from "@/services/pedido-service";

const initialTotals: TotalPedidosStatus = {
  aguardandoPagamento: 0,
  pago: 0,
  cancelado: 0,
  emTransporte: 0,
  concluido: 0,
};

type TotalCard = {
  title: string;
  value: number;
  icon: string;
  status: StatusPedido;
};

const totalCards = (totals: TotalPedidosStatus): TotalCard[] => [
  {
    title: "Aguardando pagamento",
    value: totals.aguardandoPagamento,
    icon: "pi pi-clock",
    status: "AGUARDANDO_PAGAMENTO",
  },
  {
    title: "Pago",
    value: totals.pago,
    icon: "pi pi-check-circle",
    status: "PAGO",
  },
  {
    title: "Cancelado",
    value: totals.cancelado,
    icon: "pi pi-times-circle",
    status: "CANCELADO",
  },
  {
    title: "Em transporte",
    value: totals.emTransporte,
    icon: "pi pi-truck",
    status: "EM_TRANSPORTE",
  },
  {
    title: "Concluído",
    value: totals.concluido,
    icon: "pi pi-verified",
    status: "CONCLUIDO",
  },
];

export const AdminDashboardPage = () => {
  const [totals, setTotals] = useState<TotalPedidosStatus>(initialTotals);
  const [loading, setLoading] = useState(false);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  const { getTotalByStatus } = OrderService;

  useEffect(() => {
    loadTotals();
  }, []);

  const loadTotals = async () => {
    setLoading(true);

    const response = await getTotalByStatus();

    if (response.success && response.status === 200) {
      setTotals(response.data as TotalPedidosStatus);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível carregar os totalizadores dos pedidos.",
        life: 3000,
      });
    }

    setLoading(false);
  };

  const handleCardClick = (status: StatusPedido) => {
    navigate(`/admin/orders?status=${status}`);
  };

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    status: StatusPedido,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick(status);
    }
  };

  return (
    <div className="p-4" style={{ marginTop: "90px" }}>
      <Toast ref={toast} />

      <Card title="Painel Administrativo">
        <p className="mt-0 mb-4 text-600">Resumo dos pedidos por status.</p>

        {loading ? (
          <div className="flex justify-content-center p-5">
            <ProgressSpinner />
          </div>
        ) : (
          <div className="grid">
            {totalCards(totals).map((item) => (
              <div
                key={item.title}
                className="col-12 sm:col-6 lg:col-4 xl:col-3"
              >
                <div
                  role="button"
                  tabIndex={0}
                  className="h-full"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleCardClick(item.status)}
                  onKeyDown={(event) => handleCardKeyDown(event, item.status)}
                  title={`Ver pedidos com status: ${item.title}`}
                >
                  <Card className="h-full shadow-1">
                    <div className="flex justify-content-between align-items-center">
                      <div>
                        <span className="block text-600 mb-2">
                          {item.title}
                        </span>

                        <span className="text-3xl font-bold">
                          {item.value}
                        </span>

                        <small className="block text-500 mt-3">
                          Clique para visualizar
                        </small>
                      </div>

                      <i className={`${item.icon} text-3xl text-500`} />
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};