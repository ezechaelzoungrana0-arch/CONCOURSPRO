/* ConcoursPro – français niveau Terminale : figures de style, vocabulaire, grammaire, orthographe, littérature */
(function(){
const tri=(l,g)=>l.map(x=>[h53(g+'|'+x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function ajoute(t,q,g,faux,e){const w=tri([...new Set(faux)].filter(x=>x!==g),q).slice(0,3);if(w.length==3)Q('fr',t,q,g,w,e)}
const lignes=d=>d.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const paires=d=>lignes(d).join(';').split(';').map(x=>x.split('|')).filter(x=>x.length>1);
function T(t,data,direct,inverse){
 const l=paires(data),n={};l.forEach(x=>n[x[1]]=(n[x[1]]||0)+1);
 l.forEach(([a,b])=>{const e=a+' : '+b+'.';ajoute(t,direct(a),b,l.map(x=>x[1]),e);if(inverse&&n[b]==1)ajoute(t,inverse(b),a,l.filter(x=>x[1]!==b).map(x=>x[0]),e)});
}
/* ===== Figures de style : reconnaître sur un exemple ===== */
const FIG={
'Métaphore':['une comparaison sans outil de comparaison',`Cet homme est un lion au combat.
Ta mère est le pilier de la maison.
La vie est un long voyage.
Ses yeux sont deux étoiles.
Le savoir est une lumière.
Cette ville est une fourmilière.
La jeunesse est le printemps de la vie.
Mon grand-père est une bibliothèque.`],
'Comparaison':['deux éléments rapprochés par un mot-outil',`Il court comme une gazelle.
Elle est belle comme le jour.
Ses mains sont rudes ainsi que l'écorce.
Il dort tel un bébé.
La foule avançait pareille à un fleuve.
Ce garçon est têtu comme une mule.
Son visage brillait comme un miroir.
Il nage aussi vite qu'un poisson.`],
'Hyperbole':['une exagération',`Je meurs de faim.
Je te l'ai répété mille fois.
Il a versé des torrents de larmes.
Ce sac pèse une tonne.
J'ai une montagne de devoirs.
Toute la terre connaît cette nouvelle.
Il fait si chaud que les pierres fondent.
Elle a attendu une éternité au guichet.`],
'Litote':['on dit moins pour faire entendre plus',`Va, je ne te hais point.
Ce plat n'est pas mauvais du tout.
Il n'est pas sot, ce garçon.
Ce n'est pas la première fois qu'il ment, tu sais.
Je ne suis pas mécontent de ce résultat.
Cette maison n'est pas des plus petites.
Il n'ignore pas les règles.
Ton travail n'est pas sans qualités.`],
'Euphémisme':['on adoucit une réalité pénible',`Il nous a quittés la nuit dernière.
Ce pays compte beaucoup de personnes du troisième âge.
L'entreprise va remercier dix employés.
Il s'est endormi pour toujours.
Elle est partie pour son dernier voyage.
Ce monsieur est un peu dur d'oreille.
Nous vivons une période de croissance négative.
Il n'est plus de ce monde.`],
'Personnification':['on prête un comportement humain à ce qui ne l\'est pas',`Le vent murmurait des secrets aux arbres.
La nuit tend les bras au village.
Le soleil se réveille et salue la plaine.
La forêt pleure ses arbres abattus.
La ville dort paisiblement.
L'harmattan mord les visages.
La misère frappe à la porte.
La rivière chante sa joie.`],
'Oxymore':['deux mots contraires réunis dans le même groupe',`Cette obscure clarté tombait des étoiles.
Il régnait un silence assourdissant.
Elle avait un sourire triste et joyeux, une douce amertume.
C'est un illustre inconnu.
Ils se livraient une guerre pacifique.
Quelle sublime horreur !
Il avançait avec une lenteur précipitée.
Son regard avait une douce violence.`],
'Antithèse':['deux idées opposées mises en parallèle',`Ici la richesse s'étale, là-bas la misère se cache.
Il était petit par la taille mais grand par le cœur.
Le jour il travaille, la nuit il étudie.
Les uns rient, les autres pleurent.
Je vis, je meurs.
Hier esclave, aujourd'hui maître.
La nuit tombe sur la ville, mais le jour se lève dans les cœurs.
Paroles de paix, actes de guerre.`],
'Anaphore':['un même mot répété en tête de phrases ou de vers',`Partout la joie, partout les chants, partout la danse.
Il faut lire, il faut écrire, il faut recommencer.
Mon pays est beau. Mon pays est fier. Mon pays est debout.
Toujours apprendre, toujours chercher, toujours avancer.
Je me souviens de l'école. Je me souviens du maître. Je me souviens de la cloche.
Debout les jeunes ! Debout les femmes ! Debout le peuple !
Rien ne l'arrête, rien ne l'effraie, rien ne le lasse.
Liberté pour penser, liberté pour parler, liberté pour vivre.`],
'Gradation':['des termes rangés par intensité croissante ou décroissante',`Va, cours, vole et nous venge.
Il murmura, parla, cria, hurla.
C'est un roc, c'est un pic, c'est un cap, c'est une péninsule.
Une heure, une minute, une seconde encore.
Il perdit son argent, sa maison, sa raison.
Un souffle, une brise, un vent, un ouragan.
Je suis surpris, stupéfait, foudroyé.
Il marcha, trotta, puis galopa.`],
'Métonymie':['une chose désignée par une autre qui lui est liée',`Nous avons bu un verre.
Il lit un Victor Hugo.
Toute la salle a applaudi.
La Maison Blanche a publié un communiqué.
Il vit de sa plume.
Ouagadougou a décidé de renforcer la sécurité.
La cuisine entière se régalait.
Elle a mangé toute son assiette.`],
'Périphrase':['plusieurs mots remplacent un seul',`L'astre du jour se lève à l'est.
Le roi des animaux rugit dans la savane.
La ville lumière attire les touristes.
Le pays des hommes intègres est fier de sa culture.
La messagère de la nuit éclaire le village.
L'or blanc fait vivre de nombreux paysans.
Le vaisseau du désert traverse les dunes.
La gent ailée chante à l'aube.`],
'Allitération':['répétition d\'un même son consonne',`Pour qui sont ces serpents qui sifflent sur vos têtes ?
Les chaussettes de l'archiduchesse sont sèches.
Tonton, ton thé t'a-t-il ôté ta toux ?
Un chasseur sachant chasser sait chasser sans son chien.
Le bruit du tambour tambourine et trouble la brousse.
La pluie plate plaque les plantes de la plaine.
Des fleurs fragiles frémissent au frais.
Six cyprès sinistres sifflaient sans cesse.`],
'Pléonasme':['répétition inutile d\'une même idée',`Il faut monter en haut.
Elle est descendue en bas.
Je l'ai vu de mes propres yeux vu.
Ils ont reculé en arrière.
C'est le seul et unique monopole exclusif.
Il faut prévoir à l'avance.
Nous allons collaborer ensemble.
Il est sorti dehors.`],
'Chiasme':['construction croisée de type AB / BA',`Il faut manger pour vivre et non pas vivre pour manger.
Un pour tous, tous pour un.
Blanc devant, derrière blanc.
La neige fait au nord ce qu'au sud fait le sable.
Il riait le matin ; le soir, il pleurait.
Vivre simplement pour que simplement vivent les autres.
Bonnet blanc et blanc bonnet.
Elle chantait la joie, la tristesse elle la taisait.`],
'Apostrophe':['on interpelle directement un être ou une chose',`Ô temps, suspends ton vol !
Afrique, mon Afrique, lève-toi !
Ô mort, où est ta victoire ?
Soleil, pourquoi nous brûles-tu ainsi ?
Toi, ma savane, je ne t'oublie pas.
Ô Liberté, que de sacrifices pour toi !
Mère, écoute la voix de ton fils.
Ô nuit, garde mon secret.`],
'Question rhétorique':['une question qui n\'attend pas de réponse',`Qui ne souhaite pas le bonheur de ses enfants ?
Faut-il être aveugle pour ne pas voir cela ?
N'avons-nous pas assez souffert ?
Peut-on rester indifférent devant la misère ?
Est-ce ainsi que l'on traite un ami ?
Qui oserait dire que l'école est inutile ?
À quoi bon se plaindre sans agir ?
Comment oublier un tel bienfait ?`],
'Antiphrase':['on dit le contraire de ce que l\'on pense, par ironie',`Bravo ! Tu as encore cassé le seul verre qui restait.
Quel beau temps ! dit-il sous l'orage.
Félicitations pour ton zéro en dictée !
C'est du propre, toute cette boue dans le salon !
Charmant, ton ami qui insulte tout le monde.
Merci de m'avoir réveillé à trois heures du matin !
Quelle rapidité : tu arrives seulement trois heures en retard.
Joli travail, la moitié du mur est tombée.`]};
const noms=Object.keys(FIG);
noms.forEach(f=>lignes(FIG[f][1]).forEach(ex=>ajoute('Figures de style',`Quelle figure de style reconnaît-on ici : « ${ex} »`,f,
 noms.filter(n=>n!=f&&!(f=='Oxymore'&&n=='Antithèse')&&!(f=='Antithèse'&&(n=='Oxymore'||n=='Chiasme'))&&!(f=='Chiasme'&&n=='Antithèse')&&!(f=='Question rhétorique'&&n=='Apostrophe')&&!(f=='Apostrophe'&&(n=='Question rhétorique'||n=='Personnification'))),`${f} : ${FIG[f][0]}.`)));
/* ===== Vocabulaire : synonymes et antonymes ===== */
T('Vocabulaire',`
abolir|supprimer;acquiescer|approuver;admonester|réprimander;affable|aimable;aguerri|expérimenté;altier|hautain;amalgame|mélange;ambigu|équivoque;anodin|insignifiant;apathie|indolence
ardu|difficile;assidu|régulier;atterré|consterné;austère|sévère;avanie|humiliation;belliqueux|guerrier;bévue|erreur grossière;blâmer|désapprouver;cacophonie|tintamarre;candide|naïf
chimère|illusion;circonspect|prudent;clémence|indulgence;cohue|bousculade;concis|bref;conjecture|supposition;corroborer|confirmer;cupide|avide;débonnaire|bienveillant;dédain|mépris
déférence|respect;dénuement|misère;désinvolte|sans-gêne;diligent|empressé;discorde|désaccord;éluder|esquiver;émérite|chevronné;endiguer|contenir;ennui|lassitude;équité|justice
éreinté|épuisé;exhorter|encourager;exigu|étroit;fébrile|agité;félonie|trahison;flagorner|flatter;fortuit|accidentel;fustiger|critiquer vivement;galvaniser|enthousiasmer;gratifier|récompenser
hâbleur|vantard;hermétique|impénétrable;hostilité|inimitié;illicite|interdit;impavide|intrépide;impétueux|fougueux;incurie|négligence;indigent|nécessiteux;ineptie|sottise;insigne|remarquable
intègre|honnête;invective|injure;jovial|enjoué;lacunaire|incomplet;liesse|allégresse;loquace|bavard;lucratif|rentable;magnifier|glorifier;malveillance|méchanceté;mansuétude|bonté
méticuleux|minutieux;mièvre|fade;morose|maussade;munificence|largesse;narguer|braver;nébuleux|confus;novice|apprenti;obséquieux|servile;obstruer|boucher;occulte|secret
ostensible|visible;pallier|remédier à;pérorer|discourir;perplexe|indécis;pléthore|surabondance;précaire|instable;probité|droiture;proscrire|bannir;pugnace|combatif;quérir|chercher
quiétude|tranquillité;rébarbatif|rebutant;réfuter|contredire;rétif|récalcitrant;sagace|clairvoyant;salubre|sain;sarcasme|raillerie;sempiternel|perpétuel;serein|calme;stoïque|impassible
subterfuge|ruse;succinct|sommaire;suranné|démodé;tacite|sous-entendu;tangible|palpable;téméraire|audacieux;tergiverser|hésiter;truculent|pittoresque;tumulte|vacarme;véhément|passionné
velléité|intention faible;vénal|corruptible;vétuste|délabré;vicissitude|péripétie;vindicatif|rancunier;volubile|intarissable;zélé|dévoué;zénith|apogée`,
 a=>`Quel est le synonyme de « ${a} » ?`,b=>`Quel mot a pour synonyme « ${b} » ?`);
T('Vocabulaire',`
abondant|rare;accélérer|ralentir;actif|passif;adroit|maladroit;affirmer|nier;agréable|pénible;aisé|malaisé;alléger|alourdir;altruiste|égoïste;amateur|professionnel
ami|ennemi;amplifier|atténuer;ancien|moderne;apaiser|irriter;apparaître|disparaître;approbation|réprobation;assembler|disperser;attirer|repousser;audacieux|timoré;autoriser|prohiber
avancer|reculer;avare|prodigue;aveu|démenti;bénéfice|déficit;bienveillant|malveillant;bruyant|silencieux;certitude|doute;chaleureux|glacial;clémence|sévérité;cohérent|incohérent
commun|exceptionnel;complexe|simple;concave|convexe;concis|prolixe;concorde|zizanie;condamner|acquitter;construire|démolir;content|mécontent;continu|intermittent;contraindre|libérer
convergent|divergent;courtois|grossier;créditeur|débiteur;croissance|déclin;dense|clairsemé;docile|indocile;embellir|enlaidir;émigrer|immigrer;encourager|dissuader;enrichir|appauvrir
éphémère|durable;éloge|blâme;estimer|mépriser;euphorie|abattement;exporter|importer;fertile|aride;fidèle|infidèle;flou|net;fort|faible;frivole|sérieux
gaieté|mélancolie;généraliser|particulariser;hâte|lenteur;hausser|baisser;hériter|léguer;humble|orgueilleux;implicite|explicite;inclure|exclure;inné|acquis;innocent|coupable
intérieur|extérieur;loquace|taciturne;loyauté|perfidie;lucide|aveuglé;majorité|minorité;maximal|minimal;mobile|immobile;naissance|trépas;naturel|artificiel;obligatoire|facultatif
obscurité|clarté;optimiste|pessimiste;opulence|indigence;ordre|chaos;paisible|turbulent;particulier|général;permanent|provisoire;précéder|succéder;prélude|épilogue;prodigieux|banal
profane|sacré;progrès|régression;propice|défavorable;prospérité|ruine;prudent|imprudent;pudique|impudique;rigide|souple;rude|doux;sincère|hypocrite;singulier|pluriel
sobre|ivre;synthèse|analyse;téméraire|craintif;tolérant|intolérant;triomphe|échec;unanime|partagé;urbain|rural;utile|superflu;vaillant|lâche;vertu|vice`,
 a=>`Quel est le contraire de « ${a} » ?`,b=>`Quel mot a pour contraire « ${b} » ?`);
T('Vocabulaire',`
anthropo-|homme;biblio-|livre;bio-|vie;chrono-|temps;géo-|terre;hydro-|eau;aqua-|eau (racine latine);thermo-|chaleur;phono-|son;photo-|lumière
ortho-|droit, correct;poly-|plusieurs (racine grecque);multi-|plusieurs (racine latine);mono-|un seul;omni-|tout;hémi-|moitié (racine grecque);semi-|moitié (racine latine);micro-|petit;macro-|grand;méga-|très grand
télé-|au loin;auto-|soi-même;hétéro-|autre, différent;homo-|semblable;pseudo-|faux;néo-|nouveau;archéo-|ancien;péri-|autour (racine grecque);circon-|autour (racine latine);hypo-|au-dessous
hyper-|au-dessus, à l'excès;inter-|entre;intra-|à l'intérieur;trans-|à travers;anté-|avant;post-|après;anti-|contre;syn-|avec, ensemble;dys-|difficulté;eu-|bien, bon
-phobie|crainte;-phile|qui aime;-logie|étude, science;-graphie|écriture, description;-mètre|mesure;-cratie|pouvoir;-archie|commandement;-vore|qui mange;-cide|qui tue;-gène|qui engendre
-pathie|maladie, affection;-scope|qui permet d'observer;-onyme|nom;-phage|qui dévore (racine grecque);-fère|qui porte;-fuge|qui fuit ou fait fuir;-cole|relatif à la culture ou à l'habitat;-algie|douleur;philo-|ami de;miso-|haine de`,
 a=>`Que signifie l'élément « ${a} » ?`,b=>`Quel élément signifie « ${b} » ?`);
T('Vocabulaire',`
éminent|remarquable, illustre;imminent|sur le point d'arriver;collision|choc entre deux corps;collusion|entente secrète pour nuire;éruption|jaillissement brusque;irruption|entrée brutale et inattendue;conjecture|hypothèse;conjoncture|situation du moment
allocution|discours bref;allocation|somme d'argent attribuée;évoquer|rappeler à l'esprit;invoquer|appeler à son aide ou citer comme argument;infliger|faire subir une peine;affliger|causer du chagrin;prolifique|qui se multiplie ou produit beaucoup;prolixe|trop long dans ses propos
acception|sens d'un mot;acceptation|fait d'accepter;amener|conduire quelqu'un avec soi;apporter|porter quelque chose jusqu'à un lieu;consommer|utiliser pour ses besoins;consumer|détruire par le feu;décade|période de dix jours;décennie|période de dix ans
désaffection|perte d'attachement;désaffectation|abandon de l'usage d'un lieu;inclinaison|état de ce qui est penché;inclination|penchant, goût;justesse|exactitude;justice|respect du droit;perpétrer|commettre un crime;perpétuer|faire durer`,
 a=>`Quel est le sens du mot « ${a} » ?`,b=>`Quel mot signifie « ${b} » ?`);
/* ===== Littérature, genres, versification ===== */
T('Littérature et genres',`
le roman|un long récit de fiction en prose;la nouvelle|un récit bref aux personnages peu nombreux;le conte|un récit merveilleux de tradition souvent orale;la fable|un court récit qui illustre une morale;l'épopée|un long récit des exploits d'un héros;le mythe|un récit sacré qui explique les origines;la légende|un récit où des faits réels sont embellis;l'autobiographie|le récit de sa propre vie par l'auteur;la biographie|le récit de la vie d'une autre personne;l'essai|un texte d'idées où l'auteur expose sa réflexion
le pamphlet|un écrit court et violent qui attaque;la tragédie|une pièce au dénouement malheureux dominée par la fatalité;la comédie|une pièce qui vise à faire rire et à corriger les mœurs;le drame|une pièce qui mêle souvent le tragique et le comique;la farce|une petite pièce au comique grossier;le sonnet|un poème de deux quatrains et deux tercets;l'ode|un poème lyrique qui célèbre;l'élégie|un poème de plainte et de regret;la satire|une œuvre qui critique en se moquant;le calligramme|un poème dont les mots forment un dessin
la didascalie|une indication scénique écrite par le dramaturge;la réplique|la réponse d'un personnage à un autre au théâtre;la tirade|une longue réplique dite sans interruption;le monologue|le discours d'un personnage seul en scène;l'aparté|des paroles que les autres personnages sont censés ne pas entendre;l'exposition|le début d'une pièce qui présente la situation;le dénouement|la résolution de l'intrigue;le quiproquo|une méprise où l'on prend une chose ou une personne pour une autre;la péripétie|un événement imprévu qui change la situation;la catharsis|la purification des passions selon Aristote`,
 a=>`Comment définit-on ${a} ?`,b=>`Quel terme désigne : « ${b} » ?`);
T('Littérature et genres',`
le registre lyrique|exprimer des sentiments personnels;le registre épique|célébrer des exploits hors du commun;le registre tragique|montrer un destin auquel on ne peut échapper;le registre comique|provoquer le rire;le registre pathétique|susciter la pitié;le registre polémique|attaquer une idée ou une personne;le registre didactique|instruire;le registre fantastique|faire hésiter entre explication naturelle et surnaturelle;le registre satirique|critiquer en ridiculisant;le registre élégiaque|exprimer la plainte et la mélancolie
le texte narratif|raconter des événements;le texte descriptif|donner à voir un lieu ou un être;le texte argumentatif|défendre une thèse pour convaincre;le texte explicatif|faire comprendre un phénomène;le texte injonctif|ordonner ou conseiller une action;le schéma actantiel|analyser les rôles des personnages;la focalisation zéro|un narrateur qui sait tout;la focalisation interne|un récit vu à travers un personnage;la focalisation externe|un récit limité à ce qu'un témoin peut observer;l'incipit|le début d'une œuvre`,
 a=>`Quelle est la caractéristique principale : ${a} ?`);
T('Versification',`
un alexandrin|douze syllabes;un décasyllabe|dix syllabes;un octosyllabe|huit syllabes;un hexasyllabe|six syllabes;un heptasyllabe|sept syllabes;un ennéasyllabe|neuf syllabes;un hendécasyllabe|onze syllabes;un pentasyllabe|cinq syllabes;un tétrasyllabe|quatre syllabes
un distique|deux vers;un tercet|trois vers;un quatrain|quatre vers;un quintil|cinq vers;un sizain|six vers;un septain|sept vers;un huitain|huit vers;un dizain|dix vers;un douzain|douze vers`,
 a=>`Combien compte-t-on d'unités dans ${a} ?`,b=>`Comment nomme-t-on un vers ou une strophe de ${b} ?`);
T('Versification',`
AABB|rimes plates (ou suivies);ABAB|rimes croisées (ou alternées);ABBA|rimes embrassées;la césure|la pause à l'intérieur d'un vers;l'enjambement|la phrase qui déborde sur le vers suivant;le rejet|un bref élément renvoyé au vers suivant;le contre-rejet|un bref élément annoncé à la fin du vers précédent;la diérèse|deux voyelles voisines prononcées en deux syllabes;la synérèse|deux voyelles voisines prononcées en une seule syllabe;la rime pauvre|un seul son commun;la rime suffisante|deux sons communs;la rime riche|trois sons communs ou plus`,
 a=>`En versification, à quoi correspond : ${a} ?`,b=>`Quel terme ou schéma désigne : « ${b} » ?`);
/* ===== Grammaire ===== */
const NAT=['un nom','un verbe','un adjectif qualificatif','un adverbe','un pronom','un déterminant','une préposition','une conjonction de coordination','une conjonction de subordination','une interjection'];
lignes(`
La *savane* brûle.|0;Le *courage* paie toujours.|0;Mon *frère* prépare un concours.|0;La *joie* était grande.|0;Il a une grande *patience*.|0;Le *départ* est prévu demain.|0
Elle *chante* bien.|1;Nous *partirons* tôt.|1;Les élèves *écoutent* le maître.|1;Il *semble* fatigué.|1;Le paysan *cultive* son champ.|1;Tu *comprendras* plus tard.|1
C'est une *belle* case.|2;Le ciel est *gris*.|2;Il porte un boubou *neuf*.|2;Cette route est *dangereuse*.|2;Un élève *studieux* réussit.|2;La nuit fut *longue*.|2
Il marche *lentement*.|3;Elle arrive *toujours* à l'heure.|3;Nous reviendrons *bientôt*.|3;Ce sac est *très* lourd.|3;Parlez *doucement*.|3;Il a *beaucoup* travaillé.|3
*Nous* irons au marché.|4;Ce livre est le *mien*.|4;*Chacun* fera sa part.|4;*Celui-ci* me plaît.|4;*Qui* a frappé ?|4;Je *lui* ai écrit.|4
*Ces* enfants jouent.|5;Il a vendu *sa* moto.|5;*Quelques* invités sont partis.|5;*Chaque* matin, il court.|5;*Quel* métier choisis-tu ?|5;*Des* oiseaux chantent.|5
Il vient *de* Koudougou.|6;Elle travaille *pour* sa famille.|6;Le chat est *sous* la table.|6;Il est parti *sans* un mot.|6;Nous marchons *vers* le fleuve.|6;Je pars *chez* mon oncle.|6
Il est pauvre *mais* honnête.|7;Tu viens *ou* tu restes ?|7;Il pleut, *donc* je reste.|7;Elle rit *et* danse.|7;Il se tait, *car* il réfléchit.|7;Je ne bois *ni* ne fume.|7
Je sais *que* tu viendras.|8;Il reste *parce qu*'il pleut.|8;*Quand* il arriva, tout était fini.|8;*Puisque* tu insistes, j'accepte.|8;Il travaille *bien qu*'il soit malade.|8;Parle fort *afin que* tous entendent.|8
*Hélas* ! Tout est perdu.|9;*Chut* ! Le bébé dort.|9;*Aïe* ! Tu me fais mal.|9;*Bravo* ! Quelle réussite.|9;*Ouf* ! C'est terminé.|9;*Holà* ! Où courez-vous ?|9`.replace(/;/g,'\n')).forEach(l=>{
 const[p,i]=l.split('|'),mot=p.match(/\*(.+?)\*/)[1],ph=p.replace(/\*/g,'');ajoute('Grammaire et orthographe',`Dans « ${ph} », quelle est la nature du mot « ${mot} » ?`,NAT[+i],NAT,`« ${mot} » est ${NAT[+i]}.`)});
const FON=['sujet','complément d\'objet direct','complément d\'objet indirect','attribut du sujet','complément circonstanciel de lieu','complément circonstanciel de temps','complément circonstanciel de manière','complément d\'agent','complément du nom','apostrophe'];
lignes(`
*Le griot* raconte une histoire.|0;Dans la cour jouaient *les enfants*.|0;*Ma sœur* vend des fruits.|0;Bientôt viendra *la pluie*.|0
Il mange *une mangue*.|1;Le maçon construit *un mur*.|1;Nous respectons *les anciens*.|1;Elle a réussi *son examen*.|1
Il parle *à son père*.|2;Je pense *à mon avenir*.|2;Elle se souvient *de ce voyage*.|2;Ce champ appartient *à mon oncle*.|2
Ce garçon est *intelligent*.|3;Elle devint *directrice*.|3;Le ciel paraît *menaçant*.|3;Ils restent *calmes*.|3
Il habite *à Banfora*.|4;Les femmes reviennent *du marché*.|4;Le chien dort *sous le hangar*.|4;Nous campons *près du barrage*.|4
Il est parti *hier soir*.|5;*En hivernage*, les champs verdissent.|5;Je révise *chaque matin*.|5;Elle arrivera *dans deux jours*.|5
Il répond *avec politesse*.|6;Elle travaille *avec soin*.|6;Ils avancent *en silence*.|6;Il rit *aux éclats*.|6
Le voleur fut arrêté *par la police*.|7;La leçon est expliquée *par le professeur*.|7;L'arbre a été abattu *par le vent*.|7;Ce roman a été écrit *par mon maître*.|7
La porte *de la maison* est ouverte.|8;J'aime le parfum *des fleurs*.|8;Le toit *de l'école* est neuf.|8;Voici le cahier *de Moussa*.|8
*Awa*, viens ici.|9;Écoute, *mon fils*, ce conseil.|9;*Camarades*, soyons unis.|9;Bonne nuit, *grand-mère*.|9`.replace(/;/g,'\n')).forEach(l=>{
 const[p,i]=l.split('|'),mot=p.match(/\*(.+?)\*/)[1],ph=p.replace(/\*/g,'');ajoute('Grammaire et orthographe',`Dans « ${ph} », quelle est la fonction de « ${mot} » ?`,FON[+i],FON,`« ${mot} » est ${FON[+i]}.`)});
const CONN={'la cause':['parce que','car','puisque','en effet','étant donné que','sous prétexte que'],'la conséquence':['donc','par conséquent','si bien que','de sorte que','c\'est pourquoi','d\'où'],'l\'opposition ou la concession':['cependant','pourtant','néanmoins','toutefois','bien que','en revanche','quoique','malgré'],'le but':['afin que','pour que','dans le but de','de crainte que','en vue de'],'l\'addition':['de plus','en outre','par ailleurs','de surcroît','qui plus est'],'l\'illustration':['par exemple','ainsi','notamment','à titre d\'illustration'],'la conclusion':['en somme','en définitive','pour conclure','en résumé'],'la condition':['à condition que','pourvu que','au cas où','à moins que'],'le temps':['lorsque','dès que','tandis que','avant que','après que']};
Object.entries(CONN).forEach(([r,l])=>l.forEach(c=>ajoute('Grammaire et orthographe',`Quel rapport logique exprime principalement « ${c} » ?`,r,Object.keys(CONN).filter(x=>!((c=='tandis que'&&x.startsWith('l\'opposition'))||(c=='ainsi'&&x=='la conséquence'))),`« ${c} » exprime ${r}.`)));
/* accord du participe passé avec avoir */
const OBJ=[['le sac','m','s'],['la robe','f','s'],['les livres','m','p'],['les chaussures','f','p'],['le pagne','m','s'],['la montre','f','s'],['les cahiers','m','p'],['les mangues','f','p']];
const forme=(r,g,n)=>r+(g=='f'?'e':'')+(n=='p'?'s':'');
[['acheté','Awa a'],['donné','Mon oncle a'],['montré','Le marchand a'],['gardé','Salif a'],['apporté','La voisine a'],['cherché','Nous avons'],['rangé','Tu as'],['oublié','Issa a']].forEach(([r,suj])=>OBJ.forEach(([o,g,n])=>{
 const tous=[r,r+'e',r+'s',r+'es'],Obj=o[0].toUpperCase()+o.slice(1),verbe=suj[0].toLowerCase()+suj.slice(1);
 const sujet=/^(Awa|Salif|Issa)/.test(suj)?suj:verbe,que=/^[AI]/.test(sujet)?'qu\'':'que ',v=forme(r,g,n);
 ajoute('Grammaire et orthographe',`Accordez : « ${Obj} ${que}${sujet} ___ ${n=='p'?'sont':'est'} ici. » (${r.slice(0,-1)}er)`,v,[...tous,r.slice(0,-1)+'er'],'Avec « avoir », le participe passé s\'accorde avec le COD placé avant.');
 ajoute('Grammaire et orthographe',`Accordez : « ${suj} ___ ${o}. » (participe passé de « ${r.slice(0,-1)}er »)`,r,[...tous,r.slice(0,-1)+'er'],'Le COD est placé après le verbe : le participe passé reste invariable.');
}));
/* homophones */
[[['a','à','as','ah'],`Mon père ___ un vélo.|0;Il ___ terminé son travail.|0;Elle ___ toujours raison.|0;Nous allons ___ Dori.|1;Il commence ___ pleuvoir.|1;C'est une machine ___ coudre.|1`],
 [['et','est','es','ai'],`Le maître ___ absent.|1;Du riz ___ de la sauce.|0;La nuit ___ tombée.|1;Il chante ___ il danse.|0;Tu ___ en retard.|2;J'___ une bonne nouvelle.|3`],
 [['son','sont','sons','sonts'],`Il a perdu ___ cahier.|0;Les routes ___ coupées.|1;Ils ___ partis à l'aube.|1;Chacun suit ___ chemin.|0;J'aime les ___ du balafon.|2`],
 [['on','ont','om','ons'],`___ frappe à la porte.|0;Les paysans ___ semé.|1;___ récolte ce qu'on sème.|0;Elles ___ du courage.|1`],
 [['ces','ses','c\'est','s\'est'],`Il ___ blessé au pied.|3;___ une bonne idée.|2;Elle ___ levée tôt.|3;___ le moment de partir.|2`],
 [['ou','où','houe','houx'],`Voici le village ___ je suis né.|1;Tu veux du thé ___ du lait ?|0;Le paysan sarcle avec sa ___.|2;D'___ viens-tu ?|1`],
 [['leur','leurs','leure','leures'],`Je ___ ai parlé.|0;Ils rangent ___ affaires.|1;Elles aiment ___ mère.|0;Nous ___ donnons à manger.|0`],
 [['quand','quant','qu\'en','camp'],`___ reviendras-tu ?|0;___ à moi, je reste.|1;Ce n'est ___ travaillant qu'on réussit.|2;Les réfugiés vivent dans un ___.|3`],
 [['près','prêt','prêts','prés'],`Il habite tout ___ d'ici.|0;Le repas est ___.|1;Les coureurs sont ___.|2;Les vaches paissent dans les ___.|3`],
 [['davantage','d\'avantage','davantages','d\'avantages'],`Il faut travailler ___.|0;Ce métier offre peu ___.|3;Je n'en dirai pas ___.|0`],
 [['quoique','quoi que','quoi qu\'en','quoiqu\'en'],`___ tu fasses, je te soutiens.|1;___ fatigué, il continue.|0`],
 [['censé','sensé','sensée','censée'],`Nul n'est ___ ignorer la loi.|0;C'est un homme ___, on peut l'écouter.|1;Elle est ___ arriver à midi.|3;Voilà une parole ___.|2`]].forEach(([f,d])=>d.split(';').join('\n').split('\n').forEach(l=>{const[p,i]=l.split('|');ajoute('Grammaire et orthographe',`Complétez : « ${p.trim()} »`,f[+i],f,`On écrit « ${f[+i]} ».`)}));
/* orthographe : la bonne forme puis trois formes fautives */
lignes(`
échauffourée échauffourrée échafourrée échafourée;accueil acceuil accueuil acceil;occurrence occurence ocurrence occurrance;développement dévelopement developpement dévellopement;apparemment apparament apparemant apparamment;langage language langague langaje;connexion conexion connéxion connection;adresse addresse adrèsse adraisse
professionnel profesionnel professionel proffessionnel;exigeant exigant exigeand éxigeant;ennui ennuit ennnui enui;parmi parmis parmit parmie;malgré malgrès malgrés malgrée;hormis hormi hormit ormis;embarrasser embarasser embarrasé embarraser
concurrence concurence conccurence concurrance;committee comité commité comitté;abréviation abbréviation abréviassion abrèviation;aggraver agraver aggravé agravver;agrandir aggrandir agrandire aggrendir;alourdir allourdir alourdire alourrdir;apercevoir appercevoir apercevoire aperçevoir;appeler apeler appeller apeller
asseoir assoire asseoire assoir;bibliothèque bibliotèque bibliothéque biblioteque;carrefour carfour carrefourd carefour;cauchemar cauchemard cochemar cauchmar;chariot charriot chariott chariau;charrette charette charrete charète;chrysanthème crysanthème chrisanthème chrysantème
commettre comettre commetre cometre;courir courrir courire courrire;mourir mourrir mourire mourrire;nourrir nourir nourrire nourire;davantage davantge davantaje davvantage;dilemme dilemne dylemme dilème;dissonance dissonnance disonance dissonanse;ecchymose echymose ecchimose écchymose
étymologie éthymologie étimologie étymologi;exorbitant exhorbitant exorbitan éxorbitant;hypothèse hypotèse hypothése ipothèse;imbécillité imbécilité imbessilité imbécillitée;indemnité indemnitée indamnité indennité;intéressant interressant intéresant intéressent;interpeller interpeler interppeller interpéler;mappemonde mapemonde mappmonde mappemond
millionnaire millionaire milionnaire millionnairre;obsession obssession obcession obsèssion;occasion ocasion occassion occazion;panneau paneau pannau pannneau;persévérance persévérence perséverance percévérance;pourrir pourir pourire pourrire;psychologie psycologie phsychologie psychologi;recueil receuil recueuil reccueil
rythme rythm rhytme rithme;successeur succèsseur sucesseur successeure;suffisamment suffisament sufisamment suffisemment;symétrie simétrie symmétrie symétri;tranquillité tranquilité tranquillitée tranquilitée;vraisemblable vraissemblable vraisemblabe vraisamblable;résonance résonnance raisonance résonanse;honneur honeur honneure onneur
honorable honnorable honorrable onorable;monnaie monaie monnai monnaye;nécessaire nécéssaire nécesaire nessécaire;occuper ocuper occupper ocupper;personnalité personalité personnallité personnalitée;rationnel rationel rationnell ractionnel;traditionnel traditionel tradictionnel tradissionnel;atterrir aterrir attérir atterir
enveloppe envelope enveloppee anveloppe;oppression opression oppresion opresion;parallèle parallele paralèlle paralèle;collègue colègue collégue collègu;terrain terain térain terrein;corriger coriger corrigger corrijer;bientôt bientot biento bientôts;événement évènnement évenment événemant
gouvernement gouvernemment gouvernment gouvernemant;environnement environement environnment envirronnement;fonctionnaire fonctionaire fonctionnairre fonctionnère;dictionnaire dictionaire dictionnairre dictionère;questionnaire questionaire questionnairre questionère;approfondir aprofondir approffondir approfondire;apprentissage aprentissage apprentisage apprantissage;atténuer aténuer atténner attennuer`.replace(/;/g,'\n')).forEach(l=>{
 let w=l.split(' ');if(w[0]=='committee')return;if(w.length!=4)return;const b=w[0];
 ajoute('Grammaire et orthographe',`Quelle est l'orthographe correcte (mot en « ${b.slice(0,4)}… », ${b.length} lettres) ?`,b,w.slice(1),`On écrit « ${b} ».`)});
/* pluriels */
T('Grammaire et orthographe',`
un bijou|des bijoux;un caillou|des cailloux;un chou|des choux;un genou|des genoux;un hibou|des hiboux;un joujou|des joujoux;un pou|des poux;un clou|des clous;un trou|des trous;un sou|des sous
un travail|des travaux;un vitrail|des vitraux;un corail|des coraux;un émail|des émaux;un détail|des détails;un éventail|des éventails;un chacal|des chacals;un bal|des bals;un carnaval|des carnavals;un festival|des festivals
un récital|des récitals;un régal|des régals;un cheval|des chevaux;un journal|des journaux;un animal|des animaux;un hôpital|des hôpitaux;un canal|des canaux;un landau|des landaus;un pneu|des pneus;un bleu|des bleus
un cheveu|des cheveux;un neveu|des neveux;un tuyau|des tuyaux;un œil|des yeux;un ciel|des cieux;un monsieur|des messieurs;un bonhomme|des bonshommes;un chef-lieu|des chefs-lieux;un arc-en-ciel|des arcs-en-ciel;un coffre-fort|des coffres-forts
un grand-père|des grands-pères;un sourd-muet|des sourds-muets;un porte-monnaie|des porte-monnaie;un après-midi (forme traditionnelle)|des après-midi;un gratte-ciel (forme traditionnelle)|des gratte-ciel;un chou-fleur|des choux-fleurs;un timbre-poste|des timbres-poste;un laissez-passer|des laissez-passer;un avant-poste|des avant-postes;un haut-parleur|des haut-parleurs`,
 a=>`Quel est le pluriel de « ${a} » ?`);
/* reconnaître le temps d'un verbe */
const TEMPS=['présent de l\'indicatif','imparfait','passé simple','futur simple','conditionnel présent','subjonctif présent','passé composé','plus-que-parfait','futur antérieur','conditionnel passé'];
const PR=['je','tu','il','nous','vous','ils'];
'chanter parler aimer donner marcher travailler regarder écouter porter trouver jouer penser montrer demander chercher laisser danser ajouter apporter rêver sauter tourner fermer gagner garder oublier étudier accepter adorer éviter expliquer imaginer inviter livrer observer organiser préparer présenter proposer raconter refuser remarquer rencontrer signaler supporter terminer visiter voler cultiver respecter'.split(' ').forEach((v,iv)=>{
 const r=v.slice(0,-2),pp=r+'é',voy=/^[aeiouéè]/.test(v);
 TEMPS.forEach((t,it)=>{
  if((iv+it)%2)return;const p=(iv*7+it*5)%6,T2=x=>x.split(' ')[p];
  const aux=T2({6:'ai as a avons avez ont',7:'avais avais avait avions aviez avaient',8:'aurai auras aura aurons aurez auront',9:'aurais aurais aurait aurions auriez auraient'}[it]||'- - - - - -');
  const f=it==0?r+T2('e es e ons ez ent'):it==1?r+T2('ais ais ait ions iez aient'):it==2?r+T2('ai as a âmes âtes èrent'):it==3?v+T2('ai as a ons ez ont'):it==4?v+T2('ais ais ait ions iez aient'):it==5?r+T2('e es e ions iez ent'):aux+' '+pp;
  const debut=it>5?aux:f,suj=p==0&&/^[aeiouéèa]/.test(debut)?'j\'':PR[p]+' ';
  const forme=(it==5?(p==2?'qu\'il ':p==5?'qu\'ils ':'que '+suj):suj)+f;
  ajoute('Conjugaison',`À quel temps est conjugué « ${forme} » ?`,TEMPS[it],TEMPS,`« ${forme} » : ${TEMPS[it]} du verbe ${v}.`)});
});
})();
