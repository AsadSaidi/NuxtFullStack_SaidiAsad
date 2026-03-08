import { eq } from "drizzle-orm";
import { movies } from "../../db/schema";

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const result = await db
    .select()
    .from(movies)
    .where(eq(movies.userId, user.id));

  return result;
});

