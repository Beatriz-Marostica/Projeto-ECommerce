import { Button } from "primereact/button";

import type { IOrder } from "@/commons/types";

type Props = {
  pedido: IOrder | null;
  onVoltar: () => void;
};

export const CabecalhoPedido = ({ pedido, onVoltar }: Props) => {
  return (
    <div className="detalhesPedidoHeader">
      <h2 className="detalhesPedidoTitle">
        Detalhes do Pedido {pedido?.id ? `#${pedido.id}` : ""}
      </h2>

      <Button
        label="Voltar"
        icon="pi pi-arrow-left"
        className="p-button-text"
        onClick={onVoltar}
      />
    </div>
  );
};
