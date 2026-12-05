// Classe de erro personalizada para representar erros previstos da regra de negócio (ex.: 400, 404).
// Permite diferenciar erros da aplicação (tratados com `instanceof AppError` em `server.ts`)
// de erros inesperados do servidor (status 500).
class AppError {
  message: string;
  statusCode: number;

  // `statusCode` tem valor padrão 400 (Bad Request) caso não seja informado
  constructor(message: string, statusCode: number = 400) {
    this.message = message;
    this.statusCode = statusCode;
  }
}

export { AppError };
