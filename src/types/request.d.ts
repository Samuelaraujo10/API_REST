// Arquivo de declaração de tipos (.d.ts) do TypeScript.
// Usa "Declaration Merging" para estender a interface `Request` do Express
// e avisar ao TypeScript que `request.user_id` existe em qualquer rota/middleware.
declare namespace Express {
  export interface Request {
    user_id: string;
  }
}
