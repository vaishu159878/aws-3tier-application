
import { test, before, after } from "node:test";
import assert from "node:assert";
import request from "supertest";
import app from "../src/app.js";
import pg from "pg";

const originalQuery = pg.Pool.prototype.query;

before(() => {
  pg.Pool.prototype.query = async (sql) => {
    if (sql.includes("SELECT 1")) {
      return { rows: [{ "?column?": 1 }] };
    }

    if (sql.includes("SELECT * FROM tasks")) {
      return {
        rows: [
          {
            id: 1,
            title: "Learn AWS",
            description: "Practice cloud",
            completed: false
          }
        ]
      };
    }

    if (sql.includes("INSERT INTO tasks")) {
      return {
        rows: [
          {
            id: 2,
            title: "Learn Docker",
            description: "Practice containers",
            completed: false
          }
        ]
      };
    }

    if (sql.includes("DELETE FROM tasks")) {
      return { rows: [], rowCount: 0 };
    }

    throw new Error("Unexpected database query");
  };
});

after(() => {
  pg.Pool.prototype.query = originalQuery;
});

test("GET /api/health should return healthy status", async () => {
  const response = await request(app).get("/api/health");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body.status, "healthy");
});

test("GET /api/tasks should return task records", async () => {
  const response = await request(app).get("/api/tasks");

  assert.strictEqual(response.status, 200);
  assert.strictEqual(response.body[0].title, "Learn AWS");
});

test("POST /api/tasks should reject an empty title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({ title: " " });

  assert.strictEqual(response.status, 400);
  assert.strictEqual(response.body.error, "Task title is required");
});

test("POST /api/tasks should create a task", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Learn Docker",
      description: "Practice containers"
    });

  assert.strictEqual(response.status, 201);
  assert.strictEqual(response.body.title, "Learn Docker");
});

test("DELETE /api/tasks/:id should return 404 for missing task", async () => {
  const response = await request(app).delete("/api/tasks/999");

  assert.strictEqual(response.status, 404);
  assert.strictEqual(response.body.error, "Task not found");
});
