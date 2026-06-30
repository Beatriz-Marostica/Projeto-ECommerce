import { useState, Dispatch, SetStateAction, RefObject } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";

import type { CartItem } from "@/services/carr-service";
import type { IAddress } from "@/commons/types";

type Address = IAddress;
const ADDRESS_STORAGE_KEY = "selectedAddress";

type ShippingSectionProps = {
  items: CartItem[];
  address: Address | null;
  setAddress: Dispatch<SetStateAction<Address | null>>;
  toastRef: RefObject<Toast | null>;
  baseTotals: { subtotal: number; freight?: number | undefined };
  cepErro: boolean;
  setCepErro: Dispatch<SetStateAction<boolean>>;
  freteManual: number | null;
  setFreteManual: Dispatch<SetStateAction<number | null>>;
  fmt: (v: number) => string;
  total: number;
  frete: number;
};

export default function ShippingSection({
  items,
  address,
  setAddress,
  toastRef,
  baseTotals,
  cepErro,
  setCepErro,
  freteManual,
  setFreteManual,
  fmt,
  total,
  frete,
}: ShippingSectionProps) {
  const [cep, setCep] = useState<string>(address?.cep ?? "");
  const [enderecoCep, setEnderecoCep] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const validarCep = (value: string) => {
    const ok = /^\d{5}-?\d{3}$/.test(value);
    setCepErro(!ok);
    return ok;
  };

  const buscarCep = () => {
    const valorCep = address?.cep || cep;
    if (!validarCep(valorCep)) {
      toastRef.current?.show({
        severity: "warn",
        summary: "CEP",
        detail: "CEP inválido. Use 00000-000",
        life: 2200,
      });
      return;
    }
    setEnderecoCep("Rua Exemplo 123, Centro, Cidade UF");
    toastRef.current?.show({
      severity: "success",
      summary: "CEP",
      detail: "Endereço localizado",
      life: 1800,
    });
  };

  const calcularFrete = async () => {
    const cepBase = address?.cep || cep;
    if (!validarCep(cepBase)) {
      toastRef.current?.show({
        severity: "warn",
        summary: "Frete",
        detail: "Informe um CEP válido para cálculo",
        life: 2200,
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:9090/api/frete/cotar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cepDestino: cepBase,
          itens: items.map(it => ({
            id: it.id,
            quantidade: it.quantity,
          })),
        }),
      });

      const rawText = await response.text();
      console.log("HTTP frete status", response.status);
      console.log("HTTP frete body", rawText);

      if (!response.ok) {
        throw new Error(
          `Erro ao calcular frete, status ${response.status}, body: ${rawText}`
        );
      }

      const data = rawText ? JSON.parse(rawText) : null;
      console.log("JSON frete", data);

      const opcoes = data?.opcoes ?? data?.options ?? data?.fretes ?? [];
      const melhorOpcao = opcoes[0];

      if (!melhorOpcao) {
        throw new Error("Nenhuma opção de frete disponível");
      }

      setFreteManual(Number(melhorOpcao.valor));
      setCepErro(false);

      toastRef.current?.show({
        severity: "info",
        summary: "Frete",
        detail: `Frete calculado para ${cepBase}: ${fmt(melhorOpcao.valor)}`,
        life: 1800,
      });
    } catch (err) {
      console.error("Erro no cálculo de frete", err);
      toastRef.current?.show({
        severity: "error",
        summary: "Frete",
        detail: "Não foi possível calcular o frete",
        life: 2500,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="mb-3">
        <label className="mb-1 block text-sm text-gray-700">
          CEP para cálculo do frete
        </label>
        <div className="flex gap-2">
          <InputText
            value={address?.cep ?? cep}
            onChange={e => {
              setCepErro(false);
              if (address) {
                const a = { ...address, cep: e.target.value };
                setAddress(a);
                localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(a));
              } else {
                setCep(e.target.value);
              }
            }}
            placeholder="00000-000"
            className={`w-full ${cepErro ? "checkout-cep-error" : ""}`}
            maxLength={9}
            disabled={loading}
          />
          <Button
            icon="pi pi-search"
            className="p-button-outlined"
            onClick={buscarCep}
            aria-label="Buscar CEP"
            disabled={loading}
          />
        </div>
        {enderecoCep && (
          <p className="mt-1 text-xs text-gray-600">{enderecoCep}</p>
        )}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Button
            label="Calcular Frete"
            icon="pi pi-truck"
            onClick={calcularFrete}
            className="w-full"
            disabled={items.length === 0 || loading}
            loading={loading}
          />
        </div>
      </div>

      <div className="my-3 border-t border-black/10" />

      <div className="flex items-center justify-between py-1">
        <span className="text-gray-600">Subtotal</span>
        <span className="font-medium">{fmt(baseTotals.subtotal)}</span>
      </div>
      <div className="flex items-center justify-between py-1">
        <span className="text-gray-600">Frete</span>
        <span className="font-medium">
          {freteManual !== null
            ? fmt(frete)
            : fmt(baseTotals.freight ?? 0)}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-black/10 pt-3">
        <span className="text-lg font-semibold">Total</span>
        <span className="text-lg font-bold">{fmt(total)}</span>
      </div>
    </div>
  );
}