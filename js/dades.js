// Lletrabonk · js/dades.js · paraules, caps, prejudicis, èpoques, autors, toms, objectes i Biblioteca
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {fmt1,roman}=L;

// ================= DADES =================
// Tipus d'error. beh: comportament; unlock: temps (s) a partir del qual apareix, accelerat als capítols alts.
// ic: signe que identifica la categoria a la cantonada de la targeta, per no dependre només del color (proposta de Claude, validada per l'autor el 23-12-2026; significat a docs/paraules.md).
const ETYPES={
  barb:{name:'Barbarisme castellà',ic:'ñ',color:'#d8312b',beh:'chase',unlock:0,w:5,hp:10,speed:70,dmg:6,xp:1,r:16,size:16,
    words:{'bueno':'bé','vale':"d'acord",'pues':'doncs','entonces':'aleshores','luego':'després','hasta':'fins','o sea':'és a dir','sello':'segell','vaso':'got',
      'basura':'escombraries','sacacorxos':'llevataps','gafes':'ulleres','jefe':'cap','tiburó':'tauró','mantequilla':'mantega','rascacels':'gratacels',
      'espalda':'esquena','buzó':'bústia','cumpleanys':'aniversari','ademés':'a més','desde':'des de',
      'disfrutar':'gaudir','vivenda':'habitatge','barco':'vaixell','bocadillo':'entrepà','bombilla':'bombeta','camarer':'cambrer','cartero':'carter',
      'conseguir':'aconseguir','cuidado':'compte','cuadro':'quadre','folleto':'fullet','monyeco':'ninot','mueble':'moble','novio':'xicot',
      'sombra':'ombra','susto':'ensurt','aburrit':'avorrit','almenos':'almenys','cepillo':'raspall','olvidar':'oblidar','averiguar':'esbrinar',
      'asco':'fàstic'}},
  falta:{name:"Falta d'accent",ic:'à',color:'#c2560c',beh:'swarm',unlock:20,w:3,hp:6,speed:115,dmg:4,xp:1,r:13,size:14,
    words:{'perque':'perquè','aixo':'això','tambe':'també','cami':'camí','musica':'música','historia':'història','catala':'català','accio':'acció',
      'rao':'raó','nomes':'només','café':'cafè','francés':'francès','anglés':'anglès','pagés':'pagès','cançò':'cançó',
      'politica':'política','matematica':'matemàtica','gramatica':'gramàtica','lexic':'lèxic','camera':'càmera','proxim':'pròxim','rapid':'ràpid',
      'facil':'fàcil','dificil':'difícil','util':'útil','exit':'èxit','interes':'interès','despres':'després','aqui':'aquí',
      'nacio':'nació','jardi':'jardí','germa':'germà','nuvol':'núvol','esglesia':'església','familia':'família'}},
  calc:{name:'Calc del castellà',ic:'=',color:'#7a2e8f',beh:'tank',unlock:45,w:2,hp:42,speed:45,dmg:11,xp:3,r:22,size:16,
    words:{'a nivell de':'pel que fa a','tenir que':'haver de','donar-se compte':'adonar-se','en base a':'a partir de','dona igual':'tant se val',
      'en quant a':'pel que fa a','en cas de que':'en cas que','hi ha que':'cal',
      'per lo tant':'per tant','per lo menys':'almenys','a lo millor':'potser','degut a que':'ja que','sense embarg':'tanmateix','a mida que':'a mesura que','tal i com':'tal com',
      'per suposat':'és clar','tirar a faltar':'trobar a faltar','donar pena':'fer pena','donar por':'fer por','donar vergonya':'fer vergonya','donar un passeig':'fer un passeig','sempre i quan':'sempre que',
      'mentres tant':'mentrestant','els demés':'els altres','en serio':'de debò','contra més':'com més','lo mateix':'el mateix','deu de ser':'deu ser'}},
  doble:{name:'Dobles consonants i ela geminada',ic:'2',color:'#8d6e00',beh:'dup',unlock:65,w:1.6,hp:14,speed:72,dmg:6,xp:1,r:16,size:16,
    words:{'novela':'novel·la','inteligent':'intel·ligent','pel.lícula':'pel·lícula','tranquilitat':'tranquil·litat','collecció':'col·lecció',
      'col.legi':'col·legi','il.lusió':'il·lusió','pasar':'passar','clase':'classe','posible':'possible','interesant':'interessant',
      'proffesor':'professor','ferocarril':'ferrocarril','aribar':'arribar','guera':'guerra',
      'comisió':'comissió','discusió':'discussió','impresió':'impressió','expresió':'expressió','profesió':'professió','clasificar':'classificar','necesari':'necessari',
      'asociació':'associació','misatge':'missatge','pasaport':'passaport','caretera':'carretera','conexió':'connexió','inmens':'immens','inmediat':'immediat',
      'excelent':'excel·lent','colaborar':'col·laborar','instalar':'instal·lar','paralel':'paral·lel','installació':'instal·lació','solicitud':'sol·licitud'}},
  angl:{name:'Anglicisme',ic:'w',color:'#0f6a8f',beh:'ranged',unlock:85,w:1.6,hp:16,speed:62,dmg:6,xp:2,r:16,size:16,
    words:{'random':'aleatori','cringe':'vergonya aliena','hype':'expectació','fake':'fals','link':'enllaç','password':'contrasenya',
      'online':'en línia','deadline':'data límit','meeting':'reunió','weekend':'cap de setmana','feedback':'comentaris',
      'parking':'aparcament','marketing':'màrqueting','casting':'càsting','ranking':'rànquing','sandwich':'sandvitx','football':'futbol','basket':'bàsquet',
      'chat':'xat','click':'clic','sorry':'perdó','like':"m'agrada",'follower':'seguidor','scanner':'escàner','slogan':'eslògan',
      'stress':'estrès','leader':'líder','standard':'estàndard','cocktail':'còctel','ticket':'tiquet'}},
  dier:{name:'Falta de dièresi',ic:'ï',color:'#c2185b',beh:'zigzag',unlock:110,w:1.5,hp:12,speed:95,dmg:6,xp:1,r:15,size:15,
    words:{'veina':'veïna','raim':'raïm','pinguí':'pingüí','aigues':'aigües','paraigues':'paraigües','questió':'qüestió','diurn':'diürn',
      'egoïsme':'egoisme','traduïr':'traduir','conduïr':'conduir',
      'ruina':'ruïna','cocaina':'cocaïna','proteina':'proteïna','bilingue':'bilingüe','sequència':'seqüència','frequent':'freqüent','ambiguitat':'ambigüitat',
      'llengues':'llengües','veins':'veïns','suissa':'suïssa','gratuit':'gratuït','construit':'construït','traidor':'traïdor','aillar':'aïllar',
      'agrait':'agraït','fluïd':'fluid','reünir':'reunir','heroïsme':'heroisme','reduïr':'reduir','produïr':'produir'}},
  guio:{name:'Guionet de més o de menys',ic:'-',color:'#37474f',beh:'charge',unlock:135,w:1.3,hp:18,speed:60,dmg:8,xp:2,r:16,size:16,
    words:{'vint i un':'vint-i-un','trenta dos':'trenta-dos','rentar se':'rentar-se','nord americà':'nord-americà','para sol':'para-sol',
      'gira sol':'gira-sol','extra-escolar':'extraescolar','anti-virus':'antivirus','escura-dents':'escuradents',
      'vint i cinc':'vint-i-cinc','cinc cents':'cinc-cents','sud americà':'sud-americà','sudest':'sud-est','nord oest':'nord-oest','dutxar se':'dutxar-se','digues me':'digues-me',
      'para-caigudes':'paracaigudes','guardaroba':'guarda-roba','ex-president':'expresident','auto-escola':'autoescola','super-mercat':'supermercat','micro-ones':'microones','video-joc':'videojoc',
      'trenca-closques':'trencaclosques','cap-i-cua':'capicua','pitroig':'pit-roig','penyasegat':'penya-segat'}},
  bv:{name:'Confusió entre B i V',ic:'v',color:'#6d4c41',beh:'split',unlock:160,w:1.3,hp:20,speed:68,dmg:7,xp:2,r:16,size:16,
    words:{'baixell':'vaixell','trevall':'treball','gobern':'govern','probar':'provar','savata':'sabata','abogat':'advocat',
      'mòvil':'mòbil','automòvil':'automòbil','haber':'haver',
      'caball':'cavall','estaba':'estava','volígraf':'bolígraf','nerbi':'nervi','serbei':'servei','cerbell':'cervell','cerbesa':'cervesa',
      'abet':'avet','abellana':'avellana','calv':'calb','reventar':'rebentar','viga':'biga','vasc':'basc','núbol':'núvol',
      'savó':'sabó','cobard':'covard','arrivar':'arribar','aprobar':'aprovar'}},
  gal:{name:'Mot francès sense adaptar',ic:'œ',color:'#283593',beh:'armor',unlock:190,w:1.1,hp:30,speed:48,dmg:9,xp:3,r:18,size:16,
    words:{'champagne':'xampany','chef':'xef','bricolage':'bricolatge','garage':'garatge','élite':'elit',
      'chalet':'xalet','menu':'menú','chauffeur':'xofer',
      'cognac':'conyac','buffet':'bufet','purée':'puré','soufflé':'suflé','champignon':'xampinyó','cliché':'clixé','maquillage':'maquillatge',
      'massage':'massatge','reportage':'reportatge','foulard':'fulard','beige':'beix','chimpanzé':'ximpanzé','début':'debut','maillot':'mallot',
      'mayonnaise':'maionesa'}},
  ital:{name:'Mot italià sense adaptar',ic:'z',color:'#00796b',beh:'orbit',unlock:220,w:1.2,hp:16,speed:100,dmg:7,xp:2,r:16,size:16,
    words:{'spaghetti':'espaguetis','graffiti':'grafit','cappuccino':'caputxino','lasagna':'lasanya','maccheroni':'macarrons','tiramisu':'tiramisú','confetti':'confeti',
      'broccoli':'bròquil','zucchini':'carbassó','parmigiano':'parmesà','gelato':'gelat','violoncello':'violoncel','libretto':'llibret','ghetto':'gueto',
      'ballerina':'ballarina','bancarotta':'bancarrota','lotteria':'loteria','prosciutto':'pernil','gondola':'góndola','arlecchino':'arlequí','maestro':'mestre',
      'carnevale':'carnaval'}},
  mini:{name:'Lletra solta',color:'#6d4c41',beh:'swarm',unlock:Infinity,w:0,hp:5,speed:125,dmg:4,xp:1,r:11,size:14,words:{'b':'','v':''},noGloss:true}
};
const BEH_INFO={chase:'Et persegueix',swarm:'Ràpid i fràgil',tank:'Lent i resistent',dup:'Es duplica una vegada',ranged:'Dispara de lluny',
  zigzag:'Avança en zigzag',charge:'Fa envestides en línia recta',split:'En morir es parteix en una b i una v',armor:'Només rep la meitat del dany',orbit:"T'encercla i s'hi abalança"};
for(const k in ETYPES) ETYPES[k].list=Object.keys(ETYPES[k].words);
const CORR={};for(const k in ETYPES)if(!ETYPES[k].noGloss)Object.assign(CORR,ETYPES[k].words);
const CORR_KEYS=Object.keys(CORR);
const GLOSS_TOTAL=CORR_KEYS.length;
// Caps: criatures del folklore català (proposta de l'autor). Cada capítol en té tres; el tercer és el gran cap.
const BOSSK={follet:{name:'EL FOLLET',col:'#1d7a5c',speed:85},bruixa:{name:'LA BRUIXA',col:'#6a1b9a',speed:50},dimoni:{name:'EL DIMONI',col:'#c62828',speed:58},
  mopia:{name:'LA MÒPIA',col:'#455a64',speed:62},ciclop:{name:'EL CÍCLOP',col:'#5d4037',speed:55},gegant:{name:'EL GEGANT',col:'#8d5524',speed:42}};
const FOLK=['follet','bruixa','dimoni','mopia','ciclop','gegant'];
// Cap entre capítols: un prejudici lingüístic, en una sala tancada (idea de l'autor, 17-12-2026).
// Els noms i les explicacions dels prejudicis els aporta l'autor; el joc no n'inventa cap.
// text:'' vol dir «explicació pendent de l'autor». Els paràgrafs se separen amb una línia en blanc.
// Noms provisionals «PREJUDICI 1…10» (decisió de l'autor, 17-12-2026: «De moment l'enemic té per nom PREJUDICI 1, PREJUDICI 2, etc.»).
// Colors foscos: decisió de Claude, pendent de l'autor. Un per capítol; després de la desena tornen a començar.
// frase: el prejudici tal com el va formular l'autor; cap: cap amb mecàniques pròpies (js/prejudicis.js). Sense «cap», surt el cap provisional.
const PREJUDICIS=['#4a3b2a','#5b2a6e','#7a1f1f','#1f4a5b','#3d4a1f','#6b4a12','#2a2f5b','#6e2a4f','#24584a','#4a4a4a']
  .map((col,i)=>({id:'p'+(i+1),name:'PREJUDICI '+(i+1),frase:'',cap:'',col,text:''}));
// Primer prejudici (idea de l'autor, 25-12-2026): una aranya. L'explicació (text) és de l'autor: no la canviïs.
Object.assign(PREJUDICIS[0],{name:'LA UTILITAT',frase:"Hi ha llengües més útils que d'altres",cap:'aranya',text:[
  "Això és com dir que la Filosofia, la Música o l’Expressió Artística no tenen importància en la formació de les persones. En què ens basam per afirmar que quelcom és o no útil?",
  "En qualsevol cas, una llengua sempre és útil per als seus parlants, perquè constitueix el vehicle d’intercanvi d’informació (i de construcció de la cosmovisió compartida) de les persones que la parlen. Només per aquest fet, totes les llengües són útils, exactament en la mateixa mesura, per a les persones que les parlen. No així per a aquelles persones que no les coneixen.",
  "En termes estrictament pràctics, la llengua catalana és útil en la mesura en què algú vulgui viure entre nosaltres en unes condicions d’igualtat d’oportunitats. És evident que en molts àmbits hi ha una presència important de la llengua catalana. Participar en igualtat de condicions en el món educatiu només es pot fer plenament si se sap català; optar a un lloc a l’administració també implica haver de conèixer la llengua catalana; i pledejar per qualsevol lloc de feina sempre resultarà avantatjós per a aquells que coneguin el català enfront d’aquells que desconeguin la llengua.",
  "El català, per tant, presenta un doble vessant d’utilitat: és útil, en tant que llengua compartida, per a tots aquells que parlam català i és útil per viure als diversos territoris on es parla la nostra llengua."
].join('\n\n')});
// Segon i tercer prejudicis (idees de l'autor, 26-12-2026): un talp i una rata. Els textos són de l'autor: el del talp, resumit per Claude
// a petició seva; el de la rata, amb retocs de Claude acceptats per l'autor (vegeu docs/disseny.md). No els canviïs sense consultar-l'hi.
Object.assign(PREJUDICIS[1],{name:"L'EDUCACIÓ",col:'#34406a',frase:'Girar la llengua per “educació”',cap:'talp',text:[
  "Aquest prejudici té l’origen a la Revolució francesa. Aleshores, a França, devers la meitat de la població parlava altres llengües: bretó, cors, alemany, occità, català, basc... Totes, excepte la de la República, eren denigrades amb termes pejoratius («patois», en deien, i encara molts en diuen).",
  "Al francès se li atribuïen qualitats positives: era la llengua de la Il·lustració, del progrés, de la ciència i de la Revolució. A les altres, qualitats negatives: eren les llengües del passat, de la ignorància, del feudalisme i de la superstició. Així, parlar francès passava a ser cosa de persones ben educades.",
  "El model lingüístic de l’Estat espanyol es va anar construint com una còpia del francès. Per això hom va considerar que feia de bona educació parlar en castellà, especialment amb algú que utilitzava aquesta llengua. En aquesta pauta de comportament es basa la desigualtat del model lingüístic de l’Estat, i constitueix un element actiu en la minorització de la llengua catalana.",
  "Per tant, pensar que necessàriament hem de respondre en castellà si ens hi parlen, siguin quines siguin les circumstàncies, constitueix un prejudici lingüístic, basat en consideracions de caire estrictament polític. Se supera fàcilment: basta practicar el bilingüisme actiu. Quan et parlin en castellà, contesta tranquil·lament en català. Veuràs que generalment t’entenen sense cap problema. I ajudaràs els no catalanoparlants a incorporar-se a la nostra comunitat lingüística."
].join('\n\n')});
Object.assign(PREJUDICIS[2],{name:'LA MINORIA',col:'#4a5a1c',frase:'El català és una llengua minoritària',cap:'rata',text:[
  "Les llengües minoritàries són les llengües pròpies de les minories lingüístiques, és a dir, les llengües que han quedat residualitzades dins el seu propi territori històric i les llengües dels grups humans desplaçats d’un lloc a un altre que han estat en condicions de mantenir la llengua a través del temps. Dins el primer grup hi podríem incloure, per exemple, les llengües de les poblacions autòctones de l’Amèrica del Nord: el navaho, el xeroqui, el mohawk, etc. I, en el segon, el jiddisch a l’àrea siberiana de Birobidjan, l’italià a Croàcia o l’alemany a certes comunitats americanes.",
  "El català no està en una situació comparable amb cap d’aquestes. És la llengua territorial d’un espai que va entre Salses i Guardamar, de nord a sud, i entre Fraga i l’Alguer, d’oest a est. Té més de nou milions de parlants, és la llengua de treball de més de quinze universitats i compta amb mitjans de comunicació propis i amb sistemes educatius... No s’assembla gens ni mica al que entenem per llengües minoritàries.",
  "La idea que el català és una llengua minoritària la volen promoure, per minar la nostra autoestima col·lectiva, aquells que no accepten el procés de normalització del català. Saben que la psicologia social té un paper molt important a l’hora de mantenir i desenvolupar la funció social d’una llengua (o de no fer-ho).",
  "Per tant, aquesta consideració formaria part de la guerra psicològica a què estam sotmesos des de fa tres segles i que ha anat mutant d’acord amb els canvis socials i tecnològics."
].join('\n\n')});
const prejDe=ch=>PREJUDICIS[(ch-1)%PREJUDICIS.length];
BOSSK.aranya={name:'LA UTILITAT',col:'#4a3b2a',speed:78};
BOSSK.talp={name:"L'EDUCACIÓ",col:'#34406a',speed:66};
BOSSK.rata={name:'LA MINORIA',col:'#4a5a1c',speed:92};
BOSSK.prej={name:'EL PREJUDICI',col:'#4a3b2a',speed:60};
// Tinta segons el temps (decisió de l'autor): fins a 1:00 → 1000; fins a 2:00 → 300; més → 100.
// Es compten els segons sencers que mostra el rellotge (1:00,9 encara és «1:00»).
const PREJ_REWARD=[[60,1000],[120,300],[Infinity,100]];
const prejReward=t=>{const f=Math.floor(t);for(const q of PREJ_REWARD)if(f<=q[0])return q[1];return 100;};
// Sala: 1500 × 1000 (abans 1000 × 700); l'autor la trobava «bastant petita» (25-12-2026). Mida de Claude, pendent de revisió.
const ARENA_W=1500,ARENA_H=1000;
const ERES=[["Les Homilies d'Organyà",48],['El Llibre de les bèsties',30],["El Segle d'Or valencià",12],['La Decadència',200],['La Renaixença',95],['El Modernisme',160],['El Noucentisme',190],['Les Avantguardes',330],['La postguerra',220],["La literatura d'avui",120]];
function chapterInfo(ch){const i=(ch-1)%ERES.length,ed=Math.floor((ch-1)/ERES.length);return {name:ERES[i][0]+(ed>0?' · reedició '+roman(ed+1):''),hue:ERES[i][1],i};}
const TARGETS=['FABRA','LLULL','TIRANT','CANIGÓ','RODOREDA','PARAULA','LLENGUA','ROSSINYOL','PAPALLONA','MALLORCA','VALÈNCIA','TINTA','PLOMA','POEMA','LLIBRE','ESTEL','AIGUA','VERDAGUER','MERCÈ','AUSIÀS','PLAÇA','DIAMANT','ALGUER','LLETRA','FORMENTOR','SOLITUD','ESPIGUES','VELES'];
const ALPHA='AABCDEEFGILLMNOOPRRSSTTUVXÇ';
const LLULL_L='BCDEFGHIK';
const CH_TIME=360,BOSS_AT=[90,200,300],BOSS_MULT=[1,1.6,3.2];

const CHARS=[
  {id:'fabra',name:'Pompeu Fabra',tag:'El normativitzador',ini:'PF',color:'#1f3fbf',weapon:'dicc',hp:100,cost:0,bonus:{dmg:.10},passive:'+10% de dany',ult:'Normes ortogràfiques',ultd:"Corregeix tota la pantalla i les paraules donen el doble d'experiència"},
  {id:'llull',name:'Ramon Llull',tag:"L'Art combinatòria",ini:'RL',color:'#7a2e8f',weapon:'roda',hp:100,cost:150,bonus:{area:.15},passive:"+15% d'àrea",ult:'Art General',ultd:'Nou discs gegants giren al teu voltant durant 6 segons'},
  {id:'tirant',name:'Tirant lo Blanc',tag:'El cavaller',ini:'TB',color:'#b3261e',weapon:'espasa',hp:140,cost:300,bonus:{armor:2},passive:"+40 de vida i 2 d'armadura",ult:'Càrrega de Constantinoble',ultd:'Càrrega invulnerable de 3 segons que arrasa el que toca'},
  {id:'rodoreda',name:'Mercè Rodoreda',tag:'La dels coloms',ini:'MR',color:'#1d7a5c',weapon:'coloms',hp:100,cost:500,bonus:{speed:.10,magnet:.25},passive:"+10% de velocitat, +25% d'imant",ult:'Vol de la plaça',ultd:'24 coloms travessen els errors'},
  {id:'verdaguer',name:'Jacint Verdaguer',tag:'El poeta del Canigó',ini:'JV',color:'#c2560c',weapon:'flama',hp:100,cost:800,bonus:{xp:.15},passive:"+15% d'experiència",ult:'Flama del Pirineu',ultd:"Un anell de vuit focs t'acompanya durant 5 segons"},
  {id:'march',name:'Ausiàs March',tag:'El poeta del segle XV',ini:'AM',color:'#2b8ac2',weapon:'veles',hp:100,cost:1100,bonus:{haste:.15},passive:"+15% de velocitat d'atac",ult:'Mar de veles',ultd:'Tres onades de vent empenyen els errors i esborren els trets'},
  {id:'costa',name:'Miquel Costa i Llobera',tag:'El poeta del pi',ini:'CL',color:'#2e7d32',weapon:'pi',hp:120,cost:1400,bonus:{regen:.3},passive:'+20 de vida, +0,3 de vida/s',ult:'Arrels de Formentor',ultd:'Arrels a tota la pantalla durant 4 segons, i et cures'},
  {id:'salva',name:'Maria Antònia Salvà',tag:'La veu del camp',ini:'MS',color:'#8a3bd1',weapon:'rima',hp:100,cost:1800,bonus:{dur:.15,xp:.10},passive:"+15% de durada, +10% d'experiència",ult:'Espigues en flor',ultd:'Un llamp de 40 salts atreu totes les lletres, que valen més'},
  {id:'catala',name:'Víctor Català',tag:'La de Solitud',ini:'VC',color:'#9c4a12',weapon:'apos',hp:100,cost:2300,bonus:{crit:.08},passive:'+8% de crític',ult:'Solitud',ultd:"El temps s'atura 4 segons per als errors, els caps i els trets"}
];

// top: nivell a partir del qual l'efecte ja és al topall del joc (la millora es pot continuar comprant)
const SHOP=[
  {id:'vida',name:'Pell de pergamí',fx:l=>`+${l*10} de vida màxima`,base:20,g:1.45},
  {id:'dany',name:'Tinta concentrada',fx:l=>`+${l*5}% de dany`,base:30,g:1.5},
  {id:'vel',name:'Ploma lleugera',fx:l=>`+${l*3}% de velocitat`,base:25,g:1.55,top:50},
  {id:'iman',name:'Lupa de copista',fx:l=>`+${l*8}% de radi de recollida`,base:20,g:1.45},
  {id:'xp',name:'Erudició',fx:l=>`+${l*5}% d'experiència`,base:35,g:1.5},
  {id:'regen',name:'Repòs del copista',fx:l=>`+${fmt1(l*.2)} de vida per segon`,base:40,g:1.55},
  {id:'ult',name:'Inspiració',fx:l=>`+${l*6}% de càrrega del cop mestre`,base:45,g:1.55},
  {id:'vit',name:'Escola de llengua',fx:l=>`Comences amb +${l*3} de vitalitat`,base:50,g:1.7,top:17},
  {id:'tinta',name:'Mecenatge',fx:l=>`+${l*8}% de tinta guanyada`,base:50,g:1.6},
  {id:'reroll',name:'Esborrany',fx:l=>`${1+l} canvis d'opcions per partida`,base:60,g:2.2}
];
const shopCost=(s,l)=>Math.floor(s.base*Math.pow(s.g,l));

const RARITIES=[{name:'Comú',m:1,c:'#55607d'},{name:'Rar',m:1.5,c:'#1f6fd6'},{name:'Èpic',m:2.2,c:'#8a3bd1'},{name:'Llegendari',m:3.5,c:'#8a6200'}];
const TOMES=[
  {id:'forca',name:'Tom de Força',base:10,u:'%',t:'de dany',ap:(p,v)=>{p.dmg+=v/100;}},
  {id:'cadencia',name:'Tom de Cadència',base:8,u:'%',t:"de velocitat d'atac",ap:(p,v)=>{p.haste+=v/100;}},
  {id:'area',name:"Tom d'Àrea",base:10,u:'%',t:"d'àrea",ap:(p,v)=>{p.area+=v/100;}},
  {id:'rapidesa',name:'Tom de Rapidesa',base:7,u:'%',t:'de velocitat',ap:(p,v)=>{p.speedMul+=v/100;}},
  {id:'imant',name:"Tom d'Imant",base:20,u:'%',t:'de radi de recollida',ap:(p,v)=>{p.magnetMul+=v/100;}},
  {id:'vida',name:'Tom de Vida',base:20,u:'',t:'de vida màxima',ap:(p,v)=>{p.maxHp+=v;p.hp=Math.max(1,Math.min(p.maxHp,p.hp+v));}},
  {id:'regen',name:'Tom de Regeneració',base:.6,u:'',t:'de vida per segon',ap:(p,v)=>{p.regen+=v;}},
  {id:'saviesa',name:'Tom de Saviesa',base:10,u:'%',t:"d'experiència",ap:(p,v)=>{p.xpMul+=v/100;}},
  {id:'sort',name:'Tom de Sort',base:4,u:'%',t:'de crític i més raresa',ap:(p,v)=>{p.crit+=v/100;p.luck+=v/40;}},
  {id:'armadura',name:"Tom d'Armadura",base:1.5,u:'',t:"d'armadura",ap:(p,v)=>{p.armor+=v;}},
  {id:'evasio',name:"Tom d'Evasió",base:4,u:'%',t:"de probabilitat d'esquivar un cop",ap:(p,v)=>{p.evade+=v/100;}},
  {id:'durada',name:'Tom de Durada',base:12,u:'%',t:'de durada dels efectes',ap:(p,v)=>{p.dur+=v/100;}},
  {id:'fortuna',name:'Tom de Fortuna',base:12,u:'%',t:"més objectes i enemics d'elit",ap:(p,v)=>{p.fortune+=v/100;}},
  {id:'malediccio',name:'Tom de Maledicció',base:10,u:'%',t:"més enemics, +15% d'experiència per cada 10%",ap:(p,v)=>{p.curse+=v/100;p.xpMul+=v/100*1.5;}},
  {id:'copies',name:'Tom de Còpies',base:1,u:'',t:'projectil a les armes de tret',ap:(p,v)=>{p.extraProj+=v;},fixed:true,max:3,w:.35},
  {id:'rebot',name:'Tom de Rebot',base:1,u:'',t:'rebot als diccionaris, accents i coloms',ap:(p,v)=>{p.bounce+=v;},fixed:true,max:3,w:.4}
];
const tomeDesc=(T,v)=>`+${fmt1(v)}${T.u} ${T.t}`;

// Objectes del mapa
const OBJS={
  dicc:{name:'Diccionari obert',good:true,w:1.3,vit:3,desc:'Tria 1 tom entre 3 (rar o millor)'},
  ateneu:{name:'Ateneu popular',good:true,w:1,vit:8,desc:"Queda't 5 s dins el cercle: millora una arma"},
  rosa:{name:'Rosa i llibre',good:true,w:1,vit:4,desc:'Atreu totes les lletres i cura un 20%'},
  mestre:{name:"Mestre d'escola",good:true,w:.8,vit:5,desc:'Duplica un dels teus toms'},
  retol:{name:'Rètol per corregir',good:true,w:1.3,vit:6,desc:'Corregeix-lo i guanya experiència'},
  font:{name:'Font del Canigó',good:true,w:.6,vit:3,desc:'Cura tota la vida'},
  traductor:{name:'Traductor automàtic',good:false,w:1,vit:-12,desc:'+35% de dany',cost:'Els enemics deixen un 20% menys de lletres'},
  calcs:{name:'Cofre de calcs',good:false,w:.9,vit:-10,desc:'Un tom llegendari a l\'atzar',cost:'Els enemics van un 15% més ràpid'},
  publi:{name:'Publicitat amb faltes',good:false,w:1,vit:-8,desc:'Tinta ara mateix (no depèn de la vitalitat)',cost:'La falta queda escrita'},
  altaveu:{name:"Altaveu d'anglicismes",good:false,w:.8,vit:-10,desc:'+1 projectil a les armes de tret',cost:'Apareixen molts més anglicismes'},
  pacte:{name:'Pacte del barbarisme',good:false,w:.6,vit:-20,desc:'Cura total i 3 nivells de cop',cost:'La llengua en surt molt malmesa'},
  follet:{name:'Pacte amb el Follet',good:null,w:.8,vit:0,desc:"Dona-li 3 toms diferents a canvi d'un espai d'arma"},
  armanova:{name:'Arma del Follet',good:true,w:0,vit:0,desc:'Recull-la'}
};
const OBJ_KEYS=Object.keys(OBJS);

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{ETYPES,BEH_INFO,CORR,CORR_KEYS,GLOSS_TOTAL,BOSSK,FOLK,PREJUDICIS,prejDe,PREJ_REWARD,prejReward,ARENA_W,ARENA_H,chapterInfo,TARGETS,ALPHA,
  LLULL_L,CH_TIME,BOSS_AT,BOSS_MULT,CHARS,SHOP,shopCost,RARITIES,TOMES,tomeDesc,OBJS,OBJ_KEYS});
})(window.__lletrabonk);
