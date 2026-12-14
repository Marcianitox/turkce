/* Türkçe en 60 días — contenido del curso.
   Formato de cada ítem: "turco|español|pronunciación|nota". Un * al principio marca
   las frases de supervivencia: además de la tarjeta TR→ES generan una tarjeta ES→TR.
   Clave de pronunciación: sh = ş, ch = ç, dy = c, zh = j, ɨ = ı, y como en inglés "yes",
   h siempre aspirada, gue/gui = g dura. ğ no se escribe: alarga la vocal. */
const DATA = {
alphabet: [
 ["A a","a, como en español","araba","auto"],
 ["B b","b, como en español","bal","miel"],
 ["C c","dy: como la 'j' inglesa de 'jeans' o una 'y' fuerte en '¡yo!'","cami","mezquita"],
 ["Ç ç","ch, como en 'chau'","çay","té"],
 ["D d","d, como en español","deniz","mar"],
 ["E e","e, como en español (a veces un poco más abierta)","ev","casa"],
 ["F f","f, como en español","fırın","panadería, horno"],
 ["G g","siempre dura, como 'ga/gue/gui': gel suena 'guel'","gel","¡vení!"],
 ["Ğ ğ","'g suave': no suena; alarga la vocal anterior. dağ suena 'daa'","dağ","montaña"],
 ["H h","aspirada, como una 'j' suave. Nunca muda","hamam","baño turco"],
 ["I ı","i sin punto: decí 'i' con la boca relajada, casi entre i y u","ışık","luz"],
 ["İ i","i como en español. Ojo: la mayúscula lleva punto (İ)","iyi","bien, bueno"],
 ["J j","como la 'll' porteña sonora (zh), como en 'yo' dicho en Buenos Aires","jeton","ficha"],
 ["K k","k, como en 'casa'","kedi","gato"],
 ["L l","l, como en español","limon","limón"],
 ["M m","m, como en español","masa","mesa"],
 ["N n","n, como en español","nar","granada (fruta)"],
 ["O o","o, como en español","otel","hotel"],
 ["Ö ö","decí 'e' con los labios redondeados como para 'o' (como la 'eu' francesa)","göz","ojo"],
 ["P p","p, como en español","pide","pan plano turco"],
 ["R r","r simple y suave; al final de palabra casi susurrada","bir","uno"],
 ["S s","siempre s, nunca z","su","agua"],
 ["Ş ş","sh, como en inglés 'show'","şeker","azúcar"],
 ["T t","t, como en español","tavuk","pollo"],
 ["U u","u, como en español","uçak","avión"],
 ["Ü ü","decí 'i' con los labios como para 'u' (como la 'u' francesa)","gül","rosa"],
 ["V v","suave, entre b y v; entre vocales casi una 'w'","vapur","ferry"],
 ["Y y","como en inglés 'yes'. NO como la 'y' porteña","yol","camino"],
 ["Z z","una 's' zumbada, como el 'zzz' de una abeja","deniz","mar"]
],
facts: [
 "Turquía está entre los países que más té toman por persona en el mundo. Se sirve en vasitos con forma de tulipán (ince belli bardak) y rechazar uno se nota: aceptalo aunque sea a medias.",
 "El café turco se cocina con el azúcar adentro, así que se pide de antemano: sade (sin azúcar), az şekerli (poco), orta (medio) o şekerli (dulce). Desde 2013 es Patrimonio Cultural Inmaterial de la UNESCO.",
 "'Kahvaltı' (desayuno) viene de 'kahve altı': 'antes del café'. El desayuno turco es un banquete: quesos, aceitunas, tomate, pepino, huevos, miel, kaymak (crema espesa) y mucho té.",
 "Al entrar a una casa turca se sacan los zapatos. Es común que te ofrezcan pantuflas (terlik).",
 "En las mezquitas: zapatos afuera, hombros y rodillas cubiertos, y las mujeres con pañuelo en la cabeza. Evitá ir durante los rezos, sobre todo el viernes al mediodía.",
 "El ojo azul de vidrio (nazar boncuğu) protege contra el mal de ojo. Lo vas a ver en casas, autos, negocios y hasta en aviones.",
 "Para decir 'no' sin palabras, muchos turcos levantan las cejas o echan la cabeza hacia atrás con un chasquido ('tsk'). No es mala educación: es un 'hayır'.",
 "A desconocidos se les habla con palabras de familia: 'abi' (hermano mayor) a un hombre joven, 'abla' (hermana mayor) a una mujer joven, 'amca' (tío) y 'teyze' (tía) a gente mayor.",
 "La forma formal es nombre + Bey (señor) o + Hanım (señora): 'Ahmet Bey', 'Ayşe Hanım'. Va con el nombre de pila, no con el apellido.",
 "En muchos buses y casas te ofrecen 'kolonya': agua de colonia de limón para refrescarte las manos. Se frota en las manos y se huele.",
 "En el Kapalıçarşı (Gran Bazar) y en los mercados regatear es normal y esperado. En supermercados y negocios con precio marcado, no.",
 "El turco se escribe con alfabeto latino desde 1928, cuando una reforma reemplazó la escritura árabe-otomana. Por eso se lee exactamente como se escribe.",
 "El turco es aglutinante: pega sufijos uno tras otro. La palabra famosa 'Çekoslovakyalılaştıramadıklarımızdanmışsınız' significa algo como 'parece que usted es de los que no pudimos convertir en checoslovaco'.",
 "Palabras del español que vienen del turco: yogur (yoğurt), kiosco (köşk) y tulipán (de tülbent, 'turbante'). 'Turquesa' significa literalmente 'piedra turca'.",
 "En Estambul, la İstanbulkart es una tarjeta recargable que sirve para metro, tranvía, colectivos, ferries y funiculares. Se carga en máquinas de las estaciones.",
 "El número de emergencias unificado en Turquía es el 112 (ambulancia, policía y bomberos).",
 "A quien está comiendo se le dice 'Afiyet olsun' (buen provecho). A quien cocinó se le dice 'Elinize sağlık': literalmente 'salud a sus manos'.",
 "Desde 2022 el país pide que se lo llame 'Türkiye' en otros idiomas, también ante la ONU.",
 "Cuando alguien estornuda se dice 'Çok yaşa' (¡que vivas mucho!) y se responde 'Sen de gör' (¡y que vos lo veas!).",
 "El dolmuş es un minibús que sale cuando se llena y para donde le pidas. Para bajarte, gritá 'İnecek var!' (¡alguien baja!).",
 "El simit es una rosca crocante cubierta de sésamo: el desayuno callejero más típico y barato. Se vende en carritos rojos por toda Estambul.",
 "Una 'lokanta' es un restaurante de comida casera ya preparada (hazır yemek): elegís señalando las bandejas. Es rico, rápido y barato.",
 "Estambul es famosa por sus gatos callejeros: los vecinos les ponen comida, agua y hasta casitas. Son parte de la ciudad.",
 "El turco no tiene género gramatical: 'o' significa él, ella y eso. Tampoco tiene artículos como 'el' o 'la'.",
 "Los precios en Turquía cambian rápido por la inflación. Los montos de esta app son solo para practicar números: chequeá precios reales al llegar."
],
weeks: [
/* ===================== SEMANA 1 ===================== */
{ n:1, t:"Merhaba Türkiye", goal:"Leer cualquier palabra, saludar, agradecer y presentarte.",
 gram:`<h3>Por qué el turco es más fácil de lo que parece</h3>
<p><b>Se lee como se escribe.</b> Cada letra tiene un solo sonido, siempre. Si aprendés las 8 letras raras (c, ç, ğ, ı, ö, ş, ü, j), ya podés leer cualquier cartel.</p>
<p><b>No hay género ni artículos.</b> No existe 'el/la/los'. 'O' significa él, ella y eso.</p>
<p><b>Es muy regular.</b> El desafío es que es <i>aglutinante</i>: pega sufijos uno detrás de otro. <i>ev</i> (casa) → <i>evler</i> (casas) → <i>evlerim</i> (mis casas) → <i>evlerimde</i> (en mis casas).</p>
<h3>La armonía vocálica</h3>
<p>Los sufijos cambian su vocal para combinar con la <b>última vocal</b> de la palabra. Hay dos modelos:</p>
<p><b>Modelo de 2 (e / a):</b> si la última vocal es e, i, ö, ü → <b>e</b>. Si es a, ı, o, u → <b>a</b>.<br>Plural -ler/-lar: ev → ev<b>ler</b>, göz → göz<b>ler</b>, kitap → kitap<b>lar</b>, okul → okul<b>lar</b>.</p>
<p><b>Modelo de 4 (i / ı / u / ü):</b> e, i → <b>i</b> · a, ı → <b>ı</b> · o, u → <b>u</b> · ö, ü → <b>ü</b>.<br>Pregunta mi: iyi <b>mi</b>? pahalı <b>mı</b>? doğru <b>mu</b>? Türk <b>mü</b>?</p>
<p>No hace falta memorizarlo ya: practicalo en el juego <b>Armonía</b> y se vuelve automático.</p>
<h3>El acento</h3>
<p>Casi siempre va en la <b>última sílaba</b>: te-shek-kür-LER. Hay excepciones frecuentes, como MER-ha-ba y muchos nombres de ciudades (ÁN-ka-ra). El audio te ayuda con eso.</p>`,
 lessons:[
 { t:"Las letras nuevas", intro:"Cada palabra de esta lección muestra una letra que no existe en español. Escuchá cada una y repetila en voz alta: decirlo en voz alta fija mucho mejor el sonido.",
  items:["çay|té|chai|ç = ch. Mnemotecnia: el 'chai' que tomás en cafeterías viene de la misma palabra.",
   "cami|mezquita|dya-mi|c = dy. Nunca suena como 'k' ni como 's'.",
   "şeker|azúcar|she-ker|ş = sh. También significa 'caramelo'.",
   "kız|chica, hija|kɨz|ı (sin punto) es una i con la boca relajada.",
   "göz|ojo|göz|ö: decí 'e' con los labios en 'o'.",
   "gül|rosa (flor)|gül|ü: decí 'i' con los labios en 'u'.",
   "dağ|montaña|daa|ğ no suena: alarga la 'a'.",
   "yol|camino|yol|y como en inglés 'yes'.",
   "hamam|baño turco|ha-mam|h aspirada, como una 'j' suave.",
   "su|agua|su|Mnemotecnia: 'su agua'.",
   "ev|casa|ev|",
   "deniz|mar|de-niz|z zumbada (zzz).",
   "kedi|gato|ke-di|",
   "iyi|bueno, bien|i-yi|"]},
 { t:"Ya sabés estas palabras", intro:"El turco tomó cientos de palabras del francés y el italiano. Muchas te van a sonar conocidas apenas las leas con la pronunciación turca.",
  items:["otel|hotel|o-tel|","taksi|taxi|tak-si|","otobüs|colectivo, ómnibus|o-to-büs|Del francés 'autobus'.",
   "tuvalet|baño (público)|tu-va-let|","restoran|restaurante|res-to-ran|","polis|policía|po-lis|",
   "doktor|médico|dok-tor|","banka|banco|ban-ka|","pasaport|pasaporte|pa-sa-port|",
   "bilet|boleto, entrada|bi-let|Como 'billete'.","müze|museo|mü-ze|","istasyon|estación|is-tas-yon|",
   "kahve|café|kah-ve|","çikolata|chocolate|chi-ko-la-ta|","domates|tomate|do-ma-tes|",
   "portakal|naranja (fruta)|por-ta-kal|Viene de 'Portugal', de donde llegaban las naranjas.",
   "masa|mesa|ma-sa|","şoför|chofer|sho-för|","asansör|ascensor|a-san-sör|","kuaför|peluquería|ku-a-för|Del francés 'coiffeur'."]},
 { t:"Saludos", intro:"Los turcos saludan mucho y con fórmulas fijas: hay una frase para cada momento del día y respuestas que van en pareja.",
  items:["*Merhaba|Hola|mer-ha-ba|El saludo universal: sirve siempre.",
   "Selam|Hola (informal)|se-lam|Entre amigos y gente joven.",
   "*Günaydın|Buenos días|gü-nai-dɨn|Solo a la mañana.",
   "*İyi günler|Buen día (al saludar o despedirse de día)|i-yi gün-ler|",
   "*İyi akşamlar|Buenas tardes / noches (al llegar o despedirse)|i-yi ak-sham-lar|Desde que oscurece.",
   "İyi geceler|Buenas noches (al irse a dormir)|i-yi gue-dye-ler|",
   "*Nasılsınız?|¿Cómo está(n)? (formal)|na-sɨl-sɨ-nɨz|",
   "Nasılsın?|¿Cómo estás?|na-sɨl-sɨn|",
   "*İyiyim, teşekkürler|Estoy bien, gracias|i-yi-yim, te-shek-kür-ler|",
   "Siz nasılsınız?|¿Y usted cómo está?|siz na-sɨl-sɨ-nɨz|",
   "Hoş geldiniz|Bienvenido/a/os|hosh guel-di-niz|Te lo van a decir al entrar a negocios y casas.",
   "Hoş bulduk|(Respuesta a 'Hoş geldiniz')|hosh bul-duk|Literalmente 'lo encontramos agradable'. Usala: encanta.",
   "*Hoşça kalın|Adiós (lo dice quien se va)|hosh-cha ka-lɨn|",
   "Güle güle|Adiós (lo dice quien se queda)|gü-le gü-le|Literalmente 'riendo, riendo'.",
   "*Görüşürüz|Nos vemos|gö-rü-shü-rüz|"]},
 { t:"Cortesía", intro:"Con estas palabras ya podés ser amable en cualquier situación. 'Teşekkür ederim' es la frase que más vas a usar en todo el viaje.",
  items:["*Lütfen|Por favor|lüt-fen|Suele ir al final: 'Su, lütfen'.",
   "*Teşekkür ederim|Gracias|te-shek-kür e-de-rim|",
   "Teşekkürler|Gracias (más corto)|te-shek-kür-ler|",
   "Sağ ol|Gracias (informal)|saa ol|",
   "*Rica ederim|De nada|ri-dya e-de-rim|",
   "Bir şey değil|No es nada|bir shey de-il|",
   "*Evet|Sí|e-vet|",
   "*Hayır|No|ha-yɨr|",
   "*Tamam|Está bien, OK|ta-mam|",
   "*Özür dilerim|Pido disculpas|ö-zür di-le-rim|",
   "Pardon|Perdón, permiso|par-don|Para pasar entre la gente.",
   "*Affedersiniz|Disculpe (para llamar la atención)|af-fe-der-si-niz|",
   "Buyurun|Adelante / Aquí tiene / ¿Qué desea?|bu-yu-run|Comodín de vendedores y anfitriones.",
   "Kolay gelsin|Que te sea leve (a quien trabaja)|ko-lai guel-sin|Decíselo al vendedor o al mozo: sonrisa asegurada.",
   "Afiyet olsun|Buen provecho|a-fi-yet ol-sun|"]},
 { t:"Presentarte", intro:"Las frases para presentarte y para salvarte cuando no entendés. 'Anlamadım' y 'Tekrar eder misiniz?' te van a rescatar muchas veces.",
  items:["*Benim adım …|Me llamo …|be-nim a-dɨm|",
   "*Adınız ne?|¿Cómo se llama?|a-dɨ-nɨz ne|",
   "*Memnun oldum|Encantado/a|mem-nun ol-dum|",
   "Nerelisiniz?|¿De dónde es?|ne-re-li-si-niz|",
   "*Arjantinliyim|Soy argentino/a|ar-zhan-tin-li-yim|-li significa 'de'. Otros: Uruguaylıyım (uruguayo/a), Şililiyim (chileno/a), Meksikalıyım (mexicano/a).",
   "Arjantin'den geliyorum|Vengo de Argentina|ar-zhan-tin-den gue-li-yo-rum|",
   "*Türkçe bilmiyorum|No sé turco|türk-che bil-mi-yo-rum|",
   "Biraz Türkçe biliyorum|Sé un poco de turco|bi-raz türk-che bi-li-yo-rum|",
   "*İngilizce biliyor musunuz?|¿Habla inglés?|in-gui-liz-dye bi-li-yor mu-su-nuz|",
   "İspanyolca|Español (idioma)|is-pan-yol-dya|",
   "*Anlamadım|No entendí|an-la-ma-dɨm|",
   "*Tekrar eder misiniz?|¿Puede repetir?|tek-rar e-der mi-si-niz|",
   "*Daha yavaş, lütfen|Más despacio, por favor|da-ha ya-vash, lüt-fen|",
   "… ne demek?|¿Qué significa …?|ne de-mek|",
   "Bunun Türkçesi ne?|¿Cómo se dice esto en turco?|bu-nun türk-che-si ne|Señalá algo y preguntá."]}
 ],
 scene:{ t:"Primer encuentro en un café", who:"Elif, la dueña del café", steps:[
  ["Merhaba! Hoş geldiniz!","¡Hola! ¡Bienvenido!",[["Hoş bulduk!",1,"Perfecto: es la respuesta tradicional a 'Hoş geldiniz'."],["Güle güle!",0,"'Güle güle' es 'adiós' para quien se va."],["İyi geceler!",0,"'İyi geceler' es para despedirse a la noche."]]],
  ["Nasılsınız?","¿Cómo está?",[["İyiyim, teşekkürler. Siz nasılsınız?",1,"¡Bien! Y devolviste la pregunta."],["Benim adım {N}.",0,"Te preguntó cómo estás, no tu nombre."],["Rica ederim.",0,"'Rica ederim' es 'de nada'."]]],
  ["Ben de iyiyim, sağ olun. Adınız ne?","Yo también estoy bien, gracias. ¿Cómo se llama?",[["Benim adım {N}.",1,"Así se dice."],["Evet, lütfen.",0,"'Sí, por favor' no responde la pregunta."],["Pardon, tuvalet nerede?",0,"¡Primero el nombre!"]]],
  ["Memnun oldum, {N}. Nerelisiniz?","Encantada, {N}. ¿De dónde es?",[["Arjantinliyim.",1,"Exacto: 'soy argentino/a'."],["Hayır, teşekkürler.",0,"'No, gracias' no tiene sentido acá."],["Görüşürüz!",0,"'Nos vemos': ¡te estarías yendo!"]]],
  ["Vay! Arjantin! Türkçe biliyor musunuz?","¡Guau! ¡Argentina! ¿Sabe turco?",[["Biraz biliyorum.",1,"'Sé un poco': humilde y correcto."],["Çok pahalı!",0,"'¡Muy caro!' Todavía no estamos regateando."],["Hesap, lütfen.",0,"Eso es pedir la cuenta."]]],
  ["Çok güzel! Çay ister misiniz?","¡Muy bien! ¿Quiere un té?",[["Evet, lütfen. Teşekkür ederim!",1,"Nunca rechaces un çay. Afiyet olsun!"],["İmdat!",0,"'¡Socorro!' Un poco exagerado."],["Güle güle.",0,"Eso es despedirse."]]]
 ]}
},
/* ===================== SEMANA 2 ===================== */
{ n:2, t:"Números y dinero", goal:"Entender precios, pagar y regatear en el bazar.",
 gram:`<h3>Los números se arman como piezas de Lego</h3>
<p>Se ponen uno al lado del otro, del más grande al más chico:</p>
<p>11 = <b>on bir</b> (diez uno) · 25 = <b>yirmi beş</b> · 99 = <b>doksan dokuz</b><br>
100 = <b>yüz</b> (no 'bir yüz') · 101 = <b>yüz bir</b> · 250 = <b>iki yüz elli</b><br>
1.000 = <b>bin</b> (no 'bir bin') · 1.500 = <b>bin beş yüz</b> · 2026 = <b>iki bin yirmi altı</b></p>
<h3>Después de un número, el sustantivo queda en singular</h3>
<p><b>iki çay</b> (dos tés), <b>üç bilet</b> (tres boletos), <b>beş lira</b>. Nunca 'iki çaylar'.</p>
<p><b>Bir</b> también funciona como 'un/una': <i>bir çay, lütfen</i>.</p>
<h3>Plata</h3>
<p>La moneda es la lira turca (TL, ₺); 1 lira = 100 kuruş. Como en Argentina, se usa punto para los miles y coma para los decimales: 12,50 TL = <i>on iki lira elli kuruş</i>.</p>
<p>Curiosidad: <i>kırk</i> (40) también significa 'muchísimos' en frases hechas: <i>kırk yılda bir</i> = 'una vez cada cuarenta años', o sea, muy de vez en cuando.</p>`,
 lessons:[
 { t:"Números del 0 al 10", intro:"Los diez números que más vas a escuchar. Truco: armá una frase loca para cada uno.",
  items:["*sıfır|cero|sɨ-fɨr|Mnemotecnia: suena a 'cifra'.",
   "*bir|uno|bir|Mnemotecnia: 'una birra'. También significa 'un/una'.",
   "*iki|dos|i-ki|Mnemotecnia: 'Iki' tiene dos letras i.",
   "*üç|tres|üch|",
   "*dört|cuatro|dört|",
   "*beş|cinco|besh|Mnemotecnia: un 'beso' con los cinco dedos.",
   "*altı|seis|al-tɨ|",
   "*yedi|siete|ye-di|",
   "*sekiz|ocho|se-kiz|",
   "*dokuz|nueve|do-kuz|",
   "*on|diez|on|"]},
 { t:"Decenas, cientos y miles", intro:"Con estas 12 palabras y las del 1 al 9 podés decir cualquier número hasta un millón.",
  items:["*yirmi|veinte|yir-mi|","*otuz|treinta|o-tuz|","*kırk|cuarenta|kɨrk|","*elli|cincuenta|el-li|",
   "*altmış|sesenta|alt-mɨsh|altı (6) + -mış.","*yetmiş|setenta|yet-mish|yedi (7) + -miş.","*seksen|ochenta|sek-sen|sekiz (8) + -en.","*doksan|noventa|dok-san|dokuz (9) + -an.",
   "*yüz|cien|yüz|También significa 'cara'.","*bin|mil|bin|","milyon|millón|mil-yon|",
   "on bir|once|on bir|","yirmi beş|veinticinco|yir-mi besh|","iki yüz elli|doscientos cincuenta|i-ki yüz el-li|"]},
 { t:"Precios y pagos", intro:"Lo justo para preguntar cuánto cuesta algo, entender la respuesta y pagar.",
  items:["*Ne kadar?|¿Cuánto (cuesta)?|ne ka-dar|",
   "*Bu ne kadar?|¿Cuánto cuesta esto?|bu ne ka-dar|",
   "Kaç lira?|¿Cuántas liras?|kach li-ra|",
   "lira|lira (moneda)|li-ra|",
   "kuruş|centavo (1/100 de lira)|ku-rush|",
   "*pahalı|caro|pa-ha-lɨ|",
   "*ucuz|barato|u-dyuz|",
   "*çok|mucho, muy|chok|Çok güzel = muy lindo.",
   "para|dinero, plata|pa-ra|",
   "*nakit|efectivo|na-kit|",
   "kredi kartı|tarjeta de crédito|kre-di kar-tɨ|",
   "*Kartla ödeyebilir miyim?|¿Puedo pagar con tarjeta?|kart-la ö-de-ye-bi-lir mi-yim|",
   "para üstü|el vuelto|pa-ra üs-tü|",
   "fiş|ticket, comprobante|fish|"]},
 { t:"Regatear en el bazar", intro:"En el Gran Bazar y en los mercados el primer precio es solo el comienzo. Con estas frases regateás con estilo y siempre con una sonrisa.",
  items:["*Sadece bakıyorum|Solo estoy mirando|sa-de-dye ba-kɨ-yo-rum|Tu escudo contra vendedores insistentes.",
   "*İndirim var mı?|¿Hay descuento?|in-di-rim var mɨ|",
   "Biraz indirim yapar mısınız?|¿Me hace un poco de descuento?|bi-raz in-di-rim ya-par mɨ-sɨ-nɨz|",
   "*Son fiyat ne?|¿Cuál es el precio final?|son fi-yat ne|",
   "*Çok pahalı!|¡Muy caro!|chok pa-ha-lɨ|",
   "daha ucuz|más barato|da-ha u-dyuz|",
   "*Bunu istiyorum|Quiero esto|bu-nu is-ti-yo-rum|",
   "Bunu alıyorum|Me llevo esto|bu-nu a-lɨ-yo-rum|",
   "Hayır, teşekkürler|No, gracias|ha-yɨr, te-shek-kür-ler|",
   "Başka renk var mı?|¿Hay otro color?|bash-ka renk var mɨ|",
   "pazar|mercado; también 'domingo'|pa-zar|",
   "çarşı|bazar, zona de compras|char-shɨ|Kapalıçarşı = el Gran Bazar ('mercado cubierto')."]},
 { t:"Cantidades", intro:"Para pedir en panaderías, mercados y kioscos: cuántos, cuánto y si querés algo más.",
  items:["*bir tane|uno (una unidad)|bir ta-ne|'tane' = unidad. İki tane simit = dos simits.",
   "Kaç tane?|¿Cuántos?|kach ta-ne|",
   "*biraz|un poco|bi-raz|",
   "az|poco|az|",
   "yarım|medio|ya-rɨm|Yarım kilo = medio kilo.",
   "*daha|más|da-ha|Bir çay daha = un té más.",
   "bir kilo|un kilo|bir ki-lo|",
   "hepsi|todo, todos|hep-si|",
   "Başka bir şey?|¿Algo más?|bash-ka bir shey|Te lo pregunta el vendedor.",
   "*Bu kadar|Eso es todo|bu ka-dar|",
   "bir şişe su|una botella de agua|bir shi-she su|"]}
 ],
 scene:{ t:"Regateando en el Gran Bazar", who:"Mehmet, vendedor de cuero", steps:[
  ["Buyurun, hoş geldiniz! Ne arıyorsunuz?","Adelante, ¡bienvenido! ¿Qué busca?",[["Sadece bakıyorum.",1,"Buen comienzo: mostrar poco interés ayuda a regatear."],["Saat kaç?",0,"Eso es '¿qué hora es?'."],["Hastayım.",0,"'Estoy enfermo'. Esperemos que no."]]],
  ["Tabii, tabii. Bu çanta çok güzel, deri!","Claro, claro. Este bolso es muy lindo, ¡de cuero!",[["Bu ne kadar?",1,"Ahora sí: '¿cuánto cuesta?'."],["Memnun oldum.",0,"'Encantado' no viene al caso."],["Tuvalet nerede?",0,"Mejor después."]]],
  ["Sizin için… beş bin lira.","Para usted… cinco mil liras.",[["Çok pahalı! İndirim var mı?",1,"Clásico. El primer precio siempre está inflado."],["Çok ucuz!",0,"Nunca digas '¡muy barato!' en un bazar."],["Hoş bulduk.",0,"Eso responde a 'Hoş geldiniz'."]]],
  ["Tamam, sizin için dört bin olsun.","Bueno, para usted que sean cuatro mil.",[["Üç bin lira?",1,"Contraoferta. Así se juega."],["On bin lira!",0,"¡Estás ofreciendo más del doble!"],["Kar yağıyor.",0,"'Está nevando'. Linda distracción, pero no."]]],
  ["Üç bin beş yüz. Son fiyat!","Tres mil quinientas. ¡Precio final!",[["Tamam, alıyorum!",1,"¡Trato hecho!"],["Ne zaman?",0,"'¿Cuándo?' no responde."],["Ateşim var.",0,"'Tengo fiebre'. Fiebre de compras, quizás."]]],
  ["Nakit mi, kartla mı?","¿Efectivo o tarjeta?",[["Nakit.",1,"Muchas veces pagar en efectivo consigue un último descuento."],["Kartla, lütfen.",1,"También vale."],["Sağa dönün.",0,"'Doble a la derecha'."]]]
 ]}
},
/* ===================== SEMANA 3 ===================== */
{ n:3, t:"Comida y restaurante", goal:"Pedir, entender el menú, avisar qué no comés y pagar.",
 gram:`<h3>Var / yok: 'hay' y 'no hay'</h3>
<p><b>Su var mı?</b> (¿hay agua?) → <b>Var.</b> (hay) / <b>Yok.</b> (no hay)<br>
También sirven para 'tener': <b>Alerjim var</b> (tengo alergia), <b>Param yok</b> (no tengo plata).</p>
<h3>Pedir cosas</h3>
<p>[cosa] + <b>istiyorum</b> = quiero: <i>Bir çay istiyorum.</i><br>
[cosa] + <b>alabilir miyim?</b> = ¿puedo pedir…? (más amable): <i>Menü alabilir miyim?</i><br>
[cosa] + <b>lütfen</b> = lo más simple de todo: <i>Hesap, lütfen.</i></p>
<h3>El verbo va al final</h3>
<p>El turco ordena así: sujeto – objeto – <b>verbo</b>. <i>Ben çay istiyorum</i> = 'yo té quiero'.</p>
<h3>Con y sin</h3>
<p><b>-lı / -li / -lu / -lü</b> = con: şeker<b>li</b> (con azúcar), süt<b>lü</b> (con leche), acı<b>lı</b> (picante).<br>
<b>-sız / -siz / -suz / -süz</b> = sin: şeker<b>siz</b> (sin azúcar), süt<b>süz</b> (sin leche), acı<b>sız</b> (sin picante), tuz<b>suz</b> (sin sal).<br>
¿Ves la armonía vocálica en acción? La vocal del sufijo copia a la de la palabra.</p>`,
 lessons:[
 { t:"Bebidas", intro:"El té es casi religión y el ayran (yogur salado con agua) es la bebida perfecta para acompañar un kebap.",
  items:["*su|agua|su|","*çay|té|chai|","Türk kahvesi|café turco|türk kah-ve-si|Pedilo sade, az şekerli, orta o şekerli.",
   "sade|solo, sin azúcar|sa-de|","ayran|ayran (yogur salado bebible)|ai-ran|","süt|leche|süt|",
   "meyve suyu|jugo de fruta|mey-ve su-yu|","bira|cerveza|bi-ra|","şarap|vino|sha-rap|",
   "rakı|rakı (licor anisado)|ra-kɨ|Se toma con agua y se pone blanco: le dicen 'leche de león'.",
   "maden suyu|agua mineral con gas|ma-den su-yu|","buz|hielo|buz|",
   "sıcak|caliente|sɨ-dyak|","soğuk|frío|so-uk|","*Bir çay, lütfen|Un té, por favor|bir chai, lüt-fen|"]},
 { t:"Comida básica", intro:"Los ingredientes del día a día. Con estas palabras entendés la mitad de cualquier menú.",
  items:["*ekmek|pan|ek-mek|","peynir|queso|pey-nir|","zeytin|aceituna|zey-tin|","yumurta|huevo|yu-mur-ta|",
   "*et|carne|et|","*tavuk|pollo|ta-vuk|","*balık|pescado|ba-lɨk|","pilav|arroz (cocido)|pi-lav|",
   "çorba|sopa|chor-ba|","salata|ensalada|sa-la-ta|","sebze|verdura|seb-ze|","meyve|fruta|mey-ve|",
   "tuz|sal|tuz|","*kahvaltı|desayuno|kah-val-tɨ|De 'kahve altı': 'antes del café'.","yemek|comida; también 'comer'|ye-mek|"]},
 { t:"Platos típicos", intro:"Lo que tenés que probar sí o sí. Cada tarjeta trae una descripción para que sepas qué estás pidiendo.",
  items:["döner|döner (carne asada en asador vertical)|dö-ner|","kebap|kebab (carne a la parrilla)|ke-bap|Adana kebap es picante; Urfa kebap, no.",
   "köfte|albóndigas a la parrilla|köf-te|","lahmacun|lahmacun (masa finita con carne picada)|lah-ma-dyun|Se come con perejil y limón, enrollado.",
   "pide|pide (pan plano relleno, tipo pizza en forma de bote)|pi-de|","börek|börek (masa filo rellena de queso, carne o espinaca)|bö-rek|",
   "mantı|mantı (raviolitos con yogur y salsa de manteca picante)|man-tɨ|","mercimek çorbası|sopa de lentejas|mer-dyi-mek chor-ba-sɨ|La sopa más popular: barata y riquísima.",
   "menemen|menemen (huevos revueltos con tomate y ají)|me-ne-men|","simit|simit (rosca con sésamo)|si-mit|",
   "baklava|baklava (masa filo con pistacho y almíbar)|bak-la-va|","lokum|delicias turcas (dulces de gelatina)|lo-kum|",
   "künefe|künefe (postre caliente de queso y masa en almíbar)|kü-ne-fe|","dondurma|helado|don-dur-ma|El turco es elástico y los vendedores hacen trucos.",
   "meze|meze (platitos fríos de entrada)|me-ze|","gözleme|gözleme (crepe rellena hecha a mano)|göz-le-me|"]},
 { t:"En el restaurante", intro:"Todo el ciclo: llegar, pedir mesa, pedir, elogiar la comida y pagar. Para llamar al mozo no se grita 'garson': se dice 'Bakar mısınız?'.",
  items:["*İki kişilik bir masa, lütfen|Una mesa para dos, por favor|i-ki ki-shi-lik bir ma-sa, lüt-fen|",
   "*Bakar mısınız?|¿Me atiende? (para llamar al mozo)|ba-kar mɨ-sɨ-nɨz|Literalmente '¿puede mirar?'.",
   "*Menü alabilir miyim?|¿Me trae la carta?|me-nü a-la-bi-lir mi-yim|",
   "*Ne tavsiye edersiniz?|¿Qué me recomienda?|ne tav-si-ye e-der-si-niz|",
   "*… istiyorum|Quiero …|is-ti-yo-rum|",
   "*Hesap, lütfen|La cuenta, por favor|he-sap, lüt-fen|",
   "garson|mozo|gar-son|",
   "*Çok lezzetli|Muy rico|chok lez-zet-li|",
   "Elinize sağlık|¡Felicitaciones al cocinero! (lit. 'salud a sus manos')|e-li-ni-ze saa-lɨk|",
   "Servis dahil mi?|¿Está incluido el servicio?|ser-vis da-hil mi|",
   "Paket yapar mısınız?|¿Me lo prepara para llevar?|pa-ket ya-par mɨ-sɨ-nɨz|",
   "Bir … daha, lütfen|Otro/a … más, por favor|bir … da-ha, lüt-fen|",
   "bahşiş|propina|bah-shish|Lo habitual es dejar alrededor de un 5–10 %."]},
 { t:"Gustos y dietas", intro:"Para avisar alergias y preferencias. Ojo: 'acı' significa picante, y en el sudeste del país, picante en serio.",
  items:["*acı|picante; también 'amargo'|a-dyɨ|","*Acısız olsun, lütfen|Sin picante, por favor|a-dyɨ-sɨz ol-sun, lüt-fen|",
   "*Vejetaryenim|Soy vegetariano/a|ve-zhe-tar-ye-nim|","*Et yemiyorum|No como carne|et ye-mi-yo-rum|",
   "*Alerjim var|Tengo alergia|a-ler-zhim var|","fıstık|maní / pistacho|fɨs-tɨk|Yer fıstığı = maní; Antep fıstığı = pistacho.",
   "domuz eti|carne de cerdo|do-muz e-ti|Casi no se sirve en Turquía.","glutensiz|sin gluten|glu-ten-siz|",
   "tatlı|dulce; postre|tat-lɨ|","tuzlu|salado|tuz-lu|","şekersiz|sin azúcar|she-ker-siz|",
   "lezzetli|rico, sabroso|lez-zet-li|","*… var mı?|¿Hay …?|var mɨ|","*yok|no hay|yok|"]}
 ],
 scene:{ t:"Cena en una lokanta", who:"Ali, el mozo", steps:[
  ["Hoş geldiniz! Kaç kişisiniz?","¡Bienvenidos! ¿Cuántos son?",[["İki kişilik bir masa, lütfen.",1,"Perfecto."],["İki lira.",0,"Te preguntó cuántas personas, no un precio."],["Güle güle.",0,"¡Recién llegás!"]]],
  ["Buyurun, menü. Ne içersiniz?","Aquí tiene la carta. ¿Qué van a tomar?",[["Bir ayran ve bir su, lütfen.",1,"Clásico con kebap."],["Pasaportumu kaybettim.",0,"'Perdí mi pasaporte'. Esperemos que no."],["Hoşça kalın.",0,"Eso es despedirte."]]],
  ["Yemek olarak ne alırsınız?","¿Y de comer qué van a pedir?",[["Ne tavsiye edersiniz?",1,"Preguntar qué recomienda es una gran idea."],["Mercimek çorbası ve bir Adana kebap, lütfen.",1,"Excelente elección."],["Yağmur yağıyor.",0,"'Está lloviendo'."]]],
  ["Adana kebap biraz acı. Sorun olur mu?","El Adana kebap es un poco picante. ¿Hay problema?",[["Acısız olsun, lütfen.",1,"Así lo pedís sin picante."],["Evet, çok soğuk.",0,"'Sí, muy frío' no responde."],["Kayboldum.",0,"'Me perdí'."]]],
  ["Afiyet olsun! Her şey yolunda mı?","¡Buen provecho! ¿Todo bien?",[["Evet, çok lezzetli! Elinize sağlık.",1,"Elogio perfecto: le va a encantar."],["Güle güle.",0,"Despedida."],["Bunu deneyebilir miyim?",0,"'¿Me lo puedo probar?' es para ropa."]]],
  ["Başka bir şey ister misiniz? Tatlı, çay?","¿Quieren algo más? ¿Postre, té?",[["Hayır, teşekkürler. Hesap, lütfen.",1,"Bien. Y no te olvides del bahşiş."],["Bir çay, lütfen.",1,"Un té de sobremesa: muy turco."],["İmdat!",0,"'¡Socorro!'"]]]
 ]}
},
/* ===================== SEMANA 4 ===================== */
{ n:4, t:"Moverse por la ciudad", goal:"Preguntar direcciones, usar transporte público y tomar taxis.",
 gram:`<h3>Tres sufijos para moverte: en, a, desde</h3>
<p><b>-de / -da</b> = en: otel<b>de</b> (en el hotel), Ankara'<b>da</b><br>
<b>-e / -a</b> = a, hacia: otel<b>e</b> (al hotel), Taksim'<b>e</b><br>
<b>-den / -dan</b> = de, desde: otel<b>den</b> (desde el hotel), İzmir'<b>den</b></p>
<p>Siguen la armonía de 2 (e/a). Tres detalles:</p>
<p>1. Después de <b>f, s, t, k, ç, ş, h, p</b> la d se vuelve t: otobüs<b>te</b>, uçak<b>ta</b>, Paris'<b>ten</b>.<br>
2. Si la palabra termina en vocal, '-e/-a' toma una y: Ankara'<b>ya</b>, Antalya'<b>ya</b>.<br>
3. Los nombres propios llevan apóstrofo: İstanbul'da, Taksim'e.</p>
<p>Las preguntas copian el mismo esquema: <b>Nerede?</b> (¿dónde?), <b>Nereye?</b> (¿adónde?), <b>Nereden?</b> (¿de dónde?).</p>
<p>Detalle extra: una k final se ablanda en ğ antes de vocal: sokak → soka<b>ğa</b> (a la calle), uçak → uça<b>ğa</b> (al avión).</p>`,
 lessons:[
 { t:"¿Dónde está…?", intro:"La pregunta más útil del viaje: [lugar] + nerede? Funciona con cualquier lugar.",
  items:["*… nerede?|¿Dónde está …?|ne-re-de|","*Tuvalet nerede?|¿Dónde está el baño?|tu-va-let ne-re-de|",
   "*burada|aquí|bu-ra-da|","*orada|allá|o-ra-da|","şurada|ahí (señalando)|shu-ra-da|",
   "*yakın|cerca|ya-kɨn|","*uzak|lejos|u-zak|","Yakında bir bankamatik var mı?|¿Hay un cajero cerca?|ya-kɨn-da bir ban-ka-ma-tik var mɨ|bankamatik = cajero automático (coloquial).",
   "harita|mapa|ha-ri-ta|","adres|dirección (domicilio)|ad-res|","sokak|calle|so-kak|",
   "cadde|avenida|dyad-de|","meydan|plaza|mey-dan|"]},
 { t:"Direcciones", intro:"Para entender la respuesta cuando preguntás por un lugar. Los gestos ayudan, pero estas palabras te salvan.",
  items:["*sağ|derecha|saa|","*sol|izquierda|sol|","*Sağa dönün|Doble a la derecha|sa-a dö-nün|","*Sola dönün|Doble a la izquierda|so-la dö-nün|",
   "*Düz gidin|Siga derecho|düz gui-din|","dümdüz|todo derecho|düm-düz|","karşıda|enfrente|kar-shɨ-da|",
   "köşede|en la esquina|kö-she-de|","yanında|al lado (de)|ya-nɨn-da|","arkasında|detrás (de)|ar-ka-sɨn-da|",
   "önünde|delante (de)|ö-nün-de|","ileride|más adelante|i-le-ri-de|","Kaç dakika?|¿Cuántos minutos?|kach da-ki-ka|",
   "yürüyerek|a pie, caminando|yü-rü-ye-rek|"]},
 { t:"Transporte", intro:"En Estambul vas a combinar metro, tranvía y ferry. Cruzar el Bósforo en vapur es baratísimo y una de las mejores vistas de la ciudad.",
  items:["otobüs|colectivo|o-to-büs|","metro|metro, subte|met-ro|","tramvay|tranvía|tram-vai|",
   "vapur|ferry|va-pur|","dolmuş|minibús compartido|dol-mush|Sale cuando se llena.","*taksi|taxi|tak-si|",
   "uçak|avión|u-chak|","tren|tren|tren|","*havalimanı|aeropuerto|ha-va-li-ma-nɨ|",
   "otogar|terminal de ómnibus|o-to-gar|","istasyon|estación|is-tas-yon|","*durak|parada|du-rak|",
   "*bilet|boleto|bi-let|","İstanbulkart|tarjeta de transporte de Estambul|is-tan-bul-kart|","gidiş-dönüş|ida y vuelta|gui-dish dö-nüsh|"]},
 { t:"En taxi y en colectivo", intro:"Frases para no perderte ni pagar de más. En taxis pedí siempre que pongan el taxímetro.",
  items:["*… gitmek istiyorum|Quiero ir a …|guit-mek is-ti-yo-rum|Con el sufijo 'a': Taksim'e gitmek istiyorum.",
   "*Bu otobüs Taksim'e gidiyor mu?|¿Este colectivo va a Taksim?|bu o-to-büs tak-si-me gui-di-yor mu|",
   "*Taksimetreyi açar mısınız?|¿Puede poner el taxímetro?|tak-si-met-re-yi a-char mɨ-sɨ-nɨz|",
   "*Burada durun, lütfen|Pare aquí, por favor|bu-ra-da du-run, lüt-fen|",
   "*Ne kadar sürer?|¿Cuánto tarda?|ne ka-dar sü-rer|",
   "Bir bilet, lütfen|Un boleto, por favor|bir bi-let, lüt-fen|",
   "sonraki durak|la próxima parada|son-ra-ki du-rak|",
   "İnecek var!|¡Bajo! (en dolmuş o colectivo)|i-ne-dyek var|Literalmente 'hay quien baja'.",
   "Hangi otobüs?|¿Qué colectivo?|han-gui o-to-büs|",
   "Ne zaman kalkıyor?|¿Cuándo sale?|ne za-man kal-kɨ-yor|",
   "Bekleyin, lütfen|Espere, por favor|bek-le-yin, lüt-fen|"]},
 { t:"Lugares de la ciudad", intro:"Los lugares que vas a buscar en cualquier ciudad turca.",
  items:["saray|palacio|sa-rai|","kale|castillo, fortaleza|ka-le|","köprü|puente|köp-rü|","kilise|iglesia|ki-li-se|",
   "*eczane|farmacia|edy-za-ne|Buscá el cartel rojo con una E.","*hastane|hospital|has-ta-ne|","lokanta|restaurante de comida casera|lo-kan-ta|",
   "bakkal|almacén, kiosco|bak-kal|","market|supermercado chico|mar-ket|","fırın|panadería|fɨ-rɨn|",
   "plaj|playa|plazh|","şehir merkezi|centro de la ciudad|she-hir mer-ke-zi|","çarşı|bazar, zona comercial|char-shɨ|"]}
 ],
 scene:{ t:"Taxi al hotel", who:"Hasan, el taxista", steps:[
  ["Merhaba, nereye?","Hola, ¿adónde?",[["Sultanahmet'e gitmek istiyorum.",1,"Correcto: 'a Sultanahmet' lleva -e."],["Sultanahmet'te gitmek istiyorum.",0,"-te significa 'en', no 'a'."],["Nerelisiniz?",0,"Le estarías preguntando de dónde es."]]],
  ["Tamam, buyurun, binin.","Bueno, adelante, suba.",[["Taksimetreyi açar mısınız?",1,"Siempre pedí el taxímetro."],["Hoş geldiniz.",0,"Eso lo dice el anfitrión, no vos."],["Çok tatlı.",0,"'Muy dulce'."]]],
  ["Tabii, açıyorum.","Claro, lo pongo.",[["Ne kadar sürer?",1,"'¿Cuánto tarda?'."],["Saat kaç?",0,"'¿Qué hora es?' no es lo que querés saber."],["Alerjim var.",0,"'Tengo alergia'."]]],
  ["Trafik var… yirmi dakika.","Hay tráfico… veinte minutos.",[["Tamam, sorun değil.",1,"'Está bien, no hay problema'."],["Yirmi lira.",0,"Dijo minutos, no liras."],["İyi geceler.",0,"Despedida nocturna."]]],
  ["Geldik. Otel şurada, solda.","Llegamos. El hotel está ahí, a la izquierda.",[["Burada durun, lütfen. Ne kadar?",1,"Perfecto."],["Sağa dönün.",0,"Te dijo que está a la izquierda."],["Dümdüz gidin.",0,"Ya llegaste."]]],
  ["Üç yüz elli lira.","Trescientas cincuenta liras.",[["Buyurun. Para üstü kalsın.",1,"'Tome. Quédese con el vuelto'. Redondear es lo habitual."],["Kartla ödeyebilir miyim?",1,"También vale."],["Nerede?",0,"'¿Dónde?'"]]]
 ]}
},
/* ===================== SEMANA 5 ===================== */
{ n:5, t:"Hotel y compras", goal:"Hacer el check-in, resolver problemas y comprar ropa y regalos.",
 gram:`<h3>Esto, eso, aquello</h3>
<p><b>bu</b> = esto (cerca) · <b>şu</b> = eso (lo que señalás) · <b>o</b> = aquello; también él/ella.<br>
Plural: <b>bunlar, şunlar, onlar</b>. Con sufijo 'a': <b>bunu</b> istiyorum (quiero esto).</p>
<h3>La pregunta sí/no: mi / mı / mu / mü</h3>
<p>Se escribe separada, va después de la palabra que preguntás y sigue la armonía de 4:<br>
Kahvaltı dahil <b>mi</b>? · Bu pahalı <b>mı</b>? · Wi-Fi var <b>mı</b>? · Doğru <b>mu</b>? · Büyük <b>mü</b>?</p>
<p>Puede llevar persona: Deneyebilir <b>miyim</b>? (¿puedo probarme?), Biliyor <b>musunuz</b>? (¿sabe usted?)</p>
<h3>Adjetivos y comparaciones</h3>
<p>El adjetivo va antes: <b>büyük oda</b> (habitación grande), <b>kırmızı çanta</b> (bolso rojo).<br>
<b>daha</b> = más: daha büyük, daha ucuz. <b>en</b> = el más: en güzel (el más lindo).</p>`,
 lessons:[
 { t:"Check-in", intro:"Todo lo que se dice en la recepción. Si preguntás por el desayuno y el Wi-Fi, ya resolviste lo importante.",
  items:["*Rezervasyonum var|Tengo una reserva|re-zer-vas-yo-num var|","*Boş oda var mı?|¿Hay habitación libre?|bosh o-da var mɨ|",
   "tek kişilik oda|habitación simple|tek ki-shi-lik o-da|","çift kişilik oda|habitación doble|chift ki-shi-lik o-da|",
   "iki gece|dos noches|i-ki gue-dye|","Bir gecelik ne kadar?|¿Cuánto cuesta la noche?|bir gue-dye-lik ne ka-dar|",
   "*Kahvaltı dahil mi?|¿El desayuno está incluido?|kah-val-tɨ da-hil mi|","Pasaportunuz, lütfen|Su pasaporte, por favor|pa-sa-por-tu-nuz, lüt-fen|",
   "*anahtar|llave|a-nah-tar|","oda numarası|número de habitación|o-da nu-ma-ra-sɨ|","Kaçıncı kat?|¿Qué piso?|ka-chɨn-dyɨ kat|",
   "*Wi-Fi şifresi ne?|¿Cuál es la clave del Wi-Fi?|vai-fai shif-re-si ne|şifre = contraseña.","*Çıkış saat kaçta?|¿A qué hora es el check-out?|chɨ-kɨsh sa-at kach-ta|"]},
 { t:"Problemas en la habitación", intro:"Para cuando algo no anda. La fórmula mágica: [cosa] + çalışmıyor = no funciona.",
  items:["*… çalışmıyor|… no funciona|cha-lɨsh-mɨ-yor|","klima|aire acondicionado|kli-ma|",
   "*Sıcak su yok|No hay agua caliente|sɨ-dyak su yok|","havlu|toalla|hav-lu|","yastık|almohada|yas-tɨk|",
   "battaniye|manta, frazada|bat-ta-ni-ye|","temizlik|limpieza|te-miz-lik|","Oda çok gürültülü|La habitación es muy ruidosa|o-da chok gü-rül-tü-lü|",
   "ışık|luz|ɨ-shɨk|","duş|ducha|dush|","tuvalet kâğıdı|papel higiénico|tu-va-let kya-ɨ-dɨ|",
   "Değiştirebilir misiniz?|¿Lo puede cambiar?|de-ish-ti-re-bi-lir mi-si-niz|","*Bavulumu bırakabilir miyim?|¿Puedo dejar mi valija?|ba-vu-lu-mu bɨ-ra-ka-bi-lir mi-yim|Ideal si tu vuelo sale tarde."]},
 { t:"Colores", intro:"Para comprar ropa, alfombras y regalos. Fijate: 'kahverengi' significa literalmente 'color café'.",
  items:["kırmızı|rojo|kɨr-mɨ-zɨ|El color de la bandera turca.","mavi|azul|ma-vi|","yeşil|verde|ye-shil|","sarı|amarillo|sa-rɨ|",
   "siyah|negro|si-yah|También 'kara'.","beyaz|blanco|be-yaz|","turuncu|naranja (color)|tu-run-dyu|","mor|violeta|mor|",
   "pembe|rosa|pem-be|","kahverengi|marrón|kah-ve-ren-gui|'Color café'.","gri|gris|gri|","lacivert|azul marino|la-dyi-vert|",
   "turkuaz|turquesa|tur-ku-az|","renk|color|renk|"]},
 { t:"Ropa y regalos", intro:"Para probarte cosas y comprar recuerdos. Los talles se dicen 'beden'.",
  items:["*Bunu deneyebilir miyim?|¿Me lo puedo probar?|bu-nu de-ne-ye-bi-lir mi-yim|","*daha büyük|más grande|da-ha bü-yük|",
   "*daha küçük|más chico|da-ha kü-chük|","beden|talle|be-den|","gömlek|camisa|göm-lek|","tişört|remera|ti-shört|",
   "pantolon|pantalón|pan-to-lon|","ayakkabı|zapato(s)|a-yak-ka-bɨ|","şapka|gorro, sombrero|shap-ka|","elbise|vestido|el-bi-se|",
   "ceket|saco, campera|dye-ket|","çanta|bolso, cartera|chan-ta|","hediye|regalo|he-di-ye|","hediyelik eşya|souvenirs|he-di-ye-lik esh-ya|",
   "halı|alfombra|ha-lɨ|"]},
 { t:"Esto, eso y '¿hay?'", intro:"Palabras chiquitas que usás todo el tiempo para señalar y preguntar.",
  items:["*bu|esto, este|bu|","*şu|eso, ese (señalando)|shu|","o|aquello; él, ella|o|",
   "*Bu ne?|¿Qué es esto?|bu ne|","Bu mu?|¿Este?|bu mu|","*Hangisi?|¿Cuál?|han-gui-si|",
   "*Var mı?|¿Hay? / ¿Tiene?|var mɨ|","var|hay|var|","güzel|lindo, bueno|gü-zel|",
   "büyük|grande|bü-yük|","küçük|chico, pequeño|kü-chük|","yeni|nuevo|ye-ni|","eski|viejo, antiguo|es-ki|"]}
 ],
 scene:{ t:"Check-in en el hotel", who:"Zeynep, recepcionista", steps:[
  ["İyi akşamlar, hoş geldiniz!","Buenas noches, ¡bienvenido!",[["İyi akşamlar! Rezervasyonum var.",1,"Saludo y reserva: perfecto."],["Günaydın, hoşça kalın.",0,"'Buenos días, adiós': todo mal."],["Bunu deneyebilir miyim?",0,"Eso es para probarte ropa."]]],
  ["Adınız, lütfen?","¿Su nombre, por favor?",[["{N}.",1,"Bien."],["Yok.",0,"'No hay'."],["Ne kadar sürer?",0,"'¿Cuánto tarda?'"]]],
  ["Tamam, buldum. Çift kişilik oda, üç gece. Pasaportunuz, lütfen.","Listo, lo encontré. Habitación doble, tres noches. Su pasaporte, por favor.",[["Buyurun.",1,"'Aquí tiene'."],["Hayır, olmaz.",0,"'No, no se puede'. Lo necesitan para registrarte."],["Afiyet olsun.",0,"'Buen provecho'."]]],
  ["Teşekkürler. Odanız üçüncü katta, numara üç yüz dört.","Gracias. Su habitación está en el tercer piso, número 304.",[["Kahvaltı dahil mi?",1,"Pregunta clave."],["Wi-Fi şifresi ne?",1,"Pregunta clave también."],["Üç bin beş yüz, son fiyat!",0,"No estás en el bazar."]]],
  ["Evet, kahvaltı saat yedi ile on arası.","Sí, el desayuno es entre las 7 y las 10.",[["Harika! Çıkış saat kaçta?",1,"'¡Genial! ¿A qué hora es el check-out?'"],["Midem bulanıyor.",0,"'Tengo náuseas'."],["Bu otobüs Taksim'e gidiyor mu?",0,"No es la pregunta."]]],
  ["Saat on ikide. İyi tatiller!","A las doce. ¡Buenas vacaciones!",[["Çok teşekkürler, iyi akşamlar!",1,"Excelente."],["Afiyet olsun!",0,"Eso es para quien come."],["İmdat!",0,"'¡Socorro!'"]]]
 ]}
},
/* ===================== SEMANA 6 ===================== */
{ n:6, t:"Días, horas y clima", goal:"Decir y entender la hora, combinar horarios y hablar del tiempo.",
 gram:`<h3>Decir la hora</h3>
<p><b>Saat kaç?</b> = ¿qué hora es? → <b>Saat</b> + número: <i>Saat beş</i> (son las cinco).<br>
Y media: <b>buçuk</b> → <i>Saat beş buçuk</i> (5:30). Las 12:30 se dicen <b>yarım</b>.</p>
<h3>'A las…': -de / -da / -te / -ta</h3>
<p><b>Saat kaçta?</b> = ¿a qué hora? → saat bir<b>de</b>, iki<b>de</b>, üç<b>te</b>, dört<b>te</b>, beş<b>te</b>, altı<b>da</b>, yedi<b>de</b>, sekiz<b>de</b>, dokuz<b>da</b>, on<b>da</b>.<br>
Es el mismo sufijo 'en' de la semana 4.</p>
<h3>Cuartos (nivel extra)</h3>
<p>5:15 = <i>beşi çeyrek geçiyor</i> ('pasa un cuarto de las cinco')<br>
4:45 = <i>beşe çeyrek var</i> ('falta un cuarto para las cinco')</p>
<h3>En la práctica</h3>
<p>En la conversación se usa el reloj de 12 horas con <i>sabah</i> (mañana) o <i>akşam</i> (noche): <i>akşam yedide</i> = a las 7 de la tarde. En pasajes y horarios vas a ver 24 horas: 23:00 = <i>yirmi üç</i>.</p>`,
 lessons:[
 { t:"Días de la semana", intro:"Truco: Cumartesi (sábado) es 'Cuma ertesi', el día después del viernes, y Pazartesi (lunes) es 'Pazar ertesi', el día después del domingo.",
  items:["Pazartesi|lunes|pa-zar-te-si|","Salı|martes|sa-lɨ|","Çarşamba|miércoles|char-sham-ba|","Perşembe|jueves|per-shem-be|",
   "Cuma|viernes|dyu-ma|El día de la oración comunitaria.","Cumartesi|sábado|dyu-mar-te-si|","Pazar|domingo|pa-zar|",
   "*bugün|hoy|bu-gün|","*yarın|mañana (día)|ya-rɨn|","*dün|ayer|dün|","hafta|semana|haf-ta|","hafta sonu|fin de semana|haf-ta so-nu|"]},
 { t:"Momentos del día", intro:"Palabras de tiempo para combinar planes.",
  items:["sabah|mañana (parte del día)|sa-bah|","öğle|mediodía|öö-le|","öğleden sonra|tarde (después del mediodía)|öö-le-den son-ra|",
   "akşam|tarde-noche|ak-sham|","gece|noche|gue-dye|","*şimdi|ahora|shim-di|","*sonra|después|son-ra|","önce|antes|ön-dye|",
   "erken|temprano|er-ken|","geç|tarde (con retraso)|guech|","*hemen|enseguida, ya|he-men|","*Ne zaman?|¿Cuándo?|ne za-man|","her gün|todos los días|her gün|"]},
 { t:"La hora", intro:"Practicá con el juego de Números para que la hora salga sola.",
  items:["*Saat kaç?|¿Qué hora es?|sa-at kach|","Saat üç|Son las tres|sa-at üch|","Saat üç buçuk|Son las tres y media|sa-at üch bu-chuk|",
   "yarım|las doce y media / media hora|ya-rɨm|","*Saat kaçta?|¿A qué hora?|sa-at kach-ta|","Saat beşte|A las cinco|sa-at besh-te|",
   "saat|hora; reloj|sa-at|","dakika|minuto|da-ki-ka|","çeyrek|cuarto (de hora)|chey-rek|",
   "Beşi çeyrek geçiyor|Son las cinco y cuarto|be-shi chey-rek gue-chi-yor|","Beşe çeyrek var|Son las cinco menos cuarto|be-she chey-rek var|",
   "on dakika sonra|en diez minutos|on da-ki-ka son-ra|","bir saat|una hora|bir sa-at|"]},
 { t:"Meses", intro:"Para fechas de pasajes y reservas. Varios se parecen al español.",
  items:["Ocak|enero|o-dyak|","Şubat|febrero|shu-bat|","Mart|marzo|mart|","Nisan|abril|ni-san|","Mayıs|mayo|ma-yɨs|",
   "Haziran|junio|ha-zi-ran|","Temmuz|julio|tem-muz|","Ağustos|agosto|aa-us-tos|","Eylül|septiembre|ey-lül|","Ekim|octubre|e-kim|",
   "Kasım|noviembre|ka-sɨm|","Aralık|diciembre|a-ra-lɨk|","ay|mes; luna|ai|","yıl|año|yɨl|"]},
 { t:"El clima", intro:"Hablar del tiempo es la charla universal. Y te sirve para saber si llevar paraguas.",
  items:["*Hava nasıl?|¿Cómo está el tiempo?|ha-va na-sɨl|'hava' = aire, clima.","*Hava sıcak|Hace calor|ha-va sɨ-dyak|",
   "*Hava soğuk|Hace frío|ha-va so-uk|","güneşli|soleado|gü-nesh-li|","Yağmur yağıyor|Está lloviendo|yaa-mur yaa-ɨ-yor|",
   "kar|nieve|kar|","rüzgâr|viento|rüz-gyar|","bulutlu|nublado|bu-lut-lu|","şemsiye|paraguas|shem-si-ye|",
   "yaz|verano|yaz|","kış|invierno|kɨsh|","ilkbahar|primavera|ilk-ba-har|","sonbahar|otoño|son-ba-har|"]}
 ],
 scene:{ t:"Pasaje en la terminal", who:"Burak, en la boletería", steps:[
  ["Buyurun?","¿Sí? ¿Qué desea?",[["Göreme'ye bir bilet istiyorum.",1,"Correcto: 'a Göreme' = Göreme'ye."],["Göreme'de bir bilet istiyorum.",0,"-de es 'en'. Necesitás 'a': Göreme'ye."],["Hoş bulduk.",0,"Eso responde a 'Hoş geldiniz'."]]],
  ["Ne zaman? Bugün mü, yarın mı?","¿Cuándo? ¿Hoy o mañana?",[["Yarın, lütfen.",1,"Bien."],["Dün.",0,"'Ayer'. Ya pasó."],["Yaz.",0,"'Verano'."]]],
  ["Yarın sabah dokuzda ve akşam on birde otobüs var.","Mañana hay ómnibus a las 9 de la mañana y a las 11 de la noche.",[["Akşam on birde, lütfen.",1,"El nocturno: ahorrás una noche de hotel."],["Sabah dokuzda, lütfen.",1,"El de la mañana: viajás viendo el paisaje."],["Saat kaç?",0,"Ya te dijo los horarios."]]],
  ["Tek yön mü, gidiş-dönüş mü?","¿Solo ida o ida y vuelta?",[["Tek yön.",1,"'Solo ida'."],["Gidiş-dönüş.",1,"'Ida y vuelta'."],["Sağa.",0,"'A la derecha'."]]],
  ["Bin iki yüz lira. Cam kenarı mı, koridor mu?","Mil doscientas liras. ¿Ventanilla o pasillo?",[["Cam kenarı, lütfen.",1,"Ventanilla: buena elección para Capadocia."],["Koridor, lütfen.",1,"Pasillo: más fácil para levantarte."],["Kırmızı.",0,"'Rojo'."]]],
  ["Buyurun, biletiniz. Otobüs yarın saat yirmi üçte, peron kırk beş.","Aquí tiene su boleto. El ómnibus sale mañana a las 23, andén 45.",[["Kaç saat sürer?",1,"'¿Cuántas horas tarda?'"],["Teşekkürler, iyi günler!",1,"Amable y correcto."],["Afiyet olsun.",0,"'Buen provecho'."]]]
 ]}
},
/* ===================== SEMANA 7 ===================== */
{ n:7, t:"Salud, emergencias y gente", goal:"Pedir ayuda, describir síntomas y hablar de vos y de otros.",
 gram:`<h3>'Ser' y 'estar' son un sufijo</h3>
<p>En turco no hay verbo 'ser/estar': se pega un sufijo de persona al final (armonía de 4).</p>
<p><b>Ben</b> (yo): -(y)ım / -(y)im / -(y)um / -(y)üm → hasta<b>yım</b> (estoy enfermo), yorgun<b>um</b> (estoy cansado), Türk<b>üm</b>, Arjantinli<b>yim</b><br>
<b>Sen</b> (vos): -sın / -sin / -sun / -sün → yorgun<b>sun</b><br>
<b>O</b> (él/ella): nada → O yorgun.<br>
<b>Biz</b> (nosotros): -(y)ız … → hasta<b>yız</b><br>
<b>Siz</b> (usted/ustedes): -sınız … → yorgun<b>sunuz</b></p>
<p>La <b>y</b> aparece cuando la palabra termina en vocal: hasta → hasta<b>y</b>ım.</p>
<h3>Negación: değil</h3>
<p><b>değil</b> + sufijo: Türk <b>değilim</b> (no soy turco), hasta <b>değilim</b> (no estoy enfermo).</p>
<h3>'Me duele…'</h3>
<p>[parte del cuerpo] + <b>-(ı)m</b> (mi) + <b>ağrıyor</b> (duele): baş<b>ım</b> ağrıyor (me duele la cabeza), mide<b>m</b> ağrıyor (me duele el estómago), diş<b>im</b> ağrıyor (me duele una muela).</p>
<p><b>Emergencias en Turquía: 112.</b></p>`,
 lessons:[
 { t:"Emergencias", intro:"Ojalá no las uses nunca, pero aprendelas igual. El número de emergencias unificado en Turquía es el 112.",
  items:["*İmdat!|¡Socorro!|im-dat|","*Yardım edin!|¡Ayuda!|yar-dɨm e-din|","*Polisi arayın!|¡Llamen a la policía!|po-li-si a-ra-yɨn|",
   "*Ambulans çağırın!|¡Llamen una ambulancia!|am-bu-lans cha-ɨ-rɨn|","ambulans|ambulancia|am-bu-lans|","tehlike|peligro|teh-li-ke|",
   "*Dikkat!|¡Cuidado!|dik-kat|","*Kayboldum|Me perdí|kai-bol-dum|","*Pasaportumu kaybettim|Perdí mi pasaporte|pa-sa-por-tu-mu kai-bet-tim|",
   "*Cüzdanım çalındı|Me robaron la billetera|dyüz-da-nɨm cha-lɨn-dɨ|","konsolosluk|consulado|kon-so-los-luk|","yangın|incendio|yan-gɨn|",
   "*acil|urgente; guardia|a-dyil|'Acil servis' = guardia del hospital."]},
 { t:"En la farmacia", intro:"Las farmacias turcas (eczane) atienden muchas consultas simples. Hay una de turno (nöbetçi eczane) abierta de noche en cada barrio.",
  items:["*Hastayım|Estoy enfermo/a|has-ta-yɨm|","*Doktor lazım|Necesito un médico|dok-tor la-zɨm|'lazım' = hace falta.",
   "*Başım ağrıyor|Me duele la cabeza|ba-shɨm aa-rɨ-yor|","*Midem bulanıyor|Tengo náuseas|mi-dem bu-la-nɨ-yor|",
   "Midem ağrıyor|Me duele el estómago|mi-dem aa-rɨ-yor|","*Ateşim var|Tengo fiebre|a-te-shim var|'ateş' = fuego, fiebre.",
   "ishal|diarrea|is-hal|","Boğazım ağrıyor|Me duele la garganta|boo-a-zɨm aa-rɨ-yor|","Dişim ağrıyor|Me duele una muela|di-shim aa-rɨ-yor|",
   "*ilaç|remedio, medicamento|i-lach|","ağrı kesici|analgésico|aa-rɨ ke-si-dyi|","güneş kremi|protector solar|gü-nesh kre-mi|",
   "reçete|receta médica|re-che-te|","sigorta|seguro|si-gor-ta|","nöbetçi eczane|farmacia de turno|nö-bet-chi edy-za-ne|"]},
 { t:"Cómo estás", intro:"Usá el sufijo de 'ser/estar' para hablar de vos. Ojo: 'tengo hambre' se dice 'estoy hambriento' (açım).",
  items:["*Yorgunum|Estoy cansado/a|yor-gu-num|","*Açım|Tengo hambre|a-chɨm|","*Susadım|Tengo sed|su-sa-dɨm|Literalmente 'me dio sed'.",
   "Tokum|Estoy lleno/a|to-kum|","Kötüyüm|Estoy mal|kö-tü-yüm|","Mutluyum|Estoy feliz|mut-lu-yum|","Üşüdüm|Tengo frío|ü-shü-düm|",
   "Hazırım|Estoy listo/a|ha-zɨ-rɨm|","Türk değilim|No soy turco/a|türk de-i-lim|","*Turistim|Soy turista|tu-ris-tim|",
   "Öğrenciyim|Soy estudiante|öö-ren-dyi-yim|","Evliyim|Estoy casado/a|ev-li-yim|","Bekârım|Soy soltero/a|be-kya-rɨm|"]},
 { t:"Gente y familia", intro:"En Turquía a los desconocidos se les habla como a familia: 'abi', 'abla', 'amca', 'teyze'. Es cálido y muy común.",
  items:["anne|mamá|an-ne|","baba|papá|ba-ba|","kardeş|hermano/a|kar-desh|",
   "abi|hermano mayor; trato a un hombre joven|a-bi|Al mozo o al vendedor: 'Abi, hesap lütfen'.","abla|hermana mayor; trato a una mujer joven|ab-la|",
   "*arkadaş|amigo/a|ar-ka-dash|","kadın|mujer|ka-dɨn|","erkek|hombre|er-kek|","çocuk|niño/a|cho-dyuk|","eş|esposo/a|esh|",
   "amca|tío; trato a un señor mayor|am-dya|","teyze|tía; trato a una señora mayor|tey-ze|",
   "… Bey|señor … (tras el nombre)|bey|Ahmet Bey.","… Hanım|señora … (tras el nombre)|ha-nɨm|Ayşe Hanım."]},
 { t:"Palabras para preguntar", intro:"Con estas 10 palabras armás casi cualquier pregunta. Todas empiezan con n o k: muy fácil de recordar.",
  items:["*Ne?|¿Qué?|ne|","*Kim?|¿Quién?|kim|","*Nerede?|¿Dónde?|ne-re-de|","*Nereye?|¿Adónde?|ne-re-ye|",
   "Nereden?|¿De dónde?|ne-re-den|","*Neden?|¿Por qué?|ne-den|También 'niye'.","*Nasıl?|¿Cómo?|na-sɨl|",
   "*Kaç?|¿Cuántos?|kach|","*Hangi?|¿Cuál? / ¿Qué…?|han-gui|","Kimin?|¿De quién?|ki-min|"]}
 ],
 scene:{ t:"En la farmacia", who:"Ayşe Hanım, la farmacéutica", steps:[
  ["Merhaba, buyurun. Nasıl yardımcı olabilirim?","Hola, adelante. ¿Cómo lo puedo ayudar?",[["Merhaba. Midem bulanıyor ve başım ağrıyor.",1,"Síntomas bien explicados."],["Bir çay, lütfen.",0,"No es una cafetería."],["Hoş bulduk.",0,"Eso responde a 'Hoş geldiniz'."]]],
  ["Geçmiş olsun. Ateşiniz var mı?","Que se mejore. ¿Tiene fiebre?",[["Hayır, ateşim yok.",1,"'No, no tengo fiebre'."],["Evet, biraz.",1,"'Sí, un poco'."],["Evet, çok lezzetli.",0,"'Sí, muy rico'."]]],
  ["Ne zamandan beri?","¿Desde cuándo?",[["Dünden beri.",1,"'Desde ayer': dün + -den + beri."],["Yarından beri.",0,"'Desde mañana' es imposible."],["Saat beşte otobüs.",0,"'Colectivo a las cinco'."]]],
  ["Alerjiniz var mı?","¿Tiene alguna alergia?",[["Hayır, alerjim yok.",1,"Bien."],["Evet, penisiline alerjim var.",1,"Importante avisarlo."],["Hayır, pahalı.",0,"'No, caro'."]]],
  ["Bu ilacı günde iki kere için. Bol su için.","Tome este remedio dos veces por día. Tome mucha agua.",[["Tamam, anladım. Ne kadar?",1,"'Entendí. ¿Cuánto es?'"],["Bunu deneyebilir miyim?",0,"Eso es para probarte ropa."],["Sola dönün.",0,"'Doble a la izquierda'."]]],
  ["Seksen beş lira. Geçmiş olsun!","Ochenta y cinco liras. ¡Que se mejore!",[["Teşekkür ederim, iyi günler!",1,"Perfecto."],["Sen de gör.",0,"Eso responde a 'Çok yaşa' (cuando estornudás)."],["Şerefe!",0,"'¡Salud!' de brindis. No con remedios."]]]
 ]}
},
/* ===================== SEMANA 8 ===================== */
{ n:8, t:"Verbos y conversación", goal:"Armar tus propias frases en presente y sonar natural.",
 gram:`<h3>El infinitivo: -mek / -mak</h3>
<p>Todos los verbos terminan en <b>-mek</b> o <b>-mak</b>: gel<b>mek</b> (venir), al<b>mak</b> (tomar). Sacás eso y te queda la raíz: gel-, al-.</p>
<h3>El presente: raíz + (i)yor + persona</h3>
<p><b>gelmek</b> → gel<b>iyorum</b> (vengo), gel<b>iyorsun</b>, gel<b>iyor</b>, gel<b>iyoruz</b>, gel<b>iyorsunuz</b>, gel<b>iyorlar</b></p>
<p>La vocal antes de -yor sigue la armonía de 4: al → al<b>ı</b>yorum, gör → gör<b>ü</b>yorum, konuş → konuş<b>u</b>yorum.<br>
Si la raíz termina en a/e, esa vocal cambia: anla → anl<b>ı</b>yorum, bekle → bekl<b>i</b>yorum, iste → ist<b>i</b>yorum.</p>
<p>Irregulares comunes: git → <b>gid</b>iyorum, et → <b>ed</b>iyorum, ye → <b>yi</b>yorum, de → <b>di</b>yorum.</p>
<h3>Negativo: -mi- / -mı- / -mu- / -mü-</h3>
<p>bil<b>mi</b>yorum (no sé), anla<b>mı</b>yorum (no entiendo), gel<b>mi</b>yorum (no vengo).</p>
<h3>Pregunta</h3>
<p>Anlıyor <b>musun</b>? (¿entendés?) · Anlıyor <b>musunuz</b>? (¿entiende usted?)</p>
<h3>Dos moldes de cortesía que ya usaste</h3>
<p><b>-ebilir miyim? / -abilir miyim?</b> = ¿puedo…? → alabilir miyim, deneyebilir miyim<br>
<b>-er misiniz? / -ar mısınız?</b> = ¿podría usted…? → tekrar eder misiniz, yapar mısınız</p>`,
 lessons:[
 { t:"Verbos esenciales", intro:"Los 16 verbos que más vas a necesitar, en infinitivo. Fijate que 'yemek' es a la vez 'comer' y 'comida'.",
  items:["gitmek|ir|guit-mek|","gelmek|venir|guel-mek|","yemek|comer|ye-mek|","içmek|beber, tomar|ich-mek|",
   "istemek|querer|is-te-mek|","almak|tomar; comprar|al-mak|","vermek|dar|ver-mek|","bilmek|saber, conocer|bil-mek|",
   "anlamak|entender|an-la-mak|","konuşmak|hablar|ko-nush-mak|","görmek|ver|gör-mek|","yapmak|hacer|yap-mak|",
   "sevmek|amar; gustar mucho|sev-mek|","beklemek|esperar|bek-le-mek|","ödemek|pagar|ö-de-mek|","aramak|buscar; llamar por teléfono|a-ra-mak|"]},
 { t:"Presente: yo", intro:"Los mismos verbos conjugados en 'yo'. Con esto ya podés decir qué querés, qué entendés y adónde vas.",
  items:["*Gidiyorum|Voy, me voy|gui-di-yo-rum|","*Geliyorum|Vengo; ¡ya voy!|gue-li-yo-rum|","*İstiyorum|Quiero|is-ti-yo-rum|",
   "*Anlıyorum|Entiendo|an-lɨ-yo-rum|","*Anlamıyorum|No entiendo|an-la-mɨ-yo-rum|","*Biliyorum|Sé|bi-li-yo-rum|",
   "*Bilmiyorum|No sé|bil-mi-yo-rum|","Seviyorum|Amo; me encanta|se-vi-yo-rum|","Bekliyorum|Estoy esperando|bek-li-yo-rum|",
   "Arıyorum|Busco|a-rɨ-yo-rum|","Konuşuyorum|Hablo|ko-nu-shu-yo-rum|","Yiyorum|Estoy comiendo|yi-yo-rum|",
   "*Türkçe öğreniyorum|Estoy aprendiendo turco|türk-che öö-re-ni-yo-rum|"]},
 { t:"Preguntar y pedir ayuda", intro:"Preguntas en presente y pedidos amables. 'Fotoğrafımızı çeker misiniz?' te va a servir en cada mirador.",
  items:["*Anlıyor musunuz?|¿Entiende?|an-lɨ-yor mu-su-nuz|","Biliyor musunuz?|¿Sabe (usted)?|bi-li-yor mu-su-nuz|",
   "Ne istiyorsunuz?|¿Qué quiere?|ne is-ti-yor-su-nuz|","Nereye gidiyorsunuz?|¿Adónde va?|ne-re-ye gui-di-yor-su-nuz|",
   "Ne yapıyorsun?|¿Qué hacés?|ne ya-pɨ-yor-sun|","Türkiye'yi seviyor musun?|¿Te gusta Turquía?|tür-ki-ye-yi se-vi-yor mu-sun|",
   "Evet, çok seviyorum|Sí, me encanta|e-vet, chok se-vi-yo-rum|","*Bana yardım edebilir misiniz?|¿Me puede ayudar?|ba-na yar-dɨm e-de-bi-lir mi-si-niz|",
   "*Fotoğrafımızı çeker misiniz?|¿Nos saca una foto?|fo-too-ra-fɨ-mɨ-zɨ che-ker mi-si-niz|",
   "*Fotoğraf çekebilir miyim?|¿Puedo sacar una foto?|fo-too-raf che-ke-bi-lir mi-yim|Preguntá siempre antes de fotografiar a alguien.",
   "Bir dakika, lütfen|Un minuto, por favor|bir da-ki-ka, lüt-fen|"]},
 { t:"Expresiones nativas", intro:"Las muletillas que hacen que suenes como alguien que estuvo ahí. 'İnşallah' y 'Maşallah' las usan creyentes y no creyentes por igual.",
  items:["*Tabii|Claro|ta-bii|","*Harika!|¡Genial!|ha-ri-ka|","Ne güzel!|¡Qué lindo!|ne gü-zel|","Aynen|Exacto, tal cual|ai-nen|",
   "Hadi!|¡Dale! ¡Vamos!|ha-di|","Yok artık!|¡No puede ser!|yok ar-tɨk|","*Kusura bakmayın|Disculpe (la molestia)|ku-su-ra bak-ma-yɨn|",
   "*Geçmiş olsun|Que te mejores|guech-mish ol-sun|También ante cualquier mala noticia.","Çok yaşa|¡Salud! (al estornudar)|chok ya-sha|Se responde 'Sen de gör'.",
   "Şerefe!|¡Salud! (brindis)|she-re-fe|","İnşallah|Ojalá, si Dios quiere|in-shal-lah|","Maşallah|¡Qué maravilla! (admiración)|ma-shal-lah|Se dice al elogiar algo, también para alejar el mal de ojo.",
   "Yavaş yavaş|Despacio, de a poco|ya-vash ya-vash|","Boş ver|No importa, dejalo|bosh ver|","*Olur|Está bien, de acuerdo|o-lur|","Olmaz|No se puede|ol-maz|"]},
 { t:"Tu kit de supervivencia", intro:"Frases completas para charlar con cualquier turco. Si llegaste hasta acá, ya podés tener tu primera conversación.",
  items:["Türkiye çok güzel|Turquía es muy linda|tür-ki-ye chok gü-zel|","Türk yemeklerini çok seviyorum|Me encanta la comida turca|türk ye-mek-le-ri-ni chok se-vi-yo-rum|",
   "*İlk defa Türkiye'deyim|Es mi primera vez en Turquía|ilk de-fa tür-ki-ye-de-yim|","*Tatildeyim|Estoy de vacaciones|ta-til-de-yim|",
   "İki hafta kalacağım|Me voy a quedar dos semanas|i-ki haf-ta ka-la-dya-ɨm|","Türkçem iyi değil|Mi turco no es muy bueno|türk-chem i-yi de-il|",
   "*Çok naziksiniz|Es usted muy amable|chok na-zik-si-niz|","Size iyi günler|Que tenga un buen día|si-ze i-yi gün-ler|",
   "*Her şey için teşekkürler|Gracias por todo|her shey i-chin te-shek-kür-ler|","Bir daha gelmek istiyorum|Quiero volver|bir da-ha guel-mek is-ti-yo-rum|",
   "Tekrar görüşmek üzere|Hasta la próxima|tek-rar gö-rüsh-mek ü-ze-re|"]}
 ],
 scene:{ t:"Té con un nuevo amigo", who:"Emre, un estudiante de Estambul", steps:[
  ["Selam! Türkiye'de ne yapıyorsun?","¡Hola! ¿Qué hacés en Turquía?",[["Tatildeyim. İlk defa Türkiye'deyim.",1,"Perfecto: dos frases de tu kit."],["Gidiyorum.",0,"'Me voy' no responde."],["Yok artık!",0,"'¡No puede ser!'"]]],
  ["Harika! Türkiye'yi seviyor musun?","¡Genial! ¿Te gusta Turquía?",[["Evet, çok seviyorum! Çok güzel.",1,"Le alegraste el día."],["İmdat!",0,"'¡Socorro!'"],["Bu ne?",0,"'¿Qué es esto?'"]]],
  ["Türkçen çok iyi! Nerede öğrendin?","¡Tu turco es muy bueno! ¿Dónde aprendiste?",[["Sağ ol! Bir uygulamayla öğreniyorum.",1,"'¡Gracias! Estoy aprendiendo con una app'."],["Sağ ol, biraz biliyorum.",1,"Humilde y correcto."],["Pazartesi.",0,"'Lunes'."]]],
  ["Çay ister misin?","¿Querés un té?",[["Olur, teşekkürler!",1,"'Dale, gracias'."],["Şerefe!",0,"Brindis de alcohol: no con el té."],["Geçmiş olsun.",0,"'Que te mejores'."]]],
  ["Ne kadar kalacaksın?","¿Cuánto tiempo te vas a quedar?",[["İki hafta kalacağım.",1,"'Me voy a quedar dos semanas'."],["İki lira.",0,"'Dos liras'."],["İki kişilik.",0,"'Para dos personas'."]]],
  ["Ne güzel! Yarın akşam yemeğe gelir misin?","¡Qué bueno! ¿Venís a cenar mañana a la noche?",[["Tabii, çok isterim!",1,"'¡Claro, me encantaría!' Así se hacen amigos en Turquía."],["Kusura bakma, yarın gidiyorum.",1,"'Perdón, mañana me voy'. Amable."],["Kar yağıyor, hoşça kal.",0,"'Está nevando, chau'. Un poco frío."]]]
 ]}
}
]
};
if (typeof module !== "undefined") module.exports = DATA;
