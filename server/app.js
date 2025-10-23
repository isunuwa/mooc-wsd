import { Hono } from "@hono/hono";
import { cors } from "@hono/hono/cors";
import { logger } from "@hono/hono/logger";
import postgres from "postgres";

// importing all functions from bookRepository.js as bookRepository
import * as bookRepository from "./repositories/bookRepository.js";

const app = new Hono();
const sql = postgres();

app.use("/*", cors());
app.use("/*", logger());

app.get("/", (c) => c.json({ message: "Hello world!" }));
// other imports

// other functionality
app.post("/books", async (c) => {
  const book = await c.req.json();
  const newBook = await bookRepository.create(book);
  return c.json(newBook);
});
app.get("/books", async (c) => {
  const books = await bookRepository.readAll();
  return c.json(books);
});

app.get("/books/:id", async (c) => {
  const id = c.req.param("id");
  const book = await bookRepository.readOne(id);
  return c.json(book);
});

app.put("/books/:id", async (c) => {
  const id = c.req.param("id");
  const book = await c.req.json();
  const updatedBook = await bookRepository.update(id, book);
  return c.json(updatedBook);
});

app.delete("/books/:id", async (c) => {
  const id = c.req.param("id");
  const deletedBook = await bookRepository.remove(id);
  return c.json(deletedBook);
});

// other functionality

export default app;
