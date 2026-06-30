import React, { useEffect, useState, useRef } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useNavigate } from "react-router-dom";
import ProductService from "@/services/product-service";
import { addItem } from "@/services/carr-service";
import type { IProduct } from "@/commons/types";

import "./HomePage.css";

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const toast = useRef<Toast | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await ProductService.findAllPublic();
        setProducts(data);
      } catch (error) {
        console.error("Erro ao buscar produtos", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAdd = (product: IProduct) => {
    const quantity = 1;

    addItem({
      id: product.id!,
      name: product.nome ?? "Produto",
      price: product.preco ?? 0,
      quantity,
      imageUrl: product.urlImagem || "/assets/images/placeholder.jpg",
    });

    toast.current?.show({
      severity: "success",
      summary: "Carrinho",
      detail: "Produto adicionado.",
      life: 2500,
    });
  };

  return (
    <div className="home-container">
      <div className="content-wrapper">
        <Toast ref={toast} />

        <div className="banner-container">
          <div className="banner">
            <img
              src="/assets/images/bannerOriginal2.png"
              alt="Banner BeArt"
              className="banner-image"
            />
          </div>
        </div>

        <h2 className="home-title">Destaques</h2>

        {loading && <p>Carregando produtos...</p>}
        {!loading && products.length === 0 && (
          <p>Nenhum produto disponível no momento.</p>
        )}

        <div className="home-cards-container">
          {!loading && products.length > 0 && (
            <div className="home-grid">
              {products.map((product) => {
                const header = (
                  <div className="home-card-image-wrapper">
                    <img
                      src={product.urlImagem || "/assets/images/placeholder.jpg"}
                      alt={product.nome}
                      className="home-product-image"
                    />
                  </div>
                );

                return (
                  <Card
                    key={product.id}
                    title={<span className="p-card-title">{product.nome}</span>}
                    subTitle={`R$ ${product.preco.toFixed(2)}`}
                    header={header}
                    className="home-card p-card shadow-sm home-card-clickable"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    <Button
                      label="Adicionar ao carrinho"
                      icon="pi pi-shopping-cart"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdd(product);
                      }}
                      className="p-button-sm home-add-to-cart-btn"
                    />

                  </Card>
                );
              })}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
