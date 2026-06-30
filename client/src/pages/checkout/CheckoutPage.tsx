import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useNavigate } from "react-router-dom";

import {
  getItems,
  cartTotals,
  clearCart,
  type CartItem,
} from "@/services/carr-service";

import OrderService from "@/services/pedido-service";
import EnderecoService from "@/services/endereco-service";
import type { IOrder, IAddress } from "@/commons/types";
import OrderItemsTable from "./OrderitemsTable";
import PaymentSection from "./PaymentSection";
import ShippingSection from "./ShippingSection"; 
import "./CheckoutPage.css";

type Address = IAddress;

const ADDRESS_STORAGE_KEY = "selectedAddress";

const fmt = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type FormaPagamento = "pix" | "cartao" | "boleto" | null;

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [address, setAddress] = useState<Address | null>(null);
  const [userAddresses, setUserAddresses] = useState<Address[]>([]);
  const [addressesLoaded, setAddressesLoaded] = useState(false);
  const [freteManual, setFreteManual] = useState<number | null>(null);
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>("pix");
  const [loading, setLoading] = useState(false);
  const [cepErro, setCepErro] = useState(false);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setItems(getItems());
  }, []);

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const res = await EnderecoService.findAll();
        if (res.success) {
          setUserAddresses((res.data as Address[]) ?? []);
        } else if (res.status === 404) {
          setUserAddresses([]);
        } else {
          console.error("Erro ao carregar endereços", res.message);
          setUserAddresses([]);
        }
      } catch (err) {
        console.error("Erro ao carregar endereços", err);
        setUserAddresses([]);
      } finally {
        setAddressesLoaded(true);
      }
    };
    loadAddresses();
  }, []);

  useEffect(() => {
    if (!addressesLoaded) {
      return;
    }

    const raw = localStorage.getItem(ADDRESS_STORAGE_KEY);

    if (!raw) {
      setAddress(null);
      return;
    }

    try {
      const saved = JSON.parse(raw) as Address;

      if (userAddresses.length === 0) {
        localStorage.removeItem(ADDRESS_STORAGE_KEY);
        setAddress(null);
        return;
      }

      const existe = userAddresses.some(
        x => String(x.id) === String(saved.id)
      );

      if (existe) {
        setAddress(saved);
      } else {
        localStorage.removeItem(ADDRESS_STORAGE_KEY);
        setAddress(null);
      }
    } catch {
      localStorage.removeItem(ADDRESS_STORAGE_KEY);
      setAddress(null);
    }
  }, [userAddresses, addressesLoaded]);
  
  const baseTotals = useMemo(() => cartTotals(items), [items]);
  const subtotal = baseTotals.subtotal;
  const frete = freteManual ?? baseTotals.freight ?? 0;
  const total = useMemo(() => subtotal + frete, [subtotal, frete]);
  
  const formatAddress = (a: Address) => {
    const linha1 =
      (a.logradouro?.trim() ?? "") +
      (a.numero ? `, ${a.numero}` : "") +
      (a.complemento ? `, ${a.complemento}` : "");

    const linha2Local = [a.bairro, a.cidade, a.estado]
      .map(v => (v ? String(v).trim() : ""))
      .filter(v => v !== "")
      .join(" • ");

    const cepStr = a.cep && a.cep.trim() ? `CEP ${a.cep}` : "";

    const linha2 = [linha2Local, cepStr]
      .filter(v => v !== "")
      .join(" • ");

    return { linha1, linha2 };
  };

  const goToAddressList = () => {
    navigate("/enderecos", { state: { from: "checkout" } });
  };


  const confirmarPedido = async () => {
    if (!address) {
      toast.current?.show({
        severity: "warn",
        summary: "Endereço",
        detail: "Selecione um endereço de entrega antes de confirmar",
        life: 2200,
      });
      return;
    }
    
    if (freteManual === null) {
      setCepErro(true);
      toast.current?.show({
        severity: "warn",
        summary: "Frete",
        detail: "Calcule o frete antes de confirmar o pedido",
        life: 2200,
      });
      return;
    }
    if (!formaPagamento) {
      toast.current?.show({
        severity: "warn",
        summary: "Pagamento",
        detail: "Selecione uma forma de pagamento",
        life: 2200,
      });
      return;
    }
    if (items.length === 0) {
      toast.current?.show({
        severity: "warn",
        summary: "Carrinho",
        detail: "Seu carrinho está vazio",
        life: 2200,
      });
      return;
    }

    const pedido: IOrder = {
      pedidoItens: items.map(it => ({
        produto: { id: it.id as number },
        quantidade: it.quantity,
      })),
    } as IOrder;

    try {
      setLoading(true);

      const result = await OrderService.saveOrder(pedido);

      if (!result || !result.id) {
        throw new Error("Erro ao salvar pedido");
      }

      clearCart();
      setItems([]);

      navigate("/orders", {
        state: {
          toast: {
            severity: "success",
            summary: "Pedido",
            detail: "Pedido realizado com sucesso",
            life: 3000,
          },
        },
      });
    } catch (error) {
      console.error(error);
      toast.current?.show({
        severity: "error",
        summary: "Pedido",
        detail: "Ocorreu um erro ao salvar o pedido",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <Toast ref={toast} />

      <div className="checkout-header">
        <h1>Finalizar a Compra:</h1>
      </div>

      <div className="checkout-content">
        <div className="checkout-left">
          <OrderItemsTable items={items} fmt={fmt} />
        </div>

        <div className="checkout-right">
          <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <i className="pi pi-map-marker text-xl text-gray-700" />
              <span className="text-base font-semibold">
                Endereço de entrega
              </span>
            </div>

            {address ? (
              <div className="mb-3 text-sm text-gray-700">
                {(() => {
                  const f = formatAddress(address);
                  return (
                    <>
                      {f.linha1 && <div>{f.linha1}</div>}
                      {f.linha2 && (
                        <div className="text-gray-600">{f.linha2}</div>
                      )}
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="mb-3 text-sm text-gray-600">
                Selecione um endereço para continuar.
              </div>
            )}

            <div className="flex justify-end">
              <Button
                label={address ? "Trocar endereço" : "Adicionar endereço"}
                icon="pi pi-list"
                className="p-button-text"
                onClick={goToAddressList}
              />
            </div>
          </div>

          <ShippingSection
            items={items}
            address={address}
            setAddress={setAddress}
            toastRef={toast}
            baseTotals={baseTotals}
            cepErro={cepErro}
            setCepErro={setCepErro}
            freteManual={freteManual}
            setFreteManual={setFreteManual}
            fmt={fmt}
            total={total}
            frete={frete}
          />

          <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm checkout-payment-card">
            <PaymentSection
              formaPagamento={formaPagamento}
              onChangeFormaPagamento={setFormaPagamento}
            />

            <Button
              label="Confirmar pedido"
              icon="pi pi-check"
              className="mt-4 w-full p-button-success"
              onClick={confirmarPedido}
              disabled={items.length === 0 || loading}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}