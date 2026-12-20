
# 2. Dizajnimi i aplikacionit

## 2.1 Palët e interesit

- Qytetarët: Regjistrojnë dorëzimet e materialeve.
- Punëtorët: Menaxhojnë procesin e grumbullimit.
- Administratori: Mbikëqyr të dhënat dhe pikat e grumbullimit.

## 2.2 Kërkesat funksionale

1. Sistemi duhet të shfaqë pikat e grumbullimit.
2. Sistemi duhet të shfaqë materialet e riciklueshme.
3. Përdoruesi duhet të regjistrojë një dorëzim.
4. Përdoruesi duhet të ndryshojë një dorëzim.
5. Përdoruesi duhet të fshijë një dorëzim.
6. Sistemi duhet të mundësojë kërkimin dhe filtrimin e dorëzimeve.

## 2.3 Kërkesat jofunksionale

1. Aplikacioni duhet të jetë i lehtë për përdorim.
2. Dizajni duhet të përshtatet në kompjuter dhe telefon.
3. Të dhënat e regjistruara duhet të ruhen pas rifreskimit të faqes.

## 2.4 User Stories

1. Si qytetar, dua të shoh pikat e grumbullimit, që të di ku mund t'i dorëzoj materialet.
2. Si qytetar, dua të shoh materialet e pranueshme, që të di çfarë mund të ricikloj.
3. Si qytetar, dua të regjistroj një dorëzim, që të evidentoj materialet e dorëzuara.
4. Si përdorues, dua të ndryshoj një dorëzim, që të korrigjoj të dhënat.
5. Si përdorues, dua të kërkoj dorëzimet, që të gjej më lehtë një regjistrim.

## 2.5 Entitetet dhe atributet

### users
- user_id – INT, PK
- full_name – VARCHAR(100), NOT NULL
- email – VARCHAR(120), UNIQUE, NOT NULL
- role – ENUM, NOT NULL

### collection_points
- point_id – INT, PK
- point_name – VARCHAR(100), NOT NULL
- location – VARCHAR(150), NOT NULL
- opening_hours – VARCHAR(50), NOT NULL

### materials
- material_id – INT, PK
- material_name – VARCHAR(50), UNIQUE, NOT NULL
- description – VARCHAR(255)

### deliveries
- delivery_id – INT, PK
- user_id – INT, FK
- point_id – INT, FK
- delivery_date – DATE, NOT NULL

### delivery_details
- detail_id – INT, PK
- delivery_id – INT, FK
- material_id – INT, FK
- quantity – DECIMAL(10,2), CHECK (quantity > 0)

## 2.6 Matrica CRUD

| Roli | Përdoruesit | Pikat | Materialet | Dorëzimet |
|---|---|---|---|---|
| Qytetari | R | R | R | C, R |
| Punëtori | R | R | R | C, R, U |
| Administratori | C, R, U, D | C, R, U, D | C, R, U, D | C, R, U, D |

C = Create, R = Read, U = Update, D = Delete.

## 2.7 Marrëdhëniet

- Një përdorues mund të ketë shumë dorëzime (1:N).
- Një pikë grumbullimi mund të ketë shumë dorëzime (1:N).
- Një dorëzim mund të përmbajë shumë materiale.
- Një material mund të jetë pjesë e shumë dorëzimeve.

Marrëdhënia N:M ndërmjet deliveries dhe materials realizohet përmes tabelës delivery_details.

## 2.8 Normalizimi

Tabela fillestare jo e normalizuar mund të përmbajë emrin e përdoruesit, pikën, materialet dhe sasitë në të njëjtën rresht.

Problemet:
- Përsëritja e të dhënave.
- Vështirësia në ndryshimin e informatave.
- Anomalitë gjatë futjes dhe fshirjes.

Në 1NF ruhen vlera atomike.
Në 2NF atributet varen nga çelësi i plotë.
Në 3NF atributet varen vetëm nga çelësi primar dhe jo nga atributet e tjera jo-çelës.

Prandaj të dhënat ndahen në pesë tabela.

## 2.9 Testimi i kufizimeve të databazës

Testi 1 – Foreign Key:
U provua regjistrimi i një dorëzimi me user_id = 999. Databaza e refuzoi, sepse përdoruesi nuk ekzistonte.

Testi 2 – CHECK:
U provua regjistrimi i një sasie -5 kg. Databaza e refuzoi, sepse sasia duhet të jetë më e madhe se zero.
