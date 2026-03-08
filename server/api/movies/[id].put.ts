import { and, eq } from "drizzle-orm";
import { movies } from "../../db/schema";
import { movieSchema } from "../../../app/types/movies";

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const params = getRouterParams(event);
  const id = Number(params.id);

  if (!id || Number.isNaN(id)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid movie id",
    });
  }

  const body = await readBody(event);
  const data = movieSchema.parse(body);

  await db
    .update(movies)
    .set(data)
    .where(and(eq(movies.id, id), eq(movies.userId, user.id)));

  return { success: true };
});

