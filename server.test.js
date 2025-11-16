const request = require("supertest");
// Importa *apenas* o 'app' do seu server.js refatorado
const app = require("./server");

describe("Testes da API", () => {
  // Teste de "saúde" da API
  it('Deve retornar 200 e "OK" na rota /health-check', async () => {
    // O 'request(app)' usa o app importado sem precisar
    // que o servidor esteja rodando na porta 1988
    const response = await request(app).get("/health-check");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("OK");
  });

  // Você pode adicionar mais testes HTTP aqui se criar mais rotas
});
