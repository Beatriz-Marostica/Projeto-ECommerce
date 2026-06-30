INSERT INTO tb_authority(authority) VALUES ('ROLE_ADMIN');
INSERT INTO tb_authority(authority) VALUES ('ROLE_USER');

--user
INSERT INTO tb_user(display_name, username,email, password, ativo) VALUES ('Administrador', 'admin','mbea855@gmail.com', '$2a$10$k0CPRg/eWP5DEqIg/FSlx.IG6fKNTGX91cZZMplmWaE9/7mNvORjG', true);
INSERT INTO tb_user(display_name, username,email, password, ativo) VALUES ('Teste', 'teste','marosticabeatriz333@gmail.com', '$2a$10$xwiSoEV138ZZVnd.d8Ztg.F79LKtqYXde0GShsx2DRJldpyn9Ap6C', true);

--admin
INSERT INTO tb_user_authorities(user_id, authority_id) SELECT u.id, a.id FROM tb_user u JOIN tb_authority a ON a.authority = 'ROLE_ADMIN' WHERE u.username = 'admin';
INSERT INTO tb_user_authorities(user_id, authority_id) SELECT u.id, a.id FROM tb_user u JOIN tb_authority a ON a.authority = 'ROLE_USER' WHERE u.username = 'Teste';

-- categorias
INSERT INTO tb_categoria (nome) VALUES ('Abstratos');
INSERT INTO tb_categoria (nome) VALUES ('Paisagens');
INSERT INTO tb_categoria (nome) VALUES ('Animais');
INSERT INTO tb_categoria (nome) VALUES ('Arte Clássica');
INSERT INTO tb_categoria (nome) VALUES ('Fotografias');

-- produtos
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato','Tela em canvas com moldura de madeira, 70x100cm, pintura digital com formas geométricas coloridas.',299.90,'https://images.unsplash.com/photo-1566807387450-b74aea0e727e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Minimalistas','Kit com 3 quadros 40x60cm cada, tons neutros, impressão em alta resolução.',459.00,'https://images.unsplash.com/photo-1536851101967-55988a52f455?q=80&w=1153&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Paisagem Montanhas','Quadro decorativo em canvas, 80x120cm, cores quentes, ideal para sala de estar.',389.90,'https://images.unsplash.com/photo-1759478438867-e88abc892a39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Leão Realista','Quadro decorativo com imagem de leão em cores vibrantes, 60x90cm.',279.99,'https://images.unsplash.com/photo-1746527423572-1f41d733a924?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato de Gato','Arte digital em canvas, 50x70cm, estilo colorido moderno.',199.99,'https://images.unsplash.com/photo-1612760721786-a42eb89aba02?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Clássico','Obra clássica em estilo renascentista, impressão em alta definição sobre canvas com moldura premium, tamanho 60x90cm.',399.99,'https://images.unsplash.com/photo-1762766768746-6ffcb5610955?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Noite Estrelada','Reprodução em canvas da icônica pintura de Van Gogh, 80x100cm.',459.90,'https://images.unsplash.com/photo-1742593323531-c6c4dcd12351?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Cidade Antiga','Fotografia artística em preto e branco, 70x100cm, moldura preta.',249.90,'https://images.unsplash.com/photo-1680263131370-1b48a512bf08?q=80&w=1062&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Aurora ','Fotografia em alta resolução impressa em canvas, 100x70cm.',349.90,'https://images.unsplash.com/photo-1747633126452-dee49902fc6e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Urbano','Tela em canvas 70x100cm, composição geométrica inspirada em arquitetura de cidades modernas.',319.90,'https://images.unsplash.com/photo-1613206468203-fa00870edf79?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato com Linhas','Quadro de 60x80cm, linhas e formas coloridas sobre fundo claro, ideal para escritório.',279.90,'https://images.unsplash.com/photo-1566807387450-b74aea0e727e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Lago Tranquilo','Quadro decorativo 80x100cm, lago sereno ao amanhecer, cores suaves para quarto.',359.90,'https://images.unsplash.com/photo-1752768826167-76e7377d4421?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Cachoeira Tropical','Tela em canvas 70x90cm, cachoeira em mata exuberante, toque natural e vibrante.',349.90,'https://images.unsplash.com/photo-1759483607793-d262128100ab?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Elefante em Perfil','Imagem realista de elefante em perfil, 60x90cm, impressão em alta definição.',299.90,'https://images.unsplash.com/photo-1746527423572-1f41d733a924?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Coruja Noturna','Quadro 50x70cm, coruja em detalhes minuciosos, fundo escuro que destaca o olhar.',239.90,'https://images.unsplash.com/photo-1760697660239-d39c42a5c042?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Releitura O Nascimento de Vênus','Reprodução artística em canvas 80x120cm, moldura premium, tema clássico renascentista.',529.90,'https://images.unsplash.com/photo-1762766768746-6ffcb5610955?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',4)
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Retrato Clássico Masculino','Quadro estilo clássico, retrato masculino em tons terrosos, 60x80cm.',379.90,'https://images.unsplash.com/photo-1724778095377-16f15abdd968?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Prédios em Reflexo','Foto artística 70x100cm, reflexos de edifícios em água, impressão em preto e branco.',269.90,'https://images.unsplash.com/photo-1762423095913-7f9ff4d1c8d5?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Flores ao Vento','Imagem de flores em movimento, 60x80cm, cores vibrantes, ideal para sala.',229.90,'https://images.unsplash.com/photo-1695221805556-ded0f48bdd08?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',5);

INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Cores Vivas','Tela em canvas 60x90cm, arte abstrata com cores intensas para sala moderna.',289.90,'https://picsum.photos/seed/abstrato1/900/600',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Orgânico','Quadro 70x100cm, pinceladas fluidas em composição artística contemporânea.',319.90,'https://picsum.photos/seed/abstrato2/900/600',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Multicolorido','Pintura digital com mistura de cores vibrantes, tamanho 80x120cm.',349.90,'https://picsum.photos/seed/abstrato3/900/600',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Pinceladas Livres','Tela 50x70cm, traços expressivos em alto contraste, ideal para escritório.',239.90,'https://picsum.photos/seed/abstrato4/900/600',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Abstrato Swirl','Quadro decorativo 80x100cm, formas abstratas em espiral com fundo escuro.',329.90,'https://picsum.photos/seed/abstrato5/900/600',1);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Montanhas ao Amanhecer','Quadro 90x130cm, lago refletindo montanhas ao nascer do sol.',399.90,'https://picsum.photos/seed/paisagem1/900/600',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Lago com Flores','Tela 70x110cm, paisagem com lago e flores silvestres em primeiro plano.',359.90,'https://picsum.photos/seed/paisagem2/900/600',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Montanha Turquesa','Quadro 80x120cm, lago turquesa com montanhas nevadas ao fundo.',379.90,'https://picsum.photos/seed/paisagem3/900/600',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Lago ao Entardecer','Tela em canvas 70x100cm, pequeno lago entre montanhas ao pôr do sol.',349.90,'https://picsum.photos/seed/paisagem4/900/600',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Paisagem Alpes Espelhados','Quadro 100x140cm, montanhas nevadas refletidas em lago sereno.',429.90,'https://picsum.photos/seed/paisagem5/900/600',2);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Leão Pop Art','Quadro 60x90cm, ilustração de leão com fundo artístico moderno.',289.90,'https://picsum.photos/seed/leao1/900/600',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Leão Azul e Marrom','Tela 70x100cm, pintura artística de leão com tons azulados.',319.90,'https://picsum.photos/seed/leao2/900/600',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Leão em Aquarela','Quadro 60x80cm, pintura em aquarela com leão em estilo artístico.',279.90,'https://picsum.photos/seed/leao3/900/600',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Retrato Leão Intenso','Imagem artística em close de leão, impressão em alta definição 60x90cm.',299.90,'https://picsum.photos/seed/leao4/900/600',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Quadro Leão na Rocha','Pintura artística de leão sobre rocha, canvas 80x120cm.',339.90,'https://picsum.photos/seed/leao5/900/600',3);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Galeria Clássica em Museu','Quadro 80x120cm, fotografia de sala com pinturas clássicas em molduras douradas.',359.90,'https://picsum.photos/seed/classica1/900/600',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Cena Clássica Banquete','Reprodução em canvas 90x130cm de pintura clássica com cena de banquete.',429.90,'https://picsum.photos/seed/classica2/900/600',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Pintura Histórica em Galeria','Quadro 80x100cm, imagem de grande pintura histórica em museu.',339.90,'https://picsum.photos/seed/classica3/900/600',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Mona Lisa em Exposição','Fotografia artística da Mona Lisa em museu, impressa em canvas 70x90cm.',379.90,'https://picsum.photos/seed/classica4/900/600',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Teto Clássico Decorado','Quadro 80x120cm, pintura de teto em estilo renascentista com detalhes dourados.',399.90,'https://picsum.photos/seed/classica5/900/600',4);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Rua Noturna Neon','Foto 60x90cm, rua movimentada com placas em neon em cidade asiática.',259.90,'https://picsum.photos/seed/foto1/900/600',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Multidão Urbana','Imagem 70x100cm, rua cheia de pessoas em grande cidade à noite.',269.90,'https://picsum.photos/seed/foto2/900/600',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Rua Hong Kong','Foto artística 60x80cm, cena urbana noturna com letreiros luminosos.',249.90,'https://picsum.photos/seed/foto3/900/600',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Cidade à Beira Mar','Quadro fotográfico 70x110cm, cidade iluminada refletida em água à noite.',289.90,'https://picsum.photos/seed/foto4/900/600',5);
INSERT INTO tb_produto (nome, descricao, preco, url_imagem, categoria_id) VALUES ('Fotografia Rua Noturna Clássica','Imagem 60x90cm, rua escura com postes de luz e prédios históricos.',239.90,'https://picsum.photos/seed/foto5/900/600',5);


-- endereços
INSERT INTO tb_endereco (usuario_id, logradouro, complemento, cep, bairro, cidade, estado, numero) VALUES (1,'Av. Paulista','Ap 1203, Bloco B','01311-000','Bela Vista','São Paulo','SP','1570');
INSERT INTO tb_endereco (usuario_id, logradouro, complemento, cep, bairro, cidade, estado, numero) VALUES (1,'Rua das Palmeiras',NULL,'88010-400','Centro','Florianópolis','SC','245');
INSERT INTO tb_endereco (usuario_id, logradouro, complemento, cep, bairro, cidade, estado, numero) VALUES (2,'Rua XV de Novembro','Sala 402','80020-310','Centro','Curitiba','PR','1289');
INSERT INTO tb_endereco (usuario_id, logradouro, complemento, cep, bairro, cidade, estado, numero) VALUES (2,'Av. Beira Mar',NULL,'60165-121','Meireles','Fortaleza','CE','3000');

-- pedido
INSERT INTO tb_pedido (data, user_id, status) VALUES ('2025-09-20',1, 'PAGO');
INSERT INTO tb_pedido (data, user_id, status) VALUES ('2025-09-23',2, 'PAGO');

-- itens do pedido
INSERT INTO tb_itens_pedido ( preco, quantidade, pedido_id, produto_id) VALUES (299.90,1, 1, 1);
INSERT INTO tb_itens_pedido ( preco, quantidade, pedido_id, produto_id) VALUES (389.90,2, 1, 3);
INSERT INTO tb_itens_pedido ( preco, quantidade, pedido_id, produto_id) VALUES (199.90,1, 2, 2);
INSERT INTO tb_itens_pedido ( preco, quantidade, pedido_id, produto_id) VALUES (260.00,2, 2, 4);


