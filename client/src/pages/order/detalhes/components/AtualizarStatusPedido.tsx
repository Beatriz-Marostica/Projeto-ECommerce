import type { ChangeEvent, RefObject } from "react";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

import type { IOrder, StatusPedido } from "@/commons/types";
import {
  MENSAGEM_NOTA_FISCAL_TRANSPORTE,
  statusOptions,
} from "../utils/pedido-formatters";

type Props = {
  pedido: IOrder;
  statusSelecionado?: StatusPedido;
  notaFiscal: File | null;
  salvandoStatus: boolean;
  notaFiscalInputRef: RefObject<HTMLInputElement | null>;
  onAlterarStatus: (status: StatusPedido) => void;
  onSelecionarNotaFiscal: (event: ChangeEvent<HTMLInputElement>) => void;
  onSalvarStatus: () => void;
};

export const AtualizarStatusPedido = ({
  pedido,
  statusSelecionado,
  notaFiscal,
  salvandoStatus,
  notaFiscalInputRef,
  onAlterarStatus,
  onSelecionarNotaFiscal,
  onSalvarStatus,
}: Props) => {
  const mostrarUploadNotaFiscal =
    statusSelecionado === "EM_TRANSPORTE" && statusSelecionado !== pedido.status;

  const salvarDesabilitado =
    !statusSelecionado ||
    salvandoStatus ||
    statusSelecionado === pedido.status ||
    (statusSelecionado === "EM_TRANSPORTE" && !notaFiscal);

  return (
    <div className="detalhesPedidoStatusBox">
      <div className="detalhesPedidoStatusContent">
        <h3 className="detalhesPedidoSectionTitle">Atualizar status</h3>

        <p className="detalhesPedidoStatusHelp">
          Para enviar o pedido para transporte, é obrigatório anexar a nota
          fiscal em PDF no mesmo envio.
        </p>

        <div className="detalhesPedidoStatusForm">
          <div className="detalhesPedidoStatusField">
            <label htmlFor="pedido-status">Novo status</label>

            <Dropdown
              id="pedido-status"
              value={statusSelecionado}
              options={statusOptions}
              onChange={(event) => onAlterarStatus(event.value)}
              placeholder="Selecione o status"
              className="w-full"
            />
          </div>

          {mostrarUploadNotaFiscal && (
            <div className="detalhesPedidoStatusField">
              <label htmlFor="pedido-nota-fiscal">Nota fiscal em PDF</label>

              <input
                id="pedido-nota-fiscal"
                ref={notaFiscalInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="p-inputtext p-component"
                onChange={onSelecionarNotaFiscal}
              />

              <small className="detalhesPedidoStatusWarning">
                {notaFiscal
                  ? `Nota fiscal selecionada: ${notaFiscal.name}`
                  : MENSAGEM_NOTA_FISCAL_TRANSPORTE}
              </small>
            </div>
          )}

          <Button
            label="Salvar status"
            icon="pi pi-save"
            loading={salvandoStatus}
            disabled={salvarDesabilitado}
            onClick={onSalvarStatus}
          />
        </div>
      </div>
    </div>
  );
};
