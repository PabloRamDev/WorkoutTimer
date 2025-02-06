-- Custom SQL migration file, put your code below! --
INSERT INTO "settings" ("id", "title", "value_type", "icon", "icon_dark", "background_color") VALUES
(1, 'Preparation', 'TIME', 'squat-icon.png', 'preparation-dark.png', 'REST-BLUE'),
(2, 'Work', 'TIME', 'work-icon.png', 'workout-icon-dark.png', 'WORK'),
(3, 'Rest', 'TIME', 'rest.png', 'rest-dark.png', 'REST'),
(4, 'Cycles', 'MULTIPLICATOR', 'cycle.png', NULL, NULL),
(5, 'Sets', 'MULTIPLICATOR', 'set.png', NULL, NULL),
(6, 'Rest Between Sets', 'TIME', 'rest-between-sets.png', 'rest-between-sets-dark.png', 'REST'),
(7, 'Finish', 'TIME', 'rest-between-sets.png', 'rest-between-sets-dark.png', 'DANGER');

INSERT INTO "workouts" ("id", "name", "created_at", "last_used") VALUES
(1, 'Default Workout', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO "workoutValues" ("workout_id", "setting_id", "value") VALUES
(1, 1, 10),  -- Preparation: 10 seconds
(1, 2, 10),  -- Work: 10 seconds
(1, 3, 10),  -- Rest: 10 seconds
(1, 4, 8),   -- Cycles: 8
(1, 5, 1),   -- Sets: 1
(1, 6, 10),  -- Rest Between Sets: 10 seconds
(1, 7, 0);   -- Finish: 0 seconds
