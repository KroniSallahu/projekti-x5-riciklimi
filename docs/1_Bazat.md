1. Bazat e zhvillimit të aplikacioneve
1.1 Përshkrimi i aplikacionit

Emri i projektit: Riciklimi

Ky aplikacion web ka për qëllim të ndihmojë në organizimin e procesit të riciklimit. Ai mundëson shfaqjen e pikave të grumbullimit, materialeve që mund të riciklohen dhe regjistrimin e dorëzimeve.

Problemi që zgjidh:

Ndihmon në organizimin dhe evidentimin e materialeve të riciklueshme dhe sasisë së tyre.

Përdoruesit:

Qytetarët.
Personat përgjegjës për pikat e grumbullimit.

Lloji i aplikacionit: Web aplikacion.

1.2 Arkitektura e aplikacionit

Aplikacioni përbëhet nga këto pjesë:

Frontend: HTML, CSS dhe JavaScript.
Backend: Nuk është implementuar në këtë version të projektit.
Baza e të dhënave: MySQL, e krijuar dhe testuar në phpMyAdmin.

Frontend-i mundëson ndërveprimin me përdoruesin, ndërsa të dhënat e aplikacionit ruhen në localStorage të shfletuesit. Databaza MySQL është krijuar veçmas për projektin dhe nuk është e lidhur drejtpërdrejt me aplikacionin online.

1.3 Fazat e SDLC-së
Planifikimi: U përcaktua qëllimi i aplikacionit për organizimin e procesit të riciklimit.
Analiza: U identifikuan përdoruesit dhe kërkesat funksionale dhe jofunksionale.
Dizajnimi: U planifikuan pamja e aplikacionit, funksionet, entitetet dhe databaza.
Zhvillimi: U realizua aplikacioni duke përdorur HTML, CSS, JavaScript dhe SQL.
Testimi: U testuan regjistrimi, shfaqja, fshirja, kërkimi, validimi dhe ruajtja e të dhënave.
Publikimi: Aplikacioni u publikua në GitHub Pages dhe u kontrollua funksionimi i tij online.
1.4 Teknologjitë e përdorura
HTML: Përdoret për krijimin e strukturës së faqes dhe elementeve të aplikacionit.
CSS: Përdoret për dizajnin, ngjyrat, organizimin dhe përshtatjen e faqes në pajisje të ndryshme.
JavaScript: Përdoret për funksionet e aplikacionit, regjistrimin, shfaqjen, ndryshimin, fshirjen, kërkimin dhe statistikat.
SQL: Përdoret për krijimin dhe menaxhimin e strukturës së databazës MySQL.
1.5 Tabelat e databazës

Databaza e projektit përmban këto tabela:

users – ruan të dhënat e përdoruesve.
collection_points – ruan informacionet për pikat e grumbullimit.
materials – ruan llojet e materialeve që mund të riciklohen.
deliveries – ruan informacionet për dorëzimet e materialeve.
delivery_details – ruan materialet dhe sasitë për secilin dorëzim.

Këto tabela ndihmojnë në organizimin dhe lidhjen e të dhënave të sistemit.

1.6 Licenca dhe materialet e përdorura

Projekti përdor licencën MIT.

Materialet vizuale dhe ikonat e përdorura janë kryesisht emoji dhe elemente të krijuara nga vetë zhvilluesi.

Nuk janë përdorur fotografi të jashtme në versionin fillestar të projektit. Për materialet e jashtme që mund të shtohen në të ardhmen do të shënohet burimi dhe licenca përkatëse.

Fontet standarde të sistemit nuk kërkojnë licencë të veçantë për përdorimin e tyre në këtë projekt.

1.7 Llogaritja e çmimit të projektit

Çmimi i projektit llogaritet sipas formulës:

Çmimi = Orët e punës × Vlera e orës + Shpenzimet + Fitimi

Për këtë projekt përdoren këto vlera shembull:

Orët e punës: 30 orë.
Vlera e orës: 5 euro.
Shpenzimet: 10 euro.
Fitimi: 20% e kostos së punës dhe shpenzimeve.

Llogaritja:

Kostoja e punës:

30 × 5 = 150 euro.

Kostoja totale:

150 + 10 = 160 euro.

Fitimi:

160 × 20% = 32 euro.

Çmimi përfundimtar:

160 + 32 = 192 euro.

1.8 Flowchart dhe pseudokodi
Flowchart – Regjistrimi i dorëzimit
text
             FILLIMI
                |
                v
       Shfaq formularin
                |
                v
       Plotëso të dhënat
                |
                v
       A janë fushat plotësuar?
           /          \
         JO            PO
         |              |
         v              v
    Shfaq gabim    Kontrollo sasinë
                        |
                        v
                 A është sasia > 0?
                    /       \
                  JO         PO
                  |           |
                  v           v
             Shfaq gabim  Regjistro dorëzimin
                              |
                              v
                       Ruaj në localStorage
                              |
                              v
                       Shfaq mesazhin
                         e suksesit
                              |
                              v
                             FUND

Pseudokodi – Regjistrimi dhe shfaqja e dorëzimeve
text
FILLIM

LEXO emrin, materialin dhe sasinë

NËSE emri është bosh OSE materiali nuk është zgjedhur
    SHFAQ "Plotëso të gjitha fushat"
PËRNDRYSHE
    NËSE sasia <= 0
        SHFAQ "Sasia duhet të jetë pozitive"
    PËRNDRYSHE
        REGJISTRO dorëzimin
        RUAJ të dhënat në localStorage
        SHFAQ "Dorëzimi u regjistrua me sukses"
    FUND NËSE
FUND NËSE

PËR çdo dorëzim në listë
    SHFAQ dorëzimin
FUND PËR

FUND

1.9 Përfundimi

Gjatë zhvillimit të projektit Riciklimi janë zbatuar fazat kryesore të zhvillimit të aplikacioneve softuerike.

Aplikacioni mundëson organizimin e dorëzimeve të materialeve të riciklueshme, shfaqjen e pikave të grumbullimit dhe ruajtjen e të dhënave.

Për zhvillimin e tij janë përdorur HTML, CSS, JavaScript dhe SQL, ndërsa publikimi është realizuar përmes GitHub Pages.