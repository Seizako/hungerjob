-- MySQL dump 10.13  Distrib 8.0.43, for Linux (x86_64)
--
-- Host: 127.0.0.1    Database: hungerjob
-- ------------------------------------------------------
-- Server version	8.0.43-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `advertisements`
--

DROP TABLE IF EXISTS `advertisements`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `advertisements` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Primary Key',
  `companie_id` int NOT NULL,
  `description` varchar(5000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `contract_type` varchar(70) NOT NULL,
  `salary` int NOT NULL,
  `contract_number` int NOT NULL,
  `participation_number` int NOT NULL,
  `status` varchar(30) NOT NULL,
  `skill_required` varchar(255) NOT NULL,
  `create_date` date DEFAULT (curtime()),
  `title` varchar(150) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Table pour les offres';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `advertisements`
--

/*!40000 ALTER TABLE `advertisements` DISABLE KEYS */;
INSERT INTO `advertisements` VALUES (1,1,'We’re looking for a curious and pragmatic Full-Stack Developer to join our small, fast-moving team. You’ll own features end-to-end — from shaping UX and building resilient APIs to shipping polished front-end experiences. You’ll work with modern JavaScript/TypeScript stacks, collaborate closely with product and design, and help turn ambiguous problems into reliable, testable solutions. Ideal candidates are comfortable across the stack, write readable code, care about performance and UX, and enjoy mentoring peers while learning new tools.','2025-12-12','2026-12-12','CDD',1700,2,1,'OUVERT','SQL, PHP, JS, C#','2025-10-07','Developer Full Stack'),(2,2,'We’re seeking a motivated DevOps Engineer to help us strengthen and scale our infrastructure. You’ll work closely with developers to automate deployments, improve CI/CD pipelines, and ensure our applications are secure, reliable, and easy to maintain.','2026-02-15','2026-06-30','CDD',1900,1,0,'OUVERT','AWS, DOCKER, PYTHON','2025-10-13','DevOPS SRE');
/*!40000 ALTER TABLE `advertisements` ENABLE KEYS */;

--
-- Table structure for table `companies`
--

DROP TABLE IF EXISTS `companies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `companies` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Primary Key',
  `name` varchar(150) NOT NULL,
  `sector` varchar(150) NOT NULL,
  `website` varchar(255) DEFAULT NULL,
  `address` varchar(255) NOT NULL,
  `logo` longblob,
  `description` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Table pour les compagnies';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `companies`
--

/*!40000 ALTER TABLE `companies` DISABLE KEYS */;
INSERT INTO `companies` VALUES (1,'Epitech','Education','https://www.epitech.eu/','14 rue pasteur, Le Krémlin-Bicêtre',NULL,'Informatic school'),(2,'Bouygues','Telecom','bouygues.fr','24 rue rivolis, Paris',NULL,'Telecom society');
/*!40000 ALTER TABLE `companies` ENABLE KEYS */;

--
-- Table structure for table `documents`
--

DROP TABLE IF EXISTS `documents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documents` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Primary Key',
  `people_id` int NOT NULL,
  `picture` longblob,
  `resume` longblob,
  `cover_letter` longblob,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Table pour les documents';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documents`
--

/*!40000 ALTER TABLE `documents` DISABLE KEYS */;
/*!40000 ALTER TABLE `documents` ENABLE KEYS */;

--
-- Table structure for table `information`
--

DROP TABLE IF EXISTS `information`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `information` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Primary Key',
  `advertissements_id` int NOT NULL,
  `people_id` int DEFAULT NULL,
  `motivation_text` text,
  `candidate_date` date DEFAULT NULL,
  `is_accepted` tinyint(1) DEFAULT NULL,
  `status` varchar(55) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Table pour les informations de candidature';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `information`
--

/*!40000 ALTER TABLE `information` DISABLE KEYS */;
INSERT INTO `information` VALUES (1,1,2,NULL,'2025-07-10',NULL,'IN PROGRESS');
/*!40000 ALTER TABLE `information` ENABLE KEYS */;

--
-- Table structure for table `people`
--

DROP TABLE IF EXISTS `people`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `people` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Primary Key',
  `role` varchar(30) NOT NULL,
  `companie_id` int DEFAULT NULL,
  `firstName` varchar(150) NOT NULL,
  `lastName` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `intro` varchar(255) DEFAULT NULL,
  `phone` varchar(15) NOT NULL,
  `address` varchar(255) NOT NULL,
  `birthdate` date NOT NULL,
  `sex` varchar(30) NOT NULL,
  `description` varchar(255) NOT NULL,
  `password` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'password',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Table pour les utilisateurs';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `people`
--

/*!40000 ALTER TABLE `people` DISABLE KEYS */;
INSERT INTO `people` VALUES (1,'ADMIN',1,'Super','User','super.user@epitech.eu','Super user admin','06.06.06.06.06','14 rue pasteur, le krémlin','2000-10-10','HOMME','Super user pour test','password'),(2,'USER',NULL,'Candide','Doe','cadide.doe@epitech.eu','My first candidate is here !','07.07.07.07.07','15 rue de Billancourt, Boulogne-Billancourt','2000-01-01','FEMME','Motivée, ambiancée, prête pour travailler','password');
/*!40000 ALTER TABLE `people` ENABLE KEYS */;

--
-- Dumping routines for database 'hungerjob'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-10-17 15:55:14
