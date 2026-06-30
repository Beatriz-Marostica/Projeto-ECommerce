import React, { useEffect, useState } from "react";
import { Menubar } from "primereact/menubar";
import { MenuItem } from "primereact/menuitem";
import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/hooks/use-auth";
import { getItems } from "@/services/carr-service";

const TopMenu: React.FC = () => {
  const navigate = useNavigate();
  const { authenticated, authenticatedUser, handleLogout, isAdmin } = useAuth();
  const user = authenticatedUser?.displayName ?? "";
  const [cartQty, setCartQty] = useState<number>(0);

  const refreshCart = () => {
    const items = getItems();
    const qty = items.reduce((s, it) => s + (it.quantity || 0), 0);
    setCartQty(qty);
  };

  useEffect(() => {
    refreshCart();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cart") refreshCart();
    };
    const onCartChanged = () => refreshCart();
    window.addEventListener("storage", onStorage);
    document.addEventListener("cart:changed", onCartChanged);
    window.addEventListener("focus", refreshCart);
    return () => {
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("cart:changed", onCartChanged);
      window.removeEventListener("focus", refreshCart);
    };
  }, []);

  const handleLogoutClick = () => {
    handleLogout();
    navigate("/login");
  };

  const items: MenuItem[] = [
    {
      label: "Produtos",
      icon: "pi pi-box",
      items: [
        {
          label: "Lista de Produtos",
          icon: "pi pi-list",
          command: () => navigate("/products"),
        },
      ],
    },
    {
      label: "Pedidos",
      icon: "pi pi-calendar",
      items: [
        {
          label: "Lista de Pedidos",
          icon: "pi pi-list",
          command: () => {
            if (!authenticated) {
              return;
            }
            navigate("/orders");
          },
          disabled: !authenticated,
        },
      ],
    },
    ...(authenticated
      ? [
        {
          label: "Administração",
          icon: "pi pi-cog",
          items: [
            {
              label: "Painel Administrativo",
              icon: "pi pi-chart-bar",
              command: () => navigate("/admin/dashboard"),
            },
            {
              label: "Pedidos",
              icon: "pi pi-shopping-bag",
              command: () => navigate("/admin/orders"),
            },
            ...(isAdmin()
              ? [
                {
                  label: "Usuários",
                  icon: "pi pi-users",
                  command: () => navigate("/admin/users"),
                },
              ]
              : []),
          ],
        },
      ]
      : []),
  ];

  const start = (
    <div
      className="flex align-items-center gap-2 cursor-pointer"
      onClick={() => navigate("/")}
    >
      <img
        src="/assets/images/logo4.png"
        alt="Logo"
        height={56}
        style={{ objectFit: "contain" }}
      />
    </div>
  );

  const end = (
    <div className="flex align-items-center gap-4">
      <div
        className="relative cursor-pointer"
        onClick={() => navigate("/carrinho")}
        aria-label="Abrir carrinho"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") navigate("/carrinho");
        }}
      >
        <i className="pi pi-shopping-cart text-gray-700 text-xl" />
        {cartQty > 0 && (
          <Badge
            value={cartQty}
            severity="info"
            className="absolute -top-2 -right-2"
          />
        )}
      </div>

      {authenticated ? (
        <>
          <span className="font-semibold hidden sm:block">{user}</span>
          <Button
            icon="pi pi-sign-out"
            className="p-button-text"
            onClick={handleLogoutClick}
            aria-label="Sair"
          />
        </>
      ) : (
        <Button
          label="Entrar"
          icon="pi pi-sign-in"
          className="p-button-text"
          onClick={() => navigate("/login")}
          aria-label="Ir para login"
        />
      )}
    </div>
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 1000,
        backgroundColor: "var(--surface-ground)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
      className="fixed top-0 left-0 w-full z-50"
    >
      <Menubar model={items} start={start} end={end}

        style={{
          backgroundColor: "#f4e9e2ff",
          border: "none",
        }} />
    </div>
  );
};

export default TopMenu;
