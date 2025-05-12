import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  valueType: text("value_type").notNull(),
  icon: text("icon"),
  iconDark: text("icon_dark"),
  backgroundColor: text("background_color"),
});

export const workouts = sqliteTable("workouts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  isActive: integer("is_active").default(0),
  createdAt: text("created_at").default(sql`(CURRENT_TIMESTAMP)`),
  lastUsed: text("last_used").default(sql`(CURRENT_TIMESTAMP)`),
});

export const workoutValues = sqliteTable("workoutValues", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    workoutId: integer("workout_id").notNull()
    .references(() => workouts.id),
    settingsId: integer("setting_id").notNull()
    .references(() => settings.id),
    value: integer("value").notNull()
});

export const workoutHistory = sqliteTable("workoutHistory", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  workoutId: integer("workout_id").notNull()
  .references(() => workouts.id),
  totalTime: text("total_time").notNull(),
  dateTime: text("dateTime").notNull()
});

// Export Interfaces in your app
export type settings = typeof settings.$inferSelect;
export type workout = typeof workouts.$inferSelect;
export type workoutValues = typeof workoutValues.$inferSelect;
