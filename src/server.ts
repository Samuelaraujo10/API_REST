// Ponto de entrada da aplicação: cria o servidor HTTP, registra middlewares, rotas e tratamento global de erros.
import express, { NextFunction, Request, Response } from "express";
import { routes } from "./routes/index.js";
import { AppError } from "./utils/App-Error.js";
import { ZodError } from "zod";
import { ifError } from "assert";
import { error } from "console";

// Porta em que o servidor vai escutar as requisições localmente (http://localhost:3333)
const PORT = 3333;

// Cria a instância principal da aplicação Express
const app = express();

// Middleware nativo do Express que interpreta o corpo (body) das requisições em formato JSON
// e disponibiliza os dados em `request.body`. Deve vir ANTES das rotas.
app.use(express.json());

// Registra todas as rotas agrupadas da aplicação (definidas em src/routes/index.ts)
app.use(routes);

// Middleware global de tratamento de erros do Express.
// IMPORTANTE: precisa ter exatamente 4 parâmetros (error, request, response, next)
// e ficar DEPOIS de todas as rotas para capturar qualquer erro lançado por elas.
app.use(
  (error: any, request: Request, response: Response, next: NextFunction) => {
    // 1. Erros controlados/conhecidos da nossa aplicação (lançados com `throw new AppError(...)`)
    if (error instanceof AppError) {
      return response.status(error.statusCode).json({ message: error.message });
    }

    // 2. Erros de validação lançados pelo Zod quando `bodySchema.parse(...)` falha
    // `error.format()` organiza as mensagens de erro agrupadas por campo.
    if (error instanceof ZodError) {
      return response
        .status(400)
        .json({ message: "Erro de validação!", issues: error.format() });
    }

    // 3. Erros de sintaxe quando o cliente envia um JSON malformado no corpo da requisição
    if (error instanceof SyntaxError && "body" in error) {
      return response
        .status(400)
        .json({ message: "JSON inválido no corpo da requisição!" });
    }

    // 4. Fallback para qualquer erro inesperado (bug, falha externa etc.) -> Status 500
    response.status(500).json({ message: "Erro interno do servidor!" });
  },
);

// Inicia o servidor na porta configurada e executa o callback assim que estiver pronto
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
