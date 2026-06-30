import type { IOrder } from "@/commons/types";
import { formatarData, obterLabelStatus } from "../utils/pedido-formatters";

type Props = {
  pedido: IOrder;
};

export const InformacoesPedido = ({ pedido }: Props) => {
  return (
    <div className="detalhesPedidoInfoGrid">
      <p className="detalhesPedidoInfoItem">
        <span className="label">Data</span>
        <span className="value">{formatarData(pedido.data)}</span>
      </p>

      <p className="detalhesPedidoInfoItem">
        <span className="label">Status</span>
        <span className="value">{obterLabelStatus(pedido.status)}</span>
      </p>

      {pedido.user && (
        <p className="detalhesPedidoInfoItem">
          <span className="label">Cliente</span>
          <span className="value">
            {pedido.user.displayName ?? pedido.user.username}
          </span>
        </p>
      )}
    </div>
  );
};
