import type { ChangeEvent, RefObject } from "react";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";

import type { IPedidoDocumento } from "@/commons/types";
import {
  formatarData,
  formatarTamanhoArquivo,
  obterLabelTipoDocumento,
} from "../utils/pedido-formatters";

type Props = {
  documentos: IPedidoDocumento[];
  carregando: boolean;
  documento: File | null;
  enviandoDocumento: boolean;
  podeAnexar: boolean;
  documentoInputRef: RefObject<HTMLInputElement | null>;
  onSelecionarDocumento: (event: ChangeEvent<HTMLInputElement>) => void;
  onAnexarDocumento: () => void;
  onAbrirDocumento: (documento: IPedidoDocumento) => void;
};

export const AnexosPedido = ({
  documentos,
  carregando,
  documento,
  enviandoDocumento,
  podeAnexar,
  documentoInputRef,
  onSelecionarDocumento,
  onAnexarDocumento,
  onAbrirDocumento,
}: Props) => {
  const nomeDocumentoTemplate = (rowData: IPedidoDocumento) => {
    return (
      <span className="detalhesPedidoDocumentName">
        <i className="pi pi-file-pdf" aria-hidden="true" />
        {rowData.nomeOriginal}
      </span>
    );
  };

  const acoesTemplate = (rowData: IPedidoDocumento) => {
    return (
      <Button
        label="Baixar/visualizar"
        icon="pi pi-eye"
        className="p-button-sm p-button-text"
        onClick={() => onAbrirDocumento(rowData)}
      />
    );
  };

  return (
    <div className="detalhesPedidoDocuments">
      <div className="detalhesPedidoDocumentsHeader">
        <h3 className="detalhesPedidoSectionTitle">Anexos do pedido</h3>

        <p className="detalhesPedidoStatusHelp">
          Os documentos anexados ao pedido são exibidos abaixo.
        </p>

        {podeAnexar && (
          <div className="detalhesPedidoDocumentUploadBox">
            <div className="detalhesPedidoDocumentUploadField">
              <label htmlFor="pedido-documento">
                Comprovante ou documento em PDF
              </label>

              <input
                id="pedido-documento"
                ref={documentoInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="p-inputtext p-component"
                onChange={onSelecionarDocumento}
              />

              <small>
                {documento
                  ? `Documento selecionado: ${documento.name}`
                  : "Anexe comprovantes, documentos ou outros arquivos relacionados ao pedido."}
              </small>
            </div>

            <Button
              label="Anexar documento"
              icon="pi pi-upload"
              loading={enviandoDocumento}
              disabled={!documento || enviandoDocumento}
              onClick={onAnexarDocumento}
            />
          </div>
        )}
      </div>

      <DataTable
        value={documentos}
        loading={carregando}
        stripedRows
        emptyMessage="Nenhum anexo encontrado para este pedido."
        className="detalhesPedidoDocumentsTable"
      >
        <Column header="Documento" body={nomeDocumentoTemplate} />

        <Column
          header="Tipo"
          body={(row: IPedidoDocumento) => obterLabelTipoDocumento(row.tipo)}
          style={{ width: "10rem" }}
        />

        <Column
          header="Tamanho"
          body={(row: IPedidoDocumento) => formatarTamanhoArquivo(row.tamanho)}
          style={{ width: "10rem" }}
        />

        <Column
          header="Data do upload"
          body={(row: IPedidoDocumento) => formatarData(row.dataUpload)}
          style={{ width: "12rem" }}
        />

        <Column header="Ações" body={acoesTemplate} style={{ width: "12rem" }} />
      </DataTable>
    </div>
  );
};
