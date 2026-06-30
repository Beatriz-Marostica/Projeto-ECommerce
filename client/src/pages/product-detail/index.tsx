import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import type { IProduct } from "@/commons/types";
import ProductService from "@/services/product-service";
import { addItem } from "@/services/carr-service";

import './product.css';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState<number>(1);

  const { findById } = ProductService;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (!id) {
          navigate("/products");
          return;
        }
        const r = await findById(Number(id));
        if (r.status === 200 && r.data) {
          setProduct(r.data as IProduct);
        } else {
          toast.current?.show({
            severity: "error",
            summary: "Erro",
            detail: "Produto não encontrado.",
            life: 3000,
          });
        }
      } catch {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Falha ao carregar o produto.",
          life: 3000,
        });
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    const q = Math.max(1, qty || 1);
    addItem({
      id: product.id!,
      name: product.nome ?? "Produto",
      price: product.preco ?? 0,
      quantity: q,
      imageUrl: product.urlImagem || "/assets/images/placeholder.jpg",
    });
    toast.current?.show({
      severity: "success",
      summary: "Carrinho",
      detail: "Produto adicionado.",
      life: 2500,
    });
  };

  const priceText = (v?: number) =>
    (v ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="product-detail-container mx-auto px-4 pt-24">
      <Toast ref={toast} />

      <div className="product-detail-grid">
        {/* Imagem do produto à esquerda */}
        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
          {loading ? (
            <div className="aspect-[4/3] animate-pulse bg-gray-100" />
          ) : (
           <img
  className="product-detail-img"
  alt={product?.nome}
  src={product?.urlImagem ? product.urlImagem : "/assets/images/placeholder.jpg"}
  onError={(e) => {
    e.currentTarget.src =
      "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='24'%3ESem imagem%3C/text%3E%3C/svg%3E";
  }}
/>

          )}
        </div>

        <div>
          {loading ? (
            <div className="space-y-4">
              <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-1/3 animate-pulse rounded bg-gray-200" />
              <div className="h-24 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-10 w-48 animate-pulse rounded bg-gray-200" />
            </div>
          ) : product ? (
            <>
              <h1 className="product-detail-title mb-1">{product.nome}</h1>
              <p className="product-detail-text-sm mb-3 text-gray-500">
                {product.categoria?.nome ?? "Sem categoria"}
              </p>

              <div className="product-detail-text-3xl mb-6 font-bold price-green">
                {priceText(product.preco)}
              </div>

              <div className="mb-6 space-y-2">
                <h2 className="text-lg font-medium">Descrição</h2>
                <p className="whitespace-pre-wrap text-gray-700">
                  {product.descricao || "Sem descrição."}
                </p>
              </div>

              {/* Quantidade e botão "Adicionar ao carrinho" lado a lado */}
              <div className="product-detail-quantity-container">
                <span className="product-detail-quantity-label">Quantidade</span>
                <InputNumber
                  inputId="qty"
                  value={qty}
                  onValueChange={(e) => setQty(Number(e.value) || 1)}
                  min={1}
                  showButtons
                  buttonLayout="horizontal"
                  decrementButtonClassName="p-button-secondary"
                  incrementButtonClassName="p-button-secondary"
                  incrementButtonIcon="pi pi-plus"
                  decrementButtonIcon="pi pi-minus"
                  inputClassName="product-detail-inputnumber text-center"
                />
                <Button
                  label="Adicionar ao carrinho"
                  icon="pi pi-shopping-cart"
                  onClick={handleAdd}
                  className="product-detail-add-to-cart-btn"
                />
              </div>
            </>
          ) : (
            <div className="text-red-600">Produto não encontrado.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
