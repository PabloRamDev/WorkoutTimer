-- Custom SQL migration file, put your code below! --
ALTER TABLE "workouts" ADD COLUMN "is_active" INTEGER DEFAULT 0;
--> statement-breakpoint
UPDATE "workouts" SET is_active = 1 WHERE id = 1;