import type { Lesson } from './lessons';

export const FARMACOLOGIABASICA_LESSONS: Record<string, Lesson> = {
  "De la formulación a la circulación": {
    "goal": "Reconstruir el recorrido de un principio activo por vía oral, distinguir la fracción absorbida de la que alcanza la circulación sistémica y calcular una biodisponibilidad en un modelo con datos suficientes.",
    "opening": "En una simulación dos comprimidos contienen la misma cantidad de A. En el primero, una hora después, se detecta una concentración plasmática mayor. Al día siguiente el equipo termina de analizar todas las muestras y observa áreas bajo la curva muy parecidas. Una estudiante pregunta cómo puede haber llegado «más A» al principio y una cantidad parecida al final. Para responder conviene separar tres preguntas. ¿Qué salió de la formulación? ¿Qué llegó a la sangre sin transformarse? ¿Durante cuánto tiempo se pudo medir?",
    "sections": [
      [
        "El punto de partida es la forma farmacéutica",
        "El principio activo es el componente responsable de la actividad farmacológica prevista. En un comprimido comparte espacio con otras sustancias, los excipientes, que pueden contribuir a mantener su forma, favorecer su desintegración o controlar la salida del activo. El envase declara una cantidad bajo ciertas especificaciones. Esa cifra describe el contenido de la unidad y todavía no informa cuánto alcanzará la circulación sistémica ni con qué rapidez.",
        "Imagina un comprimido convencional que, en contacto con líquido, se divide en numerosos fragmentos. La separación física en partes más pequeñas se llama desintegración. En cambio, la disolución implica que moléculas o iones del compuesto pasen a estar dispersos a escala molecular en el líquido. Un fragmento puede seguir siendo sólido después de separarse. Ver desaparecer la forma original del comprimido no demuestra que todo el principio activo se haya disuelto.",
        "A igualdad de otras condiciones, fragmentar un sólido puede aumentar la superficie en contacto con el medio y facilitar la disolución. También importan la solubilidad, la composición del medio y las características de la formulación. Una solución oral ya contiene el soluto disuelto, aunque eso no garantiza que permanezca así al cambiar las condiciones ni que atraviese con facilidad una barrera biológica. Cada etapa plantea una pregunta diferente."
      ],
      [
        "Atravesar la pared intestinal",
        "Para muchos fármacos administrados por vía oral, el intestino delgado es un lugar importante de absorción por su extensa superficie. La sustancia disuelta debe atravesar barreras celulares. Algunas moléculas pueden difundirse a través de membranas según sus propiedades y el gradiente de concentración. Otras interactúan con proteínas transportadoras que facilitan su entrada o favorecen su retorno hacia el contenido intestinal.",
        "Dos propiedades ayudan a entender por qué algo puede quedar rezagado. Una solubilidad limitada reduce la cantidad que se encuentra disuelta y disponible para atravesar la pared. Una permeabilidad baja dificulta el paso incluso si hay suficiente sustancia en solución. La rapidez con que el contenido avanza por el tubo digestivo también modifica el tiempo disponible para estos procesos.",
        "En un ejercicio experimental, el preparado A queda casi completamente disuelto en el medio y cruza lentamente una barrera de estudio. El preparado B atraviesa con facilidad la barrera cuando está disuelto, pero al final del ensayo conserva una parte importante como sólido. Para A conviene investigar la permeabilidad en el modelo. Para B, la liberación y la disolución. Esas observaciones orientan hipótesis. Trasladarlas a una persona exigiría evidencia adicional."
      ],
      [
        "El primer paso y el significado de «sistémico»",
        "Sigue una molécula que atravesó la superficie intestinal. Puede experimentar transformación en la pared intestinal. Una parte importante de la sangre que drena el tubo digestivo se dirige al hígado a través de la circulación portal. Allí también puede ocurrir metabolismo antes de que el compuesto llegue a la circulación general. En conjunto, esas transformaciones previas a su llegada sistémica contribuyen al llamado efecto de primer paso.",
        "Si el análisis sigue exclusivamente la molécula original, una molécula transformada deja de contarse como tal, aunque el metabolito formado pueda tener actividad. Por eso hay que indicar qué sustancia midió el laboratorio. Dos informes podrían referirse al mismo producto y responder preguntas distintas si uno mide el compuesto original y el otro incluye un metabolito.",
        "En farmacocinética se usa F para representar la fracción de la cantidad administrada que alcanza la circulación sistémica como compuesto inalterado. Para una entrada intravenosa completa de la sustancia de referencia, F se considera 1. Esa referencia permite estudiar otras vías. No implica que la sustancia permanezca toda en el plasma después de entrar. La distribución y la eliminación pueden comenzar enseguida."
      ],
      [
        "Un balance con cien fichas",
        "Coloca cien fichas sobre la mesa. Representan cien unidades de una sustancia ficticia administrada por vía oral. Deja veinte en la zona que representa el interior del intestino y mueve ochenta a la siguiente etapa. De esas ochenta, ocho se transforman en la pared intestinal. Quedan 72 unidades originales que llegan al hígado. Allí se transforman otras dieciocho. Alcanzan la circulación general 54 unidades sin cambios.",
        "Comprueba la cuenta desde el final. Las 54 unidades originales que llegan a la circulación, las dieciocho transformadas en el hígado, las ocho transformadas en la pared y las veinte que no atravesaron la barrera suman cien. En este esquema podemos seguir el destino de cada ficha. Un estudio real normalmente obtiene concentraciones en muestras y utiliza modelos para estimar la exposición. Las fichas son una forma de visualizar el balance.",
        "En el primer paso del ejercicio se absorbió el 80 % de lo inicial. En el segundo sobrevivió sin cambios el 90 % de lo que había pasado esa etapa y en el tercero sobrevivió el 75 % de lo que llegó al hígado. Multiplicar 0,80 × 0,90 × 0,75 entrega 0,54. Sumar las pérdidas porcentuales como si todas se refirieran a las cien fichas produciría un resultado incorrecto. Cada etapa comienza con una cantidad distinta."
      ],
      [
        "Medir exposición cuando no se pueden contar moléculas",
        "Una serie de muestras permite representar concentración plasmática en el eje vertical y tiempo en el horizontal. Al integrar la concentración durante un intervalo se obtiene el área bajo la curva, conocida como AUC por sus siglas en inglés. Si la concentración se expresa en mg/L y el tiempo en horas, el área se expresa en mg·h/L. Un área cuantifica exposición. Una sola altura representa la concentración de un instante.",
        "Para comparar la biodisponibilidad absoluta por vía oral con una referencia intravenosa interesa el área por unidad administrada. Bajo el supuesto de farmacocinética lineal y aclaramiento comparable del mismo compuesto, se estima F dividiendo el AUC oral por su cantidad administrada y luego dividiendo ese cociente por el AUC intravenosa por unidad administrada. El diseño debe cubrir adecuadamente la exposición y medir la misma sustancia en condiciones comparables.",
        "¿Por qué corregir por cantidad? Si una prueba utiliza el doble de sustancia que otra, parte de la diferencia de área puede deberse simplemente a esa entrada mayor. Dividir primero por la cantidad permite comparar lo aportado por cada unidad en el modelo lineal. Cuando hay saturación o cambia la capacidad de eliminar el compuesto, esa proporcionalidad puede dejar de cumplirse. En esas condiciones una regla de tres requiere una revisión del modelo."
      ],
      [
        "Volver a los dos comprimidos",
        "Una liberación más rápida puede concentrar la entrada en las primeras horas. Una liberación prolongada puede repartirla durante más tiempo. Si al final llega una fracción parecida y el aclaramiento es comparable, las áreas pueden parecerse aunque las concentraciones máximas y los momentos en que se alcanzan difieran. Esta es una explicación compatible con el caso inicial. Para determinar la causa se necesitarían datos sobre las formulaciones y el diseño del estudio.",
        "En la práctica educativa separa siempre lo observado de lo inferido. «La concentración a la primera hora fue mayor» pertenece a los datos. «La formulación liberó el activo más rápido» es una hipótesis que requeriría confirmación. Concluir que un producto es mejor o que puede sustituirse por otro exige información adicional, incluido el marco regulatorio aplicable. Una diferencia de perfil tampoco indica cómo manipular una presentación específica."
      ]
    ],
    "table": {
      "caption": "Balance de la sustancia original en el modelo de cien fichas",
      "rows": [
        [
          "Etapa",
          "Cantidad que sigue sin cambios",
          "Qué ocurrió en la etapa"
        ],
        [
          "Inicio",
          "100",
          "Cantidad administrada"
        ],
        [
          "Paso por la barrera",
          "80",
          "20 quedaron sin absorber"
        ],
        [
          "Salida de la pared intestinal",
          "72",
          "8 se transformaron"
        ],
        [
          "Salida del hígado",
          "54",
          "18 se transformaron"
        ],
        [
          "Resultado",
          "54 de 100",
          "Fracción sistémica de 0,54"
        ]
      ]
    },
    "examples": [
      [
        "Un cambio intestinal con el mismo resultado sistémico",
        [
          "El modelo X deja pasar 60 de 100 unidades y conserva sin transformar el 80 % de esas 60 hasta la circulación. El modelo Y deja pasar 80 y conserva el 60 %.",
          "En X se obtiene 60 × 0,80 = 48. En Y se obtiene 80 × 0,60 = 48. En ambos F es 48/100 = 0,48.",
          "La fracción absorbida fue mayor en Y. También se transformó una proporción mayor antes de la llegada sistémica. El resultado final idéntico oculta dos historias diferentes.",
          "Si solo se conociera F, no sería posible reconstruir de manera única cuántas unidades se absorbieron. El ejercicio muestra por qué hacen falta mediciones independientes para identificar el mecanismo."
        ]
      ],
      [
        "Dos áreas que parecen contar la historia al revés",
        [
          "En un modelo lineal ficticio la prueba oral usa 100 unidades y produce un AUC de 60. La referencia intravenosa usa 40 unidades y produce un AUC de 40, con las mismas unidades de área y el mismo aclaramiento.",
          "El cociente bruto 60/40 da 1,5. Antes de interpretarlo, observa que las cantidades iniciales fueron diferentes. Normaliza las dos áreas por separado.",
          "Para la vía oral se obtiene 60/100 = 0,60 por unidad. Para la referencia se obtiene 40/40 = 1 por unidad. El cociente 0,60/1 estima F = 0,60 en estas condiciones.",
          "La mayor área observada en la prueba oral se explica junto con su mayor cantidad inicial. El cálculo describe una simulación comparativa y no establece equivalencias para administrar productos."
        ]
      ]
    ],
    "practice": [
      [
        "Un comprimido se fragmentó completamente, pero queda activo sólido en la muestra. ¿Qué etapas puedes distinguir?",
        "Hay evidencia de desintegración y de disolución incompleta. Para conocer la absorción haría falta estudiar el paso por una barrera y para estimar la exposición sistémica se necesitarían otras mediciones."
      ],
      [
        "De 200 fichas pasan 150 y llega sin transformar el 80 % de esas 150. ¿Cuál es F?",
        "Llegan 150 × 0,80 = 120. El denominador de F es la entrada inicial de 200, por lo que 120/200 = 0,60. El valor 0,80 solo describe la última etapa."
      ],
      [
        "Dos productos tienen igual concentración en la segunda hora. ¿Demuestra esto que sus áreas coinciden?",
        "No. Las curvas pueden cruzarse a esa hora y tener alturas y duraciones muy distintas antes y después. La comparación requiere una serie temporal representativa."
      ]
    ],
    "takeaway": "Mañana representa con un dibujo dos recorridos diferentes que terminen en 36 de 100 fichas. Indica en qué punto cambia el denominador y qué habría que medir para distinguir los recorridos.",
    "feedback": "La fracción se obtiene dividiendo lo que llega sin cambios por la cantidad inicial. En el ejercicio, 45/90 = 0,50, es decir, la mitad de lo administrado en el modelo.",
    "sources": [
      [
        "Manual MSD · Biodisponibilidad de los fármacos",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacocin%C3%A9tica/biodisponibilidad-de-los-f%C3%A1rmacos"
      ],
      [
        "NCBI Bookshelf · Drug Bioavailability",
        "https://www.ncbi.nlm.nih.gov/books/NBK557852/"
      ],
      [
        "NCBI Bookshelf · Pharmacokinetics",
        "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
      ]
    ]
  },
  "Distribución y unión a proteínas": {
    "goal": "Relacionar cantidad corporal, concentración plasmática y volumen aparente de distribución. Calcular la fracción libre y explicar por qué un cambio en la concentración total admite varias interpretaciones.",
    "opening": "Dos muestras ficticias llegan al laboratorio. En la primera se miden 10 unidades de concentración total y en la segunda, 6. El equipo que estudia la sustancia descubre que en ambas hay exactamente una unidad de concentración libre. ¿Cómo puede bajar el total sin que cambie la parte libre? Para investigarlo conviene mirar primero qué representa una muestra de plasma y después qué ocurre dentro de ella.",
    "sections": [
      [
        "Una muestra es una ventana a un compartimento",
        "La circulación transporta sustancias hacia los tejidos y recoge parte de lo que regresa desde ellos. Una vez que un compuesto alcanza la sangre, sus moléculas pueden distribuirse entre el plasma, las células sanguíneas, el líquido intersticial y el interior de distintas células. La proporción que se encuentra en cada espacio cambia con el tiempo. Al tomar una muestra plasmática se observa una parte de ese reparto en un instante concreto.",
        "La concentración relaciona la cantidad de una sustancia con el volumen de la muestra. Si en dos litros de una solución uniforme hay ocho miligramos, la concentración es 4 mg/L. Al extraer una muestra pequeña bien mezclada se conserva esa concentración. Para calcular el contenido de todo el recipiente basta conocer el volumen. En el organismo los tejidos pueden tener concentraciones muy diferentes y el plasma no representa una mezcla uniforme de todo el cuerpo.",
        "Esa diferencia explica una dificultad frecuente. Un descenso temprano de concentración plasmática puede reflejar en parte el traslado hacia tejidos. También puede estar ocurriendo eliminación. Si solo contamos con dos puntos de una curva, no conocemos necesariamente cuánto corresponde a cada proceso. Aunque las moléculas desaparezcan del plasma, algunas pueden permanecer en el organismo y regresar después a la circulación."
      ],
      [
        "Qué favorece la llegada a un tejido",
        "El flujo sanguíneo determina cuánta sustancia puede llegar por unidad de tiempo a un órgano. Si una membrana permite el intercambio con facilidad, un tejido muy irrigado puede aproximarse rápidamente al equilibrio con la sangre que recibe. En cambio, si el paso por la barrera es lento, aumentar el flujo puede tener un efecto limitado sobre la rapidez de entrada.",
        "Importan además el tamaño y las propiedades químicas de la molécula, su estado de ionización, la presencia de transportadores y su afinidad por componentes del tejido. Algunas barreras, como la que separa la sangre de buena parte del sistema nervioso central, presentan características especializadas que restringen el paso de muchas sustancias. Dos compuestos que circulan juntos pueden alcanzar concentraciones distintas al otro lado.",
        "Imagina dos recipientes conectados que representan plasma y tejido. Si el segundo contiene un material capaz de retener reversiblemente el compuesto, puede acumular una cantidad importante aun cuando la concentración libre en el líquido sea modesta. Al disminuir la parte libre, parte de lo retenido puede regresar al líquido. Es una analogía útil para entender el reparto. Un tejido real añade transporte, metabolismo y barreras que el recipiente no reproduce."
      ],
      [
        "La unión a proteínas es un equilibrio",
        "En el plasma hay proteínas con las que muchos fármacos pueden asociarse de manera reversible. La albúmina es un ejemplo importante. También participan otras, como la glicoproteína ácida alfa 1. La magnitud de la unión depende del compuesto, de la cantidad y características de los sitios disponibles y de las condiciones del medio. Hablar de una fracción unida ayuda a describir una muestra, pero no significa que sean siempre las mismas moléculas las que permanecen unidas.",
        "Escribe la relación C total = C libre + C unida. Las tres cifras deben referirse a la misma muestra, al mismo compuesto y a unidades compatibles. La fracción libre, que suele abreviarse fu, se calcula dividiendo la concentración libre por la total. Para expresarla como porcentaje multiplica el cociente por cien. Si el total es positivo, la fracción debe estar entre cero y uno.",
        "En el modelo habitual, la parte libre está disponible para atravesar muchas membranas por difusión, interactuar con sus blancos y participar en procesos de eliminación como la filtración glomerular. Las moléculas unidas pueden disociarse y reponer parte de la concentración libre. Por eso una unión del 90 % en una muestra no significa que solo el 10 % de la cantidad administrada vaya a poder participar alguna vez en una respuesta."
      ],
      [
        "Una proporción puede cambiar aunque el numerador se mantenga",
        "Vuelve a las dos muestras iniciales. En la primera, de diez unidades de concentración total, una está libre y nueve están unidas. La fracción libre es 1/10 = 0,10. En la segunda, de seis unidades totales una está libre y cinco están unidas. La fracción es 1/6, aproximadamente 0,167. La fracción aumentó de 10 % a 16,7 % y la concentración libre se mantuvo en una unidad.",
        "Ahora compara una tercera muestra con cuatro unidades totales y una fracción libre del 20 %. La concentración libre se obtiene multiplicando 4 × 0,20 = 0,8. Esta muestra tiene el porcentaje libre más alto de las tres y, sin embargo, presenta la concentración libre más baja. Dibujar tres barras con alturas de diez, seis y cuatro y colorear el segmento libre ayuda a visualizar la diferencia.",
        "Una variación en la unión puede modificar tanto la distribución como la eliminación. Un aumento inicial de la fracción libre puede ir acompañado de mayor paso hacia tejidos o de cambios en la depuración del compuesto. Lo observado después dependerá del tiempo, de las vías de eliminación y de las propiedades de la sustancia. Pronosticar la magnitud o duración del efecto únicamente a partir del porcentaje de unión omite esos procesos."
      ],
      [
        "Por qué se habla de volumen aparente",
        "El volumen aparente de distribución, Vd, relaciona la cantidad del compuesto presente en el organismo con su concentración plasmática en un modelo. Se obtiene dividiendo esa cantidad por la concentración. Si la cantidad se mide en mg y la concentración en mg/L, la división entrega litros. Es el volumen hipotético que haría falta para contener toda la cantidad si estuviera uniformemente distribuida a la concentración observada en plasma.",
        "Supón que el modelo contiene 120 mg y la concentración plasmática es 3 mg/L. El cociente da 40 L. Si otro compuesto con la misma cantidad corporal presenta 0,5 mg/L, el cálculo entrega 240 L. El segundo resultado puede superar el volumen físico del organismo porque describe una relación. Una parte importante del compuesto podría estar fuera del plasma, por ejemplo, retenida en tejidos.",
        "La unión intensa a proteínas plasmáticas puede favorecer la permanencia en el espacio vascular. La afinidad por componentes tisulares puede favorecer un reparto más amplio. Estas tendencias compiten entre sí y con otras propiedades. Conocer solo la unión a albúmina no permite calcular el Vd. También es importante distinguir la cantidad corporal en el momento estudiado de la cantidad administrada al principio. Ambas difieren si hubo absorción incompleta o eliminación."
      ],
      [
        "Cómo conectar distribución y tiempo",
        "En un modelo sencillo de un compartimento con eliminación de primer orden, la vida media se aproxima a 0,693 × Vd / CL, donde CL representa el aclaramiento. La expresión ayuda a imaginar dos situaciones. Si el aclaramiento se mantiene y Vd aumenta, la vida media aumenta. Si Vd se mantiene y aumenta el aclaramiento, disminuye. En modelos con distribución en varios compartimentos la interpretación de las fases requiere más cuidado.",
        "Antes de aplicar esa fórmula revisa las unidades. Un volumen de distribución en litros dividido por un aclaramiento en litros por hora da horas. Después pregunta si realmente se mantuvo constante la otra variable. Si aumentan al doble tanto Vd como CL, el cociente queda igual. No basta observar que uno de los parámetros cambió para predecir el signo del cambio final."
      ],
      [
        "Leer un informe con prudencia",
        "Ante un valor de laboratorio averigua si se midió plasma, suero o sangre total, si el método informa concentración libre o total y qué relación temporal hay entre la muestra y las entradas anteriores. Dos mediciones realizadas en momentos distintos pueden pertenecer a fases diferentes de la curva. Confundirlas con un efecto específico de las proteínas produciría una conclusión injustificada.",
        "El papel del estudiante en este ejercicio es organizar las observaciones y explicitar qué falta. Una frase útil sería «El total bajó de diez a seis y la concentración libre medida permaneció en uno. Debemos comprobar que las dos muestras sean comparables». Para valorar las implicaciones clínicas hacen falta información del compuesto, el contexto de la persona y evaluación del profesional responsable."
      ]
    ],
    "table": {
      "caption": "Tres muestras con la misma unidad de concentración",
      "rows": [
        [
          "Muestra y concentración total",
          "Concentración libre y unida",
          "Fracción libre"
        ],
        [
          "A · 10",
          "1 libre y 9 unidas",
          "10 %"
        ],
        [
          "B · 6",
          "1 libre y 5 unidas",
          "16,7 % aproximadamente"
        ],
        [
          "C · 4",
          "0,8 libres y 3,2 unidas",
          "20 %"
        ]
      ]
    },
    "examples": [
      [
        "Reconstruir una muestra cuando solo se conoce la parte unida",
        [
          "La muestra D tiene 12 mg/L de concentración total y el informe indica 75 % de unión. La primera decisión es identificar si el porcentaje describe la parte unida o la libre.",
          "La fracción libre es 1 − 0,75 = 0,25. Al multiplicar 12 mg/L por 0,25 se obtienen 3 mg/L libres. La concentración unida es 12 − 3 = 9 mg/L.",
          "Comprueba que 9/12 = 0,75 y que la suma de ambas concentraciones da el total. Este control detecta la confusión entre los porcentajes complementarios.",
          "Si otro informe solo señala 25 % libre, aún falta conocer su concentración total para decidir si también contiene 3 mg/L libres."
        ]
      ],
      [
        "Un cambio de distribución con el mismo aclaramiento",
        [
          "Dos modelos tienen 80 mg corporales en el momento de comparación. El primero muestra 4 mg/L en plasma y el segundo 2 mg/L. Ambos tienen un aclaramiento hipotético constante de 5 L/h.",
          "Los volúmenes aparentes son 80/4 = 20 L y 80/2 = 40 L. La concentración plasmática menor se asocia aquí con un volumen aparente mayor.",
          "En el modelo de un compartimento las vidas medias estimadas son 0,693 × 20/5 = 2,77 horas y 0,693 × 40/5 = 5,54 horas, aproximadamente.",
          "El segundo modelo tarda el doble en reducir a la mitad su concentración bajo los supuestos dados. El ejercicio compara parámetros teóricos y no define intervalos de administración."
        ]
      ]
    ],
    "practice": [
      [
        "La concentración total es 15 mg/L y la libre 3 mg/L. ¿Cuánto está unido en mg/L y en porcentaje?",
        "La concentración unida es 15 − 3 = 12 mg/L. Al dividir 12 por 15 se obtiene 0,80, equivalente al 80 %. La fracción libre es el 20 % restante."
      ],
      [
        "Una muestra pasa de 8 mg/L con 10 % libre a 5 mg/L con 12 % libre. ¿Aumentó la concentración libre?",
        "Bajó de 0,8 a 0,6 mg/L. Aumentó el porcentaje, pero disminuyó el total sobre el que se aplicaba. Comparar solo porcentajes invierte la conclusión."
      ],
      [
        "Se administraron 100 unidades hace varias horas y el plasma marca 2 unidades/L. ¿Se puede afirmar que Vd es 50 L?",
        "Falta la cantidad que permanece en el organismo en el momento de la muestra o un modelo que permita estimarla. La entrada inicial podría diferir por absorción y eliminación."
      ]
    ],
    "takeaway": "Dibuja mañana dos barras de distinto tamaño que contengan la misma cantidad libre. Calcula ambos porcentajes y explica qué información adicional necesitarías para estimar el volumen aparente.",
    "feedback": "En una muestra con 2 unidades libres de 10 totales, la fracción es 2/10 = 0,20. Expresada por cada cien equivale al 20 %. El 80 % restante corresponde a la parte unida.",
    "sources": [
      [
        "NCBI Bookshelf · Drug Distribution",
        "https://www.ncbi.nlm.nih.gov/books/NBK567736/"
      ],
      [
        "Manual MSD · Ecuaciones farmacocinéticas básicas",
        "https://www.msdmanuals.com/es/professional/multimedia/table/ecuaciones-para-el-c%C3%A1lculo-de-los-par%C3%A1metros-farmacocin%C3%A9ticos-b%C3%A1sicos"
      ],
      [
        "NCBI Bookshelf · Pharmacokinetics",
        "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
      ]
    ]
  },
  "Metabolismo y eliminación": {
    "goal": "Distinguir transformación, excreción y aclaramiento mediante un balance de la sustancia original y sus metabolitos. Explicar por qué una misma modificación enzimática puede tener consecuencias diferentes.",
    "opening": "En una investigación simulada se sigue la molécula A. De cien unidades que entraron a la circulación, después de varias horas aparecen veinte en la orina como A y cincuenta como un producto de transformación llamado M. En el organismo quedan diez de A y veinte equivalentes de M. Un estudiante afirma que se eliminaron setenta unidades y otra cuenta noventa. Antes de decidir quién tiene razón, hay que preguntar qué estaba contando cada uno.",
    "sections": [
      [
        "Seguir la identidad de la molécula",
        "La farmacocinética estudia cómo varía la cantidad de una sustancia y su concentración a través del tiempo. Para saber cuándo desaparece un compuesto hay que definir qué se está midiendo. Si una molécula de A se transforma en M, el organismo tiene una molécula menos de A aunque M todavía permanezca dentro. Un método analítico que mida solamente A registrará una disminución. Otro que siga una marca conservada durante la transformación podrá localizarla en M.",
        "Llamamos metabolismo o biotransformación al cambio químico que genera uno o más productos a partir de la sustancia de partida. Excreción es el paso del compuesto o de sus metabolitos hacia el exterior, por ejemplo, a través de la orina. La eliminación del compuesto original incluye su metabolismo y la excreción del compuesto sin modificar. Son conceptos relacionados que se superponen si uno intenta sumar indiscriminadamente todos los eventos.",
        "Representa el caso con tres flechas. La primera conecta A con M dentro del organismo. La segunda lleva A directamente al exterior. La tercera lleva M al exterior. Para saber cuánto A original se eliminó, cuenta las dos primeras flechas. Para saber cuánto material relacionado con A salió del organismo, cuenta la segunda y la tercera. La primera y la tercera pueden describir dos etapas sucesivas de la misma unidad."
      ],
      [
        "Qué puede cambiar en una reacción metabólica",
        "El hígado contiene una amplia variedad de enzimas capaces de transformar medicamentos. También hay actividad metabólica en otros tejidos, entre ellos la pared intestinal. Una enzima reconoce determinados sustratos y facilita una reacción química. El mismo compuesto puede seguir varias vías y una misma enzima puede participar en la transformación de distintos compuestos. Esa red explica por qué una alteración en una vía afecta mucho a algunas sustancias y poco a otras.",
        "Las llamadas reacciones de fase I incluyen oxidaciones, reducciones e hidrólisis. Pueden exponer o introducir un grupo químico que modifique las propiedades del compuesto. En varias oxidaciones participan enzimas de la familia del citocromo P450. Las reacciones de fase II incluyen conjugaciones, en las que se incorpora un grupo procedente de otra molécula, como ocurre en la glucuronidación.",
        "La numeración de las fases ayuda a clasificar reacciones. Un compuesto que ya posee una estructura adecuada puede experimentar conjugación directamente. Otro puede sufrir una reacción de fase I y luego excretarse. Muchas transformaciones aumentan la polaridad de los productos y facilitan su excreción, aunque la relación entre estructura, transporte y actividad depende del caso. No se puede deducir un recorrido universal a partir del nombre de la fase."
      ],
      [
        "Actividad del compuesto inicial y de sus productos",
        "Un metabolito puede tener poca actividad sobre el blanco estudiado, conservar parte de la actividad original, producir una respuesta diferente o contribuir a efectos adversos. Por eso conviene diferenciar la desaparición química de la desaparición del efecto. Si M conserva actividad y permanece en el organismo, la caída de A puede coincidir con una respuesta que todavía se mantiene.",
        "Considera un segundo ejemplo en el que el compuesto P actúa como precursor y la transformación en Q aporta la mayor parte de la actividad buscada. A este tipo de precursor se lo suele denominar profármaco. Si se reduce la actividad de la enzima que forma Q, podría aumentar P y al mismo tiempo disminuir la formación de Q. Para entender el efecto hay que estudiar las dos sustancias y las vías alternativas.",
        "Contrasta ese recorrido con el de una sustancia activa A que se transforma en M inactivo. Si esa vía es una parte importante de su eliminación y se vuelve más lenta, podría aumentar la exposición a A. La misma descripción «se inhibió una enzima» admite consecuencias distintas. Falta identificar qué reacción cataliza, qué proporción del proceso depende de ella y qué componente participa en la respuesta."
      ],
      [
        "El riñón realiza varios intercambios",
        "La filtración glomerular permite que parte del agua y de los solutos pequeños del plasma pase al inicio del sistema tubular. En el modelo habitual, la fracción libre de muchas moléculas pequeñas puede filtrarse y la porción unida a proteínas plasmáticas permanece inicialmente en la sangre. Esto no implica que las mismas moléculas queden unidas para siempre. La unión reversible puede reponer parte de la fracción libre.",
        "Durante el recorrido tubular puede añadirse sustancia al líquido por secreción desde la sangre, con participación de transportadores. También puede ocurrir reabsorción desde el túbulo hacia la sangre. Para comprender la dirección, imagina una cámara que sigue el líquido tubular. Lo que entra por filtración y secreción aumenta su contenido del compuesto. Lo que regresa a la sangre lo reduce.",
        "En un modelo que excluye producción o transformación renal del compuesto, la cantidad excretada en un intervalo equivale a lo filtrado más lo secretado menos lo reabsorbido. Si se filtraron 30 unidades, se secretaron 12 y se reabsorbieron 8, salen 34. Un informe que diga «se eliminaron 34 por el riñón» no permite saber por sí solo si hubo mucha secreción y reabsorción o ambas fueron pequeñas."
      ],
      [
        "Otras rutas y el problema de contar dos veces",
        "Parte de las sustancias o sus productos puede pasar a la bilis y luego al intestino. Algunas moléculas se eliminan con las heces y otras pueden volver a absorberse, lo que contribuye a la circulación enterohepática. Encontrar material en las heces después de una entrada oral tampoco demuestra por sí solo que todo ese material se hubiera absorbido. Una parte podría proceder de sustancia que permaneció en la luz intestinal.",
        "El ejemplo inicial evita esta dificultad al comenzar con cien unidades que ya se encuentran en circulación. Para sumar A y M se utilizan equivalentes de la sustancia inicial. Si una reacción agrega un grupo químico, una molécula de M puede tener una masa diferente de la de A. Sumar miligramos de ambas especies sin tomar en cuenta esa diferencia puede generar un balance engañoso. Las fichas del modelo representan unidades equivalentes del precursor."
      ],
      [
        "Aclaramiento y velocidad de eliminación",
        "La velocidad de eliminación indica cuánta cantidad desaparece por unidad de tiempo. El aclaramiento, abreviado CL, relaciona esa velocidad con la concentración plasmática del compuesto. Si se eliminan 12 mg por hora con una concentración de 3 mg/L, el cociente es 4 L/h. Las unidades expresan un volumen equivalente de plasma depurado por tiempo. El modelo no implica extraer físicamente cuatro litros de plasma cada hora.",
        "Supón que el aclaramiento permanece en 4 L/h y la concentración desciende a 1,5 mg/L. La velocidad correspondiente es 4 × 1,5 = 6 mg/h. El sistema eliminó menos masa en ese instante porque había menos concentración disponible. Concluir que su capacidad de depuración se redujo a la mitad confundiría velocidad con aclaramiento.",
        "Si las vías de eliminación del compuesto original funcionan en paralelo y se expresan respecto de la misma concentración, sus aportes al aclaramiento total pueden sumarse. Un CL renal de 2 L/h y otro no renal de 3 L/h dan 5 L/h. En cambio, la eliminación posterior de M no se suma nuevamente al aclaramiento de A. Ya se contó la transformación que hizo desaparecer A."
      ],
      [
        "Interpretar qué variable cambió",
        "En el modelo lineal de un compartimento, la vida media es aproximadamente 0,693 multiplicado por el volumen aparente de distribución y dividido por el aclaramiento. Con un volumen estable, reducir el aclaramiento a la mitad duplica la vida media. Si además cambia la distribución, es necesario revisar ambas variables. Cuando una vía se satura, un aclaramiento constante puede dejar de describir bien el proceso.",
        "Ante una tabla real sería importante conocer el método analítico, la especie medida, el momento de la muestra y las condiciones del estudio. El objetivo aquí es aprender a formular la pregunta correcta. Para valorar si un cambio requiere una decisión sobre tratamiento deben intervenir profesionales con acceso a la información clínica y al producto específico."
      ]
    ],
    "table": {
      "caption": "Balance al término del ejercicio inicial",
      "rows": [
        [
          "Localización y especie",
          "Equivalentes del precursor",
          "Cómo se interpreta"
        ],
        [
          "A en el organismo",
          "10",
          "Original aún presente"
        ],
        [
          "A en orina",
          "20",
          "Original excretado sin cambio"
        ],
        [
          "M en el organismo",
          "20",
          "Transformado y todavía presente"
        ],
        [
          "M en orina",
          "50",
          "Transformado y luego excretado"
        ]
      ]
    },
    "examples": [
      [
        "Setenta y noventa pueden ser resultados correctos",
        [
          "De las cien unidades iniciales solo diez siguen siendo A dentro del organismo. Por diferencia, se eliminaron 90 unidades del compuesto original.",
          "Comprueba el cálculo por rutas. Se transformaron 20 + 50 = 70 unidades en M. Otras 20 salieron directamente como A. El total es 70 + 20 = 90.",
          "Para contar el material excretado suma únicamente lo que salió en orina. Son 20 como A y 50 como M, en total 70 equivalentes. Quedan 30 dentro, diez como A y veinte como M.",
          "La respuesta más clara especifica las dos magnitudes. Sumar los noventa eliminados de A y los cincuenta excretados de M contaría dos veces cincuenta unidades."
        ]
      ],
      [
        "Qué pasa cuando se reduce una vía",
        [
          "El compuesto ficticio R tiene aclaramiento renal de 3 L/h y no renal de 1 L/h. La concentración en el instante de comparación es 2 mg/L y las vías funcionan en paralelo.",
          "El aclaramiento total inicial es 4 L/h. Multiplicado por la concentración se obtiene una velocidad de 8 mg/h.",
          "En un segundo modelo el aporte renal se reduce a 1,5 L/h y el no renal permanece en 1. El total ahora es 2,5 L/h y la velocidad a la misma concentración sería 5 mg/h.",
          "El aporte renal bajó 50 %, mientras que el total disminuyó 1,5 sobre 4, es decir 37,5 %. La contribución de la otra vía explica por qué los porcentajes difieren."
        ]
      ]
    ],
    "practice": [
      [
        "Se filtran 40 unidades, se secretan 9 y se excretan 35 sin transformación renal. ¿Cuántas regresan a la sangre?",
        "Entraron 49 al líquido tubular. Para que salgan 35 tuvieron que reabsorberse 14. La respuesta se comprueba con 40 + 9 − 14 = 35."
      ],
      [
        "La concentración pasa de 4 a 2 mg/L y la velocidad de eliminación de 20 a 10 mg/h. ¿Qué pasó con el aclaramiento?",
        "Se mantuvo en 5 L/h en ambos puntos. Las dos magnitudes del cociente disminuyeron en la misma proporción."
      ],
      [
        "¿Por qué medir solo un precursor puede ser insuficiente cuando se inhibe una enzima?",
        "Si la enzima genera un metabolito activo, el precursor puede acumularse mientras se forma menos producto activo. Hay que identificar la especie responsable de la respuesta y sus vías."
      ]
    ],
    "takeaway": "Mañana dibuja el recorrido de una molécula que se transforma antes de salir. Marca en qué momento deja de existir como sustancia original y en qué momento su producto abandona el organismo.",
    "feedback": "La biotransformación cambia químicamente el compuesto. Una molécula puede transformarse y seguir dentro del organismo como metabolito antes de excretarse.",
    "sources": [
      [
        "Manual MSD · Metabolismo de los fármacos",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacocin%C3%A9tica/metabolismo-de-los-f%C3%A1rmacos"
      ],
      [
        "Manual MSD · Excreción de los fármacos",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacocin%C3%A9tica/excreci%C3%B3n-de-los-f%C3%A1rmacos"
      ],
      [
        "Manual MSD · Ecuaciones farmacocinéticas básicas",
        "https://www.msdmanuals.com/es/professional/multimedia/table/ecuaciones-para-el-c%C3%A1lculo-de-los-par%C3%A1metros-farmacocin%C3%A9ticos-b%C3%A1sicos"
      ]
    ]
  },
  "Vida media y acumulación": {
    "curve": "decay",
    "goal": "Estimar el remanente después de intervalos completos o parciales de vida media. Construir una serie con entradas repetidas y reconocer qué significa el estado estacionario en un modelo lineal.",
    "opening": "Un simulador contiene 64 fichas. Cada dos horas reduce a la mitad lo que contiene. En el primer ensayo se deja funcionar sin añadir nada. En el segundo, cada dos horas se agregan otras 64 fichas justo después de la reducción. Una estudiante espera que el primer recipiente quede vacío a las cuatro horas y que el segundo aumente para siempre sin límite. Vamos a comprobar ambas predicciones.",
    "sections": [
      [
        "Qué significa que una cantidad se reduzca a la mitad",
        "La vida media de eliminación es el tiempo necesario para que la cantidad del compuesto o su concentración, en la fase y condiciones que se estudian, disminuya a la mitad. Usaremos un modelo de un compartimento bien mezclado, volumen de distribución estable, eliminación de primer orden y ausencia de una entrada adicional durante cada intervalo de descenso. En ese modelo la cantidad y la concentración disminuyen en la misma proporción.",
        "En el primer ensayo hay 64 fichas al comienzo. Al cabo de dos horas quedan 32. En las dos horas siguientes se pierde la mitad de lo que existe en ese momento, es decir 16. A las cuatro horas quedan 16 fichas. Si en el segundo intervalo restaras otras 32 estarías usando una cantidad fija de pérdida por intervalo. Eso describiría un mecanismo diferente del que se definió.",
        "Continúa la serie. A las seis horas quedan ocho, a las ocho quedan cuatro y a las diez quedan dos. La pérdida absoluta de cada tramo es cada vez menor. La pérdida relativa sigue siendo el 50 % del contenido al empezar ese tramo. En un dibujo, los puntos forman una curva que desciende con rapidez al comienzo y se va acercando al eje horizontal."
      ],
      [
        "Contar vidas medias en lugar de horas",
        "Para convertir tiempo transcurrido en número de vidas medias, divide el tiempo por la duración de una vida media, usando la misma unidad. En el simulador, seis horas divididas por dos horas dan tres. La fracción que permanece tras tres vidas medias es 1/2 × 1/2 × 1/2 = 1/8. Multiplica la cantidad inicial por esa fracción y obtendrás el remanente.",
        "Una forma compacta de escribirlo es A(t) = A inicial × (1/2) elevado a n, donde n es el tiempo transcurrido dividido por la vida media. Si han pasado cero intervalos, la potencia vale uno y recuperas la cantidad inicial. Si ha pasado un intervalo, obtienes la mitad. Comprobar esos dos casos ayuda a descubrir si se invirtió el cociente del tiempo.",
        "Cuando el tiempo no completa una vida media, el modelo exponencial también permite estimar el resultado. Después de una hora del simulador, n = 1/2. La raíz cuadrada de 0,5 es aproximadamente 0,707. Quedaría cerca del 70,7 % de la cantidad inicial, unas 45,25 unidades. El modelo matemático admite cantidades continuas aunque la representación de fichas físicas tenga que redondearse."
      ],
      [
        "Qué significa «casi eliminado»",
        "Tras cuatro vidas medias queda 1/16 de la cantidad inicial, equivalente al 6,25 %. Tras cinco queda 1/32, aproximadamente el 3,125 %. Si alguien pregunta cuándo desaparece exactamente el compuesto, el modelo exponencial ideal se aproxima a cero sin alcanzarlo en un número finito de intervalos. En mediciones reales importan los límites del método y la pregunta concreta que motivó la observación.",
        "Piensa en dos ensayos que comienzan con 32 y 3.200 unidades, respectivamente. Después de cinco vidas medias quedan una y cien unidades. La fracción es idéntica y las cantidades son muy distintas. Un número de vidas medias por sí solo no permite declarar ausencia de efecto ni seguridad. Puede haber metabolitos activos, una respuesta retardada o diferencias entre la concentración en plasma y en el sitio de acción."
      ],
      [
        "Relacionar vida media, volumen y aclaramiento",
        "En el modelo sencillo, la vida media es aproximadamente 0,693 × Vd / CL. La constante 0,693 corresponde al logaritmo natural de dos. Vd es el volumen aparente de distribución y CL el aclaramiento. Si Vd está en litros y CL en litros por hora, el resultado queda en horas. La expresión depende de que el modelo de eliminación sea apropiado para describir la fase observada.",
        "Con un volumen de 20 L y un aclaramiento de 5 L/h, la vida media se aproxima a 2,77 horas. Si el aclaramiento baja a 2,5 L/h y el volumen se mantiene, sube a 5,54 horas. Ahora duplica también el volumen original y conserva el aclaramiento original. Vuelves a obtener unas 5,54 horas. Una vida media más larga puede resultar de cambios diferentes.",
        "Esa observación sirve para leer estudios. Dos sustancias con igual vida media pueden tener valores muy distintos de volumen y aclaramiento. También pueden distribuirse entre tejidos de maneras diferentes. Cuando una curva presenta varias fases, la pendiente terminal puede reflejar procesos que no se describen con un único recipiente. Antes de extrapolar comprueba qué parte de la curva se analizó."
      ],
      [
        "Reiniciar la serie con entradas repetidas",
        "En el segundo ensayo ponemos 64 fichas al comienzo y añadimos otras 64 al terminar cada período de dos horas. Dibuja dos columnas. La primera anotará el contenido justo antes de una nueva entrada y la segunda el contenido justo después. Al comienzo hay cero y luego 64. A las dos horas quedan 32 y la nueva entrada eleva el total a 96.",
        "A las cuatro horas queda la mitad de 96, que es 48. Después de añadir 64 se llega a 112. A las seis horas se pasa de 56 a 120. A las ocho, de 60 a 124. Las cantidades posteriores a cada entrada siguen aumentando, pero los incrementos pasan de 32 a 16, luego a ocho y después a cuatro.",
        "Cada nueva entrada se suma a una parte de las anteriores. A las cuatro horas, justo después de la tercera entrada, quedan 16 de la primera, 32 de la segunda y las 64 recién agregadas. El total es 112. Esta manera de sumar contribuciones se conoce como superposición y resulta adecuada cuando los procesos son lineales y estables. Si las entradas modifican la capacidad de eliminación del sistema, la suma puede dejar de ser válida."
      ],
      [
        "El estado estacionario puede oscilar",
        "Supón que en algún momento el contenido inmediatamente posterior a una entrada se repite en cada ciclo. Llama P a ese valor. Después de un intervalo quedará la mitad de P y se añadirán 64. Para volver a P se debe cumplir P = 0,5 × P + 64. Al reorganizar se obtiene 0,5 × P = 64 y, por tanto, P = 128.",
        "En el límite, el contenido oscila entre 128 después de entrar las fichas y 64 antes de la siguiente entrada. Durante el intervalo salen 64 y vuelven a entrar 64. El balance de un ciclo completo es cero aunque dentro del ciclo haya cambios continuos. Ese es el sentido del estado estacionario periódico para este modelo.",
        "Con una entrada continua constante, en cambio, el modelo se aproxima a una meseta sin los saltos de las entradas discretas. En ambos casos la rapidez de aproximación depende de la eliminación. Al comparar valores en un esquema repetido hay que elegir momentos equivalentes del ciclo. Comparar una cifra posterior a una entrada con otra tomada justo antes de la siguiente puede parecer una tendencia cuando solo refleja oscilación."
      ],
      [
        "Poner a prueba las predicciones",
        "La primera predicción falló porque suponía restar una cantidad fija. La segunda olvidó que al aumentar el contenido también aumenta la cantidad que se elimina en cada intervalo. A medida que esa salida se acerca a la entrada, la diferencia entre ciclos se hace menor. Dibujar los dos ensayos sobre el mismo eje temporal permite ver cómo un mismo mecanismo de eliminación produce perfiles diferentes según las entradas.",
        "Para usar el razonamiento en una lectura científica, identifica la unidad de tiempo, la fase de medición, el tipo de entrada y si hubo nuevas incorporaciones antes de cada muestra. Los intervalos y cantidades de este simulador se eligieron para enseñar la aritmética. No son una pauta para usar medicamentos ni una forma de decidir cuándo una persona puede reiniciar o suspender un tratamiento."
      ]
    ],
    "table": {
      "caption": "Comparación en instantes coincidentes del simulador",
      "rows": [
        [
          "Horas transcurridas",
          "Sin entradas posteriores",
          "Antes y después de cada nueva entrada"
        ],
        [
          "0",
          "64",
          "0 → 64"
        ],
        [
          "2",
          "32",
          "32 → 96"
        ],
        [
          "4",
          "16",
          "48 → 112"
        ],
        [
          "6",
          "8",
          "56 → 120"
        ],
        [
          "8",
          "4",
          "60 → 124"
        ],
        [
          "10",
          "2",
          "62 → 126"
        ]
      ]
    },
    "examples": [
      [
        "Encontrar una vida media a partir de dos puntos",
        [
          "Una curva desciende de 72 a 9 unidades en doce horas. El enunciado especifica una fase de primer orden sin otras entradas y volumen estable.",
          "Divide el valor final por el inicial. El cociente 9/72 = 1/8 indica que quedaron tres mitades sucesivas. También se puede verificar con 72, 36, 18 y 9.",
          "Si tres vidas medias ocupan doce horas, cada una dura cuatro horas. Predice ahora el valor a las ocho horas. Deben quedar 18 unidades.",
          "Esta reconstrucción funciona bajo los supuestos indicados. Si se agregó otra cantidad entre las dos mediciones, los datos originales ya no bastan para aislar la velocidad de descenso."
        ]
      ],
      [
        "Cambiar el intervalo en un simulador matemático",
        [
          "Un recipiente recibe 30 fichas por ciclo. En vez de quedar la mitad, entre dos entradas consecutivas queda un cuarto de lo presente. El modelo conserva la misma regla en todos los ciclos.",
          "Después de la primera entrada hay 30. Antes de la segunda quedan 7,5 y después se llega a 37,5. Antes de la tercera quedan 9,375 y después hay 39,375.",
          "En el límite debe cumplirse P = 0,25 × P + 30. Al resolver 0,75 × P = 30 se obtiene P = 40. Justo antes de cada entrada quedan 10.",
          "La pérdida por ciclo en el límite es 40 − 10 = 30, exactamente la entrada. Esta comprobación confirma el balance sin repetir una serie interminable de operaciones."
        ]
      ]
    ],
    "practice": [
      [
        "Una sustancia ficticia pasa de 160 a 20 en nueve horas sin nuevas entradas. ¿Cuánto dura una vida media en el modelo?",
        "La serie es 160, 80, 40, 20. Son tres reducciones a la mitad en nueve horas. Cada vida media dura tres horas."
      ],
      [
        "Al cabo de cinco vidas medias, ¿qué porcentaje se ha eliminado y cuál permanece?",
        "Permanece 1/32, es decir 3,125 %. Se ha eliminado 100 % menos 3,125 %, que da 96,875 %. Expresar a cuál de las dos cantidades se refiere el porcentaje evita invertir la respuesta."
      ],
      [
        "En cada ciclo quedan dos tercios del contenido y se agregan 12 unidades. ¿A qué máximo periódico se aproxima?",
        "Si P se repite, P = 2P/3 + 12. Por tanto P/3 = 12 y P = 36. Antes de la entrada quedarían 24 y después volverían a ser 36."
      ]
    ],
    "takeaway": "Mañana reconstruye la serie de 64 fichas durante tres intervalos, primero sin entradas y luego con entradas repetidas. Explica por qué la misma vida media produce dibujos distintos.",
    "feedback": "Cada intervalo divide por dos el remanente anterior. Desde 80 unidades, la secuencia sin nuevas entradas es 80, 40, 20 y 10. Tras tres vidas medias queda una octava parte.",
    "sources": [
      [
        "NCBI Bookshelf · Elimination Half-Life of Drugs",
        "https://www.ncbi.nlm.nih.gov/books/NBK554498/"
      ],
      [
        "NCBI Bookshelf · Steady State Concentration",
        "https://www.ncbi.nlm.nih.gov/books/NBK553132/"
      ],
      [
        "Manual MSD · Ecuaciones farmacocinéticas básicas",
        "https://www.msdmanuals.com/es/professional/multimedia/table/ecuaciones-para-el-c%C3%A1lculo-de-los-par%C3%A1metros-farmacocin%C3%A9ticos-b%C3%A1sicos"
      ]
    ]
  },
  "Receptores y respuesta": {
    "goal": "Interpretar un ensayo ficticio de unión y otro de respuesta. Diferenciar afinidad, ocupación y eficacia, y reconocer qué resultados son compatibles con agonismo pleno, agonismo parcial o antagonismo.",
    "opening": "En una placa de estudio hay tres sustancias que se unen al mismo receptor. La primera produce una señal intensa, la segunda apenas la mitad de esa señal y la tercera deja el instrumento en el valor basal. La sorpresa aparece cuando se estudia la tercera junto con la primera y la señal disminuye. ¿Cómo puede una molécula que no elevó la señal por sí sola cambiar la respuesta de la otra?",
    "sections": [
      [
        "Del lugar donde está la molécula a lo que hace",
        "La farmacocinética ayuda a explicar qué concentración alcanza una sustancia en distintos momentos. La farmacodinámica estudia cómo esa exposición se relaciona con una respuesta del sistema biológico. Para separar ambas preguntas, imagina que las tres sustancias del caso se prueban directamente en una preparación experimental. Podemos fijar la concentración que rodea las células y registrar una señal, sin tener que reconstruir absorción o eliminación en una persona.",
        "Un receptor es una estructura molecular capaz de reconocer ciertos ligandos y participar en una respuesta. Llamamos ligando a una molécula que se une al receptor. Puede ser una sustancia que el organismo produce, como un neurotransmisor, o una molécula externa. La unión puede favorecer determinadas conformaciones del receptor y cambiar la forma en que transmite información.",
        "Existen receptores que forman parte de canales iónicos, otros que activan proteínas G y otros que pueden modificar la expresión de genes. La escala de tiempo entre la unión y la respuesta puede variar mucho. También hay fármacos cuyos blancos principales son enzimas o transportadores. El modelo de esta clase describe un tipo de interacción y no pretende que todos los efectos de todos los medicamentos sigan exactamente el mismo mecanismo."
      ],
      [
        "Unión reversible y afinidad",
        "Imagina cien sitios de unión equivalentes. En cada instante algunos están ocupados y otros libres. Las moléculas pueden asociarse y disociarse. En equilibrio, el número promedio de sitios ocupados se estabiliza porque la velocidad de asociación iguala la de disociación. Esto permite que cambien las moléculas individuales y al mismo tiempo se conserve una ocupación media constante.",
        "La afinidad describe la tendencia de un ligando a permanecer asociado al blanco en unas condiciones determinadas. En el modelo reversible más sencillo se expresa mediante la constante de disociación en equilibrio, Kd. Un Kd menor corresponde a una afinidad mayor porque se necesita menos concentración libre para obtener la misma fracción de ocupación. Compara siempre valores expresados en las mismas unidades y medidos bajo condiciones comparables.",
        "Con una sola clase de sitios independientes, sin competencia y en equilibrio, la fracción ocupada se puede calcular como C / (C + Kd), donde C es la concentración libre del ligando cerca del receptor. Si C vale exactamente Kd, el numerador es una parte y el denominador dos partes iguales. La ocupación resulta 0,5. Esa es una propiedad del modelo de unión. Todavía no hemos medido una respuesta funcional."
      ],
      [
        "Por qué la ocupación se aproxima a un límite",
        "Supón que Kd vale dos unidades de concentración. Con C = 2, se ocupa la mitad de los sitios. Si C aumenta a seis, la fracción es 6/(6 + 2) = 0,75. Con dieciocho llega a 18/20 = 0,90. Triplicar la concentración de dos a seis eleva la ocupación en 25 puntos porcentuales y volver a triplicarla eleva la ocupación en 15 puntos.",
        "El número de sitios es limitado. Cuando ya hay muchos ocupados, el margen para aumentar la ocupación es menor. Un instrumento que detectara únicamente ligando unido mostraría una curva que se aproxima a un techo. Esto ayuda a entender la saturación de la unión. El instrumento aún no responde si esa unión encendió una señal, la redujo o impidió la acción de otro ligando."
      ],
      [
        "Cómo se transforma la unión en una señal",
        "Para medir función hace falta una variable de respuesta. En un ensayo podría registrarse el paso de iones, la concentración de un mensajero intracelular o un cambio en la tensión de un tejido. Antes de añadir los ligandos se mide el valor basal. Si el basal es 20 y el resultado con el primer ligando es 100, el incremento observado es de 80 unidades. Distinguir la lectura absoluta del cambio facilita comparar ensayos.",
        "La transducción de señales conecta al receptor con la respuesta medida. Una señal inicial puede amplificarse en una serie de pasos. En ciertos sistemas basta ocupar una parte de los receptores para alcanzar una respuesta cercana a la máxima. Se habla de reserva de receptores cuando el sistema puede producir la respuesta máxima sin que todos estén ocupados.",
        "Por eso conviene separar Kd de la concentración que produce la mitad del efecto máximo, llamada EC50. Kd responde una pregunta de unión. EC50 responde una pregunta funcional. Pueden coincidir en un esquema simple donde la respuesta sea proporcional a la ocupación, pero la amplificación y otras características del sistema pueden separarlas. Para conocer las dos magnitudes se necesitan mediciones adecuadas de cada una."
      ],
      [
        "Agonistas plenos y parciales",
        "Un agonista favorece la activación del receptor y genera una respuesta en el sistema estudiado. En un ensayo determinado, un agonista pleno puede alcanzar la respuesta máxima de referencia. Un agonista parcial produce una respuesta máxima menor incluso cuando logra una ocupación elevada. Para clasificarlo hay que comprobar que el intervalo de concentraciones permita observar ese máximo y que las condiciones sean comparables.",
        "En la placa inicial, A produce un incremento máximo de 100 unidades y B de 50. Ambos alcanzan alta ocupación. Si se midieron la misma vía y los controles apropiados, el resultado es compatible con B como agonista parcial respecto de A en esa preparación. Si solo se hubiera ensayado B a una concentración muy baja, una señal de 50 podría indicar simplemente que todavía no alcanzó su máximo.",
        "El comportamiento depende del sistema. La cantidad de receptores, las proteínas que transmiten la señal y la variable elegida pueden cambiar entre tejidos. Una sustancia que produce una respuesta máxima menor en una preparación puede parecer más eficaz en otra con mayor amplificación. Describe el ligando y el ensayo juntos en vez de transformar una observación aislada en una propiedad universal."
      ],
      [
        "Una sustancia que ocupa sin activar",
        "En el modelo de esta clase, un antagonista competitivo neutro se une reversiblemente al mismo sitio que un agonista y no genera por sí mismo la activación que medimos. Al ocupar parte de los sitios reduce la posibilidad de unión del agonista a una concentración dada. El término neutro distingue este caso de un ligando que reduce actividad constitutiva del receptor, fenómeno que requiere un modelo con actividad basal propia.",
        "Si se incrementa la concentración del agonista en un ensayo con competencia reversible simple y tiempo suficiente para equilibrarse, puede recuperarse el máximo original. En una gráfica de concentración del agonista frente a respuesta, la curva puede desplazarse hacia la derecha. Se necesita más agonista para alcanzar una respuesta concreta. Esa firma es compatible con competencia reversible, aunque un solo par de puntos no demuestra el mecanismo.",
        "Cuando un agonista parcial y uno pleno compiten por los mismos sitios, el parcial puede ocupar sitios que antes estaban ocupados por el pleno. En determinadas condiciones la respuesta conjunta disminuye pese a que el parcial sí produce actividad por sí mismo. Para distinguirlo de un antagonista neutro resulta útil probar las sustancias solas y combinadas, además de medir su unión."
      ],
      [
        "Controles antes de dar una explicación",
        "La placa inicial necesita un control sin ligando, uno con el vehículo empleado y una referencia de respuesta conocida. Si el vehículo cambia la señal, atribuir toda la variación al ligando sería prematuro. Si una preparación se deteriora con el tiempo, una respuesta menor al final puede reflejar el orden de las mediciones. La repetición bajo condiciones comparables y la revisión de la variabilidad ayudan a evaluar la solidez del patrón.",
        "Vuelve a la tercera sustancia. El hecho de que sola no aumente la señal puede explicarse por falta de unión, falta de activación, una concentración insuficiente o una señal que el instrumento no detecta. En este caso sí hay información independiente de unión y un efecto al combinarse con A. Esos dos datos hacen plausible una explicación antagonista y sugieren qué curva medir después. La conclusión queda limitada a la vía y condiciones estudiadas."
      ]
    ],
    "table": {
      "caption": "Dos instrumentos para preguntas diferentes",
      "rows": [
        [
          "Medición",
          "Qué permite estimar",
          "Qué sigue por comprobar"
        ],
        [
          "Ligando unido en equilibrio",
          "Ocupación y afinidad bajo el modelo",
          "Si hubo activación"
        ],
        [
          "Señal sin ligando",
          "Línea basal",
          "Respuesta inducida"
        ],
        [
          "Señal con concentraciones crecientes",
          "EC50 y máximo si hay datos suficientes",
          "Mecanismo molecular específico"
        ],
        [
          "Agonista con y sin competidor",
          "Cambio de la curva funcional",
          "Tipo de interacción y controles"
        ]
      ]
    },
    "examples": [
      [
        "Una afinidad alta con una señal pequeña",
        [
          "En un ensayo H tiene Kd = 1 y J tiene Kd = 4 en la misma unidad. Ambos se prueban a una concentración libre de cuatro unidades, por separado y en equilibrio.",
          "La ocupación de H es 4/(4 + 1) = 0,80. La de J es 4/(4 + 4) = 0,50. H ocupa el 80 % y J el 50 %.",
          "En el ensayo funcional H produce 20 unidades de señal y J produce 60. La mayor ocupación de H no se tradujo en una señal mayor.",
          "Concluye que H muestra mayor afinidad en el modelo y que J produjo mayor respuesta en ese punto. Para comparar los máximos habría que medir las curvas funcionales completas."
        ]
      ],
      [
        "Recuperar el máximo de un agonista",
        [
          "El agonista A alcanza 50 unidades de respuesta a concentración dos y se aproxima a un máximo de cien. Al añadir Z se necesitan ocho unidades de A para obtener la misma respuesta de 50.",
          "La razón de concentraciones para ese efecto es 8/2 = 4. Al explorar concentraciones superiores de A se recupera el máximo de cien. Z por sí solo deja la señal en el basal.",
          "El patrón es compatible con antagonismo competitivo reversible en un modelo sencillo. Si solo se hubiera comparado A a concentración dos con y sin Z, se habría visto una caída sin saber si podía recuperarse el máximo.",
          "Para fortalecer la interpretación se necesitan más concentraciones del competidor y controles que comprueben la estabilidad del ensayo. El ejercicio no justifica modificar una cantidad administrada a una persona."
        ]
      ]
    ],
    "practice": [
      [
        "Si C vale tres veces Kd en un modelo de sitios independientes, ¿qué porcentaje se ocupa?",
        "Sustituye C por 3 × Kd. El cociente es 3/(3 + 1) = 0,75. Se ocupa el 75 % de los sitios en equilibrio."
      ],
      [
        "Un ligando alcanza el 90 % de ocupación con una señal igual al basal. ¿Basta para llamarlo antagonista competitivo?",
        "No. Hace falta observar qué ocurre frente a un agonista y comprobar el mecanismo de competencia. La unión con señal basal solo describe dos mediciones del ligando aislado."
      ],
      [
        "¿Por qué una EC50 menor que Kd puede ser compatible con el modelo biológico?",
        "Si la señal se amplifica, una ocupación inferior a la mitad puede producir la mitad de la respuesta máxima. Los dos parámetros describen fenómenos distintos."
      ]
    ],
    "takeaway": "Mañana dibuja una tabla con una columna de ocupación y otra de señal para un agonista pleno, uno parcial y un antagonista neutro. Explica qué control permitiría distinguirlos.",
    "feedback": "En el modelo propuesto, el antagonista neutro ocupa sitios sin activar por sí mismo la vía y dificulta la activación por el agonista. Su afinidad y su eliminación son preguntas diferentes.",
    "sources": [
      [
        "NCBI Bookshelf · Pharmacodynamics",
        "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
      ],
      [
        "Manual MSD · Interacciones fármaco–receptor",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacodin%C3%A1mica/interacciones-f%C3%A1rmaco-receptor"
      ],
      [
        "NCBI Bookshelf · Caracterización experimental de agonistas y antagonistas",
        "https://www.ncbi.nlm.nih.gov/books/NBK549462/"
      ]
    ]
  },
  "Interacciones y seguridad": {
    "goal": "Construir una hipótesis sobre una interacción a partir de la exposición, la respuesta y la secuencia temporal. Distinguir una alerta de un daño confirmado y preparar una consulta útil para el profesional responsable.",
    "opening": "En dos simulaciones se incorpora B a una situación en la que ya estaba presente A. En la primera, las concentraciones de A aumentan y también lo hace la señal registrada. En la segunda, la curva de A apenas cambia, pero la respuesta conjunta es mayor. El sistema muestra la misma palabra en los dos informes, «interacción». ¿Qué mecanismo explicaría cada historia y qué datos faltan para comprobarlo?",
    "sections": [
      [
        "Qué se entiende por interacción",
        "Una interacción ocurre cuando la presencia de otra sustancia o de otro factor modifica la exposición a un medicamento o la respuesta que produce. Pueden intervenir medicamentos de prescripción, productos de venta directa, alimentos, alcohol, suplementos o preparados de origen vegetal. El alcance de la revisión depende del producto concreto. Dos artículos con nombres comerciales distintos pueden incluso contener el mismo principio activo.",
        "Conviene separar tres niveles. Una interacción potencial es una posibilidad respaldada en algún grado por las características de los productos o por evidencia previa. Una interacción observada requiere datos compatibles con una modificación en las condiciones que se están estudiando. Un daño atribuible exige además evaluar la relación entre la exposición, el efecto adverso y explicaciones alternativas. Una alerta informática suele empezar la revisión del primer nivel.",
        "En un ejercicio de aula, el programa puede mostrar una advertencia porque dos nombres están activos al mismo tiempo en una lista. Tal vez uno corresponde a una indicación antigua, otro está registrado dos veces o ambos se usan en momentos diferentes. La primera tarea consiste en reconstruir lo que efectivamente ocurrió. Una lista administrativa es una fuente de información que necesita contraste con la historia disponible."
      ],
      [
        "Dos preguntas para ordenar los mecanismos",
        "La primera es si cambió la cantidad de A que alcanza la circulación, su distribución o el tiempo que permanece en el organismo. Una interacción que modifica procesos de absorción, distribución, metabolismo o excreción se clasifica como farmacocinética. Puede reflejarse en cambios del área bajo la curva, de la concentración máxima, del tiempo hasta ese máximo o de la concentración libre.",
        "La segunda es si, para exposiciones comparables, cambió la respuesta del sistema. Dos sustancias pueden influir en el mismo receptor, en pasos distintos de una vía o en funciones fisiológicas relacionadas. Si la diferencia se explica por cómo se combinan sus acciones, hablamos de interacción farmacodinámica. Puede producirse un aumento o una disminución de la respuesta estudiada.",
        "Estas preguntas se complementan. Un cambio de exposición puede terminar produciendo un cambio de respuesta. También pueden coexistir modificaciones de la exposición y acciones sobre un mismo sistema. Si contamos únicamente con un síntoma posterior a una combinación, todavía no sabemos por qué ocurrió. Una clasificación sirve para ordenar hipótesis y elegir qué datos revisar."
      ],
      [
        "Absorción, transporte y distribución",
        "Imagina que A necesita permanecer disuelto en el intestino para atravesar una barrera. B se asocia con A y forma un complejo poco disponible para esa absorción en el experimento. Si el resto de los procesos permanece igual, puede reducirse la cantidad de A que llega a la circulación. Otro mecanismo posible es una modificación de las condiciones del medio que cambie la disolución de una formulación específica.",
        "También hay transportadores que facilitan la entrada o la salida de sustancias en ciertas células. Si B reduce el funcionamiento de un transportador, el resultado depende de qué molécula transportaba y en qué dirección. Impedir que una sustancia entre a una célula no tiene necesariamente la misma consecuencia que impedir que salga. Para explicar el signo del cambio, dibuja la barrera y la flecha de transporte antes de añadir a B.",
        "En la distribución, dos compuestos pueden influir en la unión a proteínas. Un cambio de fracción libre puede modificar la cantidad disponible para distribuirse o eliminarse. Una muestra aislada de concentración total puede ocultar cambios en la parte libre. La importancia de este mecanismo se interpreta junto con la distribución, las vías de depuración y el momento de la medición."
      ],
      [
        "Inhibición, inducción y productos activos",
        "Una enzima participa en la transformación de A en M. Si B inhibe esa enzima, reduce la actividad de esa vía en las condiciones del ensayo. Cuando A es el componente activo y la vía representa una parte importante de su eliminación, es posible que aumente la exposición a A. El tamaño del cambio dependerá de cuánto contribuyan otras rutas y de la intensidad y duración de la inhibición.",
        "La inducción puede aumentar la cantidad o actividad de determinadas proteínas implicadas en la transformación o el transporte. Si aumenta una vía que elimina el compuesto original, la exposición a ese compuesto podría disminuir. El establecimiento y la desaparición de algunos cambios requieren tiempo. Al reconstruir una situación conviene revisar también qué productos se iniciaron o suspendieron recientemente, sin sacar conclusiones solo de la coincidencia de fechas.",
        "Vuelve al dibujo A → M. Si en realidad M es quien aporta la mayor parte de la actividad y A es un precursor, reducir la formación de M podría atenuar la respuesta buscada aunque aumente la concentración de A. Si tanto A como M tienen actividad, la predicción requiere conocer sus concentraciones, efectos y vías de eliminación. Memorizar que «inhibición significa más efecto» falla en estos escenarios."
      ],
      [
        "Cómo describir una respuesta conjunta",
        "Supón que una señal experimental tiene un valor basal de cero. A por separado eleva la señal diez unidades y B por separado cinco. Juntos producen quince. Bajo un modelo aditivo simple en esa escala, la respuesta observada coincide con la suma esperada. Si juntos producen doce, todavía hay una respuesta mayor que la de A aislado, pero menor que la suma de ambos.",
        "La palabra sinergia implica comparar lo observado con lo esperado bajo un modelo de referencia adecuado. Decir que dos sustancias juntas producen más respuesta que una sola es insuficiente para demostrarla. Si el instrumento tiene un techo de doce unidades, por ejemplo, una suma esperada de quince estaría fuera de lo que se puede medir. También importan la variabilidad y la forma de la relación entre concentración y efecto.",
        "En algunos modelos, dos ligandos compiten por el mismo sitio y uno impide parte de la respuesta del otro. En otros, actúan sobre blancos diferentes y convergen en una misma función. Conocer el efecto final sirve para plantear la pregunta, pero demostrar el mecanismo requiere controles adicionales. La respuesta conjunta puede ser relevante aunque el laboratorio no registre cambios en las concentraciones totales."
      ],
      [
        "Un caso de conciliación con dos nombres",
        "Una lista de práctica incluye el producto ficticio Norte, con principio activo X, y el producto Sur, cuya ficha declara X junto con Y. El listado se generó por nombre comercial y, a primera vista, parecen productos distintos. Al revisar la composición se identifica una posible duplicación de X. Esa duplicación requiere aclaración aunque el programa no muestre una interacción entre X e Y.",
        "Organiza una fila por producto con nombre completo, componentes, presentación, cantidad declarada por unidad, vía, uso referido y momento de la última utilización si se conoce. Marca la fuente de cada dato. Una caja informa qué contiene una presentación. La persona puede aclarar qué utilizó realmente. El registro de indicaciones aporta otra perspectiva. Cuando difieran, conserva la discrepancia para que pueda resolverse.",
        "La tarea del estudiante consiste en detectar y comunicar la coincidencia. Evita decidir por tu cuenta cuál reemplazar, interrumpir o modificar. El profesional responsable necesita valorar el contexto, la intención del tratamiento, la exposición y cualquier síntoma. Una duplicación aparente puede deberse también a una transición entre productos que dejó dos registros activos."
      ],
      [
        "De una alerta a una consulta precisa",
        "Un aviso útil separa el dato conocido de la hipótesis. «La ficha de Norte y la de Sur indican X. Ambas figuran activas. Está pendiente confirmar si se usaron en el mismo período. Solicito revisión de la posible duplicación». Con esta formulación el siguiente integrante del equipo puede identificar el problema y la información faltante sin asumir que hubo un daño.",
        "Si alguien comunica síntomas, recoge y transmite los hechos relevantes según tu función y sigue el circuito asistencial correspondiente a la situación. La prioridad de una atención urgente no debe depender de terminar una clasificación teórica. En una consulta sin urgencia, documenta la fuente revisada, quién recibió la consulta y qué respuesta quedó pendiente según el procedimiento de la institución.",
        "Las fuentes de esta clase explican mecanismos generales. Para valorar una combinación real hace falta comprobar los productos autorizados, la información vigente y la evidencia pertinente. Una alerta que desaparece al cambiar el modo de búsqueda puede reflejar una diferencia de identificación del producto. Tampoco demuestra que se haya resuelto el problema."
      ]
    ],
    "table": {
      "caption": "Observaciones que orientan la revisión",
      "rows": [
        [
          "Dato observado",
          "Hipótesis que merece estudio",
          "Qué falta comprobar"
        ],
        [
          "Cambia el área de A",
          "Modificación farmacocinética",
          "Entradas y aclaramiento comparables"
        ],
        [
          "Cambia el efecto con curvas semejantes",
          "Modificación farmacodinámica",
          "Fracción libre, metabolitos y otros factores"
        ],
        [
          "Dos nombres contienen X",
          "Duplicación de principio activo",
          "Uso efectivo y secuencia"
        ],
        [
          "La alerta aparece tras actualizar la lista",
          "Nueva coincidencia registrada",
          "Fechas reales y fuentes"
        ]
      ]
    },
    "examples": [
      [
        "El efecto de una vía secundaria en un modelo lineal",
        [
          "La sustancia R tiene un aclaramiento total de 10 unidades de volumen por hora. Dos corresponden a la vía que B inhibe y ocho a otras vías. Imagina que la primera se anula en la simulación.",
          "El nuevo aclaramiento es 8. Si la entrada sistémica se mantiene y el modelo es lineal, el área es inversamente proporcional al aclaramiento. El cociente entre área nueva y anterior es 10/8 = 1,25.",
          "Se estima un aumento del 25 % en el área. El aclaramiento disminuyó un 20 %. La diferencia se explica porque el cálculo del área usa la relación inversa.",
          "El resultado depende de los supuestos. Una sustancia que dependiera mucho más de la vía inhibida podría mostrar un cambio muy distinto. Este cálculo no establece la importancia clínica de una combinación."
        ]
      ],
      [
        "Un aumento mayor que A aislado",
        [
          "En un ensayo el basal vale cuatro. Con A la lectura asciende a doce, con B a nueve y con ambos a diecisiete. Las curvas de exposición son comparables a las obtenidas por separado.",
          "Descuenta el basal una vez en cada condición. Los incrementos son ocho para A, cinco para B y trece para la combinación.",
          "El incremento conjunto coincide con ocho más cinco en la escala elegida. Sumar las lecturas brutas doce y nueve habría contado dos veces el basal.",
          "Los resultados concuerdan con una respuesta aditiva en ese modelo. La suma observada no basta para conocer los blancos moleculares ni para predecir el resultado en una persona."
        ]
      ]
    ],
    "practice": [
      [
        "A tiene la misma concentración total a las dos horas con y sin B. ¿Descarta esto una interacción farmacocinética?",
        "No. Un único momento puede ocultar diferencias antes o después. También podrían haber cambiado la fracción libre o los metabolitos. Se requieren datos que cubran el mecanismo sospechado."
      ],
      [
        "¿Por qué una enzima inhibida podría acompañarse de menor actividad de un precursor?",
        "Si esa enzima forma el metabolito activo, inhibirla puede disminuir la formación del componente responsable del efecto. Hay que distinguir el precursor de su producto."
      ],
      [
        "Una alerta une dos marcas y la persona dice que una reemplazó a la otra. ¿Qué dato aclararías?",
        "Confirma la composición y la secuencia de uso efectivo, incluidos el último uso de una y el inicio de la otra. Documenta lo que sigue incierto para la revisión profesional."
      ]
    ],
    "takeaway": "Mañana redacta dos consultas de tres líneas. En una cambia la exposición y en otra cambia la respuesta con exposiciones comparables. Añade un dato que podría poner en duda cada explicación.",
    "feedback": "Si la exposición relevante permanece comparable y se modifica la respuesta conjunta, el modelo ilustra una interacción farmacodinámica. En una situación real hacen falta datos suficientes para sostener esa comparación.",
    "sources": [
      [
        "Manual MSD · Interacciones farmacológicas",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/factores-que-afectan-la-respuesta-a-los-f%C3%A1rmacos/interacciones-farmacol%C3%B3gicas"
      ],
      [
        "FDA · Drug Interactions: What You Should Know",
        "https://www.fda.gov/drugs/resources-drugs/drug-interactions-what-you-should-know"
      ],
      [
        "ISP Chile · Consulta de registros sanitarios",
        "https://registrosanitario.ispch.gob.cl/"
      ]
    ]
  },
  "Curvas de concentración": {
    "curve": "exposure",
    "goal": "Leer una curva concentración–tiempo, localizar sus máximos observados y calcular un área parcial mediante trapecios. Explicar por qué el horario de las muestras y la duración del seguimiento limitan la comparación.",
    "opening": "En una clase se presentan dos perfiles de una sustancia ficticia. El perfil A alcanza 8 mg/L en la segunda hora. El B alcanza 5 mg/L en la cuarta. La primera reacción del curso es que A debió producir mayor exposición, porque su punto más alto sobresale claramente en la figura. Cuando se calcula el área entre cero y seis horas para cada perfil, el resultado coincide. ¿Cómo puede suceder y qué ocurre con lo que viene después de la sexta hora?",
    "sections": [
      [
        "Leer los ejes antes de mirar la forma",
        "En una curva de concentración frente a tiempo, el eje horizontal indica el tiempo transcurrido respecto de un origen definido. Podría ser el comienzo de una entrada de sustancia o el inicio de un período de observación. El eje vertical indica la concentración medida en una matriz determinada, como plasma. Buscar la unidad de cada eje permite interpretar qué significa un desplazamiento y evita comparar minutos con horas o concentraciones con cantidades.",
        "Una marca en la posición horizontal dos y la altura ocho significa que en la segunda hora se observó una concentración de 8 mg/L. La marca no significa que hayan entrado ocho miligramos en ese instante ni que queden exactamente ocho miligramos en todo el organismo. Para hablar de cantidad corporal haría falta un modelo de distribución apropiado.",
        "En el gráfico interactivo de esta clase, los puntos son muestras inventadas para el ejercicio. Los segmentos rectos unen los puntos para aproximar lo que pudo ocurrir entre ellos. Una unión gráfica no equivale a una medición adicional. Si la primera hora muestra cuatro y la segunda ocho, el dibujo cruza seis a la hora y media. Con los datos disponibles, ese seis representa una interpolación."
      ],
      [
        "Cómo interpretar el ascenso y el descenso",
        "Para entender una curva tras una entrada extravascular, imagina que la concentración observada depende de procesos simultáneos. Puede estar llegando sustancia a la circulación mientras otra parte se distribuye y se elimina. En un modelo de un compartimento con volumen estable, la concentración aumenta mientras la entrada supera la eliminación y disminuye cuando la eliminación supera la entrada.",
        "En el máximo de una curva continua y suave de ese modelo, el balance instantáneo puede ser cero. La entrada y la eliminación pueden tener la misma velocidad en ese momento. Eso no significa que la absorción se haya detenido o que el organismo haya dejado de eliminar. En una curva con varios compartimentos intervienen además movimientos entre ellos y el razonamiento requiere mayor detalle.",
        "La pendiente de una recta entre dos muestras indica el cambio promedio de concentración dividido por el tiempo. Si la concentración pasa de ocho a cuatro en una hora, la pendiente es −4 mg/L por hora. Si pasa de ocho a cuatro en cuatro horas, la pendiente promedio es −1 mg/L por hora. La diferencia es relevante aunque las alturas inicial y final sean iguales."
      ],
      [
        "Pico observado y momento del pico",
        "Cmax designa la concentración máxima observada en el perfil de muestras. Tmax corresponde al momento en que se observó ese máximo. Se leen en ejes distintos. Para A se informa Cmax de 8 mg/L y Tmax de 2 h. Para B, Cmax de 5 mg/L y Tmax de 4 h. A presenta un máximo observado mayor y más temprano. Todavía no hemos calculado la exposición acumulada.",
        "Imagina que las muestras de A se hubieran tomado solo a las horas cero, una, tres y seis. Las lecturas serían cero, cuatro, cuatro y cero. El máximo observado en esa versión sería cuatro y habría dos muestras empatadas. Se perdió el punto de ocho. Sin saber que existía la serie completa, el lector podría considerar que A tuvo un máximo menor que B.",
        "Por ese motivo se examinan los horarios de muestreo antes de comparar resultados. Si dos registros comparten el máximo observado, conviene identificar los tiempos en que aparece y revisar la convención establecida en el estudio para informar Tmax. Si un dato falta, se señala como ausente. Reemplazar una muestra perdida por cero introduce una caída que nadie observó."
      ],
      [
        "Qué mide el área bajo la curva",
        "Para construir una intuición del área, empieza con una concentración constante de 3 mg/L mantenida durante dos horas. El rectángulo que se forma tiene altura tres y ancho dos. Su área es 6 mg·h/L. Si esa concentración se mantiene durante cuatro horas, la exposición del intervalo se duplica. Una misma altura puede contribuir de manera muy diferente según cuánto tiempo persista.",
        "Cuando la concentración varía, una aproximación consiste en dividir el gráfico entre pares de muestras consecutivas y calcular el área de cada trapecio. La altura promedio del segmento se obtiene sumando las dos concentraciones y dividiendo por dos. Después se multiplica por la duración del intervalo. Sumando los aportes se obtiene una estimación del área bajo la curva, AUC por sus siglas en inglés.",
        "La regla trapezoidal lineal supone un cambio recto entre las dos mediciones. Una curva biológica puede desviarse de esa recta. El error de aproximación depende, entre otros factores, de cuánto se curva el perfil y de la distancia entre muestras. Hay otros métodos de integración para contextos concretos. Aquí utilizamos el mismo procedimiento lineal para los dos perfiles y así podemos reconstruir cada paso."
      ],
      [
        "Integrar el perfil A de cero a seis horas",
        "Las concentraciones de A, en el orden de las horas cero a seis, son 0, 4, 8, 4, 2, 1 y 0 mg/L. Hay siete puntos y seis intervalos. Entre cero y una hora la media de las alturas es (0 + 4)/2 = 2. Como transcurre una hora, el primer aporte es 2 mg·h/L. Entre la primera y la segunda, la media es (4 + 8)/2 = 6 y el aporte es 6 mg·h/L.",
        "Entre dos y tres horas se obtiene (8 + 4)/2 = 6. Entre tres y cuatro se obtiene (4 + 2)/2 = 3. Los últimos dos aportes son (2 + 1)/2 = 1,5 y (1 + 0)/2 = 0,5. Como todos los tramos duran una hora, podemos sumar 2 + 6 + 6 + 3 + 1,5 + 0,5. El resultado es 19 mg·h/L.",
        "Hay una comprobación breve para intervalos iguales de una hora. Cada punto interno aparece dividido por dos en dos trapecios vecinos y por tanto contribuye una vez. Los dos extremos contribuyen la mitad de su valor. En A ambos extremos valen cero. Sumar los cinco puntos interiores da 4 + 8 + 4 + 2 + 1 = 19. Si los tiempos están espaciados de forma desigual, este atajo deja de ser válido."
      ],
      [
        "Comparar con B sin perder el último dato",
        "Las concentraciones de B son 0, 2, 3, 4, 5, 4 y 2 mg/L. Los aportes horarios de los seis trapecios son 1, 2,5, 3,5, 4,5, 4,5 y 3 mg·h/L. La suma vuelve a dar 19 mg·h/L. El último punto de B contribuye con la mitad de dos en el cálculo abreviado. Si se olvidara ese extremo, el resultado sería 18.",
        "Ahora separa las primeras tres horas de las tres últimas. A acumula 14 en el primer tramo y 5 en el segundo. B acumula 7 en el primero y 12 en el segundo. La ventaja inicial de A es de siete unidades de área y la ventaja posterior de B también es de siete. Al unir los dos períodos, las diferencias se compensan exactamente en este ejercicio.",
        "Al final de la sexta hora B todavía marca 2 mg/L. El área posterior al último punto no se ha medido. Por eso es importante escribir AUC de cero a seis horas en lugar de afirmar que se conoce toda la exposición. Para estimar el área hasta infinito se necesitarían datos y un modelo adecuado de la parte terminal. Igualdad en el período observado no demuestra igualdad fuera de él."
      ],
      [
        "Qué se puede concluir de una comparación",
        "El gráfico demuestra que se pueden obtener dos máximos distintos y la misma área parcial. También muestra que el orden de los perfiles cambia en el transcurso del seguimiento. Si la pregunta se refiere solo a las primeras tres horas, el resultado es diferente del que se obtiene al mirar las seis. Definir la ventana temporal antes de calcular evita elegirla únicamente porque favorece una conclusión.",
        "Un estudio que evalúe bioequivalencia requiere un diseño, métodos de medición y criterios estadísticos y regulatorios específicos. Dos curvas de aula, incluso con áreas idénticas, no permiten declarar intercambiables dos presentaciones ni establecer qué efecto tendría cada una en una persona. Cuando comuniques el resultado, entrega el parámetro, su unidad, el intervalo, el método y una limitación relevante."
      ]
    ],
    "table": {
      "caption": "Serie completa para reproducir la integración",
      "rows": [
        [
          "Tiempo desde el inicio",
          "Perfil A en mg/L",
          "Perfil B en mg/L"
        ],
        [
          "0 h",
          "0",
          "0"
        ],
        [
          "1 h",
          "4",
          "2"
        ],
        [
          "2 h",
          "8",
          "3"
        ],
        [
          "3 h",
          "4",
          "4"
        ],
        [
          "4 h",
          "2",
          "5"
        ],
        [
          "5 h",
          "1",
          "4"
        ],
        [
          "6 h",
          "0",
          "2"
        ]
      ]
    },
    "examples": [
      [
        "Un intervalo dos veces más ancho",
        [
          "Una serie distinta presenta 2 mg/L al inicio, 6 mg/L a la hora y 4 mg/L a las tres horas. Las dos separaciones temporales son de una y dos horas.",
          "El primer trapecio aporta (2 + 6)/2 × 1 = 4 mg·h/L. El segundo aporta (6 + 4)/2 × 2 = 10 mg·h/L.",
          "El área de cero a tres horas es 14 mg·h/L. Sumar las dos medias sin aplicar la duración habría dado nueve y habría subestimado el segundo intervalo.",
          "La concentración media temporal estimada en esas tres horas es 14/3, aproximadamente 4,67 mg/L. Al dividir área por tiempo se recuperan unidades de concentración."
        ]
      ],
      [
        "Qué cambia al perder el máximo de A",
        [
          "Retira la muestra de la segunda hora del perfil A. Entre una y tres horas se conservan los extremos de 4 mg/L. El nuevo trapecio tiene dos horas de ancho.",
          "Su aporte es (4 + 4)/2 × 2 = 8 mg·h/L. Con la muestra intermedia, los dos trapecios originales sumaban 6 + 6 = 12 mg·h/L.",
          "La estimación del área total de cero a seis pasa de 19 a 15 mg·h/L. Se perdieron cuatro unidades de área estimada porque el nuevo segmento deja fuera el pico.",
          "El fenómeno biológico simulado es el mismo. Cambiaron las observaciones disponibles y, con ellas, la capacidad del cálculo para representar la curva."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué perfil tiene mayor exposición entre las horas tres y seis, y por cuánto?",
        "A suma 3 + 1,5 + 0,5 = 5 y B suma 4,5 + 4,5 + 3 = 12 mg·h/L. B supera a A en 7 mg·h/L durante ese tramo."
      ],
      [
        "Si dos muestras de 5 mg/L están separadas por 30 minutos, ¿qué área estima el trapecio en mg·h/L?",
        "Treinta minutos son 0,5 h. El promedio de las dos concentraciones es 5 mg/L y el área es 5 × 0,5 = 2,5 mg·h/L."
      ],
      [
        "¿Por qué el dato de B a las seis horas impide afirmar que conocemos el área total?",
        "La concentración observada sigue siendo positiva. El seguimiento termina ahí, así que hace falta conocer o estimar con un modelo apropiado la contribución posterior."
      ]
    ],
    "takeaway": "Mañana dibuja ambas curvas usando la tabla. Estima por separado las áreas anteriores y posteriores al cruce y explica por qué la suma puede coincidir.",
    "feedback": "Para comparar AUC hacen falta las concentraciones y sus tiempos a lo largo del intervalo. El máximo y su hora describen un punto y dejan sin determinar el resto del área.",
    "sources": [
      [
        "FDA · Consideraciones generales sobre estudios de biodisponibilidad",
        "https://www.fda.gov/files/guidance%20documents/published/BA-guidance.pdf"
      ],
      [
        "PubMed Central · Ejemplo de análisis no compartimental con trapecios lineales",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC2881952/"
      ],
      [
        "Manual MSD · Biodisponibilidad de los fármacos",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacocin%C3%A9tica/biodisponibilidad-de-los-f%C3%A1rmacos"
      ]
    ]
  },
  "Receptores y potencia": {
    "curve": "response",
    "goal": "Leer una curva de concentración–respuesta, estimar EC50 y respuesta máxima, comparar potencias para un efecto común y reconocer cuándo una comparación de máximos distintos puede inducir a error.",
    "opening": "El equipo recibe un informe que dice «A es cuatro veces más potente que B». Un compañero interpreta que A consigue un efecto cuatro veces mayor. Otra compañera cree que A debe ser cuatro veces más seguro. El informe original solo contiene una gráfica de una señal experimental. Para evaluar esas afirmaciones vamos a reconstruir qué se midió, qué se dividió por cuatro y qué información nunca se recogió.",
    "sections": [
      [
        "La curva que cambia de eje",
        "En el capítulo sobre exposición, el eje horizontal representaba tiempo y el vertical concentración. En este capítulo la concentración pasa al eje horizontal. En el vertical se coloca la magnitud de una respuesta medida en el experimento. Cada punto informa qué respuesta se observó en una condición de concentración determinada. Moverse hacia la derecha representa comparar otras concentraciones. No indica necesariamente que hayan pasado más horas.",
        "Supón que varios recipientes idénticos contienen preparaciones de un mismo tipo de célula. Cada uno se expone a una concentración distinta del ligando y se registra una señal tras el período definido. Las condiciones deben permitir que la comparación tenga sentido. Si una preparación se midió antes de estabilizarse y otra mucho después, la diferencia puede deberse en parte al tiempo de observación.",
        "Especifica también la unidad del eje horizontal. Dos cantidades expresadas en miligramos por litro pueden representar números diferentes de moléculas si los compuestos tienen masas molares distintas. Cuando el objetivo es comparar concentraciones molares frente a un receptor, se usan unidades compatibles, como nanomoles por litro. La simulación emplea una unidad común ficticia para concentrarse en el razonamiento."
      ],
      [
        "Basal, incremento y máximo",
        "El basal es la señal registrada en ausencia de la intervención estudiada. Si el instrumento marca 15 antes de añadir el agonista y se estabiliza cerca de 95 a concentraciones altas, el incremento máximo respecto del basal es 80. La mitad de ese incremento son 40 unidades. En la pantalla original habrá que buscar una lectura de 15 + 40 = 55 para localizar el punto medio de la respuesta.",
        "El término Emax suele usarse para describir el efecto máximo del modelo. En esta clase trabajaremos con el incremento sobre el basal, de modo que una respuesta cero indica ausencia de incremento. La eficacia funcional se puede comparar mediante el efecto máximo alcanzable en el mismo sistema y para la misma variable. Si un compuesto genera un máximo de 100 y otro de 60 bajo condiciones comparables, la capacidad de producir esa respuesta difiere en el ensayo.",
        "No confundas el punto más alto observado con el máximo teórico que puede alcanzar una curva. Si las últimas tres mediciones son 25, 48 y 71 y siguen aumentando con claridad, el último punto informa lo que se observó hasta esa concentración. Puede faltar una parte importante de la curva. Una estimación del máximo necesita un patrón suficientemente informado o un modelo cuya incertidumbre se pueda evaluar."
      ],
      [
        "Potencia y punto de referencia",
        "La potencia indica qué concentración o cantidad se requiere para producir una respuesta definida en condiciones específicas. En curvas graduadas se usa con frecuencia EC50, la concentración eficaz que produce la mitad del máximo propio del compuesto en el sistema estudiado. Se lee buscando primero el efecto a mitad de altura y luego la concentración que le corresponde.",
        "Cuando dos curvas tienen el mismo basal y el mismo efecto máximo, sus mitades corresponden a una misma respuesta absoluta. Si A requiere dos unidades y B ocho para llegar a esa altura, A necesita la cuarta parte de la concentración. El cociente 8/2 = 4 expresa la potencia relativa de A respecto de B para ese punto de referencia. Invertir la división responde la pregunta inversa.",
        "La menor concentración necesaria no garantiza un efecto máximo mayor. Tampoco indica cuántos efectos adversos aparecerán. Es posible que dos curvas se distingan horizontalmente y se aproximen al mismo techo vertical. Para evaluar seguridad harían falta otras variables, entre ellas las respuestas indeseadas y las exposiciones a las que se presentan."
      ],
      [
        "El modelo que genera el gráfico",
        "En el simulador se utiliza la relación E = Emax × C / (EC50 + C). Aquí E es el incremento de respuesta, C la concentración, Emax el techo del modelo y EC50 la concentración que corresponde a la mitad de ese techo. Es una forma sencilla del modelo Emax. No incorpora pendiente variable, retraso, desensibilización ni competencia entre varios ligandos.",
        "Ambas curvas tienen Emax igual a 100. Para A se utiliza EC50 igual a dos y para B igual a ocho. Cuando C vale dos, A produce 100 × 2 / (2 + 2) = 50. Con esa misma concentración B produce 100 × 2 / (8 + 2) = 20. La razón entre las respuestas en ese punto es 50/20 = 2,5. El número cuatro de la comparación de potencias no corresponde a esa división.",
        "Ahora mueve el indicador a ocho. La respuesta de A es 100 × 8 / (2 + 8) = 80 y la de B es 100 × 8 / (8 + 8) = 50. La relación entre las dos respuestas vuelve a cambiar, aunque las EC50 siguen siendo dos y ocho. Comparar concentraciones a igual respuesta y comparar respuestas a igual concentración son operaciones distintas.",
        "A medida que C crece, el término EC50 representa una parte menor del denominador. Ambas expresiones se acercan a cien. En el extremo visible del gráfico, C = 24, A se aproxima a 92,31 y B llega a 75. Conocemos el techo común porque construimos las curvas con esa ecuación. Si viéramos únicamente esos últimos puntos en un estudio sin el modelo, no podríamos asegurar que los techos fueran iguales."
      ],
      [
        "Qué ocurre cuando los máximos son diferentes",
        "Imagina ahora un agonista parcial D con un máximo de 60 unidades y una EC50 de una unidad. La mitad de su propio máximo es 30. En cambio, la mitad del máximo de A es 50. Afirmar que D requiere una unidad y A requiere dos omite que se están comparando respuestas absolutas diferentes. El dato describe su posición respecto de cada máximo propio.",
        "Para comparar ambos en una tarea común, elige una respuesta que las dos curvas puedan alcanzar. Por ejemplo, a 30 unidades de efecto D necesita una unidad de concentración. A, cuyo máximo es 100 y cuya EC50 es dos, alcanza 30 con aproximadamente 0,86 unidades. En ese punto A necesita menos concentración que D pese a que su EC50 numérica es mayor. La diferencia en los techos cambia el sentido de la comparación.",
        "Una pregunta sobre 80 unidades de efecto tiene otra respuesta. D se aproxima a un máximo de 60 en ese modelo. Ninguna concentración positiva del modelo permitirá alcanzar 80 con D. Comparar potencia para esa meta sería improcedente. La primera comprobación consiste en verificar que la altura seleccionada pertenezca al rango de respuesta de ambos compuestos."
      ],
      [
        "Despejar la concentración para una altura elegida",
        "Se puede obtener la concentración a partir de la ecuación anterior sin adivinarla. Multiplica ambos lados por EC50 + C. Queda E × EC50 + E × C = Emax × C. Agrupa los términos que contienen C y queda E × EC50 = C × (Emax − E). Al dividir se obtiene C = E × EC50 / (Emax − E).",
        "En el ejemplo de A, para un efecto de 30 el cálculo es 30 × 2 / (100 − 30) = 60/70, aproximadamente 0,857. Para D es 30 × 1 / (60 − 30) = 1. Sustituir de nuevo estas concentraciones en las ecuaciones originales permite comprobar el resultado. El despeje solo corresponde al modelo utilizado y a una respuesta menor que el máximo.",
        "Cuando E se aproxima al techo, el denominador se hace muy pequeño. Las concentraciones necesarias en el modelo crecen con rapidez. La expresión ilustra por qué extrapolar una curva más allá del intervalo medido puede generar estimaciones muy inciertas. El cálculo es una herramienta para interpretar un ensayo, sin aplicación directa a dosis o tratamientos."
      ],
      [
        "Afinidad, pendiente y condiciones de comparación",
        "La constante Kd de un ensayo de unión describe a qué concentración se ocupa la mitad de los sitios en un modelo simple. EC50 se refiere a la mitad de la respuesta máxima funcional. La amplificación de señales y la reserva de receptores pueden separarlas. Un desplazamiento hacia la izquierda de una curva funcional puede tener varias causas y por sí solo no identifica el mecanismo molecular.",
        "Algunas figuras presentan el eje de concentración en escala logarítmica. En ese caso distancias horizontales iguales representan razones iguales, por ejemplo, de uno a diez y de diez a cien. Una curva que parece hiperbólica en escala lineal puede verse sigmoidea en la representación semilogarítmica. Los puntos experimentales siguen siendo los mismos. Lee las etiquetas del eje antes de interpolar.",
        "La potencia relativa puede variar con la altura elegida si las curvas tienen pendientes o máximos distintos. Conviene informar qué efecto se utilizó, cómo se estimó, si las curvas son comparables y qué variabilidad tienen las observaciones. Para el caso inicial basta una conclusión precisa. A necesita una cuarta parte de la concentración de B para producir 50 unidades en este ensayo. Las dos afirmaciones sobre mayor efecto máximo y mayor seguridad carecen de respaldo en esos datos."
      ]
    ],
    "table": {
      "caption": "Lecturas de dos modelos con techo en cien",
      "rows": [
        [
          "Concentración común",
          "Respuesta de A",
          "Respuesta de B"
        ],
        [
          "0",
          "0",
          "0"
        ],
        [
          "2",
          "50",
          "20"
        ],
        [
          "4",
          "66,67 aproximadamente",
          "33,33 aproximadamente"
        ],
        [
          "8",
          "80",
          "50"
        ],
        [
          "16",
          "88,89 aproximadamente",
          "66,67 aproximadamente"
        ],
        [
          "24",
          "92,31 aproximadamente",
          "75"
        ]
      ]
    },
    "examples": [
      [
        "La mitad del cambio cuando el basal es distinto de cero",
        [
          "En un ensayo el valor basal es 12 y el máximo de la lectura bruta es 72. Las concentraciones uno, tres y nueve producen lecturas de 27, 42 y 57.",
          "Calcula el incremento máximo. La resta 72 − 12 entrega 60. La mitad del cambio son 30 unidades de incremento, que corresponden a una lectura bruta de 42.",
          "La lectura de 42 se observó a concentración tres. En estas condiciones, la EC50 es tres unidades de concentración.",
          "Buscar la mitad de 72 habría llevado a 36, una altura que representa solo 24 unidades de incremento sobre el basal. La elección del punto de partida afecta la interpretación."
        ]
      ],
      [
        "Comparar las curvas en un objetivo de 80 unidades",
        [
          "Las curvas A y B del simulador comparten un techo de 100. Para calcular la concentración correspondiente a 80 en A, utiliza 80 × 2 / (100 − 80) = 8.",
          "Para B utiliza 80 × 8 / (100 − 80) = 32. Ese punto queda fuera del intervalo visible del gráfico. Su valor procede de la ecuación conocida.",
          "El cociente 32/8 vuelve a dar cuatro porque ambos modelos tienen la misma forma y el mismo techo. Esta coincidencia no se puede extender sin comprobación a curvas diferentes.",
          "Si el informe solo contuviera observaciones hasta 24, habría que declarar que el valor 32 es una extrapolación. La fórmula de aula permite explorar el supuesto con claridad."
        ]
      ]
    ],
    "practice": [
      [
        "Un ensayo presenta un basal de 10 y un máximo bruto de 90. ¿En qué lectura buscarías la EC50?",
        "El incremento máximo es 80. La mitad son 40 por encima del basal, de modo que se busca la concentración asociada a la lectura bruta de 50."
      ],
      [
        "En la gráfica, ¿qué responde a la pregunta «cuánto más responde A que B a concentración ocho»?",
        "En ese punto las respuestas son 80 y 50. La diferencia es 30 unidades y la razón es 1,6. El cociente cuatro compara concentraciones para una respuesta común."
      ],
      [
        "Un preparado alcanza como máximo 40 unidades y otro 90. ¿Se puede comparar la potencia de ambos para una respuesta de 60?",
        "El primero no alcanza esa respuesta bajo las condiciones descritas. Se necesita una altura común inferior al máximo menor y datos adecuados para estimarla."
      ]
    ],
    "takeaway": "Mañana dibuja dos curvas con igual máximo y distinta EC50. Traza una línea horizontal para comparar potencias y una vertical para comparar respuestas. Explica en voz alta qué pregunta contesta cada línea.",
    "feedback": "Cuando las dos curvas comparten un máximo y alcanzan su mitad con dos y ocho unidades de concentración, se compara la potencia para ese efecto. El cociente de cuatro no mide seguridad ni eficacia máxima.",
    "sources": [
      [
        "NCBI Bookshelf · Pharmacodynamics y parámetros de respuesta",
        "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
      ],
      [
        "Manual MSD · Interacciones fármaco–receptor",
        "https://www.msdmanuals.com/es/professional/farmacolog%C3%ADa-cl%C3%ADnica/farmacodin%C3%A1mica/interacciones-f%C3%A1rmaco-receptor"
      ],
      [
        "NCBI Bookshelf · Evaluación experimental de agonistas y antagonistas",
        "https://www.ncbi.nlm.nih.gov/books/NBK549462/"
      ]
    ]
  },
};
