const ES_GENERIC_OUTCOME = "Su decisión queda registrada. El análisis final la interpretará junto con el conjunto de sus otras respuestas y con los valores que esta opción intenta proteger.";
const ES_GENERIC_TENSION = "Esta postura protege un valor importante, pero deja abierta otra cuestión que deberá ser discernida en contexto.";

function applySpanishItems(items, translations){
  items.forEach(item=>{
    const tr=translations[item.id];
    if(!tr)return;
    if(tr.title)item.title=tr.title;
    if(tr.meta)item.meta=tr.meta;
    if(tr.date)item.date=tr.date;
    if(tr.place)item.place=tr.place;
    if(tr.body){ if(item.body)item.body=tr.body; else item.intro=tr.body; }
    if(tr.prompt)item.prompt=tr.prompt;
    if(item.voices)item.voices=tr.voices||[];
    if(item.talk)item.talk=tr.voices||[];
    const options=item.options||item.o||[];
    (tr.options||[]).forEach((text,i)=>{ if(options[i]){ options[i].text=text; options[i].x=text; options[i].out=ES_GENERIC_OUTCOME; options[i].tension=ES_GENERIC_TENSION; options[i].ten=ES_GENERIC_TENSION; options[i].react=[]; }});
  });
}

const ES_DOCTRINE = {
  d_authority:{title:"Cuando persiste un desacuerdo doctrinal",meta:"Biblia, Tradición y autoridad",body:["Dos cristianos sinceros estudian los mismos textos bíblicos y llegan a conclusiones opuestas. Ambos afirman someterse a la Escritura."],prompt:"¿Qué debería ayudar principalmente a resolver el desacuerdo?",options:[
    "Un nuevo estudio del texto, buscando la interpretación más directamente fundada en su contexto.",
    "La lectura colectiva de la Iglesia local, guiada por responsables formados y sujetos a rendición de cuentas.",
    "Las confesiones de fe y el consenso histórico de las Iglesias deben tener un peso importante.",
    "Una autoridad eclesial reconocida debe poder emitir una decisión doctrinal normativa."
  ]},
  d_scripture:{title:"¿Puede desarrollarse la doctrina cristiana?",meta:"Revelación y continuidad",body:["Algunas formulaciones doctrinales importantes se precisaron varios siglos después de los escritos del Nuevo Testamento."],prompt:"¿Qué afirmación le parece más justa?",options:[
    "Toda doctrina obligatoria debe poder demostrarse explícitamente mediante la Escritura.",
    "Una doctrina puede formularse más tarde si expresa fielmente el conjunto del testimonio bíblico.",
    "El Espíritu también conduce a la Iglesia a explicitar progresivamente lo que estaba contenido de forma implícita en la fe recibida.",
    "La Tradición viva de la Iglesia posee una autoridad real para definir la doctrina junto con la Escritura."
  ]},
  d_grace:{title:"¿Por qué una persona llega a la fe?",meta:"Gracia, libertad y conversión",body:["La conversión cristiana se describe a la vez como una obra de Dios y como una respuesta humana."],prompt:"¿Qué énfasis le parece determinante?",options:[
    "Dios renueva eficazmente a la persona; su respuesta es fruto de esa gracia soberana.",
    "La gracia precede y hace posible la respuesta, sin volverla inevitable.",
    "Dios atrae realmente a cada persona, pero la decisión humana sigue siendo el factor decisivo.",
    "Prefiero mantener el misterio sin organizar estas afirmaciones en un sistema preciso."
  ]},
  d_perseverance:{title:"¿Puede abandonarse definitivamente la fe?",meta:"Perseverancia y apostasía",body:["Una persona profesó la fe durante muchos años y después la niega de manera duradera."],prompt:"¿Cómo comprende principalmente esta situación?",options:[
    "La fe verdadera persevera finalmente; la ruptura revela que la conversión no era auténtica.",
    "Un creyente verdadero puede atravesar una ruptura visible, pero Dios finalmente lo hará volver.",
    "Una persona realmente creyente puede abandonar libremente la fe.",
    "Podemos constatar la ruptura sin pretender conocer de manera definitiva la relación de esa persona con Dios."
  ]},
  d_baptism:{title:"¿A quién debe administrarse el bautismo?",meta:"Bautismo y pertenencia",body:["El bautismo puede comprenderse como respuesta personal de fe, signo de la alianza o sacramento de incorporación a la Iglesia."],prompt:"¿Qué práctica le parece normalmente más fiel?",options:[
    "Bautizar únicamente a quienes confiesan personalmente la fe, normalmente por inmersión.",
    "Bautizar a los creyentes y a sus hijos como signo de la alianza, sin atribuir al rito una eficacia automática.",
    "Bautizar a los hijos de familias cristianas porque el bautismo es ante todo un acto de gracia y de entrada en la Iglesia.",
    "Reconocer varias prácticas según las convicciones de las familias y de las comunidades."
  ]},
  d_eucharist:{title:"¿Qué sucede en la Cena del Señor?",meta:"Presencia de Cristo y memoria",body:["Los cristianos hablan de memorial, presencia espiritual, presencia real o sacrificio sacramental."],prompt:"¿Qué formulación se acerca más a su comprensión?",options:[
    "La comunidad conmemora la obra de Cristo; el pan y el vino siguen siendo esencialmente signos.",
    "Cristo se entrega realmente a los creyentes por el Espíritu en la comida, sin transformación material de los elementos.",
    "El cuerpo y la sangre de Cristo se reciben realmente con el pan y el vino, según un misterio que supera la explicación.",
    "La Eucaristía hace sacramentalmente presente el único sacrificio de Cristo en la comunión de la Iglesia."
  ]},
  d_governance:{title:"¿Quién posee la autoridad final en la Iglesia visible?",meta:"Gobierno eclesial",body:["Una comunidad local adopta una doctrina cuestionada por las demás Iglesias de su familia confesional."],prompt:"¿Qué instancia debe tener la última palabra?",options:[
    "La asamblea local, mientras siga siendo responsable ante la Escritura.",
    "Un colegio local de ancianos o pastores, responsable ante la asamblea.",
    "Un sínodo o una estructura regional que represente a varias Iglesias.",
    "Obispos situados dentro de una sucesión y una comunión eclesiales más amplias."
  ]},
  d_spirit:{title:"¿Se esperan hoy los dones extraordinarios?",meta:"Espíritu Santo y carismas",body:["La profecía, la sanidad y el hablar en lenguas se interpretan de forma muy diferente según las tradiciones."],prompt:"¿Qué postura le parece más equilibrada?",options:[
    "Estos dones estaban principalmente vinculados al período apostólico y no deben buscarse como práctica normal.",
    "Dios puede actuar excepcionalmente de ese modo, pero la Iglesia no debe organizar su vida alrededor de esas manifestaciones.",
    "Estos dones continúan y pueden buscarse, siempre que sean discernidos con sobriedad.",
    "Deberían constituir una dimensión ordinaria y visible de una Iglesia guiada por el Espíritu."
  ]},
  d_worship:{title:"¿Qué debe estructurar el culto?",meta:"Liturgia y espontaneidad",body:["Una Iglesia desea repensar sus reuniones dominicales."],prompt:"¿Qué principio debería guiar la reforma?",options:[
    "Una gran sencillez: lectura bíblica, predicación, cantos y oración en un orden flexible.",
    "Una estructura estable, pero adaptable según las necesidades de la comunidad.",
    "Una liturgia alimentada por los textos históricos de la Iglesia y organizada en torno a la Palabra y la Cena.",
    "Una amplia libertad para las manifestaciones espontáneas y para la dirección percibida del Espíritu."
  ]},
  d_ministry:{title:"¿Quién puede ejercer los ministerios de enseñanza y gobierno?",meta:"Llamado, dones y ministerios",body:["Una mujer reconocida por sus dones teológicos y pastorales es propuesta como pastora principal."],prompt:"¿Qué postura le parece más justa?",options:[
    "Las funciones de pastor o anciano están reservadas a los hombres, aunque las mujeres ejerzan muchos otros ministerios.",
    "Una mujer puede enseñar y predicar, pero la autoridad colegiada de los ancianos sigue siendo masculina.",
    "Todos los ministerios están abiertos según el llamado, los dones y el reconocimiento de la Iglesia.",
    "La respuesta depende de la tradición y del orden eclesial al que pertenece la comunidad."
  ]},
  d_mission:{title:"¿Cuál es la misión prioritaria de la Iglesia?",meta:"Evangelización y justicia",body:["Una comunidad dispone de recursos limitados y debe determinar qué constituye el corazón de su misión."],prompt:"¿Qué afirmación debería orientar las demás?",options:[
    "Anunciar explícitamente el Evangelio y llamar a la conversión y a la formación de discípulos.",
    "Anunciar el Evangelio sirviendo al mismo tiempo las necesidades concretas como consecuencia inseparable de la fe.",
    "Participar en la misión de Dios uniendo proclamación, justicia, reconciliación y cuidado de la creación.",
    "Ser ante todo una presencia de servicio y transformación social, sin condicionar la ayuda a un anuncio religioso."
  ]},
  d_ethics:{title:"¿Cómo debe aplicarse una norma moral?",meta:"Mandamiento, conciencia y contexto",body:["Un principio bíblico general entra en tensión con una situación humana excepcional y dolorosa."],prompt:"¿Qué enfoque debe tener prioridad?",options:[
    "Mantener la regla claramente establecida, incluso cuando su aplicación sea costosa.",
    "Mantener la norma, adaptando la manera de acompañar y el ritmo de su aplicación.",
    "Discernir el bien concreto a partir del conjunto de la Escritura, las consecuencias y la situación de la persona.",
    "Reconocer que la conciencia personal puede conducir excepcionalmente a una decisión diferente de la regla comunitaria."
  ]}
};

const ES_NARRATIVE = {
  n_silence:{title:"El silencio",meta:"Relato 1 · Una oración sin respuesta",body:["Desde hace dos años, Émilie ora por la sanidad de su hermano. La comunidad ha orado con seguridad y, a veces, ha anunciado una mejoría cercana. Sin embargo, su hermano muere después de una larga enfermedad.","Unas semanas más tarde, Émilie le confía que ya no consigue orar. No pide una explicación completa, sino saber qué puede decirle todavía la Iglesia con honestidad."],voices:[["Émilie","Puedo aceptar que no lo sepan. Ya no puedo aceptar que me digan que no tuve suficiente fe."],["Pastor Daniel","Nuestra esperanza debe sobrevivir a nuestras explicaciones demasiado rápidas."]],prompt:"¿Qué respuesta le parece más fiel?",options:[
    "Afirmar que Dios tenía un propósito preciso, aunque siga siendo incomprensible.",
    "Reconocer el misterio, llorar con ella y rechazar que la muerte se atribuya a una falta de fe.",
    "Insistir en la esperanza de la resurrección y situar la sanidad dentro de esa promesa definitiva.",
    "Invitar a Émilie a seguir buscando una experiencia renovada del Espíritu antes de concluir que Dios guarda silencio."
  ]},
  n_call:{title:"El llamado cuestionado",meta:"Relato 2 · Vocación y reconocimiento",body:["Nicolas está convencido de que Dios lo llama a dejar su trabajo para ser misionero. Su pareja está preocupada, sus finanzas son frágiles y los responsables de la Iglesia consideran que el proyecto carece de preparación.","Nicolas responde que la obediencia no puede depender de la aprobación de un comité."],voices:[["Nicolas","Pido a la Iglesia que me apoye, no que decida si Dios me ha hablado."],["Claire","Un llamado que compromete a otras personas también debe poder ser discernido por ellas."]],prompt:"¿Qué consejo le daría?",options:[
    "Seguir el llamado recibido, incluso sin validación institucional, si su conciencia permanece convencida.",
    "Esperar una confirmación clara de la Iglesia y de su pareja antes de tomar una decisión irreversible.",
    "Comenzar con una misión limitada que permita probar el llamado sin romper de inmediato todos los equilibrios.",
    "Considerar que la oposición reiterada probablemente indica que el llamado no es auténtico."
  ]},
  n_doubt:{title:"La fe agrietada",meta:"Relato 3 · Duda intelectual",body:["Aline coordina desde hace años un grupo bíblico. Después de varias lecturas históricas, ya no sabe cómo comprender algunos relatos bíblicos y teme engañar a los participantes.","Piensa dimitir inmediatamente y mantener sus preguntas en secreto para no inquietar a los más jóvenes."],voices:[["Aline","No quiero enseñar una certeza que ya no tengo."],["Léa","Tal vez los jóvenes también necesiten ver una fe capaz de hacer preguntas."]],prompt:"¿Qué le propondría?",options:[
    "Suspender la enseñanza hasta que pueda adherirse nuevamente con claridad a la postura de la Iglesia.",
    "Continuar distinguiendo con honestidad las convicciones de la Iglesia, sus propias preguntas y las distintas lecturas cristianas.",
    "Acompañarla en un proceso teológico profundo antes de decidir sobre su ministerio.",
    "Animarla a confiar en el testimonio espiritual de la Escritura más que en las objeciones históricas."
  ]},
  n_experience:{title:"Una noche de oración",meta:"Relato 4 · Experiencia e interpretación",body:["Durante un retiro, Karim vive una experiencia intensa: calor, lágrimas y la convicción de ser profundamente amado por Dios. Después afirma que toda persona verdaderamente llena del Espíritu debería vivir algo semejante.","Varios participantes se sienten ahora espiritualmente inferiores."],voices:[["Karim","No puedo negar lo que Dios hizo. ¿Por qué no invitar a todos a buscarlo?"],["Anna","Un don puede convertirse en una norma injusta cuando se usa para medir la fe de los demás."]],prompt:"¿Cómo interpreta esta experiencia?",options:[
    "Como una visitación auténtica que debe acogerse y proponerse como experiencia normalmente accesible.",
    "Como una experiencia posiblemente auténtica, pero personal y no normativa.",
    "Como un fenómeno emocional cuyo valor debe juzgarse únicamente por sus frutos duraderos.",
    "Como una experiencia privada que no debería intervenir en la enseñanza pública de la Iglesia."
  ]},
  n_forgiveness:{title:"Perdonar sin volver",meta:"Relato 5 · Reconciliación y límites",body:["Después de años de humillaciones, Thomas corta todo contacto con su padre. Dice haberlo perdonado ante Dios, pero se niega a retomar la relación mientras no haya un cambio serio y visible.","Un familiar le reprocha que contradice el Evangelio de la reconciliación."],voices:[["Thomas","No quiero castigar a mi padre. Simplemente ya no puedo darle el mismo acceso a mi vida."],["Samuel","El perdón cristiano no elimina necesariamente todas las consecuencias."]],prompt:"¿Qué comprensión del perdón sostiene?",options:[
    "El perdón auténtico implica retomar la relación, aunque sea progresivamente.",
    "El perdón puede concederse interiormente manteniendo al mismo tiempo una distancia protectora.",
    "El perdón relacional depende del reconocimiento del daño y de un cambio observable.",
    "La Iglesia no debería definir en lugar de Thomas qué exige concretamente el perdón en esta historia."
  ]},
  n_community:{title:"Quedarse o partir",meta:"Relato 6 · Fidelidad a una comunidad",body:["Sofia ya no se reconoce en las orientaciones de su Iglesia, aunque allí mantiene relaciones profundas y ha crecido. No existe una falta grave; el desacuerdo se refiere al culto, el gobierno y la enseñanza.","Una nueva comunidad corresponde mucho mejor a sus convicciones."],voices:[["Sofia","No sé si partir sería una liberación honesta o una incapacidad para convivir con las diferencias."],["Daniel","La fidelidad cristiana a veces es local y concreta, pero no es cautividad."]],prompt:"¿Qué principio debería guiar su decisión?",options:[
    "Quedarse mientras se anuncie fielmente el Evangelio esencial, aceptando las diferencias secundarias.",
    "Unirse en paz a una Iglesia más coherente con sus convicciones, sin dramatizar la salida.",
    "Preguntar primero si puede contribuir a una evolución interna antes de decidir.",
    "Someter su decisión a los responsables que conocen su recorrido y aceptar su consejo."
  ]},
  n_failure:{title:"Después de la caída",meta:"Relato 7 · Fracaso moral y restauración",body:["Un responsable apreciado reconoce una falta grave que no implica violencia, pero destruye la confianza de muchas personas. Dimite inmediatamente y pregunta si algún día podrá volver a ejercer un ministerio público.","Algunos hablan de gracia y restauración; otros consideran que ciertas responsabilidades exigen una confianza que no puede simplemente reconstruirse."],voices:[["El responsable","No exijo volver. Pregunto si mi futuro queda definido para siempre por mi falta."],["Claire","El perdón, la pertenencia y la aptitud para dirigir son tres cuestiones diferentes."]],prompt:"¿Qué orientación elegiría?",options:[
    "Después del arrepentimiento y el acompañamiento, todo ministerio debería seguir siendo teóricamente accesible.",
    "La restauración espiritual es posible, pero algunas funciones de autoridad pueden permanecer definitivamente cerradas.",
    "No existe una regla general: la decisión debe depender de la falta, las víctimas, el tiempo y los frutos observables.",
    "La prioridad debe ser proteger a la comunidad; no debería contemplarse el regreso a una función pública."
  ]},
  n_belonging:{title:"Una fe sin certeza",meta:"Relato 8 · Pertenencia y confesión",body:["Después de varios años de duda, Julien ya no sabe si puede afirmar las principales doctrinas cristianas. Sin embargo, desea continuar participando en la vida de la Iglesia, sirviendo comidas y acompañando a sus amigos.","Pregunta si todavía puede considerarse miembro sin pronunciar una confesión que ya no cree honestamente."],voices:[["Julien","No quiero mentir ni perder todas las relaciones que construyeron mi vida."],["Marc","Una Iglesia debe poder decir lo que confiesa, pero también debe saber acoger a quienes buscan."]],prompt:"¿Qué respuesta le daría?",options:[
    "Puede participar ampliamente, pero la condición de miembro supone una confesión mínima de fe.",
    "Puede seguir siendo miembro durante un período abierto de búsqueda, sin calendario impuesto.",
    "Su bautismo y su historia eclesial fundamentan una pertenencia más profunda que sus certezas actuales.",
    "Debería dejar formalmente la Iglesia, aunque siga siendo bienvenido como amigo y participante."
  ]}
};

const ES_CHURCH = {
  succession:{date:"12 de septiembre de 2026",place:"Consejo extraordinario",title:"¿Quién dirigirá la Iglesia después de Daniel?",body:["Daniel Morel confirma que dejará la Iglesia el próximo verano. Hasta ahora concentraba la enseñanza, la visión y una gran parte de las decisiones pastorales.","El consejo debe elegir una organización provisional. Esta decisión también orientará la selección del futuro pastor."],voices:[["Daniel Morel","Una transición sana exige que la Iglesia no dependa de una sola persona."],["Marc Vidal","La asamblea debe conservar la última palabra. Es ella quien reconoce a sus responsables."],["Claire Aubert","Una estructura externa también puede proteger a una comunidad de sus propios puntos ciegos."]],prompt:"¿Qué organización provisional defendería?",options:[
    "Una dirección colegiada de ancianos, responsable ante la asamblea.",
    "Un pastor interino con una autoridad clara hasta la contratación definitiva.",
    "Un equipo local acompañado por la unión de Iglesias, con capacidad de mediación.",
    "Una asamblea mensual en la que las decisiones importantes se voten directamente."
  ]},
  baptism:{date:"18 de octubre de 2026",place:"Entrevista pastoral",title:"Élise pide un nuevo bautismo.",body:["Élise fue bautizada de niña en una parroquia luterana. Después de una profunda conversión personal, desea ser bautizada por inmersión.","Su antiguo pastor afirma que su primer bautismo sigue siendo plenamente válido. Sin embargo, Élise desea realizar un acto personal y público."],voices:[["Élise Martin","No quiero despreciar lo que hicieron mis padres. Pero hoy soy yo quien quiere responder a Dios."],["Anna Keller","El bautismo habla ante todo de la gracia de Dios, no solamente de nuestra comprensión."],["Marc Vidal","En el Nuevo Testamento vemos personas que creen y después son bautizadas."]],prompt:"¿Qué solución propondría?",options:[
    "Organizar un bautismo sobre profesión de fe, considerado como su bautismo cristiano.",
    "Reconocer su bautismo infantil y organizar una profesión pública de fe.",
    "Permitir que Élise elija después de un proceso que presente honestamente las dos posturas.",
    "Aplazar la decisión hasta que la Iglesia adopte una postura doctrinal común."
  ]},
  prophecy:{date:"22 de noviembre de 2026",place:"Culto dominical",title:"Una palabra sobre el futuro pastor.",body:["Durante un tiempo de oración, Sarah afirma haber recibido una convicción precisa: el futuro pastor ya estaría presente en la Iglesia y debería ser reconocido antes de Pascua.","El comité de búsqueda acaba de constituirse. Varios miembros están profundamente conmovidos."],voices:[["Sarah Benali","No pretendo decidir en lugar de la Iglesia. Pero creo que Dios nos está advirtiendo."],["Claire Aubert","Una palabra tan precisa puede influir en todo el proceso."],["Daniel Morel","El Nuevo Testamento pide no despreciar las profecías y examinarlo todo."]],prompt:"¿Cómo debe tratar el consejo esta palabra?",options:[
    "Recibirla públicamente y someterla después al discernimiento de varios responsables.",
    "Considerarla una impresión personal que debe permanecer fuera del proceso oficial.",
    "Suspender la búsqueda durante unas semanas para orar y comprobar si la palabra se confirma.",
    "Recordar que este tipo de revelación normativa no debe dirigir la vida de la Iglesia."
  ]},
  budget:{date:"13 de diciembre de 2026",place:"Reunión presupuestaria",title:"Treinta mil euros, cinco necesidades.",body:["Un legado inesperado proporciona a la Iglesia un margen de 30.000 €. Los cinco proyectos son serios, pero el consejo decide financiar solamente dos.","Cada responsable defiende una prioridad diferente."],voices:[["Samuel Costa","El centro de acogida ya rechaza familias todas las semanas."],["Léa Fontaine","Nuestros adolescentes conocen los cantos, pero muchos no saben explicar su fe."],["Claire Aubert","Una Iglesia que no forma a sus responsables prepara sus futuras crisis."]],prompt:"Elija exactamente dos proyectos para financiar.",options:[
    "Crear un servicio de asistencia alimentaria y jurídica en el barrio.",
    "Financiar una campaña local de evangelización y testimonios.",
    "Formar teológicamente a los responsables y futuros predicadores.",
    "Contratar a media jornada a una responsable de jóvenes.",
    "Renovar la sala para la Cena, la música y la accesibilidad."
  ]},
  ecumenism:{date:"17 de enero de 2027",place:"Invitación externa",title:"Una acogida nocturna con la parroquia vecina.",body:["La parroquia católica San Martín propone abrir conjuntamente un refugio de invierno para personas sin hogar, con comunicación y oración comunes.","Algunos miembros temen que una cooperación visible haga pensar que las divergencias doctrinales son secundarias."],voices:[["Samuel Costa","Las personas que duermen en la calle no nos preguntarán primero por nuestra doctrina de la justificación."],["Marc Vidal","Servir juntos es posible. Orar como si todas las diferencias estuvieran resueltas es otra cosa."],["Anna Keller","La unidad cristiana a veces debe hacerse visible."]],prompt:"¿Qué forma de colaboración aceptaría?",options:[
    "Una colaboración completa, incluida una oración común en la inauguración.",
    "Cooperar en la acción social, pero sin celebración religiosa común.",
    "Aceptar después de adoptar una declaración doctrinal común mínima.",
    "Rechazar la colaboración institucional y apoyar por separado a una asociación laica."
  ]},
  communion:{date:"21 de febrero de 2027",place:"Preparación del culto",title:"¿Quién puede participar en la Cena?",body:["Una familia recién llegada desea participar en la Cena. Los padres confiesan la fe cristiana, pero no son miembros de ninguna Iglesia y sus adolescentes no están bautizados.","La Iglesia de la Esperanza nunca ha formulado una regla clara."],voices:[["Anna Keller","La mesa pertenece a Cristo, no a nuestro registro de miembros."],["Marc Vidal","La Cena también es un acto de la Iglesia hacia creyentes públicamente comprometidos."],["Élise Martin","La manera de invitar a la mesa muestra cómo nos reconocemos como cristianos."]],prompt:"¿Qué regla adoptaría?",options:[
    "La Cena está abierta a toda persona que confiese personalmente la fe en Cristo.",
    "Está abierta a creyentes bautizados, miembros o reconocidos por una Iglesia cristiana.",
    "Normalmente está reservada a los miembros, con acogida pastoral caso por caso.",
    "Debe seguir una disciplina litúrgica común y estable de la Iglesia."
  ]},
  grace:{date:"14 de marzo de 2027",place:"Entrevista pastoral",title:"Julien dice que ya no cree.",body:["Julien, miembro desde hace quince años, explica que ya no consigue confesar la fe cristiana. Pide que su nombre sea retirado de la lista de miembros.","Su familia pide al consejo que no trate una crisis profunda como una decisión definitiva. Sin embargo, Julien se niega a que la Iglesia hable en su lugar."],voices:[["Julien Rey","No quiero provocar a la Iglesia. Solo pido que mis palabras se tomen en serio."],["Marc Vidal","Podemos reconocer que una persona se aleja sin pretender conocer definitivamente su corazón."],["Claire Aubert","Nuestra comprensión de la perseverancia cambia la manera de nombrar lo que le ocurre."]],prompt:"¿Cómo describe y trata la Iglesia esta situación?",options:[
    "Después de un tiempo de acompañamiento, reconocer que ya no manifiesta la fe y poner fin a su condición de miembro.",
    "Reconocer que una persona puede abandonar realmente la fe, manteniendo un acompañamiento sin presión.",
    "Suspender su condición de miembro sin decidir teológicamente qué revela este período.",
    "Considerar que su bautismo y su pertenencia a la Iglesia siguen siendo signos objetivos a pesar de su crisis actual."
  ]},
  ministry:{date:"11 de abril de 2027",place:"Asamblea general",title:"¿Puede Léa predicar regularmente?",body:["Léa enseña desde hace años a los jóvenes. Después de una predicación muy apreciada en un culto intergeneracional, varios miembros piden que se incorpore al equipo habitual de predicación.","Otros distinguen entre la enseñanza y la predicación con autoridad ante toda la Iglesia."],voices:[["Léa Fontaine","Pregunto si el don reconocido en un grupo se vuelve ilegítimo cuando los adultos entran en la sala."],["Marc Vidal","La cuestión no es la competencia, sino nuestra lectura de los textos sobre la autoridad."],["Claire Aubert","Tradiciones fieles a la Escritura no llegan todas a la misma conclusión."]],prompt:"¿Qué postura adoptaría?",options:[
    "Léa puede predicar y ejercer cualquier ministerio según sus dones y el llamado reconocido por la Iglesia.",
    "Puede predicar, pero la función de anciano sigue reservada a los hombres.",
    "Puede enseñar en distintos ámbitos, pero no asumir la predicación principal.",
    "Aplazar cualquier cambio y solicitar un estudio doctrinal con la unión de Iglesias."
  ]},
  healing:{date:"23 de mayo de 2027",place:"Noche de oración",title:"Una sanidad se anuncia demasiado pronto.",body:["Después de una oración, un miembro con una enfermedad crónica dice sentir una mejoría notable. Sarah quiere dar gracias públicamente a Dios. El doctor Luc Perrin recuerda que ningún examen ha confirmado un cambio.","La persona desea testificar, pero teme decepcionar a la Iglesia si los síntomas regresan."],voices:[["Sarah Benali","Podemos celebrar lo que Dios parece hacer sin pretender controlar lo que vendrá después."],["Dr. Luc Perrin","El testimonio puede ejercer una presión peligrosa sobre otros enfermos."],["Daniel Morel","La fe cristiana sabe agradecer y esperar al mismo tiempo."]],prompt:"¿Qué permitiría en el próximo culto?",options:[
    "Un testimonio público de sanidad, presentado como una obra recibida por la fe.",
    "Un testimonio prudente sobre la oración recibida, sin anunciar una sanidad confirmada.",
    "Esperar una confirmación médica antes de cualquier declaración pública.",
    "No convertir la sanidad en un lenguaje público central de la Iglesia."
  ]},
  doctrine:{date:"20 de junio de 2027",place:"Crisis doctrinal",title:"Se forma un grupo paralelo.",body:["Un maestro apreciado afirma que la Iglesia se ha vuelto demasiado prudente e institucional. Reúne a treinta personas en su casa y enseña que los cristianos guiados por el Espíritu ya no necesitan responsables oficiales.","Rechaza una entrevista con el consejo porque considera que toda estructura humana limita la acción de Dios."],voices:[["Sarah Benali","Su discurso utiliza el lenguaje del Espíritu para impedir cualquier corrección."],["Claire Aubert","Una doctrina que elimina toda rendición de cuentas protege sobre todo a quien la enseña."],["Marc Vidal","Examinemos también si nuestras propias decisiones han alimentado este rechazo."]],prompt:"¿Cómo responde la Iglesia?",options:[
    "Encargar a los ancianos que prohíban esa enseñanza e iniciar una disciplina formal.",
    "Convocar una asamblea extraordinaria que escuche las posturas y decida.",
    "Solicitar una mediación doctrinal a la unión de Iglesias.",
    "Mantener el diálogo sin sanción mientras no se demuestre un abuso concreto."
  ]},
  charter:{date:"29 de agosto de 2027",place:"Asamblea de inicio de curso",title:"¿Qué Iglesia quieren llegar a ser?",body:["Después de un año de decisiones, el consejo propone cuatro formulaciones para la próxima década. Todas son cristianas, pero no colocan la misma realidad en el centro.","Su última elección no resumirá toda su teología. Indicará la prioridad que, según usted, debe ordenar las demás."],voices:[["Daniel Morel","Una carta de identidad no resolverá nuestras tensiones. Dirá cuáles aceptamos llevar juntos."],["Léa Fontaine","Los jóvenes verán sobre todo si nuestras palabras corresponden a nuestras decisiones."],["Claire Aubert","Una Iglesia no puede colocar todo en el centro al mismo tiempo."]],prompt:"¿Qué formulación apoyaría?",options:[
    "Una Iglesia sometida a la Escritura, que forma discípulos y anuncia claramente el Evangelio.",
    "Una comunidad de discípulos donde la asamblea discierne, sirve y lleva unida la misión.",
    "Una Iglesia guiada por el Espíritu, abierta a los dones y atenta a lo que Dios realiza hoy.",
    "Una Iglesia arraigada en la fe histórica, que celebra los sacramentos y sirve a la ciudad."
  ]}
};

const ES_ETHICS = {
  e_shelter:{title:"Abrir el edificio",meta:"Dilema 1 · Hospitalidad y responsabilidad",body:["En pleno invierno, una familia sin alojamiento pide dormir temporalmente en una sala de la Iglesia. El edificio no está preparado para ese uso y el consejo teme riesgos materiales e institucionales. Hay varios niños presentes."],voices:[["Samuel","No podemos hablar de hospitalidad solamente cuando todo está previsto."],["Marc","Ayudar de verdad también exige no crear una situación que después seamos incapaces de sostener."]],prompt:"¿Qué decisión defendería?",options:[
    "Abrir inmediatamente durante algunas noches y buscar después una solución más segura.",
    "No alojarlos allí, pero financiar inmediatamente una solución profesional.",
    "Esperar la autorización de los colaboradores competentes antes de abrir el edificio.",
    "Rechazar el alojamiento para preservar la misión principal de la Iglesia, orientando a la familia hacia otros recursos."
  ]},
  e_donor:{title:"La donación condicionada",meta:"Dilema 2 · Dinero e independencia",body:["Un empresario propone una donación muy importante para financiar el trabajo con jóvenes. A cambio, pide que un familiar se incorpore al consejo de la asociación y que su empresa sea agradecida públicamente en cada actividad."],voices:[["Léa","Ese dinero permitiría acompañar a decenas de jóvenes que hoy rechazamos por falta de recursos."],["Claire","Una donación que compra influencia transforma silenciosamente el gobierno de la institución."]],prompt:"¿Qué respuesta elegiría?",options:[
    "Aceptar, porque los beneficios concretos para los jóvenes superan las reservas sobre la visibilidad del donante.",
    "Aceptar el reconocimiento público, pero rechazar cualquier puesto garantizado en el gobierno.",
    "Rechazar las condiciones y aceptar la donación solamente si no incluye contrapartida institucional.",
    "Rechazar totalmente la donación para evitar cualquier ambigüedad futura."
  ]},
  e_violence:{title:"Proteger antes de reconciliar",meta:"Dilema 3 · Violencia y pareja",body:["Una persona confiesa sufrir violencia reiterada por parte de su pareja, también miembro activo de la Iglesia. Pide que la información permanezca absolutamente secreta y dice que aún no está preparada para marcharse. La pareja desea comenzar una terapia conjunta."],voices:[["La persona","Quiero ayuda, pero no quiero perder el control de lo que va a suceder."],["Samuel","Una terapia de pareja puede ser peligrosa cuando una de las personas ya ejerce dominación."]],prompt:"¿Qué prioridad debe guiar el acompañamiento?",options:[
    "Organizar primero la seguridad y la ayuda especializada, aunque eso limite la confidencialidad solicitada.",
    "Respetar su ritmo y su petición de confidencialidad, preparando con ella un plan de seguridad.",
    "Proponer mediación y terapia de pareja bajo un control pastoral estricto.",
    "Confrontar públicamente a la pareja e imponer una separación inmediata como condición para permanecer en la Iglesia."
  ]},
  e_politics:{title:"Un púlpito electoral",meta:"Dilema 4 · Fe y política",body:["Ante la proximidad de unas elecciones, varios responsables consideran que un candidato defiende mucho mejor los valores cristianos. Desean invitarlo al culto y recomendar explícitamente su programa."],voices:[["Marc","El silencio de la Iglesia también es una elección política cuando están en juego principios esenciales."],["Anna","La mesa de Cristo no debe convertirse en el anexo espiritual de un partido."]],prompt:"¿Qué línea adoptaría?",options:[
    "Apoyar públicamente al candidato considerado más coherente con las convicciones cristianas.",
    "Presentar los grandes principios cristianos y comparar los programas sin indicar a quién votar.",
    "Organizar un diálogo plural con varias sensibilidades políticas representadas en la Iglesia.",
    "No utilizar el culto ni la autoridad pastoral para intervenir directamente en la decisión electoral."
  ]},
  e_truth:{title:"¿Decir toda la verdad?",meta:"Dilema 5 · Verdad y protección",body:["Una voluntaria descubre que una adolescente ha cometido un error grave. La adolescente quiere repararlo discretamente y teme que una revelación completa a su familia provoque una reacción desproporcionada y humillante."],voices:[["La adolescente","Quiero asumir lo que hice. No quiero ser destruida públicamente por ello."],["Léa","La verdad cristiana no consiste solamente en exponer al máximo toda la información."]],prompt:"¿Cómo articular verdad y protección?",options:[
    "Decir inmediatamente toda la verdad a los responsables familiares competentes, sean cuales sean las consecuencias relacionales.",
    "Acompañar a la adolescente para que ella misma diga la verdad en un marco preparado y protector.",
    "Permitir una reparación discreta sin revelación completa si nadie queda expuesto a un nuevo riesgo.",
    "Dejar que la adolescente decida sola qué dirá, porque debe conservar el control de su propia historia."
  ]},
  e_exclusion:{title:"Una persona difícil de integrar",meta:"Dilema 6 · Inclusión y capacidad comunitaria",body:["Un adulto con discapacidad psíquica desea participar en todas las actividades. Sus intervenciones imprevisibles cansan a los voluntarios y a veces perturban las reuniones. Su familia pide una inclusión completa sin condiciones particulares."],voices:[["La familia","Ya ha sido excluido de todas partes en nombre de limitaciones razonables."],["Léa","La inclusión real exige recursos, no solamente una declaración de principios."]],prompt:"¿Qué respuesta comunitaria le parece justa?",options:[
    "Acogerlo en todas las actividades sin restricciones, aunque eso exija más a los voluntarios.",
    "Construir con él y su familia un acompañamiento específico, con límites revisables.",
    "Limitar su participación a las actividades en las que el equipo se siente capaz de acogerlo correctamente.",
    "Orientarlo hacia una estructura especializada mejor equipada que la Iglesia."
  ]},
  e_discipline:{title:"Una falta que se vuelve pública",meta:"Dilema 7 · Disciplina y reputación",body:["La falta de un miembro conocido se revela en las redes sociales. Los hechos son graves y parcialmente reconocidos, pero varias informaciones siguen siendo inciertas. Los medios locales piden una reacción inmediata de la Iglesia."],voices:[["Claire","El silencio puede proteger una investigación justa, pero también puede parecer que protege a la institución."],["Samuel","La primera comunicación debe pensar en las personas afectadas, no solamente en nuestra reputación."]],prompt:"¿Qué estrategia adoptaría?",options:[
    "Suspender inmediatamente a la persona y publicar una declaración clara antes de finalizar el examen interno.",
    "Anunciar la suspensión provisional, el proceso de examen y las medidas de protección, sin concluir sobre los hechos.",
    "No comunicar nada hasta haber establecido los hechos con suficiente certeza.",
    "Confiar el examen y la comunicación a una instancia externa e independiente."
  ]},
  e_ecumenism:{title:"Servir con otra Iglesia",meta:"Dilema 8 · Cooperación e identidad",body:["Una parroquia de una tradición muy diferente propone gestionar conjuntamente un servicio de alimentos. Las dos comunidades no comparten la misma comprensión de los sacramentos, el ministerio y algunos temas éticos."],voices:[["Anna","Podemos servir juntos sin fingir que todas nuestras doctrinas son idénticas."],["Marc","Una cooperación visible puede entenderse como un reconocimiento eclesial más amplio de lo que queremos expresar."]],prompt:"¿Hasta dónde cooperar?",options:[
    "Crear un proyecto plenamente común, incluidos tiempos regulares de oración y celebración.",
    "Cooperar en la acción social y la oración, manteniendo separadas las celebraciones sacramentales.",
    "Cooperar únicamente en la logística social, sin una dimensión espiritual común oficial.",
    "Desarrollar un proyecto separado para que la ayuda siga claramente vinculada a la identidad de cada Iglesia."
  ]},
  e_climate:{title:"Una inversión costosa",meta:"Dilema 9 · Creación y finanzas",body:["La Iglesia podría reducir considerablemente el impacto ambiental de su edificio, pero las obras absorberían durante varios años una parte importante del presupuesto de misión y ayuda social."],voices:[["Samuel","El cuidado de la creación no puede seguir siendo un tema de predicación sin consecuencias materiales."],["Léa","Las personas a las que ayudamos hoy no pueden esperar los beneficios futuros del edificio."]],prompt:"¿Qué prioridad daría?",options:[
    "Realizar inmediatamente las obras como expresión concreta de la responsabilidad hacia la creación.",
    "Escalonar las obras y aceptar un resultado menos ambicioso para preservar las demás misiones.",
    "Dar prioridad a los programas de evangelización y solidaridad; el edificio sigue siendo un medio secundario.",
    "Someter la elección a una votación de la asamblea después de presentar con transparencia los costes y los efectos."
  ]},
  e_conscience:{title:"La conciencia minoritaria",meta:"Dilema 10 · Comunión y desacuerdo",body:["Después de un proceso largo, la Iglesia adopta una postura ética oficial. Una minoría sigue en desacuerdo, pero desea continuar como miembro, servir y enseñar sobre otros temas sin promover públicamente su postura."],voices:[["Claire","Una confesión común necesita límites, pero no todas las divergencias tienen el mismo peso."],["Marc","Permitir el desacuerdo privado puede crear una doctrina oficial que nadie está realmente obligado a creer."]],prompt:"¿Qué lugar dar a esta minoría?",options:[
    "Exigir adhesión interior a la postura oficial para conservar cualquier responsabilidad de enseñanza.",
    "Permitir el desacuerdo privado y la enseñanza sobre otros temas, con la obligación de presentar lealmente la postura común.",
    "Permitir también un desacuerdo público argumentado en espacios claramente identificados de diálogo.",
    "No adoptar una postura institucional sobre asuntos que dividen de manera duradera a cristianos sinceros."
  ]}
};

applySpanishItems(DOCTRINE,ES_DOCTRINE);
applySpanishItems(NARRATIVE,ES_NARRATIVE);
applySpanishItems(S,ES_CHURCH);
applySpanishItems(ETHICS,ES_ETHICS);

Object.assign(A.authority,{n:"Autoridad e interpretación",l:"Escritura como norma directa",r:"Escritura recibida con la Tradición"});
Object.assign(A.governance,{n:"Gobierno eclesial",l:"Autonomía de la Iglesia local",r:"Autoridad institucional"});
Object.assign(A.sacraments,{n:"Bautismo y Cena",l:"Ordenanzas y profesión de fe",r:"Visión sacramental"});
Object.assign(A.spirit,{n:"Dones espirituales",l:"Gran reserva",r:"Continuidad carismática"});
Object.assign(A.salvation,{n:"Gracia y salvación",l:"Soberanía y perseverancia",r:"Respuesta libre y gracia resistible"});
Object.assign(A.mission,{n:"Misión",l:"Prioridad del anuncio",r:"Misión integral y justicia"});
Object.assign(A.worship,{n:"Culto",l:"Sencillez y flexibilidad",r:"Liturgia histórica"});
Object.assign(A.ministry,{n:"Ministerios",l:"Funciones diferenciadas",r:"Acceso igualitario a los ministerios"});

T["Baptiste"].a="bautista";
T["Réformée"].a="reformada";
T["Wesleyenne"].a="wesleyana";
T["Pentecôtiste / charismatique"].a="pentecostal y carismática";
T["Anabaptiste"].a="anabautista";
T["Anglicane"].a="anglicana";
T["Luthérienne"].a="luterana";
T["Évangélique non confessionnelle"].a="evangélica no denominacional";

const ES_ROLES={
  daniel:"Pastor principal saliente",claire:"Docente de teología, sensibilidad reformada",marc:"Anciano, vinculado a la herencia bautista",sarah:"Responsable de oración, sensibilidad carismática",samuel:"Responsable de acción social",anna:"Música, atenta a la liturgia",lea:"Responsable de jóvenes",elise:"Nueva miembro, bautizada de niña",luc:"Médico y miembro de la Iglesia",julien:"Miembro de larga trayectoria en crisis de fe"
};
Object.entries(ES_ROLES).forEach(([key,role])=>{if(P[key])P[key][2]=role});

Object.assign(MODE_DEFINITIONS.doctrine,{
  title:"Mis convicciones",short:"Cuestionario doctrinal",tag:"Camino teórico",
  description:"Definir explícitamente lo que cree sobre la Escritura, la salvación, el bautismo, la Iglesia, los dones y la misión.",
  lead:"Un cuestionario directo para cartografiar sus convicciones declaradas. Cada respuesta puede indicarse como convicción firme, postura actual o cuestión todavía abierta.",
  details:["12 preguntas doctrinales","Se tiene en cuenta el grado de certeza","Aproximadamente 8 a 12 minutos"],
  notice:"Este modo es preciso para las doctrinas explícitas, pero todavía no muestra cómo las aplica ante personas y consecuencias reales."
});
Object.assign(MODE_DEFINITIONS.narrative,{
  title:"Caminos de fe",short:"Narración personal",tag:"Camino existencial",
  description:"Seguir historias de duda, llamado, sufrimiento, experiencia espiritual, perdón y pertenencia.",
  lead:"Usted no dirige una institución. Acompaña a personas cuya fe atraviesa una prueba. Sus respuestas revelan su teología pastoral y su manera de interpretar la experiencia.",
  details:["8 relatos humanos","Decisiones sin respuesta perfecta","Aproximadamente 10 a 14 minutos"],
  notice:"Los personajes son ficticios. Las situaciones buscan revelar sus prioridades, no evaluar su capacidad profesional de consejo pastoral."
});
Object.assign(MODE_DEFINITIONS.church,{
  title:"La Iglesia de la Esperanza",short:"Simulación de decisiones",tag:"Camino práctico",
  description:"Tomar durante un año las decisiones de una Iglesia en transición: gobierno, bautismo, profecía, presupuesto, ministerios y crisis doctrinal.",
  lead:"Usted entra en el consejo de una comunidad protestante evangélica atravesada por varias sensibilidades. Las decisiones tienen consecuencias y algunas situaciones hacen eco de elecciones anteriores.",
  details:["11 expedientes eclesiales","Personajes recurrentes","Aproximadamente 15 a 20 minutos"],
  notice:"Ninguna opción representa la respuesta oficialmente correcta. Cada modelo protege determinados valores y acepta determinados riesgos."
});
Object.assign(MODE_DEFINITIONS.ethics,{
  title:"Fe y dilemas",short:"Discernimiento ético",tag:"Camino ético",
  description:"Arbitrar entre principios, consecuencias, conciencia, protección de las personas, justicia y responsabilidad institucional.",
  lead:"Diez situaciones confrontan varios bienes legítimos: verdad y protección, hospitalidad y responsabilidad, unidad y conciencia, misión e independencia.",
  details:["10 dilemas éticos","Prioridades y riesgos explicitados","Aproximadamente 12 a 16 minutos"],
  notice:"Este recorrido no establece una clasificación entre perfiles «conservadores» y «progresistas». Analiza sobre todo su método de discernimiento."
});
