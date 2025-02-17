import { db } from "./client";
import * as schema from "@/db/schema";
import { eq, gt } from "drizzle-orm";

export async function getWorkoutById(id: number) {
          const result = await db
            .select()
            .from(schema.workoutValues)
            .where(eq(schema.workoutValues.workoutId, id))
            .leftJoin(
              schema.settings,
              eq(schema.settings.id, schema.workoutValues.settingsId)
            );
          return result;
}

export async function getAllWorkouts(){
    const result = await db.select().from(schema.workouts);
    return result;
}

export async function getUserWorkouts(){
  const result = await db
  .query.workoutValues.findMany({
    where : gt(schema.workoutValues.workoutId, 1),
    with:{
      settings: {
        where: eq(schema.settings.id, schema.workoutValues.settingsId)
      }
    }
  })
 
return result;
}
