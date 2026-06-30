// FooterPage.tsx
import React from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";   // importe aqui

import "./Footer.css";

const FooterPage: React.FC = () => {
  return (
    <div className="footer-page-container">
      <div className="content-wrapper">
        <h2 className="home-title">Informações do site</h2>

        <div className="footer-grid">
          {/* Sobre */}
          <section className="footer-card">
            <h3 className="footer-card-title">Sobre a BeArt</h3>
            <p className="footer-text">
              A BeArt oferece produtos personalizados e criativos,
              com foco em qualidade, acabamento e experiência do cliente.
            </p>
            <p className="footer-text">
              Nosso objetivo é tornar cada presente único,
              com carinho em cada detalhe do processo.
            </p>
          </section>

          {/* Links úteis */}
          <section className="footer-card">
            <h3 className="footer-card-title">Links úteis</h3>
            <ul className="footer-links">
              <li>
                <Link to="/products" className="footer-link">
                  Lista de produtos
                </Link>
              </li>
              <li>
                <Link to="/orders" className="footer-link">
                  Meus pedidos
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="footer-link">
                  Finalizar compra
                </Link>
              </li>
              <li>
                <Link to="/enderecos" className="footer-link">
                  Endereços de entrega
                </Link>
              </li>
            </ul>
          </section>

          {/* Contato */}
          <section className="footer-card">
            <h3 className="footer-card-title">Contato</h3>
            <p className="footer-text">
              Em caso de dúvidas, pedidos especiais ou personalização,
              entre em contato pelos canais abaixo.
            </p>
            <p className="footer-text">
              E mail:{" "}
              <a href="mailto:contato@beart.com.br" className="footer-link">
                contato@beart.com.br
              </a>
            </p>
            <p className="footer-text">
              WhatsApp:{" "}
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                (46) 99913 9205
              </a>
            </p>
          </section>

          {/* Newsletter */}
          <section className="footer-card">
            <h3 className="footer-card-title">Novidades e promoções</h3>
            <p className="footer-text">
              Deixe seu e-mail para receber novidades,
              lançamentos e promoções exclusivas.
            </p>
            <div className="footer-newsletter">
              <span className="p-input-icon-left footer-newsletter-input">
                <InputText
                  placeholder="Seu e-mail"
                  className="w-full"
                />
              </span>
              <Button
                label="Cadastrar"
                className="footer-newsletter-button"
              />
            </div>
            <p className="footer-text footer-newsletter-help">
              Você poderá cancelar o recebimento quando desejar.
            </p>
          </section>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-text">
            BeArt, todos os direitos reservados.
          </p>
          <p className="footer-bottom-text">
            Desenvolvido com carinho para sua experiência de compra.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterPage;