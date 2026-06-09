const request = require("supertest");
const app = require("../app");

//POST http://localhost:3000/api/games
test("Criar um novo jogo", async () => {
    const response = await request(app).post("/api/games")
        .send({
            id: 1,
            title: "Rodrigo's Maze",
            genre: "Puzzle",
            release_year: 2026
        });
    expect(response.statusCode).toBe(200);
    expect(response.body.title).toBe("Rodrigo's Maze");
    //expect(response.body.id).toBe(1);
    expect(response.body.genre).toBe("Puzzle");
    expect(response.body.release_year).toBe(2026);
})
//POST com retorno de erros
test("Post com retorno de erro 500", async () => {
    const response = await request(app).post("/api/games").send({});
    expect(response.statusCode).toBe(500)
})