import type { IPedidoDocumento, StatusPedido } from "@/commons/types";

export const MENSAGEM_NOTA_FISCAL_TRANSPORTE =
  "Para enviar o pedido para transporte, anexe a nota fiscal em PDF.";

export const statusLabels: Record<StatusPedido, string> = {
  AGUARDANDO_PAGAMENTO: "Aguardando pagamento",
  PAGO: "Pago",
  CANCELADO: "Cancelado",
  EM_TRANSPORTE: "Em transporte",
  CONCLUIDO: "Concluído",
};

export const statusOptions: { label: string; value: StatusPedido }[] = [
  { label: "Aguardando pagamento", value: "AGUARDANDO_PAGAMENTO" },
  { label: "Pago", value: "PAGO" },
  { label: "Cancelado", value: "CANCELADO" },
  { label: "Em transporte", value: "EM_TRANSPORTE" },
  { label: "Concluído", value: "CONCLUIDO" },
];

export const formatarMoeda = (valor: number) => {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

export const formatarData = (valor?: string) => {
  if (!valor) {
    return "";
  }

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) {
    return valor;
  }

  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatarTamanhoArquivo = (tamanho?: number) => {
  if (!tamanho) {
    return "0 KB";
  }

  if (tamanho < 1024 * 1024) {
    return `${(tamanho / 1024).toFixed(1).replace(".", ",")} KB`;
  }

  return `${(tamanho / (1024 * 1024)).toFixed(2).replace(".", ",")} MB`;
};

export const obterLabelStatus = (status?: StatusPedido) => {
  return status ? statusLabels[status] ?? status : "Não informado";
};

export const obterLabelTipoDocumento = (tipo?: IPedidoDocumento["tipo"]) => {
  if (tipo === "NOTA_FISCAL") {
    return "Nota fiscal";
  }

  return "Documento";
};

export const isArquivoPdf = (arquivo: File) => {
  const temExtensaoPdf = arquivo.name.toLowerCase().endsWith(".pdf");
  const temMimeTypePdf = arquivo.type === "application/pdf";

  return temExtensaoPdf || temMimeTypePdf;
};

export const obterMensagemErroApi = (data: unknown, fallback: string) => {
  if (data && typeof data === "object") {
    const errorData = data as {
      message?: string;
      detail?: string;
      error?: string;
    };

    return errorData.message ?? errorData.detail ?? errorData.error ?? fallback;
  }

  return fallback;
};
