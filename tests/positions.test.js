const request = require("supertest");
const express = require("express");
const { Position } = require("../models");
const positionRouter = require("../routes/position"); 

const app = express();

app.use(express.json());
app.use("/position", positionRouter); 

jest.mock("../models");

describe("API positions routes", () => {
    
    // --- GET /position ---
    describe("GET positions", () => {
        it("Deve retornar todas as posições", async () => {
            const mockPositions = [
                { id: 1, title: "Developer", salary: 8000 },
                { id: 2, title: "Manager", salary: 15000 }
            ];

            Position.findAll.mockResolvedValue(mockPositions);

            const response = await request(app).get("/position");

            expect(response.statusCode).toEqual(200);
            expect(response.body).toEqual(mockPositions);
        });
    });

    // --- POST /position ---
    describe("POST positions", () => {
        it("Deve criar uma nova posição com sucesso", async () => {
            const newPosition = { title: "Designer", salary: 12000 };
            const createdPosition = { id: 3, ...newPosition };

            Position.create.mockResolvedValue(createdPosition);

            const response = await request(app)
                .post("/position")
                .send(newPosition);

            expect(response.statusCode).toEqual(201);
            expect(response.body).toEqual(createdPosition);
            expect(Position.create).toHaveBeenCalledWith(newPosition);
        });

        it("Deve retornar erro 400 ao tentar criar uma posição sem título", async () => {
            const invalidPosition = { salary: 12000 }; // Sem o campo title

            const response = await request(app)
                .post("/position")
                .send(invalidPosition);

            expect(response.statusCode).toEqual(400);
            expect(response.body).toHaveProperty("error"); // Garante que a API respondeu um objeto com propriedade 'error' ou 'message'
        });
    });

});