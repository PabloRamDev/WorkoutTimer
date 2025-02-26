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

export async function getActiveWorkout() {
    const result = await db.query.workouts.findFirst({
      where: eq(schema.workouts.isActive, 1)
    })

    return result;
}


export async function getWorkoutNameById(id: number) {
  const result = await db.query.workouts.findFirst({
    where: eq(schema.workouts.id, id)
  })

  return result;

}

export async function getAllWorkouts(withoutDefault?: boolean){
  if(withoutDefault){
    const result = await db.select().from(schema.workouts).where(gt(schema.workouts.id, 1));
    return result
  } 
  const result = await db.select().from(schema.workouts)

    return result;
}

export async function getUserWorkouts(){


  const result = await db
  .select()
  .from(schema.workouts)
  .where(gt(schema.workouts.id, 1))
  .leftJoin(schema.workoutValues,
    eq(schema.workoutValues.workoutId, schema.workouts.id)
  );
return result;
 
}
