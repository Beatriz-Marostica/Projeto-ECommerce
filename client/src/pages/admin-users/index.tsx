import { useEffect, useRef, useState } from "react";
import type { IAuthority, IUserAdmin } from "@/commons/types";
import UserService from "@/services/user-service";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Checkbox } from "primereact/checkbox";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Tag } from "primereact/tag";
import { Toast } from "primereact/toast";

export function AdminUsersPage() {
  const toast = useRef<Toast>(null);

  const [users, setUsers] = useState<IUserAdmin[]>([]);
  const [loading, setLoading] = useState(false);

  const availableAuthorities = UserService.listAvailableAuthorities();

  const loadUsers = async () => {
    setLoading(true);

    const response = await UserService.findAll();

    if (response.success) {
      const data = response.data as IUserAdmin[];
      setUsers(data.map(UserService.normalizeUser));
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message,
        life: 3000,
      });
    }

    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const hasAuthority = (user: IUserAdmin, authority: string) => {
    return user.authorities?.some((item) => item.authority === authority);
  };

  const getSelectedAuthorityIds = (user: IUserAdmin) => {
    return availableAuthorities
      .filter((authority) => hasAuthority(user, authority.authority))
      .map((authority) => authority.id);
  };

  const handleActivate = async (user: IUserAdmin) => {
    const response = await UserService.activate(user.id);

    if (response.success) {
      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Usuário ativado com sucesso.",
        life: 3000,
      });

      await loadUsers();
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message,
        life: 3000,
      });
    }
  };

  const handlePermissionChange = async (
    user: IUserAdmin,
    authority: IAuthority,
    checked: boolean
  ) => {
    let selectedIds = getSelectedAuthorityIds(user);

    if (checked) {
      selectedIds = [...selectedIds, authority.id];
    } else {
      selectedIds = selectedIds.filter((id) => id !== authority.id);
    }

    const response = await UserService.updatePermissions(user.id, selectedIds);

    if (response.success) {
      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Permissões atualizadas com sucesso.",
        life: 3000,
      });

      await loadUsers();
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message,
        life: 3000,
      });
    }
  };

  const statusTemplate = (user: IUserAdmin) => {
    return user.ativo ? (
      <Tag value="Ativo" severity="success" />
    ) : (
      <Tag value="Inativo" severity="danger" />
    );
  };

  const authoritiesTemplate = (user: IUserAdmin) => {
    return (
      <div className="flex flex-column gap-2">
        {availableAuthorities.map((authority) => (
          <div
            key={authority.id}
            className="flex align-items-center gap-2"
          >
            <Checkbox
              inputId={`authority-${user.id}-${authority.id}`}
              checked={hasAuthority(user, authority.authority)}
              onChange={(event) =>
                handlePermissionChange(
                  user,
                  authority,
                  Boolean(event.checked)
                )
              }
            />
            <label htmlFor={`authority-${user.id}-${authority.id}`}>
              {authority.authority}
            </label>
          </div>
        ))}
      </div>
    );
  };

  const actionsTemplate = (user: IUserAdmin) => {
    return (
      <Button
        label="Ativar"
        icon="pi pi-check"
        severity="success"
        size="small"
        disabled={user.ativo}
        onClick={() => handleActivate(user)}
      />
    );
  };

  return (
    <div className="p-4" style={{ marginTop: "90px" }}>
      <Toast ref={toast} />

      <Card title="Gerenciamento de usuários">
        <DataTable
          value={users}
          loading={loading}
          emptyMessage="Nenhum usuário encontrado."
          paginator
          rows={10}
          responsiveLayout="scroll"
        >
          <Column field="id" header="ID" style={{ width: "80px" }} />
          <Column field="displayName" header="Nome" />
          <Column field="username" header="Usuário" />
          <Column field="email" header="E-mail" />
          <Column header="Status" body={statusTemplate} />
          <Column header="Permissões" body={authoritiesTemplate} />
          <Column header="Ações" body={actionsTemplate} />
        </DataTable>
      </Card>
    </div>
  );
}