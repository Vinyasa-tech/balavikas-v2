
ALTER TABLE `governing_body`
ADD CONSTRAINT `fk_governing_body_department`
FOREIGN KEY (`department_id`)
REFERENCES `governing_body_departments` (`id`)
ON DELETE SET NULL
ON UPDATE CASCADE;




CREATE TABLE `governing_body_departments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `department_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;



CREATE TABLE `trustees` (
  `id` int NOT NULL AUTO_INCREMENT,
  `trustees_name` varchar(255) NOT NULL,
  `trustees_designation` varchar(255) NOT NULL,
  `trustees_message` text NOT NULL,
  `trustees_photo` varchar(500) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;