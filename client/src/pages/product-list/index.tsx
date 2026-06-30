import { useEffect, useRef, useState, useMemo } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { useNavigate } from "react-router-dom";

import type { IProduct } from "@/commons/types";
import ProductService from "@/services/product-service";
import { addItem } from "@/services/carr-service";

import "@/pages/home/HomePage.css";

type ProductRow = IProduct & { imagemUrl?: string; urlImagem?: string };
type CategoryOption = { label: string; value: number };

export const ProductListPage = () => {
  const [data, setData] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const { findAll } = ProductService;
  const navigate = useNavigate();
  const toast = useRef<Toast>(null);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await findAll();
      if (response.status === 200) {
        setData(Array.isArray(response.data) ? response.data : []);
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Não foi possível carregar a lista de produtos.",
          life: 3000,
        });
      }
    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao comunicar com o servidor.",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (product: ProductRow) => {
    navigate(`/products/${product.id}`);
  };

  const handleAdd = (product: ProductRow) => {
    if (!product) return;

    addItem({
      id: product.id!,
      name: product.nome ?? "Produto",
      price: product.preco ?? 0,
      quantity: 1,
      imageUrl:
        product.urlImagem ||
        product.imagemUrl ||
        "/assets/images/placeholder.jpg",
    });

    toast.current?.show({
      severity: "success",
      summary: "Carrinho",
      detail: "Produto adicionado.",
      life: 2500,
    });
  };

  const categoryOptions: CategoryOption[] = useMemo(() => {
    const map = new Map<number, string>();
    data.forEach((p) => {
      const catId = (p as any).categoria?.id as number | undefined;
      const catNome = p.categoria?.nome as string | undefined;
      if (catId != null && catNome) {
        map.set(catId, catNome);
      }
    });

    const arr = Array.from(map, ([value, label]) => ({ label, value }));
    arr.sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));

    return arr;
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const hasSearch = q.length > 0;
    const allCategories = categoryId == null;

    return data.filter((p) => {
      const texto = [p.nome, p.descricao, p.categoria?.nome, String(p.id ?? "")]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = !hasSearch || texto.includes(q);

      if (allCategories) {
        return matchesSearch;
      }

      const catId = (p as any).categoria?.id;
      const matchesCategory = catId === categoryId;

      return matchesSearch && matchesCategory;
    });
  }, [data, query, categoryId]);

  return (
    <div className="home-container">
      <div className="content-wrapper">
        <Toast ref={toast} />

        <div className="pt-24">
          <h2 className="home-title">Produtos</h2>

          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="product-filter-bar">
              <InputText
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produto"
                className="product-search-input"
              />

              <Dropdown
                value={categoryId}
                options={categoryOptions}
                onChange={(e) => {
                  const value = e.value as number | null | undefined;
                  setCategoryId(value == null ? null : value);
                }}
                placeholder="Filtrar por categoria"
                className="product-category-dropdown"
                showClear
              />
            </div>
          </div>

          {loading && <p>Carregando produtos...</p>}
          {!loading && filtered.length === 0 && (
            <p>Nenhum produto encontrado.</p>
          )}

          <div className="home-cards-container">
            {!loading && filtered.length > 0 && (
              <div className="home-grid">
                {filtered.map((product) => {
                  const header = (
                    <div className="home-card-image-wrapper">
                      <img
                        src={
                          product.urlImagem ||
                          (product as any).imagemUrl ||
                          "/assets/images/placeholder.jpg"
                        }
                        alt={product.nome}
                        className="home-product-image"
                      />
                    </div>
                  );

                  return (
                    <Card
                      key={product.id}
                      title={
                        <span className="p-card-title">{product.nome}</span>
                      }
                      subTitle={
                        product.preco != null
                          ? `R$ ${product.preco.toFixed(2)}`
                          : "Preço indisponível"
                      }
                      header={header}
                      className="home-card p-card shadow-sm home-card-clickable"
                      onClick={() => handleOpen(product)}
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
    </div>
  );
};
