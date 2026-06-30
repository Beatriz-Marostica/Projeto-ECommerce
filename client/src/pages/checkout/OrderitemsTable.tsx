import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import type { CartItem } from "@/services/carr-service";

type OrderItemsTableProps = {
  items: CartItem[];
  fmt: (v: number) => string; 
};

const fmt = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function OrderItemsTable({ items }: OrderItemsTableProps) {
  const imageTemplate = (row: CartItem) => (
    <img
      src={
        row.imageUrl ||
        "https://i.pinimg.com/736x/03/28/99/0328997a34d4ddd2fb0e81685601a92c.jpg"
      }
      alt={row.name}
      className="h-12 w-12 rounded-lg object-cover ring-1 ring-black/10"
    />
  );

  const nameTemplate = (row: CartItem) => (
    <div className="font-medium text-gray-900">{row.name}</div>
  );

  const priceTemplate = (row: CartItem) => <span>{fmt(row.price)}</span>;

  const totalLineTemplate = (row: CartItem) => (
    <span>{fmt(row.price * row.quantity)}</span>
  );

  return (
    <div className="rounded-2xl border border-black/10 bg-white/60 p-4 backdrop-blur">
      <h2 className="mb-3 text-lg font-semibold">Itens do pedido</h2>
      <DataTable
        value={items}
        emptyMessage="Seu carrinho está vazio."
        responsiveLayout="scroll"
        rowHover
      >
        <Column
          header="Imagem"
          body={imageTemplate}
          style={{ width: "6rem" }}
        />
        <Column header="Produto" body={nameTemplate} />
        <Column
          header="Preço"
          body={priceTemplate}
          style={{ width: "9rem" }}
        />
        <Column
          header="Total"
          body={totalLineTemplate}
          style={{ width: "9rem" }}
        />
      </DataTable>
    </div>
  );
}