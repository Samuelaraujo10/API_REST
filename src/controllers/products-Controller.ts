// Controller responsável pela lógica das rotas de produtos (receber dados, validar e responder).
import { Request, Response } from "express";
import { z } from "zod";

// padronização de controllers
/**
 * index - GET para listar varios registros
 * show - GET para listar um registro específico
 * create - POST para criar um registro
 * update - PUT para atualizar um registro
 * delete - DELETE para deletar um registro
 */

export class ProductsController {
  // Lista produtos usando parâmetros de consulta (Query Params), ex.: GET /products?page=1&limit=10
  index(request: Request, response: Response) {
    // `request.query` contém os parâmetros passados após o `?` na URL
    const { page, limit } = request.query;

    response.send(`Produtos: ${page} de ${limit}`);
  }

  // Cria um novo produto validando os dados recebidos no corpo da requisição (POST /products)
  create(request: Request, response: Response) {
    // Define o esquema (formato e regras) esperado para o `request.body` usando Zod.
    // Por padrão, todos os campos no Zod são obrigatórios.
    const bodySchema = z.object({
      name: z
        .string({ required_error: "Nome é obrigatório" }) // exige tipo string e define mensagem se vier undefined
        .trim() // remove espaços em branco extras no início e no fim
        .min(4, { message: "Nome deve ter pelo menos 4 caracteres" }), // exige no mínimo 4 caracteres após o trim

      price: z
        .number({
          required_error: "Preço é obrigatório", // mensagem quando o campo não é enviado
          invalid_type_error: "Preço deve ser um número", // mensagem quando o valor não é number (ex.: string)
        })
        //.gte(10, { message: "Preço deve ser maior ou igual a 10" }) // .gte significa "greater than or equal to"
        .positive({ message: "Preço deve ser maior que zero" }), // exige número estritamente maior que 0 (> 0). // .nullish permite que o valor seja nulo ou indefinido, e .default() define um valor padrão caso o valor seja nulo ou indefinido.
    });

    // Valida `request.body` contra o schema acima:
    // - Se estiver válido, retorna os dados tipados e já tratados (ex.: `name` sem espaços extras).
    // - Se falhar, lança automaticamente um `ZodError`, capturado pelo middleware de erro em `server.ts`.
    const { name, price } = bodySchema.parse(request.body);

    /*
    if (!name.trim()) {
      throw new AppError("Nome do produto é obrigatório");
    }

    if (!price.trim()) {
      throw new AppError("Preço do produto é obrigatório");
    }

    if (price < 0) {
      throw new AppError("Preço do produto deve ser maior que zero");
    }
    */

    // throw new Error("Erro ao tentar criar o produto!");

    // throw new AppError("Erro ao tentar criar o produto!");

    // response.status(201).send(`Produto ${name} no valor de R$${price} foi criado com sucesso.`);
    // Status 201 (Created) indica que um recurso foi criado com sucesso.
    // `request.user_id` foi preenchido antes pelo middleware `myMiddleware`.
    response.status(201).json({ name, price, user_id: request.user_id });
  }

  // Métodos reservados para seguir o padrão REST (ainda não implementados)
  show(request: Request, response: Response) {}

  update(request: Request, response: Response) {}

  delete(request: Request, response: Response) {}
}
