# Configuração do PostgreSQL

Este backend foi ajustado para usar PostgreSQL no lugar do H2.

## 1. Subir o banco pelo Docker

Na pasta `server`, execute:

```bash
docker compose up -d postgres
```

O banco criado será:

- Host: `localhost`
- Porta: `5432`
- Database: `ecommerce_admin`
- Usuário: `postgres`
- Senha: `postgres`

## 2. Rodar o backend

Depois que o container estiver rodando, execute o projeto pelo IntelliJ ou pelo Maven:

```bash
mvn spring-boot:run
```

A aplicação continua usando a porta `9090`.

## 3. Criação das tabelas

As tabelas e os dados iniciais são criados automaticamente pelo Flyway, usando os arquivos:

- `src/main/resources/db/migration/V1__create_tables.sql`
- `src/main/resources/db/migration/V2__insert_initial_data.sql`

Como `spring.jpa.hibernate.ddl-auto=none`, quem cria a estrutura do banco é o Flyway, não o Hibernate.

## 4. Observação importante

Se você já tiver criado o banco antes e quiser recriar tudo do zero durante os testes, pode apagar o volume do PostgreSQL:

```bash
docker compose down -v
docker compose up -d postgres
```

Isso apaga os dados locais do banco e faz o Flyway executar as migrations novamente quando o backend subir.
