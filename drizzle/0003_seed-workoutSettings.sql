-- Custom SQL migration file, put your code below! --
INSERT INTO "workouts" ("id", "name", "created_at", "last_used") VALUES
(1, 'Default Workout', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);