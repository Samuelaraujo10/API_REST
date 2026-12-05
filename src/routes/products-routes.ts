// Define as rotas específicas do recurso "products" e conecta cada uma ao seu método no controller.
import { myMiddleware } from "../middlewares/my-middleware.js";
import { Router } from "express";
import { ProductsController } from "../controllers/products-Controller.js";

// Roteador dedicado apenas às rotas de produtos
const productsRouter = Router();
// Instancia o controller para usar seus métodos (index, create, etc.)
const productsController = new ProductsController();

// utilizando o midleware em todas as rotas de forma global
// obs: so funcionara se o midleware for chamado antes das rotas que deseja validar
// productsRouter.use(myMiddleware);

// GET /products -> chama `productsController.index` para listar produtos
productsRouter.get("/", productsController.index);

// midleware aplicado em rotas especificas.
// POST /products -> executa primeiro `myMiddleware` e, ao chamar `next()`, executa `productsController.create`
productsRouter.post("/", myMiddleware, productsController.create);

export { productsRouter };
