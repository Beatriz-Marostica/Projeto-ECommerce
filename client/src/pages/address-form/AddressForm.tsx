import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import type { IAddress } from "@/commons/types";
import "./Address.css";

type Address = IAddress;

type AddressFormProps = {
  form: Address;
  onChange: (value: Address) => void;
  onCepSearch: () => void;
};

type TouchedState = Partial<Record<keyof Address, boolean>>;

export function AddressForm({ form, onChange, onCepSearch }: AddressFormProps) {
  const [touched, setTouched] = useState<TouchedState>({});

  const updateField = (field: keyof Address, value: string) => {
    onChange({
      ...form,
      [field]: value,
    });
  };

  const markTouched = (field: keyof Address) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const isRequiredEmpty = (field: keyof Address): boolean => {
    if (field === "complemento") return false; // opcional
    const value = form[field];
    if (value == null) return true;
    return String(value).trim().length === 0;
  };

  const inputClass = (field: keyof Address, extra?: string) => {
    const hasError = touched[field] && isRequiredEmpty(field);
    const errorClass = hasError ? "field-error" : "";
    return ["p-inputtext", extra, errorClass].filter(Boolean).join(" ");
  };

  return (
    <div className="address-form grid grid-cols-1 gap-3 md:grid-cols-2">
      {/* CEP primeiro */}
      <div className="col-span-2">
        <label className="mb-1 block text-sm" htmlFor="cep">
          CEP *
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <InputText
            id="cep"
            name="cep"
            autoComplete="postal-code"
            value={form.cep}
            maxLength={9}
            placeholder="00000-000"
            className={inputClass("cep", "sm:flex-1")}
            onChange={e => updateField("cep", e.target.value)}
            onBlur={() => markTouched("cep")}
          />
          <Button
            type="button"
            label="Buscar CEP"
            icon="pi pi-search"
            onClick={onCepSearch}
          />
        </div>
      </div>

      <div className="col-span-2">
        <label className="mb-1 block text-sm">
          Logradouro *
        </label>
        <InputText
          value={form.logradouro}
          className={inputClass("logradouro")}
          onChange={e => updateField("logradouro", e.target.value)}
          onBlur={() => markTouched("logradouro")}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">
          Bairro *
        </label>
        <InputText
          value={form.bairro}
          className={inputClass("bairro")}
          onChange={e => updateField("bairro", e.target.value)}
          onBlur={() => markTouched("bairro")}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">
          Cidade *
        </label>
        <InputText
          value={form.cidade}
          className={inputClass("cidade")}
          onChange={e => updateField("cidade", e.target.value)}
          onBlur={() => markTouched("cidade")}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">
          Estado *
        </label>
        <InputText
          value={form.estado}
          maxLength={2}
          className={inputClass("estado")}
          onChange={e =>
            updateField("estado", e.target.value.toUpperCase())
          }
          onBlur={() => markTouched("estado")}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">
          Número *
        </label>
        <InputText
          value={form.numero}
          className={inputClass("numero")}
          onChange={e => updateField("numero", e.target.value)}
          onBlur={() => markTouched("numero")}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">
          Complemento
        </label>
        <InputText
          value={form.complemento}
          className="p-inputtext"
          onChange={e => updateField("complemento", e.target.value)}
        />
      </div>
    </div>
  );
}
