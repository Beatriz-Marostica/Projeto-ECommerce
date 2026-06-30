import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { Toast } from "primereact/toast";

import type { IOrder, IPedidoDocumento, StatusPedido } from "@/commons/types";
import OrderService from "@/services/pedido-service";
import {
  isArquivoPdf,
  MENSAGEM_NOTA_FISCAL_TRANSPORTE,
  obterMensagemErroApi,
} from "../utils/pedido-formatters";

export const useDetalhesPedido = () => {
  const [pedido, setPedido] = useState<IOrder | null>(null);
  const [documentos, setDocumentos] = useState<IPedidoDocumento[]>([]);
  const [notaFiscal, setNotaFiscal] = useState<File | null>(null);
  const [documento, setDocumento] = useState<File | null>(null);
  const [statusSelecionado, setStatusSelecionado] = useState<
    StatusPedido | undefined
  >();
  const [carregando, setCarregando] = useState<boolean>(false);
  const [carregandoDocumentos, setCarregandoDocumentos] =
    useState<boolean>(false);
  const [salvandoStatus, setSalvandoStatus] = useState<boolean>(false);
  const [enviandoDocumento, setEnviandoDocumento] = useState<boolean>(false);

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const toast = useRef<Toast>(null);
  const notaFiscalInputRef = useRef<HTMLInputElement>(null);
  const documentoInputRef = useRef<HTMLInputElement>(null);

  const isRotaAdministrativa = location.pathname.startsWith("/admin/orders");

  const {
    findById,
    updateStatus,
    sendToTransportation,
    listDocuments,
    uploadDocument,
    downloadDocument,
  } = OrderService;

  useEffect(() => {
    if (id) {
      const pedidoId = Number(id);

      carregarPedido(pedidoId);
      carregarDocumentos(pedidoId);
    }
  }, [id]);

  const carregarPedido = async (pedidoId: number) => {
    setCarregando(true);

    const response = await findById(pedidoId);

    if (response.success && response.status === 200 && response.data) {
      setPedido(response.data);
      setStatusSelecionado(response.data.status);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: obterMensagemErroApi(
          response.data,
          "Não foi possível carregar o pedido.",
        ),
        life: 3000,
      });
    }

    setCarregando(false);
  };

  const carregarDocumentos = async (pedidoId: number) => {
    setCarregandoDocumentos(true);

    const response = await listDocuments(pedidoId);

    if (response.success && response.status === 200) {
      setDocumentos(Array.isArray(response.data) ? response.data : []);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: obterMensagemErroApi(
          response.data,
          "Não foi possível carregar os anexos do pedido.",
        ),
        life: 3000,
      });
    }

    setCarregandoDocumentos(false);
  };

  const selecionarNotaFiscal = (event: ChangeEvent<HTMLInputElement>) => {
    const arquivo = event.target.files?.[0] ?? null;

    if (!arquivo) {
      setNotaFiscal(null);
      return;
    }

    if (!isArquivoPdf(arquivo)) {
      setNotaFiscal(null);
      event.target.value = "";

      toast.current?.show({
        severity: "error",
        summary: "Arquivo inválido",
        detail: MENSAGEM_NOTA_FISCAL_TRANSPORTE,
        life: 4000,
      });

      return;
    }

    setNotaFiscal(arquivo);
  };

  const selecionarDocumento = (event: ChangeEvent<HTMLInputElement>) => {
    const arquivo = event.target.files?.[0] ?? null;

    if (!arquivo) {
      setDocumento(null);
      return;
    }

    if (!isArquivoPdf(arquivo)) {
      setDocumento(null);
      event.target.value = "";

      toast.current?.show({
        severity: "error",
        summary: "Arquivo inválido",
        detail: "Selecione um arquivo no formato PDF.",
        life: 4000,
      });

      return;
    }

    setDocumento(arquivo);
  };

  const alterarStatusSelecionado = (status: StatusPedido) => {
    setStatusSelecionado(status);

    if (status !== "EM_TRANSPORTE") {
      setNotaFiscal(null);

      if (notaFiscalInputRef.current) {
        notaFiscalInputRef.current.value = "";
      }
    }
  };

  const salvarStatus = async () => {
    if (!id || !statusSelecionado) {
      return;
    }

    if (statusSelecionado === pedido?.status) {
      toast.current?.show({
        severity: "info",
        summary: "Atenção",
        detail: "Selecione um status diferente do status atual.",
        life: 3000,
      });
      return;
    }

    if (statusSelecionado === "EM_TRANSPORTE" && !notaFiscal) {
      toast.current?.show({
        severity: "warn",
        summary: "Nota fiscal obrigatória",
        detail: MENSAGEM_NOTA_FISCAL_TRANSPORTE,
        life: 4000,
      });
      return;
    }

    if (
      statusSelecionado === "EM_TRANSPORTE" &&
      notaFiscal &&
      !isArquivoPdf(notaFiscal)
    ) {
      toast.current?.show({
        severity: "error",
        summary: "Arquivo inválido",
        detail: MENSAGEM_NOTA_FISCAL_TRANSPORTE,
        life: 4000,
      });
      return;
    }

    setSalvandoStatus(true);

    const pedidoId = Number(id);
    const response =
      statusSelecionado === "EM_TRANSPORTE" && notaFiscal
        ? await sendToTransportation(pedidoId, notaFiscal)
        : await updateStatus(pedidoId, statusSelecionado);

    if (response.success && response.status === 200 && response.data) {
      setPedido(response.data);
      setStatusSelecionado(response.data.status);
      setNotaFiscal(null);

      if (notaFiscalInputRef.current) {
        notaFiscalInputRef.current.value = "";
      }

      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail:
          statusSelecionado === "EM_TRANSPORTE"
            ? "Pedido enviado para transporte com a nota fiscal anexada."
            : "Status atualizado com sucesso.",
        life: 3000,
      });

      carregarDocumentos(pedidoId);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: obterMensagemErroApi(
          response.data,
          statusSelecionado === "EM_TRANSPORTE"
            ? MENSAGEM_NOTA_FISCAL_TRANSPORTE
            : "Não foi possível atualizar o status.",
        ),
        life: 4000,
      });
    }

    setSalvandoStatus(false);
  };

  const anexarDocumento = async () => {
    if (!id || !documento) {
      toast.current?.show({
        severity: "warn",
        summary: "Atenção",
        detail: "Selecione um arquivo PDF para anexar ao pedido.",
        life: 3000,
      });
      return;
    }

    if (!isArquivoPdf(documento)) {
      toast.current?.show({
        severity: "error",
        summary: "Arquivo inválido",
        detail: "Selecione um arquivo no formato PDF.",
        life: 4000,
      });
      return;
    }

    const pedidoId = Number(id);

    setEnviandoDocumento(true);

    const response = await uploadDocument(pedidoId, documento);

    if (
      response.success &&
      (response.status === 200 || response.status === 201) &&
      response.data
    ) {
      setDocumento(null);

      if (documentoInputRef.current) {
        documentoInputRef.current.value = "";
      }

      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Documento anexado ao pedido com sucesso.",
        life: 3000,
      });

      carregarDocumentos(pedidoId);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: obterMensagemErroApi(
          response.data,
          "Não foi possível anexar o documento ao pedido.",
        ),
        life: 4000,
      });
    }

    setEnviandoDocumento(false);
  };

  const abrirDocumento = async (documentoSelecionado: IPedidoDocumento) => {
    const response = await downloadDocument(documentoSelecionado.id);

    if (response.success && response.status === 200 && response.data) {
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: obterMensagemErroApi(
          response.data,
          "Não foi possível abrir o documento.",
        ),
        life: 3000,
      });
    }
  };

  const voltar = () => {
    navigate(isRotaAdministrativa ? "/admin/orders" : "/orders");
  };

  return {
    toast,
    pedido,
    documentos,
    notaFiscal,
    documento,
    statusSelecionado,
    carregando,
    carregandoDocumentos,
    salvandoStatus,
    enviandoDocumento,
    isRotaAdministrativa,
    notaFiscalInputRef,
    documentoInputRef,
    voltar,
    alterarStatusSelecionado,
    selecionarNotaFiscal,
    selecionarDocumento,
    salvarStatus,
    anexarDocumento,
    abrirDocumento,
  };
};
