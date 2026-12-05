// Middleware: função executada ENTRE a chegada da requisição e o controller.
// Pode inspecionar/modificar `request` e `response`, bloquear a requisição ou chamar `next()` para continuar.
import { NextFunction, Request, Response } from "express";

export function myMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  // Adiciona uma informação customizada na requisição (tipada em src/types/request.d.ts)
  // para que o controller consiga acessá-la depois via `request.user_id`
  request.user_id = "12345";

  console.log("Teste bem sucedido!");

  // `next()` libera o fluxo para o próximo middleware ou para o controller da rota.
  // Se não chamar `next()` (nem enviar uma resposta), a requisição fica travada esperando.
  return next();
}
