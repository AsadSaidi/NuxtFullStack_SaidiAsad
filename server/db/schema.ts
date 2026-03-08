import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull(),
  login: text("login"),
  password: text("password"),
});

export const movies = sqliteTable("movies", {
  id: integer("id").primaryKey(),
  userId: integer("user_id").notNull(),
  nombre: text("nombre").notNull(),
  year: integer("year").notNull(),
  genero: text("genero").notNull(),
  director: text("director").notNull(),
  presupuesto: integer("presupuesto").notNull(),
  productora: text("productora").notNull(),
  portada: text("portada"),
});
