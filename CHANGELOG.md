## RaK 2.0.67 (development)
- Home – dlaždice Dovolená: popisky Vánoční dovolená a Směna A se zalamují ve svém sloupci bez překrývání; odpočty a ostatní vzhled beze změny.

## RaK 2.0.66 (development)
- Návrat k ověřenému vzhledu a funkcím MAIN 2.0.63 podle požadavku vlastníka; ponecháno jen písmo a původní logo RaK v záhlaví Home (z TEST 2.0.65).
- Původní motivy, karty, navigace, rozložení směn a funkce z MAIN. TEST databáze a produkce beze změny.

## RaK 2.0.65 (development)
- Moderní vzhled respektuje všech 10 původních motivů: pozadí, panely, písmo, akcenty a navigace podle zvoleného nastavení.
- Zachované rozložení 2.0.64, ikony, významové barvy a uložené preference.
- Prohlížečový regresní test přepíná všechny původní motivy a ověřuje návrat k prvnímu.

## RaK 2.0.64 (development)
- Nový přehled Home s původním logem, zvýrazněnou směnou a původními osmi dlaždicemi.
- Sjednocené povrchy Rotace, Kalkulaček, Více, administrace a modalů, zachované barevné významy a nastavení vzhledu.
- Viditelná aktivní navigace, beze změny přihlášení, dat a pracovních funkcí.

## RaK 2.0.63 (development)

- Kalkulačky: 26 dosavadních dlaždic a přepínačů lze vybrat pomocí Tab a ovládat Enter/Mezerníkem, s viditelným rámečkem pouze při klávesnicovém ovládání.
- Login: svislý posun jen skutečného obsahu (ne animovaného pozadí); odstranění druhého posuvníku na desktopu. Beze změny přihlašování či výpočtů.

## RaK 2.0.62 (development)

- Čitelnější přihlašovací obrazovka, více místa pro delší stavové hlášky a svislý posun na nízkém displeji. Přihlášení, databáze a práva beze změny.
- Rozšířená kontrola rozměrů a syntetická UI regrese přihlášení.

## RaK 2.0.61 (development)

- Úplná záloha: Storage soubory mají bezpečné jedinečné ZIP cesty, mapu původních názvů, kontrolu velikosti a SHA-256. Neúplný export se nezpřístupní jako hotová záloha.
- Zkouška obnovy: pouze izolovaný lokální TEST runner, kontrola úplnosti tabulek a Storage bajtů před obnovením i po něm, citlivé SQL chyby se do CI nevypisují. Pouze TEST, bez změny databáze nebo přihlášení.

## RaK 2.0.60 (development)

- Rychlost: obnova offline rozpisů a kontrola jejich stavu využívají stejná ověřená čtení bez zbytečného opakování. Zachována kontrola revize, integrity a oprava kopie.
- Synchronizace: po změně rozpisu už se jednotlivé pohledy nepřekreslují dvakrát. Pouze TEST, bez změny databáze nebo přihlášení.

## RaK 2.0.59 (development)

- Generátor: při 6 dostupných pracovnících 4 TO + 2 MO, při 7 nadále 4 TO + 3 MO, TPKW02 chráněně prázdná. Zachován zákaz soustruhu ve vynuceném režimu 2+1; ruční výjimky dosavadním postupem.
- Nastavený rozdíl 0 se již nezamění za 1, vyrovnání samostatné frézy bere v úvahu pouze kvalifikované pracovníky. Kontrola skutečně vygenerovaného rozpisu po všech výměnách: stejné směny TO/MO, bez duplicitních řádků, správný počet lidí, nedostupnost dle konkrétní směny, chráněná TPKW02; varování s konkrétní sérií brusu.
- Návrh neukládá rozpis automaticky. Pouze TEST, bez změny přihlášení či databáze.

## RaK 2.0.58 (development)

- Report směny: správný tým A–D, datum začátku směny a nedělní R8/N8; sjednocené označení TBKR07 v textu. Před vypršením se rozepsaná data uloží do obnovitelných lokálních kopií konkrétního účtu. Ruční výmaz vyžaduje potvrzení; při chybě zápisu se automaticky nemažou.
- Pouze TEST, bez změny přihlášení či databáze.

## RaK 2.0.57 (development)

- Rotace: odstraněn druhý index jmen z modulu kalkulačky brusů; výpomoc na kalírně zůstává viditelná nezávisle na pořadí načítání. Přehled zachovává dočasná jména; osobní rozpisy respektují aktivní soupisku. Starší absence bez data přiřazena ke svému měsíci.
- Pouze TEST, bez změny databáze nebo generátoru.

## RaK 2.0.56 (development)

- Rotace a kalendář: odstávky se vyhodnocují k reálnému začátku směny včetně N8 a nástupu ve 22:00. Ve stejném dni mohou být zobrazeny dvě směny. Automaticky vytvořené měsíce respektují odstávky a přesčasy; uložené či ručně upravené měsíce nejsou přepisovány. Explicitně prázdné nastavení odstávek již neobnovuje výchozí periodu.
- Pouze TEST, beze změny přihlášení.

## RaK 2.0.55 (development)

- Zabezpečení (P1, první krok): veřejná výchozí kostra historických směn již neobsahuje jména ani poznámky. Obsazení se nadále načítá z uloženého rozpisu.
- Bez změn databáze, přihlášení či oprávnění. Pouze TEST.

## RaK 2.0.54 (development)

- Rotace: přehled směny ukazuje také dočasně zapsané pracovníky mimo evidenci, včetně MO a TO; nezahrnuje je do stálé soupisky ani statistik. Přehled již neskrývá další obsazená místa nad deset jmen.

## RaK 2.0.53 (development)

- Oprava svátků: 17. října je běžný den, 17. listopadu je svátek i při přípravě nových rozpisů. Výrobní kalendář 2027 má přesně 13 svátků.
- Doplněny regresní kontroly kalendáře a směn MO/TO. Nastavení odstávek a prázdné směny 2027 spravovány odděleně v TEST a MAIN.

## RaK 2.0.52 (development)

- Rotace a statistiky: všechny účty používají stejný synchronizovaný seznam aktivních jmen; deaktivovaní nejsou počítáni jako absence. Offline zachovává poslední načtený seznam.
- Nový read-only databázový seznam neobsahuje přihlašovací údaje ani oprávnění. Překreslení po změně seznamu bez přepsání návrhu rozpisu.
- Přehled příští směny zobrazuje příchozí výpomoc z kalírny jako samostatnou kartu stroje K→ a odchozí pracovníky jako Kalírna →K; výpomoc se nepřičítá do počtu vlastních pracovníků.
- Změny pouze na TESTu; produkční nasazení až po schválení.

## RaK 2.0.51 (development)

- Automatická příprava prázdných měsíců pro rok 2027 a další roky podle cyklu směny D, bez přepsání existujících rozpisů.
- Výpočet týdnů nezávislý na změně letního času; datumové funkce bez pevného výchozího roku 2026.
- Termíny odstávek a mimořádných přesčasů zůstávají v administraci; nové měsíce jsou návrhy k ověření.
- Pouze TEST/development, MAIN beze změny.

## RaK 2.0.50 (development)

- Přehled směny: zamčení bloku jej automaticky sbalí do nadpisu se zámečkem; odemčení jej znovu rozbalí. Stav zůstává zachován po znovuotevření bez změny hodnot.
- Zachováno současné zamykání, ukládání a vymazání přehledu; doplněny kontroly rozbalení i mobilního zobrazení.

## RaK 2.0.49 (development)

- **Administrace → Rozpisy → Absence:** nové tlačítko „Aktualizovat absence z Google Kalendáře“ u právě otevřeného měsíce.
- Používá přesně stejný výběr přiřazeného směnového kalendáře, Google ICS proxy a parser známých jmen a kódů jako průvodce generováním nového rozpisu.
- Doplní pouze chybějící absence; ručně zadané nebo rozepsané položky, ostatní měsíce i aktuální obsazení strojů ponechá beze změny. Opakované načtení nepřidává duplicitní záznamy.
- Viditelný průběh a souhrn „nalezeno / doplněno“ včetně chyb kalendáře; při výpadku sítě nebo změně měsíce se rozepsaná data nepřepisují.
- Import se ukládá pouze jako místní návrh se zálohou; online zápis výhradně přes stávající tlačítko „Uložit rozpis“. Nová funkce je lazy-load a připravená do offline cache.
- Regresní testy přidávání, deduplikace, opakovaného načtení, výpadku a přepnutí měsíce; MAIN a produkční databáze beze změny.

## RaK 2.0.48 (development)

- **Report směny:** vstupní pole `ks`, `volné`, `NOK` a volba indexu v oddílech MO, TO, TBKR01 a TRBR07 dostávají skutečné barevné podbarvení odpovídající indexům Přehledu směny.
- Přepsány konfliktní univerzální šedofialové přechody. Barvy zůstávají zelená AG/AE, modrá AF/AD a oranžová AH; mírně sytější na vstupních polích kvůli čitelnosti na tmavším pozadí Reportu.
- Kontrola všech 12 kombinací oddíl/index, jejich polí a přepínání indexu v Chromium na mobilních i PC šířkách.
- Pouze TEST/development, bez změn MAIN a databází.

## RaK 2.0.47 (development)

- **Rozpisy – výpomoc kalírny:** značky `K→` a `→K` nyní sdílejí stejné žluté písmo a stejnou barevnost buněk. Odstraněno modré podbarvení příchozí výpomoci.
- Obě značky jsou mírně větší a v prázdných buňkách přesně vodorovně i svisle vystředěné. Je-li v buňce také jméno, značka se centruje na následujícím řádku, aby text nepřekrývala.
- Sjednoceno v běžném i administrátorském mini rozpisu. Testy chrání obě značky a jejich zarovnání.
- Pouze TEST/development. MAIN ani data nebyly změněny.

## RaK 2.0.46 (development)

- **Report směny:** podbarvení indexů sjednocené s Přehledem směny. Řádky AG/AE, AF/AD a AH mají stejné tlumené zelené, modré a oranžové pozadí a čtyřpixelový barevný levý okraj.
- Pryč jsou neonové přechody, světelné záře a přehnané barvy rozbalovacích polí. Rozvržení i hodnoty reportu zůstávají beze změny; barva se dál mění podle zvoleného indexu.
- Regresní testy barev, přepínání indexů a mobilního/PC zobrazení. Pouze TEST/development, bez zásahu do MAIN.

## RaK 2.0.45 (development)

- **Přehled směny:** jednotlivé oddíly mají vlastní zámek vedle nadpisu. Zamčení chrání proti přepsání bez zašednutí a ukládá se do rozepsaného přehledu i online zálohy. „Vymazat přehled“ obnoví prázdné hodnoty i odemčené bloky.
- **Počty kusů:** násobení 32 a 64 lze použít pro zadání 1 až 150 místo 1 až 99. Historie výpočtu a vrácení původní hodnoty zůstává.
- **Sklad a montáž:** vstupní pole jsou srovnaná na stejnou výšku jako výrobní indexy na mobilu i PC.
- **Report směny:** zelené podbarvení výrobního řádku je sytější (např. MO index AG).
- **Kalírna:** příchozí i odchozí značka se vykresluje také jako zvýrazněný symbol v prázdné buňce základního rozpisu. Datové párování směn z v2.0.44 zůstává.
- Vše pouze na TEST/development, bez zásahu do MAIN, generátoru a produkčních dat.

## RaK 2.0.44 (development)

- **Kalírna k nám (K→):** opravena skutečná příčina chybějící značky i v rozkliknutém rozpisu. Editor zapisuje datum např. `8.11.R`, uložený řádek používá `8.11. R`; dosavadní přesná textová shoda nerozpoznala stejnou směnu.
- Datum výjimky se nyní porovnává podle dne, měsíce a typu směny (R/N/R8/N8). Značky `K→` i `→K` se ukazují ve veřejném rozpisu, administraci i horním přehledu; přesuny mezi směnami se nesměšují.
- Stejně funguje opětovná úprava a odebrání výjimky. Ochrana před falešným označením pracovníka po změně jména zůstává zachována.
- Nemění se generátor, počty lidí, data databáze ani produkční MAIN. Doplněné regresní testy a zachovaný přísný výkonový limit.

## RaK 2.0.43 (development)

- **Kalírna k nám (K→):** značka je nově viditelná také v horním mini přehledu měsíce, a to i na prázdném stroji.
- **Rozpis a editor:** příchozí výpomoc kalírny má odlišenou modrou buňku a čitelně umístěnou značku i při úzké šířce na telefonu. Opačný směr **→K** zůstává beze změny.
- Opravuje se pouze vykreslení; výjimky, ukládání, generátor, počty vlastních pracovníků, databáze a MAIN se nemění. Regresní test kontroluje zobrazení na obsazené i prázdné pozici.

## RaK 2.0.42 (development)

- **Přehled směny – grafika:** vedle BK v provozu (ALD1 + ALD2, z 20) se nyní zobrazuje také **ST v provozu (ALD3, z 5)** v samostatné části. Ukazuje přesný počet běžících a jmenovitě vypnuté ST1–ST5.
- Stav ST pochází z již používaných tlačítek ALD3; změna se okamžitě propíše do náhledu a do PNG. Původní data, oprávnění, cloud i údaje BK zůstávají beze změny.
- **Report pro mistra:** stejné výrazné oddělení všech pracovních oddílů při vyplňování (MO, TO, TBKR01, TRBR07, problémy a náhled) – silnější ohraničení, barevné pruhy, výraznější nadpisy a větší rozestupy. Beze změn obsahu reportu a odesílání.
- Aktualizované regresní a mobilní testy včetně prázdného, částečného a zcela vypnutého ALD3 a reálného mobilního zobrazení Reportu pro mistra. Pouze TEST, nikoli MAIN.

## RaK 2.0.41 (development)

- **Přehled směny – vyplňování:** výrazněji oddělené sekce s kontrastním obrysem, barevným levým pruhem a většími rozestupy. „Před 145“ a „Po 145“ jsou samostatné karty také v nerozlišeném zobrazení. Pořadí a uložené hodnoty zůstávají zachovány.
- **Grafický celkový přehled:** nový údaj **BK v provozu (ALD1 + ALD2, z 20)** a přesné počty i názvy vypnutých BK u každého ALD. ALD3 má ST, proto není počítán mezi BK. Grafika se aktualizuje i okamžitě po vypnutí/zapnutí BK.
- **Obrázek ke stažení:** vytvoření PNG z aktuálního SVG přehledu (dvojnásobné rozlišení, omezená velikost kvůli iPhonu), tlačítka **Stáhnout PNG** a **Sdílet obrázek** pod náhledem i v režimu zvětšení. Při podpoře systému se využije sdílení souboru, jinak stažení.
- Bez změn databáze, zabezpečených oprávnění, uložených účetních záznamů, rozpisů nebo generátoru; nasazení pouze TEST. Regresní ověření VM a mobilní Chromium.

## RaK 2.0.40 (development)

- Přístup vlastníka k Rotaci při přiřazení na směnu A se obnovuje rychleji: načítá se pouze nezbytný bezpečnostní modul namísto celé sekce „Více“.
- Synchronizace se pro přihlášeného vlastníka spouští krátce po lokálním vykreslení Home (90 ms), zatímco ostatní účty zachovávají původní odložený režim. Obnova stále vyžaduje platnou zabezpečenou relaci.
- Zachován bezpečný login na novém zařízení, offline režim, oddělení TEST/MAIN, generátor a rozpisy. Přidán regresní test načasování, odhlášení a oprávnění.

## RaK 2.0.39 (development)

- Rotace vlastníka přiřazeného ke směně A se obnovuje paralelně se stahováním rozpisů – ověřená role už nečeká na dokončení celé synchronizace.
- Spuštění Home zůstává local-first; samotné ověření běží až po inicializaci Supabase a stále vyžaduje skutečnou podepsanou relaci. U běžných účtů A/B/C zůstává Rotace skrytá.
- Regresní test ověřuje souběh obnovy role a synchronizace, přepnutí účtu, offline start a zachování přihlášení heslem na čistém zařízení.
- Bez zásahu do databáze, rozpisů, generátoru nebo MAIN.

## RaK 2.0.38 (development)

- Oprava Rotace u vlastníka na směně A: po startu Home se bez otevírání Více tiše obnoví ověřená relace a po změně ověřené role se aktualizuje spodní navigace. Ostatním účtům A/B/C se přístup nerozšiřuje.
- Viditelnost Rotace stále závisí na zabezpečeném ověření vlastníka, ne na lokálně uloženém osobním čísle. Heslo, synchronizace a přihlášení na novém zařízení zůstávají zachované.
- Doplněn regresní test přístupu ke směně D, automatického obnovení role a zachování zabezpečeného přihlášení. MAIN a produkční data beze změny.

## RaK 2.0.37 (development)

- TEST: Auditní a diagnostické moduly se spustí až po 12 sekundách a následném idle okně, aby při otevření aplikace nekonkurovaly síti pro přihlášení, rozpis a synchronizaci. Auditní nástroje zůstávají dostupné; první offline spuštění nepotřebuje jejich načtení.
- Odstraněn zbytečný průchod načítače odložených CSS: aktuální vzhled využívá styly přímo z HTML a žádné odložené CSS sloty, takže tato práce nepřinášela žádný užitek.
- Bez zásahu do generátoru, údajů směn, uživatelských účtů, Supabase konfigurace, lokálního rozpisu nebo produkce. Pevné limity velikosti a výkonu zůstávají nezměněné.
- Offline cache hlavních funkcí Home a Rotace se nemění. Samostatná diagnostika je v offline režimu dostupná jen tehdy, pokud byla dříve stažena.

## RaK 2.0.36 (development)

- TEST: Volitelný externí font Kalam se načítá bez blokování prvního vykreslení Home. Po načtení se automaticky aktivuje původní font a zachovává se diagnostika Google Fonts. Pokud je font nedostupný, aplikace zůstává plně použitelná se systémovým písmem.
- Generátor rozpisů, oprávnění, databáze, synchronizace, PWA offline cache a MAIN beze změn. Výkonové limity zůstávají stejné.

## RaK 2.0.35 (development)

- Zrychlení přihlášení při startu: moduly navigace a sedm bezpečnostních/přihlašovacích modulů se stahují souběžně, ale vykonávají se ve stejném pořadí (dynamické skripty async=false). Počáteční navigace má přednost před přihlašovacími moduly.
- Beze změn generátoru, rozpisových dat, oprávnění, Supabase synchronizace a produkčního MAIN. Testy přihlášení, local-first, offline a rychlosti musí projít před nasazením.

## RaK 2.0.34 (development)

- TEST: odstranění dvojitého vykreslení celé Rotace a Home během počátečního local-first načítání; aktualizace „kam jdu“ nadále předchází kreslení tabulky a další obnovení dat mimo start vykresluje jako dříve.
- První pokus odložit PWA modul nepřinesl měřitelné zlepšení, proto byl vrácen. Bez změn generátoru, dat, online synchronizace nebo produkční MAIN.

## RaK 2.0.33 (development)

- TEST: okamžité zobrazení posledního uloženého zařazení „kam jdu“ na hlavní obrazovce ještě před načtením modulů rozpisu, včetně přechodu mezi směnami. Platí jen pro aktuální účet a je označeno jako poslední uložený údaj do načtení aktuálního rozpisu.
- Stručný seznam nejbližších 12 směn se ukládá průběžně při vykreslení hlavní obrazovky, bez čekání na zavření aplikace. Samotný generátor, offline i online synchronizace a databáze zůstávají beze změny.
- Oddělené měření prvního zobrazení stroje a konečného potvrzení z rozpisu. MAIN dál na 2.0.31.

## RaK 2.0.32 (development)

- TEST pouze: při opětovném otevření ukáže Home ihned poslední známý pracovní stroj z nedávného lokálního snapshotu pouze pro stejný účet a stejný den; údaj je výslovně označen jako poslední známý do dokončení načtení rozpisu.
- Po zpřístupnění Rotace se nejdříve vykreslí informace „kam jdu“ na Home a až potom úplná tabulka rozpisu. Obsah rozpisu ani synchronizace se nemění.
- Regresní testy pro oddělení účtů, zastaralé údaje a pořadí vykreslování; MAIN a produkce zůstávají na 2.0.31.

## RaK 2.0.31 (development)

**Produkční kandidát – pouze příprava, ZATÍM NENASAZOVAT.**

- Kandidát vychází pouze z produkčního MAIN dd90d3078bf3c7d38877c430fa8329635623132a, nikoliv z merge development. Nový týdenní Úklid ve správě, statistice a ročním vyrovnání generátoru; pravidla stroje a ostatní logika generátoru se nemění.
- Přenesena ověřená iOS instalační stránka a lokální Supabase SDK s integrity testem. Záměrně zachována produkční Supabase konfigurace a produkční GitHub Actions releasovací ochrana.
- Větev release/rak-2.0.31-prep má vypnutý automatický Vercel deploy. Před povolením MAIN vyžaduje zelený build, statické soubory ikon HTTP 200 a fyzický test.

## RaK 2.0.27 (development)

- Windows, Android a iPhone nyní používají **stejné transparentní logo RaK bez černého čtvercového pozadí**. Mobilní ikony v manifestu jsou jen purpose:any; původní neprůhledné maskable ikony nejsou pro instalaci nabízené.
- iOS apple-touch-icon je nový transparentní icon-any-180.png ze stejného zdrojového PNG. Canonical build deterministicky vyrábí všechny potřebné velikosti 16/32/180/192/512 a SW cache aktualizuje odkazy.
- Změna grafiky PWA bez zásahů do generátoru rozpisů a ostatních modulů. Operační systémy mohou samy vložit pozadí/adaptivní masku i transparentnímu obrázku; již nainstalované zástupce někdy nutno vytvořit znovu.
- TEST only; main a produkce beze změn.

## RaK 2.0.26 (development)

- Zástupci PWA ve Windows nyní dostávají samostatné PNG ikony s průhledným pozadím bez černého čtverce. Zdroj je ve verzovaném PNG a izolované sestavení z něj deterministicky připravuje 16/32/192/512 px s alfa kanálem.
- Původní ikona zůstává pro mobil jako samostatná maskable, změna nezasahuje do vzhledu uvnitř aplikace. U staré instalované PWA může být nutné odebrat a znovu vytvořit zástupce kvůli cache Windows.
- Jen TEST, main a produkce beze změn.

## RaK 2.0.25 (development)

- Úprava tohoto měsíce používá stejný generátor jako nový měsíc: volba celého měsíce nyní přímo pokračuje k potvrzení dnů v témže průvodci.
- Při volbě začátku uprostřed měsíce se chrání staré dny a berou jako historie pro denní rotaci TO, blok trojice MO, MO/TO a vyrovnání samostatné MFKF10. Nesmí se předčasně přehrát pozdější ponechané směny.
- Přidány testy shody úplného generování a návaznosti částečné změny. Pouze TEST, main/produkce beze změn.

## RaK 2.0.24 (development)

- Novotný a Kmínek mohou být o něco častěji na měkotě: pouze jemná preference při obsazování TO, nikoliv pevné omezení nebo prohazování brusů.
- Původní návaznost denního cyklu TNKS01 → TBKR07 → TPKW01 → TPKW02 → TBKR01 má nadále výrazně vyšší prioritu, stejně jako kvalifikace, bezpečnost a aktuálně dostupní pracovníci.
- Vyrovnávání samostatné frézky MFKF10 zůstává zapnuté; doplněn regresní listopadový scénář s absencemi a neaktivním pracovníkem.
- TEST a PWA cache 2.0.24, main a produkce beze změn.

## RaK 2.0.23 (development)

- Denní cyklus tvrdoty se nyní plánuje jako celek před výměnou s trojicí z měkoty a před měsíčním dorovnáváním.
- Trojice na MO správně pokračuje v cyklu i při 7 dostupných lidech, kdy není obsazována TPKW02; zohlední se návaznost prvního dne a MFKF10.
- Rozdělení 4 TO / 3 MO a ostatní obsazení se počítají ze skutečně aktivních a přítomných pracovníků každé směny, ne ze statického počtu absencí. Ověřeny návraty do aktivního seznamu (7–10 lidí).
- Zachována všechna dosavadní pravidla kvalifikací, střídání, absencí, soustruhů a měsíčních dorovnání; nové regresní testy a pevné limity výkonu zůstávají zapnuté.
- Číslo TEST a PWA cache zvýšeno na 2.0.23; produkce zůstává beze změn.

## RaK 2.0.22 (development)

- Rotace tvrdoty přechází na skutečný další stroj TNKS01 → TBKR07 → TPKW01 → TPKW02 → TBKR01 a při přesunu na měkotu se kurzor neposouvá.
- Do průběžného střídání se zahrnují všichni kvalifikovaní pracovníci mimo samostatnou trojici z měkoty; TO/MO se má rozdělovat přibližně rovnoměrně, mírně větší MO podíl Kmínka a Novotného je přípustný.
- Trojice z měkoty po základním rozpisu tvrdoty dál střídá TNKS01, TPKW01, TPKW02 a vytlačuje pracovníky na měkotu. Přednost mají bezpečnostní pravidla a kvalifikace.
- Doplněny kontroly rotace. Vydání jen po úspěšném kompletním CI a testu na zařízení.

## RaK 2.0.21 (development)

- Generátor při sedmi skutečně dostupných lidech drží 4 TO + 3 MO i po deaktivaci pracovníka a absencích.
- Starý se při automatickém rozdělení 2 soustruhy + 1 frézka nepřiřazuje na soustruhy MSKC03/MSKC04 ani následným prohozením; frézka MFKF10 je možná. Ruční výjimky zůstávají povolené.
- Bezpečné výměny kvalifikovaných pracovníků doplňují neobsazená místa bez porušení návaznosti TNKS01/TPKW01.
- Generátor zkouší přerušit 3 a více po sobě jdoucích směn na stejném brusu TBKR01/TBKR07; pokud není bezpečná výměna, vypíše upozornění.
- Doplněny regresní testy pravidel rozpisu; PWA cache a vydání sjednoceny na 2.0.21.

## RaK 2.0.20 (development)

- Generátor rozhoduje o rozdělení směny podle skutečného počtu dostupných pracovníků. Při sedmi lidech vždy použije 4 TO + 3 MO, i když je jeden pracovník deaktivovaný a další dva mají absenci.
- Kontrola rozpisu nově stejné pravidlo ověřuje podle dostupného počtu, ne pouze podle tří absencí v desetihlavém seznamu.

## RaK 2.0.19 (development)

- Rozpis 24. a 25. října se už neschovává po kliknutí na jméno kvůli starému každoročně opakovanému označení CZD.
- Skutečně nastavený mimořádný volný den nebo odstávka se nadále respektuje.

## RaK 2.0.18 (development)

- Závěr v Přehledu směny je výrazně kompaktnější: MO a TO jsou vlevo, indexy AG/AE, AF/AD a AH s poli vpravo.
- Uložené hodnoty i výsledný souhrn zůstávají beze změny.
- Generátor bezpečně dorovnává samostatné frézky i přes dvoukrokovou výměnu a při doplňování TO zachovává správné stroje pro 0–3 absence.
- Úprava tohoto měsíce nyní drží návaznost trojice i tehdy, když při třech absencích zůstává TPKW02 prázdná.
- Nová regresní matice ověřuje sedm navazujících měsíců a každý možný počáteční den částečné úpravy.

## RaK 2.0.17 (development)

- Generátor nabízí úpravu aktuálního měsíce od dneška nebo zvoleného data; minulost zůstává a počítá se do vyrovnání.
- Ruční výjimky z pravidel lze po upozornění výslovně uložit.
- Přehled směny zobrazuje v závěru MO a TO pod sebou; uložená pole a výsledný souhrn se nemění.

## RaK 2.0.16 (development)

- Jmenné sloupce měkoty a tvrdoty mírně širší, stále pružné podle displeje.

## RaK 2.0.15 (development)

- Měkota i tvrdota v editoru mají užší datum/jména a pružnou šířku tabulky podle místa na mobilu.
- Posouvání přes jména předává svislé gesto stránce i na Androidu.

## RaK 2.0.14 (development)

- Širší zadávání kódů absence v Administrace/Rozpisy, čitelné hned po otevření včetně NV a Lázně.

## RaK 2.0.13 (development)

- Výrazná svislá čára odděluje MO a TO v závěru po celé výšce každého indexu.

## RaK 2.0.12 (development)

- Výchozí nuly počítadel již nezadržují prázdný přehled na staré směně. Vymazání nastaví aktuální datum a směnu, skutečně vyplněné návrhy zachované.

## RaK 2.0.11 (development)

- Svislé vystředění data: výška řádku a zarovnání vnitřní hodnoty ovladače Safari.

## RaK 2.0.10 (development)

- Datum vystředěné. Obrábění/Do skladu přejmenované na Závěr. V souhrnu kompaktní brusy a pod nimi výsledky MO/TO ze závěru, pouze indexy s nenulovým výsledkem.

## RaK 2.0.9 (development)

- Do skladu má MO vlevo se samostatnými poli Volné/Pod lisem, TO vpravo. Vpravo dole v souhrnu přehled nabroušených kusů TBKR01/07 podle indexu a Volné/Pod lisem, součty za brus. Původní inventurní součty zachované.

## RaK 2.0.8 (development)

- Prázdný místní přehled se otevře pro aktuální směnu; datum lze ručně změnit viditelným nativním ovladačem. Vyplněné návrhy a rozpracované ukládání zachované. Do skladu: MO vlevo, TO vpravo.

## RaK 2.0.7 (development)

- ALD3 poslední vsázka v obou směnách, jasně zelené aktivní a šedé neaktivní ST/BK a označený přehled čísel posledních vsázek ALD1–3 ve výsledku.

## RaK 2.0.6 (development)

- Kompaktní popisky, číslované ST/BK přepínače, rozdělení Volné/Lis na brusech a poslední vsázka ALD1/2 v obou směnách.

## RaK 2.0.5 (development)

- Přehled směny má oddělené pořadí a pole pro ranní/noční podle provozních předloh; ruční přepnutí zachovává rozepsané i skryté údaje. Výsledný souhrn zachován.

## RaK 2.0.4 (development)

- Hydratace místního UI začíná až po prvním vykresleném snímku. Prohození ALD1/ALD2 zůstává zachované.

## RaK 2.0.3 (development)

- Opraveno přiřazení dílů ALD1/ALD2 se zachováním starších hodnot a výpočtů.

## RaK 2.0.2 (development)

- Neplánovaná změna nabízí Neschopenku bez závorky; kód absence N zůstává zachován.
- O aplikaci doplněno datum všech generací: doložené release dny, u nejstarších verzí měsíc a rok.

## RaK 2.0.1 (development)

- Kantýna a jídelna: denní okna ve dvojicích i na telefonu; tři tlačítka rozpisu odsazená od okraje.
- Kalírna zůstává ve Výjimkách dne, v neplánované dovolené se již nenabízí.
- Přehled směny průběžně ukládá rozepsaná data offline, obnoví je po zavření a nabízí Vymazat přehled bez smazání online zálohy. Uložit nadále zálohuje online.
- O aplikaci bez zmínky o roli Mistr; stručný souhrn a doložená data publikování (1.9 a 2 TEST).

## RaK 2.0.0 (development)

- Přehled směny s počítadly, výpočty, celkovou tabulkou a online zálohou k účtu; role Mistr.
- Jednodušší ovládání rozpisů a neplánované absence včetně Neschopenky (N).
- Průhlednější kantýna/jídelna, výrazné aktuální a nejbližší časy.
- Zabezpečené přihlášení čeká na oba potřebné moduly i na novém zařízení. Aktualizace chrání rozepsaná data.
- Verze 2.0.0 sjednocena v runtime, PWA, cache a balíčku. Převod na main se pouze připravuje.

## TEST 1.9.28 – jednodušší ovládání rozpisu a reportu

- Odstraněna tlačítka Načíst měsíc a Obnovit náhled reportu. Načíst online a automatický živý náhled zachovány.
- Na malém displeji má Odebrat jen křížek s přístupným názvem; tři akce rozpisu vedle sebe podle dostupné šířky, minimálně 44px.
- Změněné report moduly se při aktualizaci ověřeně obnoví v cache bez mazání rozepsaných dat. Pouze TEST.

## TEST 1.9.27 – tlačítka rozpisu vedle sebe

- Výjimky dne, Neplánovaná dovolená a Odebrat se řadí vedle sebe podle dostupné šířky; při nedostatku místa se zalomí. Zachovaná dotyková výška 44px, popisky i funkce.
- Pouze development/TEST, bez změny dat nebo produkce.

## TEST 1.9.26 – obnova rozpisů po aktualizaci a čistý náhled

- Opraveno zobrazení starého rozpisu navzdory novému TEST číslu verze: před dokončením aktualizace se ověřeně obnoví editor, výjimky a renderer ze sítě; cíleně se nahradí pouze jejich cache kopie. Rozepsaná data ani nesouvisející cache se nemažou.
- Z fullscreen náhledu Přehledu směny odstraněna tlačítka −, + a Celek. V liště zůstává název a × pro zavření.
- Počty vsázek ALD1/2 jsou nefocusovatelný výstup, nikoli readonly textový vstup: klepnutí neotevírá pole ani nespouští přechod klávesnice/spodního panelu. Změna pouze +/−, vzhled a uložení zachovány.
- Přiblížení prsty, posouvání a dvojklik zachovány. Data, celá výrobní tabulka i online záloha beze změny.
- Pouze development/TEST, bez DB/Edge/produkčních změn.

## TEST 1.9.25 – samostatné akce nad rozpisem

- Výjimky dne, Neplánovaná dovolená a Odebrat jsou tlačítka nad Tvrdotou/Měkotou. Aktivní je vždy jen jeden režim v příslušné tabulce.
- Kliknutí při výjimkách otevře jen výjimku; běžné kliknutí umožňuje ruční úpravu bez vyskakovací nabídky. Dovolená nadále používá původní dialog.
- Odebrat vyprázdní pouze vybrané jméno a zachová místní návrh do Uložit rozpis. Nad Absencemi je samostatné Odebrat. Mobilní tlačítka se zalamují a mají 44px dotykovou výšku.
- Pouze development/TEST, produkce a DB beze změny.

## RaK 1.9.5 (development)

- Přímý vstup `Více → Správce → Přehled směny` nově před otevřením bezpečně načte administrační modul; první klepnutí tedy otevře přehled místo návratu do stejné nabídky.

## RaK 1.9.4 (development)

- `Přehled směny` je nově dostupný přímo v `Více → Správce`, vedle Administrace a reportů.
- Duplicitní vstup z úvodní stránky Administrace byl odstraněn a tlačítko Zpět vrací hlavního správce přímo do nabídky Více.

## RaK 1.9.3 (development)

- Nabídka PWA aktualizace nyní zobrazuje celé viditelné TEST číslo verze (např. `1.9.3`) už před potvrzením aktualizace.
- Service worker používá pro uživatelské hlášky `visibleTestVersion`; technická verze `1.9.0` a produkční větev zůstávají beze změny.

## RaK 1.9.2 (development)

- Přehled směny na telefonu nově zřetelně ukazuje, že široké tabulky lze posouvat do stran.
- Ve Výrobě AAR při vodorovném posunu zůstává viditelný název řádku, takže je zadávání hodnot přehlednější.
- Viditelné TEST číslo bylo posunuto na RaK 1.9.2 a PWA dostala nový build marker, aby se aktualizace nabídla i uživatelům s předchozí cache.

## RaK 1.9.1 (development)

- TEST číslování je znovu viditelné v O aplikaci: tento build se zobrazuje jako RaK 1.9.1, zatímco technická produkční řada zůstává 1.9.0.
- Přehled směny pro hlavního správce je součástí TESTu a PWA update mechanismus dostal nový build marker, aby se nová verze skutečně nabídla.
- Další vydaná TEST změna musí posunout viditelné číslo na 1.9.2, 1.9.3 atd.; main/produkce se tímto development releasem nemění.

## RaK 1.9.0 (development)

- První načtení je lehčí: povinné jádro dál obsahuje přihlášení, dashboard, dnešní směnu a údaj „kam jdu“, zatímco nepoužívané části se načítají až při otevření.
- Vzhled TESTu byl vrácen 1:1 k ověřené hlavní verzi napříč Rotacemi, Statistikami, Kalkulačkami, Více a Administrací.
- Funkční části zůstávají oddělené; volitelné moduly a jejich styly se načítají samostatně, aby chyba jedné části nezastavila celý RaK.
- Účty jiných směn mají bez Rotace tři stejně široké položky ve správném pořadí Home – Kalkulačky – Více.
- PWA cache a automatické kontroly hlídají úplnou výměnu verze, rychlost, offline start a vizuální regresi. Změna je pouze v TEST/`development`; `main` ani produkce se nemění.

## RaK 1.8.8 (development)
- TEST-only pokračování optimalizace prvního vykreslení: tři styly určené výhradně pro obrazovku Rotace a menu Více už neblokují dashboard. Načítají se přes stejné izolované feature loadery a zůstávají ve svých původních cascade slotech, takže vzhled příslušných obrazovek zůstává 1:1.
- Výkonnostní CI při překročení parity limitu uloží fail-closed důkaz a zveřejní přesný median/P90 rozdíl v anotaci běhu. Počet 20 kol ani žádný limit se nemění; neúspěch dál zastaví TEST deployment.
- TEST-only optimalizace prvního načtení: styly nastavení a statistického přehledu už neblokují první dashboardový paint. Zůstávají ve stejných cascade slotech a načtou se společně s příslušnou feature (`Více` nebo `Rotace`), takže se nemění vzhled ani izolace modulů.
- TEST-only optimalizace prvního načtení: dashboard a údaj „kam jdu“ dál povinně čekají na lokální Rotaci, ale celé menu Více a výpočetní moduly se načtou až při prvním použití. Z čekané startovací cesty tím mizí přibližně 608 KiB JavaScriptu bez změny funkcí, vzhledu nebo offline dostupnosti.
- Oba kalkulačkové CSS soubory (celkem přibližně 70 KiB) už neblokují první vykreslení dashboardu. Zůstávají ve stejných cascade slotech a feature loader čeká současně na styly i skripty, takže první otevření Kalkulaček nemůže zobrazit neostylovanou nebo částečně připravenou obrazovku.
- Produkční rollout audit odhalil, že pozdější 1.7.148 přepsala `rak_admin_apply_unplanned_change_v2` a znovu zavedla retryable SQLSTATE `40001`, který 1.7.138 už odstranila.
- Nová forward-only migrace `20260930112049_rak_unplanned_change_cas_nonretryable_188.sql` cíleně převádí finální definici tohoto RPC na `P0001` a fail-closed ověřuje, že `40001` nezůstalo. TEST live ověření po migraci: `40001=false`, `P0001=true`, authenticated EXECUTE zachováno.

## RaK 1.8.7 (development)

- Dokončení opravy živé auth diagnostiky pro roli zástupce: skutečný runtime ve `Více` (`app-menu.js`) teď používá stejný signed-role token jako změna vlastního hesla.
- Kořen 1.8.6 byl nesynchronizovaný duplicitní zdroj diagnostiky: testovací helper byl opravený, ale lehký local-first shell `Více` měl stále starý getter pouze pro owner/admin. Nový regresní kontrakt hlídá oba zdroje současně, aby se znovu nerozešly.
- Oprávnění se nerozšiřují: admin-write credential zůstává pouze owner/admin; deputy dostává jen svůj už existující podepsaný Auth token pro vlastní heslo a read-only diagnostiku.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.8.6 (development)

- Oprava podepsané relace pro roli zástupce: změna vlastního hesla a ruční „Ověřit oprávnění“ už nepoužívají token getter vyhrazený pouze pro owner/admin.
- Supabase Auth relace se nerozšiřuje o žádná nová oprávnění. Nový signed-role token getter přijímá pouze ověřené role owner/admin/deputy; původní admin-write getter zůstává omezený na owner/admin a všechny privilegované zápisové cesty ho dál používají.
- Serverový `rak-admin-users` už změnu vlastního hesla pro owner/admin/deputy správně povoluje před deputy management blokem; backend ani databáze se kvůli této opravě nemění.
- Produkční `main`, produkční Vercel ani produkční Supabase zůstávají beze změny.

## RaK 1.8.5 (development)

- Dashboard → Kantýna/Jídelna: při klepnutí na libovolnou položku spodní navigace, včetně „Více“, se otevřený popup jídelních časů nejdřív zavře.
- Oprava je ve společném teardownu spodní navigace: local-first cesta do „Více“ už neobchází zavření food modalu; stejný teardown zároveň bezpečně uklízí kalendář a detail osoby.
- Produkční `main`, produkční Vercel ani produkční Supabase zůstávají beze změny.

## RaK 1.8.4 (development)

- Více → správce: odstraněn výchozí text „TEST diagnostika se spustí pouze klepnutím.“ pod tlačítkem „Ověřit oprávnění“.
- Stavový prvek zůstává v DOM prázdný, takže po klepnutí se do něj dál bezpečně vypíše výsledek živé diagnostiky; samotná role/diagnostická logika se nemění.
- Produkční `main`, produkční Vercel ani produkční Supabase zůstávají beze změny.

## RaK 1.8.3 (development)

- Administrace → Kalendáře: blok „Report dovolených“ má větší svislý odstup od následující „Směny A“, aby nové nastavení nebylo vizuálně nalepené na seznam směn.
- Funkce výběru kalendáře pro report dovolených, Dashboard ani generátor rozpisu se nemění. Produkční `main`, produkční Vercel ani produkční Supabase zůstávají beze změny.

## RaK 1.8.2 (development)

- Administrace → Kalendáře má samostatnou volbu „Kalendář pro report dovolených“. Volba se ukládá do stávajícího nastavení kalendářů; výchozí i bezpečný fallback zůstává Obrábění D.
- Report dovolených už není svázaný se směnou právě přihlášeného účtu. Načítá jeden administrátorem zvolený kalendář a dál ho spojuje s uloženými absencemi v rozpisu bez duplicit.
- Dashboard, uživatelský výběr/viditelnost kalendářů a generátor rozpisu zůstávají na dosavadní logice. Chráněný zdroj Obrábění D se nemění.
- Nevyžaduje se žádná nová tabulka ani Supabase migrace; produkční main, produkční Vercel ani produkční Supabase se tímto development releasem nemění.

## RaK 1.8.1 (development)

- „O aplikaci“: popis RaK 1.8 je zkrácený přibližně na polovinu, ale zachovává hlavní oblasti změn — local-first start, rozpisy/absence, Administraci, pracovní kalendáře, korekce, offline/CAS a release kontroly.
- Uživatelské označení zůstává „RaK 1.8“ i při technické verzi 1.8.1; stránka zobrazuje generaci major.minor místo plné patch verze.
- Produkční `main`, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.8.0 (development)

- „O aplikaci“ otevírá novou generaci RaK 1.8 a shrnuje hlavní dodané změny od 1.7: skutečný local-first start, rychlejší Administraci, bezpečnější účty a CAS konflikty, přesnější neplánované změny/ staffing, kompaktnější mobilní administraci, pracovní kalendáře A–D, uloženou legendu, prázdný lokální měsíc, sjednocené korekce a přísnější offline/release kontroly.
- Historická sekce RaK 1.7 už není označená „Aktuální generace“; nově se jmenuje „Stabilizace a local-first základ“.
- Uživatelské „O aplikaci“ zobrazuje `RaK 1.8`; technická release identita zůstává korektní semver `1.8.0`.
- Release identity helper už není natvrdo omezený na 1.7.x a porovnává plnou semver trojici, takže 1.8.x navazuje na historické release gates bez speciální záplaty.
- Produkční `main`, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.166 (development)

- Fyzický iPhone test 1.7.165: Administrace → nastavení korekcí → Frézky PASS, ale Administrace → Brusy a Kalkulačky → Brusy stále používaly vlastní pozdější styly.
- Oprava je přesunuta do skutečných vlastníků těchto dvou brusových obrazovek: `brusy-fhb-v157.js` pro Kalkulačky → Brusy a `brusy-fhb-v158.js` pro Administrace → Brusy.
- Obě brusové větve nyní používají stejnou geometrii jako správné Frézky: 42 × 46 px, stejný glass vzhled a stejnou výšku inputu; na velmi úzkém displeji 38 × 44 px.
- Administrace → Frézky, výpočetní logika, hodnoty a ukládání nebyly změněné. Produkce ani `main` nejsou změněné.

## RaK 1.7.165 (development)

- Korekce → Brusy a Administrace → nastavení korekcí Frézky/Brusy: přepínače znaménka jsou vizuálně dorovnané podle fungujícího vzoru z Korekce → Frézky.
- Vrací se skutečný textový znak `+` / `−` místo vlastních pseudo-prvků; používá stejné rozměry, typografii, centrování, rámeček a glass vzhled jako referenční Frézky.
- Přepínací logika a zadané hodnoty se nemění; jde pouze o vzhled a layout sign-controlu.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.164 (development)

- Kalkulačky → Korekce Brusy a Administrace → nastavení korekcí Frézky/Brusy: přepínač znaménka už není centrovaný podle metrik fontu.
- Znak `+` / `−` se v těchto sdílených ovladačích vykresluje geometricky dvěma přesně centrovanými čárami; přepínací logika, hodnoty a ukládání zůstávají beze změny.
- Ostatní kalkulačky, korekční modely, strojní nastavení a produkční prostředí nejsou změněné.

## RaK 1.7.163 (development)

- Dashboard → Kalendář: fyzický iPhone test 1.7.162 odhalil pravou mezeru uvnitř lokálního prázdného měsíce při 0 aktivních kalendářích.
- Oprava mění pouze vnitřní root prázdného měsíce: má `width:100%` a `flex:1`, takže vyplní celou šířku stejného `calendarModalFrame` jako Google iframe.
- Výběr kalendářů, account-scoped `calendar_hidden_keys`, synchronizace účtu, pracovní kalendáře i chráněné Obrábění D pro dovolené zůstávají beze změny.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.162 (development)

- Dashboard → Kalendář: upravuje pouze rozměry lokálního prázdného měsíce při 0 aktivních kalendářích.
- Prázdný host používá stejnou existující třídu `calendarModalFrame` jako Google iframe, takže v témže `calendarModalFrameWrap` přebírá přesně stejnou šířku a výšku bez další startupové CSS/JS vrstvy.
- Výběr kalendářů, account-scoped `calendar_hidden_keys`, synchronizace účtu, pracovní kalendáře i chráněné Obrábění D pro dovolené zůstávají beze změny.
- Po zapnutí alespoň jednoho zdroje se dál vrací originální Google Calendar iframe.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.161 (development)

- Dashboard → Kalendář: opravuje fyzický FAIL nulového stavu z 1.7.160. Google iframe bez `src` vyvolával na iPhonu cookie bránu místo prázdného kalendáře.
- Při vypnutí všech štítků se proto Google iframe úplně odpojí a zobrazí se lehký lokální měsíční kalendář bez událostí, se stejným bílým měsíčním rozložením a navigací mezi měsíci.
- Jakmile se zapne alespoň jeden zdroj, lokální prázdný pohled zmizí a znovu se načte originální Google Calendar iframe pouze s aktivními kalendáři.
- Account-scoped ukládání zapnuto/vypnuto z 1.7.160 zůstává: `calendar_hidden_keys` se synchronizuje přes TEST account UI CAS profil mezi zařízeními.
- Generátor rozpisu, report dovolených a chráněný kalendář Obrábění D zůstávají beze změny.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.160 (development)

- Dashboard → Kalendář: zapnutí/vypnutí jednotlivých štítků legendy se nově ukládá k přihlášenému účtu a synchronizuje mezi zařízeními.
- Interně se ukládají pouze skryté managed klíče Obrábění/Kalírna A–D. Výběr kalendářů v Nastavení a jejich aktuální viditelnost jsou dvě oddělené účetní preference.
- Stav je local-first: změna legendy se projeví okamžitě lokálně a online CAS synchronizace dorovná stejný stav na TEST Supabase.
- Při nule aktivních štítků zůstává originální Google Calendar iframe zobrazený bez událostí.
- Generátor rozpisu a report dovolených dál používají právě jeden pracovní kalendář podle zařazení účtu; Obrábění D používané směnou D pro dovolené se nemění.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.159 (development)

- Dashboard → Kalendář: při vypnutí všech štítků legendy už nezůstává prázdný panel s hláškou; zobrazí se originální Google Calendar iframe bez jediného zdrojového kalendáře, tedy kalendář bez událostí.
- Přepínače legendy nadále mění jen dočasnou viditelnost v otevřeném dashboardovém kalendáři a nepřepisují účetní výběr kalendářů.
- Opětovné zapnutí libovolného štítku přestaví iframe jen z právě aktivních zdrojů; poslední dříve aktivní zdroj se při stavu nula nikdy nepřenáší.
- Obrábění D používané směnou D pro dovolené zůstává beze změny.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.158 (development)

- Zpřesňuje izolaci parity benchmarku z 1.7.157: kontrola procesní skupiny rozlišuje skutečně živé Chrome procesy od Linux `Z` zombie položek čekajících pouze na reap.
- SIGTERM/SIGKILL zůstává nad celou oddělenou Chrome procesní skupinou a benchmark stále fail-closed selže, pokud po cleanupu zůstane jakýkoli živý člen.
- Performance limity, 20 kol a baseline 1.7.69 zůstávají beze změny.
- Funkční oprava kalendáře z 1.7.156 zůstává: při vypnutí posledního štítku se iframe odpojí a zmizí; po opětovném zapnutí se sestaví z aktivních zdrojů.
- Kalendář Obrábění D používaný směnou D pro dovolené zůstává nedotčený.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.157 (development)

- Zachovává funkční opravu 1.7.156: při vypnutí posledního kalendáře se starý Google iframe odpojí a skryje; po opětovném zapnutí se načte jen aktivní zdroj.
- Performance parity runner nově spouští každý Chromium vzorek v oddělené procesní skupině a před dalším vzorkem fail-closed ukončí celý procesní strom. Tím se odstraní kontaminace pozdních FCP měření přeživšími renderer/GPU procesy.
- Performance limity, 20 kol, baseline 1.7.69 i P50/P95 pravidla zůstávají beze změny.
- Kalendář Obrábění D používaný směnou D pro dovolené zůstává nedotčený.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.156 (development)

- Dashboard → Kalendář: při vypnutí posledního aktivního štítku se Google iframe skutečně odpojí (`src` se odstraní) a skryje, takže poslední kalendář už nezůstane vizuálně zobrazený.
- Prázdný stav zobrazuje pouze informaci „Všechny vybrané kalendáře jsou skryté.“; opětovné zapnutí kteréhokoli štítku znovu sestaví originální Google iframe jen z aktivních zdrojů.
- Dočasné přepínače stále nepřepisují účetní výběr z Nastavení → Kalendář.
- Šířka kompaktních štítků z fyzicky potvrzené 1.7.155 zůstává beze změny.
- Kalendář Obrábění D používaný směnou D pro dovolené zůstává nedotčený.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.155 (development)

- Dashboard → Kalendář: přepínače barevné legendy už nejsou přes celou šířku; každý štítek má pouze šířku podle svého krátkého popisku (`Kal.A`, `Obr.D` apod.) a skládají se vedle sebe.
- Funkce dočasného skrývání/zobrazování kalendářů z 1.7.154 zůstává beze změny a stále nepřepisuje účetní výběr.
- Oprava používá jen minimální inline `width:auto`; existující ověřené `inline-flex`/`flex:0 0 auto` z 1.7.153 zůstává beze změny a do first-paint CSS cesty se nic nepřidává.
- Kalendář Obrábění D používaný směnou D pro dovolené zůstává nedotčený.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.154 (development)

- Barevná legenda nad originálním Google Calendar iframe je interaktivní: klepnutím na `Obr.A–D` / `Kal.A–D` se daný kalendář dočasně skryje nebo znovu zobrazí.
- Rychlé přepínání viditelnosti nepřepisuje účetní výběr z Nastavení → Kalendář. Uložené kalendáře zůstávají stejné i při dočasném filtrování v otevřeném dashboard kalendáři.
- Pokud jsou dočasně skryté všechny vybrané kalendáře, legenda zůstává dostupná a iframe se nahradí neutrální informací; kterýkoli zdroj lze znovu zapnout jedním klepnutím.
- Kalendář Obrábění D používaný směnou D pro dovolené ani operational context generátoru/reportu se nemění.
- Přepínač nepřidává žádné nové CSS na first-paint critical path; používá stejné styly legendy jako fyzicky potvrzená 1.7.153 a stav vypnutí se aplikuje až při interakci.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.153 (development)

- Dashboard → Kalendář zachovává originální Google Calendar iframe, ale nad ním zobrazuje kompaktní barevnou legendu (např. `Kal.A`, `Kal.D`, `Obr.A`). Stejná stabilní barva se posílá Googlu pro daný kalendář, takže je bez otevírání události poznat, které směně patří.
- Uživatelský výběr z Nastavení → Kalendář zůstává local-first v zařízení a zároveň se ukládá do account UI profilu v TEST Supabase s CAS revizí. Po přihlášení stejného účtu na jiném zařízení se výběr načte ze serveru; offline zůstává poslední lokální volba.
- Generátor rozpisu a report dovolených dál používají právě jeden pracovní kalendář podle zařazení účtu; account multi-výběr ovlivňuje pouze dashboard.
- Původní Obrábění D kalendář používaný směnou D pro plánování dovolených se nemění: RaK nemění jeho zdroj, název ani události; pouze jej může zobrazit v Google iframe.
- Kořen periodických FCP špiček: kalendářový `requestIdleCallback` závodil s prvním paintem na fresh startu. Idle prewarm modalu je odstraněný; Google iframe i shell se vytvářejí až po klepnutí na Kalendář. Performance limity zůstávají beze změny.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.152 (development)

- Otevřený Dashboard → Kalendář se při kliknutí na kteroukoli položku spodní navigace nejdřív zavře; Google iframe ani jeho detail události už nezůstávají nad stránkou Více/Home/Rotace/Kalkulačky.
- Originální Google Calendar iframe z 1.7.151 zůstává beze změny; oprava zasahuje pouze teardown modalu při změně route.
- Názvy událostí Kalírny se nemění v RaK. Google iframe zobrazí jejich skutečné názvy až při veřejném oprávnění „Zobrazit všechny podrobnosti událostí“.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.151 (development)

- Dashboard → Kalendář používá originální Google Calendar iframe pro každý uživatelský výběr, včetně 2+ vybraných kalendářů a výběru obsahujícího Kalírnu.
- Do Google iframe se posílají pouze bezpečné calendar ID; private ICS tokeny Kalírny zůstávají výhradně v TEST Supabase Vaultu a nejsou součástí klienta ani GitHubu.
- Pokud soukromý Kalírna kalendář Google v iframe nezobrazí, jde o oprávnění/sdílení na straně Google; RaK už nepřepíná na vlastní nativní vzhled.
- Generátor a report dovolených dál používají právě jeden pracovní kalendář podle zařazení účtu.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.150 (development)

- Dashboard → Kalendář vrací původní Google Calendar iframe vzhled, pokud výběr obsahuje pouze veřejné kalendáře Obrábění / jiné veřejné Google zdroje.
- Pokud výběr obsahuje private Kalírnu A–D, používá bezpečný nativní RaK renderer, protože private ICS nelze vložit do Google iframe bez zpřístupnění kalendáře.
- Multi-výběr z Nastavení zůstává zachovaný. Generátor a report dovolených dál používají právě jeden pracovní kalendář podle zařazení účtu.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.149 (development)

- Kalendář v RaK má osm stabilních pracovních zdrojů: Obrábění A/B/C/D a Kalírna A/B/C/D. Každý účet má po prvním přihlášení vybraný právě jeden výchozí kalendář podle svého zařazení.
- Administrace → Pracovníci → Účty aplikace nově umí zařazení Obrábění A–D nebo Kalírna A–D. Staré účty se bezpečně mapují na Obrábění své původní směny.
- Nastavení → Kalendář umožňuje každému uživateli zaškrtnout libovolné další kalendáře. Dashboard pak otevře jeden společný nativní RaK kalendář se sloučenými vybranými zdroji.
- Kalírna A–D používá private Google ICS jen serverově: private URL jsou uložené v TEST Supabase Vaultu a klient ani GitHub neobsahují private tokeny. Veřejný RaK endpoint pracuje pouze s allowlistovanými calendar ID.
- Login RPC v4 vrací pouze zařazení konkrétního přihlášeného účtu, takže pracovník Kalírny dostane správný výchozí kalendář už při prvním přihlášení.
- Nastavení → Heslo umožňuje ownerovi, správci i zástupci změnit pouze svoje vlastní heslo. Zástupce tím nezískává žádné další administrační oprávnění.
- Produkční main, produkční Vercel ani produkční Supabase nejsou tímto development releasem změněné.

## RaK 1.7.148 (development)

- Neplánovaná Kalírna už není jen odvozený text pod prázdnou buňkou. Po lokálním přepočtu se stejný `kalirnaOut` zapíše přímo na chráněnou prázdnou MO pozici a člověk je v rozpisu jako „Jméno →K“.
- Při 9 fyzicky dostupných lidech zůstává 5 TO + 4 MO; Kalírna se evidenčně zobrazí na volné MFKF06. Při 8 fyzicky dostupných lidech zůstává 5 TO + 3 MO (MSKC03, MSKC04, MFKF10) a Kalírna se evidenčně zobrazí na volné MSKC01.
- Kalírna v buňce je jen evidence: nepočítá se do fyzického staffing počtu, statistik ani kvalifikace stroje. Veřejný rozpis i admin ji zobrazí růžově s `→K`.
- Dovolená / Náhradní volno / Paragraf / Lékař zůstávají absencí: člověk se zapíše do tabulky Absence a ze strojů zmizí.
- Neplánovaná změna dál smí přepočítat pouze vybraný den / vybraný rozsah. Ostatní dny musí zůstat byte-identické. Pokud je absence na MO a původní TO je stále platné, zachová se TO beze změny.
- Regresní testy zamykají staffing: 1 absence = 5 TO + 4 MO (MSKC01, MSKC03, MSKC04, MFKF10); 2 absence = 5 TO + 3 MO (MSKC03, MSKC04, MFKF10).

## RaK 1.7.147 (development)

- „Odešel na kalírnu“ dál používá stejný uložený `kalirnaOut` záznam jako ruční Výjimky dne; nevzniká druhá datová větev ani nové staffing pravidlo.
- Pokud po neplánovaném přepočtu člověk už není v žádné strojové buňce, tentýž `kalirnaOut` se evidenčně zobrazí na MFKF06 jako „Jméno →K“.
- Evidenční jméno se nezapisuje do buněk rozpisu, neobsazuje MFKF06, nezvyšuje MO staffing a nemění minimal-reflow/generátor ani statistickou logiku.
- Stejné evidenční zobrazení používá veřejný rozpis, administrační editor i obrázkový export rozpisu.
- Ruční Výjimky dne zůstávají beze změny: pokud je člověk stále ve své původní strojové buňce, značka →K zůstává právě tam a MFKF06 se neduplikuje.

## RaK 1.7.146 (development)

- Administrace → Správci: dlouhá stránka je zhutněná do výchozím způsobem zabalených sekcí Účty správců, Role a bezpečnost, Přihlášená zařízení a Moje heslo.
- Stav správců zůstává viditelný nahoře, ale na iPhonu je kompaktní 2×2 bez dlouhých opakovaných vysvětlivek.
- Tabulky, role, zařízení, hesla, revoke akcí, minimum hesla 6 znaků i secure owner/admin gate zůstávají funkčně zachované.
- Editor účtů má vlastní DOM cíl `adminAccountsEditorTable`, takže doplňování prázdného řádku nemůže omylem zasáhnout tabulku přihlášených zařízení.
- Ostatní produktový backlog není součástí tohoto releasu.

## RaK 1.7.145 (development)

- Administrace → Kantýna / jídelna: editor je rozdělen do dvou kompaktních skládacích sekcí „Běžná otevírací doba“ a „Přesčasová doba“.
- Obě sekce jsou po otevření stránky výchozím způsobem zabalené; duplicitní vnitřní nadpis a dlouhá opakovaná nápověda byly odstraněny.
- Řádky tabulek a časová pole jsou zhutněné pro iPhone; tři spodní akce jsou vedle sebe místo pod sebou.
- Všechny data atributy, hodnoty a ukládací logika Kantýny/jídelny zůstávají beze změny.
- Bod 5 není součástí tohoto releasu.

## RaK 1.7.144 (development)

- Administrace → Pravidla generátoru: stránka je nově rozdělena do pěti kompaktních skládacích sekcí: Kontrola a souhrn pravidel, Lidé a pořadí, Cykly strojů, Vyrovnávací pravidla a Základní soustruhy měkoty.
- Všechny sekce jsou po otevření stránky zabalené; uživatel rozbalí jen část, kterou chce upravit.
- Stavové a pravidlové karty, textová pole, číselné vstupy a spodní tlačítka jsou zhutněné pro iPhone; číselné dvojice jsou seskupené vedle sebe tam, kde to dává smysl.
- Veškerá ID polí, data atributy a ukládací logika generátoru zůstávají beze změny.
- Body 4–5 nejsou součástí tohoto releasu.

## RaK 1.7.143 (development)

- Administrace → Rozpisy → Přehled jména × skupiny strojů: TO a MO mají nově stejnou šířku 35 px jako strojové sloupce a stejné svislé oddělení.
- Celková šířka přehledu se tím zmenšuje z 356 px na 334 px; Jméno zůstává 54 px a strojové skupiny 35 px.
- Panel „Neuložené místní návrhy“ je skutečný skládací panel a po načtení stránky je ve výchozím stavu zabalený.
- Bezpečná logika exportu a mazání místních návrhů se nemění; body 3–5 nejsou součástí tohoto releasu.

## RaK 1.7.142 (development)

- Administrace → Rozpisy → Přehled jména × skupiny strojů: první zobrazení zůstává rozbalené i při prvním vytvoření dynamického přehledu.
- Zobrazované hlavičky TNKS01/TPKW01/TPKW02 jsou zkrácené na TNK/W01/W02; skutečné machine keys a data se nemění.
- Sloupec Jméno je 54 px místo 60 px (-10 %), strojové sloupce 35 px místo 50 px (-30 %); tabulka se tím zmenšuje z 452 px na 356 px.
- Každý strojový sloupec má svislé oddělení pro lepší čitelnost na mobilu.
- Bod 1 zůstává beze změny a body 3–5 nejsou součástí tohoto releasu.

## RaK 1.7.141 (development)

- Administrace → Rozpisy: neuložené místní návrhy, jejich exporty a tlačítko „Smazat všechny místní návrhy“ jsou v jednom společném rámečku.
- Tlačítka v tomto rámečku mají svislou mezeru nad i pod sebou.
- Blok „Statistické odchylky“ byl z Administrace → Rozpisy úplně odstraněn.
- Bezpečná mazací logika z 1.7.140 se nemění; server ani jiná lokální fronta se nemažou.
- Body 2–5 uživatelského seznamu zůstávají mimo tento krok.

## RaK 1.7.140 (development)

- Administrace → Rozpisy: přidáno viditelné tlačítko „Smazat všechny místní návrhy“.
- Tlačítko používá bezpečný postup: nejdřív read-only ověří online rozpis, potom maže jen místní návrhy a čekající zápisy rozpisu v tomto zařízení; online data ani jiná fronta se nemažou.
- Body 2–5 uživatelského seznamu nebyly součástí této verze.

## RaK 1.7.139 (development)

- **Diagnostika konfliktu už nemá natvrdo zapsanou starou verzi.** Nadpis čte `displayVersion` z `RAK_RELEASE_METADATA`; když metadata nejsou dostupná, zobrazí neutrální „RaK – bezpečná diagnostika konfliktu“ místo zastaralého čísla.
- Lazy import `rak-conflict-diagnostics.js` v Dashboardu už nepoužívá pevné `?v=1.7.136`. Cache parametr se skládá z aktuálního `moduleCacheVersion` / `displayVersion`, takže při dalších releasech není potřeba ruční úprava a PWA si nevezme starý diagnostický modul.
- Přidán regresní gate 1.7.139, který spouští formatter proti syntetickým release metadata a blokuje návrat hardcoded diagnostické verze/importu.
- Runtime/cache jsou zvýšeny na 1.7.139. Produkční `main`, produkční Vercel ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.138 (development)

- **P2.3 conflict-rescue fyzicky uzavřen:** řízený TEST scénář se dvěma lokálními konflikty ověřil celý bezpečný tok. U typu „stroj“ RaK nejdřív zobrazil sanitizovanou diagnostiku, nabídl soukromou zálohu fronty, provedl read-only serverovou kontrolu, vyžádal přesný export původních bajtů jediné položky a teprve potom odstranil právě 1 lokální konflikt. Serverové nastavení strojů zůstalo beze změny na revizi 23 a 52 řádcích.
- Následný konflikt typu „ostatní“ byl správně rozpoznán jako nepodporovaný pro automatické odstranění; RaK zobrazil, že položku automaticky neodstraní, a ponechal ji ve frontě. Tím jsou fyzicky doložené oba poslední akceptační body P2.3.
- Fyzický test současně odhalil kořenovou runtime chybu: capture handler v `rak-feature-routing.js` přepisoval `window.runDashboardManualSync` zjednodušeným safe-sync runnerem a přes `stopImmediatePropagation()` obcházel novější conflict-rescue workflow v `dashboard.js`. Router nyní Dashboard badge předává plnému Dashboard sync/rescue handleru; safe-sync zůstává jen jako fallback a pro servisní synchronizaci Administrace.
- Dashboard po ruční synchronizaci znovu čte zadržené konflikty přímo z trvalé lokální fronty. Konflikt proto nemůže být dočasně vykreslen jako zelený jen kvůli opožděnému status snapshotu.
- Regresní gate 1.7.138 hlídá oba nalezené kořeny: router už nesmí bezpodmínečně přepisovat plný Dashboard handler a zelený ruční sync nesmí projít, pokud přesná lokální fronta stále obsahuje konflikt.
- Runtime/cache jsou zvýšeny na 1.7.138. Produkční `main`, produkční Vercel ani produkční Supabase se tímto TEST releasem nemění.

## RaK 1.7.137 (development)

- **P2.3 fyzický dvouzařízení CAS – oprava nalezeného závodu:** reálný souběžný test na iPhonu a Windows prokázal, že databázový CAS správně odmítl starou revizi (SQLSTATE `40001`, expected 17 / actual 18), ale HTTP vrstva vrátila 504 a obecný klientský retry stejný zápis později zopakoval už s mezitím obnovenou revizí. Uživatel proto konflikt neviděl a druhý zápis nakonec prošel.
- Všechny revision/CAS chráněné provozní zápisy nyní používají právě **jeden síťový pokus**. Neúspěšný nebo časově nejednoznačný zápis se nikdy automaticky nereplayuje s novější mezitím načtenou baseline. Týká se nastavení strojů, hlavní Rotace, měsíčních rozpisů a obou neplánovaných změn.
- Regresní test `server-cas-17102.test.mjs` fail-closed hlídá, že tyto CAS cesty nesmějí znovu získat obecný write retry. Serverový row-lock/CAS ani conflict-rescue workflow se nemění.
- Runtime/cache jsou zvýšeny na 1.7.137, aby fyzický retest na obou zařízeních nemohl zůstat na starém 1.7.136. Produkční `main`, produkční Vercel a produkční Supabase se tímto TEST releasem nemění.

## RaK 1.7.136 (development)

- **P2.4 diagnostika skutečného konfliktu:** po ručním klepnutí na synchronizační badge se ještě před flush/syncem pořídí čistě čtecí sanitizovaný snapshot stavu aplikace, fronty a lokálního úložiště. Diagnostika tak zachová původní příčinu i tehdy, když následný sync stav fronty změní.
- Snapshot používá jen pevně povolené kategorie. Rozlišuje offline/nenačtený klient/neověřený či selhaný online stav, počet čekajících a zadržených položek, typ položky a konkrétní bezpečnou příčinu konfliktu (např. novější online stav, starší admin změna, neověřitelná lokální verze, serverem odmítnutý zápis nebo poškozená/neověřitelná fronta).
- Do diagnostiky se nikdy nevracejí ID položek, jména, payloady, tokeny, raw chybové texty ani libovolné hodnoty ze serveru. Diagnostický modul se nenačítá na startup hot path; načte se až po úmyslném klepnutí na synchronizační badge. Samotný capture nepoužívá síť ani zápis do storage a skládá pouze už existující sanitizované read-only pohledy; stávající soukromý export a explicitní conflict-recovery workflow zůstávají oddělené.
- Runtime je 1.7.136 / cache v1.7.136 / build v1.7.136-conflict-diagnostic1. Produkční main, produkční Vercel a produkční Supabase se tímto development releasem nemění.

## RaK 1.7.135 (development)

- **P2.4 role/JWT diagnostika:** živá kontrola podepsané TEST relace je přesunuta z těžkého Admin rendereru do lehkého role shellu ve Více. Na izolované TEST Supabase ji mohou spustit owner, admin i deputy bez načtení celé Administrace; produkční konfigurace tlačítko nezobrazuje.
- Kontrola ověřuje aktuální Supabase Auth token přes `/auth/v1/user`, serverový `rak_admin_context`, vazbu na aktivní účet/session a hranice rolí. Owner/admin mají pozitivní administrátorskou read cestu; deputy na stejné cestě musí dostat skutečné odmítnutí. Owner-only reader musí projít jen ownerovi.
- Odmítnuté odpovědi se neparsují ani nelogují. Do diagnostiky vstupuje pouze HTTP status a centrální `RAK_DIAGNOSTICS.diagnoseRejectedOperation()` jej převádí na pevnou kategorii bez JWT, payloadu, jména, OS čísla nebo serverové zprávy.
- Owner/admin navíc používají bezpečně neplatný `rak_admin_save_rotation_v2` payload, který server odmítne validací před zámkem či změnou dat; deputy žádný write endpoint v diagnostice nevolá.
- Nový regresní test spouští owner/admin/deputy scénáře s canary JWT a vyžaduje PASS bez úniku tokenu do viditelného výstupu. Produkční `main`, produkční Vercel ani produkční Supabase se tímto releasem nemění.
- **Stabilizace first-frame navigace:** render-blocking local-first CSS nyní už v prvním frame ruší zděděné `scale()` aktivní položky i její ikony. Tím je geometrie spodní lišty stejná před i po načtení pozdních legacy override stylů; CI už nemusí spoléhat na timing kaskády.

## RaK 1.7.134 (development)

- Opraven kořen občas pomalého **prvního otevření Administrace**. Secure kořenová navigace je v malém samostatném `app-menu-admin-shell.js`, který se načítá jen po ověřené admin roli / explicitním vstupu; těžký renderer, editory rozpisů, generátor, export/import, zálohy, servis a další nástroje zůstávají v plném `admin` feature.
- Secure role gate zůstává beze změny a je ještě utažený na konkrétní `rakAdminCanOpenAdmin()`: shell ani jeho background warmup se nespouští pro běžného uživatele ani zástupce. Samotný renderer znovu kontroluje oprávnění před vykreslením.
- Kořen Administrace vykresluje `renderAdminRootMenuBody()` z malého lokálně cacheovaného admin shellu. Běžné Více tento Admin-only markup při startupu vůbec neparsuje; první otevření zároveň nenačítá heavy renderer ani nesestavuje HTML admin podstránek. Plný renderer při návratu na home deleguje zpět na tento shell.
- Plný Admin dál zachovává závislost na `sync`, ale tato závislost už neblokuje první kořenovou obrazovku. Těžké moduly se už automaticky newarmují po startu ani po otevření Více/kořene Administrace; načtou se až při skutečném vstupu do konkrétní podsekce. Tím nekonkurují local-first startupu.
- `app-menu-admin-shell.js` i `app-menu-admin-renderer.js` jsou ve warm/offline cache; při běžném startupu se ale Admin shell neexecutuje a heavy renderer se nenačítá do stránky. Privilegované položky se dál nepřidávají do běžného preboot UI.
- Reálný Chromium gate drží startup `sync` záměrně nedokončený, vloží již ověřený admin kontext a vyžaduje, aby se kořen Administrace otevřel do 900 ms se stavem `admin-shell=true`, `admin=false`, `sync=false`; po pozdějším dokončení syncu navíc ověřuje, že se plný Admin bez uživatelského požadavku sám nenačetl.
- Home, Rotace/Rozpisy, Kalkulačky a běžné Více zůstávají local-first; produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.133 (development)

- Oprava přechodu **Rotace → Více**: local-first cesta `openRakEarlyMenuShell()` teď před přepnutím stránky explicitně zruší body-fixed portal `#namesGrid`, vrátí panel jmen do `#rotaceNamesPanel` a odstraní dock třídy. Panel jmen tak už nemůže zůstat nad stránkou Více.
- Reálný Chromium gate reprodukuje přesně tento přechod: nejdřív ověří skutečně portovaný names dock v Rotaci, potom klikne na Více a vyžaduje aktivní pouze menu, navrácený `namesGrid` a nulové dock/portal příznaky.
- Předchozí local-first startup 1.7.132 je po fyzické kontrole vlastníka **PASS**: běžné lokální stránky jsou ihned ovladatelné, Více má finální vzhled a background sync už otevřenou stránku nepřepisuje.

## RaK 1.7.132 (development)

- Startup je přestavěný na skutečný **local-first** model: po lokálním bootstrapu se vždy obnoví poslední ověřený snapshot Rotace a ještě před `startupReady` se načtou lokální feature **Rotace, Kalkulačky a Více**. Připojení k internetu už není podmínkou jejich připravenosti.
- Lokální persistence Rotace je vytažená do samostatného `rak-rotation-local-store.js`. Modul neobsahuje Supabase klienta, RPC, realtime ani síťový transport; offline startup proto nenačítá `supabase-bridge.js`/`app-rotation-sync.js`. Online bridge po local-ready používá stejnou local-store vrstvu.
- Načtení `sync` feature už samo o sobě nespouští Supabase. Síťová synchronizace má jediného vlastníka a spouští se až sekundárně po dokončení lokálního startupu; načtení modulu a provedení remote refresh jsou oddělené operace.
- Startup synchronizace vzhledu už nemůže předběhnout lokální hydration. Lokální profil/vzhled se použije okamžitě, vzdálené preference se obnoví až po local-ready.
- **Home refresh je route-neutral.** `app-home-boot.js` ani `forceHomeRefresh()` už nesmějí volat `showPage('home')`. Background sync, hydration ani watchdog proto nemohou vrátit uživatele z Více/Rotace/Kalkulaček na Home.
- Běžné **Více** má statický bezpečný lokální root přímo v HTML. Privilegované Administrace/Reporty se do něj nepřidávají a dál zůstávají secure role-gated.
- Spodní navigace má finální čtyřsloupcovou geometrii už ve statickém shellu. Pozdní `applyBottomNavMoreHardFix()` už nepřepisuje rozměry tlačítka Více ani jeho ikony, takže po dokončení startupu nic „nenaroste“.
- Kalkulačky a běžné menu feature jsou doplněné do `WARM_START` a `OFFLINE_REQUIRED`, aby vracející se PWA mohla celý základní shell a lokální funkce otevřít bez sítě.
- Chromium gate 1.7.132 navazuje na pomalý startup/offline test: kontroluje finální geometrii navigace ještě před plným bindingem, local-ready Rotace/Kalkulačky/Více a zachování otevřeného Více po pozdějším dokončení sync feature.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.131 (development)

- Fyzický iPhone retest 1.7.130 upřesnil problém: **nejde jen o Více — viditelná spodní navigace nereaguje na dotyk, dokud se Synchronizace nerozsvítí zeleně**.
- Kořen je dřív než v menu rendereru: spodní lišta je staticky vidět už z HTML, ale její skutečný click listener se dosud navazoval až po dynamickém načtení interaction shellu. Předchozí Chromium gate tuto mezeru neviděl, protože výslovně čekal na `bottomNav.__rotaceBound === true` a teprve potom klikl.
- Do HTML je přidán malý lokální **preboot navigation owner**, který se naváže okamžitě po vykreslení lišty a funguje bez `app.js`, Supabase i syncu. Home, Kalkulačky, Rotace a bezpečný lokální kořen Více proto přijmou klepnutí už ve chvíli, kdy jsou vidět.
- Preboot Více obsahuje pouze **Nastavení / O aplikaci / Kontakt / Pošli mi chybu**. Administrace a reporty v něm nejsou a secure role gate se neoslabuje.
- Jakmile se plný interaction shell načte, převezme navigaci a případné dřívější klepnutí bezpečně dorenderuje přes normální lazy feature. Žádná síťová práce se nepřidává do samotného okamžitého tap handleru.
- Chromium gate 1.7.131 záměrně zdrží `app-bottom-nav.js`, nastaví syntetický uložený profil vracejícího se uživatele a klikne na Více i Kalkulačky **ještě před `__rotaceBound`, startupReady a syncem**.
- Současně je opraven current isolated-build upload: skryté JSONy z `.rak-canonical-build` se musí skutečně nahrát; chybějící artefakt je nově fail-closed.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.130 (development)

- Fyzický iPhone retest potvrdil **PASS automatického načtení absencí podle směny** z 1.7.128/1.7.129: Generátor i Report dovolených načetly očekávaná data ze směnového kalendáře; původní případ 5.10. Novotný § je potvrzený.
- Fyzický retest současně potvrdil, že 1.7.129 stále uměl otevřít prázdné **Více** až do dokončení Synchronizace. Kořen nebyl v samotném rendereru, ale v závodu se staršími `toggleAppMenu` compatibility wrappery, které před načtením plného menu uměly pouze `showPage('menu')`.
- `openRakEarlyMenuShell()` už nikdy nedeleguje první render na `toggleAppMenu`; vždy nejdřív vytvoří/naplní lokální root **Nastavení / O aplikaci / Kontakt / Pošli mi chybu** a teprve potom lazy načítá plné menu.
- Startup compatibility wrapper v `rak-runtime-stability.js` nyní používá stejný early renderer. Post-lazy wrapper v `app.js` po `showPage('menu')` vždy volá i `openAppMenu('menu')`, takže prázdné nebo staré body nemůže přežít do dalšího přepnutí záložky.
- Privilegované Administrace/Reporty zůstávají mimo early shell a dál se řídí secure role gate.
- Chromium gate nově deterministicky vloží starý show-only `toggleAppMenu`, vyprázdní existující menu body a klikne na Více ještě před sync/startupReady. Release projde jen tehdy, když se lokální položky zobrazí bez použití starého wrapperu.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.129 (development)

- Fyzický FAIL 1.7.127 ve „Více“ je opraven u kořene: early shell už nezávisí na tom, zda stránka `#menu` právě vznikla. I když už existuje s prázdným body, okamžitě se naplní lokální nabídkou.
- Běžné položky **Nastavení / O aplikaci / Kontakt / Pošli mi chybu** jsou viditelné hned po klepnutí na Více, ještě před synchronizací, `startupReady` i secure role restore.
- Early shell neobsahuje Administraci ani reporty. Privilegované odkazy se dál přidají až přes plný `app-menu.js` po ověření secure role, takže role gate z 1.7.126 zůstává zachovaný.
- Klepnutí na běžnou early položku lazy načte pouze lokální menu feature a otevře požadovanou stránku; nečeká na sync feature ani Supabase.
- Přidán regresní gate 1.7.129 pro existující prázdný `#menu`, okamžitou lokální nabídku a nepřítomnost privilegovaných položek v early shellu.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.128 (development)

- Generátor rozpisu a Report dovolených/absencí už nepoužívají samostatný Supabase secret pro kalendář. Načítají stejné veřejné Google Calendar zdroje, které jsou nastavené v Administraci → Kalendáře.
- Zdroj se vybírá automaticky podle přihlášeného účtu: pracovník z rozpisu vždy používá směnu D, účet mimo rozpis používá svoji přiřazenou směnu A/B/C/D.
- Podporováno je více kalendářů na směnu; záznamy se sloučí bez duplicit. Report směny D navíc zachová spojení s absencemi už uloženými v rozpisu, zatímco A/B/C nepřebírají D data.
- Tím odpadá závislost Generátoru a Reportu dovolených na starém `RAK_ABSENCE_ICS_URL`, který v TEST prostředí vracel HTTP 500.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.127 (development)

- Fyzický iPhone test 1.7.126 odhalil, že původní `firstInteractiveMs` měřilo jen navázaný listener, ne skutečné dokončení klepnutí. Startup proto nově načte malý **interaction foundation** (core/UI/navigation/bottom-nav/router) ještě před auth helpery, Dashboardem, QR a lokální Rotation hydration.
- Spodní navigace je v HTML už před `app.js`, takže ji startup může opravdu navázat hned. Reálný Chromium gate nově záměrně zdrží Dashboard o 1,8 s a vyžaduje, aby klepnutí na **Kalkulačky** skutečně otevřelo stránku do 1,2 s a ještě před `startupReady`.
- `supabase-vendor-2.110.7.js` už není parser-blocking script v `index.html`. Zůstává lokální, integrity-pinned a PWA cacheovaný, ale načte se až při online syncu nebo skutečném login/admin požadavku. Offline start jej zbytečně nespouští.
- Běžné **Více** se warmuje na pozadí hned po lehkých auth helperch. Ověřená role zároveň začíná na pozadí warmovat Admin.
- Globální feature router už **nesmí spolknout první klik spodní navigace**. `pointerdown` dál přednačítá lazy feature, ale vlastní klik okamžitě naviguje; Rotace se po dokončení lazy loadu sama dorenderuje.
- **Více** má bezpečný lokální early shell „Načítám nabídku…“, takže první klepnutí reaguje okamžitě i tehdy, když `app-menu.js` ještě není načtený.
- Critical auth/security balík se spouští paralelně s interaction foundation místo až po něm; před `startupReady` se už zároveň nespouští konkurenční warmup menu.
- Neaktivní PNG ikony **Rotace/Kalkulačky** mají nízkou fetch prioritu, aby při prvním paintu nekonkurovaly render-blocking CSS; aktivní Home ikony zůstávají eager.
- Obří vložená data osobních QR kódů byla vyjmuta z parseru `qr.js` do `rak-qr-data.js`. Food/brus logika zůstává ve startupu beze změny; QR payload se parsuje až při prvním zobrazení QR a je dál warm-cacheovaný pro offline použití.
- Bootstrap `app.js` je načítán přes `defer`, takže HTML parser nejdřív objeví všechny zbývající CSS zdroje a bootstrap s nimi nesoutěží v parser-blocking fázi. Spodní navigace je už před skriptem v DOM.
- Klik na **Administrace** už nezadržuje globální feature router. Menu okamžitě ukáže stav „Načítám administraci…“, bezpečně dokončí potřebný admin feature a kořen Administrace vykreslí bez čekání na `loadMachineSettings`; online nastavení se obnoví na pozadí.
- Produkční větev, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.126 (development)

- Položky s oprávněním ve **Více** se po obnovení secure role překreslí okamžitě i tehdy, když bylo menu otevřené dřív. Pasivní otevření Více nečeká na Supabase sync ani na nastavení strojů.
- **Administrace, Report dovolené a Report směny se už nevykreslují jen podle lokálního náznaku, že účet může mít heslo.** Skutečné privilegované odkazy vyžadují ověřenou secure roli owner/admin/deputy; neověřený stav může nabídnout jen neprivilegované „Ověřit přístup“.
- Obnova secure session je deduplikovaná, takže souběžný startup a otevření Více neposílají zbytečně paralelní obnovy. Změna role/uzamčení vysílá lokální událost pro okamžité bezpečné překreslení menu.
- Produkční větev, produkční Vercel ani produkční Supabase se tímto releasem nemění.

## RaK 1.7.125 (development)

- Startup shell se nově stává **klikacím ještě před čekáním na lokální rehydrataci Rotace**. Spodní navigace a delegované základní akce se navážou hned po načtení startup modulů; pozdější post-ready instalace zůstává idempotentní.
- Přidána runtime metrika `firstInteractiveMs` / `firstInteractiveSource`, aby se oddělil čas „aplikace je vidět“ od času „už lze skutečně ovládat navigaci“.
- Běžné **Více** už při prvním otevření nečeká na Supabase `sync`; samotné menu je lokální UI a načte se přímo. Privilegovaná **Administrace** dál zachovává bezpečné pořadí `sync → admin`.
- Background warmup menu a syncu je rozdělený: menu se může ohřát dřív lokálně, síťový sync běží odděleně na idle.
- Reálný Chromium offline/network gate nově fail-closed vyžaduje navázanou spodní navigaci a metriku první interakce nejpozději do `startupReady`.
- Produkční `main`, produkční Vercel ani produkční Supabase se nemění.

## RaK 1.7.124 (development)

- Minimální délka hesla pro **owner/admin správce** je sjednocena z 12 na **6 znaků** ve všech aktuálních klientských i serverových validačních cestách.
- Nový správce, změna hesla hlavního admina i změna vlastního hesla nižšího admina používají stejné minimum 6 znaků; maximum 128 znaků zůstává beze změny.
- Klientské formuláře mají `minlength="6"` a odpovídající české hlášky. Serverová Edge Function `rak-admin-users` odmítá 5 znaků, ale už neblokuje 6 znaků.
- Ověření současného hesla, owner-only správa ostatních účtů, role owner/admin a existující Supabase Auth relace zůstávají zachované.
- Přidán regresní gate 1.7.124, který hlídá klienta, serverový zdroj i zachování bezpečnostních kontrol.
- Produkční `main`, produkční Vercel a produkční Supabase se touto development změnou nemění.

## RaK 1.7.123 (development)

- Neplánovaná změna → **Odešel na kalírnu** už nejdřív negeneruje celý vybraný den. Pokud pracovník odchází z MO, aplikace hledá platné rozložení se **zcela nejmenším počtem přesunutých lidí**.
- Typický případ 5 → 4 lidí na MO: když odchází člověk ze soustruhu, přednostně ho nahradí pracovník z **MFKF06** a člověk na **MFKF10 zůstane sám na frézkách**. Ostatní soustruhy i celé TO zůstávají beze změny.
- Když odchází člověk přímo z MFKF06, ostatní se nehýbou. Když odchází z MFKF10, pracovník z MFKF06 se přesune na MFKF10. Kvalifikace se kontrolují pro každý navržený stroj.
- Pokud nejmenší lokální varianta kvůli kvalifikaci nebo staffing pravidlům neexistuje, teprve potom se použije dosavadní scoped generátor, a to jen pro konkrétní nevyřešený den.
- Serverové CAS/idempotentní RPC, TEST Supabase, produkční Supabase i produkce se nemění.

## RaK 1.7.122 (development)

- Neplánovaná Dovolená/Náhradní volno/Paragraf/Lékař nově **preferují řešení pouze uvnitř MO**, když je chybějící pracovník původně na MO a stávající TO zůstává po absenci platné.
- V takovém dni se původní řádek TO předá generátoru jako chráněný. Generátor jej ponechá beze změny a přeskupí pouze zbývající dostupné lidi na MO.
- Ochrana TO se aktivuje jen tehdy, když má původní TO správný počet dostupných, unikátních a kvalifikovaných lidí. Pokud chybí člověk z TO nebo staré TO už po absenci není platné, generátor automaticky dovolí širší lokální přepočet.
- Po vygenerování je zachování TO kontrolováno fail-closed proti původnímu řádku; „MO-only“ větev tedy nemůže potichu změnit Tvrdotu.
- Scoped přepočet, izolace vybraných dnů, pět schválených důvodů, serverový CAS/idempotentní RPC i Supabase schéma zůstávají beze změny.

## RaK 1.7.121 (development)

- Oprava skutečné runtime příčiny, proč fyzický iPhone stále vracel Blažka do stroje při **26. 9. R → Dovolená** i **Odešel na kalírnu**.
- Starší `module-readiness.js` obaloval `adminGenerateRotationMonthDraft` kvůli monthKey hotfixu, ale wrapper předával jen první dva argumenty. Třetí `generationOptions` se tedy v reálném browser runtime zahodil.
- Wrapper nyní předává i třetí argument beze změny. Díky tomu se v Neplánované změně skutečně aktivují `scopedDateLabels` a `allowScopedRuleErrors`, které už byly implementované v 1.7.119–1.7.120.
- Přidán regresní gate přes celý řetězec: oba unplanned vstupy posílají scoped options → legacy wrapper je musí přeposlat → generátor je musí použít pro lokální režim bez měsíčních repair/balance přesunů.
- Žádná změna databáze ani serverového CAS/idempotentního RPC; TEST Supabase zůstává beze změny.

## RaK 1.7.120 (development)

- Oprava fyzického iPhone testu Neplánované změny pro **26. 9. R / Blažek / Odešel na kalírnu** a stejnou cestu pro jednodenní absenci.
- Scoped přepočet už po sestavení dne nespouští měsíční balance/repair průchody, které mohly nedostupného pracovníka vrátit do vybraného dne.
- Pro jednoho nedostupného z 10 lidí se vybraný den musí uzavřít jako **5 TO + 4 MO**; na MO jsou při čtyřech lidech **3 soustruhy + 1 fréza**. Nedostupný pracovník nesmí zůstat v žádném stroji.
- Finální fail-closed kontrola Neplánované změny blokuje jen nově vzniklé chyby, které se dotýkají vybraného dne/rozsahu. Historická nebo návazná chyba jiného dne (např. 30. 9.) sama o sobě změnu 26. 9. nezablokuje.
- Izolace zůstává zachovaná: do výsledného měsíce se splice-nou pouze zvolené dny a serverový CAS/idempotentní allowlist se nemění. Žádná nová Supabase migrace.
- Pět schválených důvodů zůstává beze změny: **Dovolená, Náhradní volno, Paragraf, Lékař, Odešel na kalírnu**.

## RaK 1.7.119 (development)

- Neplánovaná změna zůstává přesně na pěti schválených důvodech: **Dovolená, Náhradní volno, Paragraf, Lékař, Odešel na kalírnu**.
- Přepočet nyní bezpečně toleruje chyby v mezivýsledku mimo zvolený den/rozsah. Do uloženého měsíce se stále splice-nou jen vybrané dny a finální kandidát se porovnává s původním měsícem; nová chyba nebo zásah jiného dne zůstává fail-closed.
- Validátor personální dostupnosti nyní počítá `kalirnaOut` stejně jako generátor. Starší Kalírna na jiném dni proto už nevytváří falešnou chybu „dostupný člověk není v rozpisu“.
- Vybraný den se dál generuje plným generátorem včetně vyvážení MO/TO a návazných pravidel; ostatní dny se do výsledku nepropíšou.
- iPhone popup Neplánované změny je kompaktnější, respektuje safe-area a scrolluje jen obsah. Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.118 (development)

- Opravené nedorozumění z 1.7.117: speciální personální větev pro **4 chybějící** je odstraněná z generátoru, opravné fáze, validace i regresních testů. Čtyři a více chybějících se tímto releasem nezavádějí jako podporovaný provozní scénář.
- Zachované pravidlo pro **3 chybějící**: 4 TO bez TPKW02 + 3 MO na MSKC03, MSKC04 a MFKF10; MSKC01 a MFKF06 zůstávají prázdné.
- Pravidla pro 0–2 chybějící zůstávají beze změny. Release nepřidává novou databázovou migraci ani nemění TEST/produkční Supabase schéma.
- Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.117 (development)

- Generátor personálního obsazení: zachované pravidlo pro 3 absence se rozšiřuje i na **4 absence**. Při 3 i 4 chybějících z deseti lidí zůstává **TPKW02 bez obsluhy**.
- Při 3 absencích zůstává stávající rozložení 4 TO + 3 MO: bez TPKW02, MSKC01 a MFKF06.
- Při 4 absencích je nově explicitně 4 TO + 2 MO: TO bez TPKW02; MO na MSKC03 a MFKF10. Generátor, opravná fáze i validační kontrola používají stejný práh.
- Pravidla pro 0–2 a 5+ absencí se tímto releasem nemění. Výběr pěti důvodů a Kalírna reflow z 1.7.115/1.7.116 zůstávají beze změny.
- Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.116 (development)

- Neplánovaná změna → `Odešel na kalírnu`: pracovník se dál ukládá jako skutečná `dayMods: kalirnaOut` výjimka a **nevzniká mu absence**, ale pro generátor je ve vybraném dni nedostupný stejně jako nepřítomný pracovník.
- Vybraný den se nově přepočítá stejným generátorem a stejnými personálními pravidly jako běžný rozpis. Pro 4 dostupné lidi na MO zůstává MFKF06 prázdná a rozložení je 3 soustruhy + 1 člověk na MFKF10; pro 3 dostupné lidi jsou 2 soustruhy + 1 MFKF10. Při nedostatku na TO se dál použije stávající kvalifikované doplnění z MO a vyvažování.
- Přepočet smí změnit pouze zvolený den nebo rozsah. Serverový TEST RPC kontroluje CAS/idempotenci, nedotčené ostatní dny a výjimky a odmítne uložení, pokud člověk označený jako Kalírna zůstane na některém stroji.
- Osobní Rotace/Dashboard zachovají pracovníka na Kalírně i po jeho odebrání ze strojních buněk; značka `→K` se po přeskupení nesmí přenést na náhradníka.
- Pevný výběr pěti důvodů z 1.7.115 se nemění. Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.115 (development)

- Neplánovaná změna: pole Důvod je nyní pevný výběr přesně pěti položek podle zadání vlastníka: `Dovolená`, `Náhradní volno`, `Paragraf`, `Lékař`, `Odešel na kalírnu`. Volné psaní a ostatní důvody byly odstraněny.
- První čtyři volby používají stávající bezpečný částečný generátor absence. `Odešel na kalírnu` se neukládá jako falešná absence: vytvoří skutečnou `dayMods` výjimku typu `kalirnaOut` na právě přiřazené buňce a nerozhází ostatní dny ani strojové obsazení.
- TEST Supabase migrace `20260926081926_rak_unplanned_reason_catalog_17115` přidává admin-only RPC v2 s CAS/idempotencí a odděleným allowlistem: absence jen D/NV/§/LEK, denní výjimka jen `kalirnaOut`. Anon nemá EXECUTE.
- Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.114 (development)

- Administrace → Rozpisy: po fyzickém iPhone retestu je svislé menu opravené ještě o úroveň níž. Při každém otevření se přímo inline s `!important` vynutí jednosloupcový grid na `.adminRotationQuickRemoveActions` a 100% šířka obou tlačítek.
- Tím se odstraní poslední možnost, aby staré `display:flex !important` v globálním stylesheetu znovu natlačilo `Neplánovaná dovolená` a `Odebrat` vedle sebe.
- Velký popup i serverová logika Neplánované změny zůstávají beze změny. Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.113 (development)

- Administrace → Rozpisy: akční nabídka po klepnutí na obsazené jméno je kořenově opravena proti starému `.adminRotationQuickRemove.isVisible{display:flex!important}`. Celý box se nyní při zobrazení vynutí jako jednosloupcový grid, takže `Neplánovaná dovolená` a `Odebrat` jsou skutečně pod sebou a přes celou šířku.
- Oprava zůstává v deferred admin modulu; velký popup Neplánované změny ani serverová logika se nemění.
- Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.112 (development)

- Neplánovaná změna – mobilní UX: klepnutí na obsazené jméno v Rozpisech nejdřív otevře kompaktní akční nabídku se dvěma celými volbami `Neplánovaná dovolená` a `Odebrat`. Volba Neplánovaná dovolená následně otevře velkou vyskakovací stránku s formulářem.
- První tap na obsazené jméno je zachycen ještě před focus inputu, takže se na iPhonu nemá automaticky vytáhnout klávesnice a obě akce zůstanou celé viditelné. Popup využívá dostupnou výšku obrazovky, safe-area, vlastní hlavičku s ×, scrollovatelný obsah a spodní akční lištu. Obsluha i 1.7.112 popup CSS jsou pouze v deferred admin modulu; běžný startup/menu shell se tím nezvětšuje.
- Ruční editace zůstává dostupná explicitním tlačítkem `Ručně upravit`; teprve po něm se vrátí běžný focus/klávesnice.
- Serverový výpočet, CAS, idempotence, absence i rozsah změn z 1.7.111 se tímto releasem nemění.
- Produkční Vercel, `main` ani produkční Supabase se nemění.

## RaK 1.7.111 (development)

- WhatsApp report: automatický text je zkrácen na `RaK – Report směny diferenciály · <datum> · <Ranní/Noční/Ranní 8 h/Noční 8 h>`; nadbytečné slovo `směna` před názvem směny je pryč.
- Administrace → Rozpisy → Neplánovaná změna: kliknutí na obsazené jméno nabízí nový formulář s předvyplněným pracovníkem a dnem, editovatelným důvodem a rozsahem Od–Do. Generátor vytvoří celý výpočet pouze jako pracovní podklad, do výsledku ale splice-ne výhradně zvolené dny; explicitní izolace odmítne jakoukoli změnu jiného dne.
- Neplánovaná změna se ukládá jen online přes nový TEST RPC `rak_admin_apply_unplanned_absence_v1`: stávající admin auth, CAS revize, automatická záloha, serverová diff allowlist validace a 30denní idempotence podle operation UUID. Lokální queue/recovery cesta se nepoužívá. Živý rollback test TEST DB prokázal první zápis právě jednou, bezpečný identický retry a odmítnutí reuse stejného operation ID s jiným požadavkem.
- P2.4: runtime má pevně kategorizovanou diagnostiku zamítnutých operací bez raw message/payloadu/JWT. Uživatelsky spuštěný TEST Auth probe po kryptografickém ověření skutečného tokenu provede i záměrně neplatný rotation RPC s polem místo objektu; server ho odmítne před zápisem a klient ověří jen sanitizovanou kategorii `invalid-request`.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.110 (development)

- WhatsApp report: předvyplněná zpráva už nepoužívá interní kódy směny `R / N / R8 / N8`, ale čitelné české názvy `Ranní / Noční / Ranní 8 h / Noční 8 h`.
- Datum, živý runtime synchronizovaný od 1.7.109 i PNG sdílení zůstávají beze změny.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.109 (development)

- Report směny → WhatsApp: opravena skutečná živá cesta. Aplikace načítá `rak-shift-report-share.js`; jeho vložený PNG helper byl starší než samostatný `rak-shift-report-image.js`, takže i po 1.7.108 WhatsApp dostával statické `RaK – Report směny diferenciály`. Live runtime nyní používá kontext `RaK – Report směny diferenciály · <datum> · směna <R/N/R8/N8>` jako `title` i `text` spolu s PNG.
- Kořenová oprava build pipeline: `tools/shift-report-image-170.mjs` při každém canonical buildu vložený helper v živém runtime synchronizuje; už nepřeskakuje aktualizaci jen proto, že marker existuje. Smoke test kontroluje pomocný i skutečně načítaný runtime.
- Report směny na mobilu: `Datum směny` a `Směna` používají stejnou druhou grid řádku o výšce 48 px; select má explicitní 48px výšku, nulový margin a border-box, aby byly oba ovládací prvky srovnané.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.108 (development)

- Report směny → WhatsApp PNG: kontext `RaK – Report směny diferenciály · <datum> · směna <R/N/R8/N8>` se nově posílá nejen jako Web Share `title`, ale i jako `text` společně s PNG. WhatsApp tak může použít tento text přímo jako popisek odesílaného obrázku.
- Datum i směna se dál čtou z právě zvoleného formuláře v okamžiku sdílení; regresní gate 1.7.108 vyžaduje `text: caption` i soubor v jednom share payloadu.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.107 (development)

- Administrace → Kalendáře: tlačítko `×` pro odebrání kalendáře je centrované v celé 54px dotykové ploše; rozložení `×` + `Přidat kalendář` zůstává vedle sebe.
- Report směny: sdílení PNG přes WhatsApp/Web Share používá titul `RaK – Report směny diferenciály · <datum> · směna <R/N/R8/N8>`; datum i směna se čtou z právě zvoleného formuláře v okamžiku sdílení.
- Regresní gate 1.7.107 hlídá obě změny a zachování jednotné release identity. Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.106 (development)

- `RAK_HANDOFF.md` je nyní jediný živý třináctibodový plán. Historické `RAK_PLAN_13.md` bylo po migraci všech kontrol odstraněno; owner complete backup nově zahrnuje přímo handoff.
- Runtime zůstává funkčně stejný jako 1.7.105, ale release ověřuje odstranění paralelního plánu, jeho absenci v aktivních kontrolách a zachování backup manifestu.

## RaK 1.7.105 (development)

- Browserový runtime instaluje před běžnými moduly jedinou diagnostickou bránu, která do konzole propouští jen pevnou kategorii a agregovaná metadata. Syrové chyby, texty, payloady a celé auditní reporty se do konzole nepředávají.
- Nezachycené chyby a odmítnuté Promise používají stejnou agregovanou bránu a potlačují výchozí výpis potenciálně citlivého textu prohlížečem.
- Regresní canary v Node i skutečném Chromium vkládá fiktivní token, JWT, OS-like číslo, jméno a obsah rozpisu a fail-closed vyžaduje, aby se žádná hodnota neobjevila v logovacím výstupu.
- Sanitizátor nemění payload úplné owner zálohy ani uživatelem vědomě odesílaný bug report/screenshot; jeho působnost končí u diagnostických výstupů.
- Immutable performance baseline zůstává 1.7.69 a budget baseline 1.7.104; aktuální pětikolová parita se měří proti 1.7.105 bez rozšíření tolerancí.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.104 (development)

- Fyzický iPhone retest 1.7.103 potvrdil picker Rozpisů, širší OS sloupec, landscape pouze se správným login rakem a úplnou zálohu, která už nabídla skutečné stažení 23,3 MB. +/− v kalkulačce Brusů je také potvrzené.
- V Nastavení korekcí fyzický retest odhalil, že znaménka byla vykreslená jen u části polí. Frézky nyní mají stejné +/− u hodnot před korekcí, obou změn ve stroji i obou výsledků po korekci. Brusy mají +/− u všech C1/C2 L/P hodnot před, při i po korekci.
- Report směny už nespoléhá na viditelný rámeček nativního iOS `input type=date`. Pevný 124px vizuální obal vlastní celý rámeček a text data; průhledný nativní date input zůstává nad ním pouze jako plnohodnotná klikací vrstva pro iOS picker.
- Chromium regrese měří viditelný obal data a jeho pravý okraj, nikoli interní geometrii nativního date inputu.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.103 (development)

- Fyzický iPhone retest 1.7.102 potvrdil Vánoce a správného login raka, ale znovu odhalil čtyři reálné regrese: picker Rozpisů, +/− u Brusů, geometrii data Reportu a úplnou zálohu. 1.7.103 opravuje příčiny v posledních skutečně vykreslovaných vrstvách.
- Picker Rozpisů už není `position: fixed`; kotví se absolutně v souřadnicích dokumentu a VisualViewport používá jen pro viditelné hranice. Tím se při iOS klávesnici/scrollu nemíchají dvě souřadnicové soustavy.
- Pracovníci zachovávají dvojnásobný sloupec jména a sloupec OS čísla je proti 1.7.102 o 50 % širší (36 → 54 px).
- Finální Brusy v157/v158 dostávají 48px +/− přímo do skutečného kalkulátoru a do fáze „Provedené korekce“ v Nastavení korekcí; už je nepřepíše následná vrstva bez znamének.
- Landscape instalované PWA zobrazuje bez textu pouze stejného login raka přes celý viewport.
- Report směny staví kompaktní 124px datum a oddělenou směnu už v základním DOM/CSS, takže není závislý na pozdějším polish skriptu.
- Release pipeline kopíruje celý kanonický `.rak-dist` do Vercel Build Output. Před aliasem i po něm povinně stahuje skutečný `rak-complete-backup-source.zip`, vyžaduje velikost nad 100 kB a validní ZIP; 145bajtový placeholder už nemůže projít zeleným releasem.
- Produkční Vercel, `main` ani produkční Supabase se tímto development releasem nemění.

## RaK 1.7.102 (development)

- P2.3 rozšiřuje serverový compare-and-swap z hlavního `rotation_state` také na `machine_settings` a měsíční `rotation_months/rotation_entries`.
- Admin načtení používá atomické v3 RPC, které vrátí data spolu s revizí. Uložení musí poslat přesně tuto revizi; server revizní řádek zamkne, porovná a stale zařízení odmítne SQLSTATE `40001` bez přepsání novějších dat.
- Neověřená revize se odmítne už v klientovi před síťovým zápisem. Po konfliktu RaK zobrazí, že data změnilo jiné zařízení a vyžádá nové online načtení.
- Revizní registr `rak_write_revisions` je RLS-uzamčený bez přímého SELECT/INSERT pro anon/auth. Přístup je pouze přes admin RPC chráněná stávající ověřenou admin session.
- Rollout je dvoufázový: staging drží kompatibilitu starého v2 klienta, ale každý jeho zápis zvýší stejnou revizi. Po zeleném 1.7.102 preview se na TEST aplikuje cutover, který staré v2 mutation RPC ponechá pouze jako fail-closed upgrade-required endpoint.
- Reálný TEST rollback důkaz ověřil stale konflikt pro měsíční rozpis i nastavení strojů. Produkce ani produkční Supabase se nemění.

## RaK 1.7.101 (development)

- P2.3 dostává bezpečné řešení jediné konkrétní konfliktní položky z lokální fronty bez plošného mazání dat.
- RaK umí najít zadržené konflikty podle typu `rozpis`, `stroj` a `ostatní`. Neznámé/ostatní typy se automaticky odstranit nesmějí.
- Před odstraněním podporovaného konfliktu musí proběhnout read-only kontrola serveru a soukromý export přesných původních bajtů vybrané položky. Export ani kontrola nic nezapisují na server.
- Odstranění používá raw splice původního JSON pole, takže ostatní položky fronty zůstávají bajtově nedotčené. Změněná fronta se po zápisu znovu načte a ověří.
- Potvrzovací text explicitně říká, že online rozpis/nastavení se nepřepíše a že ostatní fronta zůstane zachovaná.
- Produkce ani Supabase se nemění.

## RaK 1.7.100 (development)

- Fyzický iPhone retest 1.7.99 odhalil sedm konkrétních regresí. 1.7.100 je opravuje jako jeden přejímkový balík bez změny produkce.
- Nabídka volných lidí v Administraci → Rozpisy se po otevření drží u skutečně klepnutého pole a přepočítává polohu při scrollu, resize i změnách iOS visual viewportu/klávesnice.
- V Pracovnících je sloupec jména u účtů mimo rozpis dvojnásobný (63 → 126 px).
- Brusy mají explicitně viditelné 48px +/− ovládání u levého/pravého FHB i u admin korekce; markup a logika už existovaly, chyběla Brusy-specific CSS geometrie.
- Vánoční odpočet ignoruje staré uložené skloňování a pro vánoční cíl vždy píše přesně „do Vánoc“.
- Landscape blokace PWA používá stejné tři PNG pózy raka jako aktuální přihlašovací obrazovka, místo staršího samostatného SVG maskota.
- Report směny má kompaktnější datum (na iPhonu 124–126 px) a explicitní pravý okraj rámečku.
- Úplná záloha už na iPhonu znovu neparsuje zdrojový Git ZIP přes JSZip. Build ho dál předem ověřuje proti Git inventory a CRC, klient kontroluje ZIP signaturu/konec a vloží přesné bajty jako `repository/source-exact.zip` do výsledné zálohy.
- Textové i screenshotové hlášení chyby z 1.7.99 zůstává beze změny; fyzický test obou variant prošel.
- Produkce ani produkční Supabase se nemění.

## RaK 1.7.99 (development)

- „Pošli mi chybu“ umí volitelně připojit jeden screenshot. JPG/PNG/WebP se na zařízení načte, zmenší na max. 1400 px, znovu překóduje do JPEG bez původních metadat a po kompresi musí mít nejvýše 650 kB.
- Screenshot se nikdy neukládá do lokální fronty ani do běžného exportu reportů. Při offline režimu se report se screenshotem zastaví s vysvětlením; po odebrání obrázku funguje textový offline report stejně jako dřív.
- TEST Supabase ukládá obrázek odděleně v RLS-uzamčené tabulce bez přímých práv anon/auth. Veřejné v3 RPC dovoluje jen omezený insert, admin screenshot načítá pouze přes zvláštní RPC chráněné `rak_require_admin(false)`.
- Server znovu kontroluje MIME, magic bytes, rozměry a limit 750 kB. Smazání reportu zároveň maže jeho přílohu. Žádný veřejný/private Storage bucket nevzniká; staré v2 report RPC zůstává rollbackem.
- Negativní TEST důkazy ověřují zákaz anonymního čtení, nepovolený typ, nadlimitní payload a nulovou perzistenci při odmítnutí. Produkce ani produkční Supabase se nemění.

## RaK 1.7.98 (development)

- Úplná záloha RaK už nestaví všechny veřejné tabulky v jednom monolitickém SQL JSONu. TEST Supabase dostává owner-only manifest RPC a owner-only tabulkové RPC; staré `rak_owner_complete_backup_v1` zůstává nedotčené jako rollback.
- Klient načte manifest, veřejné tabulky stáhne po částech s maximálně dvěma souběžnými DB requesty a lokálně složí stejný výsledný `rak-complete-backup-v1` snapshot. ZIP, validátor i restore postup tak zůstávají kompatibilní.
- Diagnostika prokázala příčinu timeoutu: samotné tři největší tabulky se serializují za méně než 0,6 s, ale opakované `jsonb || jsonb_build_object(...)` spojení čtyř velkých bloků trvá přibližně 12,8 s. Oprava tedy neprodlužuje timeout, ale odstraňuje kvadratické kopírování.
- Nový VM regresní test ověřuje složení v1 snapshotu, zákaz automatického fallbacku na pomalé v1 RPC a fail-closed odmítnutí `rak_admin_secrets`.
- Produkce ani produkční Supabase se nemění.

## RaK 1.7.97 (development)

- Korekce Brusů nově používají stejné tlačítko +/− jako ostatní korekční kalkulačky: u obou naměřených FHB hodnot i u korekce v administraci. Stejný vzor +/− dostaly také korekce Frézek v administraci.
- „O aplikaci“ je kratší: odstraněna obecná věta „RaK spojuje…“ a historie řady 1.7 je zhuštěná do čtyř stručných bodů.
- Vánoční odpočet používá přirozené „do Vánoc“ místo „k Vánocům“.
- Landscape blokace instalované PWA používá stejný animovaný RaK krab jako login; při omezení pohybu se animace vypnou.
- Report směny má oddělené datum a výběr směny bez překrývání pravého okraje. Nový reálný Chromium test na mobilní šířce hlídá geometrii i minimální dotykový cíl +/−.
- Supabase ani produkce se nemění.

## RaK 1.7.96 (development)

- Třetí TEST balík podle 13bodového plánu: Rozpisy/absence + Pracovníci/Správci + sjednocení provozní administrace.
- Rozpisy: odstraněna viditelná nápověda o trojkliku a karta „Místní neuložené návrhy rozpisů“; samotné místní návrhy/fronta ani bezpečné recovery/cleanup funkce se nemažou.
- Přehled měsíce zůstává otevřený a používá kratší hlavičky `TNK`, `W01`, `W02` pouze pro zobrazení; uložené klíče strojů se nemění.
- Prázdná buňka rozpisu používá vlastní picker ukotvený k buňce a nabízí jen lidi, kteří nejsou ve stejném dni už v rozpisu ani v absenci. Obsazená buňka dál nabízí stabilní Odebrat a nově se umí přesunout nad pole, když dole není místo.
- Absence: prázdné datum nabízí přednostně dny s chybějícím člověkem bez už zadané absence; jméno nabízí chybějící lidi pro vybraný den. Ruční editace zůstává a povinná validace před uložením dál blokuje konflikt „absence + současně v rozpisu“.
- Pracovníci: odstraněn blok „Stav pracovníků“, sloupce jméno/přihlašovací číslo jsou užší. Účty mimo rozpis zobrazují existující řádky + přesně jeden prázdný a po jeho vyplnění vznikne další jediný prázdný.
- Správci používají stejný princip existující + jeden prázdný řádek. Nastavení strojů, Kantýna/Jídelna, Pravidla generátoru a Správci dostaly jednotnou mobilní hierarchii akcí.
- Spodní read-only adresář účtů je výrazně kompaktnější.
- Odstraněna stará poznámka/přepínač „Pondělí – Brusy: spálení“ po ověření, že měla jen jediného aktivního čtenáře. „První ranní – Roznýtování laborka“ zůstává.
- Supabase schéma ani produkce se nemění.

## RaK 1.7.95 (development)

- Kalendář se vrací ke skutečnému Google Calendar iframe stejně jako v produkčním `main`, místo vlastní nativní napodobeniny. Díky tomu má přesně Google vzhled i jeho detail události.
- Iframe se skládá dynamicky podle směny A/B/C/D přihlášeného účtu. Pokud má směna více veřejných Google kalendářů, RaK je spojí do jednoho měsíčního pohledu přes více `src`.
- Jednou vytvořený iframe se při zavření modalu nezahazuje; při dalším otevření se znovu použije. Navíc se po navázání dlaždice kalendáře na pozadí přednačte, takže otevření má být stejně rychlé nebo rychlejší než v `main`.
- Veřejný ICS endpoint a nativní parser zůstávají v repozitáři jako technická záloha/rollback, ale nejsou hlavním UI. Supabase ani produkce se nemění.

## RaK 1.7.94 (development)

- Mobilní měsíční kalendář už nevykresluje vždy pevných 42 dní. Použije 5 týdnů, když se měsíc do pěti řádků vejde, a 6 týdnů jen tehdy, když jsou skutečně potřeba; říjen 2026 tak nemá zbytečný poslední řádek.
- Kalendářová tlačítka jsou izolovaná od globálního RaK glass stylu: denní buňky jsou skutečně bílé bez šedého gradientu, čísla dnů jsou tmavá a dnešek zůstává modře zvýrazněný.
- Mobilní čitelnost byla zvětšena: čísla dnů, názvy dnů a text směn mají větší písmo; původní 7px text událostí je odstraněný.
- Popup detail a intervaly `od–do` z 1.7.93/1.7.92 zůstávají beze změny. Supabase ani produkce se nemění.

## RaK 1.7.93 (development)

- Nativní směnový kalendář má nově světlý vzhled inspirovaný přehledností původního Google kalendáře, ale stále používá bezpečný RaK public-ICS renderer bez Google iframe, cookies nebo přihlášení.
- Měsíční mřížka zůstává stručná. Klepnutí na datum se směnou otevře světlé vyskakovací okno s datem, názvem směny a celým intervalem `od–do`; volitelné místo a popis se zobrazí až v detailu.
- Popup lze zavřít křížkem nebo klepnutím mimo kartu. Přechod na jiný měsíc, tlačítko Dnes nebo změna kalendáře detail bezpečně zavře; prázdný den žádný prázdný popup neudržuje.
- Supabase ani produkce se nemění.

## RaK 1.7.92 (development)

- Denní přehled po kliknutí na datum v nativním kalendáři nově zobrazuje celý časový interval události, např. `06:00–18:00`, `18:00–06:00` nebo `22:00–06:00`, místo samotného začátku.
- Měsíční mřížka zůstává stručná a dál ukazuje pouze začátek + název směny.
- Celodenní události se dál zobrazují jako `celý den`; změna nezasahuje do Supabase ani produkce.

## RaK 1.7.91 (development)

- Ve veřejném směnovém kalendáři může Google při omezeném sdílení skrýt název události jako `Busy`; RaK u takové položky nově odvodí české označení ze začátku směny: 06:00 → `Ranní`, 18:00 nebo 22:00 → `Noční`.
- Vlastní názvy z ICS se nepřepisují. Směna D si proto dál zachová názvy jako `Ranní 12h`, `Noční 12h` nebo `Ranní 8h`.
- Změna je pouze v nativním kalendáři a release metadatech; Supabase ani produkce se nemění.

## RaK 1.7.90 (development)

- Dashboard kalendář už nepoužívá vložený Google Calendar iframe, který iOS/PWA blokoval kvůli third-party cookies. Veřejný Google Calendar ICS se načítá přes úzký RaK endpoint a vykresluje přímo v aplikaci.
- Nový endpoint přijímá pouze ID Google kalendáře a sám sestaví cestu `calendar.google.com/.../public/basic.ics`; nepřijímá libovolnou URL, soukromé private ICS nepodporuje a omezuje velikost odpovědi.
- Nativní kalendář má měsíční mřížku, předchozí/další měsíc, návrat na dnešek, výběr dne a denní seznam událostí. Parser podporuje běžné RRULE opakování, EXDATE a RECURRENCE-ID výjimky.
- A/B/C/D mapování účtu z 1.7.89 zůstává zachované; řešení nevyžaduje novou Supabase migraci ani mazání lokálních dat.
- Verze aplikace, technická verze, modulová cache a package verze jsou sjednocené na 1.7.90; SW cache je v1.7.90.

## RaK 1.7.89 (development)

- Opraveno mapování kalendáře podle účtu: běžný klient už nemusí číst soukromý seznam pracovníků; verzovaný login RPC vrací pouze směnu právě nalezeného účtu a profil ji ukládá i pro další/offline start.
- Starý lokální profil bez směny se po prvním online startu bezpečně doplní, takže není nutné ručně mazat data aplikace.
- Kalendářový modal používá celý dostupný prostor: obsah je skutečný flex sloupec a Google iframe vyplní zbývající výšku místo malého výchozího proužku.
- Zavírací × v kalendáři je centrované přes flex layout a mobilní modal má menší okraje.
- Verze aplikace, technická verze, modulová cache a package verze jsou sjednocené na 1.7.89; SW cache je v1.7.89.

## RaK 1.7.88 (development)

- Opraven administrátorský guard stránky Kalendáře: režim `calendars` je nově explicitně povolen, takže Přidat, Odebrat, Načíst i Uložit už nevrací uživatele do hlavního menu Více.
- Editor směnových kalendářů má kompaktnější mobilní rozložení: × a + Přidat kalendář jsou vedle sebe; mezi směnami je větší rozestup.
- Přidání nového kalendáře vloží nový řádek hned pod aktuální; odebrání posledního řádku jej jen vyčistí, takže tlačítko Přidat zůstane vždy dostupné.
- Verze aplikace, technická verze, modulová cache a package verze jsou sjednocené na 1.7.88; SW cache je v1.7.88.

## RaK 1.7.87 (development)

- Kalendáře směn nově přijímají i veřejné Google Calendar ICS odkazy ve tvaru `.../public/basic.ics`.
- Veřejný ICS se před uložením automaticky převede na standardní Google Calendar embed URL, takže Dashboard používá stejný zobrazovací mechanismus jako dosud.
- Soukromé `private-.../basic.ics` odkazy zůstávají blokované, protože obsahují neveřejný přístupový token.
- Verze aplikace, technická verze, modulová cache a package verze jsou sjednocené na 1.7.87; SW cache je v1.7.87.

## RaK 1.7.86 (development)

- Administrace → Informace pro zaměstnance má novou samostatnou sekci Kalendáře; obecné Odkazy už kalendář nenastavují.
- Každé směně A/B/C/D lze přiřadit jeden nebo více Google kalendářů. Dashboard používá výhradně kalendáře směny přihlášeného účtu; více kalendářů nabídne jako přepínatelný výběr.
- Pracovníci v Rozpisu používají směnu D, účty mimo Rozpis používají explicitní směnu A/B/C/D z Administrace → Pracovníci. Stávající kalendář se do prvního uložení zachová jako fallback směny D.
- Kalendářová konfigurace přijímá jen HTTPS Google Calendar embed URL s parametrem src; soukromé ICS odkazy s privátním tokenem se neukládají.
- Upozornění v kalendáři se přesunulo z Nastavení strojů do nové sekce Kalendáře.
- Verze aplikace, technická verze, modulová cache a package verze jsou sjednocené na 1.7.86; SW cache je v1.7.86.

## RaK 1.7.85 (development)

- Všechna aktuální čísla verze jsou sjednocená na 1.7.85: viditelná verze, technická verze, module cache i package verze; SW cache je v1.7.85.
- Oprava doručování PWA aktualizace na iOS: každá verze nově mění přímo zdroj service workeru a jeho vlastní release marker.
- Service worker importuje release metadata přes verzovanou URL a registrace používá updateViaCache: none, takže kontrola aktualizace nemá použít starou HTTP cache.
- Zachovává local-first start, oddělení účtů a account-scoped CAS synchronizaci vzhledu z 1.7.84.

## RaK 1.7.84 (development)

- Start na dříve použitém zařízení obnovuje ověřený lokální rozpis před spuštěním Supabase synchronizace, takže Dashboard může zobrazit dnešní nebo další směnu bez čekání na síť.
- Diagnostika nově měří první použitelný render Dashboardu s dostupným rozpisem.
- Přepnutí účtu před aplikací nového profilu odstraní aktivní identitu předchozího účtu; per-account cache vzhledu zůstává oddělená.
- Synchronizace vzhledu už nepoužívá zrušené herní statistiky. Nové úložiště používá revize a compare-and-swap, je oddělené podle účtu a při konfliktu neblokuje globální synchronizaci.
- Přesun účtu mezi směnami/rozpisem zůstává pouze provozním nastavením a nemění jeho autentizační ani owner/admin identitu.

## RaK 1.7.83 (development)

- Stránka O aplikaci nově stručně vysvětluje, k čemu RaK slouží.
- Přehled verze 1.7 doplňuje doložené změny zabezpečení, offline Rotace, reportů a bezpečného ZIP exportu.
- Otevřené konfliktní scénáře synchronizace nejsou vydávány za dokončené.
- Viditelná verze je 1.7.83; technická verze zůstává 1.7.0.

## RaK 1.7.78 (development)

- ZIP export aplikace se při nedostupném čistém `index.html` bezpečně zastaví a nevytvoří archiv z právě zobrazené stránky.
- Export už nikdy nekopíruje živý DOM, takže do zdrojového ZIPu nemůže omylem převzít otevřený administrátorský nebo osobní obsah.
- CI negativně ověřuje, že při chybě nevznikne ZIP ani stažení, a živá TEST HTTP kontrola rekurzivně odmítá osobní pole ve veřejných nastaveních.
- Viditelná verze je 1.7.78; technická verze zůstává 1.7.0.

## RaK 1.7.75 (development)

- PNG report skládá MO a TO do dvou sousedních sloupců, pokud se všechny jejich popisky vejdou bez zalomení.
- Stejné adaptivní rozložení používají TBKR01 a TBKR07; delší obsah se bezpečně vykreslí pod sebou přes celou šířku.
- Oba způsoby uložení a sdílení PNG používají totožný plán rozložení a stejně vysoké karty v každé dvojici.
- Textový náhled a kopírovaný report zůstávají beze změny. Technická verze zůstává 1.7.0.

## RaK 1.7.74 (development)

- Service worker při nedostatku místa na iOS ponechá povinné soubory v bezpečné prewarm cache a nikdy ji nesmaže, dokud z ní mohou být obslouženy offline požadavky.
- Dashboardové a navigační ikony jsou součástí povinné offline sady; instalace nové verze bez nich se neaktivuje.
- Online aplikace umí opravit chybějící offline soubory přes skutečně obsloužený REPAIR_PRECACHE protokol a hlásí ověřený počet chybějících položek.
- Mobilní Chromium regrese kontroluje po úplném offline restartu Rotaci, synchronizační runtime i načtení všech ikon.
- Technická verze zůstává 1.7.0.

## RaK 1.7.73 (development)

- Online synchronizace ukládá rozpis do jediné autoritativní offline kopie a při upgradu bezpečně převede novější starý snapshot; tím odstraňuje rozdílný květnový obsah po restartu i riziko dvojitého zaplnění úložiště na iOS.
- Service worker aktivuje novou verzi jen tehdy, když skutečně stáhl všechny soubory nutné pro offline spuštění Rotace a synchronizace.
- Starý automatický local-seed konflikt se po připojení znovu ověří pouze čtením a odstraní, pokud online rozpis existuje; skutečné administrátorské změny zůstávají chráněné.
- Regrese simuluje rozdílnou starou a novou cache při limitu úložiště, již konfliktní automatickou úlohu a úplný offline restart v mobilním Chromium.
- Technická verze zůstává 1.7.0.

## RaK 1.7.72 (development)

- Report směny sjednocuje MO, TO i brusy do pořadí „počet kusů + index“ bez opakovaného „ks“ na výrobních řádcích.
- Souhrn více výrobních řádků je vždy pouze „Celkově X ks“; neopakuje rozpis indexů, který je už vidět nad ním.
- Náhled, kopírovaný text i oba PNG generátory používají stejnou logiku a CI je ověřuje na hodnotách z uživatelského reportu.
- Technická verze zůstává 1.7.0.

## RaK 1.7.71 (development)

- Offline Rotace: service worker předem ukládá všech pět modulů Rotace i oba synchronizační moduly, takže čistý restart bez sítě otevře uložený rozpis místo pouhého obalu aplikace.
- Synchronizace: stejné místní a online nastavení vzhledu se porovnává podle hodnot, ne jen podle času; shodná položka se bezpečně potvrdí bez falešného konfliktu.
- Offline start už při automatickém doplnění profilu nevytváří vzdálený zápis. Po návratu online se nejprve načte serverová hodnota.
- Historická automatická úloha `rotation_state` se zdrojem `local-seed` se odstraní pouze tehdy, když server potvrdí existující hlavní rozpis; skutečné administrátorské změny zůstávají zadržené k ruční kontrole.
- CI nově testuje skutečný Chromium restart s uloženou Rotací, načtení odložených modulů výhradně z cache a návrat online bez nového konfliktu. Technická verze zůstává `1.7.0`.

## RaK 1.5

- Hotfix `1.5.1`: první pozdrav použije jméno okamžitě z lokálně uloženého profilu; sjednocené čtení profilu odstranilo závod mezi startem dashboardu a obnovením přihlášení.
- PWA cache a loader modulů zvýšeny na `v1.5.1` / `1.5.1`, aby se oprava spolehlivě načetla i v nainstalované aplikaci.
- Přihlášení a profily: trvalé přihlášení osobním číslem, bezpečnější role správců, účty i mimo pracovní rotace a vzhled uložený zvlášť ke každému účtu.
- Rotace a rozpisy: rychlé zobrazení posledních uložených dat, synchronizace na pozadí, úkoly podle stroje a přísnější kontrola generátoru včetně návaznosti mezi měsíci.
- Reporty a provoz: dokončený report směny, nový report dovolených z Google kalendáře, sdílení přes kopírování/systém/WhatsApp a nastavení korekcí FHB.
- Mobilní aplikace: nové výrazné vzhledy s výchozím Nočním laserem, osobní přehled směny, nové logo a animované přihlášení, lepší rozložení a ručně zapínaný Láďův režim.
- Release metadata sjednocena na `RaK 1.5`, technicka verze `1.5.1`, cache `v1.5.1`; loader modulu ma cache znacku `1.5.1`.

## RaK 1.2 (1.338)

- Administrace: opravené ukládání nastavení po bezpečnostní migraci, přidána změna hesla hlavního admina a mazání online záloh nastavení.
- Rozpisy: před prvním chráněným zápisem se načte aktuální revize, takže lze uložit i rozpis 10/26; vzdálenost měsíce není omezená.
- Odkazy a O aplikaci: nastavení odkazu Kalendář je popsané přímo v administraci a poslední souhrn historie je zkrácený.
- Release metadata sjednocena na `RaK 1.2 (1.338)`, technicka verze `1.2.338`, cache `v1.2-1.338`; loader modulu ma cache znacku `1.2.338`.

## RaK 1.2 (1.337)

- Administrace: připravena bezpečná trvalá relace přes Supabase Auth, role hlavního a nižšího správce a vzdálené odhlášení zařízení.
- Rozpisy a nastavení: zápisy mají revize, automatickou zálohu a ochranu rozepsaných změn před přepsáním synchronizací.
- Bezpečnost: soukromý kalendář se přesouvá do serverového nastavení, hlášení a servisní data dostávají úzké RPC rozhraní a citlivé tabulky přestanou být veřejně zapisovatelné.
- Stabilita: service worker respektuje privátní odpovědi a parametry URL, Excel import má bezpečné limity a externí knihovny jsou připnuté s kontrolou integrity.
- Release metadata sjednocena na `RaK 1.2 (1.337)`, technicka verze `1.2.337`, cache `v1.2-1.337`; loader modulu ma cache znacku `1.2.337`.

## RaK 1.2 (1.336)

- Generátor / živý srpen 2026: pozdější přesuny mezi tvrdotou a měkotou už nemohou po prvním vyrovnání znovu rozhodit TNKS01/TPKW01; před závěrečnou validací proběhne ještě jedno dorovnání.
- Generátor / trojice: kontrola nad aktuálním online červencem a srpnovými absencemi potvrzuje `Střížek 5.8. TNKS01`, `Synek 6.8. TNKS01`, vynechaný krok 10.8. a nový blok `Třasák 11.8. TPKW01`.
- Průvodce / chyba: neúspěšné generování už v náhledu neukáže starý uložený měsíc jako nový návrh; zobrazí pouze chybovou zprávu.
- Release metadata sjednocena na `RaK 1.2 (1.336)`, technicka verze `1.2.336`, cache `v1.2-1.336`; loader modulu ma cache znacku `1.2.336`.

## RaK 1.2 (1.335)

- Generátor / editor: pracovní návrh je oddělený od synchronizovaného stavu aplikace, takže ho online načtení už nemůže nahradit starým uloženým měsícem.
- Generátor / otevření rozpisu: tlačítko `Otevřít rozpis` obnoví editor přímo z posledního výsledku generování; starý srpnový rozpis se ukáže až tehdy, když nový návrh skutečně neexistuje.
- Browser smoke nově simuluje ztrátu pomocného stavu mezi vygenerováním a otevřením editoru a hlídá obnovení správného návrhu.
- Release metadata sjednocena na `RaK 1.2 (1.335)`, technicka verze `1.2.335`, cache `v1.2-1.335`; loader modulu ma cache znacku `1.2.335`.

## RaK 1.2 (1.334)

- Generátor / editor: rozpisový editor nyní vždy upřednostní čekající vygenerovaný návrh před starou online verzí stejného měsíce.
- Generátor / synchronizace: návrh zůstane v editoru viditelný i po návratu jinou cestou nebo po mezilehlém načtení online dat; Supabase se pořád změní až po kliknutí na `Uložit rozpis`.
- Kontrola nad kompletními online daty potvrdila srpnový sled `Střížek 5.8. TNKS01`, `Synek 6.8. TNKS01`, přeskočený Třasák 10.8. a nový blok TPKW01 od 11.8.
- Release metadata sjednocena na `RaK 1.2 (1.334)`, technicka verze `1.2.334`, cache `v1.2-1.334`; loader modulu ma cache znacku `1.2.334`.

## RaK 1.2 (1.333)

- Aktualizace aplikace: JavaScript a CSS se na serveru znovu ověřují místo roční neměnné cache; `app.js` má navíc verzi přímo v URL, takže telefon po vydání nespustí starý generátor.
- Generátor / skutečná návaznost: regresní scénář kopíruje uložený konec července 2026 a hlídá, že srpnový blok trojice začne během Třasákovy dovolené a nečeká na jeho návrat.
- Generátor / TNKS01: Synek, Třasák a Střížek zůstávají vyřazení z obecného měsíčního dorovnání; jejich pořadí určuje pouze vlastní cyklus a dostupnost.
- Release metadata sjednocena na `RaK 1.2 (1.333)`, technicka verze `1.2.333`, cache `v1.2-1.333`; loader modulu ma cache znacku `1.2.333`.

## RaK 1.2 (1.332)

- Generátor / Dovolená v trojici: když rozdělaný blok nemůže dokončit chybějící Synek, Třasák nebo Střížek ani po prohození pořadí, jeho krok se bere jako neobsazený a následující pracovní den začne trojice další stroj.
- Generátor / Návaznost: přeskočený krok se nezapočítá jako odpracovaná tvrdota, ale uložené absence umožní stejné rozhodnutí správně dopočítat i při generování dalšího měsíce.
- Browser smoke: scénář Třasákovy dovolené 5., 6. a 10. srpna ověřuje přeskočení starého TPKW02 bloku a nový TNKS01 blok Střížek 6.8. → Synek 10.8. → Třasák 11.8.
- Release metadata sjednocena na `RaK 1.2 (1.332)`, technicka verze `1.2.332`, cache `v1.2-1.332`; loader modulu ma cache znacku `1.2.332`.

## RaK 1.2 (1.331)

- Generátor / Priorita trojice: Synek, Třasák a Střížek se na TNKS01, TPKW01 a TPKW02 přesouvají výhradně blokovým cyklem; měsíční dorovnání TNKS01, opravy prázdných míst ani další následné úpravy už nemohou vytvořit osamocené zařazení mimo blok.
- Generátor / Kontrola návaznosti: návrh se odmítne, pokud trojice přejde na další stroj dřív, než se na aktuálním vystřídají všichni tři, nebo pokud se někdo ve stejném bloku zopakuje.
- Generátor / Vyrovnání TNKS01: trojice má vlastní počítání a není součástí obecného měsíčního dorovnání nýtovačky; administrace tuto prioritu nově výslovně uvádí.
- Release metadata sjednocena na `RaK 1.2 (1.331)`, technicka verze `1.2.331`, cache `v1.2-1.331`; loader modulu ma cache znacku `1.2.331`.

## RaK 1.2 (1.330)

- Generátor / Trojice z měkoty: Synek, Třasák a Střížek mají na tvrdotě pevně povolené jen TNKS01, TPKW01 a TPKW02; TBKR07/TBKR01 už jim nevezme ani nouzové doplnění.
- Generátor / Doplnění děr: když po absencích zůstane prázdné tvrdotní místo a dostupný zbytek neumí daný tvrdotní stroj, generátor prohodí vhodného člověka z měkoty na tvrdotu a zbytek vrátí na jeho měkotní základ, např. Třasák na MSKC01.
- Generátor / Kontrola návrhu: dostupný člověk, který v daný den úplně vypadne z rozpisu, je nově chyba návrhu.
- Administrace / Export import: ZIP export cele aplikace presunuty z rozpisoveho Export/import do Kontrola a servis; Export/import zustava jen pro XLSX rozpisy.
- Generator / Trojice z mekoty: rozdelany blok z predchoziho mesice se bere v potaz; kdyz chybejici clovek z bloku porad neni dostupny ani po prohozeni poradi trojice, generator udela mezeru, aby se zbyli dva netocili porad dokola na Tvrdote.
- Generator / Trojice z mekoty: novy mesic drzi navazny stroj i rozdelany blok z predchozi historie; po dokonceni bloku dalsi smena pokracuje dalsim strojem.
- Generator / Trojice z mekoty: mezera po bloku se pouzije jen jako zarovnani konce mesice, aby se nerozjela neuplna trojice, ne jako automaticka pauza uprostred mesice kvuli prubeznym poctum.
- Browser smoke: pridana realna kontrola pregenerovani srpna 8/26, ktera hlida bloky Synek/Trasak/Strizek po trech lidech a zbytecne mezery mezi bloky.
- Generator / Pravidla generatoru: pri skladani dne se uz vyrazne penalizuje dalsi prirazeni na stejny typ mekoty, pokud by clovek od nastavene hranice zustal jen na frezkach nebo jen na soustruhach.
- Administrace / Zálohy nastavení: tabulka záloh rozšířena ještě o 5 % z 325 px na 341 px.
- Administrace / Zálohy rozpisů: tabulka záloh rozšířena o 15 % z 300 px na 345 px.
- Administrace / Zálohy rozpisů: efektivní sloupec `Akce` rozšířen z 18 % na 36 %, sloupec `Záloha` upraven na 64 %, aby se tlačítko obnovy nemačkalo do úzkého prostoru.
- Administrace / Zálohy nastavení: konkrétní šířka tabulky zvětšena o 25 % z 260 px na 325 px, takže oba sloupce dostaly víc místa bez změny jejich poměru.
- Generátor / Pravidla generátoru: přidaná hranice `mix od 3 směn`, aby člověk s více směnami na měkotě nezůstal jen na frézkách nebo jen na soustruhách, pokud existuje platný prohoz.
- Generátor po pozdějších opravách rozpisu spouští finální dorovnání poměru soustruhy/frézky ještě jednou.
- Generátor / Pravidla generátoru: vyrovnání `soustruhy / frézky` se nově dá počítat přes celou měkotu, takže neřeší jen lidi z tvrdoty; má zabránit stavům typu 9× soustruh a 0× frézka proti lidem opakovaně samotným na frézách.
- Administrace / Pravidla generátoru: přidané jemné nastavitelné volby pro režim `2 soustruhy + 1 fréza` (výchozí: Starý spíš mimo soustruhy) a pro vyrovnání samostatných frézek (výchozí: zapnuto, rozdíl max 1).
- Administrace / Pravidla generátoru: doplněné nastavitelné vyrovnání počtu směn na měkotě pro skupinu Blažek/Starý/Kříž/Pech.
- Administrace / Pravidla generátoru: doplněné nastavitelné vyrovnání soustruhy/frézky u lidí z tvrdoty, včetně povoleného maximálního rozdílu.
- Generátor při dorovnání soustruhy/frézky už nečeká jen na jiného člověka z tvrdoty přetíženého na soustruhu; člověka z tvrdoty přetíženého na frézách umí prohodit i s vhodným člověkem z měkoty, přednostně ve dnech se 3 obsazenými soustruhy.
- Generátor při 2 soustruzích + 1 fréze bere vypsaná jména jako měkkou preferenci mimo soustruhy, ne jako zákaz; když není lepší varianta, pořád může člověka použít.
- Release metadata sjednocena na `RaK 1.2 (1.330)`, technicka verze `1.2.330`, cache `v1.2-1.330`; loader modulu ma cache znacku `1.2.330`.

## RaK 1.2 (1.318)

- Rotace / Rozpisy / stáhnout obrázek: opravené šířky sloupců v bloku Absence, aby sloupec `Důvod` nezabral celou tabulku a jména absencí byla v obrázku čitelná.
- Release metadata sjednocena na `RaK 1.2 (1.318)`, technicka verze `1.2.318`, cache `v1.2-1.318`; loader modulu ma cache znacku `1.2.318`.

## RaK 1.2 (1.317)

- Administrace / Rozpisy: kopirovani dovolene pro WhatsApp pise duvod jako `(dovolená)` misto `(dovolené)`.
- Release metadata sjednocena na `RaK 1.2 (1.317)`, technicka verze `1.2.317`, cache `v1.2-1.317`; loader modulu ma cache znacku `1.2.317`.

## RaK 1.2 (1.316)

- Generator rozpisu po konecnem vyvazovani doplni prazdny stroj Tvrdoty dostupnym clovekem, pokud tim neporusi absence, znalost stroje ani navaznost TNKS01/TPKW01. Tim se opravuje pripad 8/26, kdy TBKR07 zustala 19.8. a 29.8. volna, i kdyz chybel jen omezeny pocet lidi a byl dostupny Novotny.
- Browser smoke pridal kontrolu pro 8/26 se dvema absencemi, aby TBKR07 pri stejne situaci uz nezustala prazdna.
- Release metadata sjednocena na `RaK 1.2 (1.316)`, technicka verze `1.2.316`, cache `v1.2-1.316`; loader modulu ma cache znacku `1.2.316`.

## RaK 1.2 (1.315)

- Administrace / Rozpisy: přidané tlačítko `Kopírovat dovolené`, které z aktuálního měsíce zkopíruje absence do schránky ve formátu pro WhatsApp, seskupené podle jmen a důvodů.
- Kopírovaný text bere i rozepsané, zatím neuložené změny v editoru rozpisu a sjednocuje jména bez diakritiky na oficiální podobu.
- Release metadata sjednocena na `RaK 1.2 (1.315)`, technicka verze `1.2.315`, cache `v1.2-1.315`; loader modulu ma cache znacku `1.2.315`.

## RaK 1.2 (1.314)

- Dashboard / Dovolená: po skončení aktuálního nastaveného období (např. CZD) se odpočet automaticky přepne na nejbližší další nastavenou událost, typicky Vánoce.
- Release metadata sjednocena na `RaK 1.2 (1.314)`, technicka verze `1.2.314`, cache `v1.2-1.314`; loader modulu ma cache znacku `1.2.314`.

## RaK 1.2 (1.313)

- Dashboard / Dovolená: odpočet `směn do CZD/dovolené` nově drží aktuálně probíhající směnu D započítanou až do jejího konce. Po startu noční v 18:00 tedy v 18:01 nespadne na `0 směn`, když je směna D ještě v práci.
- Release metadata sjednocena na `RaK 1.2 (1.313)`, technicka verze `1.2.313`, cache `v1.2-1.313`; loader modulu ma cache znacku `1.2.313`.

## RaK 1.2 (1.312)

- Administrace / Rozpisy / Generátor: v kroku Absence přibylo tlačítko `Načíst dovolené z kalendáře`, které z Google ICS doplní známé absence podle jména a kódu (`D`, `NV`, `L`, `N`, `§` atd.) a ignoruje běžné směnové události.
- Přidaný Vercel API endpoint `/api/rotation-absence-calendar`, aby se Google kalendář načítal přes stejnou doménu aplikace a nenarážel v prohlížeči na CORS.
- Import absencí z kalendáře zachová ručně rozepsané řádky, deduplikuje stejnou osobu se stejným důvodem a all-day události bere podle data směny, tedy noční z 17.7. patří k řádku začínajícímu 17.7.
- Release metadata sjednocena na `RaK 1.2 (1.312)`, technicka verze `1.2.312`, cache `v1.2-1.312`; loader modulu ma cache znacku `1.2.312`.

## RaK 1.2 (1.311)

- Generátor rozpisu: jména v rozpisu i absencích se při uložení kanonizují přes seznam pracovníků bez ohledu na diakritiku, takže `Strizek/Strižek` se uloží jako `Střížek` a `Kriz/Křiž` jako `Kříž`.
- Generátor rozpisu: dorovnání TNKS01/TPKW01 nově bere měsíční vyrovnání jako hlavní pravidlo pro všechny oprávněné pracovníky; roční statistika slouží až jako jemný tie-break, když je měsíc už přibližně srovnaný.
- Rozpisy: před uložením běží společná kontrola kritických pravidel (duplicita člověka v jednom dni, absence proti nasazení, oprávnění stroje a TNKS01/TPKW01 po sobě). Špatný rozpis se nemá uložit online potichu.
- Release metadata sjednocena na `RaK 1.2 (1.311)`, technicka verze `1.2.311`, cache `v1.2-1.311`; loader modulu ma cache znacku `1.2.311`.

## RaK 1.2 (1.310)

- O aplikaci: doplněn aktuální souhrn 1.297–1.310 o opravy ukládání Historie změn, automatických záloh rozpisů, výkonového režimu a dotažení admin tabulek.
- Administrace / Historie změn: prázdný stav už nevypadá jako chyba; vysvětluje, že starší záznamy před opravou ukládání nejde zpětně dopočítat a nové se začnou plnit až při dalším uložení dovolené, přesčasů nebo rozpisu.
- Zálohy rozpisů a Zálohy nastavení: sloupce Záloha/Akce mají kromě zúženého `colgroup` i konkrétní fixed layout pod danou admin obrazovkou a vlastní kompaktní buňky akcí, takže šířky konečně nepřebije obecný styl tabulek ani obsah tlačítek.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový text v O aplikaci i konkrétní tabulkové selektory záloh.
- Release metadata sjednocena na `RaK 1.2 (1.310)`, technicka verze `1.2.310`, cache `v1.2-1.310`; loader modulu ma cache znacku `1.2.310`.

## RaK 1.2 (1.309)

- Kompletní audit a otestování celé aplikace: syntaxe všech 62 JS souborů, oba spustitelné smoke testy, konzistence manifestů (loader v app.js vs. sw.js cache vs. index.html vs. export vs. disk), čistý start s prázdnou cache (59/59 modulů načteno za ~1,1 s, 0 chyb v konzoli, vestavěný self-test 0 selhání), průchod všemi stránkami (Rozpisy vč. osobního rozpisu a měsíců, všechny Kalkulačky vč. reálného výpočtu brusky, Hry vč. otevření a zavření hry, Nastavení/Kontakt/O aplikaci/Pošli mi chybu), modály Kalendář/Kantýna/Jídelna, vykreslení všech 25 administračních obrazovek bez chyby a kontrola odezvy hlavního vlákna (bez zaseknutí).
- Oprava: modul `admin-daymods.js` chyběl v kontrole `npm run check` (build ho nikdy nekontroloval) a spolu se `styles-daymods.css` chyběl i v exportním manifestu zdrojů – ZIP export aplikace byl neúplný. Obojí doplněno, manifesty jsou teď plně konzistentní.
- Release metadata sjednocena na `RaK 1.2 (1.309)`, technicka verze `1.2.309`, cache `v1.2-1.309`; loader modulu ma cache znacku `1.2.309`.

## RaK 1.2 (1.308)

- Láďův režim: velké odlehčení pro slabé telefony. (1) Překreslení Home se v refresh dávce spouští jen 1× + jedno pozdější potvrzení místo až 7 běhů; (2) startovací sekvence vynechává nadbytečné opakované plné refreshe (hlídač nevykreslené Home zůstává); (3) při online refreshi se stránky Rozpisy/Statistiky nepřestavují, když nejsou zobrazené – plně se vykreslí při otevření nebo při reálné změně dat; (4) herní realtime události (když si kdokoli jiný hraje hru) už nespouští refresh celé aplikace, pokud nejsou otevřené Hry, a ostatní realtime události se dávkují po 3,5 s (12 s na pozadí) místo 0,75 s. Vše ověřeno živě: Home po startu vykreslená, navigace Rozpisy↔Home funguje, měřeno 1 běh/dávka v Láďově režimu vs. 4+ v normálu.
- Oprava: diagnostický release kontrakt v export.js držel zastaralou cache verzi `v1.2-1.297` (drift od buildu 297) – srovnáno na aktuální verzi.
- Release metadata sjednocena na `RaK 1.2 (1.308)`, technicka verze `1.2.308`, cache `v1.2-1.308`; loader modulu ma cache znacku `1.2.308`.

## RaK 1.2 (1.307)

- Oprava: stejná "invalid category" chyba jako u Pracovníků z buildu 1.306 postihovala i Historii změn (`admin_change_log`) a automatické Zálohy rozpisů (`rotation_save_backup`) – obě kategorie chyběly v seznamu speciálních administrativních nastavení v supabase-bridge.js, takže se jejich ukládání vždy tiše nezdařilo (chyba se polykala v try/catch). Historie změn tak byla odjakživa prázdná a automatická záloha rozpisu se nikdy skutečně neuložila na produkci. Doplněno do seznamu, ověřeno end-to-end mockovaným uložením.
- Oprava: v Administraci → Nastavení strojů se po předchozí opravě (1.306) nově objevovaly falešné řádky "APP" / "Pracovníci" a "APP" / "Upozornění v kalendáři" mezi skutečnými frézkami – jde o vedlejší efekt maskování kategorie při ukládání (worker_roster_settings/calendar_notes_settings se posílají na server jako `frezka`). Filtr `adminMachineIsEditableMachineRow` v admin-rotation.js teď tyhle řádky správně vyřazuje ze seznamu strojů, stejně jako to už dělá pro ostatní administrativní nastavení.
- Další zúžení sloupců o 50 % (živě ověřeno bez oříznutí obsahu a tlačítek): Zálohy rozpisů Záloha/Akce (34→17px, 35→18px), Zálohy nastavení Záloha nastavení/Akce (21→11px, 17→9px).
- Release metadata sjednocena na `RaK 1.2 (1.307)`, technicka verze `1.2.307`, cache `v1.2-1.307`; loader modulu ma cache znacku `1.2.307`.

## RaK 1.2 (1.306)

- Oprava: ukládání Pracovníků (přihlašovací čísla, dovednosti strojů) v Administraci hlásilo "invalid category" a uložení selhalo. Kategorie `worker_roster_settings` (a `calendar_notes_settings` pro Upozornění v kalendáři) chyběla v seznamu speciálních administrativních nastavení v supabase-bridge.js, takže se před odesláním na server neskryla na povolenou hodnotu – server ji odmítal. Doplněno podle stejného vzoru jako u ostatních administrativních nastavení (výplata, kontakt, zálohy...), ověřeno end-to-end mockovaným uložením (kategorie se teď správně přepíše, reálná hodnota zůstává dohledatelná).
- Oprava: hlášení `gamesEnsureScoreResetV912 failed ReferenceError: TTT_HARD_WIN_KEY is not defined` v konzoli při každém načtení aplikace – jednorázová úklidová migrace v games-profile.js se odkazovala na konstanty definované až v games-gomoku.js, který se načítá později, takže migrace nikdy neproběhla celá. Nahrazeno přímými hodnotami klíčů, migrace teď proběhne a označí se jako hotová.
- Release metadata sjednocena na `RaK 1.2 (1.306)`, technicka verze `1.2.306`, cache `v1.2-1.306`; loader modulu ma cache znacku `1.2.306`.

## RaK 1.2 (1.305)

- Když admin v Pracovnících uloží nového pracovníka s přihlašovacím číslem, jeho herní profil (výchozí téma/pozadí) se rovnou vytvoří na Supabase – nemusí se nejdřív sám přihlásit a odehrát hru, aby se objevil online. Existující profily se nepřepisují (kontroluje se, jestli číslo už má záznam, než se něco pošle). Stav uložení ukáže počet nově vytvořených profilů.
- Release metadata sjednocena na `RaK 1.2 (1.305)`, technicka verze `1.2.305`, cache `v1.2-1.305`; loader modulu ma cache znacku `1.2.305`.

## RaK 1.2 (1.304)

- Oprava: přihlašovací chyba her/profilu se kvůli chybné znakové sadě zobrazovala jako "PĹ™ihlĂˇĹˇenĂ­ se nepovedlo" místo "Přihlášení se nepovedlo".
- Administrace → Pracovníci: místo prostého seznamu jmen je teď tabulka s přihlašovacím číslem (poslední 4 číslice os. č.) a zaškrtávacím seznamem strojů, které daný pracovník umí (MSK, MFK, TNK, TBK, TPKW01, TPKW02). Nový pracovník jde přidat i s číslem rovnou v jednom kroku.
- Přihlašovací číslo nastavené v Pracovnících teď funguje i pro přihlášení do her/profilu – nový pracovník, kterému admin číslo přidělí, se jím může rovnou přihlásit a uvidí své jméno (dřív hlásilo "Uživatel nenalezen", pokud číslo nikdo předtím nepoužil).
- Generátor rozpisu teď respektuje, které stroje pracovník umí – nabízí ho jen na zaškrtnuté skupiny strojů. Pracovník bez zaškrtnutého stroje zůstává bez omezení (zpětná kompatibilita se stávajícími rozpisy). Ověřeno end-to-end vygenerováním měsíce s omezenými dovednostmi, 0 porušení napříč 150 obsazenými buňkami.
- Release metadata sjednocena na `RaK 1.2 (1.304)`, technicka verze `1.2.304`, cache `v1.2-1.304`; loader modulu ma cache znacku `1.2.304`.

## RaK 1.2 (1.303)

- Upozornění v kalendáři (Pondělí spálení / Roznýtování): přesunuto z osobního Nastavení do Administrace → Nastavení strojů – teď je to globální přepínač uložený přes Supabase, platí pro všechny uživatele stejně, ne jen pro jedno zařízení.
- Dashboard: text "kdo chybí" ve vrchním panelu zvětšen o cca 30 % (živě ověřeno bez oříznutí i s delším seznamem jmen).
- Ověřeno: Historie změn v Administraci → Rozpisy se reálně zapisuje při uložení rozpisu a zobrazuje se správně (end-to-end test).
- Ověřeno: úprava Kontaktu aplikace a správa účtů dalších adminů je funkčně omezená jen na hlavního (owner) admina – nižší admin je zablokovaný i na úrovni funkce, ne jen v UI.
- Další zúžení sloupců (živě ověřeno bez oříznutí obsahu a bez překryvu): Zálohy rozpisů Záloha/Akce o dalších 50 % (67→34px, 70→35px), Výplata Měsíc/Datum o 25 % a Poznámka o 60 % (85→64px, 75→56px, 160→64px), Zálohy nastavení Záloha/Akce o 50 % (41→21px, 34→17px).
- Láďův režim (výkon pro slabší telefony): opravena skulinka ve specificitě CSS pravidla, kvůli které mohly vícetřídní selektory dál spouštět animace/přechody i při zapnutém Láďově/lightweight/reduceMotion režimu. Nové finální pravidlo garantovaně vypne `animation` i `transition` na všech prvcích bez ohledu na specificitu původního pravidla (živě ověřeno).
- Release metadata sjednocena na `RaK 1.2 (1.303)`, technicka verze `1.2.303`, cache `v1.2-1.303`; loader modulu ma cache znacku `1.2.303`.

## RaK 1.2 (1.302)

- Oprava: generátor rozpisu na nový měsíc hlásil "Návrh se nepodařilo vygenerovat: generatorRules is not defined" – funkce `adminRotationGeneratorCreateCounters` v admin-rotation.js používala `generatorRules.hardCycle`, aniž by si (na rozdíl od všech ostatních generátorových funkcí) proměnnou lokálně načetla. Doplněno, generátor teď reálně naplní rozpis (ověřeno end-to-end).
- Oprava: v sekci Pracovníci → Historie změn (a na obrazovce Pracovníci) tlačítko Zpět a další akce místo návratu na Administraci hodily uživatele do "Více" – seznam `appMenuAdminModeSet()` v app-menu.js chyběl o 'workers' a 'change-log', takže guard admin akcí je bral jako neplatné.
- Nové nastavení v Nastavení aplikace: "Upozornění v kalendáři" – jde vypnout zvlášť upozornění "Pondělí – Brusy: spálení" a "První ranní v měsíci – Roznýtování laborka", která se zobrazují v kalendáři na Home.
- Přehled připojení: profily/zařízení jsou teď sbalené podle měsíce poslední aktivity (nejnovější měsíc rozbalený), stejně jako už fungují Zálohy rozpisů.
- Zúžení sloupců podle živě ověřené bezpečné šířky (bez oříznutí obsahu, bez překryvu): Dovolená/odstávky Od/Do o 50 % (195→98px), Mimořádné volné dny Datum o 20 % (130→104px), Zálohy rozpisů Záloha o 70 % a Akce o 50 % (224→67px, 140→70px), Výplata Měsíc/Datum/Poznámka o 50 % (170→85px, 150→75px, 320→160px), Zálohy nastavení Akce o 70 % (112→34px).
- Release metadata sjednocena na `RaK 1.2 (1.302)`, technicka verze `1.2.302`, cache `v1.2-1.302`; loader modulu ma cache znacku `1.2.302`.

## RaK 1.2 (1.301)

- Theme / barvy aplikace a Pozadí: zredukováno na kurátorovanou pevnou sadu 6 témat (Zelená, Světlá, Modrá, Grafitová, Oranžová, Fialová) a 6 pozadí (Tmavé sklo, Škoda zelená, Modré sklo, Teplé sklo, Světlé, AMOLED mřížka) - odstraněny duplicitní a skoro identické varianty (mj. dřívější duplicitní id `storm-signal` ve dvou různých pozadích).
- Odstraněn celý systém odemykání vzhledu (rank/achievementy/počet her) i systém, který za běhu tiše přepisoval popisky a barvy pozadí na jiný patternový vzhled, než měl zdrojový kód - výběr tématu i pozadí je teď vždy okamžitě dostupný a klikatelný, bez zámků a bez odznaků "odemčeno za...".
- Po přihlášení / obnově zálohy se uložené téma a pozadí použijí přesně tak, jak přišly, bez kontroly odemčení, která je dřív mohla tiše přepsat zpět na výchozí.
- Smoke testy (`app-usage-smoke-v963.js`) přepsány na nová pravidla - kontrola přesně 6+6 položek, žádné duplicitní id, žádná zamykací pole (`unlockText`/`minPlays`/`minAchievements`/`minRank`), žádné pozůstatky starého odemykacího/patternového systému.
- Release metadata sjednocena na `RaK 1.2 (1.301)`, technicka verze `1.2.301`, cache `v1.2-1.301`; loader modulu ma cache znacku `1.2.301`.

## RaK 1.2 (1.300)

- Oprava: sloupce Měsíc/Datum výplaty u ručních výjimek se od minulé úpravy (1.299, 107px) na mobilu vzájemně překrývaly – natvrdo zúžené inputy `type="month"`/`type="date"` mají v prohlížeči nesmrštitelné minimum (~137/120 px), pod které je CSS `width` nedostane. Sloupce teď mají bezpečnou šířku nad tímto minimem (Měsíc 170px, Datum 150px, Poznámka 320px), tabulka se vrátila k běžnému chování (žádný `width:auto` override).
- Dovolená / odstávky: sloupec Název zúžen (~50 %), sloupce Od/Do zúženy na bezpečné minimum pro `datetime-local` (~195px) – čistých 30 % nešlo dodržet, protože natvrdo zúžené pole by se stejně jako u Výplaty překrývalo.
- Mimořádné volné dny: sloupec Datum zúžen na bezpečné minimum pro `type="date"` (~130px, blízko 50 %), sloupec Typ zúžen o 50 %, sloupec Název o 30 %.
- Kontakt aplikace: sloupce Položka a Hodnota zúženy o 50 % každý (bez rizika překryvu, žádné datum/čas pole).
- Zálohy nastavení: sloupec "Záloha nastavení" zúžen o 60 % (ze současných ~373px na ~150px); box "Bezpečnost obnovy" odstraněn; "Stav záloh nastavení" je teď sbalitelný (sbalený ve výchozím stavu).
- Živě ověřeno v prohlížeči na mobilní i širší šířce obrazovky: žádné pole se nepřekrývá, žádné inputy nejsou oříznuté pod svým nativním minimem.
- Release metadata sjednocena na `RaK 1.2 (1.300)`, technicka verze `1.2.300`, cache `v1.2-1.300`; loader modulu ma cache znacku `1.2.300`.

## RaK 1.2 (1.299)

- Dovolená / odstávky a Mimořádné volné dny: odstraněny boxy "Veřejná kontrola" u obou sekcí; "Stav" u obou je teď sbalitelný (sbalený ve výchozím stavu).
- Rozpisy: odstraněna "Veřejná kontrola rozpisu"; "Kontrola před uložením" je teď sbalitelná (sbalená ve výchozím stavu).
- Zálohy rozpisů: "Stav záloh" je sbalitelný, "Bezpečnost obnovy" odstraněna; online zálohy jsou teď sbalitelné podle měsíce vzniku (nejnovější měsíc rozbalený); sloupec "Záloha" zúžen o 20 %, sloupec "Akce" o 50 %.
- Export/Import: odstraněny "Bezpečnost importu" a "Stav exportu/importu"; tlačítko "Export ZIP" přejmenováno na "Export ZIP (stáhnout app)".
- Oznámení Dashboard, Odkazy, Kontakt, Výplata: odstraněny boxy "Stav" a "Veřejná kontrola" ze všech čtyř obrazovek (živý náhled oznámení na Dashboardu zůstává beze změny).
- Výplata: sloupce Měsíc, Datum výplaty a Poznámka u ručních výjimek zúženy o 50 %.
- Přehled připojení: odstraněn box "Stav připojení" (metriky připojení a seznam zařízení zůstávají beze změny).
- Zálohy nastavení: přibylo tlačítko "Vytvořit zálohu (jen online)" (uloží jen do Supabase, bez stažení JSON); tlačítko "Nahrát zálohu" nahrazeno tlačítkem "Obnovit ze souboru (telefon)", které soubor rovnou nahraje i obnoví - vedle stávající obnovy online ze Supabase (výběr řádku v seznamu) jde teď o dvě jasně oddělené cesty obnovy.
- Drobná oprava: dva `window.*` exporty (`buildAdminAnnouncementStatusHtml`, `buildAdminPayrollStatusHtml`, `buildAdminUsageStatusHtml`) odkazovaly na právě odstraněné funkce a tiše by shodily zbytek `try` bloku i exporty za nimi - opraveno spolu s úklidem.
- Release metadata sjednocena na `RaK 1.2 (1.299)`, technicka verze `1.2.299`, cache `v1.2-1.299`; loader modulu ma cache znacku `1.2.299`.

## RaK 1.2 (1.298)

- Nastavení strojů: odstraněny boxy "Stav nastavení strojů" a "Kontrola dopadu strojů" - byly jen informativní a zabíraly místo.
- Kantýna / jídelna: odstraněny boxy "Stav kantyny/jidelny" a "Verejna kontrola provozu"; sekce už není rozbalovací (skládací), protože v ní po odstranění boxů není co skrývat.
- Přesčasy: "Stav přesčasů" a "Filtrovat podle směny" jsou teď rozbalovací (sbalené ve výchozím stavu; filtr se sám rozbalí, když je aktivní jiná směna než Vše).
- Přesčasy: datum přidávané přes numerickou klávesnici (např. `10052027` nebo `1052027`) se po opuštění pole samo přeformátuje na `D.M.RRRR` (např. `10.5.2027`).
- Release metadata sjednocena na `RaK 1.2 (1.298)`, technicka verze `1.2.298`, cache `v1.2-1.298`; loader modulu ma cache znacku `1.2.298`.

## RaK 1.2 (1.297) — KRITICKÁ OPRAVA

- Oprava: `getFoodSpecialDateSet()` (qr.js, zavedeno v 1.295) a `getRotationOvertimeDefaultDateList()` (core.js) se navzájem volaly v nekonečné rekurzi vždy, když ještě neexistuje uložený řádek `ROTATION_OVERTIME_SETTINGS` - tedy prakticky pro každého uživatele. Appka se kvůli tomu při každém vykreslení dashboardu zasekla na `RangeError: Maximum call stack size exceeded`, což se navenek projevilo jako "dlouho se načítá", "Offline cache" a nereagující kliknutí (dashboard se opakovaně pokoušel dopočítat a pokaždé spadl).
- `getFoodSpecialDateSet()` teď čte uložené termíny z Přesčasů přímo (`getRotationOvertimeSettingsRow`), ne přes `getRotationOvertimeDateSet()`/`getRotationOvertimeSettings()`, které umí spustit seed-větev volající zpátky do kantýny.
- Ověřeno živě: dashboard po opravě ukazuje `🟢 Online synchronizováno`, klikání funguje a "bude chybět" správně ukazuje reálné jméno/a místo "Nikdo".
- Release metadata sjednocena na `RaK 1.2 (1.297)`, technicka verze `1.2.297`, cache `v1.2-1.297`; loader modulu ma cache znacku `1.2.297`.

## RaK 1.2 (1.296)

- Oprava: pomalé nebo nedostupné Supabase spojení mohlo při startu appky vést k tomu, že se automaticky spustil blokující nativní dialog na admin heslo, i když ho uživatel vůbec nechtěl otevírat - appka pak vypadala jako zaseknutá ("dlouho se načítá", nešlo nic kliknout).
- `rakAdminLoadSettingsThenCheck` teď automatický dialog na heslo spustí jen když je Supabase v pořádku (ne offline/error stav); tichá obnova uložené admin relace funguje beze změny.
- Odstraněno agresivní mazání uložené admin relace na základě neúplných/starých dat (např. při výpadku sítě) - relace se teď maže jen výslovným odhlášením zařízení ve Správcích.
- O aplikaci: doplněn souhrn verzí 1.290-1.296.
- Release metadata sjednocena na `RaK 1.2 (1.296)`, technicka verze `1.2.296`, cache `v1.2-1.296`; loader modulu ma cache znacku `1.2.296`.

## RaK 1.2 (1.295)

- Oprava: home karty Kantýna/Jídelna teď poznají přesčasovou neděli i z termínů zadaných v Provoz / Přesčasy, ne jen ze starého (od 1.294 needitovatelného) seznamu v nastavení kantýny. Bez týhle opravy by nový přesčasový termín přidaný jen v Přesčasech neukázal správné hodiny kantýny na home.
- `getFoodSpecialDateSet()` (qr.js) teď sjednocuje starý zamrzlý seznam kantýny s živým seznamem z Přesčasů, takže se nic neztratí a nové termíny fungují bez zásahu do kódu.
- Release metadata sjednocena na `RaK 1.2 (1.295)`, technicka verze `1.2.295`, cache `v1.2-1.295`; loader modulu ma cache znacku `1.2.295`.

## RaK 1.2 (1.294)

- Správci: poslední zmínka o "předání" v bezpečnostním souhrnu přejmenována na Hesla (jen hash, nikam se nestahují).
- Admin menu: sekce přejmenované na "1. Provoz", "2. Rozpisy", "3. Pro zaměstnance" (bylo "Provoz před rozpisem" / "Rozpisy a předání").
- Kantýna / jídelna: odstraněn vlastní editovatelný seznam přesčasových nedělí – které neděle jsou přesčasové se teď nastavuje jen v Provoz / Přesčasy. Dřívější uložené termíny se při uložení kantýny zachovají beze změny (jen se tu už needitují).
- Dovolená / odstávky a Mimořádné volné dny: obě sekce mají teď stejné rozbalovací řazení podle roku jako Přesčasy – nový rok se objeví automaticky po prvním uložení záznamu s jeho datem, bez zásahu do kódu.
- Pravidla generátoru: sloupec Jméno u "Základní soustruhy měkoty" zúžen na 84px (byl poloviční jako Stroj, teď je Stroj širší).
- Zálohy nastavení: sloupce tabulky přeskládány v poměru cca 2:1 (Záloha nastavení : Akce) místo původního 1:1.
- Release metadata sjednocena na `RaK 1.2 (1.294)`, technicka verze `1.2.294`, cache `v1.2-1.294`; loader modulu ma cache znacku `1.2.294`.

## RaK 1.2 (1.293)

- Zálohy: každé uložení rozpisu teď samo vytvoří automatickou zálohu stavu před změnou (drží se posledních 8), vedle stávajících ručních záloh. Obnova jde přímo ze sekce Zálohy rozpisů.
- Statistiky: v administraci Rozpisů je nový přehled `Statistické odchylky`, který porovná roční počet odpracovaných dní jednotlivých lidí proti mediánu a označí výrazné výkyvy.
- Historie změn: nová admin sekce zaznamenává, kdo a kdy uložil dovolenou, přesčasy nebo rozpis (posledních 200 změn, bez hesel a bez detailu obsahu).
- TNKS01/TPKW01: pravidlo "nikdy dvakrát po sobě" a vyrovnávání nýtovačky zůstávají natvrdo v generátoru - jde o bezpečnostní pojistku hluboko v algoritmu, jejíž změna bez možnosti ověření na reálných datech by riskovala špatně vygenerovaný rozpis.
- Release metadata sjednocena na `RaK 1.2 (1.293)`, technicka verze `1.2.293`, cache `v1.2-1.293`; loader modulu ma cache znacku `1.2.293`.

## RaK 1.2 (1.292)

- Oprava dat: řádek nastavení Kantýny/jídelny (`FOOD_SCHEDULE_SETTINGS`) měl v databázi poškozenou kategorii `frezka` místo `food_schedule`, takže se zobrazoval jako fantomový stroj v Nastavení strojů / Frezky a pračka. Kategorie opravena, časy kantýny/jídelny i přesčasové neděle zůstaly beze změny.
- Nastavení strojů: `adminMachineIsEditableMachineRow` teď kromě kategorie kontroluje i `machine_key`, takže kantýnu (nebo jiný settings řádek se špatně nastavenou kategorií) už nejde omylem zobrazit ani uložit jako stroj.
- Nastavení strojů: čtení tabulky z formuláře (`readAdminMachineSettingsFromDom`) přeskakuje řádky se strojovým kódem `FOOD`, aby uložení nemohlo znovu přepsat kategorii kantýny na `frezka`.
- Release metadata sjednocena na `RaK 1.2 (1.292)`, technicka verze `1.2.292`, cache `v1.2-1.292`; loader modulu ma cache znacku `1.2.292`.

## RaK 1.2 (1.291)

- Admin úvod: zjednodušen na přehledné menu bez průvodce – odstraněny bloky Připravenost předání, Úkoly před předáním, Kontrola po uložení, Doporučené kroky, Předávací podklady, Legenda tlačítek, Stav oprávnění a Pravidla přístupu.
- Admin menu: ze sekce Rozpisy a předání zmizely odkazy na Měsíční postup, Předání správy, Příručku správce a Kde co upravit; podkladové obrazovky zůstávají v kódu, jen už nejsou v menu.
- O aplikaci: doplněn chybějící souhrn verzí 1.234–1.289 (průvodce předáním, zálohy nastavení, admin zařízení, kontrolní panely).
- Kontakt aplikace: jméno, telefon a e-mail může měnit už jen hlavní admin (9811); nižší admin sekci nevidí v menu a při přímém pokusu o uložení je zablokován.
- Smoke test: odstraněny zastaralé kontroly odstraněných bloků průvodce, přidané kontroly zůstávají beze změny.
- Release metadata sjednocena na `RaK 1.2 (1.291)`, technicka verze `1.2.291`, cache `v1.2-1.291`; loader modulu ma cache znacku `1.2.291`.

## RaK 1.2 (1.290)

- Pracovníci: nová admin sekce `Pracovníci` umožňuje přidávat a odebírat lidi, kteří se počítají v rozpisu, generátoru a statistikách (dřív jen natvrdo `KNOWN_STAT_NAMES` v core.js).
- Pracovníci: seznam se ukládá online přes `machine_settings` (kategorie `worker_roster_settings`), vestavěná jména zůstávají výchozí, dokud je hlavní nebo nižší admin poprvé neuloží.
- Správci: hesla nižších adminů se už neukládají jako čistý text – ukládá se jen salted SHA-256 hash, formulář heslo při načtení nezobrazuje (prázdné pole = beze změny).
- Správci: řádek správce jde nově vyprázdnit tlačítkem × přímo v tabulce, ne jen mazáním pole ručně.
- Bezpečnost: úplná záloha nastavení a online tabulka správců už neobsahují plaintext hesla nižších adminů. Heslo hlavního admina zůstává jako sdílený PIN pro zápisy do Supabase (nejde zahashovat bez přepsání celého ověřování na serveru), proto ho dál nikam nepiš mimo appku.
- Release metadata sjednocena na `RaK 1.2 (1.290)`, technicka verze `1.2.290`, cache `v1.2-1.290`; loader modulu ma cache znacku `1.2.290`.

## RaK 1.2 (1.289)

- Předání správy: stroje a kalkulačky mají samostatný stav v připravenosti, kontrole předání a textovém stavu.
- Předání správy: souhrn strojů ukazuje frezky/pračku, brusy, FHB středy a případné neúplné nebo duplicitní řádky.
- Mapa nastavení: přibyla samostatná oblast `Stroje a kalkulačky` s rychlým otevřením Nastavení strojů.
- Předání správy: technické řádky úplných záloh nastavení se už nepočítají jako běžné stroje.
- Smoke guard: `app-usage-smoke-v963.js` hlídá snapshot strojů, předávací řádky, filtr záloh a mapu nastavení.
- Release metadata sjednocena na `RaK 1.2 (1.289)`, technicka verze `1.2.289`, cache `v1.2-1.289`; loader modulu ma cache znacku `1.2.289`.

## RaK 1.2 (1.288)

- Předání správy: stav veřejného oznámení na Dashboardu je vidět v připravenosti, kontrole předání a textovém stavu předání.
- Předání správy: aktivní oznámení se označí ke kontrole, aby nový správce nepřebíral veřejný text bez vědomí.
- Mapa nastavení: oblast pro veřejné texty teď výslovně obsahuje Oznámení a vede rovnou do admin sekce oznámení.
- Smoke guard: `app-usage-smoke-v963.js` hlídá snapshot oznámení, řádky v předávacích textech i rychlou akci v mapě nastavení.
- Release metadata sjednocena na `RaK 1.2 (1.288)`, technicka verze `1.2.288`, cache `v1.2-1.288`; loader modulu ma cache znacku `1.2.288`.

## RaK 1.2 (1.287)

- Předání správy: stažené admin podklady mají jednotnou hlavičku s verzí, časem vytvoření, admin účtem, rolí a stavem odemčení.
- Předání správy: úkoly, připravenost, stav, balíček, měsíční postup, mapa nastavení i příručka používají stejný zdroj metadat.
- Předání správy: podklady dál nestahují hesla, jen zapisují, pod jakým admin účtem export vznikl.
- Smoke guard: `app-usage-smoke-v963.js` hlídá společnou exportní hlavičku a její použití ve všech předávacích textech.
- Release metadata sjednocena na `RaK 1.2 (1.287)`, technicka verze `1.2.287`, cache `v1.2-1.287`; loader modulu ma cache znacku `1.2.287`.

## RaK 1.2 (1.286)

- Kontakt: verejne menu Kontakt pouziva z admin nastaveni klikaci `tel:` odkaz pro telefon a `mailto:` odkaz pro e-mail.
- Kontakt: neplatny telefon nebo e-mail zustane jen textem, aby se nevytvarel rozbity klik.
- Verejna cast: vzhled kontaktu zustava stejny, jen platne hodnoty jdou rovnou zavolat nebo otevrit v e-mailu.
- Smoke guard: `app-usage-smoke-v963.js` hlida helpery `getRakAppContactPhoneHref`, `getRakAppContactEmailHref` i klikaci radek verejneho kontaktu.
- Release metadata sjednocena na `RaK 1.2 (1.286)`, technicka verze `1.2.286`, cache `v1.2-1.286`; loader modulu ma cache znacku `1.2.286`.

## RaK 1.2 (1.285)

- Odkazy: dashboard po prekresleni propisuje admin nastavene URL i do skutecnych `href` atributu karet.
- Odkazy: Jidelni listek, Eportal i Vyplata maji `href` pres bezpecny `setSafeExternalAnchor`, takze i dlouhy stisk / otevreni odkazu bere admin nastaveni.
- Verejna cast: vzhled karet se nemeni, jen se odstranuje riziko stareho fallback odkazu z HTML.
- Smoke guard: `app-usage-smoke-v963.js` hlida synchronizaci `href` pro tri dashboard odkazy a volani synchronizace po prekresleni dashboardu.
- Release metadata sjednocena na `RaK 1.2 (1.285)`, technicka verze `1.2.285`, cache `v1.2-1.285`; loader modulu ma cache znacku `1.2.285`.

## RaK 1.2 (1.284)

- Predani spravy: prirucka a pruvodce ted hlavniho admina vedou i ke kontrole prihlasenych admin zarizeni.
- Mapa nastaveni: pribyla owner-only oblast `Admin zarizeni`, ktera ukazuje, kde zkontrolovat trvale prihlasena zarizeni a odhlasit nepotrebna.
- Zalohy: prirucka v casti zaloh vede nejen na zalohy rozpisu, ale i na uplne zalohy nastaveni.
- Smoke guard: `app-usage-smoke-v963.js` hlida mapu admin zarizeni, pripomenuti odhlaseni zarizeni a odkaz na uplne zalohy nastaveni.
- Release metadata sjednocena na `RaK 1.2 (1.284)`, technicka verze `1.2.284`, cache `v1.2-1.284`; loader modulu ma cache znacku `1.2.284`.

## RaK 1.2 (1.283)

- Administrace: tlacitko Administrace se admin uctu zobrazi i pred dokoncenym obnovenim ulozene session.
- Admin session: menu umi poznat aktivni ucet `9811`, znamy admin ucet nebo ulozenou admin session a pri kliknuti teprve overi/obnovi pristup.
- Bezny uzivatel: bez admin uctu se vstup do administrace dal nezobrazuje.
- Smoke guard: `app-usage-smoke-v963.js` hlida helper `appMenuShouldShowAdminEntry`, ulozenou admin session i napojeni tlacitka Administrace.
- Release metadata sjednocena na `RaK 1.2 (1.283)`, technicka verze `1.2.283`, cache `v1.2-1.283`; loader modulu ma cache znacku `1.2.283`.

## RaK 1.2 (1.282)

- Administrace: klik na Administraci si pred otevrenim sam obnovi ulozene admin prihlaseni nebo vyzada heslo, aby tlacitko nezustalo bez odezvy.
- Zalohy nastaveni: vytvoreni uplne zalohy ted udela dvojite jisteni - ulozi bod obnovy do Supabase a hned stahne JSON soubor.
- Zalohy nastaveni: hlavni admin muze nahrat stazenou JSON zalohu zpet do online seznamu zaloh.
- Import zalohy: soubor se overi podle typu `rak-full-settings-backup-export`, ulozi se jako nova importovana zaloha a v seznamu se oznaci jako `importovana`.
- Smoke guard: `app-usage-smoke-v963.js` hlida obnoveni admin session pri kliknuti, import JSON zalohy i automaticke stazeni po vytvoreni zalohy.
- Release metadata sjednocena na `RaK 1.2 (1.282)`, technicka verze `1.2.282`, cache `v1.2-1.282`; loader modulu ma cache znacku `1.2.282`.

## RaK 1.2 (1.281)

- Zalohy nastaveni: hlavni admin muze stahnout konkretni uplnou zalohu jako JSON soubor pro offline archiv.
- Zalohy nastaveni: v seznamu je u kazde zalohy vedle obnovy i tlacitko Stahnout, ktere nic nemeni online.
- Export zalohy: soubor ma typ `rak-full-settings-backup-export` a jasny nazev `RaK_zaloha_nastaveni_...json`.
- Smoke guard: `app-usage-smoke-v963.js` hlida tlacitko, handler i JSON export uplne zalohy nastaveni.
- Release metadata sjednocena na `RaK 1.2 (1.281)`, technicka verze `1.2.281`, cache `v1.2-1.281`.

## RaK 1.2 (1.280)

- Zalohy nastaveni: seznam ted rozlisuje rucni body obnovy a automaticke body vytvorene pred obnovou.
- Zalohy nastaveni: stavovy souhrn ukazuje pocet rucnich a automatickych zaloh, aby hlavni admin poznal skutecny vychozi bod.
- Obnova nastaveni: radek automaticke zalohy ukazuje vazbu na obnovu, pred kterou vznikl.
- Smoke guard: `app-usage-smoke-v963.js` hlida popisky rucni/automaticke zalohy i jejich pocty ve stavovem souhrnu.
- Release metadata sjednocena na `RaK 1.2 (1.280)`, technicka verze `1.2.280`, cache `v1.2-1.280`.

## RaK 1.2 (1.279)

- Zalohy nastaveni: pred obnovou uplne zalohy se aktualni stav automaticky ulozi jako novy bod navratu.
- Obnova nastaveni: automaticka zaloha pred obnovou ma zdroj `before-restore` a vazbu na obnovovanou zalohu.
- Administrace: bezpecnostni panel u Zaloh nastaveni vysvetluje, ze se aktualni stav pred obnovou ulozi bokem.
- Smoke guard: `app-usage-smoke-v963.js` hlida automatickou zalohu pred obnovou a jeji popis v admin UI.
- Release metadata sjednocena na `RaK 1.2 (1.279)`, technicka verze `1.2.279`, cache `v1.2-1.279`.

## RaK 1.2 (1.278)

- Predani spravy: pripravenost a kontrola predani ted hlida, jestli existuje uplna zaloha nastaveni pro hlavniho admina.
- Ukoly pred predanim: pokud uplna zaloha nastaveni chybi, objevi se mezi vecmi k vyreseni a tlacitko vede primo do owner-only sekce Zalohy nastaveni.
- Predavaci exporty: stav predani i pristupova pravidla obsahuji informaci o uplnych zalohach nastaveni.
- Smoke guard: `app-usage-smoke-v963.js` hlida snapshot uplnych zaloh, smerovani tlacitka a textove podklady predani.
- Release metadata sjednocena na `RaK 1.2 (1.278)`, technicka verze `1.2.278`, cache `v1.2-1.278`.

## RaK 1.2 (1.277)

- Zalohy nastaveni: obnova uplne zalohy uz umi skryt i radky, ktere vznikly az po zaloze, aby rollback opravdu vratil stav k vybranemu bodu.
- Supabase: pridana specialni kategorie `admin_settings_deleted`, ktera funguje jako bezpecny tombstone bez nutnosti primazavani z tabulky.
- Nacitani nastaveni: online i lokalni cache ignoruji skryte deleted radky, takze se po obnove nevraceji do aplikace.
- Administrace stroju: skryte rollback radky se nezobrazuji mezi beznymi stroji.
- Smoke guard: `app-usage-smoke-v963.js` hlida deleted radky, filtr nacitani a editor stroju.
- Release metadata sjednocena na `RaK 1.2 (1.277)`, technicka verze `1.2.277`, cache `v1.2-1.277`.

## RaK 1.2 (1.276)

- Administrace: hlavni admin ma novou owner-only sekci Zalohy nastaveni pro uplnou online zalohu vsech nastaveni aplikace.
- Zalohy nastaveni: vytvoreni, nacteni i obnova jsou blokovane pro nizsi adminy; primo je muze pouzit jen ucet 9811.
- Obnova nastaveni: snapshot vraci stroje, provozni nastaveni, prescasy, dovolene, odkazy, kontakt, vyplatu i spravce z vybrane zalohy.
- Supabase: specialni kategorie `admin_full_settings_backup` je povolena pro RPC ulozeni a neskryva se mezi beznymi stroji.
- Smoke guard: `app-usage-smoke-v963.js` hlida owner-only pristup k uplnym zaloham nastaveni.
- Release metadata sjednocena na `RaK 1.2 (1.276)`, technicka verze `1.2.276`, cache `v1.2-1.276`.

## RaK 1.2 (1.275)

- Administrace: popisy roli sjednocuji nizsiho admina jako spravce pracovnich casti aplikace bez pristupu k heslum a dalsim adminum.
- Spravci: prehled roli a readonly hlaska ted rikaji, ze nizsi admin muze spravovat provoz, rozpisy, absence, zalohy, exporty a nastaveni aplikace.
- Predani spravy: textova pravidla pristupu uz neomezuji nizsiho admina jen na provoz a rozpisy.
- Smoke guard: `app-usage-smoke-v963.js` hlida sjednocene popisy nizsiho admina.
- Release metadata sjednocena na `RaK 1.2 (1.275)`, technicka verze `1.2.275`, cache `v1.2-1.275`.

## RaK 1.2 (1.274)

- Administrace: nizsi admin je v prehledu opravneni pojmenovany jako nizsi admin a ma jasne uvedeno, ze nemeni hesla ani dalsi adminy.
- Kde co upravit: tlacitko Spravci se v mape nastaveni zobrazuje jen hlavnimu adminovi.
- Admin menu: sekce Kontrola a servis nizsimu adminovi vysvetluje, ze hesla a dalsi adminy spravuje jen hlavni admin.
- Smoke guard: `app-usage-smoke-v963.js` hlida rozliseni hlavniho a nizsiho admina v menu i mape nastaveni.
- Release metadata sjednocená na `RaK 1.2 (1.274)`, technická verze `1.2.274`, cache `v1.2-1.274`.

## RaK 1.2 (1.273)

- Predani spravy: pripravenost predani ted kontroluje i nastaveni vyplaty a nejblizsi termin.
- Kontrola predani: Vyplata ma vlastni stav a rychlou akci do administrace vyplaty.
- Predavaci exporty: stav predani a pravidla pristupu obsahuji vyplatu pred predanim.
- Smoke guard: `app-usage-smoke-v963.js` hlida vyplatu v predani, textovych podkladech i smerovani do admin vyplaty.
- Release metadata sjednocená na `RaK 1.2 (1.273)`, technická verze `1.2.273`, cache `v1.2-1.273`.

## RaK 1.2 (1.272)

- Predani spravy: pripravenost predani ted kontroluje i verejne odkazy aplikace.
- Kontrola predani: odkazy maji vlastni stav a rychlou akci do administrace odkazu.
- Predavaci exporty: stav predani a pravidla pristupu obsahuji verejne odkazy pred predanim.
- Smoke guard: `app-usage-smoke-v963.js` hlida odkazy v predani, textovych podkladech i smerovani do admin odkazu.
- Release metadata sjednocená na `RaK 1.2 (1.272)`, technická verze `1.2.272`, cache `v1.2-1.272`.

## RaK 1.2 (1.271)

- Predani spravy: pripravenost predani ted kontroluje i verejny kontakt aplikace.
- Kontrola predani: kontakt aplikace ma vlastni stav a rychlou akci do administrace kontaktu.
- Predavaci exporty: stav predani a pravidla pristupu obsahuji kontakt aplikace pred predanim.
- Smoke guard: `app-usage-smoke-v963.js` hlida kontakt v predani, textovych podkladech i smerovani do admin kontaktu.
- Release metadata sjednocená na `RaK 1.2 (1.271)`, technická verze `1.2.271`, cache `v1.2-1.271`.

## RaK 1.2 (1.270)

- Predani spravy: ukol Reporty chyb v seznamu pred predanim ted otevre primo panel reportu.
- Kde co upravit: kontrola a servis ma rychlou akci Reporty, aby novy spravce nasel hlasene chyby bez hledani.
- Smoke guard: `app-usage-smoke-v963.js` hlida smerovani reportu z predani i mapy nastaveni.
- Release metadata sjednocená na `RaK 1.2 (1.270)`, technická verze `1.2.270`, cache `v1.2-1.270`.

## RaK 1.2 (1.269)

- Predani spravy: pripravenost a kontrola predani ted ukazuji i stav reportu chyb pred predanim.
- Predavaci exporty: stav predani a pravidla pristupu obsahuji reporty chyb, aby novy spravce neprebiral skryte problemy.
- Smoke guard: `app-usage-smoke-v963.js` hlida souhrn reportu chyb v predani spravy i textovych podkladech.
- Release metadata sjednocená na `RaK 1.2 (1.269)`, technická verze `1.2.269`, cache `v1.2-1.269`.

## RaK 1.2 (1.268)

- Spravci: aktualni admin zarizeni uz neni jen oznacene jako aktivni, ale jde ho z panelu primo odhlasit.
- Admin relace: po odhlaseni aktualniho zarizeni se administrace na nem hned zamkne a aplikace se vrati do bezneho menu.
- Smoke guard: `app-usage-smoke-v963.js` hlida odhlaseni aktualniho zarizeni i navrat mimo admin menu.
- Release metadata sjednocená na `RaK 1.2 (1.268)`, technická verze `1.2.268`, cache `v1.2-1.268`.

## RaK 1.2 (1.267)

- Predani spravy: pripravenost a kontrola predani ted ukazuji i pocet prihlasenych admin zarizeni.
- Predavaci exporty: stav predani a pravidla pristupu obsahuji admin zarizeni, aby novy spravce vedel, kde muze zustat odemcena administrace.
- Smoke guard: `app-usage-smoke-v963.js` hlida souhrn admin zarizeni v predani spravy i textovych podkladech.
- Release metadata sjednocená na `RaK 1.2 (1.267)`, technická verze `1.2.267`, cache `v1.2-1.267`.

## RaK 1.2 (1.266)

- Admin prihlaseni: po overeni heslem zustane admin ucet odemceny na danem zarizeni i po znovuotevreni aplikace.
- Spravci: hlavni admin vidi prihlasena admin zarizeni a muze jejich ulozenou relaci odhlasit bez mazani uctu nebo hesla.
- Smoke guard: `app-usage-smoke-v963.js` hlida ulozenou admin relaci, seznam zarizeni a odhlaseni relace ze sekce Spravci.
- Release metadata sjednocená na `RaK 1.2 (1.266)`, technická verze `1.2.266`, cache `v1.2-1.266`.

## RaK 1.2 (1.265)

- Administrace / Export / import: doplněno potvrzení před načtením Excelu do rozpisů, aby se import nedal spustit omylem.
- Excel import: potvrzení ukazuje rozsah importu, počet měsíců a upozornění, že akce změní rozpisy; při zrušení zůstanou rozpisy beze změny.
- Smoke guard: `app-usage-smoke-v963.js` hlídá potvrzení importu, varovný text a bezpečné zrušení bez zápisu.
- Release metadata sjednocená na `RaK 1.2 (1.265)`, technická verze `1.2.265`, cache `v1.2-1.265`.

## RaK 1.2 (1.264)

- Administrace: rozšířena `Legenda tlačítek` o rizikové akce `Import` a `Obnovit`, aby nový správce hned viděl, že nejde o běžné načtení.
- Předání správy: `Import` je označen jako přepis rozpisů z Excelu a `Obnovit` jako přepsání aktuálního rozpisu zálohou.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nové položky legendy a jejich varovné zvýraznění.
- Release metadata sjednocená na `RaK 1.2 (1.264)`, technická verze `1.2.264`, cache `v1.2-1.264`.

## RaK 1.2 (1.263)

- Administrace / Zálohy rozpisů: doplněna admin-only `Bezpečnost obnovy`, aby správce před obnovou viděl, že záloha přepíše aktuální rozpis.
- Zálohy: kontrola připomíná ověření data a měsíce zálohy, uložení současného stavu bokem a kontrolu rozpisů/exportu po obnově.
- Smoke guard: `app-usage-smoke-v963.js` hlídá bezpečnostní panel obnovy, text o přepsání aktuálního rozpisu a responzivní admin styl.
- Release metadata sjednocená na `RaK 1.2 (1.263)`, technická verze `1.2.263`, cache `v1.2-1.263`.

## RaK 1.2 (1.262)

- Administrace / Export / import: doplněna admin-only `Bezpečnost importu`, aby správce jasně viděl rozdíl mezi exportem, který jen stahuje data, a importem, který přepisuje rozpisy.
- Import: kontrola připomíná ověření rozsahu měsíc/rok, zálohu před větším importem a kontrolu rozpisů/exportu po načtení Excelu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá bezpečnostní panel importu, text o přepisování dat a responzivní admin styl.
- Release metadata sjednocená na `RaK 1.2 (1.262)`, technická verze `1.2.262`, cache `v1.2-1.262`.

## RaK 1.2 (1.261)

- Administrace / Nastavení strojů: doplněna admin-only `Kontrola dopadu strojů`, aby správce po uložení ověřil kalkulačky, návazné rozpisové kontroly a online stav.
- Stroje: kontrola připomíná, že změna časů, rychlostí nebo orovnání se nemá ověřovat jen v tabulce, ale i v běžné části aplikace.
- Smoke guard: `app-usage-smoke-v963.js` hlídá kontrolu dopadu strojů, vložení do admin obrazovky a responzivní styl.
- Release metadata sjednocená na `RaK 1.2 (1.261)`, technická verze `1.2.261`, cache `v1.2-1.261`.

## RaK 1.2 (1.260)

- Administrace / Pravidla generátoru: doplněn admin-only panel `Dopad pravidel`, aby správce viděl, že změna pravidel sama nepřepíše hotové měsíce.
- Generátor: kontrola připomíná, že nová pravidla se projeví až při dalším návrhu a že před uložením je nutné ověřit výjimky, absence, TNKS01/TPKW01 a souhrn počtů.
- Smoke guard: `app-usage-smoke-v963.js` hlídá dopad pravidel generátoru, text o nezasahování do hotového rozpisu a responzivní admin styl.
- Release metadata sjednocená na `RaK 1.2 (1.260)`, technická verze `1.2.260`, cache `v1.2-1.260`.

## RaK 1.2 (1.259)

- Administrace / Rozpisy: doplněna admin-only `Veřejná kontrola rozpisu`, aby správce po uložení ověřil Rotace / Rozpisy, výjimky, absence a exporty.
- Rozpisy: kontrola připomíná žluté výjimky, detail výjimky po kliknutí, stabilní sloupce absencí a Excel/obrázkový export.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu rozpisu, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.259)`, technická verze `1.2.259`, cache `v1.2-1.259`.

## RaK 1.2 (1.258)

- Administrace / Mimořádné volné dny: doplněna admin-only `Veřejná kontrola volných dnů`, aby správce po uložení ověřil dopad jednorázového volného dne.
- Volné dny: kontrola připomíná přesné datum, důvod, dopad na rozpis/výpočty a rozdíl proti delším obdobím v Dovolená / odstávky.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu volných dnů, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.258)`, technická verze `1.2.258`, cache `v1.2-1.258`.

## RaK 1.2 (1.257)

- Administrace / Dovolená a odstávky: doplněna admin-only `Veřejná kontrola dovolené`, aby správce po uložení ověřil home kartu Dovolená.
- Dovolená: kontrola připomíná název období, počet dní, pravou část se směnou D, přesné Od/Do a ověření odpočtu podle skutečného rozpisu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu dovolené, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.257)`, technická verze `1.2.257`, cache `v1.2-1.257`.

## RaK 1.2 (1.256)

- Administrace / Kantýna a jídelna: doplněna admin-only `Veřejná kontrola provozu`, aby správce po uložení ověřil home karty Kantýna/Jídelna.
- Provoz: kontrola připomíná stav otevřeno/zavřeno, čas `Do`, řádek `Další`, běžné časy a budoucí přesčasové neděle.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu provozu, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.256)`, technická verze `1.2.256`, cache `v1.2-1.256`.

## RaK 1.2 (1.255)

- Administrace / Výplata: doplněna admin-only `Veřejná kontrola výplaty`, aby správce po uložení ověřil home kartu Výplata a text odpočtu.
- Výplata: kontrola připomíná pravidlo pracovního dne, ruční měsíční výjimky a zelenou synchronizaci po uložení.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu výplaty, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.255)`, technická verze `1.2.255`, cache `v1.2-1.255`.

## RaK 1.2 (1.254)

- Administrace / Kontakt aplikace: doplněna admin-only `Veřejná kontrola kontaktu`, aby správce po uložení ověřil jméno, telefon a e-mail v běžném menu Kontakt.
- Kontakt: kontrola připomíná čitelnost v menu, volatelný telefon a klikací e-mail bez překlepů.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu kontaktu, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.254)`, technická verze `1.2.254`, cache `v1.2-1.254`.

## RaK 1.2 (1.253)

- Administrace / Odkazy: doplněna admin-only `Veřejná kontrola odkazů`, aby správce po změně ověřil Jídelní lístek, Eportal, Výplatu a Kalendář z běžné aplikace.
- Odkazy: kontrola připomíná bezpečný formát URL, test vloženého kalendáře a veřejný dopad na home/menu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu odkazů, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.253)`, technická verze `1.2.253`, cache `v1.2-1.253`.

## RaK 1.2 (1.252)

- Administrace / Oznámení Dashboard: doplněna admin-only `Veřejná kontrola oznámení`, aby správce před veřejnou změnou viděl, kde se projeví a co ověřit po uložení nebo vypnutí.
- Oznámení: kontrola připomíná ověření home/Dashboardu, zmizení baru po vypnutí a pořadí časů Od/Do.
- Smoke guard: `app-usage-smoke-v963.js` hlídá veřejnou kontrolu oznámení, vložení do admin obrazovky a responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.252)`, technická verze `1.2.252`, cache `v1.2-1.252`.

## RaK 1.2 (1.251)

- Administrace / Kde co upravit: kazda oblast mapy ma novy radek `Po ulozeni over`, aby novy spravce vedel, kde zkontrolovat vysledek zmeny.
- Mapa nastaveni: horni souhrn pocita, jestli maji vsechny oblasti vyplnenou kontrolu po ulozeni.
- Predavaci export mapy: textovy soubor `RaK_kde_co_upravit_...` obsahuje kontrolu po ulozeni u kazde oblasti.
- Smoke guard: `app-usage-smoke-v963.js` hlida pokryti kontrol, textovy export i vlastni styl mapy.
- Release metadata sjednocená na `RaK 1.2 (1.251)`, technická verze `1.2.251`, cache `v1.2-1.251`.

## RaK 1.2 (1.250)

- Administrace / Predavaci podklady: textovy stav i souhrnny balicek obsahuji samostatny blok `Pristup a hesla`.
- Predani spravy: v podkladech je jasne napsane, ze exporty nestahuji admin hesla a ze hesla se nastavujou jen v administraci / Spravci.
- Smoke guard: `app-usage-smoke-v963.js` hlida pristupova pravidla v predavacich textech a pravidlo bez exportu hesel.
- Release metadata sjednocená na `RaK 1.2 (1.250)`, technická verze `1.2.250`, cache `v1.2-1.250`.

## RaK 1.2 (1.249)

- Administrace / Spravci: obrazovka spravcu ma novy admin-only souhrn `Bezpecnost pristupu` s owner uctem, poctem dalsich spravcu a pravidlem, ze predavaci exporty nestahuji hesla.
- Predani spravy: u spravcu je jasne videt, ze bezni uzivatele nemeni provozni data a dalsi admini maji vlastni ucet i heslo.
- Smoke guard: `app-usage-smoke-v963.js` hlida bezpecnostni souhrn spravcu, text o nestahovani hesel a jeho vlastni layout.
- Release metadata sjednocená na `RaK 1.2 (1.249)`, technická verze `1.2.249`, cache `v1.2-1.249`.

## RaK 1.2 (1.248)

- Administrace / Predavaci podklady: rychle exporty na admin uvodu maji na desktopu vyrovnanou mrizku 3 + 3 tlacitka.
- Predani spravy: podklady `Balicek`, `Stav`, `Ukoly`, `Prirucka`, `Postup`, `Mapa` se lepe ctou a mobil zustava po dvou tlacitkach.
- Smoke guard: `app-usage-smoke-v963.js` hlida desktopovou mrizku rychlych predavacich exportu.
- Release metadata sjednocená na `RaK 1.2 (1.248)`, technická verze `1.2.248`, cache `v1.2-1.248`.

## RaK 1.2 (1.247)

- Administrace / Predavaci podklady: rychle exporty na admin uvodu nově obsahuji i samostatny `Stav`, nejen balicek, ukoly, prirucku, postup a mapu.
- Predani spravy: novy spravce si muze stahnout aktualni stav predani rovnou z uvodniho admin rozcestniku.
- Smoke guard: `app-usage-smoke-v963.js` hlida, ze rychle predavaci podklady obsahuji akci `download-handover-status`.
- Release metadata sjednocená na `RaK 1.2 (1.247)`, technická verze `1.2.247`, cache `v1.2-1.247`.

## RaK 1.2 (1.246)

- Administrace / Predani spravy: seznam `Co jeste vyresit pred predanim` jde nově stahnout samostatne jako textovy soubor `RaK_ukoly_pred_predanim_...`.
- Predavaci podklady: rychle exporty na admin uvodu obsahují i samostatne `Ukoly`, aby novy spravce nemusel stahovat cely balicek jen kvuli nejblizsim krokum.
- Smoke guard: `app-usage-smoke-v963.js` hlida tlacitko, handler a nazev souboru samostatneho exportu ukolu pred predanim.
- Release metadata sjednocená na `RaK 1.2 (1.246)`, technická verze `1.2.246`, cache `v1.2-1.246`.

## RaK 1.2 (1.245)

- Administrace / Predani spravy: pridany seznam `Co jeste vyresit pred predanim`, ktery bere varovani z pripravenosti predani a vede spravce do spravne admin sekce.
- Predani spravy: stejny seznam ukolu je soucasti textoveho stavu i predavaciho balicku, aby novy spravce videl nejblizsi kroky i mimo aplikaci.
- Smoke guard: `app-usage-smoke-v963.js` hlida UI seznam ukolu, textovy export, mapovani akci i responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.245)`, technická verze `1.2.245`, cache `v1.2-1.245`.

## RaK 1.2 (1.244)

- Administrace / Predani spravy: souhrn `Pripravenost predani` nově kontroluje i stav synchronizace a offline frontu Supabase.
- Oprava: pocet aktivnich spravcu v pripravenosti predani uz znovu nepada do rekurzivniho volani helperu.
- Smoke guard: `app-usage-smoke-v963.js` hlida sync snapshot, cteni `getSupabaseSyncStatus` a zakazuje navrat rekurze v poctu spravcu.
- Release metadata sjednocená na `RaK 1.2 (1.244)`, technická verze `1.2.244`, cache `v1.2-1.244`.

## RaK 1.2 (1.243)

- Administrace: na admin uvod a Predani spravy pridany souhrn `Pripravenost predani`, ktery ukaze celkovy stav, pocet OK bodu, varovani a informacni body.
- Predani spravy: stejny souhrn pripravenosti je soucasti textoveho stavu i souhrnneho predavaciho balicku.
- Smoke guard: `app-usage-smoke-v963.js` hlida snapshot pripravenosti, vlozeni do admin-only obrazovek, textovy export i responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.243)`, technická verze `1.2.243`, cache `v1.2-1.243`.

## RaK 1.2 (1.242)

- Administrace: na admin uvod a Predani spravy pridany panel `Kontrola po ulozeni` se ctyrmi kroky: synchronizace, verejny dopad, reporty a export.
- Predani spravy: kontrola po ulozeni je soucasti textoveho predavaciho balicku, aby novy spravce vedel, co overit po kazde zmene.
- Smoke guard: `app-usage-smoke-v963.js` hlida spolecny zdroj kontroly po ulozeni, vlozeni do admin-only obrazovek a kompaktni responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.242)`, technická verze `1.2.242`, cache `v1.2-1.242`.

## RaK 1.2 (1.241)

- Administrace: na admin uvod a Predani spravy pridany prehled `Kdo smi co menit` pro hlavniho admina, dalsi spravce a bezny ucet.
- Predani spravy: textovy stav predani nově obsahuje pravidla, ze hlavni admin smi menit spravce, dalsi spravce jen provoz a rozpisy a bezny ucet nesmi menit online data.
- Smoke guard: `app-usage-smoke-v963.js` hlida vlozeni prehledu roli do admin-only obrazovek i jeho responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.241)`, technická verze `1.2.241`, cache `v1.2-1.241`.

## RaK 1.2 (1.240)

- Administrace / Kde co upravit: pridany admin-only prehled `Verejny dopad zmen`, ktery deli oblasti na viditelne pro bezne lidi a ciste spravcovske.
- Predani spravy: spravce hned vidi, co ma po ulozeni zkontrolovat v bezne aplikaci nebo exportu, a co zustava jen uvnitr administrace.
- Smoke guard: `app-usage-smoke-v963.js` hlida sdilenou detekci verejneho dopadu, vlozeni prehledu do mapy nastaveni i jeho responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.240)`, technická verze `1.2.240`, cache `v1.2-1.240`.

## RaK 1.2 (1.239)

- Administrace: na uvod pridana admin-only `Legenda tlacitek`, ktera vysvetluje rozdil mezi `Ulozit`, `Nacist`, `Stahnout` a `Zpet`.
- Predani spravy: novy spravce hned vidi, ktera tlacitka meni online data a ktera jen nacitaji, stahuji soubor nebo se vraci zpet.
- Smoke guard: `app-usage-smoke-v963.js` hlida vlozeni legendy na admin uvod a jeji styl vcetne odliseni ukladacich akci.
- Release metadata sjednocená na `RaK 1.2 (1.239)`, technická verze `1.2.239`, cache `v1.2-1.239`.

## RaK 1.2 (1.238)

- Administrace / Predavaci podklady: blok na admin uvodu nově ukazuje vybrany mesic, zdroj `aktualni stav` a potvrzeni, ze export nic neuklada.
- Predani spravy: spravce pred stazenim vidi, k jakemu mesici a stavu se podklady skladaji, takze nehrozi zameneni se starsim exportem.
- Smoke guard: `app-usage-smoke-v963.js` hlida stavovy radek predavacich podkladu a jeho responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.238)`, technická verze `1.2.238`, cache `v1.2-1.238`.

## RaK 1.2 (1.237)

- Administrace: na uvod pridany admin-only blok `Predavaci podklady` s rychlym stazenim balicku predani, prirucky, mesicniho postupu a mapy nastaveni.
- Predani spravy: exporty jsou dostupne hned z hlavniho admin rozcestniku a porad jen vytvari textove soubory, nic samy neukladaji.
- Smoke guard: `app-usage-smoke-v963.js` hlida vlozeni bloku na admin uvod a jeho responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.237)`, technická verze `1.2.237`, cache `v1.2-1.237`.

## RaK 1.2 (1.236)

- Administrace / Predani spravy: pridane tlacitko `Stahnout balicek`, ktere vytvori jeden textovy soubor se stavem predani, mesicnim postupem, priruckou spravce a mapou nastaveni.
- Predani: balicek sklada existujici textove exporty, takze nic sam neuklada ani nemeni a novy spravce dostane vsechny podklady najednou.
- Smoke guard: `app-usage-smoke-v963.js` hlida funkce balicku, tlacitko, handler a nazev souboru `RaK_balicek_predani_`.
- Release metadata sjednocená na `RaK 1.2 (1.236)`, technická verze `1.2.236`, cache `v1.2-1.236`.

## RaK 1.2 (1.235)

- Administrace / Kde co upravit: pridane tlacitko `Stahnout mapu`, ktere vytvori textovy soubor s prehledem, kde se co v aplikaci upravuje.
- Predani spravy: mapa nastaveni ma spolecny zdroj pro UI i textovy export, aby se novemu spravci nestahla jina pravidla nez vidi v aplikaci.
- Smoke guard: `app-usage-smoke-v963.js` hlida export mapy, tlacitko, handler a nazev souboru `RaK_kde_co_upravit_`.
- Release metadata sjednocená na `RaK 1.2 (1.235)`, technická verze `1.2.235`, cache `v1.2-1.235`.

## RaK 1.2 (1.234)

- Administrace: na uvod pridan kratky admin-only blok `Co ted zkontrolovat`, ktery z mesicniho postupu vybere nejblizsi kroky podle aktualniho stavu.
- Rozcestnik: doporucene kroky pouze oteviraji existujici chranene admin sekce a nic samy neukladaji, aby byl uvod prehlednejsi pro budouciho spravce.
- Smoke guard: `app-usage-smoke-v963.js` hlida novy blok, jeho vlozeni na admin uvod a vlastni responsive styl.
- Release metadata sjednocená na `RaK 1.2 (1.234)`, technická verze `1.2.234`, cache `v1.2-1.234`.

## RaK 1.2 (1.233)

- O aplikaci: doplnene nove horni bloky historie pro verze `1.179-1.199` a `1.200-1.233`, aby bylo pri predani jasne, co se v poslednich admin upravach zmenilo.
- Historie: nove bloky shrnuji presun nastaveni do administrace, dovolene/odstavky, mimoradne volne dny, predani spravy a kontrolni admin souhrny.
- Smoke guard: `app-usage-smoke-v963.js` hlida nove milniky v `O aplikaci`, aby se pri dalsich upravach neztratily.
- Release metadata sjednocená na `RaK 1.2 (1.233)`, technická verze `1.2.233`, cache `v1.2-1.233`.

## RaK 1.2 (1.232)

- Administrace / Kde co upravit: pridany admin-only souhrn `Stav mapy nastaveni`, ktery ukazuje pocet oblasti, rychlych akci, verejny dopad a stav spravcovskych opravneni.
- Mapa nastaveni: souhrn jasne rika, ze tlacitka jen oteviraji admin sekce a sama nic neukladaji, aby byla bezpecnejsi pro predani spravy.
- Smoke guard: `app-usage-smoke-v963.js` hlida novy souhrn mapy nastaveni a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.232)`, technická verze `1.2.232`, cache `v1.2-1.232`.

## RaK 1.2 (1.231)

- Administrace / Kantyna a jidelna: pridany admin-only souhrn `Stav kantyny / jidelny`, ktery ukazuje vyplnenost beznych casu, prescasovych casu, budoucich nedeli a kontrolu datumu.
- Kantyna a jidelna: souhrn se prepocitava hned pri uprave casu nebo prescasove nedele, vcetne automatickeho prevodu datumu po opusteni pole.
- Smoke guard: `app-usage-smoke-v963.js` hlida novy stav kantyny/jidelny, zive prepocitani a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.231)`, technická verze `1.2.231`, cache `v1.2-1.231`.

## RaK 1.2 (1.230)

- Administrace / Pravidla generatoru: pridany admin-only souhrn `Stav pravidel generatoru`, ktery ukazuje zdroj pravidel, pocet lidi, kontrolu stroju a problemy k oprave.
- Pravidla generatoru: souhrn se prepocitava hned pri uprave seznamu lidi, cyklu stroju, delky bloku nebo zakladnich soustruhu, jeste pred ulozenim.
- Smoke guard: `app-usage-smoke-v963.js` hlida novy stav pravidel generatoru, zive prepocitani a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.230)`, technická verze `1.2.230`, cache `v1.2-1.230`.

## RaK 1.2 (1.229)

- Administrace / Spravci: pridany admin-only souhrn `Stav spravcu`, ktery ukazuje opravneni aktualniho uctu, pocet aktivnich spravcu, stav hesel a kontrolu rozepsanych radku.
- Spravci: souhrn se prepocitava hned pri uprave uctu, popisu, hesla nebo prepinace aktivni, takze pred ulozenim upozorni na nedokoncene, duplicitni nebo owner radky.
- Smoke guard: `app-usage-smoke-v963.js` hlida novy stav spravcu, zive prepocitani a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.229)`, technická verze `1.2.229`, cache `v1.2-1.229`.


## RaK 1.2 (1.228)

- Administrace / Přehled připojení: přidaný admin-only souhrn `Stav připojení`, který ukazuje načtení dat, aktivitu za 24 hodin, profily/zařízení a poslední připojení.
- Přehled připojení: souhrn se zobrazuje nad detailními metrikami a seznamem zařízení, aby správce hned viděl provozní stav bez rozklikávání profilů.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav připojení, jeho vložení nad metriky a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.228)`, technická verze `1.2.228`, cache `v1.2-1.228`.

## RaK 1.2 (1.227)

- Administrace / Servis synchronizace: přidaný admin-only souhrn `Stav servisu`, který ukazuje načtení online stavu, synchronizaci, položky k řešení a provoz/PWA update.
- Servis: souhrn se zobrazuje nad detailními metrikami, aby správce před ruční synchronizací nebo úklidem hned viděl, co vyžaduje pozornost.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav servisu, jeho vložení nad metriky a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.227)`, technická verze `1.2.227`, cache `v1.2-1.227`.

## RaK 1.2 (1.226)

- Administrace / Reporty chyb: přidaný admin-only souhrn `Stav reportů`, který ukazuje celkový počet, otevřené reporty, uzavřené reporty a zdroj online/lokální.
- Reporty chyb: souhrn se zobrazuje nad seznamem, takže správce hned vidí, jestli je něco k řešení, bez rozklikávání jednotlivých reportů.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav reportů, jeho vložení nad seznam a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.226)`, technická verze `1.2.226`, cache `v1.2-1.226`.

## RaK 1.2 (1.225)

- Administrace / Oznámení Dashboard: přidaný admin-only souhrn `Stav oznámení`, který ukazuje, jestli je oznámení aktivní, naplánované, skončené nebo bez textu.
- Oznámení: stav i náhled se přepočítávají podle rozepsaných polí ještě před uložením, včetně časového okna a volby běžícího textu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav oznámení, živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.225)`, technická verze `1.2.225`, cache `v1.2-1.225`.

## RaK 1.2 (1.224)

- Administrace / Výplata: přidaný admin-only souhrn `Stav výplaty`, který ukazuje pravidlo, počet ručních výjimek, nejbližší termín a kontrolu rozepsaných řádků.
- Výplata: souhrn se přepočítává ještě před uložením a používá stejný výpočet termínu jako karta na home, včetně volných dnů a ručních výjimek.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav výplaty, živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.224)`, technická verze `1.2.224`, cache `v1.2-1.224`.

## RaK 1.2 (1.223)

- Administrace / Kontakt aplikace: přidaný admin-only souhrn `Stav kontaktu`, který ukazuje vyplněnost jména, telefonu a e-mailu.
- Kontakt aplikace: souhrn se přepočítává podle rozepsaných řádků ještě před uložením a upozorní na prázdné údaje nebo podezřelý formát e-mailu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav kontaktu, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.223)`, technická verze `1.2.223`, cache `v1.2-1.223`.

## RaK 1.2 (1.222)

- Administrace / Odkazy: přidaný admin-only souhrn `Stav odkazů`, který ukazuje vyplněné URL, názvy, URL kontrolu a texty karet.
- Odkazy: souhrn se přepočítává podle rozepsaných řádků ještě před uložením a upozorní na chybějící názvy, prázdné URL nebo neplatné http/https adresy.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav odkazů, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.222)`, technická verze `1.2.222`, cache `v1.2-1.222`.

## RaK 1.2 (1.221)

- Administrace / Nastavení strojů: přidaný admin-only souhrn `Stav nastavení strojů`, který ukazuje počty frezky/pračka, brusů, FHB středů a stav kontroly hodnot.
- Nastavení strojů: souhrn se přepočítává podle rozepsaných řádků ještě před uložením a upozorní na duplicitní klíče nebo neúplné/nenumerické parametry.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav strojů, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.221)`, technická verze `1.2.221`, cache `v1.2-1.221`.

## RaK 1.2 (1.220)

- Administrace / Mimořádné volné dny: přidaný admin-only souhrn `Stav mimořádných dnů`, který ukazuje počet zadaných dnů, budoucí dny, nejbližší datum a rozpad odstávka/volno.
- Mimořádné volné dny: souhrn se přepočítává podle rozepsaných řádků ještě před uložením a upozorní na duplicitní datumy.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav mimořádných dnů, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.220)`, technická verze `1.2.220`, cache `v1.2-1.220`.

## RaK 1.2 (1.219)

- Administrace / Dovolená / odstávky: přidaný admin-only souhrn `Stav dovolené / odstávek`, který ukazuje počet období, aktivní nebo nejbližší období, délku a odpočet směn D.
- Dovolená / odstávky: souhrn se přepočítává podle rozepsaných řádků ještě před uložením a upozorní na chybné pořadí od-do.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav dovolené/odstávek, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.219)`, technická verze `1.2.219`, cache `v1.2-1.219`.

## RaK 1.2 (1.218)

- Administrace / Přesčasy: přidaný admin-only souhrn `Stav přesčasů`, který ukazuje celkový počet termínů, budoucí termíny, nejbližší přesčas a připomínku ručního uložení.
- Přesčasy: souhrn se přepočítává podle rozepsaných řádků ještě před uložením, včetně změny data, poznámky a přepínače TO.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav přesčasů, jeho živé přepočítání a responsive admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.218)`, technická verze `1.2.218`, cache `v1.2-1.218`.

## RaK 1.2 (1.217)

- Administrace / Export import: přidaný admin-only souhrn `Stav exportu / importu`, který ukazuje ZIP export, vybraný měsíc pro XLSX, načtený Excel a aktuální rozsah importu.
- Import Excelu: po výběru souboru nebo změně rozsahu importu se nový souhrn přepočítá stejně jako seznam načtených měsíců.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový export/import souhrn, živé překreslení a admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.217)`, technická verze `1.2.217`, cache `v1.2-1.217`.

## RaK 1.2 (1.216)

- Administrace / Zálohy rozpisů: přidaný admin-only souhrn `Stav záloh`, který ukazuje stav načtení, počet záloh, nejnovější zálohu a připomínku, že obnova přepíše rozpis.
- Předání správy: nový správce má před obnovou jasnou kontrolu, jestli jsou online zálohy opravdu načtené a co se bude obnovovat.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový souhrn záloh a jeho admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.216)`, technická verze `1.2.216`, cache `v1.2-1.216`.

## RaK 1.2 (1.215)

- Administrace / Rozpisy: přidaná živá kontrola `Kontrola před uložením`, která ukazuje vybraný měsíc, počet dnů, vyplněnost polí, počet absencí, stav záloh a připomínku, že online změna proběhne až ručním uložením.
- Předání správy: nový správce má přímo nad editorem rozpisu rychlý stav, jestli měsíc vypadá připravený k uložení nebo je potřeba ještě ověřit prázdná pole a zálohy.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový předuložovací panel, živé přepočítání a admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.215)`, technická verze `1.2.215`, cache `v1.2-1.215`.

## RaK 1.2 (1.214)

- Administrace / Pravidla generátoru: přidaný admin-only přehled `Podmínky generování`, který ukazuje přípravu měsíce, pravidlo ručního uložení, tvrdotový cyklus, trojici z měkoty, zákaz TNKS01/TPKW01 po sobě a vyrovnání nýtovačky.
- Předání správy: nový správce vidí podmínky přímo v aplikaci před spuštěním návrhu rozpisu, bez nutnosti hledat pravidla v historii změn.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový přehled pravidel generátoru a jeho admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.214)`, technická verze `1.2.214`, cache `v1.2-1.214`.

## RaK 1.2 (1.213)

- Administrace / Správci: přidaný přehled rolí, který přímo v admin-only sekci ukazuje hlavní admin účet `9811`, počet aktivních dalších správců a pravidlo přihlášení účet + heslo.
- Bezpečnost: běžný admin při přímém otevření panelu Správci vidí jasné vysvětlení, že další správce a jejich hesla může měnit jen hlavní admin.
- Smoke guard: `app-usage-smoke-v963.js` hlídá přehled rolí správců, readonly hlášku a admin-only styl.
- Release metadata sjednocená na `RaK 1.2 (1.213)`, technická verze `1.2.213`, cache `v1.2-1.213`.

## RaK 1.2 (1.212)

- Administrace: přidaný admin-only panel `Oprávnění správce`, který ukáže aktivní účet, roli a jestli je administrace opravdu odemčená.
- Předání správy: textový export stavu nově obsahuje aktivní admin účet, roli administrace a stav odemčení.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový stav oprávnění, jeho vložení do admin-only obrazovek a samostatný styl.
- Release metadata sjednocená na `RaK 1.2 (1.212)`, technická verze `1.2.212`, cache `v1.2-1.212`.

## RaK 1.2 (1.211)

- Administrace: přidaná centrální pojistka pro všechny admin klikací akce (`data-admin-action`, admin výběry měsíce/roku a starší `admin-*` menu akce).
- Bezpečnost: veřejné menu po opuštění administrace maže starý admin view mód, takže běžná obrazovka nemůže omylem zdědit admin kontext.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový guard admin akcí, nulování veřejného módu a to, že prázdný mód není brán jako admin home.
- Release metadata sjednocená na `RaK 1.2 (1.211)`, technická verze `1.2.211`, cache `v1.2-1.211`.

## RaK 1.2 (1.210)

- Administrace / Měsíční postup: přidané tlačítko `Stáhnout postup`, které vytvoří jednoduchý textový soubor s pořadím měsíční práce a aktuálním stavem kroků.
- Předání správy: tlačítko `Stáhnout postup` je dostupné i přímo v panelu předání, vedle stažení stavu.
- Smoke guard: `app-usage-smoke-v963.js` hlídá textový export měsíčního postupu, handler, tlačítko a název souboru `RaK_mesicni_postup_`.
- Release metadata sjednocená na `RaK 1.2 (1.210)`, technická verze `1.2.210`, cache `v1.2-1.210`.

## RaK 1.2 (1.209)

- Administrace: přidaný chráněný panel `Měsíční postup`, který novému správci ukáže pořadí práce pro běžný měsíc: načíst online data, zkontrolovat provoz, doplnit volno a absence, připravit rozpis, uložit až po ruční kontrole a ověřit zálohy/export.
- Předání správy: měsíční postup je vložený i do panelu `Předání správy`, aby byl vidět spolu s kontrolou předání.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový admin-only panel, chráněný view, handler, položku v menu a vlastní styly.
- Release metadata sjednocená na `RaK 1.2 (1.209)`, technická verze `1.2.209`, cache `v1.2-1.209`.

## RaK 1.2 (1.208)

- Administrace: odstraněná poslední stará stopa skrytého admin vstupu z karty Kontakt; kontakt už není označený jako tajný admin trigger.
- Admin přihlášení: interní inicializace je pojmenovaná podle přihlášeného účtu, ne podle starého secret odemykání.
- Smoke guard: `app-usage-smoke-v963.js` hlídá, že se nevrátí `data-admin-secret`, `bindAdminSecretUnlock` ani starý `adminSecretBound`.
- Release metadata sjednocená na `RaK 1.2 (1.208)`, technická verze `1.2.208`, cache `v1.2-1.208`.

## RaK 1.2 (1.207)

- Administrace: přidaná chráněná mapa `Kde co upravit`, která novému správci ukáže, ve které admin sekci měnit rozpis, dovolené, volné dny, přesčasy, kantýnu, odkazy, výplatu, správce a servis.
- Mapa nastavení: položky pouze otevírají existující admin sekce a vysvětlují, kde se změna projeví; nic samy neukládají.
- Smoke guard: `app-usage-smoke-v963.js` hlídá novou admin-only mapu nastavení, chráněný pohled, handler a styly.
- Release metadata sjednocená na `RaK 1.2 (1.207)`, technická verze `1.2.207`, cache `v1.2-1.207`.

## RaK 1.2 (1.206)

- Administrace / Předání správy: přidané tlačítko `Stáhnout stav`, které vytvoří textový souhrn aktuálního nastavení, správců, provozu, volna, rozpisu a záloh.
- Export stavu: soubor se skládá lokálně v prohlížeči, nic neukládá do Supabase a slouží jen jako předávací kontrola pro admina.
- Smoke guard: `app-usage-smoke-v963.js` hlídá textový export stavu předání, tlačítko a admin handler.
- Release metadata sjednocená na `RaK 1.2 (1.206)`, technická verze `1.2.206`, cache `v1.2-1.206`.

## RaK 1.2 (1.205)

- Administrace / Příručka správce: přidané tlačítko `Stáhnout příručku`, které vytvoří jednoduchý textový soubor pro předání dalšímu správci.
- Export příručky: soubor se skládá lokálně v prohlížeči, nic nezapisuje do Supabase a běžná část aplikace se nemění.
- Smoke guard: `app-usage-smoke-v963.js` hlídá textový export příručky, tlačítko a admin handler.
- Release metadata sjednocená na `RaK 1.2 (1.205)`, technická verze `1.2.205`, cache `v1.2-1.205`.

## RaK 1.2 (1.204)

- Administrace: přidaná chráněná Příručka správce s krátkými postupy pro nový měsíc, dovolené/volno, přesčasy, odkazy, zálohy a předání dalšímu správci.
- Příručka: všechny položky pouze otevírají existující admin sekce; nic se neukládá bez tlačítka Uložit v konkrétní sekci.
- Smoke guard: `app-usage-smoke-v963.js` hlídá novou admin-only příručku, její chráněný pohled a styly.
- Release metadata sjednocená na `RaK 1.2 (1.204)`, technická verze `1.2.204`, cache `v1.2-1.204`.

## RaK 1.2 (1.203)

- Administrace / Předání správy: přidaná rychlá Kontrola předání se stavem online nastavení, správců, provozu, dovolené/volna, rozpisu a záloh.
- Předání: kontrola jen čte existující admin data a vede do správných admin sekcí; nic sama neukládá a běžná část aplikace se nemění.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nové stavové položky předání a jejich admin-only styly.
- Release metadata sjednocená na `RaK 1.2 (1.203)`, technická verze `1.2.203`, cache `v1.2-1.203`.

## RaK 1.2 (1.202)

- Administrace: přidaný panel Předání správy s krátkým postupem pro provoz, rozpis, veřejnou část a závěrečnou kontrolu.
- Předání: panel používá jen existující admin akce a odkazy, takže běžná aplikace se odsud nemění bez uložení v konkrétní sekci.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový admin-only panel Předání správy a jeho styly.
- Release metadata sjednocená na `RaK 1.2 (1.202)`, technická verze `1.2.202`, cache `v1.2-1.202`.

## RaK 1.2 (1.201)

- Administrace: úvodní rozcestník je nově rozdělený do zabalitelných sekcí Provoz před rozpisem, Rozpisy a předání, Aplikace pro lidi a Kontrola a servis.
- Správa aplikace: jednotlivé admin akce se skládají přes společný helper, aby šlo menu dál rozšiřovat bez ručního přepisování dlouhého seznamu tlačítek.
- Smoke guard: `app-usage-smoke-v963.js` hlídá nový admin-only rozcestník, jeho akce a styly.
- Release metadata sjednocená na `RaK 1.2 (1.201)`, technická verze `1.2.201`, cache `v1.2-1.201`.

## RaK 1.2 (1.200)

- Administrace: přidaná sekce Mimořádné volné dny pro jednorázové svátky, odstávky a další dny bez práce.
- Směny / Výplata / Dashboard: `getSpecialWorkInfo` bere v potaz uložené admin volné dny navíc k vestavěným českým svátkům a dovoleným.
- Supabase: mimořádné volné dny se ukládají jako speciální admin nastavení přes `machine_settings` a zachovávají se při ukládání strojů.
- Release metadata sjednocená na `RaK 1.2 (1.200)`, technická verze `1.2.200`, cache `v1.2-1.200`.

## RaK 1.2 (1.199)

- Administrace / Odkazy: do správy odkazů přidaný Kalendář, včetně Google embed odkazu pro modal v aplikaci.
- Kalendář: iframe už neobsahuje pevně zapsané URL v HTML; při otevření bere uložený admin odkaz a bezpečně ho omezuje na povolené hosty.
- Supabase: kalendářový odkaz se ukládá v existujícím `external_links_settings`, bez změny databázového schématu.
- Release metadata sjednocená na `RaK 1.2 (1.199)`, technická verze `1.2.199`, cache `v1.2-1.199`.

## RaK 1.2 (1.198)

- Administrace: přidaná sekce Výplata pro nastavení výchozího pořadí pracovního dne v měsíci a ručních měsíčních výjimek.
- Home / Výplata: datum další výplaty se počítá z uloženého admin pravidla; bez uložené změny zůstává původní 4. pracovní den.
- Supabase: nastavení výplaty se ukládá jako speciální admin nastavení přes `machine_settings` a zachovává se při ukládání strojů.
- Release metadata sjednocená na `RaK 1.2 (1.198)`, technická verze `1.2.198`, cache `v1.2-1.198`.

## RaK 1.2 (1.197)

- Administrace: přidaná sekce Kontakt aplikace pro správu jména, telefonu a e-mailu zobrazovaných v menu Kontakt.
- Kontakt: veřejná karta Kontakt čte uložené admin nastavení; bez uložené změny zůstávají původní údaje.
- Supabase: kontakt aplikace se ukládá jako speciální admin nastavení přes `machine_settings` a zachovává se při ukládání strojů.
- Release metadata sjednocená na `RaK 1.2 (1.197)`, technická verze `1.2.197`, cache `v1.2-1.197`.

## RaK 1.2 (1.196)

- Administrace: přidaná sekce Odkazy pro správu jídelního lístku, Eportalu a výplatního portálu bez zásahu do souborů aplikace.
- Home: karty Jídelní lístek, Eportal a Výplata používají uložené admin nastavení; bez uložené změny zůstávají původní odkazy a texty.
- Supabase: externí odkazy se ukládají jako speciální admin nastavení přes `machine_settings` a zachovávají se při ukládání strojů.
- Release metadata sjednocená na `RaK 1.2 (1.196)`, technická verze `1.2.196`, cache `v1.2-1.196`.

## RaK 1.2 (1.195)

- Administrace / Rozpisy: přidaná sekce Pravidla generátoru pro úpravu základních lidí, tvrdotového cyklu, TNKS/TPKW cyklu měkké trojice a jejich základních soustruhů.
- Generátor rozpisu: při vytváření nového návrhu používá uložená admin pravidla; bez uložené změny zůstávají původní výchozí hodnoty.
- Supabase: speciální admin nastavení pro přesčasy a pravidla generátoru se ukládají přes kompatibilní `machine_settings`, aby nenarážela na omezené kategorie.
- Release metadata sjednocená na `RaK 1.2 (1.195)`, technická verze `1.2.195`, cache `v1.2-1.195`.

## RaK 1.2 (1.194)

- Administrace: úvodní stránka má nový průvodce správou, který ukazuje stav provozního nastavení, přesčasů, dovolených/odstávek, vybraného rozpisu, záloh a exportu.
- Administrace: položky průvodce vedou přímo do odpovídajících sekcí, aby nový správce nemusel hledat správný postup ručně.
- Release metadata sjednocená na `RaK 1.2 (1.194)`, technická verze `1.2.194`, cache `v1.2-1.194`.

## RaK 1.2 (1.193)

- Administrace / Správci: hlavní admin účet může přidat další admin účty, nastavit jim heslo a zapnout/vypnout jejich přístup.
- Přihlášení: před ověřením admin účtu se načte online seznam správců, aby nově přidaní admini fungovali i na jiném zařízení.
- Supabase: seznam správců se ukládá jako samostatné admin nastavení v `machine_settings` a neukazuje se v běžné tabulce strojů.
- Release metadata sjednocená na `RaK 1.2 (1.193)`, technická verze `1.2.193`, cache `v1.2-1.193`.

## RaK 1.2 (1.192)

- Administrace: vstup je nově navázaný na admin účet `9811`; při přihlášení tohoto účtu se vyžádá heslo a běžné účty zůstávají bez hesla.
- Administrace: staré skryté odemčení přes klikání na spodní menu je odstraněné; admin obrazovky se neotevřou bez odemčeného admin účtu.
- Administrace: hlavní menu je přeskupené na provoz před rozpisem, rozpisy, komunikaci/kontrolu a servis.
- Release metadata sjednocená na `RaK 1.2 (1.192)`, technická verze `1.2.192`, cache `v1.2-1.192`.

## RaK 1.2 (1.191)

- Kantýna / jídelna: veřejný přehled přesčasových nedělí nově ukazuje jen dnešní a budoucí termíny; starší termíny zůstávají uložené, ale v seznamu se nezobrazují.
- Administrace: Přesčasy jsou samostatná položka hlavního admin menu, ne tlačítko uvnitř Rozpisů.
- Administrace / Přesčasy: roční skupiny se tvoří podle skutečně zadaných termínů; základně je vidět aktuální rok a další rok se objeví, jakmile v něm vznikne přesčas.
- Release metadata sjednocená na `RaK 1.2 (1.191)`, technická verze `1.2.191`, cache `v1.2-1.191`.

## RaK 1.2 (1.190)

- Administrace / Kantýna / jídelna: seznam přesčasových nedělí v tabulce ukazuje jen dnešní a budoucí termíny; starší uložené termíny zůstávají zachované při uložení.
- Administrace / Přesčasy: roky jsou dál po skupinách a minulé roky se při otevření panelu zobrazují sbalené; aktuální a budoucí roky zůstávají otevřené.
- Release metadata sjednocená na `RaK 1.2 (1.190)`, technická verze `1.2.190`, cache `v1.2-1.190`.

## RaK 1.2 (1.189)

- Směny / svátky: Velký pátek a Velikonoční pondělí se nově dopočítávají podle Velikonoc pro daný rok, takže odpočet směn i blokování startu směny funguje i po roce 2026.
- Pevné svátky zůstávají podle dne a měsíce; pohyblivé velikonoční svátky už nejsou napevno navázané na datum `3.4.` a `6.4.`.
- Release metadata sjednocená na `RaK 1.2 (1.189)`, technická verze `1.2.189`, cache `v1.2-1.189`.

## RaK 1.2 (1.188)

- Home / Dovolená: počet zbývajících směn D do CZD/Vánoc bere u vytvořených měsíců skutečné řádky rozpisu, takže ručně zrušená směna nebo odstávka v rozpisu sníží počet.
- Pro měsíce bez vytvořeného rozpisu zůstává záloha podle pevného rotačního cyklu směn a svátků.
- Release metadata sjednocená na `RaK 1.2 (1.188)`, technická verze `1.2.188`, cache `v1.2-1.188`.

## RaK 1.2 (1.187)

- Rotace / Rozpisy a Administrace / Rozpisy: absence používají zkratky důvodů, užší sloupec důvodu a stabilní sloupce podle nejdelší souvislé absence.
- Administrace / Rozpisy: u absence stačí zadat datum; směna se při uložení dopočítá z rozpisu a absence se řadí podle data.
- Release metadata sjednocená na `RaK 1.2 (1.187)`, technická verze `1.2.187`, cache `v1.2-1.187`.

## RaK 1.2 (1.186)

- Home / Dovolená: popisek `směna D` nově používá stejný metatextový styl jako `k CZD`, takže sedí velikost, barva, řádkování i mezera pod hodnotou.
- Release metadata sjednocená na `RaK 1.2 (1.186)`, technická verze `1.2.186`, cache `v1.2-1.186`.

## RaK 1.2 (1.185)

- Home / Dovolená: počet směn D má stejnou velikost, váhu a barvu jako počet dní do CZD a obě poloviny mají větší mezeru mezi hodnotou a popiskem.
- Release metadata sjednocená na `RaK 1.2 (1.185)`, technická verze `1.2.185`, cache `v1.2-1.185`.

## RaK 1.2 (1.184)

- Home / Dovolená: počet směn D má stejnou zelenou barvu jako počet dní do CZD a spodní hodnoty jsou posazené výš, aby seděly s ostatními panely.
- Release metadata sjednocená na `RaK 1.2 (1.184)`, technická verze `1.2.184`, cache `v1.2-1.184`.

## RaK 1.2 (1.183)

- Home / Dovolená: karta odpočtu má znovu stejné rozložení jako ostatní panely; nadpis je vedle ikonky nahoře a spodní část je rozdělená na dny vlevo a směny D vpravo.
- Release metadata sjednocená na `RaK 1.2 (1.183)`, technická verze `1.2.183`, cache `v1.2-1.183`.

## RaK 1.2 (1.182)

- Home / Dovolená: opravený výpočet směn D do CZD/Vánoc; po započtení směny se kontrola posouvá až za její konec, takže se nezastaví na první aktivní směně.
- Release metadata sjednocená na `RaK 1.2 (1.182)`, technická verze `1.2.182`, cache `v1.2-1.182`.

## RaK 1.2 (1.181)

- Home / Dovolená: odpočet je rozdělený svislým předělem přibližně na půlku panelu; vlevo zůstává odpočet do CZD/Vánoc a vpravo je počet směn pro směnu D.
- Release metadata sjednocená na `RaK 1.2 (1.181)`, technická verze `1.2.181`, cache `v1.2-1.181`.

## RaK 1.2 (1.180)

- Home / Dovolená: karta odpočtu do CZD/Vánoc/odstávky nově pod hlavním odpočtem ukazuje i počet zbývajících směn pro směnu D, např. `3 směny, směna D`.
- Home / Dovolená: druhý řádek je oddělený jemnou linkou, aby bylo jasné, že jde o samostatný údaj.
- Release metadata sjednocená na `RaK 1.2 (1.180)`, technická verze `1.2.180`, cache `v1.2-1.180`.

## RaK 1.2 (1.179)

- Administrace / Dovolená odstávky: speciální řádky se už neukládají přímým zápisem do `machine_settings`, ale přes kompatibilní RPC payload, aby nepadaly na `permission denied for table machine_settings`.
- O aplikaci: historie verzí má nahoře doplněné krátké souhrny po zhruba 50 verzích včetně aktuálních změn rozpisů, výjimek, záloh a CZD/dovolených.
- Release metadata sjednocená na `RaK 1.2 (1.179)`, technická verze `1.2.179`, cache `v1.2-1.179`.

## RaK 1.2 (1.178)

- Administrace / Dovolená odstávky: uložení už neposílá speciální řádek `VACATION_COUNTDOWN_SETTINGS` do starší RPC funkce pro stroje, takže nepadá na `invalid category`.
- Release metadata sjednocená na `RaK 1.2 (1.178)`, technická verze `1.2.178`, cache `v1.2-1.178`.

## RaK 1.2 (1.177)

- Administrace: přibyl samostatný panel `Dovolená / odstávky` s pojmenovanými obdobími od-do včetně hodin.
- Home / Dovolená: odpočet bere nejbližší nadcházející uložené období; během aktivního období se směna bere jako pracovní volno.
- Online uložení: samostatné admin nastavení dovolené/odstávek se ukládá do `machine_settings` i při starší serverové funkci s omezenými kategoriemi.
- Release metadata sjednocená na `RaK 1.2 (1.177)`, technická verze `1.2.177`, cache `v1.2-1.177`.

## RaK 1.2 (1.176)

- Generátor rozpisu: výběr měsíce teď nabízí aktuální měsíc pro případné přegenerování a zároveň rozsah až po další navazující měsíc za hotovými rozpisy.
- Příklad: v červenci 2026 se nabízí `7/26` a `8/26`; pokud jsou `7/26` i `8/26` hotové, přibude i `9/26`.
- Release metadata sjednocená na `RaK 1.2 (1.176)`, technická verze `1.2.176`, cache `v1.2-1.176`.

## RaK 1.2 (1.175)

- Home / aktuální směna: když na právě běžící směně nikdo nechybí, horní přehled píše `Nikdo nechybí.` místo `chybí: nikdo`.
- Administrace / Export import: XLSX export rozpisu má znovu výběr ze všech měsíců; omezení na navazující měsíc zůstává jen v generátoru rozpisu.
- Release metadata sjednocená na `RaK 1.2 (1.175)`, technická verze `1.2.175`, cache `v1.2-1.175`.

## RaK 1.2 (1.174)

- Rozpisy / Absence: u více dovolených ve stejný den se další osoby zobrazují už jen jako `Jméno` a `Důvod`, bez prázdných opakovaných sloupců `Datum` a `Směna`.
- Generátor rozpisu: výběr měsíce je rozdělený na `Rok` a `Měsíc` a nabízí jen další měsíc po posledním hotovém rozpisu, aby se nepřeskakovalo v návaznosti.
- Release metadata sjednocená na `RaK 1.2 (1.174)`, technická verze `1.2.174`, cache `v1.2-1.174`.

## RaK 1.2 (1.173)

- Generátor rozpisu u hotového měsíce drží nový návrh bokem jako čekající draft a nepřepisuje skutečný rozpis hned při výpočtu.
- `Otevřít rozpis` vloží čekající návrh do editoru jako neuložený pracovní stav; online se zapíše až přes `Uložit rozpis`.
- Náhled výsledku a Excel export generátoru používají čekající návrh, ne původní hotovou rotaci.
- Release metadata sjednocená na `RaK 1.2 (1.173)`, technická verze `1.2.173`, cache `v1.2-1.173`.

## RaK 1.2 (1.172)

- Generátor rozpisu hlídá dvě směny po sobě na nýtovačce přes `TNKS01` i rotující `TPKW01`, protože při půlení jde TPKW01 zároveň na TNKS01.
- Krátká / nerotující neděle zůstává výjimka: když se TNKS01/TPKW01 nepůlí, TPKW01 se pro tohle pravidlo nepočítá jako TNKS01.
- Dorovnávací prohozy TNKS01 používají stejné pravidlo, takže vyrovnání po vygenerování nemá vytvořit zakázanou návaznost.
- Release metadata sjednocená na `RaK 1.2 (1.172)`, technická verze `1.2.172`, cache `v1.2-1.172`.

## RaK 1.2 (1.171)

- Detail žluté výjimky ve veřejném rozpisu jde zavřít křížkem, tlačítkem i kliknutím mimo okno.
- Křížek v okně výjimky je zarovnaný uprostřed svého tlačítka v horní části okna.
- Release metadata sjednocená na `RaK 1.2 (1.171)`, technická verze `1.2.171`, cache `v1.2-1.171`.

## RaK 1.2 (1.170)

- Supabase admin ukládání nastavení nově povoluje kategorii přesčasů rozpisu `rotation_overtime_settings`, takže přidání přesčasu už nekončí chybou `invalid category`.
- Administrace má novou sekci Zálohy rozpisů: umí načíst poslední online zálohy a obnovit vybranou zálohu přes admin PIN; aktuální stav se před obnovou uloží jako další záloha.
- Veřejný rozpis po kliknutí na žlutě označenou výjimku otevře detail výjimky a PNG export rozpisu zvýrazňuje stejné výjimky.
- Datumy přesčasových nedělí v Kantýna / jídelna přijmou i číselný zápis typu `24122026` a převedou ho na `24.12.2026`.
- Release metadata sjednocená na `RaK 1.2 (1.170)`, technická verze `1.2.170`, cache `v1.2-1.170`.

## RaK 1.2 (1.169)

- Admin ukládání rozpisů po uzamčení Supabase používá novou admin RPC cestu a PWA cache se přebíjí na `v1.2-1.169`.
- Denní výjimky v rozpisu po odebrání čekají na online uložení a zobrazí jasný stav uložení.
- Release metadata sjednocená na `RaK 1.2 (1.169)`, technická verze `1.2.169`, cache `v1.2-1.169`.

## RaK 1.2 (1.168)

- Nedělní noční bez přesčasu (příchod na 22 h): počítá se až druhá pauza (02:00), úvodní pauza ve 22:00 se nezapočítává → 7,5 h.
- O aplikaci: doplněn stručný blok historie pro verze 1.150–1.167 (denní výjimky a hodinová statistika).
- Release metadata sjednocená na `RaK 1.2 (1.168)`, technická verze `1.2.168`, cache `v1.2-1.168`.

## RaK 1.2 (1.167)

- Výjimky dne – přesné přestávky: počítají se pevné pauzy 10:00–10:30, 14:00–14:30, 02:00–02:30, 22:00–22:30 (každá 30 min). Do odpracovaných hodin se započítají jen pauzy, které spadají do odpracovaného úseku.
- Platí pro odchod dřív, pozdní příchod i přesun na jiný stroj. Pauza spadající do nepřítomnosti se nepočítá do dovolené ani do druhého stroje.
- Release metadata sjednocená na `RaK 1.2 (1.167)`, technická verze `1.2.167`, cache `v1.2-1.167`.

## RaK 1.2 (1.166)

- Přesun na jiný stroj se dělí poměrně podle času, takže přesun přesně v polovině směny vyjde 50/50 (např. 5,5 h + 5,5 h místo 5 + 6). Pauza se rozloží mezi oba stroje.
- Release metadata sjednocená na `RaK 1.2 (1.166)`, technická verze `1.2.166`, cache `v1.2-1.166`.

## RaK 1.2 (1.165)

- Statistika strojů: výsledky se zobrazují v celých číslech (vnitřně se drží desetiny). Výjimka jsou párové stroje TNKS01/TPKW01 (TNK/W01), kde zůstávají půlky.
- Oprava skloňování: 1 den, 2–4 dny, 5+ dní.
- Release metadata sjednocená na `RaK 1.2 (1.165)`, technická verze `1.2.165`, cache `v1.2-1.165`.

## RaK 1.2 (1.164)

- Statistika – zapojení denních výjimek: přesun na jiný stroj se rozpočítá po hodinách mezi původní a nový stroj; částečný odchod/příchod s důvodem ubere odpracovaný díl a přičte ho do absence.
- Dovolená se v detailu člověka ukazuje jako „X dní Y h" (plné dny dnem, částečné v hodinách; neděle 7,5 h, jinak 11 h).
- Kalírna ven (jméno na soustruhu) se počítá jako soustruh, kalírna k nám (prázdná buňka) se nepočítá, příchod od 22 h zůstává celá 1 na stroji – vychází to z obsazení buňky.
- Release metadata sjednocená na `RaK 1.2 (1.164)`, technická verze `1.2.164`, cache `v1.2-1.164`.

## RaK 1.2 (1.163)

- Přesčasová neděle: každý zapsaný na stroji je automaticky brán jako „na přesčasu". Přes výjimky se jen odškrtnou ti, co jdou až od 22 h (uloží se lehký záznam, jinak žádný).
- Nové tlačítko „Přehled přesčasů" v administraci rozpisu: po nedělích vypíše, kdo je na přesčasu a kdo jde od 22 h.
- Release metadata sjednocená na `RaK 1.2 (1.163)`, technická verze `1.2.163`, cache `v1.2-1.163`.

## RaK 1.2 (1.162)

- Výjimky dne – přesun na stroj: ve výběru jsou teď všechny stroje z Tvrdoty i Měkoty (s označením sekce).
- Čas se zaokrouhluje na dokončené čtvrthodiny (odchod/přesun dolů: 16:01→16:00, 15:29→15:15; pozdní příchod nahoru). Dovolená = okno od zaokrouhleného času do konce směny, odpracováno = hodnota směny − dovolená (pauza padá na odpracovanou část).
- Přesčasová neděle: zaškrtnuté „na přesčasu" = dlouhá směna 11 h; odškrtnuté = příchod na 22 h (7,5 h), počítá se od 22 h jen při odchodu.
- Release metadata sjednocená na `RaK 1.2 (1.162)`, technická verze `1.2.162`, cache `v1.2-1.162`.

## RaK 1.2 (1.161)

- Výjimky dne – neděle a přesčas: nedělní směna se počítá jako 7,5 h (i dovolená v neděli = 7,5 h).
- V okně se v neděli ukáže zaškrtávátko „Je na přesčasu"; zaškrtnuté se směna počítá jako dlouhá (11 h). Předvyplní se podle toho, jestli appka danou nedělní směnu zná jako přesčasovou.
- Release metadata sjednocená na `RaK 1.2 (1.161)`, technická verze `1.2.161`, cache `v1.2-1.161`.

## RaK 1.2 (1.160)

- Výjimky dne – výpočet hodin: směna se počítá jako čistý čas bez pauzy (12h směna = 11 h, 8h/nedělní = 7,5 h). Dovolená/zbytek = hodnota směny − odpracováno, takže pauza se do dovolené nezapočítává.
- Náhled v okně ukazuje hodnotu směny, odpracováno a zbytek (u přesunu hodiny na původním a novém stroji, součet = směna).
- Release metadata sjednocená na `RaK 1.2 (1.160)`, technická verze `1.2.160`, cache `v1.2-1.160`.

## RaK 1.2 (1.159)

- Výjimky dne: zadává se jen čas (odchodu / příchodu / přesunu) a appka sama dopočítá odpracované hodiny i čas na strojích podle směny. Ruční pole hodin a dovolené zrušena.
- Nový typ „Přišel později do práce" se zadáním času příchodu.
- V okně se rovnou ukáže náhled dopočítaných hodin.
- Když je důvodem dovolená / náhradní volno / § / lékař, automaticky se to žlutě propíše do tabulky Absence (od/do daného času).
- Kalírna: odchod na kalírnu se značí na soustruhu (počítá se jako soustruh), kalírna k nám se značí na prázdné buňce (nepočítá se).
- Release metadata sjednocená na `RaK 1.2 (1.159)`, technická verze `1.2.159`, cache `v1.2-1.159`.

## RaK 1.2 (1.158)

- Rozpisy / výjimky dne: zadávání zpřehledněno. Místo malé tužky v buňce je u názvu tabulky (Tvrdota / Měkota) větší tlačítko „Výjimky dne".
- Po zapnutí režimu výjimek stačí klepnout na celou buňku (velký cíl) a otevře se okno; mimo režim se buňky upravují jako dřív.
- Release metadata sjednocená na `RaK 1.2 (1.158)`, technická verze `1.2.158`, cache `v1.2-1.158`.

## RaK 1.2 (1.157)

- Rozpisy / administrace: nové okno na klik do buňky pro zadání výjimky dne (odchod dřív z práce, půl směny / přesun na jiný stroj, odchod na kalírnu, kalírna k nám) – čas, důvod zbytku směny, hodiny, cílový stroj.
- Buňka s výjimkou se v editoru i ve veřejném rozpisu zvýrazní žlutě jako upozornění, že pracovník nebude celou směnu. Jméno zůstává na stroji.
- Data výjimek (`dayMods`) se ukládají u měsíce, normalizace i synchronizace je zachovají. Statistický přepočet (dovolená v hodinách, kalírna, přesun po hodinách) navazuje v dalším kroku.
- Release metadata sjednocená na `RaK 1.2 (1.157)`, technická verze `1.2.157`, cache `v1.2-1.157`.

## RaK 1.2 (1.156)

- Bezpečnost: sjednocená funkce `escapeHtml` na jedinou bezpečnou verzi z `core.js` (escapuje i apostrof `'` a používá `?? ""`).
- Odstraněná slabší duplicitní `escapeHtml` z `rotace.js`, která dříve kvůli pořadí načítání globálně přepisovala bezpečnější verzi.
- Bez funkčních změn v UI ani datech; bump release metadat kvůli zneplatnění cache, aby se oprava dostala na zařízení.
- Release metadata sjednocená na `RaK 1.2 (1.156)`, technická verze `1.2.156`, cache `v1.2-1.156`.

## RaK 1.2 (1.155)

- Hry / Pexeso: opravené zobrazení a merge starých falešných časů typu 5 s.
- Pexeso teď bere za platný výherní čas jen reálný celkový čas hry: 4×4/společné Pexeso minimálně 12 s, 6×6 minimálně 30 s, 8×8 minimálně 60 s.
- Staré lokální/cache záznamy s 5 s se v tabulkách a profilu schovají a po online syncu je může nahradit skutečný čas ze Supabase.
- Při nové výhře Pexesa se posílá i `wins: 1`, aby dokončení bylo vidět i v profilu jako výhra/dokončení.
- Supabase bridge nově odmítne explicitní nereálný Pexeso čas při zápisu, takže se 5s fallback nemá znovu propsat online.
- Supabase DB/policies beze změny; kontrola dat ukázala jen jeden Pexeso záznam `memory_6x6` se score 4918, tj. cca 82 s.
- Release metadata sjednocená na `RaK 1.2 (1.155)`, technická verze `1.2.155`, cache `v1.2-1.155`.

## RaK 1.2 (1.149)

- Hry / Pexeso: opravené ukládání výherního času jako celkový čas hry od startu kola do dokončení.
- Přidaný guard proti nesmyslným časům typu pár vteřin a bezpečné ukládání časového skóre do existující Supabase `game_stats`.
- V Supabase byly smazané zjevně chybné Pexeso rekordy se score `10000` a `5000`, které v UI dělaly falešné párvteřinové časy.
- Supabase DB struktura a policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.149)`, technická verze `1.2.149`, cache `v1.2-1.149`.

## RaK 1.2 (1.148)

- Hry / Lodě online: opravené zbytečné překreslování celé 10×10 tabule při každém online pollu beze změny stavu.
- Poll Lodí je adaptivní: rychlejší během aktivní hry, pomalejší při čekání/přípravě, s blokací překrytých refreshů.
- Tah se po kliknutí vykreslí okamžitě a online save doběhne bez blokování klik handleru.
- Přidané lehčí CSS pro Lodě: contain paint/layout, vypnuté pseudo overlay vrstvy tabule a tvrdší odlehčení animací ve výkonových režimech.
- Release metadata sjednocená na `RaK 1.2 (1.148)`, technická verze `1.2.148`, cache `v1.2-1.148`.

## RaK 1.2 (1.147)

- Administrace / Rozpisy: přidaná ruční výjimka dne pro TNKS01/TPKW01 – rotuje / nerotuje / automaticky podle pravidel.
- Výchozí chování zůstává stejné: mimo běžnou neděli se TNKS01/TPKW01 půlí 0,5 + 0,5, běžná neděle se nepůlí, přesčasová TO neděle se půlí a MO výjimka se nepůlí.
- Ruční volba `Nerotuje / každý +1` má přednost ve statistikách, kontrolní tabulce stroje × jména, generátorových souhrnech i navazujících exportech používajících statistiky.
- Ukládá se do měsíce jako `pressRotationOverrides`, bez změny Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.147)`, technická verze `1.2.147`, cache `v1.2-1.147`.

## RaK 1.2 (1.146)

- Hry / Sudoku: každé spuštění nové hry teď vytvoří čerstvě namíchanou mřížku místo stále stejného pole pro danou obtížnost.
- Sudoku používá bezpečnou náhodnou transformaci šablony: promíchá řádky v blocích, bloky řádků, sloupce ve sloupcových blocích, bloky sloupců i číslice, takže řešení zůstává platné a pole se pokaždé liší.
- Lehká obtížnost Sudoku je zlehčená výrazně větším počtem základních čísel: cílově 50–54 předvyplněných polí podle náhodného rozptylu.
- Přidaný runtime/test guard `sudoku-random-puzzle-v1146`, který hlídá náhodné generování a lehčí easy obtížnost.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.146)`, technická verze `1.2.146`, cache `v1.2-1.146`.

## RaK 1.2 (1.144)

- Hry / Sudoku: opravené ukládání dokončeného Sudoku do profilu a online Top score. Po vyřešení se zapisuje společné `sudoku` i varianta obtížnosti `sudoku_easy/medium/hard`.
- Dohrané Sudoku se počítá jako dokončení/výhra (`wins: 1`) a ukládá se s časem `bestTimeMs/timeMs/elapsedMs`, aby se správně propsalo do profilu hráče i tabule.
- Supabase klient: zvýšen klientský limit `p_points_delta` pro RPC `rak_record_game_stat_delta`, protože časové low-score hry ukládají rekord jako velké zakódované body `POINT_SCALE - čas_ms`; starý limit 5000 mohl Sudoku oříznout tak, že se výsledek nezobrazil.
- Profily hráčů nově dekódují online low-score body zpět na čas, takže Sudoku/Pexeso/Reaction nezobrazují nesmyslné body nebo počet her místo času.
- Formát časů v tabulkách výher sjednocený: časové hry jsou v sekundách, nad minutu jako `min + s`, Reaction Test jediný zůstává v `ms`.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.144)`, technická verze `1.2.144`, cache `v1.2-1.144`.

## RaK 1.2 (1.141)

- Opravené sjednocení herního profilu/ranku mezi mobilem a PC: aktivní účet se nově při syncu doplňuje přímo přes `account_number`, ne jen z leaderboard/top-score limitů.
- Přidaný přímý Supabase read helper `loadGameStatsForAccount(accountNumber)`, který čte všechny statistiky aktivního účtu po reset cutoffu bez změny DB/policies.
- Uložené theme/pozadí profilu se už na novém zařízení nepřepisuje na default jen proto, že rank ještě nebyl stažený; dočasně se vizuálně použije default a po načtení statistik se uložený skin znovu aplikuje, pokud je odemčený.
- Release metadata sjednocená na `RaK 1.2 (1.141)`, technická verze `1.2.141`, cache `v1.2-1.141`.

## RaK 1.2 (1.140)
- Administrace / Export / import / XLSX rozpis pro kopírování: opravený výběr měsíce, aby se nemíchaly stejné měsíce z různých roků.
- Seznam měsíců pro Excel export je teď řazený chronologicky a skupinovaný podle roku přes `optgroup Rok`, takže 2025 a 2026 nejsou v jednom promíchaném seznamu.
- Stejné chronologické řazení používá i sdílený seznam měsíců v administraci, aby návazné výběry nepadaly na abecední/lexikální pořadí.
- Supabase DB/policies, import Excelu, ZIP export a logika rozpisů beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.140)`, technická verze `1.2.140`, cache `v1.2-1.140`.

## RaK 1.2 (1.139)
- Administrace / Export / import: přidaný stejný XLSX export rozpisu jako v generátoru, včetně výběru měsíce a tlačítka `Stáhnout Excel rozpisu`.
- Export používá sdílenou funkci `adminRotationGeneratorDownloadExcel`, takže layout zůstává Tvrdota A:F, Měkota pod ní A:F a Absence od H dál.
- Import Excelu, ZIP export, Supabase DB/policies a online ukládání rozpisu beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.139)`, technická verze `1.2.139`, cache `v1.2-1.139`.

## RaK 1.2 (1.138)

- Administrace / Rozpisy / Generátor: dolaďený XLSX export návrhu pro praktičtější kopírování do měsíční tabulky. Tvrdota zůstává v A:F, Měkota pod ní v A:F a Absence začínají od H.
- Absence v XLSX exportu mají nově jasnější hlavičky: H = datum absence, od I dál dvojice `Jméno` / `Kód`. Počet dvojic se generuje podle měsíce v bezpečném rozsahu 4–8, bez slučovaných buněk.
- Šířky sloupců XLSX exportu se nově staví podle reálné šířky exportovaných dat, takže nezůstávají zbytečné prázdné sloupce navíc a bloky se líp označují/kopírují.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.138)`, technická verze `1.2.138`, cache `v1.2-1.138`.

## RaK 1.2 (1.137)

- Administrace / Rozpisy / Generátor: po vygenerování návrhu přidané tlačítko `Stáhnout Excel`.
- Excel export návrhu vytváří list ve stejném základním rozložení jako Martinova tabulka: vlevo Tvrdota, pod ní Měkota a vpravo Absence podle pracovních dnů, aby šly bloky jednoduše kopírovat do měsíčního Excelu.
- Export využívá stávající XLSX knihovnu z aplikace; bez změny Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.137)`, technická verze `1.2.137`, cache `v1.2-1.137`.

## RaK 1.2 (1.136)

- Generátor rozpisu / návaznost cyklu Synka, Třasáka a Střížka: opravené čtení historie z celého předchozího měsíce. Extra TNKS01 po už dokončeném bloku už neresetuje cyklus zpět na TNKS01.
- Příklad z června: když byli Třasák/Synek/Střížek v závěru měsíce na TNKS01 a blok je hotový, červenec má pokračovat na TPKW01, ne začít znovu TNKS01.
- Návaznost se dál dopočítává chronologicky z předchozích měsíců; poslední den měsíce s absencí nebo Měkotou nemá rozbít pokračování rotace.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.136)`, technická verze `1.2.136`, cache `v1.2-1.136`.

## RaK 1.2 (1.135)

- Generátor rozpisu / Synek, Třasák, Střížek: tahle trojice už nevstupuje do měsíčního ani ročního dorovnání TNKS01. Drží vlastní návazný cyklus `TNKS01 → TPKW01 → TPKW02`.
- Generátor rozpisu: cyklus Synka/Třasáka/Střížka se nově dopočítává z předchozích měsíců, takže navazuje mezi měsíci stejně jako ostatní rotace.
- Generátor rozpisu: po dokončení bloku může vložit pracovní den mezery na Měkotě, když by návaznost udělala v měsíci přílišný náskok.
- Podmínka `stejný pracovník nesmí být na TNKS01 dvě pracovní směny po sobě` zůstává aktivní.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.135)`, technická verze `1.2.135`, cache `v1.2-1.135`.

## RaK 1.2 (1.134)

- Generátor rozpisu / TNKS01: Synek, Střížek a Třasák jsou vyřazení z ročního tie-break dorovnání TNKS01; měsíční vyrovnání pro ně v této verzi ještě zůstalo.
- Přidaná podmínka, že stejný pracovník nesmí být na TNKS01 dvě pracovní směny po sobě.
- Administrace / Rozpisy: odstraněné duplicitní tlačítko `Uložit rozpis` v editoru; zůstalo jedno hlavní tlačítko nahoře.
- Vzhled: odstraněný theme `AMOLED černý` / `amoled-midnight`.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.134)`, technická verze `1.2.134`, cache `v1.2-1.134`.

## RaK 1.2 (1.132)

- Nastavení vzhledu: světlé patternové pozadí z 1.131 jsou předělané tak, aby nebyly tak bílé. Zhruba polovina drží světlejší směr podobný `Světlému cikcaku`, druhá polovina je o něco tmavší a všechny mají výraznější linky/vzory, aby byly na pozadí líp vidět.
- Přidané dva AMOLED theme: `AMOLED modrý` a `AMOLED zelený`.
- Přidaná dvě AMOLED pozadí: `AMOLED mřížka` a `AMOLED pulse`.
- Administrace / Rozpisy / Generátor: když vybereš měsíc, který už má zadané pracovní dny a absence, průvodce si je teď převezme jako předvyplněný základ. Dá se tedy navázat na rozdělaný měsíc místo zadávání od nuly.
- `O aplikaci` nově začíná stručným souhrnem po větších blocích verzí; přidaný aktuální blok `v.1.2 1.30–1.49`.
- Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.132)`, technická verze `1.2.132`, cache `v1.2-1.132`.

## RaK 1.2 (1.130)

- Rozpisy / Absence: tabulka absencí v měsíčním rozpisu nově zobrazuje všechny pracovní dny/směny, i když v daný den nikdo nechybí. Prázdné dny mají v kolonkách jméno/důvod pomlčku, aby byl přehled kompletní.
- Export obrázku rozpisu: tabulka Absence nově také drží všechny pracovní dny/směny včetně dnů bez absence.
- Export obrázku rozpisu: `Roční přehled` i tabulka `Nýtování a úklid [rok]` jsou omezené podle exportovaného měsíce. Export května počítá leden–květen, export srpna leden–srpen, bez ohledu na aktuální datum exportu.
- Generátor rozpisu: dorovnání nýtovačky/TNKS01 nově při výběru bere v úvahu nejen měsíční rozložení, ale i celkové roční počty před generovaným měsícem, aby nedával další nýtovačku člověku, který už je v roce výrazně napřed.
- V Nastavení vzhledu přidaný základní odemčený světlý theme `Světlý hnědý` a základní odemčené pozadí `Světlý cikcak` s bílým podkladem a jemnými úzkými cikcak čárkami.
- Supabase DB/policies beze změny; ukládání rozpisů a přesčasů dál přes stávající mechanismy.
- Release metadata sjednocená na `RaK 1.2 (1.130)`, technická verze `1.2.130`, cache `v1.2-1.130`.

## RaK 1.2 (1.129)

- Administrace / Rozpisy / Přesčasy: doplněný výchozí seznam 12 přesčasů pro rok 2025 podle upřesnění: 12.1., 26.1., 16.2., 2.3., 16.3., 30.3., 5.10., 19.10., 9.11., 23.11., 30.11. a 14.12.2025.
- Přesčasy 2025 se chovají jako výchozí TO/tvrdota, takže TNKS01/TPKW01 se na nich standardně půlí, dokud u konkrétního data nevypneš přepínač TO.
- Přidaná seed/migrační ochrana `ROTATION_OVERTIME_DEFAULT_SEED_VERSION = 129`, aby se nově doplněné defaulty 2025 zobrazily i uživatelům se starším uloženým nastavením, ale po novém uložení se už ručně smazané defaulty nevracely.
- Supabase DB/policies beze změny; ukládání dál přes `ROTATION_OVERTIME_SETTINGS`.
- Release metadata sjednocená na `RaK 1.2 (1.129)`, technická verze `1.2.129`, cache `v1.2-1.129`.

## RaK 1.2 (1.128)

- Administrace / Rozpisy / Přesčasy: filtr směn přebarvený do aktuálního theme/glass stylu aplikace, aby nebyl světlý a hůř čitelný.
- U každého roku v Přesčasech přidaný přehled počtů přesčasů podle směn A/B/C/D. Přehled se přepočítává i při ruční změně data nebo vyčištění řádku.
- Logika TO/MO, statistiky TNKS01/TPKW01, generátor i Supabase DB/policies beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.128)`, technická verze `1.2.128`, cache `v1.2-1.128`.

## RaK 1.2 (1.127)

- V Administraci / Rozpisy / Přesčasy upravený filtr směn: místo `Moje D` jsou čisté volby `Vše`, `A`, `B`, `C`, `D`.
- Filtrování dál jen vizuálně skrývá řádky jiných směn, takže se při uložení nemažou.
- Logika TO/MO a ukládání přes `ROTATION_OVERTIME_SETTINGS` beze změny.
- Release metadata sjednocená na `RaK 1.2 (1.127)`, technická verze `1.2.127`, cache `v1.2-1.127`.

## RaK 1.2 (1.126)

- Administrace / Rozpisy / Přesčasy: přidaný automatický sloupec `Směna`, který z data přesčasu dopočítá směnu podle rotačního cyklu.
- Přidaný filtr přesčasů podle směny: `Vše`, `Moje D`, `A`, `B`, `C`; filtr jen vizuálně skrývá řádky, takže uložené přesčasy jiných směn se při ukládání neztratí.
- U ručně zadávaného data se badge směny přepočítá průběžně, bez ručního vyplňování směny.
- Logika `TO` zůstává stejná: zapnuto = tvrdota a půlení TNKS01/TPKW01, vypnuto = MO bez půlení.
- Release metadata sjednocená na `RaK 1.2 (1.126)`, technická verze `1.2.126`, cache `v1.2-1.126`.

## RaK 1.2 (1.125)

- Administrace / Rozpisy: přidané tlačítko `Přesčasy` pro samostatnou správu přesčasových nedělí podle roků.
- U každého přesčasu je přepínač `TO`: zapnuto = přesčas jde na tvrdotu a TNKS01/TPKW01 se půlí 0,5 + 0,5; vypnuto = přesčas nejde na tvrdotu a každý má +1 na zapsaném stroji.
- Přesčasy se ukládají přes stávající machine settings řádek `ROTATION_OVERTIME_SETTINGS`, takže není potřeba měnit Supabase DB ani policies.
- Statistiky, generátor i kontrolní přehled používají nově dynamické nastavení přesčasů; výchozí stav dál obsahuje 1.3.2026 jako `TO` vypnuto / jen MO.
- Release metadata sjednocená na `RaK 1.2 (1.125)`, technická verze `1.2.125`, cache `v1.2-1.125`.

## RaK 1.2 (1.118)

- Administrace/Rozpisy: odstraněné duplicitní tlačítko `OK, odeslat`, protože dělalo stejnou akci jako `Uložit rozpis` a mátlo to.
- Editor rozpisu i návrh z generátoru používají jako jedinou finální akci `Uložit rozpis`; v náhledu generátoru zůstává jen `Otevřít rozpis`.
- Přidaný contract `RAK_ROTATION_SAVE_BUTTON_CONTRACT_V1118` a guard v `npm run test:app-usage`, aby se duplicitní tlačítko nevrátilo.
- Release metadata sjednocená na `RaK 1.2 (1.118)`, technická verze `1.2.118`, cache `v1.2-1.118`.

## RaK 1.2 (1.117)

- Generátor rozpisů: zesílené vyrovnání nýtovačky/TNKS01 podle společného pravidla TNKS01/TPKW01 = 0,5 + 0,5, aby nevznikal stav, kdy má někdo 1,5 a někdo 0.
- Generátor rozpisů: přidané dorovnání poměru MFKF/MSKC, aby člověk nebyl jen na frézkách a jiný jen na soustruhách, pokud existuje rozumný prohoz ve stejném dni.
- Kontrolní přehled po vygenerování je otočený: jména jsou v řádcích, stroje ve sloupcích. Přidané souhrnné sloupce TO a MO.
- Přidaný contract `RAK_ROTATION_GENERATOR_RULES_V1116` a guardy v `npm run test:app-usage`.
- Release metadata sjednocená na `RaK 1.2 (1.117)`, technická verze `1.2.117`, cache `v1.2-1.117`.

## RaK 1.2 (1.115)

- Generátor rozpisu upravený víc podle reálného Martinova postupu: nejdřív návazně rozepíše lidi z Tvrdoty podle toho, kde skončili v minulých měsících, potom řeší základ Měkoty, výměny, absence a až nakonec vyrovnávání.
- Tvrdotní rotace nově používá pořadí `TBKR01 → TNKS01 → TBKR07 → TPKW01 → TPKW02` a drží návaznost přes `previousHardMachine` / `hardCycleCursor`.
- Když Synek/Třasák/Střížek z Měkoty jdou na Tvrdotu, člověk vytlačený z Tvrdoty jde ten den na Měkotu, přednostně na frézky.
- Špadrna a Novotný jsou v generátoru výslovně vedení jako vyrovnávací lidé pro Tvrdotu a zbytek dní spíš pro Měkotu/frézky.
- Přidaný contract `RAK_ROTATION_GENERATOR_RULES_V1115` a test guard pro lidský postup generátoru.
- Release metadata sjednocená na `RaK 1.2 (1.115)`, technická verze `1.2.115`, cache `v1.2-1.115`.

## RaK 1.2 (1.114)

- Generátor rozpisu: Synek/Třasák/Střížek se v 3denním bloku Měkoty na Tvrdotu nově přeskupují podle dostupnosti. Když je někdo dostupný jen první dny a potom má absenci, má jít na Tvrdotu dřív, aby se tvrdotě nevyhnul.
- Generátor rozpisu: přidané vyrovnání samostatných frézek. Samostatná obsluha se počítá jako `MFKF10` s prázdnou `MFKF06` a po vygenerování se prohazuje tak, aby někdo nebyl sám na frézkách opakovaně a jiný vůbec.
- Výsledek generátoru nově vrací `soloMillBalanceSwaps` a pravidla jsou označená jako `1.114`.
- `npm run test:app-usage` hlídá dostupnostní prioritu Měkoty na Tvrdotě i vyrovnání samostatných frézek.
- Release metadata sjednocená na `RaK 1.2 (1.114)`, technická verze `1.2.114`, cache `v1.2-1.114`.

## RaK 1.2 (1.113)

- Generátor rozpisu: kontrolní tabulka stroje × jména teď počítá TNKS01/TPKW01 podle reálného střídání jako 0,5 + 0,5 mimo běžnou neděli; běžná neděle ranní/noční zůstává jako celá směna na zapsaném stroji, přesčasová neděle se střídá.
- Generátor rozpisu: Synek, Třasák a Střížek chodí z Měkoty na Tvrdotu jen na TNKS01/TPKW01/TPKW02 po blocích 3 pracovních dnů na stejný stroj; při absenci se pořadí v bloku přeskupí, aby se tomu člověk nevyhnul.
- Generátor rozpisu: základní soustruhy Měkoty jsou Synek MSKC04, Střížek MSKC03 a Třasák MSKC01, pokud jsou dostupní a nejsou zrovna na Tvrdotě.
- Průvodce generátorem po vygenerování ukazuje náhled celého rozpisu Tvrdota/Měkota a umožňuje návrat na měsíc, dny nebo absence bez naklikání od začátku.
- Přidaný contract `RAK_ROTATION_GENERATOR_RULES_V1113` a testy pro 0,5 přehled, 3denní bloky Měkoty, základní soustruhy a náhled celého rozpisu.
- Release metadata sjednocená na `RaK 1.2 (1.113)`, technická verze `1.2.113`, cache `v1.2-1.113`.

## RaK 1.2 (1.112)

- Generátor rozpisu: výběr měsíce je teď řazený podle roku/měsíce a seskupený podle roku, aby se nepletly měsíce z 2025 a 2026.
- Generátor rozpisu: po vygenerování běží vyrovnání `TNKS01` / nýtovačky. Když někdo vyjde na TNKS01 víckrát a někdo v měsíci vůbec, generátor se pokusí prohodit člověka na TNKS01 s člověkem z tvrdoty dočasně napsaným na Měkotě.
- Přidaný contract `RAK_ROTATION_GENERATOR_MONTH_BALANCE_CONTRACT_V1112` a browser/app-usage guard pro řazení měsíců a rovnoměrnější rozdělení TNKS01.
- Release metadata sjednocená na `RaK 1.2 (1.112)`, technická verze `1.2.112`, cache `v1.2-1.112`.

## RaK 1.2 (1.111)

- Administrace / Rozpisy / generátor: opravené finální `Vygenerovat rozpis` z průvodce, které ve wizard DOMu omylem četlo prázdný editor a tím vytvořilo prázdný návrh / nulový přehled stroje × jména.
- Generátor teď čte `readAdminRotationFromDom` jen v reálném editoru `#adminRotationEditor`; v průvodci používá připravený měsíc ze stavu aplikace.
- Browser smoke nově reálně kliká na `Vygenerovat rozpis` v průvodci a hlídá, že výsledný návrh i kontrolní tabulka stroje × jména mají nenulové hodnoty.
- Release metadata sjednocená na `RaK 1.2 (1.111)`, technická verze `1.2.111`, cache `v1.2-1.111`.

## RaK 1.2 (1.109)

- Administrace / Rozpisy / Generátor: opraveno přidávání další absence ve stejný den. Kliknutí na `+ Přidat jméno` už nemaže vyplněná jména ani kódy v kroku Absence.
- Sběr absencí v průvodci teď používá pracovní dny uložené ve stavu průvodce, protože v kroku Absence už v DOMu nejsou pole z kroku Dny.
- Během editace se zachovávají i prázdné řádky absencí; ignorují se až při přípravě poznámek pro generátor.
- `npm run test:app-usage` a `npm run test:browser-smoke` nově hlídají, že přidání druhého jména ve stejný den zachová už vyplněnou absenci.
- Release metadata sjednocená na `RaK 1.2 (1.109)`, technická verze `1.2.109`, cache `v1.2-1.109`.

## RaK 1.2 (1.108)

- Administrace / Rozpisy: mini přehled Tvrdoty už nezkracuje názvy strojů o první `T`, takže `TNKS01`, `TBKR07`, `TPKW01`, `TPKW02`, `TBKR01` zůstávají celé.
- Administrace / Rozpisy / Absence: přidané tlačítko `+ Přidat další absenci`, aby šlo zadat víc lidí bez ručního boje s jedním řádkem.
- `Vygenerovat návrh` nově otevírá průvodce: volba měsíce, kontrola pracovních dnů, mazání dnů křížkem, přidání dne přes `+`, zadání absencí pro dny a až potom vygenerování návrhu.
- Po vygenerování návrhu se ukáže soukromý kontrolní přehled `stroje × jména`, kde je vidět, kolikrát kdo v daném měsíci vychází na jednotlivé stroje.
- Generátor dál ukládá jen lokální návrh; online uložení zůstává až po ručním kliknutí na `Uložit rozpis`.
- Release metadata sjednocená na `RaK 1.2 (1.108)`, technická verze `1.2.108`, cache `v1.2-1.108`.

## RaK 1.2 (1.107)

- Administrace / Rozpisy: generátor návrhu teď počítá podle pravidel Měkota/Tvrdota místo čistého historického doplnění.
- Před generováním se počítá s tím, že nejdřív doplníš absence a zkontroluješ dny měsíce; generátor čte rozepsané absence přímo z editoru před výpočtem.
- Pravidla generátoru: Střížek, Synek, Třasák, Špadrna a Novotný jsou prioritně Měkota; ostatní zpravidla Tvrdota.
- Měkota lidé se střídají na tvrdotních strojích TNKS01 / TPKW01 / TPKW02; tvrdota drží cyklus TNKS01 / TBKR07 / TPKW01 / TPKW02 / TBKR01.
- Pravidlo absencí: kdykoliv je na frézkách jen jeden člověk, MFKF06 se píše jako neobsazená a člověk na MFKF10 reálně hlídá obě frézky.
- Při dvou absencích generátor nechává MFKF06 i MSKC01 prázdné: jeden člověk na frézkách, dva lidé na soustruhách.
- Generátor umí vynechat den označený v absencích jako svátek / odstávka / bez směny.
- `npm run test:app-usage` a `npm run test:browser-smoke` hlídají pravidlový generátor v1.107 včetně prázdné MFKF06 a MSKC01 při dvou absencích.
- Release metadata sjednocená na `RaK 1.2 (1.107)`, technická verze `1.2.107`, cache `v1.2-1.107`.

## RaK 1.2 (1.106)

- Administrace / Rozpisy: přidané tlačítko `Vygenerovat návrh`, které po zvolení měsíce vytvoří první návrh rozpisu podle historicky vyplněných rotací.
- Generátor vychází z předchozích měsíců, preferuje loňský stejný měsíc jako vzor, hlídá jedno jméno nejvýš jednou v jednom dni, respektuje absence v daný den a snaží se držet historické vazby lidí na stroje.
- Návrh se uloží jen lokálně do rozepsaného rozpisu; online se odešle až po ruční kontrole a kliknutí na `Uložit rozpis`. Obsazený měsíc se před přepsáním ptá na potvrzení.
- Přidaný guard `RAK_ROTATION_GENERATOR_CONTRACT_V1106`, aby generátor zůstal v Administraci/Rozpisech, chránil existující data a neukládal online bez ručního potvrzení.
- Release metadata sjednocená na `RaK 1.2 (1.106)`, technická verze `1.2.106`, cache `v1.2-1.106`.

## RaK 1.2 (1.105)

- Rotace: prázdný stav u přehledu příští směny používá stejnou přirozenou větu jako Dashboard — `Nikdo nebude chybět.`
- Nastavení vzhledu: opravená migrace chybějícího profilového pozadí po aktualizaci. Když profil ještě nemá `uiSettings.backgroundId`, použije se uložené lokální pozadí místo okamžitého návratu na základní `ios-mesh`.
- Přidané guardy `RAK_ROTACE_EMPTY_ABSENCE_TEXT_CONTRACT_V1105` a `RAK_APPEARANCE_UPDATE_PERSISTENCE_CONTRACT_V1105`, aby se prázdný stav Rotace ani pozadí po update nevrátily zpět.
- Release metadata sjednocená na `RaK 1.2 (1.105)`, technická verze `1.2.105`, cache `v1.2-1.105`.

## RaK 1.2 (1.104)

- Přidaný reálný browser smoke test `npm run test:browser-smoke` přes lokální Chromium/CDP.
- Test spouští appku v lokálním Chromiu přes CDP; kvůli policy blokaci localhost/file v sandboxu používá inline `about:blank` načtení celé appky a projíždí mobilní viewporty iPhone 13/14 Pro Max, Samsung A15 / běžný Android a úzký mobil 360×800.
- Browser smoke ověřuje boot aplikace, verzi, spodní navigaci, Dashboard karty, Rotace export canvas, výšku voleb v Brusech proti Frézky presetům, Hry, Menu/Více a pevné pozadí.
- Browser smoke zároveň odhalil, že volné indexy Brusy v reálném layoutu zůstávaly na 48 px; doplněný pozdní selector je dorovnal na 58 px stejně jako ostatní volby a Frézky presety.
- Přidaný `RAK_BROWSER_SMOKE_CONTRACT_V1103` a `npm run test:app-usage` hlídá, že browser smoke test zůstává součástí balíčku i release kontrol.
- Release metadata sjednocená na `RaK 1.2 (1.104)`, technická verze `1.2.104`, cache `v1.2-1.104`.

## RaK 1.2 (1.102)

- Rotace / volba jmen: delší jména v klikacích políčkách se na užších displejích líp vejdou díky menšímu adaptivnímu písmu, povolenému zalomení a zrušení ořezávání textu.
- Statistiky / volba jmen: stejné fit pravidlo je přidané i pro jmenné dlaždice ve Statistikách, bez změny výpočtů nebo logiky výběru.
- Přidaný contract `RAK_NAME_CHOICE_FIT_CONTRACT_V1102` a guard v `npm run test:app-usage`, aby se jména nevrátila k ořezávání/ellipsis.
- Bez zásahu do spodní lišty, Dashboardu, výpočtů, exportu Rozpisů, her nebo Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.102)`, technická verze `1.2.102`, cache `v1.2-1.102`.

## RaK 1.2 (1.101)

- Kalkulačky / Výpočet kusů / Brusy: volby `TBKR01`, `TBKR07`, `AD`, `AE`, `AH`, `AD volné` a `AE volné` jsou dorovnané velikostí na preset tlačítka z Korekce / Frézky.
- Pozadí celé appky je pevně ukotvené vůči viewportu: při scrollování se hýbe obsah nad pozadím, ne pozadí samotné, aby glass panely a ikonky působily přirozeněji.
- Přidané contracty `RAK_BRUSY_CHOICE_SIZE_CONTRACT_V1101` a `RAK_FIXED_APP_BACKGROUND_CONTRACT_V1101`.
- `npm run test:app-usage` hlídá sjednocenou velikost voleb Brusy a pevné pozadí celé appky.
- Browser smoke test z plánovaného kroku byl odložený, protože do buildu šly konkrétní UI úpravy.
- Release metadata sjednocená na `RaK 1.2 (1.101)`, technická verze `1.2.101`, cache `v1.2-1.101`.

## RaK 1.2 (1.100)

- Stabilizační uzavření série Dashboard CSS guardů: přidaný `RAK_DASHBOARD_CSS_GUARD_SERIES_CONTRACT_V1100`, který označuje guard sérii 1.90–1.100 jako uzavřenou.
- `npm run test:app-usage` nově hlídá kompletní řetěz Dashboard CSS pojistek od legacy inventury přes active owner registry až po release metadata guard.
- `styles-dashboard-polish.css` má novou dokumentační poznámku `Dashboard CSS guard series complete v1.100`, aby bylo jasné, že další Dashboard práce už má být konkrétní funkční/vizuální požadavek, ne další cleanup-only guard.
- Bez vizuální změny a bez zásahu do Dashboardu, spodní lišty, exportu Rozpisů, her nebo Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.100)`, technická verze `1.2.100`, cache `v1.2-1.100`.

## RaK 1.2 (1.99)

- Release metadata guard: přidaný `RAK_RELEASE_METADATA_CONTRACT_V199`, který drží pohromadě display verzi, package semver, cache verzi, realtime kanál, changelog a service worker metadata.
- `npm run test:app-usage` nově hlídá, že aktivní release soubory neobsahují staré build fragmenty z předchozí verze a že `APP_VERSION`, `package.json`, `sw.js`, `supabase-bridge.js`, `export.js` a `CHANGELOG.md` ukazují na stejný build.
- Bez vizuální změny a bez zásahu do Dashboardu, spodní lišty, exportu Rozpisů, her nebo Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.99)`, technická verze `1.2.99`, cache `v1.2-1.99`.

## RaK 1.2 (1.98)

- Dashboard CSS cleanup bez vizuální změny: přidaný `Dashboard release isolation guard v1.98`, který hlídá, že Dashboard vrstvy nezačnou obsahovat export Rozpisů ani herní CSS/selektory.
- `npm run test:app-usage` nově kontroluje chráněné markery exportu Rozpisů (`ROTATION_EXPORT_GLASS_THEME_V193`, glass helpery a stažení PNG) i herních CSS vrstev (`#games .gameBoard`, 2048, Had a Flappy Car board).
- `styles-dashboard-polish.css` má doplněnou dokumentační poznámku, že export Rozpisů a herní styly nepatří do Dashboard cleanup vrstev.
- Release metadata sjednocená na `RaK 1.2 (1.98)`, technická verze `1.2.98`, cache `v1.2-1.98`.

## RaK 1.2 (1.97)

- Dashboard CSS cleanup bez vizuální změny: přidaný `Dashboard scope guard v1.97`, který hlídá, že dashboard-fit/polish vrstvy nesahají mimo Dashboard scope.
- `npm run test:app-usage` nově kontroluje, že Dashboard CSS vrstvy neupravují spodní lištu, menu, admin přehled připojení ani obecné menu polish selektory.
- `styles-dashboard-polish.css` má doplněnou dokumentační poznámku, že spodní lišta, menu a admin přehled patří do vlastních vrstev, ne do Dashboard vrstev.
- Release metadata sjednocená na `RaK 1.2 (1.97)`, technická verze `1.2.97`, cache `v1.2-1.97`.

## RaK 1.2 (1.96)

- Dashboard CSS cleanup bez vizuální změny: přidaný `Dashboard no-new-hotfix lock v1.96` pro `styles-overrides.css`.
- `npm run test:app-usage` nově hlídá počet a SHA-256 podpis Dashboard selektorů ve `styles-overrides.css`, aby se tam omylem nevracely nové vizuální Dashboard hotfixy.
- Aktivní Dashboard změny mají dál patřit jen do `styles-dashboard-fit.css` / `styles-dashboard-polish.css`; `styles-overrides.css` zůstává historická inventura starých přepisů.
- Release metadata sjednocená na `RaK 1.2 (1.96)`, technická verze `1.2.96`, cache `v1.2-1.96`.

## RaK 1.2 (1.95)

- Dashboard CSS cleanup bez vizuální změny: zpřesněný audit rozdílu mezi legacy inventurou ve `styles-overrides.css` a aktivními Dashboard vlastníky v `styles-dashboard-fit.css` / `styles-dashboard-polish.css`.
- `styles-overrides.css` má nově popsaný `Dashboard legacy-only inventory`, aby bylo jasné, že staré Dashboard hotfixy v téhle vrstvě jsou jen historická stopa.
- `styles-dashboard-polish.css` má nově `Dashboard active owner registry`, kde jsou pojmenované hlavní aktivní selektory Dashboardu.
- `npm run test:app-usage` nově hlídá, že legacy-only selektory a active owner selektory nejsou smíchané dohromady a že aktivní vlastníci zůstávají v povolených dashboard vrstvách.
- Release metadata sjednocená na `RaK 1.2 (1.95)`, technická verze `1.2.95`, cache `v1.2-1.95`.

## RaK 1.2 (1.94)

- Dashboard CSS cleanup bez vizuální změny: přidaný `Dashboard CSS layer order contract v1.94`.
- `npm run test:app-usage` nově hlídá přesné pořadí lokálních CSS vrstev, aby se mezi `styles-overrides.css`, `styles-dashboard-fit.css` a finální `styles-dashboard-polish.css` omylem nevložila nová vítězná Dashboard vrstva.
- Guard zároveň kontroluje dokumentační poznámku přímo ve `styles-dashboard-polish.css`, takže je z kódu jasné, proč musí zůstat poslední lokální CSS vrstvou.
- Bez změny vzhledu Dashboardu, bez změny spodní lišty a bez zásahu do Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.94)`, technická verze `1.2.94`, cache `v1.2-1.94`.

## RaK 1.2 (1.93)

- Export PNG Rozpisů je upravený víc do iOS glass stylu: jemnější modro-bílé pozadí, měkčí stíny, průsvitné panely a lehčí tabulkové výplně.
- Panely `Tvrdota`, `Měkota` a `Absence` teď používají stejný modrý gradient hlavičky jako `Měsíční přehled`, aby export působil jednotně.
- Export dostal sdílený `ROTATION_EXPORT_GLASS_THEME_V193` contract a helpery pro glass shell/title bar, takže se vzhled drží na jednom místě a nebude se znovu rozjíždět po částech.
- `npm run test:app-usage` nově hlídá i glass export contract, sdílený title bar a to, že se do exportu nevrací staré jednobarevné tmavé headery.
- Release metadata sjednocená na `RaK 1.2 (1.93)`, technická verze `1.2.93`, cache `v1.2-1.93`.

## RaK 1.2 (1.92)

- Dashboard CSS cleanup bez vizuální změny: přidaný malý `no visual owner drift` guard pro aktivní Dashboard selektory.
- `npm run test:app-usage` nově hlídá, že poslední lokální CSS vlastník ručně laděných Dashboard pravidel zůstává jen ve `styles-dashboard-fit.css` nebo `styles-dashboard-polish.css`.
- Test zároveň potvrzuje, že `styles-dashboard-polish.css` zůstává poslední lokální CSS vrstva a že Dashboard CSS vrstvy nesahají na spodní lištu.
- Release metadata sjednocená na `RaK 1.2 (1.92)`, technická verze `1.2.92`, cache `v1.2-1.92`.

## RaK 1.2 (1.91)

- Dashboard CSS cleanup bez vizuální změny: rozšířená inventura bezpečně přebitých legacy selektorů ve `styles-overrides.css`.
- Přidaní další kandidáti s jasným pozdějším vlastníkem: ikonky Dashboard panelů, druhý řádek hero panelu, hero pill a konkrétní tečky Kantýna/Jídelna.
- `npm run test:app-usage` rozšířený o guard, že aktivní vlastníci zůstávají ve `styles-dashboard-fit.css` / `styles-dashboard-polish.css` a že cleanup zůstává bez mazání naslepo.
- Release metadata sjednocená na `RaK 1.2 (1.91)`, technická verze `1.2.91`, cache `v1.2-1.91`.

## RaK 1.2 (1.90)

- Dashboard CSS cleanup: označené první prokazatelně přebité legacy Dashboard selektory jako inventura, bez mazání a bez vizuální změny.
- Aktivní vlastníci Dashboardu zůstávají v `styles-dashboard-fit.css` a `styles-dashboard-polish.css`.
- `npm run test:app-usage` rozšířený o guard, aby se nové Dashboard hotfixy nepřidávaly zpět do staré overrides vrstvy bez ověření.
- Release metadata sjednocená na `RaK 1.2 (1.90)`, technická verze `1.2.90`, cache `v1.2-1.90`.

## RaK 1.2 (1.89)

- Appearance/theme audit: přidaný `RAK_APPEARANCE_READABILITY_CONTRACT_V189`, který hlídá čitelnost odemykaných theme a pozadí na Dashboardu, v Přehledu připojení, Nastavení vzhledu a herních žebříčcích.
- Contract drží povinné theme proměnné, tmavý background základ pro glass panely a minimální kontrast `--soft` / `--muted` proti `--bg`.
- `npm run test:app-usage` rozšířený o statickou kontrolu kontrastu theme a tmavosti `--rakBgBase` u všech pozadí.
- Release metadata sjednocená na `RaK 1.2 (1.89)`, technická verze `1.2.89`, cache `v1.2-1.89`.

## RaK 1.2 (1.88)

- Administrace → Přehled připojení: doplněný silnější avatar contract pro dvoupísmenné iniciály, aby zůstaly přesně uprostřed ikonky i na malých mobilech.
- CSS už výslovně hlídá, že avatar nesmí zdědit sloupcové řazení textového wrapperu ani obecné `summary span` pravidlo.
- `npm run test:app-usage` rozšířený o guard proti návratu obecného `#menu .adminUsageSummary span` pravidla, které dřív umělo rozhodit centrování avataru.
- Release metadata sjednocená na `RaK 1.2 (1.88)`, technická verze `1.2.88`, cache `v1.2-1.88`.

## RaK 1.2 (1.87)

- Export PNG Rozpisů: zjednodušený `Měsíční přehled` je uzamčený contractem `ROTATION_EXPORT_MONTH_SUMMARY_LABELS_V187` na 4 řádky — `Směn celkem`, `Ranní směny`, `Noční směny`, `Obsazenost`.
- Popisek prvního řádku sjednocený na `Směn celkem`, aby export zněl obecně a přirozeně.
- `npm run test:app-usage` hlídá, že měsíční přehled vzniká z contract labelů a že se nevrátí staré podrobné položky.
- Release metadata sjednocená na `RaK 1.2 (1.87)`, technická verze `1.2.87`, cache `v1.2-1.87`.

## RaK 1.2 (1.86)

- Export PNG Rozpisů: Měsíční přehled je zjednodušený jen na to hlavní — počet směn, ranní směny, noční směny a obsazenost.
- Z pravého souhrnu zmizely detailní položky a vysvětlivka, takže obrázek působí čistěji a je rychlejší na přečtení.
- `npm run test:app-usage` upravený tak, aby hlídal jednoduchý obsah Měsíčního přehledu a nevracel zpátky staré detailní položky.
- Release metadata sjednocená na `RaK 1.2 (1.86)`, technická verze `1.2.86`, cache `v1.2-1.86`.

## RaK 1.2 (1.85)

- Export PNG Rozpisů: Měsíční přehled má sdílený výpočet výšky karty, takže výška canvasu odpovídá skutečně vykreslenému souhrnu.
- Přidaná bezpečná mezera před footerem, aby se pravý sloupec s Absencemi a Měsíčním přehledem nepřiblížil k poznámce vpravo dole ani u měsíců s delším seznamem absencí.
- `npm run test:app-usage` rozšířený o guard pro výpočet výšky Měsíčního přehledu a footer safe gap.
- Release metadata sjednocená na `RaK 1.2 (1.86)`, technická verze `1.2.86`, cache `v1.2-1.86`.

## RaK 1.2 (1.84)

- Export PNG Rozpisů: Měsíční přehled dostal krátkou vysvětlivku přímo do karty, aby bylo jasné, že `Plán` je obsazení z rozpisu a `Po absencích` je plán mínus absence směn.
- Layout exportu počítá i s výškou vysvětlivky, takže se footer nepřekryje se souhrnem.
- `npm run test:app-usage` rozšířený o guard, že vysvětlivka zůstává v exportní kartě a že plán/po absencích zůstávají oddělené.
- Release metadata sjednocená na `RaK 1.2 (1.84)`, technická verze `1.2.84`, cache `v1.2-1.84`.

## RaK 1.2 (1.83)

- Export PNG Rozpisů: měsíční přehled je rozšířený o oddělenou plánovanou obsazenost a obsazenost po absencích.
- Přehled nově ukazuje plán obsazeno/volno, plán obsazenost, po absencích obsazeno/volno, obsazenost měsíce, absence záznamů a absence směn.
- Karta měsíčního přehledu má kompaktnější řádky, aby se delší souhrn vešel vedle Absencí bez zbytečného nafukování obrázku.
- `npm run test:app-usage` rozšířený o guard pro oddělení plánované a výsledné obsazenosti v exportním přehledu.
- Release metadata sjednocená na `RaK 1.2 (1.83)`, technická verze `1.2.83`, cache `v1.2-1.83`.

## RaK 1.2 (1.82)

- Administrace → Přehled připojení: opravené centrování iniciál v avatar ikonách, textová část má vlastní wrapper a dvoupísmenné iniciály sedí uprostřed ikonky.
- Export PNG Rozpisů: přidaný nový blok `Měsíční přehled` pod tabulku Absence. Ukazuje směny do práce, ranní/noční směny, dny se směnou, místa celkem, obsazená/volná místa, měsíční obsazenost a absence směn.
- `npm run test:app-usage` rozšířený o guard pro centrovaný avatar Přehledu připojení a pro nový měsíční přehled v exportu Rozpisů.
- Release metadata sjednocená na `RaK 1.2 (1.82)`, technická verze `1.2.82`, cache `v1.2-1.82`.

## RaK 1.2 (1.81)

- Appearance systém: přidaný interní reward contract pro budoucí theme a pozadí, aby nové skiny nebyly jen podobné přebarvené varianty.
- Contract drží pravidlo, že vždy dostupný je jen základní theme a základní pozadí, výrazné skiny se mají odemykat přes hry, achievementy nebo rank.
- `npm run test:app-usage` rozšířený o guard pro appearance contract, vyřazené podobné ID a postupné odemykání.
- Release metadata sjednocená na `RaK 1.2 (1.81)`, technická verze `1.2.81`, cache `v1.2-1.81`.

## RaK 1.2 (1.80)

- Dashboard: vrchní směnový panel je vyšší cca o 10 %, běžné panely a spodní lišta beze změny.
- Theme/pozadí: vyřazené nejpodobnější nové varianty, ponechané výrazné kusy jsou znovu postupně odemykané rankem nebo achievementy.
- `npm run test:app-usage` rozšířený o guard pro 1.80 hero height a appearance reward contract.
- Release metadata sjednocená na `RaK 1.2 (1.80)`, technická verze `1.2.80`, cache `v1.2-1.80`.

## 1.2 (1.79)

## RaK 1.2 (1.79)
- Dashboard CSS stabilizace bez viditelného redesignu: doplněný viewport stack contract guard pro ručně laděné rozměry 360×800, 390×844, 428×926, 430×932 a desktop základ.
- `npm run test:app-usage` rozšířený o kontrolu, že jednotlivé viewport stacky mají pořád pozdní vlastníky ve `styles-dashboard-fit.css` / `styles-dashboard-polish.css` a že 1.79 guard zůstává až za 1.77 výškovou vrstvou.
- Release metadata sjednocená na `RaK 1.2 (1.79)`, technická verze `1.2.79`, cache `v1.2-1.79`.
- Bez zásahu do Supabase DB/policies, spodní lišty, online her, exportu Rozpisů a výpočtové logiky kalkulaček.

## 1.2 (1.77)

## RaK 1.2 (1.77)

- Dashboard: běžné panely jsou opatrně zvýšené maximálně zhruba o 5 % podle viewportu, bez změny spodní lišty a bez redesignu glass stylu.
- `npm run test:app-usage` rozšířený o guard, který hlídá nové výšky panelů a poznámku k 1.77 stabilizační vrstvě.
- Bez zásahu do Supabase DB/policies, online her, exportu Rozpisů, Rotací, Statistik a Kalkulaček.
- Release metadata sjednocená na `RaK 1.2 (1.77)`, technická verze `1.2.77`, cache `v1.2-1.77`.

## 1.2 (1.76)

## RaK 1.2 (1.76)
- Dashboard CSS stabilizace: doplněný legacy inventory guard pro staré dashboard override bloky ve `styles-overrides.css`.
- `npm run test:app-usage` nově hlídá, že historické Dashboard override bloky zůstávají označené jako legacy a že vítězné selektory drží dedikované vrstvy `styles-dashboard-fit.css` / `styles-dashboard-polish.css`.
- Bez viditelného redesignu Dashboardu, bez zásahu do spodní lišty, exportu Rozpisů, herního online flow a Supabase DB/policies.
- Release metadata sjednocená na `RaK 1.2 (1.76)`, technická verze `1.2.76`, cache `v1.2-1.76`.

## 1.2 (1.75)

## RaK 1.2 (1.75)

- Administrace → Přehled připojení: avatar u profilu už nepoužívá jen jedno písmeno, ale dvoupísmenné iniciály. U jména se dvěma částmi bere první písmeno z prvních dvou částí, u jednoslovného profilu první dvě písmena.
- Iniciály jsou převáděné přes české locale, aby zůstala přirozená diakritika, a avatar je dorovnaný přes střed ikony.
- `npm run test:app-usage` rozšířený o kontrolu generování dvoupísmenných iniciál v Přehledu připojení.
- Release metadata sjednocená na `RaK 1.2 (1.75)`, technická verze `1.2.75`, cache `v1.2-1.75`.

## 1.2 (1.74)

## RaK 1.2 (1.74)

- Navázání na potvrzený build 1.73: bez viditelného redesignu, bez změny Dashboard vzhledu a bez zásahu do spodní lišty.
- Rozšířený `npm run test:app-usage` o pevnější Dashboard CSS contract guard: kontroluje poslední CSS vrstvu, jedinečné načtení klíčových polish souborů, pořadí všech dashboard-relevantních CSS vrstev a vlastnictví hlavních dashboard selektorů.
- Přidaná pojistka, že finální dashboard polish vrstva znovu nekreslí shell pseudo-elementy a nesahá do spodní navigace.
- Release metadata sjednocená na `RaK 1.2 (1.74)`, technická verze `1.2.74`, cache `v1.2-1.74`.

## 1.2 (1.73)

## RaK 1.2 (1.73)

- Technická stabilizace Dashboard CSS po dlouhém mobilním ladění: bez viditelného redesignu, bez změny spodní lišty a bez zásahu do exportu Rozpisů.
- Rozšířený `npm run test:app-usage` o statické hlídání Dashboardu, pořadí CSS vrstev a pokrytí hlavních viewportů 360×800, 390×844, 428×926 / 430×932 + desktop základ.
- Přidaná pojistka, že dashboardové CSS vrstvy nezačnou upravovat spodní navigaci.
- Release metadata sjednocená na `RaK 1.2 (1.73)`, technická verze `1.2.73`, cache `v1.2-1.73`.

## 1.2 (1.72)

## RaK 1.2 (1.72)
- Dokončen aktuální refactor/cleanup balík: poslední bezpečný CSS úklid menu/O aplikaci/diagnostiky do `styles-menu-polish.css`.
- Přesunuté jen existující vzhledové vrstvy pro O aplikaci, diagnostiku, zamčené vzhledy a admin přehled připojení; bez změny spodní lišty, Supabase DB a online her.
- Release metadata sjednocená na `RaK 1.2 (1.72)`, technická verze `1.2.72`.

- CSS cleanup: dashboard compact/viewport-fit polish oddělený ze `styles-overrides.css` do nové vrstvy `styles-dashboard-fit.css`.
- Pořadí kaskády zachováno: nový soubor se načítá hned po `styles-overrides.css`, před admin/stats/theme/release/dashboard polish vrstvami.
- Bez zásahu do Supabase DB/policies, online her, výpočtové logiky, Rotace logiky a vizuálních pravidel spodní lišty.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.72)`.

## 1.2 (1.40)
- CSS cleanup: viewport/iOS/PWA start stabilizační vrstva přesunutá ze `styles-overrides.css` do `styles-viewport-polish.css`.
- Zachováno pořadí kaskády před theme/release/dashboard polish vrstvami, bez vizuální změny spodní lišty.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.40)`.

## 1.2 (1.39)
- Dashboard: panely na Home jsou průhlednější a víc matně glass, bez zásahu do spodní lišty.
- Kantýna/jídelna: v druhém řádku už se zbytečně neopakuje „Přesčas“ před „Další“; další přesčas se píše jen jako „Další: Přesčas HH:MM–HH:MM“.
- Přidaný samostatný `styles-dashboard-polish.css` jako finální dashboard polish vrstva načtená po ostatních CSS polish souborech.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.39)`.

## 1.2 (1.38)
- Větší CSS cleanup: statistiky/obsazenost strojů oddělené ze `styles-overrides.css` do nové vrstvy `styles-stats-polish.css`.
- Pořadí CSS drží bezpečný chain: overrides → admin polish → stats polish → theme polish → release polish.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.38)`.

## 1.2 (1.37)
- Větší CSS cleanup: admin/rozpis polish oddělený ze `styles-overrides.css` do nového `styles-admin-polish.css`.
- Pořadí CSS zachované: overrides → admin polish → theme polish → release polish.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.37)`.
- Supabase DB, online flow, online hry, kalkulačky, Rotace logika a spodní lišta beze změny.

## 1.2 (1.36)
- CSS cleanup pokračuje větším krokem: finální theme/background polish je přesunutý ze `styles-overrides.css` do samostatného `styles-theme-polish.css`.
- Pořadí načítání zůstává zachované: `styles-overrides.css` → `styles-theme-polish.css` → `styles-release-polish.css`, takže se nemění vzhledová priorita posledních vrstev.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.36)`.
- Bez zásahu do Supabase DB/policies, online her, kalkulačkové logiky, Rotace logiky a spodní lišty.

## 1.2 (1.35)
- CSS cleanup: pozdní release polish pravidla přesunutá ze `styles-overrides.css` do samostatného `styles-release-polish.css`, aby historický override soubor začal postupně hubnout bez změny vizuálního pořadí.
- Nový CSS soubor doplněný do HTML, service workeru, export manifestu a release auditů.
- Verze, cache, realtime kanál, service worker, export metadata a GitHub hlavičky sjednocené na `RaK 1.2 (1.35)`.

## 1.2 (1.34)
- Větší refactor boot shellu: spodní navigace a její bezpečné metriky jsou oddělené z `app.js` do `app-bottom-nav.js`.
- Post-load audit orchestrace je oddělená do `app-postload-audits.js`, takže `app.js` zůstává víc jen loader/orchestrátor.
- Release metadata, cache, realtime kanál, service worker, export manifest a GitHub hlavičky sjednocené na `RaK 1.2 (1.34)`.

## 1.2 (1.33)
- Větší refactor startu aplikace: online synchronizace rozpisů je oddělená z `app-init.js` do nového `app-rotation-sync.js`.
- Startovací vazby voleb Rotace a Excel importu jsou oddělené z `app-init.js` do nového `app-rotation-controls.js`.
- `app-init.js` zůstává už hlavně jako krátký startovací orchestrátor; nové moduly jsou doplněné do loaderu, module readiness, export manifestu, service workeru a auditů.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty, kalkulaček, Rotace logiky a Statistik.

## 1.2 (1.32)
- Home boot sekvence oddělená z `app-init.js` do nového modulu `app-home-boot.js`.
- `app-init.js` zůstává víc pro startovací formulářové vazby, Excel import bridge a Supabase synchronizaci rozpisů.
- Nový modul je doplněný do loaderu, module readiness, export manifestu, service workeru, boot auditu, export auditu a app-usage smoke testu.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty, kalkulaček, Rotace a Statistik.

## 1.2 (1.31)
- Admin odemčení přes 3 tapnutí na „Více“ je oddělené z `app-init.js` do nového modulu `app-admin-unlock.js`.
- `app-init.js` se zmenšil a zůstává víc pro startovací vazby, Excel import bridge a online synchronizaci rozpisů.
- Nový modul je doplněný do loaderu, module readiness, export manifestu, service workeru a release kontrol.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty, kalkulaček a Rotace.

## 1.2 (1.30)
- Rotace: písmo v dlaždicích jmen je ještě lehce zmenšené, aby se vešla i delší jména.
- Výška dlaždic a průhledný glass vzhled jmen zůstaly zachované.
- Build byl záměrně malý a stabilizační kvůli následnému ručnímu testu.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty a výpočtové logiky.

## 1.2 (1.29)
- Stabilizované release/version metadata: aktivní diagnostické fallbacky, namespace bridge a release gates už nepoužívají staré `v.1.5` jako aktuální verzi.
- Release gate kontrola verze je navázaná na aktuální řadu `1.2`, aby Diagnostika nehlásila starý blok kvůli historickému řetězci.
- GitHub hlavičky, `APP_VERSION`, package semver, cache verze, service worker, realtime kanál a export metadata sjednocené na aktuální build.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty, kalkulaček a Rotace.

## 1.2 (1.23)
- Opravené a sjednocené release značení po upozornění, že GitHub může v aktivních zdrojových souborech ukazovat matoucí starý zápis 1.2 (1.14).
- Aktivní zdrojové komentáře s historickým 1.2 (1.14) byly převedené na neutrální refactor poznámky, aby nepůsobily jako aktuální verze.
- Sjednocená aktuální verze aplikace, package.json, cache, service worker, realtime kanál a exportní metadata na RaK 1.2 (1.23).

## 1.2 (1.22)
- Health/audit helpery aplikace oddělené z `app.js` do nového modulu `app-health-audits.js`.
- `app.js` zůstává víc jako boot/runtime shell; phase audity, runtime health helpery a post-stabilization kontroly jsou v samostatném modulu.
- Do Supabase DB/policies, online her ani spodní lišty se nesahalo.

## 1.2 (1.21)
- Runtime guardy aplikace oddělené z `app.js` do nového modulu `app-runtime-guards.js`.
- Přesunutá ochrana proti výběru textu, numerická klávesnice kalkulaček a lokální zachytávání chyb.
- Nový modul doplněný do loaderu, module readiness, export manifestu, service workeru a release kontrol.
- Bez zásahu do Supabase DB/policies, online her, spodní lišty a výpočtové logiky kalkulaček.

## 1.2 (1.20)
- Větší refactor aplikačních akcí: delegované klikací/change handlery jsou přesunuté z `app.js` do nového modulu `app-actions.js`.
- `app.js` se zmenšil a zůstává víc jako boot/load/runtime shell; pořadí načítání drží `app-actions.js` až po `app-menu.js`, před herním/exportním závěrem.
- Release manifesty, service worker, module readiness, boot audit, export audit, app-usage smoke test a `npm run check` počítají s novým modulem.
- Bez změny Supabase DB/policies, online flow, online her, kalkulačkové logiky, Rotace logiky a spodní lišty.

## 1.2 (1.18)
- Rotace: políčka se jmény jsou dotažená do hodně průhledného glass vzhledu bez šedé výplně.
- Rotace: doplněné silnější selektory i pro dock/portal režim a lightweight/low-end režim, aby starší vrstvy nevracely šedé pozadí za jmény.
- CSS cleanup: přidaná finální stabilizační vrstva pro jmenné dlaždice místo zásahu do citlivé logiky Rotace.
- Supabase DB, policies, online flow, online hry a spodní lišta beze změny.

## 1.2 (1.17)
- Rotace: políčka se jmény jsou dotažená do čistšího průhledného glass stylu bez barevné/zelené výplně; aktivní jméno má jen jemné theme ohraničení.
- Kalkulačky: rozbalené plochy „Kolik ještě stihnu“ a „Kdy bude hotovo“ u Brusy/Frézky mají průhlednější glass vzhled; Soustruhy dostaly stejný glass polish pro aktivní plochy a rozbalovací sekce.
- Bezpečný CSS cleanup: starý obecný 1.15 override Soustruhů byl nahrazen poznámkou, protože skutečnou opravu drží cílená třída `.soustruhChoiceBtn` z 1.16.
- Bez zásahu do Supabase DB, policies, online flow, spodní lišty a her.

## 1.2 (1.16)
- Soustruhy: volby Lis / Volné 126ks / Volné 106ks / Kombinace a související volby v kombinaci mají vlastní třídu a tvrdou výšku podle aktuálních voleb brusu/indexu, aby je nepřebíjela obecná vysoká `.bbtn` vrstva.
- Rotace: jmenný dock i samotná políčka se jmény jsou víc průhledný glass bez zelené výplně; theme zůstává jen jemně v ohraničení aktivního jména.
- Bez zásahu do Supabase DB, policies, online flow, spodní lišty a her.

## 1.2 (1.15)

- Soustruhy: všechny navolovací volby jsou sjednocené na stejnou výšku jako volba brusu/indexu v kalkulačce Brusy.
- Rotace: spodní panel jmen a dlaždice jmen jsou víc průhledný glass bez zelené výplně; theme zůstává jen jemně v ohraničení/aktivním zvýraznění.
- Pokračování bezpečného CSS cleanupu: místo mazání starých historických bloků je přidaný finální release override pro konkrétní dvě opravy.
- Bez změny Supabase DB/policies, spodní lišty, online herního flow a výpočtové logiky kalkulaček.

## 1.2 (1.14)

- Větší refactor navigačního/home shellu: spodní aktivní indikátor, swipe-back, `showPage`, home refresh, externí dashboard odkazy a dashboard modaly jsou přesunuté z `ui.js` do nového `app-navigation.js`.
- `ui.js` se zmenšil přibližně z 1864 na 1173 řádků a zůstává víc jako koordinační UI modul.
- Release manifesty, service worker, module readiness, `npm run check` a app-usage smoke test počítají s novým modulem `app-navigation.js`.
- Bez změny Supabase DB/policies, spodní lišty, Rotace, kalkulaček, herní logiky a online flow.

## 1.2 (1.13)

- Větší refactor menu: hlavní sekce Více, O aplikaci, Nastavení, Pošli mi chybu a admin menu shell přesunuty z `ui.js` do nového `app-menu.js`.
- `ui.js` se zmenšil zhruba z 3225 na 1864 řádků a zůstává víc pro navigaci, dashboard/modaly a základní koordinaci.
- Release manifesty, service worker, kontroly a app-usage smoke test počítají s novým modulem `app-menu.js`.
- Bez změny Supabase DB, spodní lišty, Rotace, herní logiky a online flow.

## 1.2 (1.11)
- Rotace: spodní panel jmen sjednocený do glass stylu appky, dlaždice jmen jsou cca o 10 % vyšší.
- Větší refactor: oddělené herní profily/leaderboardy do `games-profile.js`.
- Oddělené theme, pozadí a profilové UI nastavení do `appearance-theme.js`.
- ZIP pojmenování přechází na formát `RaK_v1.2_1.11.zip`.

- Větší refactor: Piškvorky / Gomoku oddělené z hlavního `ui.js` do samostatného `games-gomoku.js`.
- `ui.js` se zmenšil o velkou herní část a zůstává víc jako koordinátor UI.
- Rotace: panel jmen se při otevření stránky nejdřív stabilizuje skrytě a až potom se ukáže ve finální poloze, aby nebylo vidět poskočení.
- Aktualizované release manifesty, service worker, smoke test Piškvorek a kontrola načtených modulů pro nový soubor.
- Supabase DB, policies ani online flow beze změny.

- TEST 1.9.26: Mistr má vlastní Přehled směny a online zálohu; dashboard podle Pracovníků, owner přístup nezávislý na zařazení.
