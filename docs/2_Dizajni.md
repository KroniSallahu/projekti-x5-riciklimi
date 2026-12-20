2. Dizajnimi i aplikacionit
2.1 Palët e interesit
Qytetarët: Regjistrojnë dorëzimet e materialeve të riciklueshme dhe shikojnë pikat e grumbullimit.
Punëtorët: Menaxhojnë procesin e grumbullimit dhe kontrollojnë dorëzimet.
Administratori: Mbikëqyr të dhënat, përdoruesit dhe pikat e grumbullimit.
2.2 Kërkesat funksionale
Sistemi duhet të shfaqë pikat e grumbullimit.
Sistemi duhet të shfaqë materialet e riciklueshme.
Përdoruesi duhet të regjistrojë një dorëzim.
Përdoruesi duhet të ndryshojë një dorëzim ekzistues.
Përdoruesi duhet të fshijë një dorëzim.
Sistemi duhet të mundësojë kërkimin dhe filtrimin e dorëzimeve.
2.3 Kërkesat jofunksionale
Aplikacioni duhet të jetë i lehtë për përdorim dhe të ketë ndërfaqe të kuptueshme.
Dizajni duhet të përshtatet në kompjuter, tablet dhe telefon.
Të dhënat e regjistruara duhet të ruhen pas rifreskimit të faqes përmes localStorage.
2.4 User Stories
Si qytetar, dua të shoh pikat e grumbullimit, që të di ku mund t'i dorëzoj materialet.
Si qytetar, dua të shoh materialet e pranueshme, që të di çfarë mund të ricikloj.
Si qytetar, dua të regjistroj një dorëzim, që të evidentoj materialet e dorëzuara.
Si përdorues, dua të ndryshoj një dorëzim, që të korrigjoj të dhënat e regjistruara.
Si përdorues, dua të kërkoj dorëzimet, që të gjej më lehtë një regjistrim.
2.5 Entitetet dhe atributet
Tabela: users
Atributi	Tipi	Rregullat
user_id	INT	PRIMARY KEY, AUTO_INCREMENT
full_name	VARCHAR(100)	NOT NULL
email	VARCHAR(120)	UNIQUE, NOT NULL
role	ENUM	NOT NULL, DEFAULT 'citizen'
Tabela: collection_points
Atributi	Tipi	Rregullat
point_id	INT	PRIMARY KEY, AUTO_INCREMENT
point_name	VARCHAR(100)	NOT NULL
location	VARCHAR(150)	NOT NULL
opening_hours	VARCHAR(50)	NOT NULL
Tabela: materials
Atributi	Tipi	Rregullat
material_id	INT	PRIMARY KEY, AUTO_INCREMENT
material_name	VARCHAR(50)	UNIQUE, NOT NULL
description	VARCHAR(255)	NULL
Tabela: deliveries
Atributi	Tipi	Rregullat
delivery_id	INT	PRIMARY KEY, AUTO_INCREMENT
user_id	INT	FOREIGN KEY, NOT NULL
point_id	INT	FOREIGN KEY, NOT NULL
delivery_date	DATE	NOT NULL, DEFAULT CURRENT_DATE
Tabela: delivery_details
Atributi	Tipi	Rregullat
detail_id	INT	PRIMARY KEY, AUTO_INCREMENT
delivery_id	INT	FOREIGN KEY, NOT NULL
material_id	INT	FOREIGN KEY, NOT NULL
quantity	DECIMAL(10,2)	NOT NULL, CHECK (quantity > 0)
2.6 Matrica CRUD
Roli	users	collection_points	materials	deliveries	delivery_details
Qytetari	R	R	R	C, R	C, R
Punëtori	R	R	R	C, R, U	C, R, U
Administratori	C, R, U, D	C, R, U, D	C, R, U, D	C, R, U, D	C, R, U, D

C = Create (Krijim)

R = Read (Lexim)

U = Update (Përditësim)

D = Delete (Fshirje)

2.7 Marrëdhëniet ndërmjet tabelave
Një përdorues mund të ketë shumë dorëzime (1:N).
Një pikë grumbullimi mund të ketë shumë dorëzime (1:N).
Një dorëzim mund të përmbajë shumë materiale.
Një material mund të jetë pjesë e shumë dorëzimeve.

Marrëdhënia N:M ndërmjet tabelave deliveries dhe materials realizohet përmes tabelës ndërmjetëse delivery_details.

Çelësat primarë dhe të huaj
PK: user_id, point_id, material_id, delivery_id dhe detail_id.
FK: user_id dhe point_id në deliveries.
FK: delivery_id dhe material_id në delivery_details.
2.8 Normalizimi i databazës
Tabela fillestare jo e normalizuar
delivery_id	user_name	point_name	materials	quantities
1	Ardi	Qendra 1	Plastikë, Letër	5, 3
2	Besa	Qendra 2	Xham	4
Anomalitë
Anomalia e futjes: Nuk mund të ruhet një material pa krijuar një dorëzim.
Anomalia e ndryshimit: Nëse ndryshon emri i pikës, duhet të ndryshohet në shumë rreshta.
Anomalia e fshirjes: Nëse fshihet dorëzimi i vetëm i një përdoruesi, mund të humbasin edhe të dhëna të tjera për të.
Forma e parë normale (1NF)

Çdo fushë përmban vetëm një vlerë dhe nuk ka lista materialesh brenda një fushe.

Forma e dytë normale (2NF)

Të dhënat ndahen në tabela të veçanta dhe atributet varen nga çelësi i plotë i tabelës.

Forma e tretë normale (3NF)

Atributet jo-çelës varen vetëm nga çelësi primar dhe jo nga atributet e tjera jo-çelës.

Në fund krijohen pesë tabela:

users
collection_points
materials
deliveries
delivery_details

Kjo strukturë zvogëlon përsëritjen e të dhënave dhe përmirëson organizimin e databazës.

2.9 Testimi i kufizimeve të databazës
Testi 1 – Foreign Key

U provua regjistrimi i një dorëzimi me user_id = 999.

Rezultati i pritur: Databaza duhet ta refuzojë regjistrimin, sepse përdoruesi me këtë ID nuk ekziston.

Testi 2 – CHECK

U provua regjistrimi i një sasie -5 kg.

Rezultati i pritur: Databaza duhet ta refuzojë regjistrimin, sepse sasia duhet të jetë më e madhe se zero.

2.10 Përfundimi

Gjatë dizajnimit të aplikacionit Riciklimi u përcaktuan palët e interesit, kërkesat funksionale dhe jofunksionale, user stories dhe entitetet e databazës.

U krijua struktura relacionale me pesë tabela dhe u përcaktuan marrëdhëniet 1:N dhe N:M.

Normalizimi deri në 3NF ndihmon në shmangien e përsëritjes së të dhënave dhe në organizimin më të mirë të databazës.