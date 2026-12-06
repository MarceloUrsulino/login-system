# Login System

API de autenticação backend feita em Node.js, com registro, login, recuperação de senha e proteção de rotas via JWT. Projeto de portfólio, construído com foco em segurança desde a base, não só funcionalidade.

## Stack

- Node.js + Express
- Sequelize + SQL (MySQL)
- bcrypt (hash de senha)
- jsonwebtoken (autenticação)
- express-rate-limit (proteção contra força bruta)
- Jest + Supertest (testes unitários e de rota)

## Funcionalidades

- **Registro** (`POST /user/register`): valida nome, e-mail, senha e confirmação de senha antes de criar o usuário. Senha nunca é salva em texto puro, sempre com hash via bcrypt.
- **Login** (`POST /user/login`): autentica o usuário e retorna um token JWT com validade de 4 horas.
- **Recuperação de senha** (`POST /user/resetpassword`): rota protegida, exige token JWT válido.

## Segurança

Alguns pontos de segurança foram revisados e corrigidos deliberadamente ao longo do desenvolvimento:

- **Mensagem genérica no login.** E-mail inexistente e senha incorreta retornam a mesma mensagem (`"Usuário ou senha incorreta."`) com status `401`, para não permitir que alguém descubra, por tentativa e erro, quais e-mails estão cadastrados no sistema (enumeração de usuários).
- **Expiração de token.** O JWT tem validade de 4 horas (`expiresIn`), para reduzir o risco de um token vazado continuar válido indefinidamente.
- **Diferenciação de erros no middleware de autenticação.** O `checkToken` distingue um token expirado de um token inválido/adulterado, retornando mensagens e tratamento específicos para cada caso.
- **Validação do algoritmo do JWT.** A verificação do token é restrita ao algoritmo `HS256`, prevenindo um ataque conhecido de troca de algoritmo (*algorithm confusion attack*).
- **Rate limit.** As rotas de login e registro aceitam no máximo 5 requisições por IP a cada 15 minutos, dificultando ataques de força bruta.

### Em aberto / próximos passos de segurança

- Tratamento de erros não capturados (`try/catch`) nos controllers, para evitar vazamento de stack trace em caso de falha inesperada.
- Exigir a senha atual na troca de senha (`resetPassword`), e não apenas o token.
- Testes automatizados para o rate limit.


## Testes

O projeto tem testes unitários (mockando banco, bcrypt e JWT) e testes de rota com Supertest, cobrindo os principais fluxos de sucesso e erro de cada endpoint, incluindo o middleware de autenticação.

```bash
npm test
```

## Como rodar localmente

```bash
# instalar dependências
npm install

# configurar variáveis de ambiente (.env)
# DB_HOST, DB_USER, DB_PASS, DB_NAME, JWT_SECRET

# subir o servidor
npm start
```

A API sobe por padrão em `http://localhost:3001`.
