import { db } from "./client";
import * as schema from "@/db/schema";
import { workoutSettingsState } from "@/types/settings-card";
import { eq, and } from "drizzle-orm";

export async function setActivetWorkout(id: number, status: 1 | 0) {
          const result = await db
            .update(schema.workouts)
            .set({isActive: status})
            .where(eq(schema.workouts.id, id))
          return result;
}

export async function restoreWorkoutValues(settingValue: number, workoutId: number, settingId: number){

           await setActivetWorkout(1,1);
           await db.update(schema.workoutValues)
              .set({ value: settingValue})
              .where(
                and(
                  eq(schema.workoutValues.workoutId, workoutId),
                  eq(schema.workoutValues.settingsId, settingId)
                )
              );
}

export async function createWorkout(settings: workoutSettingsState[],workoutName: string){
  const insertedId =  await db.insert(schema.workouts).values({name: workoutName}).returning({workoutId: schema.workouts.id});

  for (const setting of settings){
    await db.insert(schema.workoutValues).values({workoutId: insertedId[0].workoutId, settingsId: setting.id, value: setting.value})
  }

  return insertedId;
   
}

export async function updateWorkout(settings: workoutSettingsState[], workoutId: number, workoutName?: string){

  if(workoutName){
    await db.update(schema.workouts).set({name: workoutName}).where(eq(schema.workouts.id, workoutId)).returning({workoutId: schema.workouts.id});
  }

  for (const setting of settings){
    await db.update(schema.workoutValues).set({workoutId: workoutId, settingsId: setting.id, value: setting.value}).where(and(eq(schema.workoutValues.workoutId, workoutId),eq(schema.workoutValues.settingsId, setting.id)))
  }   
}

export async function deleteWorkout(workoutId: number){

  await Promise.all([db.delete(schema.workouts).where(eq(schema.workouts.id, workoutId)), db.delete(schema.workoutValues).where(eq(schema.workoutValues.workoutId, workoutId))])


}
