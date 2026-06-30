import { useEffect, useMemo, useRef, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { useNavigate, useLocation } from "react-router-dom";

import EnderecoService from "@/services/endereco-service";
import type { IAddress, AuthenticationResponse } from "@/commons/types";
import { AddressForm } from "@/pages/address-form/AddressForm";
import "./AddressListPage.css";

type Address = IAddress;
type AuthUser = AuthenticationResponse["user"];

const ADDRESS_SELECTED_KEY = "selectedAddress";

function fmtAddress(a: Address) {
  const linha1 = [
    a.logradouro,
    a.numero ? `, ${a.numero}` : "",
    a.complemento ? `, ${a.complemento}` : "",
  ].join("");
  const linha2 = [a.bairro, a.cidade, a.estado].filter(Boolean).join(" • ");
  const linha3 = `CEP ${a.cep}`;
  return { linha1, linha2, linha3 };
}

function createEmptyForm(): Address {
  return {
    id: undefined,
    user: {} as AuthUser,
    logradouro: "",
    complemento: "",
    cep: "",
    bairro: "",
    cidade: "",
    estado: "",
    numero: "",
  };
}

export default function AddressListPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [form, setForm] = useState<Address>(() => createEmptyForm());
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    ((location.state as { from?: string } | null)?.from &&
      String((location.state as { from?: string } | null)?.from).startsWith("/")
      ? (location.state as { from?: string } | null)?.from
      : `/${(location.state as { from?: string } | null)?.from ?? "checkout"}`) ||
    "/checkout";

  const getCurrentUser = (): AuthUser | null => {
    const raw = localStorage.getItem("auth");
    if (!raw) return null;
    try {
      const auth = JSON.parse(raw) as AuthenticationResponse;
      return auth.user;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const res = await EnderecoService.findAll();
      if (res.success) {
        setAddresses((res.data as Address[]) ?? []);
      } else {
        if (res.status === 404) {
          setAddresses([]);
        } else {
          toast.current?.show({
            severity: "error",
            summary: "Endereços",
            detail: res.message ?? "Falha ao carregar endereços",
            life: 3000,
          });
        }
      }

      setLoading(false);
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    const f = filter.trim().toLowerCase();
    if (!f) return addresses;
    return addresses.filter(a =>
      [
        a.logradouro,
        a.numero,
        a.bairro,
        a.cidade,
        a.estado,
        a.cep,
        a.complemento,
      ]
        .filter(Boolean)
        .map(x => String(x).toLowerCase())
        .some(s => s.includes(f))
    );
  }, [addresses, filter]);

  const openNew = () => {
    setEditing(null);
    setForm(createEmptyForm());
    setDialogOpen(true);
  };

  const openEdit = (a: Address) => {
    setEditing(a);
    setForm({ ...a });
    setDialogOpen(true);
  };

  const remove = async (a: Address) => {
    if (a.id == null) {
      toast.current?.show({
        severity: "error",
        summary: "Endereços",
        detail: "Endereço sem identificador, não pode ser removido",
        life: 2000,
      });
      return;
    }

    const res = await EnderecoService.remove(Number(a.id));
    if (res.success) {
      setAddresses(prev => prev.filter(x => x.id !== a.id));
      toast.current?.show({
        severity: "info",
        summary: "Endereços",
        detail: "Endereço removido",
        life: 1600,
      });
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Endereços",
        detail: res.message ?? "Falha ao remover endereço",
        life: 3000,
      });
    }
  };

  const validate = (a: Address): string | null => {
    if (!a.cep?.trim()) return "Informe o CEP";
    if (!/^\d{5}-?\d{3}$/.test(a.cep)) return "CEP inválido. Use 00000-000";

    if (!a.logradouro?.trim()) return "Informe o logradouro";
    if (!a.bairro?.trim()) return "Informe o bairro";
    if (!a.cidade?.trim()) return "Informe a cidade";
    if (!a.estado?.trim()) return "Informe o estado";
    if (!a.numero?.trim()) return "Informe o número";
    return null;
  };


  const handleCepBlur = async () => {
    const cepLimpo = form.cep.replace(/\D/g, "");

    if (!cepLimpo || cepLimpo.length !== 8) {
      toast.current?.show({
        severity: "warn",
        summary: "CEP",
        detail: "Informe um CEP com 8 dígitos.",
        life: 2000,
      });
      return;
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();

      if (data.erro) {
        toast.current?.show({
          severity: "warn",
          summary: "CEP",
          detail: "CEP não encontrado.",
          life: 2000,
        });
        return;
      }

      setForm(prev => ({
        ...prev,
        logradouro: data.logradouro || prev.logradouro,
        bairro: data.bairro || prev.bairro,
        cidade: data.localidade || prev.cidade,
        estado: data.uf || prev.estado,
        complemento: prev.complemento || data.complemento || "",
      }));
    } catch (e) {
      console.error(e);
      toast.current?.show({
        severity: "error",
        summary: "CEP",
        detail: "Erro ao consultar o CEP no ViaCEP.",
        life: 3000,
      });
    }
  };

  const save = async () => {
    const err = validate(form);
    if (err) {
      toast.current?.show({
        severity: "warn",
        summary: "Validação",
        detail: err,
        life: 1800,
      });
      return;
    }

    const currentUser = getCurrentUser();
    if (!currentUser) {
      toast.current?.show({
        severity: "error",
        summary: "Endereços",
        detail: "Usuário não encontrado na sessão",
        life: 3000,
      });
      return;
    }

    const payload: Address = {
      ...form,
      user: currentUser,
    };

    let res;
    if (editing && editing.id != null) {
      res = await EnderecoService.update(Number(editing.id), payload);
    } else {
      res = await EnderecoService.save(payload);
    }

    if (!res.success) {
      toast.current?.show({
        severity: "error",
        summary: "Endereços",
        detail: res.message ?? "Falha ao salvar endereço",
        life: 3000,
      });
      return;
    }

    const saved = res.data as Address;

    if (editing && editing.id != null) {
      setAddresses(prev =>
        prev.map(x => (x.id === editing.id ? saved : x))
      );
      toast.current?.show({
        severity: "success",
        summary: "Endereços",
        detail: "Endereço atualizado",
        life: 1600,
      });
    } else {
      setAddresses(prev => [...prev, saved]);
      toast.current?.show({
        severity: "success",
        summary: "Endereços",
        detail: "Endereço criado",
        life: 1600,
      });
    }

    setDialogOpen(false);
  };

  const selectAddress = (a: Address) => {
    localStorage.setItem(ADDRESS_SELECTED_KEY, JSON.stringify(a));
    navigate(from, { replace: true });
  };

  const addressColumnTemplate = (row: Address) => {
    const f = fmtAddress(row);
    return (
      <div className="text-sm">
        <div>{f.linha1}</div>
        <div className="text-gray-600">{f.linha2}</div>
        <div className="text-gray-600">{f.linha3}</div>
      </div>
    );
  };

  const actionsTemplate = (row: Address) => (
    <div className="flex gap-2">
      <Button
        label="Editar"
        icon="pi pi-pencil"
        className="p-button-text"
        onClick={() => openEdit(row)}
      />
      <Button
        label="Excluir"
        icon="pi pi-trash"
        className="p-button-text p-button-danger"
        onClick={() => remove(row)}
      />
      <Button
        label="Selecionar"
        icon="pi pi-check"
        onClick={() => selectAddress(row)}
      />
    </div>
  );

  return (
    <div className="address-page container mx-auto px-4 pt-24">
      <Toast ref={toast} />
      <div className="address-header">
        <h1 className="address-header-title">
          Meus endereços
        </h1>

        <div className="address-header-actions">
          <span className="p-input-icon-left address-search-wrapper">
            <i className="pi pi-search address-search-icon" />
            <InputText
              placeholder="Pesquisar"
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="address-search-input"
            />
          </span>

          <Button
            label="Novo endereço"
            icon="pi pi-plus"
            onClick={openNew}
          />
        </div>
      </div>



      <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <DataTable
          value={filtered}
          loading={loading}
          emptyMessage="Nenhum endereço cadastrado"
          responsiveLayout="scroll"
          rowHover
        >
          <Column header="Endereço" body={addressColumnTemplate} />
          <Column
            header="Ações"
            body={actionsTemplate}
            style={{ width: "26rem" }}
          />
        </DataTable>
      </div>

      <Dialog
        header={editing ? "Editar endereço" : "Novo endereço"}
        visible={dialogOpen}
        onHide={() => setDialogOpen(false)}
        style={{ width: "42rem", maxWidth: "95vw" }}
        draggable={false}
        resizable={false}
        className="address-dialog"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              label="Cancelar"
              className="p-button-text"
              onClick={() => setDialogOpen(false)}
            />
            <Button
              label="Salvar"
              icon="pi pi-check"
              onClick={save}
            />
          </div>
        }
      >
        <AddressForm
          form={form}
          onChange={setForm}
          onCepSearch={handleCepBlur}
        />
      </Dialog>
    </div>
  );
}