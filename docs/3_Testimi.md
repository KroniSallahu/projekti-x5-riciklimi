3. Testimi i aplikacionit – Riciklimi
1. Plani i testimit
Qëllimi

Qëllimi i testimit është të kontrollohet nëse aplikacioni i riciklimit funksionon siç duhet dhe nëse përdoruesit mund të regjistrojnë, shfaqin dhe fshijnë dorëzimet e materialeve.

Fushëveprimi

Testimi përfshin:

Shfaqjen e pikave të grumbullimit.
Zgjedhjen e materialeve.
Regjistrimin e dorëzimeve.
Shfaqjen e dorëzimeve.
Fshirjen e dorëzimeve.
Ruajtjen e të dhënave në localStorage.
Mjedisi i testimit
Sistemi operativ: Windows.
Shfletuesi: Google Chrome.
Editor: Visual Studio Code.
Gjuhët: HTML, CSS dhe JavaScript.
Të dhënat e testimit

Do të përdoren emra, materiale, sasi dhe data fiktive.

Orari

Testimi do të kryhet gjatë zhvillimit dhe para publikimit të aplikacionit.

Kriteret e përfundimit

Testimi konsiderohet i përfunduar kur funksionet kryesore punojnë pa gabime dhe të dhënat ruhen pas rifreskimit të faqes.

2. Kontrollimi i kërkesave

Gjatë kontrollimit të kërkesave janë identifikuar dy kërkesa që kanë nevojë për sqarim.

Kërkesa 1
E paqartë: Përdoruesi mund të regjistrojë një dorëzim.
E qartë: Përdoruesi duhet të zgjedhë pikën e grumbullimit, materialin, të shkruajë sasinë dhe datën para regjistrimit të dorëzimit.
Kërkesa 2
E paqartë: Aplikacioni duhet të ruajë të dhënat.
E qartë: Aplikacioni duhet t'i ruajë dorëzimet në localStorage dhe t'i shfaqë përsëri pas rifreskimit të faqes.

3. Vlerësimi i rrezikut

Rreziku llogaritet me formulën:

Rreziku = Gjasa × Dëmi

Shkalla e vlerësimit është nga 1 deri në 5.

Funksioni	Gjasa	Dëmi	Rreziku
Regjistrimi i dorëzimit	3	5	15
Fshirja e dorëzimit	2	4	8
Ruajtja në localStorage	3	5	15
Kërkimi dhe filtrimi	2	3	6
Prioritetet e testimit
Regjistrimi i dorëzimit – prioritet i lartë.
Ruajtja në localStorage – prioritet i lartë.
Fshirja e dorëzimit – prioritet mesatar.
Kërkimi dhe filtrimi – prioritet më i ulët.

4. Skenarët e testimit
Skenari 1 – Regjistrimi i dorëzimit

Përdoruesi plotëson formularin me emrin, pikën e grumbullimit, materialin, sasinë dhe datën. Sistemi duhet ta regjistrojë dorëzimin me sukses.

Skenari 2 – Shfaqja e dorëzimeve

Përdoruesi hap listën e dorëzimeve. Sistemi duhet t'i shfaqë të gjitha dorëzimet e regjistruara me të dhënat përkatëse.

Skenari 3 – Fshirja e dorëzimit

Përdoruesi klikon butonin Fshij. Sistemi duhet ta largojë dorëzimin nga lista.

Skenari 4 – Ruajtja e të dhënave

Përdoruesi regjistron një dorëzim dhe rifreskon faqen. Sistemi duhet ta ruajë dhe ta shfaqë përsëri dorëzimin.

5. Test Cases
ID	Testimi	Të dhënat	Rezultati i pritur
TC01	Regjistrimi i dorëzimit	Të gjitha fushat plotësohen	Dorëzimi regjistrohet
TC02	Regjistrimi pa emër	Emri bosh	Shfaqet mesazh gabimi
TC03	Regjistrimi pa material	Materiali nuk zgjidhet	Regjistrimi refuzohet
TC04	Sasi pozitive	5 kg	Dorëzimi regjistrohet
TC05	Sasi negative	-3 kg	Shfaqet gabim
TC06	Sasi zero	0 kg	Shfaqet gabim
TC07	Fshirja e dorëzimit	Kliko Fshij	Dorëzimi largohet
TC08	Rifreskimi i faqes	F5	Të dhënat mbeten
TC09	Lista e zbrazët	Asnjë dorëzim	Shfaqet mesazhi për listën bosh
TC10	Regjistrimi i disa dorëzimeve	3 dorëzime	Shfaqen të gjitha
Përfundimi

Test cases përfshijnë rezultate pozitive, negative dhe raste të pazakonta. Ato ndihmojnë në kontrollimin e funksioneve kryesore të aplikacionit.

6. Raporti i rezultateve të testimit
Funksioni	Statusi
Regjistrimi i dorëzimit	Kaloi
Shfaqja e dorëzimeve	Kaloi
Fshirja e dorëzimit	Kaloi
Ruajtja në localStorage	Kaloi
Kontrollimi i fushave bosh	Kaloi
Kontrollimi i sasive negative dhe zero	Kaloi
Regjistrimi i disa dorëzimeve	Kaloi
Shfaqja e listës së zbrazët	Kaloi
Përfundimi i testimit

Testet kryesore të aplikacionit u ekzekutuan me sukses. Funksionet e testuara reaguan sipas rezultateve të pritshme.

7. Përfundimi

Plani i testimit përcakton mënyrën se si kontrollohet funksionimi i aplikacionit të riciklimit.

Gjatë testimit kontrollohen regjistrimi, shfaqja, fshirja dhe ruajtja e dorëzimeve.

Testimi ndihmon në identifikimin e gabimeve dhe përmirësimin e cilësisë së aplikacionit.

Aplikacioni do të konsiderohet i gatshëm pasi të gjitha testet të ekzekutohen me sukses.

8. Klasat e ekuivalencës dhe vlerat kufitare

Për testimin e fushës Sasia (kg) përdoren klasat e ekuivalencës dhe vlerat kufitare.

Klasat e ekuivalencës:

Klasa	Vlerat	Rezultati
E pavlefshme	Më pak ose baras me 0	Refuzohet
E vlefshme	Më e madhe se 0	Pranohet
E pavlefshme	Fushë bosh ose tekst	Refuzohet

Vlerat kufitare:

Vlera	Rezultati i pritur
-1	Refuzohet
0	Refuzohet
0.01	Pranohet
1	Pranohet
9. Matrica e gjurmueshmërisë
Kërkesa	Përshkrimi	Test Cases
KF01	Regjistrimi i dorëzimit	TC01, TC02
KF02	Zgjedhja e materialit	TC03
KF03	Kontrollimi i sasisë	TC04, TC05, TC06
KF04	Fshirja e dorëzimit	TC07
KF05	Ruajtja e të dhënave	TC08
KF06	Shfaqja e dorëzimeve	TC09, TC10

Përfundim: Matrica e gjurmueshmërisë lidh kërkesat funksionale me test cases dhe ndihmon të kontrollohet nëse secila kërkesë është testuar.
10. Smoke Test – Kontrolli pas publikimit

Smoke Test u krye në aplikacionin Riciklimi përmes GitHub Pages.

ID	Kontrolli	Rezultati	Statusi
ST01	Hapja e aplikacionit	Aplikacioni u hap me sukses	Kaloi
ST02	Regjistrimi i dorëzimit	Dorëzimi u regjistrua	Kaloi
ST03	Shfaqja e të dhënave	Të dhënat u shfaqën saktë	Kaloi
ST04	Fshirja e dorëzimit	Dorëzimi u fshi	Kaloi
ST05	Kërkimi dhe filtrimi	Kërkimi funksionoi	Kaloi
ST06	Ruajtja dhe validimi	Të dhënat mbetën pas rifreskimit dhe formulari refuzoi fushat bosh	Kaloi
Përfundimi i Smoke Test-it

Të gjashtë kontrollet e Smoke Test-it përfunduan me sukses. Aplikacioni Riciklimi u hap në GitHub Pages dhe funksionet kryesore të testuara punuan sipas rezultateve të pritshme.