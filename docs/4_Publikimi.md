4. Publikimi i aplikacionit – Riciklimi
1. Përshkrimi i publikimit

Aplikacioni Riciklimi publikohet përmes GitHub Pages. Qëllimi është që përdoruesit të kenë mundësi ta hapin dhe ta përdorin aplikacionin përmes internetit pa pasur nevojë ta instalojnë në kompjuter.

Lidhja e aplikacionit:

https://kronisallahu.github.io/projekti-x5-riciklimi/

2. Mjediset e aplikacionit

Mjedisi i zhvillimit:

Sistemi operativ: Windows.
Editor: Visual Studio Code.
Shfletuesi: Google Chrome.
Teknologjitë: HTML, CSS dhe JavaScript.

Mjedisi i publikimit:

Platforma: GitHub Pages.
Repository: projekti-x5-riciklimi.
Dega: main.
Folderi: root.
3. Hapat e publikimit
Përfundimi dhe kontrollimi i kodit në Visual Studio Code.
Ruajtja e ndryshimeve në Git.
Krijimi i commit-it.
Ngarkimi i projektit në GitHub me komandën git push.
Aktivizimi i GitHub Pages në Settings → Pages.
Zgjedhja e degës main dhe folderit root.
Kontrollimi i aplikacionit përmes lidhjes publike.
4. Komponentët e serverit

Aplikacioni përdor GitHub Pages për publikimin e skedarëve statikë.

Komponentët kryesorë janë:

HTML për strukturën e faqes.
CSS për dizajnin.
JavaScript për funksionalitetin.
localStorage për ruajtjen e të dhënave në shfletuesin e përdoruesit.

Aplikacioni nuk përdor backend ose server të veçantë të databazës.

5. Siguria

Për sigurinë e aplikacionit zbatohen këto masa:

Përdoren vetëm të dhëna fiktive.
Nuk publikohen fjalëkalime ose çelësa sekretë.
Të dhënat e përdoruesit kontrollohen përmes validimit të formularit.
Përdoret HTTPS për hapjen e aplikacionit.
Të dhënat ruhen në localStorage të shfletuesit.
6. Plani i kthimit prapa (Rollback)

Në rast se versioni i ri i aplikacionit ka gabime:

Identifikohet problemi.
Gjendet commit-i i fundit që funksiononte siç duhet.
Përdoret komanda git revert për të kthyer ndryshimet problematike.
Ndryshimet ngarkohen përsëri në GitHub.
Kontrollohet aplikacioni pas publikimit.
7. Përfundimi

Aplikacioni Riciklimi është publikuar me sukses përmes GitHub Pages. Ai mund të hapet online dhe përdor teknologjitë HTML, CSS dhe JavaScript.

Publikimi mundëson qasje të lehtë në aplikacion dhe mirëmbajtje të mëtejshme përmes GitHub.