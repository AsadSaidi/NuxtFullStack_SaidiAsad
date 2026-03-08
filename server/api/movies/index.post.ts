import { movies } from "../../db/schema";
import { movieSchema } from "../../../app/types/movies";

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event);
  const db = useDb();

  const body = await readBody(event);
  const data = movieSchema.parse(body);

  await db.insert(movies).values({
    ...data,
    userId: user.id,
  });

  return { success: true };
});

