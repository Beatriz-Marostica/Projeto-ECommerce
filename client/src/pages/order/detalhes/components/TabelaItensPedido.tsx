import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import type { IOrderItens } from "@/commons/types";
import { formatarMoeda } from "../utils/pedido-formatters";

type Props = {
  itens: IOrderItens[];
  carregando: boolean;
};

export const TabelaItensPedido = ({ itens, carregando }: Props) => {
  const imagemTemplate = (item: IOrderItens) => {
    const src = item.produto?.urlImagem;

    if (!src) {
      return null;
    }

    return (
      <img
        src={src}
        alt={item.produto?.nome ?? "Produto"}
        className="detalhesPedidoItemImage"
      />
    );
  };

  const precoTemplate = (item: IOrderItens) => {
    return formatarMoeda(item.preco ?? 0);
  };

  const totalTemplate = (item: IOrderItens) => {
    const preco = item.preco ?? 0;

    return formatarMoeda(preco * item.quantidade);
  };

  return (
    <>
      <h3 className="detalhesPedidoSectionTitle">Itens do pedido</h3>

      <DataTable
        value={itens}
        loading={carregando}
        stripedRows
        emptyMessage="Nenhum item encontrado para este pedido."
        className="detalhesPedidoItemsTable"
      >
        <Column header="Imagem" body={imagemTemplate} style={{ width: "6rem" }} />

        <Column
          header="Produto"
          body={(item: IOrderItens) => item.produto?.nome}
        />

        <Column header="Preço" body={precoTemplate} style={{ width: "10rem" }} />

        <Column
          header="Quantidade"
          field="quantidade"
          style={{ width: "8rem" }}
        />

        <Column header="Total" body={totalTemplate} style={{ width: "10rem" }} />
      </DataTable>
    </>
  );
};
