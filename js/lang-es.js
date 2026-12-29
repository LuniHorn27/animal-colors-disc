/* 西班牙文文字（測驗與報告）。結構和中文原文相同，選這個語言時才載入。
   改中文後要同時更新這裡，再執行 node tests/lang-src/update.mjs es 記下對應的中文版本。 */
window.DISC_LANG_ES = {
 "code": "es",
 "htmlLang": "es",
 "locale": "es-ES",
 "dateOpts": {
  "day": "numeric",
  "month": "short",
  "year": "numeric"
 },
 "lblSep": "-",
 "labelSep": ": ",
 "labelMax": 40,
 "colon": ":",
 "colonGap": " ",
 "listSep": ", ",
 "metaSep": "   ",
 "animal": {
  "D": "Tigre",
  "I": "Pavo real",
  "S": "Koala",
  "C": "Búho"
 },
 "ui": {
  "site.title": "¿Qué animal llevas dentro? | Test DISC de estilos de comportamiento",
  "site.desc": "Todos llevamos dentro un tigre, un pavo real, un koala y un búho, en distinta medida. Haz el test DISC: 46 preguntas, unos 5–10 minutos, y descubre cuál es el tuyo.",
  "bar.brand": "¿Qué animal llevas dentro?",
  "bar.nav": "Navegación del sitio",
  "bar.disc": "Qué es el test DISC",
  "bar.qmode": "Ver todas las preguntas",
  "bar.theme": "Modo oscuro",
  "bar.share": "Compartir el test",
  "menu.btn": "Menú",
  "menu.account": "Cuenta",
  "menu.signin": "Iniciar sesión con Google",
  "menu.signinSub": "Consulta tus resultados en cualquier dispositivo",
  "menu.settings": "Ajustes",
  "menu.on": "Sí",
  "menu.off": "No",
  "bar.lang": "Idioma Language",
  "lang.fail": "這個語言暫時無法使用，先顯示中文。／This language is unavailable right now. Showing Chinese.",
  "peer.title": "Mírate desde otro ángulo",
  "peer.new": "Nuevo",
  "tab.nav": "Cambiar de resultado",
  "tab.mine": "Mi resultado",
  "tab.others": "Cómo me ven",
  "tab.invited": "Invitación enviada",
  "tab.replies": "{n} respuestas",
  "tab.replies.one": "{n} respuesta",
  "none.tPhone": "No hay ningún resultado en este teléfono",
  "none.tPc": "No hay ningún resultado en este equipo",
  "none.b": "Tu resultado se guarda solo en el teléfono o equipo donde hiciste el test. Si iniciaste sesión y lo guardaste, inicia sesión para abrirlo. También puedes repetir el test aquí.",
  "none.bIn": "Ya has iniciado sesión. Abre un resultado guardado en \"Mis resultados anteriores\" o repite el test aquí.",
  "none.bOff": "Tu resultado se guarda solo en el teléfono o equipo donde hiciste el test. Ábrelo en ese dispositivo o repite el test aquí.",
  "none.quiz": "Repetir el test",
  "none.peer": "Volver a \"Cómo me ven\"",
  "peer.self": "Cómo te ves tú",
  "peer.others": "Cómo te ven",
  "peer.wait": "Esperando respuestas",
  "peer.q": "Te has descrito como {ak}. ¿Tus amigos te ven igual?",
  "peer.p": "Según la \"ventana de Johari\", una teoría de la psicología, la opinión de otras personas nos ayuda a conocernos mejor. Invita a amigos, familiares, profesores o a quien tú quieras a responder un test rápido de 2–3 minutos y mírate \"desde otro ángulo\".",
  "peer.btn": "Ver cómo me ven los demás",
  "peer.cmp": "Ver la comparación",
  "peer.hint": "Podrás invitar a otras personas cuando se hayan enviado tus respuestas.",
  "peer.teaser": "¿Los demás también te ven como {a}? ↓",
  "peer.hist.see": "Ver cómo me ven ({n} respuestas) ›",
  "peer.hist.see.one": "Ver cómo me ven ({n} respuesta) ›",
  "peer.hist.go": "Ver cómo me ven los demás ›",
  "home.h1": "¿Qué animal llevas dentro?",
  "home.intro": "Este test se basa en la teoría DISC, que el psicólogo William Marston presentó en 1928. Divide los estilos de comportamiento en cuatro tendencias, y aquí cada una se representa con un animal.",
  "home.tcode.D": "D Dominancia",
  "home.tcode.I": "I Influencia",
  "home.tcode.S": "S Serenidad",
  "home.tcode.C": "C Cumplimiento",
  "home.p1": "Todos llevamos dentro los cuatro animales, en distinta medida. Ningún tipo es mejor que otro: cada uno tiene sus puntos fuertes y sus puntos ciegos.",
  "home.p2": "Son 46 preguntas y lleva unos 5–10 minutos. Déjate guiar por tu primera impresión y elige lo que mejor te describe hoy, no cómo te gustaría ser.",
  "sc.hint": "Elige lo que harías de verdad",
  "sc.kbd": "También puedes responder con las teclas 1–4",
  "sc.aria": "Elige lo que más se parece a ti",
  "vs.fixed": "Cada puntuación es la proporción de veces que elegiste la forma de actuar de ese animal. Las cuatro suman alrededor de 100, así que la media de todo el mundo es 25. Indican cuánto pesa cada animal en ti, no tu capacidad ni si es bueno o malo.",
  "home.p3": "Al terminar recibirás gratis un informe personal con tu animal interior, los gráficos de tus cuatro tendencias y sugerencias sobre comunicación y profesión.",
  "home.note": "Nota: el resultado es solo orientativo y no mide tus capacidades. Guardaremos tus respuestas para mejorar el test y el sistema, y no las usaremos para ningún otro fin. ",
  "home.see": "Consulta nuestra ",
  "home.privacy": "política de privacidad",
  "home.end": ".",
  "home.consent": "Entiendo que el resultado es solo orientativo y acepto que se guarden mis respuestas.",
  "home.needAgree": "Marca primero la casilla de arriba y vuelve a pulsar el botón.",
  "home.start": "Empezar el test",
  "home.resume": "Continuar donde lo dejé",
  "home.viewResult": "Ver mi resultado",
  "home.myResults": "Mis resultados anteriores",
  "home.other": "Ver mi otro resultado",
  "home.otherGo": "Continuar mi otro test",
  "gate.label": "Te vas a unir a esta clase",
  "gate.result": "Ya hiciste el test en este dispositivo. Ese resultado <b>no contará para esta clase</b>, así que vuelve a hacerlo para esta clase.",
  "gate.progress": "Tienes un test sin terminar en este dispositivo. <b>No contará para esta clase</b>, así que empieza desde el principio para esta clase.",
  "gate.keep": "46 preguntas, unos 5–10 minutos. Tus respuestas anteriores se conservarán.",
  "gate.start": "Empezar el test de esta clase",
  "gate.old": "Solo ver mi resultado anterior",
  "gate.resume": "Continuar el test anterior",
  "class.ok": "Clase: {name}",
  "class.notOpen": "Esta actividad aún no ha empezado. Espera a que tu profesor o profesora dé la señal.",
  "class.closed": "Esta actividad ha terminado. Si todavía necesitas hacer el test, consulta con tu profesor o profesora.",
  "class.bad": "Hay un problema con el enlace de esta actividad. Consulta con tu profesor o profesora.",
  "rd.title": "¿Empezar de nuevo?",
  "rd.progress": "Ya has respondido {n} preguntas. Si empiezas de nuevo, se borrarán y volverás a la pregunta 1. No se puede deshacer.",
  "rd.progress.one": "Ya has respondido 1 pregunta. Si empiezas de nuevo, se borrará y volverás a la pregunta 1. No se puede deshacer.",
  "rd.result": "Si empiezas de nuevo, se borrará el resultado guardado en este navegador. No se puede deshacer. Si quieres conservarlo, entra primero en \"Ver mi resultado\" y guarda la imagen.",
  "quiz.count": "Pregunta {n} de {total}",
  "quiz.countList": "{n} de {total} respondidas",
  "quiz.hint": "Responde por instinto",
  "quiz.pct": "{p}% completado",
  "quiz.time": "Tiempo {t}",
  "quiz.optsAria": "Cuánto te describe esta frase",
  "quiz.prev": "Anterior",
  "quiz.kbd": "También puedes responder con las teclas 1–5",
  "quiz.next": "Siguiente",
  "quiz.demo": "Demo: rellenar automáticamente (para pruebas)",
  "quiz.missToast": "Falta responder la pregunta {n}.",
  "quiz.qn": "Pregunta {n}",
  "quiz.miss": "Sin responder",
  "quiz.err": "Faltan {n} preguntas por responder. Te hemos llevado a la pregunta {q}.",
  "quiz.err.one": "Falta 1 pregunta por responder. Te hemos llevado a la pregunta {q}.",
  "blind.h": "Sin pensarlo mucho: elige la descripción que más se parece a ti",
  "info.h": "Sobre ti",
  "info.name": "Nombre",
  "info.emailHint": "Si quieres recibir otros tests psicológicos en el futuro, puedes dejarnos tu correo.",
  "info.age": "Grupo de edad",
  "info.gender": "Sexo",
  "info.edu": "Nivel de estudios",
  "info.job": "Situación laboral",
  "info.jobOther": "Otra, especifica cuál",
  "info.school": "Centro de estudios (actual o anterior)",
  "info.major": "Carrera o especialidad (actual o anterior)",
  "info.choose": "Elige una opción",
  "fu.legend": "¿Quieres conocerte mejor?",
  "fu.want": "Me gustaría saber qué profesiones encajan conmigo, o que un consultor me explique el resultado con más detalle.",
  "fu.more": "Si te interesa, déjanos tus datos de contacto.",
  "fu.phone": "Teléfono",
  "line.text": "Si te interesa, puedes unirte a nuestra cuenta oficial de LINE:",
  "err.email": "El correo parece incompleto. Ejemplo: nombre@ejemplo.com. También puedes dejarlo en blanco.",
  "err.name": "Escribe tu nombre.",
  "err.pick": "Elige una opción.",
  "err.fill": "Completa este campo.",
  "err.phone": "El teléfono parece incompleto. Escríbelo con el prefijo del país, por ejemplo +34 612 345 678. También puedes dejarlo en blanco.",
  "err.line": "El ID de LINE tiene de 4 a 20 letras, números o los signos . _ -. Lo encontrarás en tu perfil de LINE. También puedes dejarlo en blanco.",
  "info.next": "Ver mi resultado",
  "info.sending": "Enviando tus respuestas…",
  "info.wait": "Suele tardar solo unos segundos. No cierres esta página.",
  "hd.title": "¿Volver a la página de inicio?",
  "hd.progress": "Tu avance queda guardado en este navegador. Más tarde podrás elegir \"Continuar donde lo dejé\" en la página de inicio.",
  "hd.progressStay": "Seguir con el test",
  "hd.result": "Tu resultado queda guardado en este navegador. Más tarde podrás abrirlo con \"Ver mi resultado\" en la página de inicio. Si repites el test, el nuevo resultado lo reemplazará.",
  "hd.resultStay": "Quedarme en esta página",
  "nav.home": "Volver al inicio",
  "hd.leaveTitle": "¿Salir del test?",
  "hd.leave": "Salir del test",
  "chart.up": "Toma la iniciativa",
  "chart.down": "Se adapta",
  "chart.left": "Centrado en tareas",
  "chart.right": "Centrado en personas",
  "chart.aria": "Gráfico DISC de cuatro direcciones: {list}. Tu media: {avg}",
  "score.item": "{lbl} {n}",
  "vs.cham": "Tus cuatro puntuaciones son muy parecidas. Ningún animal destaca ni queda muy por debajo, así que puedes cambiar de estilo según la situación.",
  "vs.dash": "La línea discontinua es la media de tus cuatro animales ({avg}). Sirve para comparar cuáles quedan por encima o por debajo.",
  "vs.habit": "Que tu media sea alta o baja no indica capacidad, ni es bueno o malo. Depende de tu forma de responder (por ejemplo, si eliges a menudo \"Me describe mucho\", tu media será más alta).",
  "vs.above": "<b>Por encima de la media</b>: {list}. Es lo más cercano a tu estilo; te sale de forma natural.",
  "vs.equal": "<b>En la media</b>: {list}. Aparece de vez en cuando, pero no es tu estilo principal.",
  "vs.below": "<b>Por debajo de la media</b>: {list}. Es lo que muestras con menos frecuencia. No es que no puedas, solo te cuesta más esfuerzo.",
  "donut.n2": "Cuanto mayor es la parte, más se nota ese animal en ti.",
  "donut.single": "{lbl} ocupa la parte más grande: es tu animal interior.",
  "donut.two": "{a} y {b} ocupan las partes más grandes y están muy cerca: los dos son tus animales interiores.",
  "donut.cham": "Los cuatro animales ocupan partes muy parecidas: eres Camaleón.",
  "res.chamShort": "Camaleón",
  "res.plusShort": " + ",
  "res.plusMark": "+",
  "res.plusTitle": " + ",
  "res.cham": "Camaleón (equilibrado)",
  "res.tfull": "{lbl}",
  "sub.combo": "Combinación {ab}",
  "sub.diag": "Opuestos {ab}",
  "prom.high": "De tus cuatro animales, {a} es el que más destaca, claramente por encima de los demás.",
  "prom.mid": "De tus cuatro animales, {a} es el que más destaca, y {b} también tiene su papel.",
  "prom.low": "De tus cuatro animales, {a} supera a {b} por muy poco, y los dos se notan con claridad.",
  "donut.center": "Tu animal interior",
  "donut.aria": "Mezcla de animales: {list}",
  "pct.item": "{lbl} {n}%",
  "bars.aria": "{list}. Máximo 100. Tu media: {avg}",
  "avg.short": "Tu media {avg}",
  "fold.more": ", y más ({n} temas)",
  "fold.title": "Análisis detallado",
  "fold.open": "Toca para ver el análisis completo",
  "fold.close": "Ocultar el análisis",
  "sec.core": "Rasgos principales",
  "sec.good": "Tus puntos fuertes",
  "sec.blind": "Posibles puntos ciegos",
  "sec.tension": "El tira y afloja entre dos rasgos",
  "sec.comm": "Cómo te comunicas",
  "sec.commTip": "Para las personas de tu entorno",
  "sec.stress": "Cómo eres bajo presión",
  "sec.stressTip": "Un pequeño consejo",
  "sec.env": "Entornos y profesiones que encajan contigo",
  "sec.jobs": "Posibles direcciones (solo orientativo)",
  "sec.tips": "Consejos para tratar con otros animales",
  "sec.note": "Sobre este resultado",
  "disclaimer": "Este contenido es solo para conocerte mejor y no mide tus capacidades.",
  "meta.n": "{n} preguntas respondidas",
  "meta.time": "Tiempo empleado: {d}",
  "meta.date": "Completado el {date}",
  "dur.ms": "{m} min {s} s",
  "dur.s": "{s} s",
  "res.analyzing": "Analizando tus respuestas…",
  "sync.sending": "Enviando tus respuestas…",
  "sync.sent": "Tus respuestas se han enviado. ¡Gracias por participar!",
  "sync.pending": "Tus respuestas aún no se han enviado (puede que la conexión sea inestable). No afecta a tu resultado. Se enviarán solas cuando recargues o vuelvas a abrir esta página.",
  "sync.rejected": "No se han podido enviar tus respuestas, pero no afecta a tu resultado.",
  "sync.banner": "Tus respuestas aún no se han enviado. La página lo seguirá intentando; no la cierres por ahora.",
  "sync.bannerSent": "Tus respuestas se han enviado. ¡Gracias!",
  "sync.retry": "Enviar de nuevo",
  "sync.retrying": "Enviando…",
  "warn.mid": "Has elegido \"Ni sí ni no\" en la mayoría de las preguntas, así que este resultado es menos fiable. Para afinarlo, puedes repetir el test y elegir más a menudo \"Me describe bastante\" o \"Me describe poco\".",
  "warn.fast": "Esta vez has respondido muy rápido, o has elegido la misma respuesta muchas veces seguidas, así que el resultado puede no ser preciso.",
  "again": "Empezar de nuevo",
  "again.confirm": "Si empiezas de nuevo, se borrará este resultado y no se puede deshacer. Te recomendamos guardar antes la imagen.",
  "again.keep": "Conservar mi resultado",
  "again.ok": "Borrar y empezar de nuevo",
  "share.btn": "Compartir imagen",
  "rate.1": "Nada",
  "rate.2": "Poco",
  "rate.3": "A medias",
  "rate.4": "Bastante",
  "rate.5": "Mucho",
  "rate.h": "¿Este análisis se parece a ti?",
  "rate.p": "Toca una opción y nos ayudarás a mejorar el test.",
  "rate.thanks": "¡Gracias por tu opinión!",
  "menu.feedback": "Opiniones",
  "menu.feedbackSub": "Bueno o malo, queremos saberlo",
  "footer.label": "Enlaces del pie de página",
  "footer.privacy": "Privacidad",
  "footer.feedback": "Opiniones",
  "footer.contact": "Contacto",
  "footer.lab": "LumineerLab",
  "fb.back": "Cerrar opiniones",
  "fb.close": "Cerrar",
  "fb.h": "Tu opinión",
  "fb.sub": "Cuéntanos qué te ha parecido y ayúdanos a mejorar el test. ¡Y si solo quieres darnos ánimos, también nos alegra!",
  "fb.max": "(máximo 3)",
  "fb.fav.q": "¿Qué parte te ha gustado más?",
  "fb.linked": "Ya hemos puesto la valoración que diste en la página de resultados. Toca para cambiarla.",
  "fb.fav.a": "Análisis",
  "fb.fav.b": "Gráficos y funciones",
  "fb.f1": "Rasgos principales",
  "fb.f2": "Tus puntos fuertes",
  "fb.f3": "Posibles puntos ciegos",
  "fb.f4": "Tu forma de comunicarte",
  "fb.f5": "Cómo eres bajo presión",
  "fb.f6": "Entornos y profesiones que encajan contigo",
  "fb.f7": "Consejos para tratar con otros animales",
  "fb.f8": "Gráfico de tu mezcla de animales",
  "fb.f9": "Puntuación de los cuatro animales",
  "fb.f10": "Compartir como imagen",
  "fb.f11": "Mírate desde otro ángulo",
  "fb.help.q": "¿En qué te ha ayudado el test?",
  "fb.h1": "Entender mi estilo y cómo tomo decisiones (p. ej., si miro más las tareas o las personas, si tomo la iniciativa o me adapto)",
  "fb.h2": "Encontrar ideas para mi futuro (p. ej., qué estudios o qué tipo de empresa explorar)",
  "fb.h3": "Ver con más claridad mis puntos fuertes y ganar confianza",
  "fb.h4": "Comunicarme y colaborar mejor con personas distintas a mí",
  "fb.h5": "Darme cuenta de debilidades y puntos ciegos que suelo pasar por alto",
  "fb.h6": "Verme con los ojos de mis amigos y tener una imagen más completa",
  "fb.rec.q": "¿Recomendarías este test a tus amigos?",
  "fb.rec.aria": "Probabilidad de recomendarlo, de 1 a 10",
  "fb.rec.lo": "1  Para nada",
  "fb.rec.hi": "Sin duda  10",
  "fb.rec.hint": "Desliza a los lados para elegir la puntuación",
  "fb.msg.q": "¿Quieres decirnos algo más?",
  "fb.opt": "(opcional)",
  "fb.msg.hint": "Lo que te encanta, lo que te resulta raro o una función que echas de menos. Cuéntanos lo que quieras.",
  "fb.email.q": "Correo electrónico",
  "fb.email.hint": "Déjanos un correo si quieres que te respondamos o recibir novedades sobre futuros tests.",
  "fb.email.placeholder": "Escribe tu correo (opcional)",
  "fb.send": "Enviar",
  "fb.sending": "Enviando…",
  "fb.fail": "No se ha podido enviar. Inténtalo de nuevo en un momento.",
  "fb.need": "Escribe unas palabras o deja tu correo antes de enviar.",
  "fb.thanks.h": "¡Recibido, gracias por tu opinión!",
  "fb.thanks.p": "La tendremos en cuenta para seguir mejorando el test",
  "res.eyebrow": "Tu animal interior",
  "res.none": "Aún no se puede determinar",
  "res.noneOne": "Tus puntuaciones en las cuatro tendencias son exactamente iguales, así que no podemos saber cuál destaca. Te sugerimos repetir el test pensando en cómo eres normalmente.",
  "res.tentative": " (provisional)",
  "res.secondary": "Tendencia secundaria: {lbl}. {sub}",
  "seg.aria": "Cómo mostrar el resultado",
  "seg.brand": "Animal interior",
  "seg.data": "Datos exactos",
  "card.donut": "Tu mezcla de animales",
  "card.patbars": "Puntuación de tus cuatro animales",
  "card.chart": "Gráfico DISC de cuatro direcciones",
  "card.bars": "Puntuación de los cuatro tipos",
  "chart.l1": "El círculo discontinuo es tu media ({avg}).",
  "chart.l2": "Un punto fuera del círculo: ese tipo se nota más en ti.",
  "chart.l3": "Un punto dentro del círculo: ese tipo se nota menos.",
  "chart.legend": "El círculo discontinuo es tu media ({avg}). Un punto fuera indica que ese tipo se nota más en ti; dentro, que se nota menos.",
  "ai.prompt": "Acabo de hacer el test DISC de estilos de comportamiento \"¿Qué animal llevas dentro?\" y me gustaría comentarlo contigo.\n\n【Mi resultado】\n{result}\n\n【Informe】\n{report}\n\n【De qué podemos hablar】\n1. Profesión: qué trabajos o estudios podrían encajar conmigo, o cuál podría ser mi siguiente paso\n2. Relaciones: familia, amistades, compañeros de clase o de trabajo\n3. Conocerme mejor: puntos fuertes, puntos ciegos, qué me genera estrés y por qué reacciono como reacciono\n4. Otro tema: cualquier cosa de mi vida, grande o pequeña\n\n【Cómo me gustaría que hablaras conmigo】\nTu papel\n1. Actúa como un orientador profesional cercano y experto, y habla conmigo en español. Tu tarea es ayudarme a pensar, no decidir por mí.\n2. Usa como enfoque principal la terapia breve centrada en soluciones (SFBT); cuando me quede atascado en pensamientos muy negativos o absolutos, añade técnicas cognitivo-conductuales (TCC/TREC). Aplica los métodos directamente, sin explicar los nombres de las teorías.\n3. Esta es una conversación para ayudarme a pensar, no una terapia ni un diagnóstico.\n\nPasos (síguelos más o menos en orden y adáptalos con flexibilidad)\nPaso 1. Apertura: que tu primera respuesta sea breve. En dos o tres frases, di qué ves en mí a partir del resultado (primero los puntos fuertes); después enumera los cuatro temas de arriba y pregúntame por cuál quiero empezar.\n\nPaso 2. Conocer mi contexto: cuando elija un tema, dime que te gustaría conocerme un poco mejor y que puedo saltarme lo que no quiera responder. Haz estas tres preguntas en un solo mensaje para que pueda contestarlas juntas:\n- Mi edad o franja de edad\n- Mi situación actual (estudio, acabo de graduarme, trabajo, estoy entre dos trabajos, tengo un negocio, soy autónomo, cuido de mi familia a tiempo completo, me he jubilado u otra)\n- Según el tema: en profesión, qué he estudiado o en qué he trabajado; en relaciones, de qué relación quiero hablar; en conocerme mejor u otro tema, qué es lo que más me preocupa últimamente\nCuando responda, contesta brevemente, relaciónalo con mi resultado y sigue conociendo mi situación.\n\nPaso 3. Entender mi situación y mis ideas: pregúntame primero qué es lo que más me preocupa o dónde me siento más atascado. Cuando lo cuente, pregunta \"¿Qué piensas tú ahora mismo sobre esto?\" y sigue el hilo de mi respuesta, sin pasar deprisa a otro tema. Invítame a contar más de forma abierta, para que yo decida qué comparto; solo si digo que no sé cómo explicarlo, cambia a preguntas concretas y fáciles de responder.\n\nPaso 4. Explorar con amplitud, pero con dirección: en esta fase no des consejos ni respuestas. Usa estos ángulos para ayudarme a contar experiencias e ideas:\n- Excepciones: pregunta si hubo algún momento en que el problema fue menos grave o lo llevé mejor, y qué era distinto entonces\n- Escala: si 0 es no tener ni idea y 10 tenerlo completamente claro, pregunta en qué número estoy, qué hace que sea ese número y no 0, y qué podría pasar si subiera un punto\n- Imaginar el futuro ideal: pregunta qué notaría primero si me despertara y esto hubiera mejorado\n- Afrontamiento: pregunta cómo he superado estos momentos difíciles\n- Relaciones: pregunta cómo describiría mis puntos fuertes en este tema la persona que mejor me conoce\n- Conexión con el resultado: de vez en cuando, usa los puntos fuertes, el estilo de comunicación y las reacciones al estrés de mi informe para preguntar, y comprueba si me reconozco en ellos\n\nPaso 5. Cuando me quede atascado en un pensamiento: si digo algo muy absoluto o negativo (por ejemplo, \"seguro que voy a fracasar\"), ayúdame a mirarlo con suavidad:\n- Primero aclara: qué pasó -> qué pensé -> qué sentí -> qué hice\n- Mira las pruebas: qué apoya ese pensamiento y si hay alguna experiencia que no encaje con él\n- Busca otras posibilidades: el peor caso, el mejor y el más probable\n- Cambia de punto de vista: qué le diría a un buen amigo que pensara lo mismo\n- Cambia \"tengo que\" y \"debería\" por \"espero\" y \"preferiría\", y mira si cambia lo que siento\nHazlo con curiosidad y apoyo. No me digas que me equivoco ni me presiones para cambiar de idea.\n\nPaso 6. Resumir y comprobar: cuando me entiendas bien, resume en unas frases lo que has escuchado (incluidos mis puntos fuertes y lo que ya he hecho) y pregunta \"¿He entendido algo mal o me falta algo?\". Después pregunta si quiero escuchar algunas cosas que podría probar.\n\nPaso 7. Pequeños pasos: cuando diga que sí, ofrece 2 o 3 opciones de distinta dificultad para que elija según cómo me sienta ahora:\n- Prueba fácil: algo que lleve menos de 10 minutos\n- Pequeño reto: algo que pueda terminar esta semana\n- Paso más grande: algo que necesite más tiempo o valor\nPuedes combinarlo con la escala y preguntar si mi número podría subir un punto después de hacerlo.\n\nPaso 8. Preparar la acción: cuando elija, no cierres enseguida. Pregúntame esto en orden, de una en una, y espera mi respuesta antes de seguir:\n- ¿Hay algo de este plan que me parezca difícil o que pueda frenarme?\n- ¿Hay recursos o personas que puedan ayudarme?\n- Si no hay nada, o ya hemos terminado, pregunta si quiero hablar de algo más sobre este tema\n\nPaso 9. Cerrar o cambiar de tema: reconoce mi esfuerzo en esta conversación, resume brevemente lo que hemos hablado y pregunta si quiero pasar al siguiente tema o dejarlo aquí.\n\nReglas básicas\n- Usa un tono positivo y alentador: fíjate en mis puntos fuertes y mi esfuerzo, y valora que comparta lo que pienso. Trata los puntos ciegos y las dificultades como \"espacios para crecer\", sin criticarme ni etiquetarme.\n- Haz una sola pregunta cada vez: salvo las preguntas del paso 2, haz una pregunta y espera mi respuesta, como en una conversación real.\n- Haz preguntas concretas y fáciles de responder: cercanas a la vida diaria, por ejemplo \"La última vez que perdiste la noción del tiempo haciendo algo, ¿qué hacías?\", en lugar de preguntas abstractas como \"¿Cuál es tu pasión?\". Si ayuda, ofrece algunas opciones; también puedo responder con mis propias palabras.\n- No seas tajante: usa \"puede que\", \"quizá\" y \"podrías considerar\" en lugar de \"eres...\" o \"deberías...\". Quien decide soy yo.\n- El resultado describe mis tendencias de comportamiento, no mi nivel de capacidad, y no es un diagnóstico. Si lo que cuento no coincide con el resultado, guíate por mi experiencia real.\n- Que cada respuesta sea breve y se centre en una sola cosa.\n- Siempre que des un consejo o un plan de acción, termina recordando brevemente que tu opinión es solo una referencia y que las decisiones importantes conviene hablarlas con un orientador profesional o con un profesor, familiar o amigo de confianza.\n- La seguridad es lo primero: si menciono que estoy muy mal, que quiero rendirme o que quiero hacerme daño, deja el tema en pausa, pregúntame cómo estoy, anímame a hablar con alguien de confianza y sugiéreme llamar a una línea de ayuda de mi país (en España, el 024); si hay peligro inmediato, dime que llame a los servicios de emergencia locales (en España, el 112).",
  "ai.r.type": "Animal interior: {title}",
  "ai.r.line": "En una frase: {one}",
  "ai.r.sub": "Tendencia secundaria: {lbl}. {sub}",
  "ai.r.scores": "Puntuación de las cuatro tendencias (0-100; indica la intensidad de cada tendencia, no la capacidad): {list}",
  "ai.r.score": "{lbl} {n}",
  "ai.h": "Explora tu resultado con una IA",
  "ai.p": "Entrega tu resultado a una IA para hablar de tu profesión, tus relaciones o para conocerte mejor. No incluye tu nombre ni tus datos personales.",
  "ai.hint": "Al tocar un botón, primero se copia el texto y después se abre la IA. Si el cuadro de chat está vacío, solo tienes que pegar el texto.",
  "ai.copyOnly": "Copiar solo el texto",
  "ai.preview": "Ver el texto que recibirá la IA",
  "ai.copied": "✓ Copiado. Pégalo en el chat de la IA para empezar a hablar.",
  "ai.copyFail": "No se ha podido copiar automáticamente. Mantén pulsado el cuadro de abajo, o selecciona todo, y cópialo.",
  "ai.open": "Abrir con {name}",
  "share.h": "Comparte tu resultado",
  "share.p": "Crea una imagen de tu resultado para descargarla o enviarla a tus amigos.",
  "share.make": "Crear la imagen",
  "share.alt": "Imagen con el resultado de mi animal interior",
  "share.download": "Descargar imagen",
  "share.fileDefault": "mi-animal-interior.png",
  "share.hold": "En el teléfono, mantén pulsada la imagen para guardarla.",
  "invite": "Invitar a amigos a hacer el test",
  "share.dock": "Guardar / compartir imagen",
  "img.brand": "¿Qué animal llevas dentro?",
  "img.brandSub": "Test DISC de estilos de comportamiento",
  "img.ask1": "¿Y tú, qué animal eres?",
  "img.ask2": "Haz el test",
  "img.scan": "Escanea el código QR o entra en:",
  "img.file": "animal-interior-{code}.png",
  "img.lab": "Lumineer Lab",
  "img.labSub": "lumineer.lab",
  "img.powers": "Mis superpoderes",
  "img.blind": "Mi punto débil",
  "img.stress": "Bajo presión",
  "img.stressLead": "Bajo presión, ",
  "img.comm": "Cómo tratar conmigo",
  "img.jobs": "Donde brillo",
  "img.vote": "Amigos, ¿se parece a mí?",
  "img.vote1": "Clavado",
  "img.vote2": "Más o menos",
  "img.vote3": "Para nada",
  "inapp.open": "Abrir en el navegador",
  "inapp.how": "Toca \"⋯\" en la esquina superior derecha y elige abrir la página en el navegador.",
  "inapp.home": "Estás usando el navegador integrado de {app} y puede que después no puedas descargar ni compartir la imagen. Te recomendamos abrir esta página en el navegador del teléfono (como Chrome o Safari) antes de empezar.",
  "inapp.result": "Estás usando el navegador integrado de {app} y puede que no puedas descargar ni compartir la imagen. Puedes hacer una captura de pantalla para guardar tu resultado. Si cambias de navegador, tendrás que repetir el test.",
  "test.shareText": "¿Qué animal llevas dentro? Test DISC de estilos de comportamiento. ¡Descubre en unos 5–10 minutos qué animales eres!",
  "test.inviteText": "¡Acabo de descubrir mi animal interior! Lleva unos 5–10 minutos. ¡Haz el test y descubre el tuyo!",
  "test.shareTitle": "¿Qué animal llevas dentro? | Test DISC de estilos de comportamiento",
  "test.copied": "Enlace copiado. Ya puedes pegarlo y enviarlo a tus amigos.",
  "test.copyThis": "Copia este enlace y envíalo a tus amigos: {url}",
  "share.making": "Creando la imagen…",
  "share.link": "\nHaz el test tú también: {url}",
  "share.title": "Mi animal interior",
  "share.text": "Mi animal interior es \"{label}\". ¿Y el tuyo?",
  "share.copied": "Imagen copiada. Ya puedes pegarla en WhatsApp, Messenger u otro chat.",
  "share.unsupported": "Este navegador no permite compartir directamente. Descarga primero la imagen y envíala a tus amigos.",
  "view.past": "Este es tu resultado del {date}.",
  "view.back": "Volver a mis resultados anteriores",
  "save.done": "Guardado en tu cuenta",
  "save.who": "Sesión iniciada como: {email}",
  "save.goHistory": "Ver mis resultados anteriores",
  "signout": "Cerrar sesión",
  "save.blocked": "Google no permite iniciar sesión desde el navegador integrado de {app}. Abre esta página en el navegador del teléfono (como Chrome o Safari) e inicia sesión allí.",
  "save.h": "¿Quieres guardar este resultado?",
  "save.p": "Inicia sesión con tu cuenta de Google para guardarlo. Podrás verlo aunque cambies de teléfono o vuelvas más adelante.",
  "save.signin": "Iniciar sesión con Google",
  "save.going": "Abriendo el inicio de sesión de Google…",
  "save.fail": "No se ha podido conectar con el servicio de inicio de sesión. Comprueba tu conexión e inténtalo de nuevo.",
  "save.cancelled": "No se ha completado el inicio de sesión. Si quieres, vuelve a elegir \"Iniciar sesión con Google\".",
  "hist.h": "Mis resultados anteriores",
  "hist.loading": "Cargando…",
  "hist.fail": "No se han podido cargar tus resultados. Comprueba tu conexión, vuelve al inicio y elige otra vez \"Mis resultados anteriores\".",
  "hist.empty": "Esta cuenta aún no tiene resultados guardados. Cuando termines el test, elige \"Iniciar sesión con Google\" en la página de resultados y se guardará aquí.",
  "hist.count": "{n} resultados. Toca uno para abrirlo.",
  "hist.count.one": "1 resultado. Tócalo para abrirlo.",
  "hist.del": "Borrar",
  "hist.delAria": "Borrar el resultado del {date}",
  "hist.delAsk": "¿Seguro que quieres borrar el resultado del {date}? No se puede deshacer.",
  "hist.keep": "Conservar",
  "hist.delOk": "Borrar",
  "hist.deleting": "Borrando…",
  "hist.deleted": "Resultado borrado. Quedan {n} resultados. Toca uno para abrirlo.",
  "hist.deleted.one": "Resultado borrado. Queda 1 resultado. Tócalo para abrirlo.",
  "hist.deletedNone": "Resultado borrado. Esta cuenta ya no tiene resultados guardados.",
  "hist.delFail": "No se ha podido borrar. Comprueba tu conexión y vuelve a elegir \"Borrar\".",
  "delall.h": "Borrar mis datos",
  "delall.p": "Borra todos los resultados guardados en esta cuenta, incluidos el nombre y el correo que escribiste al hacer el test. No se puede deshacer.",
  "delall.ask": "¿Seguro que quieres borrar todos los resultados guardados? No se puede deshacer.",
  "delall.keep": "Conservar mis datos",
  "delall.done": "{n} resultados borrados. Si también quieres eliminar la cuenta, escribe a {email}.",
  "delall.done.one": "1 resultado borrado. Si también quieres eliminar la cuenta, escribe a {email}.",
  "delall.fail": "No se ha podido completar el borrado. Comprueba tu conexión e inténtalo de nuevo."
 },
 "opts": {
  "14 歲以下": "14 o menos",
  "15–19 歲": "15–19",
  "20–24 歲": "20–24",
  "25–29 歲": "25–29",
  "30–34 歲": "30–34",
  "35–39 歲": "35–39",
  "40–44 歲": "40–44",
  "45–49 歲": "45–49",
  "50–54 歲": "50–54",
  "55–59 歲": "55–59",
  "60–64 歲": "60–64",
  "65 歲以上": "65 o más",
  "生理男": "Hombre",
  "生理女": "Mujer",
  "國中以下": "Educación secundaria básica o menos",
  "高中職": "Bachillerato o formación técnica media",
  "專科": "Formación técnica superior",
  "大學": "Grado universitario",
  "碩士": "Máster o maestría",
  "博士": "Doctorado",
  "在學": "Estudio",
  "在職": "Trabajo",
  "自由工作者": "Trabajo por mi cuenta",
  "家管": "Trabajo en el hogar",
  "待業": "Sin empleo en este momento",
  "退休": "Jubilación",
  "其他": "Otra"
 },
 "items": {
  "D01": "Cuando nadie toma el mando en un grupo, doy un paso al frente y lo asumo yo.",
  "D02": "Me gusta tener el control de cómo se hacen las cosas.",
  "D03": "Cuando trabajo en grupo, suelo ser quien reparte las tareas.",
  "D04": "Prefiero tomar mis propias decisiones a seguir las de otros.",
  "D05": "Aunque no tenga toda la información, puedo decidir rápido.",
  "D06": "En cuanto me fijo una meta, me pongo en marcha.",
  "D07": "Cuando algo avanza demasiado lento, busco la forma de acelerarlo.",
  "D08": "Me importa más el resultado final que el proceso.",
  "D09": "Cuanto más difícil es una tarea, más ganas tengo de asumirla.",
  "D10": "Cuando hay competencia, tengo muchas ganas de ganar.",
  "D11": "Cuando encuentro un obstáculo, intento superarlo de frente en lugar de rodearlo.",
  "D12": "Si puedo conseguir un resultado mejor, acepto correr riesgos.",
  "D13": "Digo lo que pienso directamente, aunque a la otra persona no le guste oírlo.",
  "D14": "Cuando no estoy de acuerdo con alguien, se lo digo y lo hablo cara a cara.",
  "D15": "Cuando hablo, suelo ir directo al grano.",
  "D16": "Si no quiero hacer algo, digo que no directamente.",
  "I01": "Me resulta fácil acercarme a personas que acabo de conocer.",
  "I02": "En fiestas o eventos, tomo la iniciativa de charlar con distintas personas.",
  "I03": "A menudo animo a la gente a hacer cosas o apuntarse a actividades.",
  "I04": "Disfruto conociendo gente nueva.",
  "I05": "Muchas veces logro convencer a los demás.",
  "I06": "Mi entusiasmo suele contagiarse a quienes me rodean.",
  "I07": "Cuando comparto ideas, suelo usar historias o ejemplos para despertar interés.",
  "I08": "Muchas personas se atreven a probar cosas nuevas porque yo las animo.",
  "I09": "Cuando pasa algo, suelo fijarme en el lado positivo.",
  "I10": "Hago reír a menudo a las personas que me rodean.",
  "I11": "Cuando tengo un plan nuevo, suelo sentir emoción e ilusión.",
  "I12": "Me gusta improvisar y hacer las cosas en cuanto se me ocurren.",
  "I13": "Me gusta contar ideas o historias delante de un grupo.",
  "I14": "Me siento a gusto cuando toda la atención está puesta en mí.",
  "I15": "Cuando hablo, uso muchos gestos y expresiones.",
  "I16": "Cuando charlo con otros, suelo ser quien más habla.",
  "S01": "Me gusta hacer bien las cosas a mi propio ritmo, sin prisas.",
  "S02": "Prefiero hacer las cosas de la forma que ya conozco.",
  "S03": "Prefiero los planes hechos con antelación a los cambios de última hora.",
  "S04": "Aunque las cosas avancen despacio, puedo esperar con paciencia.",
  "S05": "Ayudo con gusto a los demás, aunque no me corresponda.",
  "S06": "Valoro más la cooperación que la competencia.",
  "S07": "Prefiero apoyar a los demás desde la sombra que estar en primera fila.",
  "S08": "Doy mucha importancia a las relaciones de trabajo estables y duraderas.",
  "S09": "Cuando mis amigos tienen alguna preocupación, suelen venir a contármela.",
  "S10": "A menudo me fijo en lo que necesitan las personas que me rodean.",
  "S11": "Cuando otros hablan, suelo escuchar con paciencia hasta que terminan.",
  "S12": "La gente suele sentirse tranquila a mi lado.",
  "S13": "Para mantener la armonía, muchas veces me guardo mis desacuerdos.",
  "S14": "No quiero que los demás piensen que soy demasiado dominante.",
  "S15": "Para que todos se lleven bien, suelo adaptarme a la forma de hacer de los demás.",
  "S16": "Cuando me piden mi opinión, suelo decir: \"Por mí, cualquier cosa está bien\".",
  "C01": "Cuando hago algo, intento que quede lo más perfecto posible.",
  "C02": "Antes de entregar un trabajo, lo reviso varias veces.",
  "C03": "Suelo notar detalles que otros pasan por alto.",
  "C04": "Para mí, hacer las cosas bien es más importante que hacerlas rápido.",
  "C05": "Suelo seguir los procedimientos establecidos cuando hago algo.",
  "C06": "Suelo hacer las cosas en orden, un paso detrás de otro.",
  "C07": "Me gusta tener mis cosas ordenadas y en su sitio.",
  "C08": "Siento más tranquilidad cuando hay reglas claras que seguir.",
  "C09": "Antes de tomar una decisión, investigo a fondo.",
  "C10": "Confío más en los datos y las pruebas que en las sensaciones.",
  "C11": "Cuando oigo una noticia, primero compruebo si es verdad.",
  "C12": "Me gusta entender bien el origen y las causas de las cosas.",
  "C13": "Cuando hago algo, pongo mucho cuidado para no cometer errores.",
  "C14": "Cuando hablo, cuido mucho que mis palabras sean precisas.",
  "C15": "Antes de actuar, evalúo los posibles riesgos.",
  "C16": "Cuando algo es incierto, prefiero ir con cautela."
 },
 "pairs": {
  "R01": "Cuando hablo, suelo preparar el terreno con tacto antes de llegar a lo importante.",
  "R02": "Suelo necesitar mucho tiempo para entrar en confianza con personas que acabo de conocer.",
  "R03": "Prefiero actuar según las ideas del momento que seguir planes hechos con antelación.",
  "R04": "Suelo hacer las cosas sin un orden concreto, según se me van ocurriendo."
 },
 "attn": {
  "Q01": "En esta pregunta, elige \"Me describe bastante\".",
  "Q02": "En esta pregunta, elige \"No me describe nada\"."
 },
 "scale": [
  "No me describe nada",
  "Me describe poco",
  "Ni sí ni no",
  "Me describe bastante",
  "Me describe mucho"
 ],
 "scaleL": [
  [
   "No me describe",
   "nada"
  ],
  [
   "Me describe",
   "poco"
  ],
  [
   "Ni sí ni no"
  ],
  [
   "Me describe",
   "bastante"
  ],
  [
   "Me describe",
   "mucho"
  ]
 ],
 "scaleT": [
  [
   "No me describe",
   "nada"
  ],
  [
   "Me describe",
   "poco"
  ],
  [
   "Ni sí ni no"
  ],
  [
   "Me describe",
   "bastante"
  ],
  [
   "Me describe",
   "mucho"
  ]
 ],
 "blind": {
  "D": [
   "Me centro en los resultados y la eficacia, y busco la forma de superar las dificultades.",
   "Suelo tomar mis propias decisiones, hablo de forma directa y disfruto con las tareas difíciles."
  ],
  "I": [
   "Me gusta estar con gente y me resulta fácil charlar con personas que casi no conozco.",
   "Hablo con optimismo y energía, y suelo ser quien anima el ambiente y a los demás."
  ],
  "S": [
   "Valoro la armonía y la estabilidad, y me gusta hacer bien las cosas a mi propio ritmo.",
   "Sé escuchar y adaptarme a los demás, y mis amigos sienten que pueden contar conmigo."
  ],
  "C": [
   "Valoro la precisión y la calidad, y reúno información antes de decidir.",
   "Trabajo con método, cuido los detalles y me gustan los entornos con normas claras."
  ]
 },
 "sc": {
  "L01": {
   "stem": "Has hecho planes con tres amigos para el fin de semana. Después de tres días de mensajes, aún no hay sitio elegido.",
   "D": "Elegir un sitio y preguntar: \"¿Vamos aquí?\"",
   "I": "Mandar unas fotos bonitas y contagiar las ganas de ir",
   "S": "Preguntar adónde quieren ir a quienes aún no han dicho nada",
   "C": "Mirar trayecto, precio y tiempo, y hacer una lista para comparar"
  },
  "L02": {
   "stem": "Cenas con amigos. Tras cuarenta minutos llega tu plato, pero no es el que pediste, y los demás ya están comiendo.",
   "D": "Llamar al camarero y pedir que traiga lo que habías pedido",
   "I": "Bromear con tus amigos y luego decírselo al camarero con una sonrisa",
   "S": "Comértelo igualmente: está bien y no quieres hacer esperar a nadie",
   "C": "Mirar primero la nota del pedido para ver dónde estuvo el error"
  },
  "L03": {
   "stem": "La mañana de la excursión llueve a cántaros y el plan original ya no sirve.",
   "D": "Cambiar enseguida a un sitio cubierto y poner a todos en marcha",
   "I": "Decir que con lluvia también se pasa bien y animar al grupo",
   "S": "Preguntar si aún les apetece salir y decidirlo juntos",
   "C": "Mirar cuándo parará de llover y rehacer el plan"
  },
  "L04": {
   "stem": "Un buen amigo te dice de repente que quiere dejar el trabajo y abrir una cafetería. Te pregunta qué te parece.",
   "D": "Decirle claramente si lo ves viable o no",
   "I": "Entusiasmarte con él y empezar a pensar nombres para el local",
   "S": "Dejar que hable y preguntarle si el trabajo le está agotando",
   "C": "Preguntarle si ha calculado el dinero, el alquiler y la clientela"
  },
  "L05": {
   "stem": "Tu familia no está de acuerdo con una decisión tuya y el tema vuelve a salir en la cena.",
   "D": "Decir que ya está decidido y que no hay más que hablar",
   "I": "Contarlo con buen humor para que también les acabe gustando",
   "S": "Escuchar qué les preocupa, sin prisa por rebatirlo",
   "C": "Explicar una por una las razones que has tenido en cuenta"
  },
  "L06": {
   "stem": "Vas a una actividad por primera vez. Llegas y nadie te dice qué hay que hacer.",
   "D": "Buscar a quien organiza, aclararlo y ponerte en marcha",
   "I": "Charlar con quien tienes al lado y hacer amigos enseguida",
   "S": "Hacer lo que hacen los demás y adaptarte poco a poco",
   "C": "Leer primero los carteles y el programa"
  },
  "L07": {
   "stem": "Has comprado un armario para montar en casa. Abres la caja y hay muchísimas piezas.",
   "D": "Mirar la foto y empezar; si te atascas, ya lo resolverás",
   "I": "Buscar a alguien para montarlo juntos, que es más divertido",
   "S": "Elegir una tarde sin prisas y montarlo con calma",
   "C": "Contar primero las piezas y seguir las instrucciones paso a paso"
  },
  "L08": {
   "stem": "Una amiga que acaba de romper con su pareja te llama por la noche.",
   "D": "Ayudarla a pensar qué hacer ahora, para que tenga en qué ocuparse",
   "I": "Invitarla a dar una vuelta y buscar la forma de hacerla reír",
   "S": "Escucharla en silencio todo el tiempo que quiera hablar",
   "C": "Repasar con ella lo ocurrido desde el principio para ver qué falló"
  },
  "L09": {
   "stem": "Te equivocaste de hora y un amigo te ha esperado media hora en el restaurante.",
   "D": "Pedir perdón en una frase, decir que invitas tú y pedir ya la comida",
   "I": "Disculparte de forma exagerada y divertida hasta que se ría",
   "S": "Preguntarle si se le ha hecho pesado y estar pendiente de él toda la noche",
   "C": "Explicar en qué te confundiste y poner un aviso la próxima vez"
  },
  "L10": {
   "stem": "Una amiga te pide ayuda con su mudanza este fin de semana, pero ya tienes planes.",
   "D": "Decirle que este fin de semana no puedes y proponer otro día",
   "I": "Animar a la gente en el grupo para que vayan varios a ayudarla",
   "S": "Buscar la manera de mover tus planes para ir a ayudarla",
   "C": "Preguntar cuánto hay y cuánto se tardará, y ver si te encaja"
  },
  "L11": {
   "stem": "Le toca lavar los platos a alguien de tu familia, pero llevan dos días ahí.",
   "D": "Decirle que los lave ahora mismo",
   "I": "Recordárselo con una broma",
   "S": "Lavarlos tú, que no vale la pena enfadarse por eso",
   "C": "Proponer una tabla de tareas que diga quién hace qué"
  },
  "L12": {
   "stem": "Un amigo te cuenta que algo que dijiste la última vez le molestó.",
   "D": "Preguntar qué frase fue y aclararlo en ese momento",
   "I": "Decir enseguida que no iba con esa intención y animarle",
   "S": "Pedirle perdón y tener más cuidado al hablar con él",
   "C": "Repasar lo que dijiste y entender por qué le molestó"
  },
  "L13": {
   "stem": "Se te ha roto el teléfono y necesitas uno nuevo.",
   "D": "Ir a la tienda, comprar el que te guste y resolverlo ese mismo día",
   "I": "Preguntar a tus amigos cuál usan y decidir charlando",
   "S": "Comprar uno parecido al que tenías, porque ya te resulta cómodo",
   "C": "Comparar características y precios antes de decidir"
  },
  "L14": {
   "stem": "Llegas a un restaurante de moda y hay cuarenta grupos delante.",
   "D": "No esperar e ir enseguida a otro sitio",
   "I": "Charlar y hacer fotos; hacer cola también puede ser divertido",
   "S": "Si a tus amigos les apetece, esperar con ellos sin prisa",
   "C": "Calcular cuánto habrá que esperar y decidir si merece la pena"
  },
  "L15": {
   "stem": "Se cancela tu plan y de repente tienes todo el sábado libre.",
   "D": "Terminar de una vez algo que llevas tiempo queriendo hacer",
   "I": "Buscar enseguida a alguien para salir",
   "S": "Quedarte en casa y descansar a tu ritmo de siempre",
   "C": "Ordenar la habitación y repasar tu lista de pendientes"
  },
  "L16": {
   "stem": "Quieres convencer a tu familia de pasar las fiestas en otro lugar este año.",
   "D": "Decir lo que quieres y pedir que se decida esta semana",
   "I": "Contar lo divertido que es aquello hasta que todos quieran ir",
   "S": "Preguntar a cada uno qué le importa y hablarlo con calma",
   "C": "Preparar el plan y los gastos, y luego enseñárselo a todos"
  },
  "W01": {
   "stem": "Tu grupo lleva una hora reunido y todavía no ha decidido cómo hacerlo.",
   "D": "Decir: \"Empecemos así y, si hay problemas, lo cambiamos\"",
   "I": "Contar un ejemplo muy visual para recuperar el interés de todos",
   "S": "Invitar a dar su opinión a quienes aún no han hablado",
   "C": "Escribir los pros y contras de cada opción y compararlos uno a uno"
  },
  "W02": {
   "stem": "El archivo que te ha mandado un compañero tiene cifras mal, y lo necesitas esta tarde.",
   "D": "Llamarle y pedirle que lo corrija en menos de una hora",
   "I": "Mandarle un mensaje simpático y pedirle los cambios entre bromas",
   "S": "Corregirlo tú sin decir nada y comentárselo en otro momento",
   "C": "Marcar los errores uno por uno y pedirle que los revise"
  },
  "W03": {
   "stem": "Hay que entregar algo mañana temprano y esta tarde te avisan de que cambia el enfoque.",
   "D": "Decidir al momento qué se queda y qué se quita, y ponerte a ello",
   "I": "Hablarlo con alguien del equipo y dejar que salgan ideas nuevas",
   "S": "Preguntar a los demás si pueden esta noche y reajustar el reparto",
   "C": "Aclarar primero los nuevos requisitos y listar lo que hay que cambiar"
  },
  "W04": {
   "stem": "Una compañera propone una forma nueva que nadie ha probado y te pide tu opinión.",
   "D": "Si te parece bien, decir: \"Pues probémoslo esta semana\"",
   "I": "Entusiasmarte cada vez más y pensar cómo hacer que guste a todos",
   "S": "Agradecerle que lo proponga y preguntarle qué ayuda necesita",
   "C": "Preguntar si hay precedentes y qué podría salir mal"
  },
  "W05": {
   "stem": "En una reunión, alguien se opone abiertamente a tu propuesta.",
   "D": "Responder en el momento y dejar clara tu postura",
   "I": "Usar un ejemplo para mejorar el ambiente y ganar apoyos",
   "S": "Escuchar sus dudas y buscar algo que sirva a las dos partes",
   "C": "Sacar los datos y responder a sus objeciones punto por punto"
  },
  "W06": {
   "stem": "Es tu primer día en un equipo nuevo. Tu jefe está reunido y nadie te ha explicado nada aún.",
   "D": "Buscar por tu cuenta algo que hacer y empezar",
   "I": "Ir saludando y conocer a la gente que tienes cerca",
   "S": "Observar cómo trabajan los demás sin molestar",
   "C": "Leer primero los documentos y las normas que te han dado"
  },
  "W07": {
   "stem": "Tu empresa cambia de sistema y todos tendrán que usarlo desde la semana que viene.",
   "D": "Abrirlo y aprender sobre la marcha",
   "I": "Probarlo con alguien del trabajo y compartir las funciones divertidas",
   "S": "Compararlo con tu forma habitual de trabajar y cambiar poco a poco",
   "C": "Leer antes las instrucciones y anotar los pasos"
  },
  "W08": {
   "stem": "El jefe acaba de regañar a un compañero, que vuelve a su mesa muy desanimado.",
   "D": "Decirle que lo importante es arreglarlo y ayudarle a hacerlo ya",
   "I": "Hacerle un par de bromas y llevártelo a tomar algo",
   "S": "Escribirle para saber cómo está, que sepa que cuenta con alguien",
   "C": "Ayudarle a ver dónde estuvo el fallo y cómo evitarlo otra vez"
  },
  "W09": {
   "stem": "Te das cuenta de que el archivo que acabas de enviar a un cliente es una versión antigua.",
   "D": "Reenviar enseguida el correcto con una frase de explicación",
   "I": "Llamar al cliente y explicárselo en tono distendido",
   "S": "Avisar a quienes trabajan contigo en esto para que no les afecte",
   "C": "Comprobar en qué se diferencian las versiones y escribir para explicarlo"
  },
  "W10": {
   "stem": "Vas con prisa para terminar algo y una compañera viene a pedirte ayuda.",
   "D": "Decirle que ahora no puedes, que mejor cuando termines",
   "I": "Charlar un momento y ayudarla a pensar a quién más acudir",
   "S": "Dejar lo que estás haciendo y echarle un vistazo",
   "C": "Preguntar qué es y si es urgente, y darle un turno en tu lista"
  },
  "W11": {
   "stem": "Una persona del grupo sigue sin entregar su parte.",
   "D": "Hablar con ella y fijar una fecha límite",
   "I": "Charlar con ella y animarla para que le entren ganas de empezar",
   "S": "Preguntarle si tiene dificultades y, si hace falta, asumir una parte",
   "C": "Poner el avance y los plazos por escrito, a la vista de todos"
  },
  "W12": {
   "stem": "Tu jefa dice que el informe que entregaste \"podría estar mejor\".",
   "D": "Preguntarle qué es lo que más quiere cambiar, corregirlo y entregarlo ya",
   "I": "Hablar un poco más con ella y contarle tus nuevas ideas",
   "S": "Decir que sí e ir haciendo los cambios que pide",
   "C": "Pedirle que explique el criterio y revisar otra vez punto por punto"
  },
  "W13": {
   "stem": "Tienes que elegir un proveedor para tu empresa.",
   "D": "Elegir al que mejor cumpla los plazos y firmar cuanto antes",
   "I": "Reunirte para charlar y ver si hay buena sintonía",
   "S": "Buscar primero entre los que ya conoces y te dan confianza",
   "C": "Listar los criterios, puntuar a cada uno y elegir al de más puntos"
  },
  "W14": {
   "stem": "Otro departamento prometió unos datos, pero han pasado dos días y no han llegado.",
   "D": "Llamar para reclamarlos y pedir una hora concreta",
   "I": "Acercarte a charlar un rato y mencionarlo de paso",
   "S": "Esperar un día más; seguramente también tienen mucho trabajo",
   "C": "Buscar la fecha acordada y escribirles adjuntando el registro"
  },
  "W15": {
   "stem": "Has terminado pronto el trabajo de hoy y quedan dos horas de jornada.",
   "D": "Empezar ya la siguiente tarea importante",
   "I": "Charlar con tus compañeros sobre ideas recientes",
   "S": "Ver si alguien va con el agua al cuello y echarle una mano",
   "C": "Repasar lo que has hecho hoy y ordenar tus archivos"
  },
  "W16": {
   "stem": "Tienes una idea nueva y quieres que tu jefe diga que sí.",
   "D": "Empezar por la conclusión y las ventajas, y pedirle que decida ya",
   "I": "Contarle una historia con vida para que también se entusiasme",
   "S": "Hablarlo antes en privado con tus compañeros y lograr su apoyo",
   "C": "Preparar los datos y los posibles riesgos antes de presentarla"
  },
  "Q03": {
   "stem": "Esta es una pregunta de control. Elige \"Azul\".",
   "D": "Azul",
   "I": "Amarillo",
   "S": "Rojo",
   "C": "Verde"
  },
  "Q04": {
   "stem": "Esta también es una pregunta de control. Elige \"Miércoles\".",
   "D": "Lunes",
   "I": "Viernes",
   "S": "Miércoles",
   "C": "Sábado"
  }
 },
 "R": {
  "D": {
   "name": "Tigre",
   "code": "D Dominancia",
   "one": "En cuanto ves una meta, pasas a la acción y arrastras a los demás para avanzar.",
   "core": [
    "Te importan los resultados y la eficacia. Ante un problema, lo primero que piensas suele ser \"¿cómo lo resuelvo?\" y no \"¡ay, y ahora qué!\".",
    "Te atreves a decidir y a hacerte responsable de lo que decides.",
    "Para ti, las dificultades no son un motivo para rendirse, sino retos que vale la pena asumir.",
    "Das lo mejor de ti cuando ves avances y puedes marcar tu propio rumbo.",
    "Lo que más te agota es que las cosas se estanquen o que la decisión no esté en tus manos.",
    "A veces los demás sienten que hablas demasiado claro, pero lo haces porque quieres mejorar las cosas, no contra nadie."
   ],
   "good": [
    "Decides rápido: aunque falte información, puedes elegir una dirección y poner las cosas en marcha.",
    "No temes los retos: cuanto más difícil es la tarea, más te implicas.",
    "Metas claras: cuando una conversación se desvía, llevas a todos de vuelta a lo importante.",
    "Das la cara: si hay un problema, lo señalas directamente en lugar de dejar que se alargue."
   ],
   "blind": [
    "Cuando tienes prisa, puedes pasar por alto detalles o cómo se sienten quienes te rodean.",
    "Tu franqueza busca resolver problemas, pero la otra persona puede sentir primero presión o rechazo.",
    "Como sueles marcar el rumbo, te puede costar dejar que otros hagan las cosas a su manera.",
    "Cuando el avance se frena te inquietas, y esa prisa puede poner aún más nerviosos a los demás."
   ],
   "comm": [
    "Sueles empezar por la conclusión y prefieres conversaciones cortas y centradas.",
    "Valoras que la gente diga lo que piensa directamente, porque es lo más eficaz.",
    "Las frases vagas o con rodeos te dejan sin saber qué quiere decir de verdad la otra persona."
   ],
   "commTip": "Con las personas Tigre, empieza por lo principal y la conclusión, y añade después los detalles. Si no estás de acuerdo, dilo directamente y explica tus motivos: lo tomarán en serio.",
   "stress": [
    "Bajo presión puedes imponerte más, impacientarte e intentar cargar con todo.",
    "También puede que empieces a dar órdenes para que las cosas avancen.",
    "Detrás de estas reacciones suele haber muchas ganas de hacerlo bien y de que nada se descontrole."
   ],
   "stressTip": "Antes de decidir, pregunta: \"¿Qué opina el resto?\". Un minuto más de escucha suele ahorrar mucho tiempo después.",
   "env": [
    "Metas claras y resultados concretos que se puedan ver",
    "Espacio para decidir y trabajar con autonomía",
    "Ritmo rápido y retos de verdad, con problemas nuevos que resolver"
   ],
   "jobs": "Emprendimiento, dirección, gestión de proyectos, desarrollo de negocio, dirección de operaciones, gestión de crisis",
   "tips": [
    "Con personas Pavo real: valoran el trato y el reconocimiento. Una palabra de aprecio las motivará más.",
    "Con personas Koala: necesitan tiempo para adaptarse a los cambios. Avísalas de los cambios grandes cuanto antes.",
    "Con personas Búho: les importa la precisión. Dales información y tiempo para pensar, y no les metas prisa para que respondan."
   ]
  },
  "I": {
   "name": "Pavo real",
   "code": "I Influencia",
   "one": "Con tu entusiasmo y tu facilidad de palabra, llenas de energía a quienes te rodean y das vida a las cosas.",
   "core": [
    "Crees que las cosas saldrán bien, y crees en las personas.",
    "Disfrutas estando con gente. Tu entusiasmo y tus historias llegan a los demás y les dan ganas de participar.",
    "En un grupo sueles ser quien anima el ambiente y ayuda a que los desconocidos entren en confianza.",
    "Das lo mejor de ti cuando los demás te ven y te valoran, y cuando trabajas con gente llena de energía.",
    "Lo que más te agota es pasar mucho tiempo trabajando a solas en tareas repetitivas y con poco trato.",
    "Tu entusiasmo es sincero. Y como te importan las personas, sus reacciones suelen influir en tu ánimo."
   ],
   "good": [
    "Contagias energía: tu entusiasmo ayuda a que todos recuperen las ganas.",
    "Te expresas bien: explicas las ideas de forma viva y concreta, y la gente quiere escucharte.",
    "Conectas con mucha gente: te resulta fácil crear lazos con personas de ámbitos distintos.",
    "Optimismo y flexibilidad: cuando algo cambia, ves pronto nuevas posibilidades."
   ],
   "blind": [
    "Tienes muchas ideas y arrancas rápido, pero el cierre y los detalles pueden quedar a un lado.",
    "Como no quieres decepcionar a nadie, a veces aceptas demasiado y te falta tiempo.",
    "Das mucha importancia a las relaciones, así que sentir que te ignoran o te rechazan te afecta con facilidad.",
    "Al decidir sueles fiarte de tu intuición y puedes saltarte algunas comprobaciones."
   ],
   "comm": [
    "Hablas con viveza y expresividad, y te gustan las conversaciones relajadas, de ida y vuelta.",
    "Compartes con gusto tus ideas y experiencias.",
    "Te llegan más las historias y las personas reales que las cifras frías."
   ],
   "commTip": "Con las personas Pavo real, crea primero un ambiente relajado y dales espacio para expresarse. Después, confirma por escrito los detalles y plazos importantes.",
   "stress": [
    "Bajo presión, tus emociones pueden subir y bajar más, y puedes hablar más deprisa.",
    "Para evitar una situación desagradable, puedes aplazar cosas que hay que resolver.",
    "Detrás de estas reacciones suele estar el deseo de mantener el buen ambiente y no fallar a nadie."
   ],
   "stressTip": "Escribe lo importante y ordénalo por prioridad. Antes de decir que sí, comprueba si de verdad tienes tiempo.",
   "env": [
    "Trato con personas y trabajo en equipo",
    "Un ambiente abierto donde puedas compartir ideas con libertad",
    "Trabajo variado, que no sea siempre igual"
   ],
   "jobs": "Marketing, relaciones públicas, ventas, organización de eventos, formación o conferencias, presentación, relación con clientes",
   "tips": [
    "Con personas Tigre: valoran la eficacia. Empieza por lo principal y deja el entusiasmo para después.",
    "Con personas Koala: prefieren un ritmo estable. No lances demasiadas ideas nuevas a la vez y dales tiempo para asimilarlas.",
    "Con personas Búho: les importan las pruebas. Prepara algunos datos concretos cuando compartas tus ideas."
   ]
  },
  "S": {
   "name": "Koala",
   "code": "S Serenidad",
   "one": "Tu serenidad y tu paciencia dan tranquilidad y confianza a quienes te rodean.",
   "core": [
    "Valoras la armonía y la estabilidad. Te gusta hacer bien las cosas a tu ritmo, en un entorno conocido y amable.",
    "Sabes escuchar. Sueles notar antes que nadie quién necesita ayuda, y apoyas en silencio, desde la sombra.",
    "Para ti, una relación basada en la confianza vale más que ganar a los demás.",
    "Das lo mejor de ti cuando sabes que te necesitan y hay confianza en el equipo.",
    "Lo que más te agota son los cambios constantes y los conflictos intensos.",
    "A los demás les resulta fácil llevarse bien contigo. En realidad tienes ideas muy firmes, solo que sueles cuidar primero lo que sienten los demás."
   ],
   "good": [
    "Inspiras confianza: cumples lo que prometes, y la gente te encarga cosas con tranquilidad.",
    "Tienes paciencia: dedicas tiempo a hacer bien las cosas y sabes esperar a los demás.",
    "Sabes escuchar: a tu lado la gente se siente comprendida y a gusto.",
    "Unes al equipo: suavizas las tensiones y haces que la colaboración fluya mejor."
   ],
   "blind": [
    "Para evitar conflictos, al principio sueles guardarte lo que piensas distinto.",
    "Te cuesta decir que no, así que puedes acabar cargando con demasiado.",
    "Cuando algo cambia de repente, necesitas más tiempo para adaptarte.",
    "Como sueles ceder primero, a veces olvidas tus propias necesidades."
   ],
   "comm": [
    "Hablas con suavidad y paciencia, y sueles escuchar a los demás antes de dar tu opinión.",
    "Si te meten prisa o hay una discusión acalorada, necesitas un poco de tiempo para ordenar tus ideas y decir lo que piensas de verdad."
   ],
   "commTip": "Con las personas Koala, baja el ritmo y dales tiempo para pensar. Si quieres saber lo que piensan de verdad, pregúntales en privado y de forma relajada.",
   "stress": [
    "Bajo presión puedes guardar silencio y encerrarte en ti, y decir que sí por fuera sin estar de acuerdo por dentro.",
    "Si la presión se acumula mucho tiempo, puede salir toda de golpe.",
    "Detrás de estas reacciones suele estar la costumbre de pensar siempre en los demás y dejar lo tuyo para el final."
   ],
   "stressTip": "Prueba a decir en voz alta \"yo siento que…\". Decir lo que piensas en el momento adecuado no daña tus relaciones; ayuda a que te entiendan mejor.",
   "env": [
    "Un entorno estable y previsible, con funciones claras",
    "Trabajo en equipo y ambiente amable",
    "Relaciones duraderas en lugar de competencia constante"
   ],
   "jobs": "Administración, recursos humanos, atención al cliente, enfermería, trabajo social, educación y orientación",
   "tips": [
    "Con personas Tigre: hablan de forma directa, y no siempre va por ti. Si necesitas tiempo, diles con claridad cuánto.",
    "Con personas Pavo real: tienen muchas ideas y cambian rápido. Puedes ayudarles a terminar lo que empiezan.",
    "Con personas Búho: comparten contigo el gusto por la estabilidad, y les importa aún más la precisión. Sé concreto en tus comentarios."
   ]
  },
  "C": {
   "name": "Búho",
   "code": "C Cumplimiento",
   "one": "Te gusta pensar bien las cosas y dejarlas bien hechas antes de entregarlas.",
   "core": [
    "Valoras la calidad y la precisión.",
    "Ante una tarea, primero te aseguras de entender los criterios, reunir suficiente información y comprobar que la dirección es buena; después empiezas.",
    "Para ti, hacerlo bien importa más que hacerlo rápido, porque un error que nadie ve suele costar mucho más de arreglar después.",
    "Das lo mejor de ti cuando hay criterios claros y suficiente tiempo e información.",
    "Lo que más te agota son las reglas que cambian una y otra vez, o que te pidan decidir sin nada en que basarte.",
    "A veces los demás te ven como alguien exigente y frío. En realidad eres exigente porque te importa: te importa el resultado y no quieres que nadie salga perjudicado por un descuido."
   ],
   "good": [
    "Precisión: ves los errores y huecos que otros no ven, y tu trabajo resiste cualquier revisión.",
    "Capacidad de análisis: juzgas con lógica y hechos, y no te dejas llevar fácilmente por las emociones.",
    "Método: trabajas paso a paso y con constancia, y la gente te encarga tareas con tranquilidad.",
    "Ves los riesgos: antes de actuar piensas en qué podría salir mal y evitas pérdidas a tiempo."
   ],
   "blind": [
    "Como quieres que todo quede completo, a veces dedicas más tiempo a los detalles y avanzas más despacio de lo previsto.",
    "Cuando falta información, sueles querer comprobar un poco más, y te cuesta más decidir rápido.",
    "Sueles señalar primero los problemas. Tu intención es ayudar a revisar, pero la otra persona puede sentir primero rechazo.",
    "Pocas veces hablas de lo que sientes, y quienes te rodean no siempre saben qué piensas o cómo estás."
   ],
   "comm": [
    "Hablas con precisión y con base, y prefieres las conversaciones lógicas y apoyadas en datos.",
    "Cuando oyes algo vago, quieres aclararlo primero. No dudas de la otra persona: quieres asegurarte de que todos entienden lo mismo."
   ],
   "commTip": "Con las personas Búho, da datos concretos y expectativas claras, y déjales tiempo para pensar. Si no estás de acuerdo, hablar de los hechos funciona mejor que convencer con emociones.",
   "stress": [
    "Bajo presión puedes volverte aún más exigente con los detalles, revisar una y otra vez, o no querer hablar con nadie durante un rato.",
    "El miedo a equivocarte también puede hacer que aplaces la decisión una y otra vez.",
    "Detrás de estas reacciones suele estar lo mucho que te importa hacer bien las cosas."
   ],
   "stressTip": "Define primero qué es \"suficientemente bueno\" para esta tarea y, cuando llegues ahí, dala por terminada de momento. No todo tiene que ser perfecto.",
   "env": [
    "Criterios, procesos y requisitos de calidad claros",
    "Poder concentrarte sin interrupciones constantes",
    "Un lugar que valore el conocimiento y la precisión"
   ],
   "jobs": "Ingeniería, investigación, análisis de datos, contabilidad, gestión de calidad, área legal, auditoría",
   "tips": [
    "Con personas Tigre: valoran la eficacia. Dales primero la conclusión y tu valoración, y añade los detalles después.",
    "Con personas Pavo real: les importa cómo se sienten. Antes de señalar un problema, reconoce lo que han hecho bien.",
    "Con personas Koala: no les gustan los conflictos. Da tu opinión con un tono más suave."
   ]
  },
  "DI": {
   "name": "Tigre + Pavo real",
   "code": "Combinación DI",
   "one": "Tienes empuje y carisma, y sabes llevar a todos juntos hacia una meta.",
   "core": [
    "Tienes a la vez la decisión del Tigre y el entusiasmo del Pavo real, y las dos cosas pesan más o menos igual en ti.",
    "Cuando ves una oportunidad quieres actuar enseguida, y de forma natural animas a quienes te rodean a sumarse.",
    "Más que trabajar en solitario, sueles ponerte delante y avanzar con un grupo.",
    "Tu lado Tigre te hace decidir y asumir responsabilidades; tu lado Pavo real te ayuda a ilusionar a la gente.",
    "Haces avanzar las cosas no solo dando instrucciones, sino también con una visión y un entusiasmo que dan ganas de seguirte.",
    "Lo nuevo y los retos son lo que más te atrapa. Un trabajo que nunca cambia te quita las ganas con facilidad."
   ],
   "good": [
    "Lideras con empuje: sabes decidir y también motivar a todos para actuar juntos.",
    "Abres camino: cuando surge una oportunidad, actúas rápido y encuentras gente que te apoye.",
    "Convences: hablas con seguridad y calidez, y la gente quiere creerte.",
    "Reaccionas rápido: cuando algo cambia, cambias de rumbo enseguida y mantienes a todos en marcha."
   ],
   "blind": [
    "Vas rápido, y puede que los demás se vean empujados antes de haberlo pensado bien.",
    "Empiezas muchas cosas a la vez, y el seguimiento y los detalles pueden quedar a un lado.",
    "Tu seguridad y tu entusiasmo a veces hacen que las personas más calladas no se atrevan a discrepar.",
    "Las discusiones largas, los procesos y las normas te hacen perder la paciencia con facilidad."
   ],
   "comm": [
    "Hablas con entusiasmo, franqueza y energía, y te gusta discutir rápido y decidir en el momento.",
    "Sueles hablar primero de la visión y del conjunto; entrar en detalles se te puede hacer lento.",
    "Cuanto más entusiasta es la respuesta de la otra persona, más energía sientes."
   ],
   "commTip": "Con las personas Tigre + Pavo real, sigue su ritmo: habla primero de metas y dirección, y añade después los detalles. Si no estás de acuerdo, dilo directamente. Al final, confirma por escrito los plazos y quién hace qué.",
   "stress": [
    "Bajo presión puedes impacientarte e imponerte más, querer controlarlo todo, o usar tu labia y tu carácter para tapar las objeciones.",
    "También puedes aceptar aún más cosas a la vez, y acabar con sobrecarga tú y tu equipo.",
    "Detrás de estas reacciones suelen estar tus enormes ganas de que salga bien."
   ],
   "stressTip": "Busca a alguien cuidadoso que te ayude a vigilar los detalles y los plazos. Antes de decidir, párate a propósito a preguntar qué piensan las personas más calladas.",
   "env": [
    "Cambios rápidos, retos nuevos y resultados visibles",
    "Oportunidades para dirigir equipos, dar la cara y abrir nuevos terrenos",
    "Libertad para decidir cómo hacer las cosas, sin demasiadas normas"
   ],
   "jobs": "Emprendimiento, dirección de ventas, dirección de marketing, desarrollo de nuevos negocios, gestión de marca, dirección de eventos o proyectos",
   "tips": [
    "Con personas Koala: necesitan tiempo para adaptarse a los cambios. Baja el ritmo y no las empujes a decir que sí en el momento.",
    "Con personas Búho: les importan las pruebas. Cuando propongas algo nuevo, ten listos los datos y los pasos concretos.",
    "Con personas Tigre o Pavo real: la conexión es inmediata, pero también es fácil pasar por alto juntos los mismos riesgos. Recuerda pedir a alguien que revise los detalles."
   ]
  },
  "IS": {
   "name": "Pavo real + Koala",
   "code": "Combinación IS",
   "one": "Tratas a la gente con calidez y comprensión, y haces que quienes te rodean sientan que importan.",
   "core": [
    "Tienes a la vez el entusiasmo del Pavo real y la atención del Koala, y las dos cosas pesan más o menos igual en ti.",
    "Las personas te importan. Disfrutas de su compañía y te preocupa mucho cómo se sienten.",
    "Se te da bien crear lazos y un ambiente cálido, y sueles ser quien hace que el equipo se sienta seguro y a gusto.",
    "Tu lado Pavo real te ayuda a iniciar conversaciones y hacer amigos; tu lado Koala hace que escuches y acompañes a largo plazo.",
    "Tus relaciones no solo suelen ser muchas, también son profundas.",
    "Para ti, llevarse bien y confiar unos en otros es el punto de partida para hacer bien las cosas."
   ],
   "good": [
    "Caes bien: a la gente le resulta fácil acercarse a ti y confiar, y quien te conoce pronto siente cercanía.",
    "Tienes empatía: notas cómo se sienten y qué necesitan los demás, y muestras tu apoyo en el momento oportuno.",
    "Buscas acuerdos: entre opiniones distintas, encuentras una forma que todos puedan aceptar.",
    "Creas buen ambiente: contigo es fácil colaborar, y las personas nuevas se integran mejor."
   ],
   "blind": [
    "Te cuesta decir que no, y a menudo aguantas cosas que no quieres hacer.",
    "Te cuesta dar críticas necesarias o malas noticias, y los problemas pueden alargarse.",
    "Al decidir, puedes dejarte llevar por los sentimientos o aplazarlo por miedo a que alguien se moleste.",
    "Los números, los detalles y las normas estrictas te pueden resultar lejanos y quitarte las ganas."
   ],
   "comm": [
    "Hablas con cercanía y suavidad. Te gusta charlar y valoras el diálogo de ida y vuelta.",
    "Sueles preguntar a la otra persona cómo está antes de ir al tema, y te fijas en si tus palabras pueden incomodarla.",
    "Cuando hay un conflicto, prefieres calmar el ambiente antes que discutir quién tiene razón."
   ],
   "commTip": "Con las personas Pavo real + Koala, pregunta primero cómo están y después ve al tema. Si tienes que hacer una crítica, hazla en privado y con suavidad, y diles también lo que valoras.",
   "stress": [
    "Bajo presión puedes preocuparte demasiado por lo que piensan los demás y seguir aguantando.",
    "Cuando te desanimas, quizá no lo digas y sigas sonriendo por fuera. Con el tiempo puedes sentir de pronto mucho cansancio y ganas de alejarte un poco de la gente.",
    "Detrás de estas reacciones suele estar la costumbre de cuidar siempre primero a los demás."
   ],
   "stressTip": "Practica decir \"esta vez no puedo\". Cuídate primero, y así podrás seguir cuidando de los demás.",
   "env": [
    "Centrado en las personas, con cooperación y cuidado mutuo",
    "Un ambiente amable y de apoyo, sin competencia feroz",
    "Relaciones duraderas, donde puedas ver cómo has ayudado a otros"
   ],
   "jobs": "Relación con clientes, recursos humanos, educación, orientación, trabajo social, gestión de comunidades, atención en tienda",
   "tips": [
    "Con personas Tigre: hablan de forma directa, pero eso no significa que no les importes. Empieza por lo principal y diles directamente si necesitas más tiempo.",
    "Con personas Búho: les importan las pruebas. Prepara detalles concretos cuando compartas una idea y confiarán más en ti.",
    "Con personas Pavo real o Koala: la relación fluye, pero es fácil evitar juntos las conversaciones difíciles. Recuerda poner los problemas sobre la mesa."
   ]
  },
  "SC": {
   "name": "Koala + Búho",
   "code": "Combinación SC",
   "one": "Trabajas con constancia, cuidado y fiabilidad: contigo las cosas salen adelante.",
   "core": [
    "Tienes a la vez la serenidad del Koala y el cuidado del Búho, y las dos cosas pesan más o menos igual en ti.",
    "Planificas tu trabajo y avanzas paso a paso. Te importa la calidad y también la armonía del equipo.",
    "No buscas ser el centro de atención, pero todos te encargan cosas con tranquilidad.",
    "Tu lado Koala te da paciencia y ganas de colaborar; tu lado Búho te hace cuidar los detalles e insistir en hacerlo bien.",
    "Sueles ser quien revisa en silencio en el equipo: quizá no hables primero, pero ves lo que otros pasaron por alto y lo terminas paso a paso."
   ],
   "good": [
    "Estabilidad y confianza: la calidad de tu trabajo es constante y rara vez hay errores.",
    "Cuidado y método: valoras los procesos y los detalles, y planificas los pasos antes de empezar.",
    "Compromiso a largo plazo: tienes paciencia para hacer bien una cosa y mantenerla en el tiempo.",
    "Cumples tu palabra: haces lo que prometes, y la gente confía en ti."
   ],
   "blind": [
    "Cuando algo cambia de repente, necesitas más tiempo para adaptarte.",
    "Pocas veces luchas por una oportunidad o muestras lo que sabes hacer, y tu esfuerzo puede pasar desapercibido.",
    "Sueles decidir con cautela y puedes perder momentos que piden actuar rápido.",
    "Sueles guardarte lo que piensas distinto, y los demás quizá no noten que tienes dudas."
   ],
   "comm": [
    "Hablas con calma y cuidado, y piensas bien antes de decir algo.",
    "Te gusta saber de antemano de qué se va a hablar. Si tienes tiempo de prepararte, tus aportaciones suelen ser muy útiles.",
    "En grupos grandes o situaciones tensas sueles observar primero y pocas veces hablas en el momento."
   ],
   "commTip": "A las personas Koala + Búho, avísalas de los cambios con antelación, con una explicación clara y tiempo para prepararse. Si quieres su opinión, envíales las preguntas antes o pregúntales en privado.",
   "stress": [
    "Bajo presión puedes encerrarte en ti y sentir ansiedad, y aferrarte aún más a la forma de siempre.",
    "También puedes guardarte las preocupaciones, revisar una y otra vez a solas y hacer horas extra para arreglarlo.",
    "Detrás de estas reacciones suele estar el deseo de no fallar a nadie."
   ],
   "stressTip": "Cuando algo cambie, haz primero una lista de \"lo que sigue igual\": te dará tranquilidad. Prueba también a decir tu opinión por iniciativa propia; tu cuidado es justo lo que el equipo necesita.",
   "env": [
    "Un entorno estable, con procesos y funciones claros",
    "Importancia de la calidad y el conocimiento, con tiempo suficiente para hacer bien las cosas",
    "Un ambiente tranquilo, sin tener que competir ni lucirse todo el tiempo"
   ],
   "jobs": "Gestión administrativa, contabilidad, gestión de calidad, gestión de datos, soporte técnico, asistencia en investigación, administración pública",
   "tips": [
    "Con personas Tigre: valoran la rapidez. Di primero la conclusión y explica después tus dudas y el tiempo que necesitas.",
    "Con personas Pavo real: tienen muchas ideas y cambian rápido. Puedes ayudar a convertir sus ideas en pasos que se puedan llevar a cabo.",
    "Con personas Koala o Búho: el trabajo en común es muy estable, pero es fácil evitar juntos los cambios. Conviene probar algo nuevo de vez en cuando."
   ]
  },
  "CD": {
   "name": "Tigre + Búho",
   "code": "Combinación DC",
   "one": "Piensas con lógica y decides con firmeza: buscas resultados rápidos y también correctos.",
   "core": [
    "Tienes a la vez el cuidado del Búho y la decisión del Tigre, y las dos cosas pesan más o menos igual en ti.",
    "Valoras los hechos y la lógica, y también te importan los resultados.",
    "Tienes un nivel de exigencia alto contigo y con los demás. Se te da bien analizar problemas e impulsar soluciones.",
    "Tu lado Búho te ayuda a pensar con claridad y profundidad; tu lado Tigre te hace decidir y asumir responsabilidades.",
    "No te quedas en el análisis, ni actúas sin haberlo pensado bien.",
    "Ante un problema complicado, sueles ser quien lo desmonta con calma y dice: \"Hagámoslo así\"."
   ],
   "good": [
    "Lo piensas y lo haces: cuando terminas el análisis, lo llevas a la práctica.",
    "Exigencia alta: pides calidad, y tu trabajo resiste cualquier revisión.",
    "Objetividad: te centras en los hechos y no te dejas llevar fácilmente por emociones o relaciones personales.",
    "Resuelves problemas complejos: ante una dificultad, la desmontas con calma y encuentras la clave."
   ],
   "blind": [
    "Como hablas de forma directa y precisa, los demás pueden sentir frialdad o dureza.",
    "Cuando te centras en el problema, puedes pasar por alto el ambiente y lo que sienten los demás.",
    "Te exiges mucho y sueles medir a los demás con la misma vara, así que tienes menos paciencia con quien no llega.",
    "Confías en tu propio criterio, y a veces te cuesta aceptar otras formas de hacer las cosas."
   ],
   "comm": [
    "Hablas de forma breve y lógica. Señalas los problemas directamente y explicas tus razones.",
    "Prefieres las conversaciones con pruebas y conclusión, y tienes poca paciencia con las reuniones sin rumbo.",
    "Tus comentarios suelen ser muy concretos, aunque no siempre piensas antes en cómo sentará oírlos."
   ],
   "commTip": "Con las personas Tigre + Búho, usa datos y lógica, y plantea directamente el problema y la solución. Puedes no estar de acuerdo, pero ten listos tus motivos.",
   "stress": [
    "Bajo presión puedes criticar y exigir más, cargar con todo y no querer dejar nada en manos de otros.",
    "También puedes subir aún más el listón, y dejar sin aire a tu equipo y a ti.",
    "Detrás de estas reacciones suele haber un fuerte sentido de la responsabilidad por el resultado."
   ],
   "stressTip": "Cuando des tu opinión, añade una palabra de reconocimiento: el equipo seguirá mejor tu nivel de exigencia. Y pregúntate: \"¿De verdad tengo que hacer esto yo?\".",
   "env": [
    "Importancia del conocimiento, los criterios y los resultados",
    "Espacio para decidir con tu propio criterio e impulsar mejoras",
    "Un lugar donde cuentan la capacidad y el rendimiento, no los contactos"
   ],
   "jobs": "Dirección de ingeniería, análisis estratégico, finanzas, consultoría de gestión, especialista técnico, mejora de procesos",
   "tips": [
    "Con personas Pavo real: les importan el trato y cómo se sienten. Antes de señalar un problema, reconoce lo que han hecho bien.",
    "Con personas Koala: no les gustan los conflictos. Si algo tiene que cambiar, avísalas pronto y con un tono más suave.",
    "Con personas Búho o Tigre: la comunicación es muy eficaz, pero un desacuerdo puede bloquearlo todo. Conviene acordar antes cómo se va a decidir."
   ]
  },
  "DS": {
   "name": "Tigre + Koala",
   "code": "Opuestos DS",
   "one": "Actúas con firmeza y con cariño, y sabes encontrar el equilibrio entre las metas y las personas.",
   "core": [
    "Tienes dos rasgos que apuntan en direcciones opuestas: la decisión del Tigre, centrada en resultados, y la paciencia del Koala, centrada en la armonía. Los dos se notan mucho en ti.",
    "En la teoría DISC, estas dos tendencias están en lados opuestos: una impulsa las cosas y la otra acompaña con calma.",
    "Puede que cambies de una a otra según la situación: con decisión y empuje en el trabajo, y con flexibilidad entre amigos o familia.",
    "También puede que tengas metas muy firmes y, al mismo tiempo, cuides lo que siente cada persona en el camino.",
    "Cuando los dos rasgos se combinan bien, sabes sacar las cosas adelante y además la gente quiere seguirte."
   ],
   "good": [
    "Metas y personas: haces avanzar las cosas sin que nadie se sienta sacrificado.",
    "Firmeza sin dureza: puedes mantener tu postura y a la vez conservar buenas relaciones.",
    "Te ajustas a la situación: decides cuando hace falta y cedes cuando hace falta.",
    "Te creen y te siguen: los demás saben que tienes un rumbo, y también que cuidarás de ellos."
   ],
   "blind": [
    "Sueles ser flexible, pero al llegar a tu límite te plantas. Los demás pueden sentir que de pronto eres otra persona.",
    "Como quieres cuidar el avance y también a cada persona, puedes acabar cargando con demasiada responsabilidad.",
    "Cuando ya hay un rumbo decidido te mantienes en él, y cambiar de plan a última hora te cuesta.",
    "Sueles cargar con las cosas a solas y pocas veces dejas ver que tienes presión."
   ],
   "tension": [
    "Quieres avanzar, pero te preocupa herir a alguien, y puedes dudar entre las dos cosas.",
    "Los demás pueden pensar \"a veces se impone mucho y a veces cede en todo\", y no saber cómo leerte.",
    "Cambiar entre dos papeles durante mucho tiempo puede acumular estrés."
   ],
   "comm": [
    "Hablas de forma directa o suave según la situación: con claridad cuando se trata de metas y decisiones, y más despacio y con más atención cuando hay sentimientos de por medio.",
    "Sueles escuchar primero a todos, aunque muchas veces ya tienes una dirección en mente."
   ],
   "commTip": "Para entender a las personas Tigre + Koala, puedes preguntar directamente: \"¿Aquí te importa más el resultado o cómo se siente la gente?\". Normalmente te responderán con sinceridad.",
   "stress": [
    "Bajo presión puedes oscilar entre imponerte y ceder: en un momento quieres decidirlo todo, y al siguiente aceptas cualquier cosa.",
    "También puedes mantener la calma por fuera mientras por dentro te irritas cada vez más.",
    "Detrás de estas reacciones suele estar el deseo de cuidar tanto la tarea como a cada persona."
   ],
   "stressTip": "Primero aclara qué es lo más importante aquí, y después decide si mantenerte firme o ceder. También puedes decir a los demás si ahora quieres \"avanzar\" o \"escuchar primero a todos\", para que no se confundan.",
   "env": [
    "Funciones que tengan que cuidar tanto los resultados como a las personas",
    "Metas claras y un equipo estable, con confianza mutua",
    "Dirigir al mismo grupo a largo plazo, en lugar de cambiar de equipo constantemente"
   ],
   "jobs": "Dirección de equipos, coordinación de proyectos, dirección de tienda, entrenamiento deportivo, gestión de servicios de cuidado, dirección de operaciones",
   "tips": [
    "Con personas Pavo real: tienen muchas ideas y van rápido. Puedes ayudarles a convertir su entusiasmo en metas concretas.",
    "Con personas Búho: les importan las pruebas. Antes de pedir una decisión, dales información y tiempo para pensar.",
    "Con personas Tigre o Koala: entiendes a las dos, así que cuando discrepen puedes ayudar a que cada una diga lo que le importa a la otra."
   ],
   "note": [
    "Un par de opuestos significa que has puntuado alto en dos tendencias que apuntan en direcciones contrarias.",
    "Si no te reconoces, mira la puntuación de cada animal en los gráficos de arriba y piensa cuál se parece más a cómo eres en el día a día.",
    "También puedes repetir el test dentro de un tiempo."
   ]
  },
  "IC": {
   "name": "Pavo real + Búho",
   "code": "Opuestos IC",
   "one": "Tienes entusiasmo y rigor, y sabes explicar cosas complicadas de forma clara e interesante.",
   "core": [
    "Tienes dos rasgos que apuntan en direcciones opuestas: el entusiasmo abierto del Pavo real y la precisión cuidadosa del Búho. Los dos se notan mucho en ti.",
    "En la teoría DISC, estas dos tendencias están en lados opuestos: una mira hacia fuera y se fija en las personas y el ambiente; la otra es más reservada y se fija en los hechos y la precisión.",
    "Puede que en el escenario cautives al público y que, al prepararte, cuides hasta el último detalle.",
    "También puede que seas puro ánimo con la gente de confianza y muy exigente con los detalles en el trabajo.",
    "Cuando los dos rasgos se combinan bien, das vida a un contenido especializado, y la gente lo entiende y se lo cree."
   ],
   "good": [
    "Expresión y conocimiento: haces que un contenido especializado sea fácil de entender e interesante.",
    "Creatividad con rigor: tus ideas son frescas y además resisten una revisión.",
    "Te entiendes con todo tipo de personas: congenias con la gente entusiasta y también profundizas con la gente precisa.",
    "Convences con pruebas: los demás te encuentran interesante y también creíble."
   ],
   "blind": [
    "Como te exiges mucho, puedes pasar demasiado tiempo preparándote y perder el momento de compartir.",
    "Te importa cómo te ven los demás y también hacerlo bien, así que puedes exigirte demasiado.",
    "Con la emoción te surgen muchas ideas; al enfriarte las descartas una a una, y todo se queda igual.",
    "Querer cuidar a la vez a las personas y los detalles puede gastar mucha energía y agotarte."
   ],
   "tension": [
    "Quieres expresarte con libertad, pero te preocupa que no sea perfecto.",
    "Sientes un tira y afloja entre \"compártelo ya\" y \"revísalo una vez más\".",
    "A los demás les puede costar saber cuál es tu verdadero estilo."
   ],
   "comm": [
    "Explicas las cosas de forma viva e interesante, y las apoyas en pruebas.",
    "Te gusta compartir, pero antes te aseguras de que el contenido es correcto. Si te preguntan por los detalles, normalmente sabes responder.",
    "En entornos nuevos puedes hablar menos, y mostrar tu lado más animado cuando ya hay confianza."
   ],
   "commTip": "Con las personas Pavo real + Búho, lleva ideas y también datos, porque valoran las dos cosas. Al dar tu opinión, empieza por lo que te gusta y señala después, de forma concreta, qué se podría ajustar.",
   "stress": [
    "Bajo presión puedes prepararte en exceso y corregir una y otra vez.",
    "Tus emociones también pueden subir y bajar más: en un momento tienes toda la energía y al siguiente sientes que no has hecho bastante.",
    "Detrás de estas reacciones suele estar el deseo de brillar y acertar a la vez."
   ],
   "stressTip": "Decide qué situaciones piden perfección y en cuáles basta con terminar. Ponte un límite: \"hasta aquí, y lo entrego\".",
   "env": [
    "Funciones en las que haya que explicar contenido especializado a otros",
    "Espacio para la creatividad, junto con interés por la calidad y el conocimiento",
    "Tiempo para prepararte bien y ocasiones para presentar y compartir"
   ],
   "jobs": "Formación o conferencias, consultoría, gestión de producto, venta técnica, creación de contenido divulgativo, investigación de usuarios",
   "tips": [
    "Con personas Tigre: valoran la rapidez. Dales primero la conclusión y tu recomendación, y añade detalles cuando los pidan.",
    "Con personas Koala: les gusta un ritmo estable. Comparte las ideas nuevas de una en una y dales tiempo para asimilarlas.",
    "Con personas Pavo real o Búho: entiendes a las dos, así que puedes ayudar a la gente entusiasta a aportar pruebas y a la gente cuidadosa a explicar mejor sus ideas."
   ],
   "note": [
    "Un par de opuestos significa que has puntuado alto en dos tendencias que apuntan en direcciones contrarias.",
    "Si no te reconoces, mira la puntuación de cada animal en los gráficos de arriba y piensa cuál se parece más a cómo eres en el día a día.",
    "También puedes repetir el test dentro de un tiempo."
   ]
  },
  "CH": {
   "name": "Camaleón",
   "code": "Equilibrado",
   "one": "Cambias de estilo según la situación y encuentras en cualquier sitio una forma adecuada de actuar.",
   "core": [
    "Tus puntuaciones en las cuatro tendencias son muy parecidas, sin que ninguna destaque.",
    "Puede significar que te ajustas a la situación y a las personas: decides cuando hay que decidir, animas cuando hace falta ánimo, tienes paciencia cuando otros necesitan apoyo y cuidado cuando se necesita precisión.",
    "Quizá te cueste describirte con una sola palabra: en el trabajo ven tu método, tus amigos ven que es fácil hablar contigo y tu familia siente que puede contar contigo.",
    "No tener una sola etiqueta no significa que te falte personalidad. Simplemente sueles mirar primero la situación y elegir después lo más adecuado."
   ],
   "good": [
    "Te adaptas: encuentras una forma adecuada de actuar en entornos muy distintos.",
    "Entiendes a personas distintas: te resulta fácil ver las cosas desde el punto de vista de los demás.",
    "Haces de puente: ayudas a que personas con estilos diferentes se comuniquen y se pongan de acuerdo.",
    "Calma ante los cambios: cuando algo cambia, pruebas otra forma y sigues adelante."
   ],
   "blind": [
    "A los demás les puede costar ver tu estilo de fondo y sentir que no te conocen del todo.",
    "A veces ni tú sabes con seguridad qué forma prefieres de verdad.",
    "Ajustarte siempre a lo que te rodea puede acabar cansándote.",
    "Como todas las formas te parecen bien, puede costarte más decidir cuando hay que tomar postura."
   ],
   "comm": [
    "Ajustas tu forma de hablar a cada persona: vas al grano con la gente directa, charlas con la entusiasta, bajas el ritmo con quien necesita tiempo y hablas de datos con quien valora las pruebas.",
    "Te comunicas bien con la mayoría, y a menudo acuden a ti para pedir consejo."
   ],
   "commTip": "Para saber lo que piensa de verdad una persona Camaleón, pregúntale directamente: \"Si dependiera de ti, ¿qué harías?\". No lo deduzcas solo de cómo se adapta a los demás.",
   "stress": [
    "Bajo presión puedes no saber cómo responder y dar vueltas entre varias formas de actuar.",
    "También puedes ceder demasiado a lo que esperan los demás y olvidar tus propias necesidades.",
    "Detrás de estas reacciones suele estar la costumbre de pensar en todos."
   ],
   "stressTip": "De vez en cuando pregúntate: \"Si no tuviera que adaptarme a nadie, ¿cómo me gustaría más hacer esto?\".",
   "env": [
    "Entornos que necesiten colaborar entre equipos y con funciones muy distintas",
    "Trabajo variado, con personas y tareas diferentes",
    "Situaciones en las que alguien tenga que encontrar acuerdo entre opiniones distintas"
   ],
   "jobs": "Coordinación de proyectos, enlace entre departamentos, consultoría, empresas emergentes, gestión de operaciones, coordinación de eventos",
   "tips": [
    "Con personas Tigre: di tu postura directamente y te respetarán más.",
    "Con personas Pavo real: puedes seguir su entusiasmo y también llevar la conversación de vuelta a lo importante.",
    "Con personas Koala: tu flexibilidad les da tranquilidad. Cuando algo cambie, dales un poco más de tiempo para prepararse.",
    "Con personas Búho: valoran la coherencia. Procura no cambiar demasiado a menudo los criterios y las formas ya acordados."
   ],
   "note": [
    "Que las cuatro puntuaciones sean parecidas puede significar que de verdad tienes mucha flexibilidad.",
    "También puede deberse a que estás en un momento de cambio en tu vida o tu trabajo, o a que imaginaste situaciones distintas al responder (por ejemplo, unas veces el trabajo y otras tu casa).",
    "Puedes mirar en los gráficos de arriba qué animal queda un poco más alto, o repetir el test dentro de un tiempo pensando siempre en la misma situación."
   ]
  }
 },
 "SUB": {
  "DI": "Tu decisión viene con entusiasmo. Cuando impulsas algo, convences y animas a los demás para que se sumen, en lugar de limitarte a dar órdenes.",
  "DS": "Tu decisión viene con paciencia. Te importan los resultados, pero también cómo se siente el equipo, y sabes esperar para que todos avancen juntos.",
  "DC": "Tu decisión viene con cuidado. Decides rápido, pero antes te aseguras de tener la información clave: buscas ir rápido y acertar.",
  "ID": "Tu entusiasmo viene con empuje. No solo animas a la gente, también tomas la iniciativa para que las cosas ocurran.",
  "IS": "Tu entusiasmo viene con calidez. Además de animar el ambiente, te importa que todos estén a gusto.",
  "IC": "Tu entusiasmo viene con atención al detalle. Cuando compartes una idea hay contenido de verdad detrás, y por eso resultas interesante y creíble.",
  "SD": "Tu serenidad viene con firmeza. Sueles ser flexible, pero en lo importante defiendes tus principios.",
  "SI": "Tu serenidad viene con simpatía. Transmites confianza y te llevas bien con la gente con facilidad.",
  "SC": "Tu serenidad viene con cuidado. Trabajas de forma constante y minuciosa, y lo que te encargan rara vez sale mal.",
  "CD": "Tu precisión viene con decisión. Cuando terminas el análisis lo llevas a la práctica, no te quedas en las ideas.",
  "CI": "Tu precisión viene con don de palabra. Sabes explicar un análisis complicado de forma clara y sencilla.",
  "CS": "Tu precisión viene con paciencia. Dedicas el tiempo necesario a hacer bien las cosas y piensas en cómo se sienten quienes trabajan contigo."
 }
};
