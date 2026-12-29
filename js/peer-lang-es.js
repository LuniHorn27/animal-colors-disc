/* 西班牙文文字（換個角度看自己）。結構和中文原文相同，選這個語言時才載入。
   改中文後要同時更新這裡，再執行 node tests/lang-src/update.mjs es 記下對應的中文版本。 */
window.PEER_LANG_ES = {
 "ui": {
  "title": "Mírate desde otro ángulo",
  "doc.title": "Mírate desde otro ángulo | Tu animal interior",
  "brand": "¿Qué animal llevas dentro?",
  "theme": "Modo oscuro",
  "menu.btn": "Menú",
  "menu.account": "Cuenta",
  "menu.signin": "Iniciar sesión con Google",
  "menu.signinSub": "Consulta tus resultados en cualquier dispositivo",
  "menu.who": "Sesión iniciada como: {email}",
  "menu.history": "Mis resultados anteriores",
  "menu.signout": "Cerrar sesión",
  "menu.settings": "Ajustes",
  "menu.on": "Sí",
  "menu.off": "No",
  "menu.share": "Compartir el test",
  "menu.shareTitle": "¿Qué animal llevas dentro? | Test DISC de estilos de comportamiento",
  "menu.shareText": "¿Qué animal llevas dentro? Test DISC de estilos de comportamiento. ¡Descubre en unos 5–10 minutos qué animales eres!",
  "menu.copied": "Enlace copiado. Ya puedes pegarlo y enviarlo a tus amigos.",
  "menu.home": "Volver al inicio",
  "menu.feedback": "Opiniones",
  "menu.feedbackSub": "Bueno o malo, queremos saberlo",
  "menu.homeSub": "¿Qué animal llevas dentro? | Test DISC de estilos de comportamiento",
  "menu.disc": "Qué es el test DISC",
  "bar.lang": "Idioma Language",
  "lang.fail": "這個語言暫時無法使用，先顯示中文。／This language is unavailable right now. Showing Chinese.",
  "copied": "Copiado",
  "copyFail": "No se ha podido copiar automáticamente. Mantén pulsado el enlace para copiarlo",
  "loginFail": "No se ha podido iniciar sesión",
  "fail.t": "No se puede conectar con el servidor",
  "fail.b": "Comprueba tu conexión e inténtalo más tarde.",
  "retry": "Intentar de nuevo",
  "nobackend.t": "No disponible por ahora",
  "nobackend.b": "El sitio aún no está configurado del todo. Inténtalo más tarde.",
  "back.full": "Ver mi resultado personal",
  "tab.nav": "Cambiar de resultado",
  "tab.mine": "Mi resultado",
  "tab.others": "Cómo me ven",
  "tab.new": "Nuevo",
  "tab.invited": "Invitación enviada",
  "tab.replies": "{n} respuestas",
  "tab.replies.one": "{n} respuesta",
  "cham": "Camaleón",
  "cham.full": "Camaleón (equilibrado)",
  "title.one": "{t} {animal} ({type})",
  "title.code": "{t}-{animal} ({type})",
  "join.title": " + ",
  "join.names": " + ",
  "code.blend": ": combinación {ab}",
  "code.diag": ": opuestos {ab}",
  "pair.self": "Cómo te ves tú",
  "pair.peer": "Cómo te ven",
  "pair.wait": "Esperando respuestas",
  "need.t": "Primero termina el test DISC principal",
  "need.b": "\"Mírate desde otro ángulo\" compara tus respuestas con cómo te ven los demás, así que antes tienes que terminar el test principal. Después, vuelve a esta página para crear un enlace de invitación. Si ya iniciaste sesión y guardaste tu resultado, inicia sesión primero.",
  "need.start": "Empezar el test DISC",
  "need.other": "¿Lo hiciste en otro teléfono o equipo?",
  "need.login": "Iniciar sesión",
  "need.home": "Volver al inicio",
  "inv.lead": "Según la \"ventana de Johari\", una teoría psicológica de 1955, la opinión de otras personas nos ayuda a conocernos mejor. Invita a amigos, familiares, profesores o a quien tú quieras a responder un test rápido de 2–3 minutos y mírate \"desde otro ángulo\".",
  "inv.sub": "Invítales a dedicar 2–3 minutos a elegir, entre varios grupos de frases, las que más y las que menos se parecen a ti.",
  "inv.pairNote": "Cuando terminen, verás las dos miradas una al lado de la otra",
  "inv.nickQ": "¿Cómo te suelen llamar?",
  "inv.nickPh": "p. ej., Ale, Vero",
  "inv.nickHint": "Tus amigos verán este nombre en las preguntas.",
  "inv.need": "Escribe primero tu nombre arriba y vuelve a pulsar el botón.",
  "inv.nickHint2": "La pregunta dirá: \"¿Qué frase se parece más a {v}?\"",
  "inv.go": "Crear enlace de invitación",
  "inv.going": "Creando…",
  "inv.tip1": "Te sugerimos invitar a 3 personas o más: el resultado será más fiable y no dependerá de la impresión de una sola",
  "inv.tip2": "Las personas invitadas pueden responder de forma anónima o dejar su nombre",
  "inv.tip3": "El enlace no caduca. Si más adelante quieres invitar a más gente, envía el mismo enlace",
  "inv.errNoResult": "No encontramos tu resultado. Primero <a href=\"./\">termina el test principal</a>.",
  "inv.errFail": "No se ha podido crear el enlace. Inténtalo más tarde.",
  "lk.share": "Enviar a un amigo",
  "lk.line": "Enviar por LINE",
  "lk.copyInvite": "Copiar enlace de invitación",
  "lk.copy": "Copiar enlace",
  "lk.shareText": "¿Qué animal es {nick} para ti?",
  "lk.ready": "Tu enlace de invitación está listo",
  "lk.send": "Envíalo a amigos, familiares o profesores y pídeles 2–3 minutos para elegir las frases que más se parecen a ti. En las preguntas aparecerás como \"{nick}\".",
  "lk.n0": "Aún no hay respuestas",
  "lk.n": "{n} respuestas hasta ahora",
  "lk.n.one": "{n} respuesta hasta ahora",
  "lk.seeCmp": "Ver la comparación",
  "lk.saved": "Guardado en tu cuenta",
  "lk.savedB": "Podrás volver a verlo en \"Mis resultados anteriores\".",
  "lk.saveT": "Guarda el enlace a tu resultado",
  "lk.saveB": "Lo necesitarás para volver y ver cómo te ven los demás. Si inicias sesión, queda guardado en tu cuenta y también podrás verlo en otro teléfono.",
  "lk.google": "Iniciar sesión con Google para guardarlo",
  "lk.self": "No iniciar sesión, guardaré el enlace por mi cuenta",
  "lk.selfB": "Guárdalo donde solo tú puedas verlo (por ejemplo, envíatelo a ti o añádelo a favoritos). <b>No</b> se lo envíes a nadie más: cualquiera que tenga este enlace puede ver el resultado.",
  "lk.copyOwn": "Copiar enlace al resultado",
  "nf.t": "No encontramos esta invitación",
  "nf.b": "Puede que el enlace esté incompleto. Pide a quien te invitó que te lo envíe otra vez.",
  "cl.t": "Esta invitación no está abierta ahora",
  "cl.b": "La persona que te invitó ha dejado de recibir respuestas por el momento.",
  "rs.h1": "Para ti, ¿qué animal<br>es \"{nm}\"?",
  "rs.lead": "Este es un test DISC de estilos de comportamiento. Usa cuatro animales para describir cómo trabajamos y nos relacionamos. Según la ventana de Johari, hay partes de nosotros que los demás ven con claridad y que para nosotros son un punto ciego. Con tus respuestas, \"{nm}\" podrá conocerse mejor desde otra mirada.",
  "rs.count": "Son {n} preguntas. En cada una, elige la frase que <b>más se parece</b> a \"{nm}\" y la que <b>menos se parece</b>. Lleva unos 2–3 minutos.",
  "rs.relQ": "¿Qué relación tienes con \"{nm}\"?",
  "rs.relOtherQ": "¿Cuál es la relación?",
  "rs.relOtherPh": "p. ej., entrenador, vecina",
  "rs.nameQ": "Tu nombre (opcional)",
  "rs.nameNote": "Si lo dejas en blanco, aparecerás como \"Anónimo\"",
  "rs.hint": "Elige tu relación con \"{nm}\" para empezar.",
  "rs.needOther": "Escribe primero cuál es la relación y vuelve a pulsar el botón.",
  "rs.start": "Empezar",
  "rs.resumeT": "¿Continuar desde la pregunta {i}?",
  "rs.resumeB": "La última vez te quedaste en la pregunta {i} de {n} sobre \"{nm}\". Tus respuestas siguen aquí.",
  "rs.resume": "Continuar",
  "rs.restart": "Empezar de nuevo",
  "q.progress": "Pregunta {i} de {n}",
  "q.title": "¿Qué frase se parece más a \"{nm}\"?<br>¿Y cuál menos?",
  "q.most": "Más",
  "q.least": "Menos",
  "q.aMost": "{w}: la que más",
  "q.aLeast": "{w}: la que menos",
  "q.h0": "Elige la que más se parece y la que menos. No puede ser la misma frase.",
  "q.h1": "Ahora elige la que menos se parece.",
  "q.h2": "Ahora elige la que más se parece.",
  "q.h3": "Listo. Pasamos a la siguiente pregunta.",
  "q.h3last": "Listo. Pulsa \"Enviar\".",
  "q.prev": "Anterior",
  "q.next": "Siguiente",
  "q.send": "Enviar",
  "q.sending": "Enviando…",
  "q.again": "Enviar de nuevo",
  "q.cant": "No se puede enviar",
  "q.e.closed": "Esta invitación no está abierta y no se puede enviar tu respuesta.",
  "q.e.not_found": "No encontramos esta invitación y no se puede enviar tu respuesta.",
  "q.e.network": "La conexión es inestable. Vuelve a pulsar \"Enviar\" en un momento.",
  "q.e.invalid": "No se ha podido enviar. Recarga la página y responde de nuevo.",
  "lv.t": "¿Salir de esta página?",
  "lv.b": "Tus respuestas quedan guardadas en este navegador, así que podrás continuar desde el mismo enlace. Solo se envían cuando terminas y pulsas \"Enviar\".",
  "lv.stay": "Seguir respondiendo",
  "lv.go": "Salir",
  "rr.again": "Ya habías respondido sobre \"{nm}\". Este es tu resultado de la última vez.",
  "rr.sent": "Tu resultado se ha enviado automáticamente a \"{nm}\". ¡Gracias!",
  "rr.eyebrow": "El animal interior de \"{nm}\" según tú{code}",
  "rr.mix": "Mezcla de animales",
  "rr.inEyes": "Según tú",
  "rr.aria": "Según tú, el animal interior de {nick} es {names}. Mezcla: {mix}",
  "rr.sep": ", ",
  "rr.n1": "Cuanto mayor es la parte, más se nota ese animal para ti.",
  "rr.top1": "La parte más grande es {a}: para ti, ese es el animal interior de \"{nm}\".",
  "rr.top2": "{a} y {b} ocupan las partes más grandes y están muy cerca: los dos son los animales interiores de \"{nm}\".",
  "rr.top3": "Los cuatro animales ocupan partes parecidas: para ti, \"{nm}\" es Camaleón.",
  "rr.full": "El perfil de {name}, según tu mirada",
  "rr.seeFull": "Ver el perfil completo",
  "rr.hide": "Ocultar el perfil",
  "rr.ref": "El test y el perfil de arriba son solo orientativos",
  "rr.rate.h": "¿Se parece a \"{nm}\"?",
  "rr.rate.p": "Toca una opción y nos ayudarás a mejorar el test.",
  "rr.rate.1": "Nada",
  "rr.rate.2": "Poco",
  "rr.rate.3": "A medias",
  "rr.rate.4": "Bastante",
  "rr.rate.5": "Mucho",
  "rr.rate.thanks": "¡Gracias por tu opinión!",
  "cta.t": "¿Quieres descubrir tu propio animal interior?",
  "cta.b1": "Se basa en la teoría DISC, que el psicólogo William Marston presentó en 1928. Divide los estilos de comportamiento en cuatro tendencias, representadas por cuatro animales.",
  "cta.b2": "Todos llevamos dentro los cuatro animales, en distinta medida. Ningún tipo es mejor que otro: cada uno tiene sus puntos fuertes y sus puntos ciegos.",
  "cta.meta": "{n} preguntas | unos 5–10 minutos | informe personal gratis",
  "cta.btn": "Descubrir mi animal interior",
  "ow.bad.t": "Este enlace ya no es válido",
  "ow.bad.b": "Puede que se haya creado un enlace nuevo en otro dispositivo, y el anterior ya no funciona. Usa el enlace más reciente, o inicia sesión y ábrelo de nuevo.",
  "ow.bad.back": "Volver a la página de invitación",
  "ow.empty.t": "Aún no hay respuestas",
  "ow.empty.b": "Envía el enlace de invitación a amigos, familiares o profesores. Las respuestas aparecerán aquí.",
  "ow.filter": "Filtrar por relación",
  "ow.all": "Todas",
  "ow.few": "De momento solo han respondido {n} personas. Invita a algunas más para que el resultado sea más estable.",
  "ow.who.all": "Según los demás ({n})",
  "ow.who.rel": "Según {n} {rel}",
  "ow.eyebrow": "{who}, tu animal interior{code}",
  "ow.v.self": "Tú",
  "ow.v.all": "Los demás",
  "ow.v.rel": "Mirada: {rel}",
  "ow.s.up": "También ven en ti un lado {f} ({a})",
  "ow.s.down": "Ven menos tu lado {f} ({a})",
  "ow.s.same": "Te ven más o menos como te ves tú",
  "ow.ask": "Puedes preguntarles: {q}",
  "ow.more.n": "{n} respuestas hasta ahora",
  "ow.more.n.one": "{n} respuesta hasta ahora",
  "ow.more.b": "Invita a algunas personas más para tener un resultado más completo.",
  "ow.eachT": "Cómo te ve cada persona",
  "ow.anon": "Anónimo",
  "ow.anonMore": "Otras {n} personas respondieron de forma anónima. Solo cuentan en las medias de arriba.",
  "ow.anonAll": "Las {n} respuestas son anónimas. Solo cuentan en las medias de arriba.",
  "ow.ref": "El resultado de arriba es solo orientativo",
  "sr.h": "Parte de cada animal",
  "sr.sub": "Cada animal tiene dos barras: arriba, cómo te ves tú (color intenso); abajo, cómo te ven: {p} (color claro)",
  "sr.leg.you": "Cómo te ves tú",
  "sr.leg.peer": "Cómo te ven: {p}",
  "sr.all": "los demás",
  "sr.you": "Tú",
  "sr.note": "Tu test y las respuestas recibidas ({p}) usan preguntas distintas, así que es solo orientativo.",
  "ow.swL": "Aceptar nuevas respuestas",
  "ow.swD": "Si lo desactivas, el enlace sigue funcionando pero no se pueden enviar respuestas nuevas. Puedes volver a activarlo más adelante.",
  "ow.swOn": "Ahora se aceptan nuevas respuestas",
  "ow.swOff": "Ya no se aceptan nuevas respuestas",
  "ow.swFail": "No se ha podido cambiar el ajuste. Inténtalo más tarde."
 },
 "animal": {
  "D": "Tigre",
  "I": "Pavo real",
  "S": "Koala",
  "C": "Búho"
 },
 "tname": {
  "D": "Dominancia",
  "I": "Influencia",
  "S": "Serenidad",
  "C": "Cumplimiento"
 },
 "rel": {
  "朋友": "Amigo/a",
  "家人": "Familiar",
  "老師": "Docente",
  "同學": "Compañero/a de clase",
  "同事": "Compañero/a de trabajo",
  "其他": "Otra"
 },
 "relLo": {
  "朋友": "amigo/a",
  "家人": "familiar",
  "老師": "docente",
  "同學": "compañero/a de clase",
  "同事": "compañero/a de trabajo",
  "其他": "otra persona"
 },
 "relPl": {
  "朋友": "amigos",
  "家人": "familiares",
  "老師": "docentes",
  "同學": "compañeros de clase",
  "同事": "compañeros de trabajo",
  "其他": "otras personas"
 },
 "words": {
  "D1a": "Le gusta llevar el mando",
  "D1b": "Le gusta tomar sus propias decisiones",
  "D1c": "A menudo reparte las tareas",
  "D2a": "Decide rápido",
  "D2b": "Actúa en cuanto tiene una idea",
  "D2c": "Le importan los resultados",
  "D3a": "Se crece ante las dificultades",
  "D3b": "Le gusta competir",
  "D3c": "Se atreve a correr riesgos",
  "D4a": "Habla de forma directa",
  "D4b": "Dice las cosas a la cara",
  "D4c": "Dice que no con claridad",
  "I1a": "Entra en confianza con facilidad",
  "I1b": "Le encanta conocer gente nueva",
  "I1c": "Suele animar a otros a apuntarse",
  "I2a": "Se le da bien convencer",
  "I2b": "Contagia su entusiasmo",
  "I2c": "Sabe dar ánimos",
  "I3a": "Ve el lado positivo",
  "I3b": "Suele hacer reír a todos",
  "I3c": "Le gusta improvisar",
  "I4a": "Le gusta compartir ideas",
  "I4b": "Lleva bien ser el centro de atención",
  "I4c": "Es muy expresivo/a al hablar",
  "S1a": "Trabaja a un ritmo tranquilo",
  "S1b": "Prefiere las formas que ya conoce",
  "S1c": "Tiene mucha paciencia",
  "S2a": "Ayuda con gusto",
  "S2b": "Valora el trabajo en equipo",
  "S2c": "Le gusta apoyar desde la sombra",
  "S3a": "Sabe escuchar",
  "S3b": "Nota lo que otros necesitan",
  "S3c": "Transmite tranquilidad",
  "S4a": "Pone la armonía por delante",
  "S4b": "Suele adaptarse a los demás",
  "S4c": "Suele decir \"me parece bien todo\"",
  "C1a": "Se fija en los detalles",
  "C1b": "Revisa las cosas una y otra vez",
  "C1c": "Insiste en hacerlo bien",
  "C2a": "Trabaja paso a paso",
  "C2b": "Sigue las normas",
  "C2c": "Le gusta el orden",
  "C3a": "Investiga a fondo antes",
  "C3b": "Confía en los datos",
  "C3c": "Comprueba primero los hechos",
  "C4a": "Trabaja con mucho cuidado",
  "C4b": "Evalúa antes los riesgos",
  "C4c": "Suele ir a lo seguro"
 },
 "report": {
  "TEXT": {
   "D": {
    "name": "Tigre",
    "code": "D Dominancia",
    "one": "En cuanto {name} ve una meta, pasa a la acción y arrastra a los demás para avanzar.",
    "core": [
     "A {name} le importan los resultados y la eficacia. Ante un problema, lo primero que piensa suele ser \"¿cómo lo resuelvo?\" y no \"¡ay, y ahora qué!\".",
     "{name} se atreve a decidir y a hacerse responsable de lo que decide.",
     "Para {name}, las dificultades no son un motivo para rendirse, sino retos que vale la pena asumir.",
     "{name} da lo mejor de sí cuando ve avances y puede marcar su propio rumbo.",
     "Lo que más agota a {name} es que las cosas se estanquen o que la decisión no esté en sus manos.",
     "A veces los demás sienten que {name} habla demasiado claro, pero lo hace porque quiere mejorar las cosas, no contra nadie."
    ],
    "good": [
     "Decide rápido: aunque falte información, {name} puede elegir una dirección y poner las cosas en marcha.",
     "No teme los retos: cuanto más difícil es la tarea, más se implica {name}.",
     "Metas claras: cuando una conversación se desvía, {name} lleva a todos de vuelta a lo importante.",
     "Da la cara: si hay un problema, {name} lo señala directamente en lugar de dejar que se alargue."
    ],
    "comm": [
     "{name} suele empezar por la conclusión y prefiere conversaciones cortas y centradas.",
     "{name} valora que la gente diga lo que piensa directamente, porque es lo más eficaz.",
     "Las frases vagas o con rodeos dejan a {name} sin saber qué quiere decir de verdad la otra persona."
    ],
    "commTip": "Al hablar con {name}, empieza por lo principal y la conclusión, y añade después los detalles. Si no estás de acuerdo, dilo directamente y explica tus motivos: {name} lo tomará en serio.",
    "stress": [
     "Bajo presión, {name} puede imponerse más, impacientarse e intentar cargar con todo.",
     "También puede que {name} empiece a dar órdenes para que las cosas avancen.",
     "Detrás de estas reacciones suelen estar las muchas ganas de {name} de hacerlo bien y de que nada se descontrole."
    ]
   },
   "I": {
    "name": "Pavo real",
    "code": "I Influencia",
    "one": "Con su entusiasmo y su facilidad de palabra, {name} llena de energía a quienes le rodean.",
    "core": [
     "{name} cree que las cosas saldrán bien, y cree en las personas.",
     "{name} disfruta estando con gente, y con su entusiasmo y sus historias da ganas de participar.",
     "En un grupo, {name} suele ser quien anima el ambiente y ayuda a que los desconocidos entren en confianza.",
     "{name} da lo mejor de sí cuando los demás le ven y le valoran, y cuando trabaja con gente llena de energía.",
     "Lo que más agota a {name} es pasar mucho tiempo trabajando a solas en tareas repetitivas y con poco trato.",
     "El entusiasmo de {name} es sincero. Y como le importan las personas, sus reacciones suelen influir en su ánimo."
    ],
    "good": [
     "Contagia energía: el entusiasmo de {name} ayuda a que todos recuperen las ganas.",
     "Se expresa bien: {name} explica las ideas de forma viva y concreta, y la gente quiere escuchar.",
     "Conecta con mucha gente: a {name} le resulta fácil crear lazos con personas de ámbitos distintos.",
     "Optimismo y flexibilidad: cuando algo cambia, {name} ve pronto nuevas posibilidades."
    ],
    "comm": [
     "{name} habla con viveza y expresividad, y le gustan las conversaciones relajadas, de ida y vuelta.",
     "{name} comparte con gusto sus ideas y experiencias.",
     "A {name} le llegan más las historias y las personas reales que las cifras frías."
    ],
    "commTip": "Al hablar con {name}, crea primero un ambiente relajado y deja espacio para que se exprese. Después, confirma por escrito los detalles y plazos importantes.",
    "stress": [
     "Bajo presión, las emociones de {name} pueden subir y bajar más, y puede hablar más deprisa.",
     "Para evitar una situación desagradable, {name} puede aplazar cosas que hay que resolver.",
     "Detrás de estas reacciones suele estar el deseo de {name} de mantener el buen ambiente y no fallar a nadie."
    ]
   },
   "S": {
    "name": "Koala",
    "code": "S Serenidad",
    "one": "La serenidad y la paciencia de {name} dan tranquilidad y confianza a quienes le rodean.",
    "core": [
     "{name} valora la armonía y la estabilidad, y hace bien las cosas a su ritmo, en un entorno conocido y amable.",
     "{name} sabe escuchar, suele notar antes que nadie quién necesita ayuda y apoya en silencio, desde la sombra.",
     "Para {name}, una relación basada en la confianza vale más que ganar a los demás.",
     "{name} da lo mejor de sí cuando sabe que le necesitan y hay confianza en el equipo.",
     "Lo que más agota a {name} son los cambios constantes y los conflictos intensos.",
     "Es fácil llevarse bien con {name}. En realidad tiene ideas muy firmes, solo que suele cuidar primero lo que sienten los demás."
    ],
    "good": [
     "Inspira confianza: {name} cumple lo que promete, y la gente le encarga cosas con tranquilidad.",
     "Tiene paciencia: {name} dedica tiempo a hacer bien las cosas y sabe esperar a los demás.",
     "Sabe escuchar: al lado de {name}, la gente se siente comprendida y a gusto.",
     "Une al equipo: {name} suaviza las tensiones y hace que la colaboración fluya mejor."
    ],
    "comm": [
     "{name} habla con suavidad y paciencia, y suele escuchar a los demás antes de dar su opinión.",
     "Si le meten prisa o hay una discusión acalorada, {name} necesita un poco de tiempo para ordenar sus ideas y decir lo que piensa de verdad."
    ],
    "commTip": "Al hablar con {name}, baja el ritmo y deja tiempo para pensar. Si quieres saber lo que piensa de verdad, pregúntale en privado y de forma relajada.",
    "stress": [
     "Bajo presión, {name} puede guardar silencio y encerrarse en sí, y decir que sí por fuera sin estar de acuerdo por dentro.",
     "Si la presión se acumula mucho tiempo, puede salir toda de golpe.",
     "Detrás de estas reacciones suele estar la costumbre de {name} de pensar siempre en los demás y dejar lo suyo para el final."
    ]
   },
   "C": {
    "name": "Búho",
    "code": "C Cumplimiento",
    "one": "A {name} le gusta pensar bien las cosas y dejarlas bien hechas antes de entregarlas.",
    "core": [
     "{name} valora la calidad y la precisión.",
     "Ante una tarea, {name} primero se asegura de entender los criterios, reunir suficiente información y comprobar que la dirección es buena; después empieza.",
     "Para {name}, \"hacerlo bien\" importa más que \"hacerlo rápido\", porque un error que nadie ve suele costar mucho más de arreglar después.",
     "{name} da lo mejor de sí cuando hay criterios claros y suficiente tiempo e información.",
     "Lo que más agota a {name} son las reglas que cambian una y otra vez, o que le pidan decidir sin nada en que basarse.",
     "A veces los demás ven en {name} a alguien exigente y frío. En realidad exige porque le importa: le importa el resultado y no quiere que nadie salga perjudicado por un descuido."
    ],
    "good": [
     "Precisión: {name} ve los errores y huecos que otros no ven, y su trabajo resiste cualquier revisión.",
     "Capacidad de análisis: {name} juzga con lógica y hechos, y no se deja llevar fácilmente por las emociones.",
     "Método: {name} trabaja paso a paso y con constancia, y la gente le encarga tareas con tranquilidad.",
     "Ve los riesgos: antes de actuar, {name} piensa en qué podría salir mal y evita pérdidas a tiempo."
    ],
    "comm": [
     "{name} habla con precisión y con base, y prefiere las conversaciones lógicas y apoyadas en datos.",
     "Cuando {name} oye algo vago, quiere aclararlo primero. No duda de la otra persona: quiere asegurarse de que todos entienden lo mismo."
    ],
    "commTip": "Al hablar con {name}, da datos concretos y expectativas claras, y deja tiempo para pensar. Si no estás de acuerdo, hablar de los hechos funciona mejor que convencer con emociones.",
    "stress": [
     "Bajo presión, {name} puede exigir aún más en los detalles, revisar una y otra vez, o no querer hablar con nadie durante un rato.",
     "El miedo a equivocarse también puede hacer que {name} aplace la decisión una y otra vez.",
     "Detrás de estas reacciones suele estar lo mucho que a {name} le importa hacer bien las cosas."
    ]
   },
   "DI": {
    "name": "Tigre + Pavo real",
    "code": "Combinación DI",
    "one": "{name} tiene empuje y carisma, y sabe llevar a todos juntos hacia una meta.",
    "core": [
     "{name} tiene a la vez la decisión del Tigre y el entusiasmo del Pavo real, y las dos cosas pesan más o menos igual.",
     "Cuando {name} ve una oportunidad quiere actuar enseguida, y de forma natural anima a quienes le rodean a sumarse.",
     "Más que trabajar en solitario, {name} suele ponerse delante y avanzar con un grupo.",
     "Su lado Tigre hace que {name} decida y asuma responsabilidades; su lado Pavo real le ayuda a ilusionar a la gente.",
     "{name} hace avanzar las cosas no solo dando instrucciones, sino también con una visión y un entusiasmo que dan ganas de seguirle.",
     "Lo nuevo y los retos son lo que más atrapa a {name}. Un trabajo que nunca cambia le quita las ganas con facilidad."
    ],
    "good": [
     "Lidera con empuje: {name} sabe decidir y también motivar a todos para actuar juntos.",
     "Abre camino: cuando surge una oportunidad, {name} actúa rápido y encuentra gente que le apoye.",
     "Convence: {name} habla con seguridad y calidez, y la gente quiere creerle.",
     "Reacciona rápido: cuando algo cambia, {name} cambia de rumbo enseguida y mantiene a todos en marcha."
    ],
    "comm": [
     "{name} habla con entusiasmo, franqueza y energía, y le gusta discutir rápido y decidir en el momento.",
     "{name} suele hablar primero de la visión y del conjunto; entrar en detalles se le puede hacer lento.",
     "Cuanto más entusiasta es la respuesta de la otra persona, más energía siente {name}."
    ],
    "commTip": "Al hablar con {name}, sigue su ritmo: habla primero de metas y dirección, y añade después los detalles. Si no estás de acuerdo, dilo directamente. Al final, confirma por escrito los plazos y quién hace qué.",
    "stress": [
     "Bajo presión, {name} puede impacientarse e imponerse más, querer controlarlo todo, o usar su labia y su carácter para tapar las objeciones.",
     "También puede que {name} acepte aún más cosas a la vez y acabe con sobrecarga, igual que su equipo.",
     "Detrás de estas reacciones suelen estar las enormes ganas de {name} de que salga bien."
    ]
   },
   "IS": {
    "name": "Pavo real + Koala",
    "code": "Combinación IS",
    "one": "{name} trata a la gente con calidez y comprensión, y hace que quienes le rodean sientan que importan.",
    "core": [
     "{name} tiene a la vez el entusiasmo del Pavo real y la atención del Koala, y las dos cosas pesan más o menos igual.",
     "A {name} le importan las personas: disfruta de su compañía y le preocupa mucho cómo se sienten.",
     "A {name} se le da bien crear lazos y un ambiente cálido, y suele ser quien hace que el equipo se sienta seguro y a gusto.",
     "Su lado Pavo real ayuda a {name} a iniciar conversaciones y hacer amigos; su lado Koala hace que escuche y acompañe a largo plazo.",
     "Las relaciones de {name} no solo suelen ser muchas, también son profundas.",
     "Para {name}, llevarse bien y confiar unos en otros es el punto de partida para hacer bien las cosas."
    ],
    "good": [
     "Cae bien: es fácil acercarse a {name} y confiar, y quien le conoce pronto siente cercanía.",
     "Tiene empatía: {name} nota cómo se sienten y qué necesitan los demás, y muestra su apoyo en el momento oportuno.",
     "Busca acuerdos: entre opiniones distintas, {name} encuentra una forma que todos puedan aceptar.",
     "Crea buen ambiente: con {name} es fácil colaborar, y las personas nuevas se integran mejor."
    ],
    "comm": [
     "{name} habla con cercanía y suavidad, le gusta charlar y valora el diálogo de ida y vuelta.",
     "{name} suele preguntar a la otra persona cómo está antes de ir al tema, y se fija en si sus palabras pueden incomodarla.",
     "Cuando hay un conflicto, {name} prefiere calmar el ambiente antes que discutir quién tiene razón."
    ],
    "commTip": "Al hablar con {name}, pregunta primero cómo está y después ve al tema. Si tienes que hacer una crítica, hazla en privado y con suavidad, y di también lo que valoras.",
    "stress": [
     "Bajo presión, {name} puede preocuparse demasiado por lo que piensan los demás y seguir aguantando.",
     "Cuando se desanima, {name} quizá no lo diga y siga sonriendo por fuera. Con el tiempo puede sentir de pronto mucho cansancio y ganas de alejarse un poco de la gente.",
     "Detrás de estas reacciones suele estar la costumbre de {name} de cuidar siempre primero a los demás."
    ]
   },
   "SC": {
    "name": "Koala + Búho",
    "code": "Combinación SC",
    "one": "{name} trabaja con constancia, cuidado y fiabilidad: con {name} las cosas salen adelante.",
    "core": [
     "{name} tiene a la vez la serenidad del Koala y el cuidado del Búho, y las dos cosas pesan más o menos igual.",
     "{name} planifica su trabajo y avanza paso a paso. Le importa la calidad y también la armonía del equipo.",
     "{name} no busca ser el centro de atención, pero todos le encargan cosas con tranquilidad.",
     "Su lado Koala da a {name} paciencia y ganas de colaborar; su lado Búho le hace cuidar los detalles e insistir en hacerlo bien.",
     "{name} suele ser quien revisa en silencio en el equipo: quizá no hable primero, pero ve lo que otros pasaron por alto y lo termina paso a paso."
    ],
    "good": [
     "Estabilidad y confianza: la calidad del trabajo de {name} es constante y rara vez hay errores.",
     "Cuidado y método: {name} valora los procesos y los detalles, y planifica los pasos antes de empezar.",
     "Compromiso a largo plazo: {name} tiene paciencia para hacer bien una cosa y mantenerla en el tiempo.",
     "Cumple su palabra: {name} hace lo que promete, y la gente confía."
    ],
    "comm": [
     "{name} habla con calma y cuidado, y piensa bien antes de decir algo.",
     "A {name} le gusta saber de antemano de qué se va a hablar. Si tiene tiempo de prepararse, sus aportaciones suelen ser muy útiles.",
     "En grupos grandes o situaciones tensas, {name} suele observar primero y pocas veces habla en el momento."
    ],
    "commTip": "Avisa a {name} de los cambios con antelación, con una explicación clara y tiempo para prepararse. Si quieres su opinión, envíale las preguntas antes o pregúntale en privado.",
    "stress": [
     "Bajo presión, {name} puede encerrarse en sí y sentir ansiedad, y aferrarse aún más a la forma de siempre.",
     "También puede que {name} se guarde las preocupaciones, revise una y otra vez a solas y haga horas extra para arreglarlo.",
     "Detrás de estas reacciones suele estar el deseo de {name} de no fallar a nadie."
    ]
   },
   "CD": {
    "name": "Tigre + Búho",
    "code": "Combinación DC",
    "one": "{name} piensa con lógica y decide con firmeza: busca resultados rápidos y también correctos.",
    "core": [
     "{name} tiene a la vez el cuidado del Búho y la decisión del Tigre, y las dos cosas pesan más o menos igual.",
     "{name} valora los hechos y la lógica, y también le importan los resultados.",
     "{name} se exige mucho y exige mucho a los demás. Se le da bien analizar problemas e impulsar soluciones.",
     "Su lado Búho ayuda a {name} a pensar con claridad y profundidad; su lado Tigre le hace decidir y asumir responsabilidades.",
     "{name} no se queda en el análisis, ni actúa sin haberlo pensado bien.",
     "Ante un problema complicado, {name} suele ser quien lo desmonta con calma y dice: \"Hagámoslo así\"."
    ],
    "good": [
     "Lo piensa y lo hace: cuando termina el análisis, {name} lo lleva a la práctica.",
     "Exigencia alta: {name} pide calidad, y su trabajo resiste cualquier revisión.",
     "Objetividad: {name} se centra en los hechos y no se deja llevar fácilmente por emociones o relaciones personales.",
     "Resuelve problemas complejos: ante una dificultad, {name} la desmonta con calma y encuentra la clave."
    ],
    "comm": [
     "{name} habla de forma breve y lógica, señala los problemas directamente y explica sus razones.",
     "{name} prefiere las conversaciones con pruebas y conclusión, y tiene poca paciencia con las reuniones sin rumbo.",
     "Los comentarios de {name} suelen ser muy concretos, aunque no siempre piensa antes en cómo sentará oírlos."
    ],
    "commTip": "Al hablar con {name}, usa datos y lógica, y plantea directamente el problema y la solución. Puedes no estar de acuerdo, pero ten listos tus motivos.",
    "stress": [
     "Bajo presión, {name} puede criticar y exigir más, cargar con todo y no querer dejar nada en manos de otros.",
     "También puede que {name} suba aún más el listón y deje sin aire al equipo, y a sí también.",
     "Detrás de estas reacciones suele estar el fuerte sentido de la responsabilidad de {name} por el resultado."
    ]
   },
   "DS": {
    "name": "Tigre + Koala",
    "code": "Opuestos DS",
    "one": "{name} actúa con firmeza y con cariño, y sabe encontrar el equilibrio entre las metas y las personas.",
    "core": [
     "{name} tiene dos rasgos que apuntan en direcciones opuestas: la decisión del Tigre, centrada en resultados, y la paciencia del Koala, centrada en la armonía. Los dos se notan mucho.",
     "En la teoría DISC, estas dos tendencias están en lados opuestos: una impulsa las cosas y la otra acompaña con calma.",
     "Puede que {name} cambie de una a otra según la situación: con decisión y empuje en el trabajo, y con flexibilidad entre amigos o familia.",
     "También puede que {name} tenga metas muy firmes y, al mismo tiempo, cuide lo que siente cada persona en el camino.",
     "Cuando los dos rasgos se combinan bien, {name} sabe sacar las cosas adelante y además la gente quiere seguirle."
    ],
    "good": [
     "Metas y personas: {name} hace avanzar las cosas sin que nadie se sienta sacrificado.",
     "Firmeza sin dureza: {name} puede mantener su postura y a la vez conservar buenas relaciones.",
     "Se ajusta a la situación: decide cuando hace falta y cede cuando hace falta.",
     "Le creen y le siguen: los demás saben que {name} tiene un rumbo, y también que cuidará de ellos."
    ],
    "comm": [
     "{name} habla de forma directa o suave según la situación: con claridad cuando se trata de metas y decisiones, y más despacio y con más atención cuando hay sentimientos de por medio.",
     "{name} suele escuchar primero a todos, aunque muchas veces ya tiene una dirección en mente."
    ],
    "commTip": "Para entender a {name}, puedes preguntar directamente: \"¿Aquí te importa más el resultado o cómo se siente la gente?\". Normalmente {name} te responderá con sinceridad.",
    "stress": [
     "Bajo presión, {name} puede oscilar entre imponerse y ceder: en un momento quiere decidirlo todo, y al siguiente acepta cualquier cosa.",
     "También puede que {name} mantenga la calma por fuera mientras por dentro se irrita cada vez más.",
     "Detrás de estas reacciones suele estar el deseo de {name} de cuidar tanto la tarea como a cada persona."
    ]
   },
   "IC": {
    "name": "Pavo real + Búho",
    "code": "Opuestos IC",
    "one": "{name} tiene entusiasmo y rigor, y sabe explicar cosas complicadas de forma clara e interesante.",
    "core": [
     "{name} tiene dos rasgos que apuntan en direcciones opuestas: el entusiasmo abierto del Pavo real y la precisión cuidadosa del Búho. Los dos se notan mucho.",
     "En la teoría DISC, estas dos tendencias están en lados opuestos: una mira hacia fuera y se fija en las personas y el ambiente; la otra es más reservada y se fija en los hechos y la precisión.",
     "Puede que en el escenario {name} cautive al público y que, al prepararse, cuide hasta el último detalle.",
     "También puede que {name} sea puro ánimo con la gente de confianza y muy exigente con los detalles en el trabajo.",
     "Cuando los dos rasgos se combinan bien, {name} da vida a un contenido especializado, y la gente lo entiende y se lo cree."
    ],
    "good": [
     "Expresión y conocimiento: {name} hace que un contenido especializado sea fácil de entender e interesante.",
     "Creatividad con rigor: las ideas de {name} son frescas y además resisten una revisión.",
     "Se entiende con todo tipo de personas: {name} congenia con la gente entusiasta y también profundiza con la gente precisa.",
     "Convence con pruebas: los demás ven en {name} a alguien interesante y también creíble."
    ],
    "comm": [
     "{name} explica las cosas de forma viva e interesante, y las apoya en pruebas.",
     "A {name} le gusta compartir, pero antes se asegura de que el contenido es correcto. Si le preguntan por los detalles, normalmente sabe responder.",
     "En entornos nuevos {name} puede hablar menos, y mostrar su lado más animado cuando ya hay confianza."
    ],
    "commTip": "Al hablar con {name}, lleva ideas y también datos, porque valora las dos cosas. Al dar tu opinión, empieza por lo que te gusta y señala después, de forma concreta, qué se podría ajustar.",
    "stress": [
     "Bajo presión, {name} puede prepararse en exceso y corregir una y otra vez.",
     "Las emociones de {name} también pueden subir y bajar más: en un momento tiene toda la energía y al siguiente siente que no ha hecho bastante.",
     "Detrás de estas reacciones suele estar el deseo de {name} de brillar y acertar a la vez."
    ]
   },
   "CH": {
    "name": "Camaleón",
    "code": "Equilibrado",
    "one": "{name} cambia de estilo según la situación y encuentra en cualquier sitio una forma adecuada de actuar.",
    "core": [
     "En esta respuesta, las cuatro tendencias de {name} son muy parecidas, sin que ninguna destaque.",
     "Puede significar que {name} se ajusta a la situación y a las personas: decide cuando hay que decidir, anima cuando hace falta ánimo, tiene paciencia cuando otros necesitan apoyo y cuidado cuando se necesita precisión.",
     "Quizá cueste describir a {name} con una sola palabra: en el trabajo ven su método, sus amigos ven que es fácil hablar con {name} y su familia siente que puede contar con {name}.",
     "No tener una sola etiqueta no significa que a {name} le falte personalidad. Simplemente suele mirar primero la situación y elegir después lo más adecuado."
    ],
    "good": [
     "Se adapta: {name} encuentra una forma adecuada de actuar en entornos muy distintos.",
     "Entiende a personas distintas: a {name} le resulta fácil ver las cosas desde el punto de vista de los demás.",
     "Hace de puente: {name} ayuda a que personas con estilos diferentes se comuniquen y se pongan de acuerdo.",
     "Calma ante los cambios: cuando algo cambia, {name} prueba otra forma y sigue adelante."
    ],
    "comm": [
     "{name} ajusta su forma de hablar a cada persona: va al grano con la gente directa, charla con la entusiasta, baja el ritmo con quien necesita tiempo y habla de datos con quien valora las pruebas.",
     "{name} se comunica bien con la mayoría, y a menudo acuden a {name} para pedir consejo."
    ],
    "commTip": "Para saber lo que piensa de verdad {name}, pregúntale directamente: \"Si dependiera de ti, ¿qué harías?\". No lo deduzcas solo de cómo se adapta a los demás.",
    "stress": [
     "Bajo presión, {name} puede no saber cómo responder y dar vueltas entre varias formas de actuar.",
     "También puede que {name} ceda demasiado a lo que esperan los demás y olvide sus propias necesidades.",
     "Detrás de estas reacciones suele estar la costumbre de {name} de pensar en todos."
    ]
   }
  },
  "GAP": {
   "up": {
    "title": "Un lado tuyo que quizá no has notado",
    "tag": "Área ciega | Los demás lo ven, tú no",
    "D": [
     "Los demás notan lo rápido que haces avanzar las cosas",
     "Cuando una conversación se atasca, puede que seas quien da el primer paso, y todo empieza a moverse. Quizá para ti es algo normal, pero a los demás les hace pensar: \"contigo aquí, tenemos rumbo\".",
     "Haz memoria: ¿hubo algún momento en que tomé una decisión y gracias a eso las cosas avanzaron? ¿Cómo te sentiste?"
    ],
    "I": [
     "Contigo se está muy a gusto",
     "Inicias conversaciones, animas el ambiente y tienes muchas ideas, y hasta la gente más callada se atreve a hablar. Quizá crees que solo estabas charlando, pero puede que otros recuerden ese día como uno muy bueno.",
     "¿Hubo algún momento en que te sentiste especialmente bien conmigo? ¿Qué te hizo sentir a gusto ese día?"
    ],
    "S": [
     "Lo que haces en silencio se queda en el corazón de los demás",
     "Tienes paciencia, dejas que la gente termine de hablar y la acompañas cuando está mal. A ti puede parecerte lo normal, pero para los demás puede ser una enorme tranquilidad.",
     "¿Hubo algún momento en que mi compañía o mi ayuda te importó mucho? ¿Me cuentas qué pasaba entonces?"
    ],
    "C": [
     "Si te encargas tú, la gente se queda tranquila",
     "Trabajas con método, cuidas los detalles y revisas las cosas dos veces. Quizá crees que es solo una costumbre, pero puede que otros piensen en silencio: qué suerte contar contigo.",
     "¿Hubo algún momento en que mi costumbre de revisar hizo que todo saliera mejor? ¿Cómo ves mi forma de trabajar?"
    ]
   },
   "down": {
    "title": "Un lado tuyo que los demás ven menos",
    "tag": "Área oculta | Tú lo ves, los demás no",
    "D": [
     "Tienes muchas ideas, pero sueles dejar el protagonismo a otros",
     "Tienes opinión propia y ganas de actuar, pero en grupo quizá escuchas primero lo que dicen los demás. Esa consideración es algo bueno, aunque puede que no sepan que ya tienes ideas.",
     "¿Cómo me ves cuando tengo que tomar una decisión? ¿Cuándo te gustaría que dijera más directamente lo que pienso?",
     "Un consejo: de vez en cuando, di abiertamente lo que piensas. ¡Puede que a los demás se les ilumine la cara al oírte!"
    ],
    "I": [
     "Quizá guardas tu encanto para la gente de confianza",
     "Tienes calidez, energía y muchas ideas, pero con personas que aún no conoces bien quizá observas primero el ambiente, y los demás ven un lado tuyo más callado y tranquilo.",
     "¿Cuándo te parece que tengo más soltura y cuándo hablo menos? ¿Qué lado mío te gustaría ver más?",
     "Un consejo: de vez en cuando, muestra un poco más de ti. ¡Quizá los demás se lleven una grata sorpresa!"
    ],
    "S": [
     "Puede que tu cariño aún no les haya llegado",
     "Te importa mucho la gente que te rodea, y tienes paciencia y comprensión, pero quizá sueles guardarte ese cariño. Recuerdas en silencio lo que necesitan, y puede que no lo sepan.",
     "¿En qué notas normalmente que le importas a alguien? ¿Lo has sentido conmigo?",
     "Un consejo: de vez en cuando pregunta \"¿qué tal estás últimamente?\". Les alegrará saber que piensas en ellos."
    ],
    "C": [
     "Puede que los demás no vean el esfuerzo que pones",
     "Trabajas con método y rigor, y muchos detalles los revisas sin decir nada. Los demás quizá solo ven que todo salió bien, sin saber cuánto tiempo dedicaste a que nada fallara.",
     "¿Cómo ves mi forma de hacer las cosas? Si te contara que a menudo las reviso una y otra vez sin decirlo, ¿qué pensarías?",
     "Un consejo: de vez en cuando, cuenta lo que has hecho. Así entenderán mejor tu dedicación y tu cuidado."
    ]
   },
   "sameTitle": "En lo que coinciden tú y los demás",
   "sameTag": "Área abierta | Lo ves tú y lo ven los demás",
   "same": "La forma en que te ven puede ser muy parecida a cómo te ves tú. Esa coincidencia es poco común, y puede significar que entre tú y quienes te rodean hay sinceridad y confianza."
  },
  "SECT": {
   "core": "Rasgos principales de {name}",
   "good": "Puntos fuertes de {name}",
   "comm": "Cómo se comunica {name}",
   "commTipTitle": "Consejos para hablar con {name}",
   "stress": "{name} bajo presión"
  },
  "FEATURE": {
   "D": "decidido y directo",
   "I": "entusiasta y cercano",
   "S": "sereno y atento",
   "C": "cuidadoso y preciso"
  }
 }
};
