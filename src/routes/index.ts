// Arquivo centralizador de rotas: junta todos os grupos de rotas da API em um único Router.
import { Router } from "express";
import { productsRouter } from "./products-routes.js";

// Cria um roteador principal do Express
const routes = Router();

// Todas as rotas definidas em `productsRouter` passam a ter o prefixo "/products"
// Ex.: "/" em products-routes.ts vira "/products"
routes.use("/products", productsRouter);

export { routes };
