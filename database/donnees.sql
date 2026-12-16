-- Données initiales (onglet SQL, ou saisir les mêmes valeurs via Insérer)
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Développeur React','Atlas Digital','Rabat','Web','3 mois','Création d’interfaces avec React et Tailwind.'),
('Assistant Data Analyst','DataNord','Casablanca','Data','4 mois','Nettoyage et visualisation de données.'),
('Développeur NestJS','Oum Errabia Tech','Béni Mellal','Backend','2 mois','Conception d’une API REST.'),
('Stagiaire IA','Menara Labs','Marrakech','IA','6 mois','Prototypage de modèles de classification.'),
('Testeur logiciel','Rif Soft','Rabat','Qualité','2 mois','Rédaction et exécution de tests.');

-- Consultations
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';
