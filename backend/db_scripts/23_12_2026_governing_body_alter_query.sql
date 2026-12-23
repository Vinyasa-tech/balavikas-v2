ALTER TABLE governing_body
ADD COLUMN department_id INT NULL AFTER created_at;



ALTER TABLE governing_body
ADD CONSTRAINT fk_governing_body_department
FOREIGN KEY (department_id)
REFERENCES governing_body_departments(id)
ON UPDATE CASCADE
ON DELETE RESTRICT;