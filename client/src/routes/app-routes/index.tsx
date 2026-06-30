import { Route, Routes } from "react-router-dom";
import { LoginPage } from "@/pages/login";
import { RegisterPage } from "@/pages/register";
import HomePage from "@/pages/home/HomePage";
import { RequireAuth } from "@/components/require-auth";
import { RequireAdmin } from "@/components/require-admin";
import { Layout } from "@/components/layout";
import { CategoryListPage } from "@/pages/category-list";
import { ProductListPage } from "@/pages/product-list";
import { ProductDetailPage } from "@/pages/product-detail";
import { NotFound } from "@/pages/not-found";
import { OrderListPage } from "@/pages/pedido-list";
import { DetalhesPedidoPage } from "@/pages/order/detalhes";
import CartPage from "@/pages/cart/CartPage";
import AddressListPage from "@/pages/address-list/AddressListPage";
import CheckoutPage from "@/pages/checkout/CheckoutPage";
import { AdminUsersPage } from "@/pages/admin-users";
import { AdminOrdersPage } from "@/pages/admin-pedido";
import { AdminDashboardPage } from "@/pages/admin-dashboard";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/" element={<Layout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route index element={<HomePage />} />
        <Route path="home" element={<HomePage />} />

        <Route path="categories" element={<CategoryListPage />} />

        <Route path="products" element={<ProductListPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />

        <Route path="carrinho" element={<CartPage />} />
        <Route path="cart" element={<CartPage />} />

        <Route element={<RequireAuth />}>
          <Route path="enderecos" element={<AddressListPage />} />
          <Route path="orders" element={<OrderListPage />} />
          <Route path="orders/:id" element={<DetalhesPedidoPage />} />
          <Route path="checkout" element={<CheckoutPage />} />

          <Route path="admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="admin/orders" element={<AdminOrdersPage />} />
          <Route path="admin/orders/:id" element={<DetalhesPedidoPage />} />
        </Route>

        <Route element={<RequireAdmin />}>
          <Route path="admin/users" element={<AdminUsersPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}