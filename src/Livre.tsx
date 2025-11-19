/*
Instructions rapides:
1) Crée un projet vite React (recommended):
   npm create vite@latest livre-react -- --template react
   cd livre-react
   npm install
2) Remplace src/App.jsx par le contenu de ce fichier (ou importe ce composant)
3) npm run dev

Ce fichier fournit un composant React export par défaut `BookApp` qui affiche une "livre" simple :
- Table des matières (TOC)
- Pagination (précédent / suivant, clavier ← →)
- Recherche par texte (filtre)
- Vue de page simple avec animation de flip CSS
- Liste d'exemples de textes (remplace par tes textes)

Tu peux personnaliser le style, ajouter la navigation par chapitre, sauvegarder en PDF côté client, ou utiliser une librairie de page-flip pour un rendu réaliste.
*/

import  { useState, useEffect, useMemo } from 'react';
import type { CSSProperties } from 'react';
import bb from "./assets/Capture d’écran 2025-04-29 102059.png";
// Project only contains a few assets in `src/assets/`.
// To avoid build failures when other image files are missing, alias
// the other image variables to the existing placeholder `bb` image.
// Aliases for image variables used throughout the examples. If you
// add real images to `src/assets/`, replace these aliases with proper
// imports (e.g. `import mimi from './assets/mimi.jpg'`).
import prm from "./2cfa69fc-0357-46c1-8cb0-c274b2bd9b96.jpg" 
import mimi from "./163326b4-238e-4616-bf82-acd311055a07.jpg";
import ee from "./7e352f63-c7ab-4a87-9f9b-fdc47e5ee564.jpg";
import tsara from "./58d7ee9e-76d3-4837-a4bd-04ee47c20504.jpg";
import cc from "./c6b0c56d-5c59-4f37-897d-f32429d5b5d7.jpg";
import daiz from "./66d39a33-9b5a-4cae-9175-7c1651d7bb28.jpg";
import bd from "./b44d4b5e-733f-44a5-ba25-99cfa93f5833.jpg";
import bf from "./bf24bd17-9ec5-4169-8a48-e768222cb0f4.jpg";
import pipi from "./bbfc4479-b173-44ff-a637-26055c188d9d.jpg";
import nous from "./7540349d-b29b-47a0-8a5c-608f502dfea1.jpg";
import icn from "./istockphoto-1142192276-1024x1024.jpg";
import manja from "./4b611632-ba85-48fd-9984-48c8b19c9094.jpg";
// Remplace ces exemples par tes textes réels
const EXAMPLE_TEXTS = [
  {
    id: 1,
    title: "Introduction",
    body: "Bienvenue manasa anao amaky atramny farany",
    imageLeft: mimi,
    imageRight: bb
  },
  {
    id: 2,
    title: "Chapitre 1 : Rencontre inattendue ",
    body: ` 
Tsy aikou oe aona ny azavana anzany , ny zavatra tsara marina ony tonga hoazy amny fiainana fona . Gaga tokoa ah indray andro , andro otrany isan'andro tsy tao an tsaiko mitsy ny hiona sy oe ny ahita ny anjaram-pitiavako zany . Kanjo , rehefa tonga tonga tao ampianarana ao sendra nitoditodika ao dia nifanojo tampoka tamnazy ny masoko . Antsarana re izany , tena nahambabo ny foko , tsy itako ze anazavana azy fa de oe tena babo ny foko. Sambako tamny fiainako aho no latsaka am-pitiavana tamny vehivavy hendry sady tsotra nefa mamiratra fatratra ery . Nanomboka teo ao tsy nahatombona , tsy aikou ze holazaina azy , anantona ve sa oe itia mangina ftsn ,... De naleoko nanomana tetika sy fika mba iresahana aminy ftsn alou`,
    imageLeft: cc,
    imageRight: bb
  }
,{
    id: 3,
    title: "Chapitre 2 : Approche",
    body: ` 
Nande ny andro, ny fitiavako miangeza iany , tena satriko Tonga de iteny azy ze ato am-po nefa isakiny mahita azy aho de otrany mi-bug zany lozako mitsiky ftsn de mikopa-tanana de zay fona ,... Efa in-5 angamba zay ftsn no vitako tena natsiaro menatra aho nahatsiaro ho vendrana be aho ka vomaika menatra refa mahita azy , izaho anefa tsy mba mpanao anzany mitsy fa aikou tsara ny mampiresaka vehivavy zany ary izaho kou tsy mba menamenatra izany ka de saika mi-abandonne mitsy oe sode everiny fa adala na oe tsy ampy kely . Tsy nampihemitra anah anefa zany fa vomaika ary nifidra place matetika teny amny manodidina anazy teny zah , juste ijery anazy sy mandinika ny fomba fiakanjony . Indray andro ary nisy ftona nisy match de foot inter universitaire ka oe ande daoly ny akamarony ny mpiaramianatra ,... Tsy maintsy invité-ko oa izy alou de mba any indray manohy ny resaka , niezaka nanatona anazy ah ny tontolo andro iteny izany , tonga ny ariva de nahazo place tao arinany ah (marihina mou fa de tsy nahatsikaritra ny fisiko akory angamba izy tamn'izany) ,... Sadaikatra iany ah no iteny fa de niteny iany aho ny farany : "Laurca oh , sode mazoto enao iaraka ijery bola iaraka amnay demain ?" . Tsy nisalasala akory nefa izy tonga de nandà ny invitation akou ,... Menatrao nefa tsy nanenenako satria efa mba nanandrana ah.
Tsy kivy anefa fa mbola niezaka iany ny tena , ny compte fb any mou de efa voasava tanteraka itakou amzay oe tia hira izy tamny publication anakiray zay oe :"je ne peux pas vivre une journée sans music" ducoups , nanomana karazana hira bdb mety ho tiny zah par rapport amny fomba fahitako azy izy raha teo tena rehefa tsisy atao ao ampenarana de mihaino hita mafy farakize mafy izy de misy ftona tsy rarahiny akory ny fahatongavako eo akaikiny ,... De tsy itakou mou ze atao de tonga de afindrako ao anatiny hirany ny best of ny hirako , nenazy mou ny hirany hira mapalaelo daoly ka de naleoko namidra hira mampiakatra morale (marihina mou fa tena narary fo izy tamny zany) de ny tena kou mou adala anazy ka nanararotra nangalatra ny sariny nodinihiko sy notiavoko refa le tsy mahita anazy ah`,
    imageLeft: tsara,
    imageRight: bb
  },  {
    id: 4,
    title: "Chapitre 3 : Amour Total",
    body: `
Teo amny 3 semaines teo zay no lasa , nahatsapa tena tsafalatsaka tanteraka taminy ao na ny fiakanjony ary mahababo ahy avokoa na ny kirarony tamny izany aza tadidiko avoko :"kapa hoditra misy otrany ponpon , kiraro fotsy somary kely2 zay , de boty mainty , izy mou somary tia capuchon tamn'izany ka tsy de nirara volo lotra ,... Nazoto ery kou izy mandika sy mamafy tableau ka de mahafaly ahy fona ny mahita azy eny aloha . Nazoto aho nankany ampenarana na de mingitrika mande mijery bola ary ny namako de mijanona ah fa te ahita anazy`,
    imageLeft: nous,
    imageRight: bb
  },  {
    id: 5,
    title: "Chapitre 4 : Chagrin , en tournure décisif ",
    body: `
Ina anefa nitranga , tsy aikou na zah diso tia lotra na ny masoko no tsy mahita tsara fa de itakou matetika miaraka amn'izay bandy zay fona izy , miaraka misangy , miaraka miresaka sy mimeme , tena narary ny fokonary tsy itako zay atao fa lasa mitia mangina ftsn ah fa izy kay efa misy tompony ,... Tsy nanantona teny intsony ao fa nandinika ny mahasoa ahy , tamn'izany kou niverina niresaka tamiko ny ex-akou ny teny ny anomezana chance ny anay . Tsy itakou mou zay atao ary tamin'izany ao vo mba nanomboka nangataka tamny Ray ny anomezany torohevitra ahy amny lalampiainako ,... L'une me rend fou mais m'ignore et l'autre me comprends déjà mais m'as déjà blessé,... Kanjo 1 semaine aty aorina ngamba tsy nianatra aho ka nanantona teny indray fa efa ela tsy nipetraka teny ankaikiny , tamny izay andro zay izy vo mba nanao 1er pas niresaka tamiko , izay kou mou samy menatra ka nanahirana be ny miresaka ,... Oziz oe :"afaka mampianatra sy manazava S.O anazy ve ony zah fa zah ony mahay" , tena tsy azoko alou ny tiny lazaina izy kou miteny mora sady miteny côtier kely zah kou varina mijery ny atsarany , tena menatra ao fa nanotany in-3 mbola tsy azoko iany ny tiany ambara , farany de niteny any le namany izy (Fitianah) oe mba azavao anazy le tikou tenena tena menatra fa bon mafinaritra ahy le nataony ,... Itakou kou nefa oe mpinamana ftsn izy sy le namany fa zah ftsn no nieritreritra zvtr afa`,
    imageLeft: nous,
    imageRight: bb
  },  {
    id: 6,
    title: "Chapitre 5 : Courage à 2 mains ",
    body: `
Taorihany le tsy nianarako mou de te iresaka amny ah , tsy itakou nefa ze zvtr tenena anazy , isakiny mahita azy ao de tsy sà miteny tena kivy tamny tenako ao 1j tsy navita na mba oe bonjour ftsn ary ande hody amzay izy de nosakanako , nangatahako cahier S.O izy oe mba adikako any an trano fa tsy naharaka mitsy ah oa (ny lesonako amn'io feno tsara , tsy aikou oe fa manina cahier S.O mitsy de tsy aikou oe fa manina no mindrana cahier). Ny alina tontolo amzay ah mieritreritra fomba iray itenenana oe zah ne ka tia anao e , tena tsy nahita hevitra mitsy aho ,... Kanjo teny an-dalana akany ampenarana tao anaty bus no tonga tampoka ny hevitra oe asina oe merci beaucoup ao anatin'le cahier refa tsy havita iteny iany ,... Karazana ultimatum no nieritreretako azy oe refa tsy mamaly izy de bon tsy manina mou refa mamaly izy de mety hisy chance iany . Akory anefa ny afalina fa nandefasany mp mitsy ah namaliny oe derien anleizy ,... Tena faly aho nody tena tsy tadidiko akory oe aona ny fomba nahatongavako tany an trano fa de lozako nieritreritra anze valina amle mp ftsn . Nande teny mou ny ftona de nazoto niresaka zay ka mbola nangatahako iany izy oe bisous ny tambiny le mampianatra S.O , nanaiky mou izy fa vomaika tsy nanana doute ny amny fitiavako azy intsony ao fa de tsy niresaka tamny exako itsony ao .`,
    imageLeft: nous,
    imageRight: bb
  },  {
    id: 7,
    title: "Chapitre 6 : Oui ou Non ? ",
    body: ` 
Tonga ary ny andro tokony anomezana ny bisous ,... Na zah nangataka anlay bisous ary menatra tena menatra vo mahita anazy oe vo mba milamina le resaka de tonga amnzany sahady fa bon efa nangatahana ty de tsy maintsy alaina . Menatra anefa izy ka nangataka oe aleo câlin iany alou fa tsy mety zany bisous zany fa menatra izy , eny ary fa tsy manina fa câlin,... Nitsoka mou izy vo tonga ny firavana , zah nefa efa mba niandry ilay câlin, aleo demain oziz de yeny ary oa e , tonga ny ampitson'iny tsy namelako amzay fa nangatahako fona nomena iany ah mou , ary tena nangalako fafiny , tena tsapako tena te iteny mafy anazy ah oe tikou enao tikou tena tikou na ny olona manodidina mijery anay aza tsy rarahiko (ny erreur kely ftsn diso faly lotra ny vatako ka niakatra mbakiny izay tokony tsy iakatra ka taitra izy naheno anleizy) ,... Teo mou no nanombohany tantara rehetra`,
    imageLeft: nous,
    imageRight: bb
  },  {
    id: 8,
    title: "Chapitre 7 : Commencement de l'histoire ",
    body: `
Nanomboka ary ty ny relation anay , mbola nanampo iany ah oe tena nanaiky anah izy . Izy kou menatra be tamnizany de sode oe mataotra ny iteny anah no nanekeny anah ,... Mbola nisy doute kely mou zah ny andro voalohany niarahanay nefa itakou manao effort fona izy manantona ahy , izy raha teo kou vo nisaraka sy nijaly tao anaty relation toxique ka mety mataotra ny ande mafy loatra . Nande teny ary ny ftona , manomboka mikazatra zay 2 , lasa tonga aloha be any ampenarana na de miditra amny 9:30 de amny 7h15 no tonga de lozanay miresaka sy manao câlin ndray2 ary mou mifanoroka kely eo amnle tohatra eo ,... Tsy rarahina mitsy ze olona tonga fa de nankafy ery . Torak'izay kou ny tao ampenarana refa tsisy atao de mifanolotra hira no mihaino hira de sady milalao jeux tena oe ny ataonay de ny mankafy ny journée anay .`,
    imageLeft: bd,
    imageRight: bb
  },  {
    id: 9,
    title: "Chapitre 8 : Amour Réciproque ",
    body: `
Ina ozy enao no nitranga , qlq semaine taty aorina de lasa tena tia ahy izy tena nekeny daoly izay tikou ary niezaka fona izy ny fitiavako kou mou tsy nitsahatra nitombo fona . Porofon'izany ny nanamboarany ahy sary iray tamn'izany nisy soratra oe "You make me Smile Again" , cadeau nomeny ahy voalohany . 1 volana taty aoriana mou de tena tafalatsaka tamny aho ka tikou oe mba misy preuve ny ftiavako azy eny amnazy ka nividianako collier izy tamny aniversaire-ko tamnizay mou izy tsy nanome cadeau ahy ga saika oe ividy écouteur oanah izy fa zany oe lavitra be ny misy anleizy . Lasa mora kizintina izy refa tsy mahazo tamby2 sy câlin izy taty aoriana . Nisy andro ary nanao projet daoly ny groupe tsiray2 ka tsy niona isan'andro intsony izahay fa samy sahirana amny projet any ka tsy niona 3j zahay ,... Akory anefa fa ni-bloqueny zah sy tsy nivaliny tsouny ,... Gaga nefa aho oe fa misy iny no manao anzany niona tany ampenarana mou ny groupenay 2 ka itako oe midongy izy fa tsy nahita sy tsy nahazo bisous mitsy tamzany ka nifona mou zah sady tsy namerina anzany oe tsy miona amnazy ela be izany tsouny`,
    imageLeft: daiz,
    imageRight: bb
  },  {
    id: 10,
    title: "Chapitre 9 : 1ere rendez-vous",
    body: `
Nanapa-kevitra ary zay ny mba anao otrany ny couple rehetra oe ndao mba ivoka kely e . Oke ary talata ny rendez-vous anay , tamny 8h tonga teo amny point de rendez-vous jereko izy mbola tsy tonga , oziz oe vety2 ftsn fa efa oavy ,... Jereko efa 1h latsaka taty aorina izy vo tonga fa oe mbola niandro tany amny neny ony . Iny izy tamy miaraka amny bote ambany de patalou malalaka be maintso2 zay de veste jean sy body ny tao anatiny . Tsy aikou oe zah ve no ratsy sanjila sa aona , tsisy nisokatra ny musée 2 saika andehananay de tsy maintsy nande nande restau de aveo mijery2 toerana ipetrarana. Tacos 2 mou no nividinay , tsy laniny ny anazy, tikou marihanz kely fa izy io somary tsy de misakafo zay , anisany itiavako azy fa satria lasako daoly ny anjara sakafony . Lany ary ny sakafo de nande2 amzay zay teny Faravohitra nandinika oe aiza eto zany ankatso zany , otrany le zaza kely mampiaraka reny . Tadidiko mitsy tamny zany oe saika nande hôtel amzay mba makaina amle reraka fa sode tsy tiny de tsy nakany de alohany hody mou de nanaiky izy oe amny rendez-vous manaraka makany . Vous 1er rendez-vous any nivoka nandede mou iny de tsy de tiny ony le mivoka any amny be olona . Aveo mou zay nody . Rendez-vous tsotsotra nefa tsisy adinoko ny détail rehetra`,
    imageLeft: prm,
    imageRight: bb
  },  {
    id: 11,
    title: "Chapitre 10 : 1er bisous2 ",
    body: `
Rah mbola latsakiny 18 ans enao de aleo tsy mamaky anty passage ty . Taty aorina kely ary efa samy mifankazatra zay , efa samy mifankatia lalina lotra zay . Nananihany azy amzay mou zah oe oany amnareo oa zah fa rovina no malalaka , mama oziz ao fa tsy mety zany . JMJ mada mou tamny zay de oziz oe amny lahady tongava any fa neny mande JMJ de zah irery no ao . Ny tranony zareo mou mbola tena tsy itakou , nanao plan tamny taratasy mitsy izy ary mbola manaovany vidéo mitsy ny lalana makany amzareo , ny nahagaga anah oe manina nasina hira le vidéo ,... Fa bon tonga ary ty ny lahady , efa nitondra entana complet zah (thermos misy dité , mofo maraina ) eto amzay ary le tsy mahazo vakina . Tonga tany ao tamny 7h teo de somary mbola samy niafahafa kely alou , samy mbola menatra de noaniko ny sakafo fa nona ah , jerena nefa tena samy mbola niafahafa be izay . De natory alou fa samy mbola te atory, de tampoka teo mou natao bisous izy nifanoroka ela2 teo . Tena nila anazy ny vatako ary tsy vo contrôle-ko tsouny ny vatako . Oziz ah amzay oe andao anao pierre feuille ciseau de ze resy manala ny akanjo, oke oziz . Raikitra ary de nifanala akanjo teo de efa samy nu avokoa . Tena tikou nandramana be ny glaceny tsy aikou fa tena attiré be tamny vatany ah ,... Nanaiky mou izy ny idinako any ambany any . Nahazo fafiny ery aho ninana ny anazy , tsy te iala tao mitsy aho , izy kou nankafy mafy mitsy ,... Aveo mou ah nangataka ny mba anaovany ny anah kou , tsy niafahafa mou izy fa nataony kou ah ,... Tena nafinaritra nahita ny tarehany tena fahasambarana ery ,... Aveo mou samy nifampikitika teo izay , efa te ivoka amzay ny anah ka lasa ah namoka azy tany amny WC menatra ao après anleizy fa samy nakafia mou zay ary vomaika nampifanatona anay leizy ,... Zay ah vo natsapa anzany oe tsy nanao firaisana nefa tena afa-po amny zvtr nataonay . Aveo mou de natory ka tonga ny atoandro de tsy maitsy niala fa efa ho tonga neny ka sao ho tratrany eo
`,imageLeft: pipi,
    imageRight: bb,
  },  {
    id: 12,
    title: "Chapitre 11 :  Des hauts et des bas",
    body: `
Nande ary ny relation anay efa 3 mois zay no lasa , mifandimby ny tsara sy ny ratsy . Izy mou lasa nanao fiakanjo tsara , lasa nanao manja2 ka lasa bdb no bandy tara tamny tao ampenarana ,... Ka manjary na zvtr kely tsisy dikany ary de nankarary mafy ny foko , na mifampiresaka na misangy2 amny bandy izy defa maharomotra be anah ka lasa nampiady anay matetika leizy . Ny vavan'olona manaratsy kou bdb , lasa nienoko mou leizy ka ninoko ny sasany ,... Fahadisoko be anefa izany . Ka manjary isakin'andro izay ao arinany fihinana sakafo atoandro de lasa miady matetika fona . Ny mapme anah de isakiny mamaky anle cours de Merise zah de mahatsapa fahatezerana zany fona , kay zay miady fona amn'io cours io . Nefa na teo ary zany de nisy fona ny moment tsara isan'andro toy ny récré mividy sakafo bdb de misotro café any Zo , rehefa tsisy prof de lasa zay makany an trano na mande ary amnle toerana falehanay`,
imageLeft: prm,
    imageRight: bb
  },  {
    id: 13,
    title: "Chapitre 12 : Aveuglé par l'amour sans voire les problèmes",
    body: `
Tsy nahatsapa olona tsouny ah niaraka tamny , tsy natsapa fijalinan, tsy natsapa sorisory ka lasa adinoko atramny nijery ny alahelony sy ny fijaliany ,... Erreur voalihany nataoko anefa izany ka mbola babeko atramny zao . Tsy tsapako akory oe mijaly anie izy refa mifoka sigara ao , matsapa marary izy refa tsy eo anilany ah fa lozako mande miaraka amny namako mande misotro. Tsy niteny anefa izy oe makarary izany fa niandry ny fahatongavany saiko . Misy ftona ah ela be mamaly azy fa lozako manao zvtr afa nefa matory alou aveo . Nijaly anefa izy nefa tsy nitsahatra naneho ny ftiavany tamiko izy . Maro reo porofo fa tsy voteniko eto avokoa . Na niezaka naneho ny ftiavako ah nefa de tsapako aty aorina oe tsy ampy be ireny nataoko ireny`,
    imageLeft: prm,
imageRight: bf
  },  {
    id: 14,
    title: "Chapitre 13 : Apongé",
    body: `
Rehefa tonga mou ny vacance tamny octobre tany. Efa nanomana vacance ery zay sy izy oe ande hody neny de izy irery no ao amny zareo , izany oe afaka nijanona any fona zany . Efa tdy andry ze atongavany zany ,... Indrisy anefa fa tsy lasa ndray i neny ka lasa nanahirana kely satria ny vola kou tsy ampy rah ande hôtel fona isan'andro. Tsy nanakana ahy ny andalo any isan'andro anefa izany fa de tonga matetika tany fona ao ,... Amny 9:30 eo fona ny fahatongavako any amzareo satria amzay i neny no mande mividy sakafo sy manao bazary . Tadidiko ery tamny fahatongavako voalohany tany ,... Narary mou izy tamny zany , voany tazo izy ka nalemy mitsy. Afaka mamangy anao ve oa zah fa tsy mandry mitsy ny saiko en plus efa te ahita anao ah . Tongava oziz fa tsy manina de aty enao zany misakafo , oke ary . Tonga tao nefa, kay i neny kou tao , tena menatra ah tsy itakou ze notenena saika nianiany iany mou zah niteny oe bonjour rafozana nefa tsy mety zany . Ina oziz nareo fa tsy ampy 30 min akory ah nijanona tao de lasa nande satria tena tena menatra be mitsy ah tsy itako ze natao . Bediny mou zah ny ariva fa oe zah ony everiny fa oe ijanona isakafo , efa nanaovany neny sakafo nefa de tsy ita oe nakaiza ,... Ao oa fa amny manaraka zah tena isakafo be mitsy fa laniko daoly mitsy ny sakafo ao . Tonga ary ny andro 1 semaine taty aoriana mody oe ianatra sy amindra logiciel no excusenay tamny mamany tamzany . Tonga tany ary de nipetraka alou de tena miafina be enao manao bisous tena tsy asina feo mitsy . Nande ny lera efa tamny 13h mbola tsisy sakafo manomboka efa nona faratapony ah mbola tsisy sakafo iany nefa rah mody amzao de bedesiny mamany . Niandry iany ah anefa , tonga ny tamny 17h mbola tsisy iany , ny fodina amn'io tsy eritreretina tsouny , ny anohanana efa trop be ,... Tena aleho oa zah ody amzay fa tena efa ariva ny andro sady nalaleo kely tsy nisakafo . Tsy aikou oe sendra oanah ve leizy , rah zay mou ny but an'iny d'efa j'ai échoué zany . Otrzay fona mou ny nataonay nandritrany zay vacance zay ary mba niverina nivoka ndray izahay taty aorina taty ary nande musée amzay (tena tia sary sy zava kanto izahay ka tena adala an'io mitsy) . Lasa alou zay nande nisakafo , nenazy mou glace , efa ainareo oe tsy mahalany ndray izy d'efa zah no ninana ny ambiny . Après nakao amny fondation H . Efa ariva mou zay vo nody ary tezitra tamiko izy fa tsy nateriko tany an trano izy ary mbola ifonako atramny zao zany
`,
    imageLeft: pipi,
    imageRight: bb
  },  {
    id: 15,
    title: "Chapitre 14 : Mauvaise surprise",
    body: ` 
Efa tao anatiny fitiavana tena mamy ery zay 2 ka tsy nampozina fa de nisysm vaovao ratsy nanimba ny rehetra , mafy marina ny fiainana . efa ifarana ny vacance de nanotany azy ao , rovina oa ela no anao reinscription fa zah efa anao de mianihany anah izy oe zah ary mety tsy ho any tsouny fa iova fianarana . Tsy norarahiko mou leizy fa evariko fa mbola aniany ftsn satria efa niteny anzany izy tamzay mbola niatra tamny zany oe zah efa saika tsy adoha 2e tranche tsouny fa efa tsy ianatra ato tsouny . Tsy nety nino mou ny saiko fa noraisiko aniany leizy . Tonga amzay ny andro nilaza anah matotra amzay izy leizy ony efa tokony efa tamny 2e année izy no lasa fa mbola niemotra tamny ty . Ny saiko amn'io mbola tsy mandray matotra anleizy fa de oe mety tsy possible zany sady rah mande izy mety oe eo Ankatso na université ety akaiky ety . Tonga tany amny zareo mitsy ah nanotany azy nivantana , tsy navita niresaka mou izy fa tamny ordinateur zay no niresaka,... Nanomboka nitomany izy vo tonga saina ah oe tena ho tapitra ve zany ? , tonga amny terminus sahady ve zay zany ? , tsisy solution afa ve ? ,... Efa masaka tao antsaiko mou oe tsy isaraka zany izahay na de any ampita any mitsy ary izy no ianatra ,... Saika latsaka ny ranomasoko ary tezitra tamny ao satria omeko tsiny be izy oe manina no manimba ny fiarahantsika nefa tsisy fauteny anefa zany fa ny saiko no tsy mety mi-accépté anleizy. Naka saina mitsy ah nandinika alina tontolo oe sode ajanona satria tena ho mafy ny ady miandry anay , tsy afeniko efa bdb iny ny doute nameno ny saiko nefa tsapako oe tena tafalatsaka lotra amny ah ka tsy avita isaraka amnazy zany , en plus ny côté positif zany oe efa misy 1 amnay efa tafita de le ray sisa no miezaka be ,... Bon naka décision ah ny ijanona iaraka amny ary iady ny ady rehetra vokatr'izany . Nafeniko anazy nefa ny alaeloko sy taotra amn'izany dingana izany ,... Jours vitsy taty aorina efa ho tonga ny st Valentin, saika oe amny st Valentin zany zay ivoka de analazy be farany (na miteny azy makarary ny foko) fa oe narosy indray ny départ any de tsy afaka ny ande ndray zay ny 14 ka naroso 13 leizy . Tonga ary ny andro tsy natsapa mitsy ah oe rampitso ne izy tsy ho eo anilako tsouny e , nararotikoà max tadidiko ery nandihy tamny hira any mad max nitiligny izay tena nahafinaritra lotra , nitamberina tao an tsaiko daoly ny zvtr nataonay retra2 , ny ady kelinay isan'andro, ny cotisation kely isan'andro mba entina mivoka , ny adalanay rehetra . Ny ampitson'iny mou zah nakany amny zareo nitondra anazy nande nanao volo , amanjana re zany , tsy nahazatra anah tamny volo le volo fa bon tena tikou fona ,... Na ny bisous2 nataonay farany ary tena tsy afaka ato an tsaiko fona fa tena oe tsara . Tonga ary ny départ tamny 15 alina be . Tsy nampoziko oe sary iray de ankarary ahy sady ahafaly be anah dia ny nahita ny sarin'ny passeport any milaza oe ande ah ka chapitre vaovao amzay no ianantsika zao`,
    imageLeft: ee,
    imageRight: bb
  },  {
    id: 16,
    title: "Chapitre 15 : Relation A Distance",
    body: ` 
1 volona teo ho eo mbola tsy mino fona ny saiko fa de oe mbola ho tonga aty izy , izy raha teo nilaza ahy oe refa vacance izy mety mandalo aty iany . Na zah na izy mbola tsy nahafatatra ny ady lehibe iandry anay fa de otrany reny oe ande année scolaire 1 ftsn . Taminy zany mou mbola tsisy responsabilité bdb ka dia navita niantso anazy isakiny mihetsika , izy raha teo kou nandany vola mitsy niantso anah . Mbola nafinaritra otrany oe miteste oe otrzao zany refa tsy eo ela . Tadidiko ery oe anao anzany bisous2 en ligne zany nefa mbola tsy vonona amzany izy ka tsy mety . Nande ny andro sy ny volana efa nanomboka nakarary azy tsikelikely ny tsy fisiko teo anilany ,... Eo vo tena iditra amny tena sedra izahay`,
    imageLeft: manja,
    imageRight: bb
  },  {
    id: 17,
    title: "Chapitre 16 : Chute libre",
    body: `
Mitohy ny tsy fahitana azy , miamatsapa banga be anaty aho , izy mou itako oe tsy ça va zany fa tsy miteny anah . Ny tena kou mou lehilahy maditra ka tratrany fakam-panahy ny toka sy sigara ary ny mivok'alina. Otrany oe tsisy miteny de nitoizana fona leizy . Izy nefa miamihena iany ny fitiavany ahy zah amn'io tsy malahalala ny adisoko mitsy . Nanomboka mandainga amny ah oe occupé nefa ah miaraka amny namaky mamonjy fety , izy amn'io mandefitra fona . Volana maro taty aorina nefa nanao appel amzay izahay ka nilaza izy fa tsy matoky ahy intsony , milaza izy fa mijaly ,... Teo no nanaovako voady tamny fa tsy isotro toka sy ifoka sigara intsony ah , zah raha teo efa nanana probleme amny vavony amn'izany . Bon ni-calme kely alou leizy, na izy ary gaga oe to niverina niantso azy sy nanantona anazy bebe kokoa ah . Izy anefa maratra anaty fa tsy nilaza tamiko mitsy izay mahazo azy fa ny fitivany ahy no nasehony tamiko fona ka rassurer tsikelikely fona oe ça va zany`,
    imageLeft: icn,
    imageRight: bb
  },  {
    id: 18,
    title: "Chapitre 17 : Avancé Aveugle ",
    body: `
2 ans taty aoriana. Manomboka tsapako amzay ny erreur akou rehetra atrzay efa tara loatra nefa ,... Taty aoriana ah vo natsapa oe tsisy vevavy ijanona amiko zany rah ny adalana nataoko talou sy ny distance misy anay na ara-bola na ara-toerana . Nanao voady tamny ah fa tsy maintsy ho tonga eny anilany ah ary mangataka azy mba iaritra kely farany sisa . Tsy itako anefa ny fera zay nahazo azy , otrany reny oe taty kely efa ho tapaka de mbola nasina vy mazefatra be mitazona amny . Miezaka ah ny mitondra fitsikina amny fiainany nefa vomaika otrany manimba anazy leizy ,... Izy raha teo kou mou otrany oe vatany sisa no reko fa ny fony manalavitr'ahy tsikelikely. Tsy ampy anefa izany fa misy ftona ao nanao erreur maro tsy mba nijery ny manjoha azy akory . Misy ftona refa manao appel zay de itakou ery ny fitsikiny nefa aveo refa tapitra ny appel de miverina malaelo izy,... Tena marary ny foko mahita anazy , nefa refa manao effort kely ah de otrany vomaika mihemotra ndray,... Tsy ampy anefa zany fa tonga kou ny responsabilité maro bdb mameno ny saina ny androko ka tsy de manana ftona iresahana amnazy , ny promesse mou de tsisy voatana ka vomaika manome doute bdb azy ,... Nefa tikou ho tsapany oe tena tikou izy ary mijaly kou ny foko tsisy azy .`,
    imageLeft: icn,
    imageRight: bb
  }
  ,  {
    id: 19,
    title: "Chapitre 18 : Actuel",
    body: `
Ankehitriny mou ny ftiavanay dia tena mitady tsy irehatra intsony , otrany oe routine sisa . Ny tikou ambara oe otrany reny olona milentika anaty rano reny , sepotra izy nefa izy tsy mahay milomano de vomaika izy miamilentika vo manao action. Tsy inona anefa ny nahatonga anzany fa ny tsy fahitako ny signe retra2 atrzay oe izy anie marary fa manafina eo imasoko ftsn . Bon rah fitinoko zany ny amzao de zao ah vo tena manenina ny zvtr nataoko , izy nefa efa miatofoka sy leo tsy kelikely ny fiarahanay , tena mbola deraiko izy tonga amzao zay fa tsy no iza fa noho ny famindrapony sy ny fitiavany anah . Rah zay adalako zay efa vitsy ny vehivavy mbola nijanona amzany ,... Tara lotra ny fahatongavan tsaiko`,
    imageLeft: icn,
    imageRight: bb
  },  {
    id: 20,
    title: "Next Chapitre : ??? ",
    body: ``,
    imageLeft: icn,
    imageRight: bb
  },  {
    id: 21,
    title: "A Retenir",
    body: `Ho anao ze mamaky anty de mba lazao izy oe tena tikou izy tsisy mahasolo azy amny fiainako . Efa nomen'Andriamanitra chance vaovao zah par rapport amny zvtr efa vitako nefa tsy aiko ny naka izany chance izany . Tsy mahita ho avy mamiratra ah akotrany fisin'lah eo anilako , milaza mou izy oe refa tonga aty enao de aona aveo ,... Tena lazao izy oe tsy rarahako fa refa eo anilako izy de vitako fona ny mitraka amnze olana eo . Mifona ah amny tsy fahaizako ny manjo anazy hatrizay , namoraiko lotra leizy ka na izy nieritreritra oe tsy ho possible mitsy zany ,... Nefa tsarovy fa izy fona no manome hery ahy ivotra amny fiainana . Eny efa maro ny fifonana nataoko tamn'azy ka aleoko izy mitsy no isafidy oe anoratra chapitre hafa indray ve izay sa oe izay no farany . Iriko nefa oe ivoka mpandresy ao arinan'ity chapitre ty tsika roa`,
    imageLeft: nous,
    imageRight: bb
  }
];


function useKeyNavigation(onPrev: () => void, onNext: () => void) {
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onPrev, onNext]);
}

interface PageProps {
  title: string;
  body: string;
  imageLeft?: string;
  imageRight?: string;
  flipped?: boolean;
  style?: CSSProperties;
}

function Page({ title, body, imageLeft, flipped, style }: PageProps) {
  return (
    <div className={`page ${flipped ? 'flipped' : ''}`} role="article" aria-label={title} style={{ padding: "50px", ...style }}>
      <div className="page-layout">
        {/* Image gauche */}
        {imageLeft && (
          <div className="side-image left" style={{width :"300%"  , height : "100%"}}>
            <img src={imageLeft} alt="Illustration gauche" />
          </div>
        )}

        {/* Contenu central */}
        <div className="page-inner">
          <h2 className="page-title">{title}</h2>
          <div className="page-body">{body}</div>
        </div>

        {/* Image droite */}
        {/* {imageRight && (
          <div className="side-image right" style={{ width: "100%" }}>
            <img src={imageRight} alt="Illustration droite" />
          </div>
        )} */}
      </div>
    </div>
    
  );
}


export default function BookApp({ texts = EXAMPLE_TEXTS, pageSize = 1 }) {
  // texts: array d'objets {id, title, body}
  const [query, setQuery] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Filtrer les textes selon la recherche (titre + body)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return texts;
    return texts.filter(t => (t.title + ' ' + t.body).toLowerCase().includes(q));
  }, [texts, query]);

  useEffect(() => {
    // si le filtre réduit la liste et que l'index courant est hors-limite, reset
    if (currentIndex >= filtered.length) {
      const t = setTimeout(() => setCurrentIndex(0));
      return () => clearTimeout(t);
    }
  }, [filtered, currentIndex]);

  const total = filtered.length;

  function goPrev() {
    if (total === 0) return;
    setFlipped(true);
    setTimeout(() => {
      setCurrentIndex(i => (i - 1 + total) % total);
      setFlipped(false);
    }, 220);
  }
  function goNext() {
    if (total === 0) return;
    setFlipped(true);
    setTimeout(() => {
      setCurrentIndex(i => (i + 1) % total);
      setFlipped(false);
    }, 220);
  }

  useKeyNavigation(goPrev, goNext);

  function goToIndex(i: number) {
    if (i < 0 || i >= total) return;
    setFlipped(true);
    setTimeout(() => {
      setCurrentIndex(i);
      setFlipped(false);
    }, 220);
  }

  return (
    <div className="book-app">
      <header className="header">
        <h1 className="title">Mon Livre React</h1>
        <div className="controls">
          <input
            aria-label="Recherche dans le livre"
            placeholder="Recherche..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search"
          />
          <div className="pager">{total === 0 ? '0 pages' : `${currentIndex + 1} / ${total}`}</div>
        </div>
      </header>

      <main className="main">
        <aside className="toc">
          <h3>Table des matières</h3>
          <ul>
            {filtered.map((t, idx) => (
              <li key={t.id}>
                <button
                  className={`toc-item ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => goToIndex(idx)}
                >
                  {t.title}
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="muted">Aucun résultat</li>}
          </ul>
        </aside>

        <section className="reader" aria-live="polite">
          <div className="book">
            {filtered.slice(currentIndex, currentIndex + pageSize).map((t) => (
              <Page style={{width :"100%"}}
                    key={t.id}
                    title={t.title}
                    body={t.body}
                    flipped={flipped}
                    imageLeft={t.imageLeft}
                    imageRight={t.imageRight}
                    />
            ))}
          </div>

          <nav className="nav-buttons">
            <button onClick={goPrev} className="btn">← Précédent</button>
            <button onClick={goNext} className="btn">Suivant →</button>
          </nav>

          <div className="mobile-help">Utilise les flèches ← → pour naviguer</div>
        </section>
      </main>

      <footer className="footer">
        <small>Astuce : remplace le tableau de textes par tes contenus réels (JSON) ou récupère-les depuis une API.</small>
      </footer>

      {/* Styles simples intégrés pour faciliter l'essai */
 
}
      <style>{`
        :root{ --bg:#f6f7fb; --card:#fff; --muted:#6b7280; }
        .book-app{ font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; background:var(--bg); min-height:100vh; padding:20px; box-sizing:border-box }
        .header{ display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:18px }
        .title{ margin:0; font-size:20px }
        .controls{ display:flex; gap:8px; align-items:center }
        .search{ padding:8px 10px; border-radius:8px; border:1px solid #e5e7eb }
        .pager{ color:var(--muted); font-size:14px }
        .main{ display:flex; gap:50px }
        .toc{ width:220px; background:var(--card); padding:12px; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.04) }
        .toc h3{ margin:0 0 8px 0 }
        .toc ul{ list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:6px }
        .toc-item{ width:100%; text-align:left; background:transparent; border:none; padding:8px; border-radius:6px; cursor:pointer }
        .toc-item.active{ background:#eef2ff }
        .muted{ color:var(--muted) }
        .reader{ flex:1; display:flex; flex-direction:column; align-items:center }
        .book{ width:640px; max-width:100%; min-height:360px; perspective:1200px; display:flex; align-items:center; justify-content:center }
        .page{ display:flex; justify-content:center; align-items:center;  width:200%; min-height:320px; background:var(--card); border-radius:10px; box-shadow:0 8px 30px rgba(2,6,23,0.08); transform-origin:left center; transition:transform 220ms ease, box-shadow 220ms ease; overflow:hidden; display:flex; align-items:center; justify-content:center }
        .page.flipped{ transform: rotateY(-8deg) translateX(-6px); box-shadow:0 10px 40px rgba(2,6,23,0.12) }
        .page-inner{ padding:28px }
        .page-title{ margin:0 0 10px 0 }
        .page-body{ white-space:pre-wrap; color:#111827 }
        .page-illustration{ width:100%; text-align:center; margin-bottom:12px }
        .illustration-img{ max-width:100%; max-height:200px; border-radius:8px; object-fit:cover }
        .nav-buttons{ margin-top:14px; display:flex; gap:10px }
        .btn{ padding:8px 12px; border-radius:8px; border:1px solid #e5e7eb; background:transparent; cursor:pointer }
        .footer{ margin-top:18px; color:var(--muted) }
        .page-layout{ display:flex; width:100%; height:100%; align-items:center; justify-content:space-between; gap:12px }
        .side-image{ width:120px; height:100%; display:flex; align-items:center; justify-content:center }
        .side-image img{ max-width:100%; max-height:260px; object-fit:cover; border-radius:10px }
        .mobile-help{ margin-top:10px; color:var(--muted); font-size:13px }
        @media (max-width:900px){ .main{ flex-direction:column } .toc{ width:100%; order:2 } .reader{ order:1 } }
      `}</style>
    </div>
  );
}
