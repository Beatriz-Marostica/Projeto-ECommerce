import { Toast } from "primereact/toast";

import type { IOrder } from "@/commons/types";
import { AnexosPedido } from "./components/AnexosPedido";
import { AtualizarStatusPedido } from "./components/AtualizarStatusPedido";
import { CabecalhoPedido } from "./components/CabecalhoPedido";
import { EnderecoEntrega } from "./components/EnderecoEntrega";
import { InformacoesPedido } from "./components/InformacoesPedido";
import { TabelaItensPedido } from "./components/TabelaItensPedido";
import { useDetalhesPedido } from "./hooks/useDetalhesPedido";

import "./DetalhesPedidoPage.css";

type PedidoComEndereco = IOrder & {
  endereco?: string;
};

export const DetalhesPedidoPage = () => {
  const {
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
  } = useDetalhesPedido();

  const enderecoEntrega = (pedido as PedidoComEndereco | null)?.endereco;

  return (
    <div className="card detalhesPedidoPage">
      <Toast ref={toast} />

      <CabecalhoPedido pedido={pedido} onVoltar={voltar} />

      {pedido ? (
        <>
          <InformacoesPedido pedido={pedido} />

          {isRotaAdministrativa && (
            <AtualizarStatusPedido
              pedido={pedido}
              statusSelecionado={statusSelecionado}
              notaFiscal={notaFiscal}
              salvandoStatus={salvandoStatus}
              notaFiscalInputRef={notaFiscalInputRef}
              onAlterarStatus={alterarStatusSelecionado}
              onSelecionarNotaFiscal={selecionarNotaFiscal}
              onSalvarStatus={salvarStatus}
            />
          )}

          <TabelaItensPedido
            itens={pedido.pedidoItens ?? []}
            carregando={carregando}
          />

          <AnexosPedido
            documentos={documentos}
            carregando={carregandoDocumentos}
            documento={documento}
            enviandoDocumento={enviandoDocumento}
            podeAnexar={isRotaAdministrativa}
            documentoInputRef={documentoInputRef}
            onSelecionarDocumento={selecionarDocumento}
            onAnexarDocumento={anexarDocumento}
            onAbrirDocumento={abrirDocumento}
          />

          <EnderecoEntrega endereco={enderecoEntrega} />
        </>
      ) : (
        !carregando && <p>Nenhum pedido encontrado.</p>
      )}
    </div>
  );
};
