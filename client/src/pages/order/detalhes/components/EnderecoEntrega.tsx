type Props = {
  endereco?: string;
};

export const EnderecoEntrega = ({ endereco }: Props) => {
  if (!endereco) {
    return null;
  }

  return (
    <div className="detalhesPedidoAddress">
      <h3 className="detalhesPedidoSectionTitle">Endereço de entrega</h3>

      <p className="detalhesPedidoAddressText">{endereco}</p>
    </div>
  );
};
