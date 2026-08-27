/* ------------------------------------------------------------------
   Contenido
   Dieciocho paradas entre el Eoceno y el gato que duerme en el sofá.
   Las fechas siguen la literatura citada al pie de cada ficha; donde
   los métodos no coinciden se dice el rango, no un número redondo.
   ------------------------------------------------------------------ */
window.DATA = (function () {
  'use strict';

  const EJES = {
    diente: 'dentición',
    garra: 'garras y manos',
    vista: 'sentidos',
    marcha: 'locomoción',
    tamano: 'talla y dieta',
    reparto: 'repartos geográficos',
    genes: 'genoma'
  };

  const T = [
    {
      id: 'carnivoraformes', ma: 56, edad: '56 Ma', rango: '56–48 Ma',
      epoca: 'Eoceno inicial',
      titulo: 'La tijera que fundó un orden',
      taxon: 'Carnivoraformes',
      nota: 'Depredadores pequeños, de cuerpo largo y patas cortas, buenos trepadores. No son gatos ni perros todavía: son el tronco del que salen ambos.',
      ejes: ['diente', 'tamano'],
      cambio: 'Un par de dientes cambia de oficio. El cuarto premolar superior y el primer molar inferior dejan de machacar y pasan a cruzarse como las hojas de una tijera. Ese par carnicero —la pareja carnasial— es el rasgo que define al grupo y sigue funcionando igual, sin rediseño, cincuenta y seis millones de años después.',
      evidencia: 'Los primeros carnivoraformes aparecen en el hemisferio norte alrededor del máximo térmico del Paleoceno-Eoceno y se dispersan de Europa a Norteamérica cerca de ese límite. Los loci carnasiales (P4, m1 y dP3) son el criterio diagnóstico del grupo.',
      fuentes: ['sole2014', 'werdelin2010'],
      medidas: 'unos 15 cm a la cruz · 1–3 kg',
      sello: { tipo: 'animal', esp: 'miacido', tinta: 'umber', acento: 'diente' , talla: 15}
    },
    {
      id: 'feliformes', ma: 50, edad: '≈50 Ma', rango: '50–40 Ma',
      epoca: 'Eoceno',
      titulo: 'La rama se parte en dos',
      taxon: 'Feliformia / Caniformia',
      nota: 'Dos maneras de ser carnívoro. Una llevará a los perros, los osos y las focas; la otra, a las hienas, las mangostas y los gatos.',
      ejes: ['vista', 'tamano'],
      cambio: 'La marca de la rama felina no está en los dientes sino en el oído: la bula timpánica, la cámara ósea que envuelve el oído medio, queda dividida en dos compartimentos por un tabique. Los caniformes conservan una cámara simple. Es un detalle mínimo del cráneo, invisible en el animal vivo, y es el que permite decir de un fósil suelto de qué lado del árbol cayó.',
      evidencia: 'El registro fósil de feliformes inequívocos empieza a mediados del Eoceno; las estimaciones moleculares sitúan la separación algo antes. Ninguna de las dos ramas tenía todavía el aspecto de sus descendientes.',
      fuentes: ['werdelin2010', 'turner1997'],
      medidas: 'talla de jineta: unos 18 cm a la cruz',
      sello: { tipo: 'animal', esp: 'feliforme', tinta: 'forest', acento: 'oido' , talla: 18}
    },
    {
      id: 'nimravidos', ma: 40, edad: '40–23 Ma', rango: '40–23 Ma',
      epoca: 'Eoceno tardío – Oligoceno',
      titulo: 'Gatos que no eran gatos',
      taxon: 'Nimravidae',
      nota: 'Cuerpo de felino, colmillos de sable, cola corta. Aparecen quince millones de años antes que el primer gato verdadero y no dejan descendencia.',
      ejes: ['diente', 'marcha'],
      cambio: 'El molde del felino —cráneo corto, mordida potente, emboscada— se fabrica aquí por primera vez, en una familia aparte. Varios nimrávidos alargan además el canino superior hasta convertirlo en cuchillo. Es una de al menos cinco veces que el diente de sable aparece por separado entre los mamíferos carnívoros, sin que un linaje copie al otro.',
      evidencia: 'La familia se extingue al final del Oligoceno, hacia los 23 Ma. Los estudios de reemplazo dentario muestran convergencia incluso en los caninos de leche de nimrávidos, félidos y barbourofélidos: tres linajes distintos resolviendo el mismo problema con la misma pieza.',
      fuentes: ['barrett2021', 'anton2013'],
      medidas: 'entre lince y leopardo: 45–70 cm a la cruz',
      sello: { tipo: 'animal', esp: 'nimravido', tinta: 'slate', acento: 'sable' , talla: 55}
    },
    {
      id: 'proailurus', ma: 25, edad: '≈25 Ma', rango: '30–20 Ma',
      epoca: 'Oligoceno tardío',
      titulo: 'El primer gato',
      taxon: 'Proailurus lemanensis',
      nota: 'Nueve kilos, cola larga, tobillos flexibles. Vive entre el suelo y los árboles, como una jineta grande.',
      ejes: ['garra', 'marcha'],
      cambio: 'Con Proailurus aparece el paquete que todavía llevamos en casa: uña retráctil, muñeca capaz de rotar, dedos que agarran. La uña no se saca con un músculo, se saca dejando de tirar: unos ligamentos elásticos la mantienen recogida y el animal la protrae contrayendo a la vez flexores y extensores del antebrazo. Guardada, no se gasta contra el suelo.',
      evidencia: 'Los restos mejor conocidos vienen de Saint-Gérand-le-Puy, en Francia. Algunos materiales llevan la primera aparición del género hacia los 30 Ma, lo que lo solapa con los últimos nimrávidos.',
      fuentes: ['werdelin2010', 'gonyea1975'],
      medidas: '≈25 cm a la cruz · unos 9 kg',
      sello: { tipo: 'animal', esp: 'proailurus', tinta: 'forest', acento: 'garra' , talla: 25}
    },
    {
      id: 'pseudaelurus', ma: 18.5, edad: '20–16 Ma', rango: '20–16 Ma',
      epoca: 'Mioceno inicial',
      titulo: 'Cruzar por el norte',
      taxon: 'Pseudaelurus, Styriofelis, Hyperailurictis',
      nota: 'La primera radiación de la familia. Del tamaño de un lince, patas traseras largas y delanteras cortas.',
      ejes: ['reparto', 'marcha'],
      cambio: 'Los gatos salen de Eurasia y entran en Norteamérica por el puente de Beringia, en seco. Cada bajada del nivel del mar abre el paso y cada subida lo cierra; el árbol de los félidos está lleno de estos vaivenes. De Styriofelis saldrá la subfamilia Felinae, es decir, todos los gatos vivos que no son grandes rugidores.',
      evidencia: 'Lo que antes se metía entero en el género Pseudaelurus se reparte hoy en al menos tres géneros. La entrada en Norteamérica se fecha alrededor de los 18,5 Ma.',
      fuentes: ['werdelin2010', 'turner1997'],
      medidas: 'talla de lince: unos 45 cm a la cruz',
      sello: { tipo: 'lamina', esp: 'bridge', tinta: 'slate', acento: true , talla: 45}
    },
    {
      id: 'bifurcacion', ma: 16, edad: '≈16 Ma', rango: '18–14 Ma',
      epoca: 'Mioceno medio',
      titulo: 'Dos maneras de matar',
      taxon: 'Machairodontinae / Felinae',
      nota: 'La familia se parte según el diente. Una rama afila el canino hasta hacerlo hoja; la otra lo deja cónico y corto.',
      ejes: ['diente', 'tamano'],
      cambio: 'El canino cónico aguanta torsión: sirve para sujetar una presa que forcejea y asfixiarla con una mordida sostenida en la garganta. El canino en hoja no aguanta torsión, pero corta tejido blando con una precisión que el cónico no alcanza; obliga a inmovilizar antes la presa con las manos y a dar un tajo breve y exacto. Son dos soluciones incompatibles al mismo problema, y conviven durante casi dieciséis millones de años.',
      evidencia: 'La subfamilia de los dientes de sable se origina en el Mioceno inicial o medio; los análisis de forma de los caninos superiores muestran que las dos morfologías ocupan espacios funcionales que apenas se tocan.',
      fuentes: ['shelbourne2025', 'werdelin2010'],
      sello: { tipo: 'lamina', esp: 'twoSkulls', tinta: 'umber', acento: true }
    },
    {
      id: 'machairodus', ma: 11, edad: '12,5–8,7 Ma', rango: '12,5–8,7 Ma',
      epoca: 'Mioceno tardío',
      titulo: 'El primer sable grande',
      taxon: 'Machairodus',
      nota: 'Talla de león, cuello largo, extremidades todavía de corredor. Vive en África y Eurasia, y termina llegando a Norteamérica.',
      ejes: ['diente', 'tamano'],
      cambio: 'El sable se hace grande. Con él cambia todo el delantero del animal: el cuello se alarga y se musculariza para acompañar el golpe de cabeza, y la mandíbula se abre mucho más que en un gato actual, porque unos caninos así necesitan sitio para pasar. Al mismo tiempo, en paralelo, los barbourofélidos —que no son félidos— construyen su propio sable.',
      evidencia: 'Machairodus se fecha entre 12,5 y 8,7 Ma. Barbourofelidae se considera grupo hermano de Felidae, y hay quien lo interpreta como la rama tardía de los nimrávidos: el mismo diseño otra vez, en otra familia.',
      fuentes: ['anton2013', 'werdelin2010'],
      medidas: 'talla de león: ≈100 cm a la cruz',
      sello: { tipo: 'animal', esp: 'machairodus', tinta: 'ochre', acento: 'sable' , talla: 100}
    },
    {
      id: 'linajes', ma: 10.8, edad: '10,8–3,4 Ma', rango: '10,8–3,4 Ma',
      epoca: 'Mioceno tardío – Plioceno',
      titulo: 'Ocho linajes en siete millones de años',
      taxon: 'Felidae, radiación moderna',
      nota: 'Todos los gatos vivos salen de ocho ramas que se separan una tras otra. La primera lleva a los grandes rugidores; la última, al gato doméstico.',
      ejes: ['reparto', 'genes'],
      cambio: 'El reloj molecular ordena la familia: Panthera se separa hacia los 10,8 Ma y después lo hacen, uno tras otro, los linajes del gato dorado asiático (9,4), el caracal (8,5), el ocelote (8,0), el lince (7,2), el puma (6,7), el gato leopardo (6,2) y, por último, Felis (3,4). Varias de esas separaciones coinciden con caídas del nivel del mar que abren paso entre continentes: la radiación es tanto geográfica como genética.',
      evidencia: 'El trabajo de referencia reconstruye al menos diez migraciones intercontinentales. Los genomas posteriores desplazan algunas fechas —el flujo génico antiguo en regiones de alta recombinación llega a inflar las divergencias en torno a un 40 %—, pero el orden de las ramas se mantiene.',
      fuentes: ['johnson2006', 'li2016'],
      sello: { tipo: 'lamina', esp: 'lineages', tinta: 'forest', acento: true }
    },
    {
      id: 'blytheae', ma: 4.4, edad: '5,95–4,10 Ma', rango: '5,95–4,10 Ma',
      epoca: 'Plioceno inicial',
      titulo: 'Los grandes empiezan en Asia',
      taxon: 'Panthera blytheae',
      nota: 'Un cráneo aplastado en la cuenca de Zanda, en el Tíbet. Talla de pantera nebulosa y parentesco con el leopardo de las nieves.',
      ejes: ['reparto', 'tamano'],
      cambio: 'Antes de este hallazgo, el fósil más antiguo de gran felino eran unos dientes de 3,6 Ma de Laetoli. Panthera blytheae empuja el origen del género casi dos millones de años atrás y lo sitúa en Asia central, en altura, no en las sabanas africanas donde se lo buscaba.',
      evidencia: 'El material se dató entre 5,95 y 4,10 Ma. En 2023 se describió además Panthera principialis a partir de los restos de Laetoli, una forma primitiva situada en la base de la evolución interna del género.',
      fuentes: ['tseng2014', 'hemmer2023'],
      medidas: 'talla de pantera nebulosa: ≈45 cm a la cruz',
      sello: { tipo: 'animal', esp: 'blytheae', tinta: 'slate', acento: 'ojo' , talla: 45}
    },
    {
      id: 'homotherium', ma: 4, edad: '4 Ma – 12 ka', rango: '4 Ma – 12 ka',
      epoca: 'Plioceno – Pleistoceno',
      titulo: 'El sable que corría',
      taxon: 'Homotherium',
      nota: 'Delanteras largas, traseras cortas, dorso en pendiente. Colmillo más corto que el de Smilodon, aplanado y con el filo aserrado.',
      ejes: ['marcha', 'diente'],
      cambio: 'La otra manera de ser diente de sable: en vez de emboscar, perseguir. Homotherium tiene proporciones de corredor de fondo y un sable de cimitarra, ancho y serrado, hecho para cortar en carrera más que para clavar desde quieto. Ocupa cuatro continentes y aguanta hasta el final del Pleistoceno.',
      evidencia: 'En Norteamérica el género sobrevive hasta hace unos 12.000 años. Los mitogenomas antiguos sitúan la separación entre las líneas de Homotherium y Smilodon muy atrás, coherente con dos estrategias independientes desde el principio.',
      fuentes: ['paijmans2017', 'anton2013'],
      medidas: '≈110 cm a la cruz · 150–200 kg',
      sello: { tipo: 'animal', esp: 'homotherium', tinta: 'umber', acento: 'sable' , talla: 110}
    },
    {
      id: 'intercambio', ma: 3, edad: '≈3 Ma', rango: '3,0–2,5 Ma',
      epoca: 'Plioceno tardío',
      titulo: 'Bajar al sur',
      taxon: 'Linaje del ocelote',
      nota: 'Cuando el istmo de Panamá termina de cerrarse, los gatos entran a Sudamérica y encuentran un continente sin félidos.',
      ejes: ['reparto', 'tamano'],
      cambio: 'El linaje del ocelote se reparte el nuevo territorio en tallas: ocelote, margay, gato de Geoffroy, güiña, tigrillo. Es una radiación por tamaño y por altura de caza —suelo, sotobosque, copas— más que por dieta, y produce el conjunto de gatos pequeños más diverso del continente.',
      evidencia: 'La entrada acompaña al gran intercambio biótico americano. La güiña (Leopardus guigna), del bosque templado de Chile y Argentina, es hoy uno de los félidos de menor distribución del mundo.',
      fuentes: ['johnson2006', 'werdelin2010'],
      medidas: 'ocelote: 40–50 cm a la cruz · 8–16 kg',
      sello: { tipo: 'animal', esp: 'ocelote', tinta: 'brick', acento: 'ojo' , talla: 45}
    },
    {
      id: 'smilodon', ma: 2.5, edad: '2,5 Ma – 10 ka', rango: '2,5 Ma – 10 ka',
      epoca: 'Pleistoceno',
      titulo: 'Brazos antes que dientes',
      taxon: 'Smilodon',
      nota: 'Cuello y delanteras enormes, cola corta, cráneo con la mandíbula capaz de abrirse casi en ángulo recto.',
      ejes: ['diente', 'marcha'],
      cambio: 'Un canino de veinte centímetros y sección de hoja se rompe si la presa se mueve. Smilodon resuelve el problema por delante del diente: agarra y clava a la presa contra el suelo con unos brazos desproporcionados y sólo entonces muerde, en la garganta, una vez. La mordida no es especialmente fuerte —lo es menos que la de un león—, porque la fuerza la ponen las manos.',
      evidencia: 'Las especies americanas se extinguen hace unos 10.000 años. Los mitogenomas antiguos confirman que Smilodon y Homotherium son ramas profundamente separadas dentro de los dientes de sable.',
      fuentes: ['paijmans2017', 'anton2013'],
      medidas: 'Smilodon fatalis: ≈100 cm a la cruz · 160–280 kg',
      sello: { tipo: 'animal', esp: 'smilodon', tinta: 'ochre', acento: 'sable' , talla: 100}
    },
    {
      id: 'acinonyx', ma: 2, edad: '≈2 Ma', rango: '6,7–2 Ma',
      epoca: 'Pleistoceno inicial',
      titulo: 'Renunciar a la uña',
      taxon: 'Acinonyx jubatus',
      nota: 'Extremidades alargadas, tórax profundo, cabeza pequeña. El único félido que apostó todo a la velocidad en campo abierto.',
      ejes: ['marcha', 'garra'],
      cambio: 'El guepardo deshace la marca de la casa: sus uñas ya no se guardan del todo. Al ir siempre fuera se desafilan, pero agarran el suelo como clavos de zapatilla. Con ellas cambian las falanges, los ligamentos interfalángicos, las almohadillas —acanaladas, no lisas— y las vías respiratorias, ensanchadas para meter aire a más de ochenta kilómetros por hora. Es la excepción que confirma para qué sirve la regla.',
      evidencia: 'El linaje del puma —puma, yaguarundí y guepardo— se separa hacia 6,7 Ma; la forma moderna del guepardo se reconoce en el Pleistoceno inicial. La pérdida de retractilidad se interpreta como relajación de la presión selectiva que protegía el filo de la uña.',
      fuentes: ['gonyea1975', 'johnson2006'],
      medidas: '70–90 cm a la cruz · 35–65 kg',
      sello: { tipo: 'animal', esp: 'guepardo', tinta: 'umber', acento: 'garra' , talla: 80}
    },
    {
      id: 'spelaea', ma: 0.5, edad: '600–12 ka', rango: '600–12 ka',
      epoca: 'Pleistoceno medio y tardío',
      titulo: 'Leones sin melena',
      taxon: 'Panthera spelaea',
      nota: 'El león de las cavernas ocupa Europa y el norte de Asia hasta Alaska. Quienes lo vieron lo dibujaron sin melena y con una raya oscura en el lomo.',
      ejes: ['reparto', 'tamano'],
      cambio: 'El género Panthera aprovecha los ciclos glaciales para repartirse el mundo. El león de las cavernas no es una variedad del león africano sino una rama propia, adaptada al frío, que convive con los humanos del Paleolítico y desaparece con el resto de la megafauna.',
      evidencia: 'Los paneles de Chauvet muestran cabezas de estos leones dibujadas del natural, sin melena, hace unos 32.000 años. El ADN antiguo confirma que forman un linaje separado del de Panthera leo.',
      fuentes: ['barnett2016', 'turner1997'],
      medidas: '≈120 cm a la cruz · hasta 300 kg',
      sello: { tipo: 'animal', esp: 'spelaea', tinta: 'ochre', acento: 'ojo' , talla: 120}
    },
    {
      id: 'extincion', ma: 0.012, edad: '≈12–10 ka', rango: '13–10 ka',
      epoca: 'Fin del Pleistoceno',
      titulo: 'Se cierra el taller del sable',
      taxon: 'Machairodontinae',
      nota: 'En unos pocos miles de años desaparecen Smilodon, Homotherium y con ellos una manera de cazar que se había reinventado cinco veces.',
      ejes: ['diente', 'tamano'],
      cambio: 'Los dientes de sable caen con la megafauna de la que dependían. Un depredador tan especializado necesita presas grandes y lentas; cuando esas presas se van, no hay dieta de repuesto. Los félidos que sobreviven son todos de canino cónico: los generalistas.',
      evidencia: 'La morfología de sable había aparecido de forma independiente en maqueroidinos del Eoceno, nimrávidos, barbourofélidos, félidos machairodontinos y esparasodontos sudamericanos; y mucho antes, fuera de los mamíferos, en los gorgonopsios del Pérmico. Desde hace diez mil años no ha vuelto a aparecer.',
      fuentes: ['shelbourne2025', 'paijmans2017'],
      sello: { tipo: 'lamina', esp: 'fang', tinta: 'umber', acento: true }
    },
    {
      id: 'chipre', ma: 0.0095, edad: '≈9.500 años', rango: '9.500 años',
      epoca: 'Neolítico',
      titulo: 'Una tumba en Chipre',
      taxon: 'Felis silvestris',
      nota: 'Un gato enterrado junto a una persona en Shillourokambos. Durante veinte años fue la prueba más antigua de domesticación; ya no lo es.',
      ejes: ['genes', 'reparto'],
      cambio: 'Chipre es una isla: alguien llevó ese gato en barco. La convivencia entre humanos y félidos pequeños es, por lo tanto, muy anterior a la domesticación propiamente dicha. Pero eso es convivencia, no domesticación: llevar un animal a bordo no lo convierte en doméstico.',
      evidencia: 'Trabajos de 2025 basados en medidas óseas y ADN nuclear reinterpretan al gato de Chipre como un gato montés europeo (Felis silvestris) y no como un gato doméstico. La prueba más antigua se mueve, entonces, mucho más acá.',
      fuentes: ['vigne2004', 'science2025'],
      medidas: '≈35 cm a la cruz · 4–8 kg',
      sello: { tipo: 'animal', esp: 'montes', tinta: 'slate', acento: 'ojo' , talla: 35}
    },
    {
      id: 'domestico', ma: 0.002, edad: '≈2.000 años', rango: '1er milenio a. C. – s. I d. C.',
      epoca: 'Antigüedad',
      titulo: 'Del norte de África a todas partes',
      taxon: 'Felis catus',
      nota: 'El gato doméstico desciende del gato montés africano. No llegó a Europa con los primeros agricultores: llegó mucho después, y por mar.',
      ejes: ['genes', 'reparto'],
      cambio: 'La domesticación del gato no encaja en el relato habitual del granero y los ratones. El análisis de decenas de genomas antiguos y modernos apunta a dos expansiones desde el norte de África durante el primer milenio antes de nuestra era, y la segunda es la que forma el acervo genético del gato actual. En Europa, los primeros individuos que se agrupan genéticamente con los domésticos aparecen recién en el siglo I de nuestra era.',
      evidencia: 'Ochenta y siete genomas antiguos y modernos. La subespecie de origen es Felis lybica lybica. El proceso parece cultural antes que agrícola, ligado al papel del gato en varias sociedades del norte de África.',
      fuentes: ['science2025', 'ottoni2017'],
      medidas: '≈25 cm a la cruz · 3–5 kg',
      sello: { tipo: 'animal', esp: 'domestico', tinta: 'umber', acento: 'ojo' , talla: 25}
    },
    {
      id: 'hoy', ma: 0, edad: 'hoy', rango: 'presente',
      epoca: 'Presente',
      titulo: 'Cuarenta y una especies',
      taxon: 'Felidae',
      nota: 'Del gato herrumbroso, de un kilo, al tigre de trescientos. Todas comparten el mismo oficio y la misma dependencia.',
      ejes: ['genes', 'tamano'],
      cambio: 'Ningún félido puede dejar la carne. El gen del receptor del sabor dulce, Tas1r2, está roto en todos los que se han examinado —gato, tigre, guepardo— por una deleción de 247 pares de bases y varios codones de parada. Con la carne asegurada durante cincuenta millones de años, la maquinaria de detectar azúcares vegetales dejó de mantenerse y se degradó. La especialización tiene fecha de caducidad escrita en el genoma.',
      evidencia: 'La pseudogenización de Tas1r2 se ha encontrado además, de forma independiente, en al menos siete carnívoros no félidos de dieta exclusivamente cárnica. Cerca de dos tercios de las especies de la familia figuran hoy como amenazadas o casi amenazadas.',
      fuentes: ['li2005', 'iucn'],
      medidas: 'del gato herrumbroso (1 kg) al tigre (hasta 300 kg)',
      sello: { tipo: 'lamina', esp: 'track', tinta: 'carbon', acento: true }
    }
  ];

  /* ---- láminas de anatomía ---------------------------------------- */
  const LAMINAS = [
    {
      id: 'lam-tijera', esp: 'carnassial', tinta: 'umber',
      titulo: 'La tijera', sub: 'P4 superior / m1 inferior',
      texto: 'No son dientes que muerdan: son dos hojas que se cruzan. Al cerrar la boca, la cara interna del premolar superior roza la cara externa del molar inferior y el tejido queda cortado entre ambas, no aplastado. El desgaste deja una faceta pulida y plana —marcada en rojo— que permite reconocer un carnívoro por un solo diente suelto. Los félidos llevan la especialización al extremo: reducen la muela de moler hasta casi perderla.'
    },
    {
      id: 'lam-garra', esp: 'claw', tinta: 'forest',
      titulo: 'La uña que se guarda', sub: 'falange distal en reposo y en agarre',
      texto: 'En reposo la uña está recogida y no toca el suelo: la sostienen ahí unos ligamentos elásticos dorsales, sin gasto muscular. Para sacarla el animal contrae a la vez flexores y extensores del antebrazo y la falange distal bascula hacia delante y abajo. El resultado es una punta que no se desafila al caminar. El guepardo es la excepción de la familia: la lleva casi siempre fuera y la usa como clavo de zapatilla.'
    },
    {
      id: 'lam-ojo', esp: 'eye', tinta: 'slate',
      titulo: 'El ojo que junta luz', sub: 'pupila vertical y tapete lúcido',
      texto: 'Detrás de la retina hay una lámina reflectante, el tapete lúcido, que devuelve la luz que no se absorbió en el primer paso y le da al fotorreceptor una segunda oportunidad. Es lo que hace brillar los ojos de un gato en la noche y lo que le permite ver con una fracción de la luz que necesitamos nosotros. La pupila en hendidura, propia de los cazadores pequeños al acecho, cierra mucho más que una redonda y protege esa retina sensible a plena luz.'
    },
    {
      id: 'lam-sable', esp: 'sabreSkull', tinta: 'ochre',
      titulo: 'Morder con un cuchillo', sub: 'cráneo machairodontino',
      texto: 'Un canino largo y aplanado obliga a rediseñar la cabeza entera: la mandíbula se abre mucho más —hasta el doble que en un gato actual—, el músculo temporal pierde altura para no estorbar esa apertura y la fuerza de la mordida baja. La potencia se traslada al cuello y a las extremidades anteriores, que sujetan la presa mientras el diente hace un solo corte. Es un sistema de precisión, no de fuerza bruta, y por eso mismo es frágil.'
    }
  ];

  /* ---- fuentes ----------------------------------------------------- */
  const FUENTES = {
    sole2014: 'Solé, F. et al. (2014). «Dental and tarsal anatomy of ‘Miacis’ latouri and a phylogenetic analysis of the earliest carnivoraforms». Journal of Vertebrate Paleontology 34(1).',
    werdelin2010: 'Werdelin, L., Yamaguchi, N., Johnson, W. E. y O’Brien, S. J. (2010). «Phylogeny and evolution of cats (Felidae)». En Biology and Conservation of Wild Felids. Oxford University Press.',
    turner1997: 'Turner, A. y Antón, M. (1997). The Big Cats and Their Fossil Relatives. Columbia University Press.',
    anton2013: 'Antón, M. (2013). Sabertooth. Indiana University Press.',
    barrett2021: 'Barrett, P. Z. (2021). «The largest hoplophonine and a complex new hypothesis of nimravid evolution».',
    gonyea1975: 'Gonyea, W. y Ashworth, R. (1975). «The form and function of retractile claws in the Felidae and other representative carnivorans». Journal of Morphology 145(2).',
    shelbourne2025: 'Shelbourne, T. et al. (2025). «Morphological diversity of saber-tooth upper canines and its functional implications». The Anatomical Record.',
    johnson2006: 'Johnson, W. E. et al. (2006). «The Late Miocene radiation of modern Felidae: a genetic assessment». Science 311, 73–77.',
    li2016: 'Li, G. et al. (2016). «Phylogenomic evidence for ancient hybridization in the genomes of living cats (Felidae)». Genome Research 26, 1–11.',
    tseng2014: 'Tseng, Z. J. et al. (2014). «Himalayan fossils of the oldest known pantherine establish ancient origin of big cats». Proceedings of the Royal Society B 281, 20132686.',
    hemmer2023: 'Hemmer, H. (2023). «The identity of the “lion”, Panthera principialis sp. nov., from the Pliocene Tanzanian site of Laetoli». Palaeobiodiversity and Palaeoenvironments.',
    paijmans2017: 'Paijmans, J. L. A. et al. (2017). «Evolutionary history of saber-toothed cats based on ancient mitogenomics». Current Biology 27, 3330–3336.',
    barnett2016: 'Barnett, R. et al. (2016). «Mitogenomics of the extinct cave lion, Panthera spelaea, resolve its position within the Panthera cats». Open Quaternary 2.',
    vigne2004: 'Vigne, J.-D. et al. (2004). «Early taming of the cat in Cyprus». Science 304, 259.',
    ottoni2017: 'Ottoni, C. et al. (2017). «The palaeogenetics of cat dispersal in the ancient world». Nature Ecology & Evolution 1, 0139.',
    science2025: '«The dispersal of domestic cats from North Africa to Europe around 2000 years ago». Science (2025), doi 10.1126/science.adt2642.',
    li2005: 'Li, X. et al. (2005). «Pseudogenization of a sweet-receptor gene accounts for cats’ indifference toward sugar». PLoS Genetics 1(1), e3.',
    iucn: 'IUCN SSC Cat Specialist Group. Lista de especies de Felidae y estado de conservación.'
  };

  return { EJES, T, LAMINAS, FUENTES };
})();
