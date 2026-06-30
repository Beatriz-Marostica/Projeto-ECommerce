import { RadioButton } from "primereact/radiobutton";

type FormaPagamento = "pix" | "cartao" | "boleto" | null;

type PaymentSectionProps = {
  formaPagamento: FormaPagamento;
  onChangeFormaPagamento: (valor: FormaPagamento) => void;
};

export default function PaymentSection({
  formaPagamento,
  onChangeFormaPagamento,
}: PaymentSectionProps) {
  return (
    <>
      <h2 className="checkout-payment-title">Forma de pagamento</h2>
      <div className="checkout-payment-options flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <RadioButton
            inputId="pag-pix"
            value="pix"
            onChange={e => onChangeFormaPagamento(e.value)}
            checked={formaPagamento === "pix"}
          />
          <label htmlFor="pag-pix" className="text-sm">
            Pix
          </label>
        </div>
        <div className="flex items-center gap-2">
          <RadioButton
            inputId="pag-cartao"
            value="cartao"
            onChange={e => onChangeFormaPagamento(e.value)}
            checked={formaPagamento === "cartao"}
          />
          <label htmlFor="pag-cartao" className="text-sm">
            Cartão de crédito
          </label>
        </div>
        <div className="flex items-center gap-2">
          <RadioButton
            inputId="pag-boleto"
            value="boleto"
            onChange={e => onChangeFormaPagamento(e.value)}
            checked={formaPagamento === "boleto"}
          />
          <label htmlFor="pag-boleto" className="text-sm">
            Boleto
          </label>
        </div>
      </div>
    </>
  );
}