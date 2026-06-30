import type { IAuthority, IResponse, IUserAdmin } from "@/commons/types";
import { api } from "@/lib/axios";

const userURL = "/users";

const findAll = async (): Promise<IResponse> => {
  try {
    const response = await api.get(userURL);

    return {
      status: 200,
      success: true,
      message: "Usuários carregados com sucesso.",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar usuários.",
      data: err.response?.data,
    };
  }
};

const activate = async (id: number): Promise<IResponse> => {
  try {
    const response = await api.put(`${userURL}/${id}/ativar`);

    return {
      status: 200,
      success: true,
      message: "Usuário ativado com sucesso.",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status,
      success: false,
      message: "Falha ao ativar usuário.",
      data: err.response?.data,
    };
  }
};

const updatePermissions = async (
  id: number,
  permissionsIds: number[]
): Promise<IResponse> => {
  try {
    const response = await api.put(`${userURL}/${id}/permissoes`, permissionsIds);

    return {
      status: 200,
      success: true,
      message: "Permissões atualizadas com sucesso.",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status,
      success: false,
      message: "Falha ao atualizar permissões.",
      data: err.response?.data,
    };
  }
};

const listAvailableAuthorities = (): IAuthority[] => {
  return [
    {
      id: 1,
      authority: "ROLE_ADMIN",
    },
    {
      id: 2,
      authority: "ROLE_USER",
    },
  ];
};

const normalizeUser = (user: IUserAdmin): IUserAdmin => {
  return {
    ...user,
    authorities: user.authorities ?? [],
  };
};

const UserService = {
  findAll,
  activate,
  updatePermissions,
  listAvailableAuthorities,
  normalizeUser,
};

export default UserService;