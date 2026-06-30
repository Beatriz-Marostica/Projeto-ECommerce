import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";
import { useNavigate } from "react-router-dom";
import {
  getItems,
  updateQty,
  removeItem,
  clearCart,
  cartTotals,
  type CartItem,
} from "@/services/carr-service.ts";

import './Cart.css';

const fmt = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const isUserLoggedIn = () => {
  const authData = localStorage.getItem("auth");
  if (!authData) return false;

  try {
    const parsed = JSON.parse(authData);
    return !!parsed && !!parsed.token;
  } catch {
    return false;
  }
};

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setItems(getItems());
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cart") setItems(getItems());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const baseTotals = useMemo(() => cartTotals(items), [items]);
  const subtotal = baseTotals.subtotal;
  const total = useMemo(() => subtotal, [subtotal]);

  const onChangeQty = (row: CartItem, v?: number) => {
    updateQty(row.id, Number(v || 1));
    setItems(getItems());
  };

  const onRemove = (row: CartItem) => {
    removeItem(row.id);
    setItems(getItems());
    toast.current?.show({
      severity: "info",
      summary: "Carrinho",
      detail: "Item removido",
      life: 1800,
    });
  };

  const onClear = () => {
    clearCart();
    setItems([]);
    toast.current?.show({
      severity: "info",
      summary: "Carrinho",
      detail: "Carrinho limpo",
      life: 1800,
    });
  };

  const imageTemplate = (row: CartItem) => (
    <img
      src={
        row.imageUrl ||
        "https://i.pinimg.com/736x/03/28/99/0328997a34d4ddd2fb0e81685601a92c.jpg"
      }
      alt={row.name}
      className="h-12 w-12 rounded-lg object-cover ring-1 ring-black/10"
      onError={(e) => {
        e.currentTarget.src =
          "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3C/svg%3E";
      }}
      loading="lazy"
    />
  );

  const nameTemplate = (row: CartItem) => (
    <div className="font-medium text-gray-900">{row.name}</div>
  );

  const priceTemplate = (row: CartItem) => <span>{fmt(row.price)}</span>;

  const qtyTemplate = (row: CartItem) => (
    <InputNumber
      value={row.quantity}
      onValueChange={(e) => onChangeQty(row, Number(e.value))}
      min={1}
      max={9999}
      showButtons
      buttonLayout="horizontal"
      decrementButtonClassName="p-button-secondary"
      incrementButtonClassName="p-button-secondary"
      incrementButtonIcon="pi pi-plus"
      decrementButtonIcon="pi pi-minus"
      inputClassName="product-detail-inputnumber text-center"
    />
  );

  const totalLineTemplate = (row: CartItem) => (
    <span>{fmt(row.price * row.quantity)}</span>
  );

  const removeTemplate = (row: CartItem) => (
    <Button
      icon="pi pi-trash"
      className="p-button-text p-button-danger"
      onClick={() => onRemove(row)}
      aria-label={`Remover ${row.name}`}
    />
  );

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.current?.show({
        severity: "warn",
        summary: "Carrinho",
        detail: "Seu carrinho está vazio",
        life: 2200,
      });
      return;
    }

    if (!isUserLoggedIn()) {
      toast.current?.show({
        severity: "warn",
        summary: "Login necessário",
        detail: "Para finalizar a compra, faça login na sua conta",
        life: 2500,
      });

      navigate("/login", { state: { from: "/checkout" } });
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="cart-page-container mx-auto px-4 pt-8">
      <Toast ref={toast} />

      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Carrinho De Compras</h1>
      </div>

      <div className="cart-page-grid">
        <div className="cart-page-products">
          <DataTable
            value={items}
            emptyMessage="Seu carrinho está vazio."
            responsiveLayout="scroll"
            rowHover
          >
            <Column header="Imagem" body={imageTemplate} style={{ width: "6rem" }} />
            <Column header="Produto" body={nameTemplate} />
            <Column header="Preço" body={priceTemplate} style={{ width: "9rem" }} />
            <Column header="Qtde" body={qtyTemplate} style={{ width: "12rem" }} />
            <Column header="Total" body={totalLineTemplate} style={{ width: "9rem" }} />
            <Column body={removeTemplate} style={{ width: "6rem" }} />
          </DataTable>
        </div>

        <div className="cart-page-totals">
          <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between py-1">
              <span className="text-gray-600">Subtotal: </span>
              <span className="font-medium">{fmt(subtotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-black/10 pt-3">
              <span className="text-lg font-semibold">Total: </span>
              <span className="text-lg font-bold">{fmt(total)}</span>
            </div>

            <Button
              label="Finalizar compra"
              icon="pi pi-credit-card"
              className="cart-page-button mt-4"
              onClick={handleCheckout}
              disabled={items.length === 0}
            />
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <Button
              label="Continuar comprando"
              className="p-button-text"
              icon="pi pi-arrow-left"
              onClick={() => navigate("/products")}
            />
            <Button
              label="Limpar carrinho"
              className="p-button-text p-button-danger"
              icon="pi pi-times"
              onClick={onClear}
              disabled={items.length === 0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
