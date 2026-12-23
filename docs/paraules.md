# Paraules del joc

Llista de tots els errors que apareixen com a enemics, amb la forma correcta que es mostra quan es corregeixen.
Generada automàticament amb `node tools/paraules.js` a partir de `js/dades.js`. No l'editis a mà: canvia la llista `ETYPES` i torna a executar l'eina.

## Signes de les categories

Cada paraula porta un signe a la cantonada que n'indica la categoria, per no dependre només del color. Signes validats per l'autor el 23-12-2026.

| Signe | Categoria | Per què | Paraules |
|:-:|---|---|--:|
| **ñ** | Barbarisme castellà | Lletra del castellà que el català no té | 43 |
| **à** | Falta d'accent | Una lletra accentuada | 35 |
| **=** | Calc del castellà | «Igual que»: copia l'estructura del castellà | 28 |
| **2** | Dobles consonants i ela geminada | Dues lletres | 35 |
| **w** | Anglicisme | En català, només surt en manlleus i noms estrangers | 30 |
| **ï** | Falta de dièresi | Una lletra amb dièresi | 30 |
| **-** | Guionet de més o de menys | El guionet mateix | 27 |
| **v** | Confusió entre B i V | Una de les dues lletres | 27 |
| **œ** | Mot francès sense adaptar | Lletra pròpia del francès | 23 |
| **z** | Mot italià sense adaptar | Per la doble zeta italiana (*pizza*) | 22 |

## Barbarisme castellà

Signe: **ñ** · Clau: `barb` · Comportament: et persegueix.

| Error | Forma correcta |
|---|---|
| bueno | bé |
| vale | d'acord |
| pues | doncs |
| entonces | aleshores |
| luego | després |
| hasta | fins |
| o sea | és a dir |
| sello | segell |
| vaso | got |
| basura | escombraries |
| sacacorxos | llevataps |
| gafes | ulleres |
| jefe | cap |
| tiburó | tauró |
| mantequilla | mantega |
| rascacels | gratacels |
| espalda | esquena |
| buzó | bústia |
| cumpleanys | aniversari |
| ademés | a més |
| desde | des de |
| disfrutar | gaudir |
| vivenda | habitatge |
| barco | vaixell |
| bocadillo | entrepà |
| bombilla | bombeta |
| camarer | cambrer |
| cartero | carter |
| conseguir | aconseguir |
| cuidado | compte |
| cuadro | quadre |
| folleto | fullet |
| monyeco | ninot |
| mueble | moble |
| novio | xicot |
| sombra | ombra |
| susto | ensurt |
| aburrit | avorrit |
| almenos | almenys |
| cepillo | raspall |
| olvidar | oblidar |
| averiguar | esbrinar |
| asco | fàstic |

## Falta d'accent

Signe: **à** · Clau: `falta` · Comportament: ràpid i fràgil.

| Error | Forma correcta |
|---|---|
| perque | perquè |
| aixo | això |
| tambe | també |
| cami | camí |
| musica | música |
| historia | història |
| catala | català |
| accio | acció |
| rao | raó |
| nomes | només |
| café | cafè |
| francés | francès |
| anglés | anglès |
| pagés | pagès |
| cançò | cançó |
| politica | política |
| matematica | matemàtica |
| gramatica | gramàtica |
| lexic | lèxic |
| camera | càmera |
| proxim | pròxim |
| rapid | ràpid |
| facil | fàcil |
| dificil | difícil |
| util | útil |
| exit | èxit |
| interes | interès |
| despres | després |
| aqui | aquí |
| nacio | nació |
| jardi | jardí |
| germa | germà |
| nuvol | núvol |
| esglesia | església |
| familia | família |

## Calc del castellà

Signe: **=** · Clau: `calc` · Comportament: lent i resistent.

| Error | Forma correcta |
|---|---|
| a nivell de | pel que fa a |
| tenir que | haver de |
| donar-se compte | adonar-se |
| en base a | a partir de |
| dona igual | tant se val |
| en quant a | pel que fa a |
| en cas de que | en cas que |
| hi ha que | cal |
| per lo tant | per tant |
| per lo menys | almenys |
| a lo millor | potser |
| degut a que | ja que |
| sense embarg | tanmateix |
| a mida que | a mesura que |
| tal i com | tal com |
| per suposat | és clar |
| tirar a faltar | trobar a faltar |
| donar pena | fer pena |
| donar por | fer por |
| donar vergonya | fer vergonya |
| donar un passeig | fer un passeig |
| sempre i quan | sempre que |
| mentres tant | mentrestant |
| els demés | els altres |
| en serio | de debò |
| contra més | com més |
| lo mateix | el mateix |
| deu de ser | deu ser |

## Dobles consonants i ela geminada

Signe: **2** · Clau: `doble` · Comportament: es duplica una vegada.

| Error | Forma correcta |
|---|---|
| novela | novel·la |
| inteligent | intel·ligent |
| pel.lícula | pel·lícula |
| tranquilitat | tranquil·litat |
| collecció | col·lecció |
| col.legi | col·legi |
| il.lusió | il·lusió |
| pasar | passar |
| clase | classe |
| posible | possible |
| interesant | interessant |
| proffesor | professor |
| ferocarril | ferrocarril |
| aribar | arribar |
| guera | guerra |
| comisió | comissió |
| discusió | discussió |
| impresió | impressió |
| expresió | expressió |
| profesió | professió |
| clasificar | classificar |
| necesari | necessari |
| asociació | associació |
| misatge | missatge |
| pasaport | passaport |
| caretera | carretera |
| conexió | connexió |
| inmens | immens |
| inmediat | immediat |
| excelent | excel·lent |
| colaborar | col·laborar |
| instalar | instal·lar |
| paralel | paral·lel |
| installació | instal·lació |
| solicitud | sol·licitud |

## Anglicisme

Signe: **w** · Clau: `angl` · Comportament: dispara de lluny.

| Error | Forma correcta |
|---|---|
| random | aleatori |
| cringe | vergonya aliena |
| hype | expectació |
| fake | fals |
| link | enllaç |
| password | contrasenya |
| online | en línia |
| deadline | data límit |
| meeting | reunió |
| weekend | cap de setmana |
| feedback | comentaris |
| parking | aparcament |
| marketing | màrqueting |
| casting | càsting |
| ranking | rànquing |
| sandwich | sandvitx |
| football | futbol |
| basket | bàsquet |
| chat | xat |
| click | clic |
| sorry | perdó |
| like | m'agrada |
| follower | seguidor |
| scanner | escàner |
| slogan | eslògan |
| stress | estrès |
| leader | líder |
| standard | estàndard |
| cocktail | còctel |
| ticket | tiquet |

## Falta de dièresi

Signe: **ï** · Clau: `dier` · Comportament: avança en zigzag.

| Error | Forma correcta |
|---|---|
| veina | veïna |
| raim | raïm |
| pinguí | pingüí |
| aigues | aigües |
| paraigues | paraigües |
| questió | qüestió |
| diurn | diürn |
| egoïsme | egoisme |
| traduïr | traduir |
| conduïr | conduir |
| ruina | ruïna |
| cocaina | cocaïna |
| proteina | proteïna |
| bilingue | bilingüe |
| sequència | seqüència |
| frequent | freqüent |
| ambiguitat | ambigüitat |
| llengues | llengües |
| veins | veïns |
| suissa | suïssa |
| gratuit | gratuït |
| construit | construït |
| traidor | traïdor |
| aillar | aïllar |
| agrait | agraït |
| fluïd | fluid |
| reünir | reunir |
| heroïsme | heroisme |
| reduïr | reduir |
| produïr | produir |

## Guionet de més o de menys

Signe: **-** · Clau: `guio` · Comportament: fa envestides en línia recta.

| Error | Forma correcta |
|---|---|
| vint i un | vint-i-un |
| trenta dos | trenta-dos |
| rentar se | rentar-se |
| nord americà | nord-americà |
| para sol | para-sol |
| gira sol | gira-sol |
| extra-escolar | extraescolar |
| anti-virus | antivirus |
| escura-dents | escuradents |
| vint i cinc | vint-i-cinc |
| cinc cents | cinc-cents |
| sud americà | sud-americà |
| sudest | sud-est |
| nord oest | nord-oest |
| dutxar se | dutxar-se |
| digues me | digues-me |
| para-caigudes | paracaigudes |
| guardaroba | guarda-roba |
| ex-president | expresident |
| auto-escola | autoescola |
| super-mercat | supermercat |
| micro-ones | microones |
| video-joc | videojoc |
| trenca-closques | trencaclosques |
| cap-i-cua | capicua |
| pitroig | pit-roig |
| penyasegat | penya-segat |

## Confusió entre B i V

Signe: **v** · Clau: `bv` · Comportament: en morir es parteix en una b i una v.

| Error | Forma correcta |
|---|---|
| baixell | vaixell |
| trevall | treball |
| gobern | govern |
| probar | provar |
| savata | sabata |
| abogat | advocat |
| mòvil | mòbil |
| automòvil | automòbil |
| haber | haver |
| caball | cavall |
| estaba | estava |
| volígraf | bolígraf |
| nerbi | nervi |
| serbei | servei |
| cerbell | cervell |
| cerbesa | cervesa |
| abet | avet |
| abellana | avellana |
| calv | calb |
| reventar | rebentar |
| viga | biga |
| vasc | basc |
| núbol | núvol |
| savó | sabó |
| cobard | covard |
| arrivar | arribar |
| aprobar | aprovar |

## Mot francès sense adaptar

Signe: **œ** · Clau: `gal` · Comportament: només rep la meitat del dany.

| Error | Forma correcta |
|---|---|
| champagne | xampany |
| chef | xef |
| bricolage | bricolatge |
| garage | garatge |
| élite | elit |
| chalet | xalet |
| menu | menú |
| chauffeur | xofer |
| cognac | conyac |
| buffet | bufet |
| purée | puré |
| soufflé | suflé |
| champignon | xampinyó |
| cliché | clixé |
| maquillage | maquillatge |
| massage | massatge |
| reportage | reportatge |
| foulard | fulard |
| beige | beix |
| chimpanzé | ximpanzé |
| début | debut |
| maillot | mallot |
| mayonnaise | maionesa |

## Mot italià sense adaptar

Signe: **z** · Clau: `ital` · Comportament: t'encercla i s'hi abalança.

| Error | Forma correcta |
|---|---|
| spaghetti | espaguetis |
| graffiti | grafit |
| cappuccino | caputxino |
| lasagna | lasanya |
| maccheroni | macarrons |
| tiramisu | tiramisú |
| confetti | confeti |
| broccoli | bròquil |
| zucchini | carbassó |
| parmigiano | parmesà |
| gelato | gelat |
| violoncello | violoncel |
| libretto | llibret |
| ghetto | gueto |
| ballerina | ballarina |
| bancarotta | bancarrota |
| lotteria | loteria |
| prosciutto | pernil |
| gondola | góndola |
| arlecchino | arlequí |
| maestro | mestre |
| carnevale | carnaval |

Total: 300 paraules.
