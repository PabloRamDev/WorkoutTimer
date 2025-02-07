-- Custom SQL migration file, put your code below! --
INSERT INTO "settings" ("id", "title", "value_type", "icon", "icon_dark", "background_color") VALUES
(1, 'Preparation', 'TIME', 'squat-icon.png', 'preparation-dark.png', 'REST-BLUE'),
(2, 'Work', 'TIME', 'work-icon.png', 'workout-icon-dark.png', 'WORK'),
(3, 'Rest', 'TIME', 'rest.png', 'rest-dark.png', 'REST'),
(4, 'Cycles', 'MULTIPLICATOR', 'cycle.png', NULL, NULL),
(5, 'Sets', 'MULTIPLICATOR', 'set.png', NULL, NULL),
(6, 'Rest Between Sets', 'TIME', 'rest-between-sets.png', 'rest-between-sets-dark.png', 'REST'),
(7, 'Finish', 'TIME', 'rest-between-sets.png', 'rest-between-sets-dark.png', 'DANGER');
