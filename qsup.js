/* ConcoursPro – banque supplémentaire (littérature, sciences, culture, maths, logique) */
(function(){
const tri=(l,g)=>l.map(x=>[h53(g+'|'+x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function ajoute(s,t,q,g,faux,e){g=String(g);const w=tri([...new Set(faux.map(String))].filter(x=>x!==g),q).slice(0,3);if(w.length==3)Q(s,t,q,g,w,e)}
/* table « clé|valeur » : question directe, puis inverse quand la valeur est unique */
function T(s,t,data,direct,inverse){
 const l=data.trim().split(/\s*[;\n]\s*/).filter(Boolean).map(x=>x.split('|')),n={};l.forEach(x=>n[x[1]]=(n[x[1]]||0)+1);
 l.forEach(([a,b])=>{const e=a+' : '+b+'.';ajoute(s,t,direct(a),b,l.map(x=>x[1]),e);
  if(inverse&&n[b]==1)ajoute(s,t,inverse(b),a,l.filter(x=>x[1]!==b).map(x=>x[0]),e)});
}
/* ===== Littérature ===== */
T('cg','Littérature',`
L'Aventure ambiguë|Cheikh Hamidou Kane
Les Bouts de bois de Dieu|Ousmane Sembène
Crépuscule des temps anciens|Nazi Boni
Le Devoir de violence|Yambo Ouologuem
Le Pleurer-Rire|Henri Lopes
Batouala|René Maran
L'Étrange Destin de Wangrin|Amadou Hampâté Bâ
Les Soleils des indépendances|Ahmadou Kourouma
Allah n'est pas obligé|Ahmadou Kourouma
Une si longue lettre|Mariama Bâ
La Grève des bàttu|Aminata Sow Fall
Sous l'orage|Seydou Badian
L'Enfant noir|Camara Laye
Une vie de boy|Ferdinand Oyono
Le Vieux Nègre et la médaille|Ferdinand Oyono
Ville cruelle|Eza Boto (Mongo Beti)
Le monde s'effondre|Chinua Achebe
La Vie et demie|Sony Labou Tansi
Chaka|Thomas Mofolo
Maïmouna|Abdoulaye Sadji
Climbié|Bernard Dadié
Trois prétendants, un mari|Guillaume Oyônô Mbia
La Tragédie du roi Christophe|Aimé Césaire
Cahier d'un retour au pays natal|Aimé Césaire
Chants d'ombre|Léopold Sédar Senghor
Le Parachutage|Norbert Zongo
Rougbêinga|Norbert Zongo
La Philosophie bantoue|Placide Tempels
La Crise du Muntu|Fabien Eboussi-Boulaga
Peau noire, masques blancs|Frantz Fanon
Nations nègres et culture|Cheikh Anta Diop
Gargantua|François Rabelais
Les Essais|Michel de Montaigne
Le Cid|Pierre Corneille
Andromaque|Jean Racine
L'Avare|Molière
Les Caractères|Jean de La Bruyère
La Princesse de Clèves|Madame de La Fayette
Candide|Voltaire
Les Lettres persanes|Montesquieu
Du contrat social|Jean-Jacques Rousseau
Le Mariage de Figaro|Beaumarchais
Manon Lescaut|L'abbé Prévost
Les Liaisons dangereuses|Choderlos de Laclos
Le Rouge et le Noir|Stendhal
Le Père Goriot|Honoré de Balzac
Madame Bovary|Gustave Flaubert
Les Misérables|Victor Hugo
Germinal|Émile Zola
Bel-Ami|Guy de Maupassant
Les Fleurs du mal|Charles Baudelaire
Les Méditations poétiques|Alphonse de Lamartine
Alcools|Guillaume Apollinaire
La Peste|Albert Camus
La Nausée|Jean-Paul Sartre
La Condition humaine|André Malraux
Le Petit Prince|Antoine de Saint-Exupéry
Le Deuxième Sexe|Simone de Beauvoir
Histoire et vérité|Paul Ricœur
Hamlet|William Shakespeare
Don Quichotte|Miguel de Cervantès
La Divine Comédie|Dante
L'Iliade|Homère
L'Énéide|Virgile
Crime et Châtiment|Fiodor Dostoïevski
Guerre et Paix|Léon Tolstoï
Le Vieil Homme et la Mer|Ernest Hemingway`,a=>`Qui a écrit « ${a} » ?`,b=>`Laquelle de ces œuvres a été écrite par ${b} ?`);
T('cg','Littérature',`
Humanisme|XVIe siècle;Classicisme|XVIIe siècle;Les Lumières|XVIIIe siècle;Romantisme|première moitié du XIXe siècle;Surréalisme|années 1920;Négritude|années 1930;Nouveau Roman|années 1950`,a=>`À quelle période rattache-t-on principalement ce mouvement : ${a} ?`,b=>`Quel mouvement littéraire correspond à la période suivante : ${b} ?`);
T('fr','Figures de style',`
une métaphore|comparaison sans mot de comparaison
une comparaison|rapprochement de deux éléments à l'aide d'un outil comme « tel »
un oxymore|union de deux mots de sens contraire
une antithèse|opposition de deux idées dans une phrase
une hyperbole|exagération pour frapper l'esprit
une litote|dire peu pour suggérer beaucoup
un euphémisme|adoucissement d'une réalité pénible
une personnification|attribution de traits humains à une chose ou un animal
une anaphore|répétition d'un mot en début de vers ou de phrases
une métonymie|désignation d'une chose par une autre qui lui est liée
une allitération|répétition d'un même son consonne
une assonance|répétition d'un même son voyelle
une périphrase|expression de plusieurs mots à la place d'un seul
une gradation|succession de termes d'intensité croissante ou décroissante
un chiasme|disposition croisée de type AB / BA
un pléonasme|répétition inutile d'une même idée
une ellipse|omission de mots sans gêner la compréhension
une allégorie|représentation concrète d'une idée abstraite`,a=>`Quelle est la définition : ${a} ?`,b=>`Quelle figure de style désigne : « ${b} » ?`);
T('fr','Vocabulaire',`
Une sinécure|un emploi bien payé demandant peu de travail
Un hagiographe|un auteur qui écrit la vie des saints
Un mémorialiste|un auteur de mémoires historiques
La gérontocratie|le gouvernement par les anciens
La ploutocratie|le gouvernement par les plus riches
La méritocratie|le pouvoir fondé sur le mérite
La kleptocratie|un pouvoir qui détourne les biens publics
L'autarcie|le fait de vivre de ses seules ressources
L'acculturation|la transformation d'une culture au contact d'une autre
Un philanthrope|celui qui aime et aide ses semblables
Un misanthrope|celui qui fuit et n'aime pas les hommes
Un polyglotte|celui qui parle plusieurs langues
Un autodidacte|celui qui s'est instruit seul
Un néophyte|un débutant dans un domaine
Un érudit|une personne au savoir très étendu
La prodigalité|la tendance à dépenser sans compter
La parcimonie|une économie très stricte
L'altruisme|le souci désintéressé des autres
L'égocentrisme|la tendance à tout ramener à soi
La xénophobie|l'hostilité envers les étrangers
Une amnistie|une loi qui efface des condamnations
Un armistice|la suspension des combats par accord
Un plébiscite|un vote du peuple pour approuver un homme ou un acte
Une diatribe|une critique violente
Un panégyrique|un éloge solennel
Une épitaphe|une inscription sur un tombeau
Un anachronisme|une erreur de date ou d'époque
Un paradoxe|une idée qui heurte le sens commun
Un truisme|une vérité évidente et banale
La résilience|la capacité à se relever après un choc
L'ubiquité|le fait d'être partout à la fois
La pérennité|le caractère de ce qui dure longtemps
Éphémère|qui dure très peu de temps
Prolixe|qui parle ou écrit trop longuement
Laconique|qui s'exprime en peu de mots
Perspicace|qui comprend vite et avec finesse
Pusillanime|qui manque de courage
Magnanime|qui pardonne avec générosité
Irascible|qui se met facilement en colère
Placide|qui reste calme et paisible
Inéluctable|que l'on ne peut pas éviter
Fallacieux|qui cherche à tromper
Obsolète|dépassé et hors d'usage
Idoine|parfaitement approprié
Sibyllin|obscur et difficile à comprendre
Versatile|qui change souvent d'avis
Opiniâtre|tenace et obstiné
Frugal|qui se contente d'une nourriture simple`,a=>`Que désigne le mot « ${a.replace(/^(Une?|La|Le|L')\s*/,'')}» ?`.replace('»',' »').replace('  »',' »'),b=>`Quel mot correspond à cette définition : « ${b} » ?`);
T('fr','Vocabulaire',`
Ne faire ni une ni deux|agir sans hésiter
Mettre la charrue avant les bœufs|faire les choses dans le désordre
Avoir un poil dans la main|être très paresseux
Poser un lapin|ne pas venir à un rendez-vous
Tirer le diable par la queue|avoir du mal à vivre faute d'argent
Jeter l'éponge|abandonner
Mettre les pieds dans le plat|aborder maladroitement un sujet délicat
Couper la poire en deux|faire un compromis
Avoir la puce à l'oreille|avoir des soupçons
Tomber dans les pommes|s'évanouir
Prendre ses jambes à son cou|s'enfuir très vite
Vendre la mèche|révéler un secret
Coûter les yeux de la tête|coûter très cher
Avoir le cœur sur la main|être très généreux
Donner sa langue au chat|renoncer à deviner
Se noyer dans un verre d'eau|être débordé par une petite difficulté
Chercher midi à quatorze heures|compliquer ce qui est simple
Mettre de l'eau dans son vin|modérer ses exigences
Avoir d'autres chats à fouetter|avoir des affaires plus importantes
Faire la sourde oreille|feindre de ne pas entendre
Être dans la lune|être distrait
Remuer ciel et terre|tout tenter pour réussir
Avoir une dent contre quelqu'un|lui garder rancune
Brûler les étapes|aller trop vite`,a=>`Que signifie l'expression « ${a} » ?`,b=>`Quelle expression signifie « ${b} » ?`);
/* ===== Sciences ===== */
T('cg','Sciences',`
la zoologie|les animaux;la botanique|les végétaux;la géologie|la structure et l'histoire de la Terre;la pédologie|les sols;l'entomologie|les insectes;l'ornithologie|les oiseaux;l'ichtyologie|les poissons;la mycologie|les champignons;la cytologie|les cellules;l'histologie|les tissus;la cardiologie|le cœur;la néphrologie|les reins;la dermatologie|la peau;l'hématologie|le sang;l'ophtalmologie|les yeux;la pneumologie|les poumons;la neurologie|le système nerveux;la pédiatrie|les maladies de l'enfant;la gériatrie|les maladies des personnes âgées;la sismologie|les séismes;la volcanologie|les volcans;la météorologie|le temps qu'il fait;l'hydrologie|les eaux de la Terre;la paléontologie|les fossiles;l'archéologie|les vestiges des sociétés passées;la démographie|les populations humaines;la toponymie|les noms de lieux;l'étymologie|l'origine des mots;la numismatique|les monnaies et médailles;la philatélie|les timbres`,a=>`Qu'étudie principalement ${a} ?`,b=>`Quelle discipline s'intéresse principalement à : ${b} ?`);
T('cg','Santé et environnement',`
L'insuline|le pancréas;La thyroxine|la thyroïde;L'adrénaline|les glandes surrénales;L'ocytocine|la post-hypophyse (qui la libère);La testostérone|les testicules;La progestérone|le corps jaune et le placenta;L'hormone de croissance|l'antéhypophyse;La bile|le foie;La mélatonine|la glande pinéale`,a=>`Quel organe ou quelle glande produit principalement ceci : ${a} ?`);
T('cg','Santé et environnement',`
La vitamine A|troubles de la vision nocturne;La vitamine B1|béribéri;La vitamine B3|pellagre;La vitamine B12|anémie pernicieuse;La vitamine C|scorbut;La vitamine D|rachitisme;La vitamine K|troubles de la coagulation;L'iode|goitre;Le fer|anémie ferriprive`,a=>`Quelle affection est liée à la carence suivante : ${a} ?`,b=>`Quelle carence provoque : ${b} ?`);
T('cg','Santé et environnement',`
le paludisme|un parasite (Plasmodium);la tuberculose|une bactérie (bacille de Koch);le sida|un virus (VIH);le choléra|une bactérie (vibrion);la rougeole|un virus (paramyxovirus);la bilharziose|un ver (schistosome);la méningite à méningocoque|une bactérie (méningocoque);la poliomyélite|un virus (poliovirus);le tétanos|une bactérie (bacille de Nicolaier);l'amibiase|un parasite (amibe)`,a=>`Quel agent est responsable de la maladie suivante : ${a} ?`);
T('cg','Sciences',`
la force|le newton;l'énergie|le joule;la puissance|le watt;la pression|le pascal;la tension électrique|le volt;l'intensité électrique|l'ampère;la résistance électrique|l'ohm;la fréquence|le hertz;la charge électrique|le coulomb;la capacité d'un condensateur|le farad;l'inductance|le henry;le flux magnétique|le weber;le champ magnétique|le tesla;la température absolue|le kelvin;la quantité de matière|la mole;l'intensité lumineuse|la candela;la masse|le kilogramme;l'activité radioactive|le becquerel`,a=>`Quelle est l'unité SI de cette grandeur : ${a} ?`,b=>`Quelle grandeur se mesure avec cette unité SI : ${b} ?`);
T('cg','Sciences',`
le baromètre|la pression atmosphérique;le thermomètre|la température;l'anémomètre|la vitesse du vent;le pluviomètre|la quantité de pluie;l'hygromètre|l'humidité de l'air;l'ampèremètre|l'intensité du courant;le voltmètre|la tension électrique;l'ohmmètre|la résistance électrique;le dynamomètre|une force;le sismographe|les secousses de la Terre;le tensiomètre|la pression artérielle;l'odomètre|la distance parcourue;l'alcoomètre|le degré d'alcool;le luxmètre|l'éclairement;le sonomètre|le niveau sonore;le manomètre|la pression d'un fluide`,a=>`Que mesure ${a} ?`,b=>`Quel instrument mesure ${b} ?`);
T('cg','Sciences',`
H2O|l'eau;CO2|le dioxyde de carbone;CO|le monoxyde de carbone;NaCl|le chlorure de sodium;HCl|le chlorure d'hydrogène;H2SO4|l'acide sulfurique;HNO3|l'acide nitrique;NaOH|l'hydroxyde de sodium;CaCO3|le carbonate de calcium;NH3|l'ammoniac;CH4|le méthane;C2H6|l'éthane;C3H8|le propane;C4H10|le butane;C2H4|l'éthylène;C2H2|l'acétylène;C2H5OH|l'éthanol;CH3OH|le méthanol;CH3COOH|l'acide éthanoïque;C6H12O6|le glucose;O3|l'ozone;H2O2|le peroxyde d'hydrogène;SO2|le dioxyde de soufre;KOH|l'hydroxyde de potassium;CaO|l'oxyde de calcium;C6H6|le benzène`,a=>`Quel composé a pour formule ${a} ?`,b=>`Quelle est la formule chimique de ce composé : ${b} ?`);
const EL='Hydrogène,Hélium,Lithium,Béryllium,Bore,Carbone,Azote,Oxygène,Fluor,Néon,Sodium,Magnésium,Aluminium,Silicium,Phosphore,Soufre,Chlore,Argon,Potassium,Calcium,Scandium,Titane,Vanadium,Chrome,Manganèse,Fer,Cobalt,Nickel,Cuivre,Zinc'.split(',');
T('cg','Sciences',EL.map((e,i)=>e+'|'+(i+1)).join(';'),a=>`Quel est le numéro atomique de cet élément : ${a} ?`,b=>`Quel élément a pour numéro atomique ${b} ?`);
T('cg','Sciences',`
la pénicilline|Alexander Fleming;le vaccin contre la rage|Louis Pasteur;le radium|Pierre et Marie Curie;la loi de la gravitation universelle|Isaac Newton;la théorie de la relativité|Albert Einstein;la dynamite|Alfred Nobel;le paratonnerre|Benjamin Franklin;la pile électrique|Alessandro Volta;le bacille de la tuberculose|Robert Koch;la vaccination contre la variole|Edward Jenner;la théorie de l'évolution par sélection naturelle|Charles Darwin;les lois de l'hérédité|Gregor Mendel;le tableau périodique des éléments|Dmitri Mendeleïev;les rayons X|Wilhelm Röntgen;l'écriture pour aveugles|Louis Braille;la circulation sanguine|William Harvey;l'imprimerie à caractères mobiles en Europe|Johannes Gutenberg`,a=>`Qui est à l'origine de ceci : ${a} ?`,b=>`Que doit-on à ${b} ?`);
/* ===== Philosophie, géographie, histoire ===== */
T('cg','Personnalités',`
« Je pense, donc je suis »|Descartes;« Connais-toi toi-même » (maxime reprise comme devise)|Socrate;« L'existence précède l'essence »|Sartre;« L'homme est un loup pour l'homme » (formule reprise dans le Léviathan et le De Cive)|Hobbes;« La religion est l'opium du peuple »|Marx;« Dieu est mort »|Nietzsche;l'allégorie de la caverne|Platon;l'impératif catégorique|Kant;la théorie de la séparation des pouvoirs dans De l'esprit des lois|Montesquieu;la loi des trois états|Auguste Comte;l'inconscient et la psychanalyse|Freud;la volonté générale|Rousseau;la main invisible du marché|Adam Smith;« On ne naît pas femme : on le devient »|Simone de Beauvoir`,a=>`À quel penseur associe-t-on ceci : ${a} ?`);
T('cg','Géographie du monde',`
Albanie|Tirana;Andorre|Andorre-la-Vieille;Arménie|Erevan;Autriche|Vienne;Azerbaïdjan|Bakou;Afghanistan|Kaboul;Arabie saoudite|Riyad;Bangladesh|Dacca;Bahamas|Nassau;Bhoutan|Thimphou;Biélorussie|Minsk;Bulgarie|Sofia;Cambodge|Phnom Penh;Chypre|Nicosie;Corée du Sud|Séoul;Corée du Nord|Pyongyang;Costa Rica|San José;Croatie|Zagreb;Danemark|Copenhague;Équateur|Quito;Estonie|Tallinn;Finlande|Helsinki;Géorgie|Tbilissi;Guatemala|Guatemala;Haïti|Port-au-Prince;Honduras|Tegucigalpa;Hongrie|Budapest;Indonésie|Jakarta;Irak|Bagdad;Iran|Téhéran;Irlande|Dublin;Islande|Reykjavik;Jamaïque|Kingston;Jordanie|Amman;Koweït|Koweït City;Laos|Vientiane;Lettonie|Riga;Liban|Beyrouth;Lituanie|Vilnius;Malaisie|Kuala Lumpur;Maldives|Malé;Mongolie|Oulan-Bator;Népal|Katmandou;Nicaragua|Managua;Nouvelle-Zélande|Wellington;Ouzbékistan|Tachkent;Pakistan|Islamabad;Panama|Panama;Paraguay|Asuncion;Pays-Bas|Amsterdam;Philippines|Manille;Qatar|Doha;Roumanie|Bucarest;Serbie|Belgrade;Slovaquie|Bratislava;Slovénie|Ljubljana;Suède|Stockholm;Syrie|Damas;Tadjikistan|Douchanbé;Thaïlande|Bangkok;Tchéquie|Prague;Ukraine|Kiev;Uruguay|Montevideo;Venezuela|Caracas;Vietnam|Hanoï;Yémen|Sanaa;Botswana|Gaborone;Burundi|Gitega;Comores|Moroni;Djibouti|Djibouti-ville;Érythrée|Asmara;Guinée équatoriale|Malabo;Lesotho|Maseru;Malawi|Lilongwe;Mozambique|Maputo;Namibie|Windhoek;Somalie|Mogadiscio;Soudan du Sud|Djouba;Zimbabwe|Harare;Seychelles|Victoria;Maurice|Port-Louis;Centrafrique|Bangui;Guinée-Bissau|Bissau`,a=>`Quelle est la capitale de ce pays : ${a} ?`,b=>`${b} est la capitale de quel pays ?`);
T('cg','Histoire du monde',`
La chute de l'Empire romain d'Occident|476;La prise de Constantinople par les Ottomans|1453;L'arrivée de Christophe Colomb en Amérique|1492;La Déclaration d'indépendance des États-Unis|1776;La prise de la Bastille|1789;L'abolition définitive de l'esclavage dans les colonies françaises|1848;La conférence de Berlin sur l'Afrique (ouverture)|1884;Le début de la Première Guerre mondiale|1914;La révolution d'Octobre en Russie|1917;Le traité de Versailles|1919;La grande crise économique avec le krach de Wall Street|1929;Le début de la Seconde Guerre mondiale|1939;La création de l'ONU|1945;La Déclaration universelle des droits de l'homme|1948;La création de l'OTAN|1949;La conférence de Bandung|1955;Le traité de Rome instituant la CEE|1957;La construction du mur de Berlin|1961;La création de l'OUA|1963;Le premier pas de l'Homme sur la Lune|1969;La chute du mur de Berlin|1989;La libération de Nelson Mandela|1990;La disparition de l'URSS|1991;Le génocide des Tutsi au Rwanda|1994;La naissance de l'OMC|1995;Le lancement de l'Union africaine|2002`,a=>`En quelle année s'est produit cet événement : ${a} ?`,b=>`Quel événement date de ${b} ?`);
/* ===== Transport, commerce, droit ===== */
T('dn','Commerce et intégration',`
un port sec|un terminal intérieur relié à un port maritime
le transport multimodal|un contrat unique utilisant plusieurs modes de transport
le cabotage|le transport entre les ports d'un même pays
un oléoduc|une canalisation transportant des hydrocarbures liquides
un gazoduc|une canalisation transportant du gaz
les surestaries|les frais dus pour un dépassement du délai de chargement ou déchargement
le fret|les marchandises transportées ou le prix de leur transport
un connaissement|le titre de transport maritime des marchandises
une lettre de voiture|le document du transport routier de marchandises
une lettre de transport aérien|le document du transport de marchandises par avion
un transitaire|un intermédiaire qui organise le passage des marchandises
un commissionnaire en douane|un professionnel qui accomplit les formalités douanières pour autrui
un conteneur|une caisse normalisée pour le transport des marchandises
le groupage|la réunion de petits envois en une seule expédition
le dégroupage|la séparation d'un envoi groupé en plusieurs lots
un Incoterm|une règle répartissant frais et risques entre vendeur et acheteur`,a=>`En commerce international, que désigne ${a} ?`,b=>`Quel terme correspond à : « ${b} » ?`);
T('dr','Institutions',`
une loi|un texte voté par le Parlement
un décret|un acte réglementaire du chef de l'État ou du Premier ministre
un arrêté|un acte pris par un ministre, un gouverneur ou un maire
une circulaire|une instruction adressée aux services pour appliquer un texte
une ordonnance du gouvernement|un acte pris sur habilitation dans le domaine de la loi
un référendum|la consultation directe du peuple sur un texte
la promulgation|l'acte qui rend la loi exécutoire
l'abrogation|la suppression d'un texte pour l'avenir
la jurisprudence|l'ensemble des décisions rendues par les juridictions
la doctrine|les opinions des auteurs et juristes
une fédération|un État composé d'États fédérés soumis à une constitution commune
une confédération|une union d'États souverains fondée sur un traité
la décentralisation|le transfert de compétences à des collectivités élues
la déconcentration|la délégation de pouvoirs à des agents de l'État sur le terrain
un procès-verbal|un acte qui constate officiellement des faits
un compte rendu|la relation fidèle d'une réunion ou d'un événement
un rapport administratif|un document qui expose, analyse et propose
une note de service|un document interne transmettant des instructions
l'arbitrage|le règlement d'un litige par un tiers choisi qui rend une sentence
la médiation|l'aide d'un tiers qui propose une solution sans l'imposer`,a=>`En droit et en administration, que désigne ${a} ?`,b=>`Quel terme correspond à : « ${b} » ?`);
/* ===== Calculs et logique ===== */
let graine=2027;const al=(a,b)=>{graine=(graine*48271)%2147483647;return a+graine%(b-a+1)};
function serie(s,t,n,f){let fait=0;const vus=new Set();for(let i=0;i<n*20&&fait<n;i++){const r=f();if(!r||vus.has(r[0]))continue;vus.add(r[0]);const[q,g,e,faux]=r;
 ajoute(s,t,q,g,faux||[g+1,g-1,g+2,g-2,g+3,g+5,g-3,g+10].filter(x=>g<0||x>=0),e);fait++}}
serie('lg','Suites logiques',120,()=>{const a=al(10,60),p=al(1,5),m=al(1,5);if(p==m)return;const s=[a];for(let i=0;i<5;i++)s.push(s[i]+(i%2?p:-m));return[`Complétez la suite : ${s.join(' – ')} – ?`,s[5]+p,`On alterne −${m} et +${p}.`]});
serie('lg','Suites logiques',120,()=>{const a=al(1,30),b=al(31,70),x=al(2,9),y=al(2,9);return[`Deux suites sont mêlées : ${a} – ${b} – ${a+x} – ${b-y} – ${a+2*x} – ${b-2*y} – ?`,a+3*x,`Les termes de rang impair augmentent de ${x}.`]});
serie('lg','Suites logiques',100,()=>{const a=al(1,12),p=al(1,9);let v=a;const s=[v];for(let i=0;i<4;i++){v=i%2?v+p:v*2;s.push(v)}return[`Complétez : ${s.join(' – ')} – ?`,v*2,`On alterne ×2 et +${p}.`]});
serie('lg','Problèmes',90,()=>{const L=al(3,20)*3,l=al(2,12)*3;if(l>=L)return;const g=2*(L+l)/3;return[`Un jardin rectangulaire de ${L} m sur ${l} m est clôturé avec un poteau tous les 3 m, sans ouverture. Combien de poteaux faut-il ?`,g,'Sur un contour fermé : périmètre ÷ intervalle.']});
serie('lg','Problèmes',9,()=>{const n=al(2,10);return[`Sur un damier de ${n} × ${n} cases, combien de carrés de toutes tailles peut-on compter ?`,n*(n+1)*(2*n+1)/6,'1² + 2² + … + n².']});
serie('lg','Problèmes',80,()=>{const n=al(5,45);return[`Lors d'une réunion, ${n} personnes se serrent toutes la main une fois. Combien y a-t-il de poignées de main ?`,n*(n-1)/2,'n(n − 1) ÷ 2.']});
serie('lg','Problèmes',100,()=>{const d=al(2,6),j=al(3,12),k=al(2,4),o=d*k;const t=al(2,10);return[`${d} ouvriers font un travail en ${j*k*t} jours. Au même rythme, combien de jours faut-il à ${o} ouvriers ?`,j*t*k/k,'Plus d\'ouvriers, moins de jours : ouvriers × jours reste constant.']});
serie('ma','Algèbre',120,()=>{const r=al(-9,9),s=al(-9,9);if(r>=s)return;const b=-(r+s),c=r*s,m=(v,x)=>v==0?'':` ${v<0?'−':'+'} ${Math.abs(v)==1&&x?'':Math.abs(v)}${x}`,f=(u,v)=>`{${Math.min(u,v)} ; ${Math.max(u,v)}}`;
 return[`Les solutions de x²${m(b,'x')}${m(c,'')} = 0 sont :`,f(r,s),`On vérifie que la somme vaut ${r+s} et le produit ${c}.`,[f(-r,-s),f(r+1,s),f(r,s+1),f(r-1,s-1),f(r+2,s+1)]]});
serie('ma','Algèbre',100,()=>{const a=al(1,6),b=al(-9,9),c=al(-9,9);if(!b||!c)return;const D=b*b-4*a*c,m=(v,x)=>(v<0?' − ':' + ')+(x&&Math.abs(v)==1?'':Math.abs(v))+(x||'');return[`Quel est le discriminant du trinôme ${a==1?'':a}x²${m(b,'x')}${m(c)} ?`,D,'Δ = b² − 4ac.',[D+4,D-4,b*b+4*a*c,D+1,b*b-a*c,-D]]});
serie('ma','Algèbre',100,()=>{const a=al(2,9),b=al(2,9),x=al(1,8);return[`Soit f(x) = ${a}x² + ${b}x. Que vaut f′(${x}) ?`,2*a*x+b,'f′(x) = 2ax + b.']});
serie('ma','Algèbre',80,()=>{const a=al(2,9),n=al(3,7),q=al(2,3),S=a*(q**n-1)/(q-1);return[`La somme des ${n} premiers termes d'une suite géométrique de raison ${q} est ${S}. Quel est le premier terme ?`,a,'S = a × (qⁿ − 1) ÷ (q − 1).']});
serie('ma','Calcul numérique',110,()=>{const r=al(2,9),v=al(2,9),b=al(1,6),N=r+v+b,p=(x,y)=>x+'/'+y;return[`Une urne contient ${r} boules rouges, ${v} vertes et ${b} bleue${b>1?'s':''}. On tire une boule. Quelle est la probabilité qu'elle ne soit pas rouge ?`,p(v+b,N),'Cas favorables ÷ cas possibles (fraction non simplifiée).',[p(r,N),p(v,N),p(b,N),p(v+b,N+1),p(v+b+1,N)]]});
serie('cg','Sciences',120,()=>{const R=al(2,60),I=al(2,12);return[`Une résistance de ${R} Ω est traversée par un courant de ${I} A. Quelle est la tension à ses bornes, en volts ?`,R*I,'Loi d\'Ohm : U = R × I.',[R+I,R*(I+1),R*(I-1),R*I+10,(R+1)*I]]});
serie('cg','Sciences',100,()=>{const m=al(1,40)*2,v=al(2,25);return[`Quelle est l'énergie cinétique, en joules, d'un corps de ${m} kg se déplaçant à ${v} m/s ?`,m*v*v/2,'Ec = ½ m v².',[m*v*v,m*v/2,m*v,m*v*v/4,m*v*v/2+m]]});
serie('cg','Sciences',90,()=>{const i=al(2,29),A=2*(i+1)+al(0,3),Z=i+1;return[`Un noyau de l'élément ${EL[i]} a pour numéro atomique ${Z} et pour nombre de masse ${A}. Combien a-t-il de neutrons ?`,A-Z,'Neutrons = A − Z.']});
})();
