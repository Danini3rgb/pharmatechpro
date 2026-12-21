// Ampliaciones originales para discusión y lectura guiada.
export const QF601_DEEPENING: [string, string, string][] = [
  [
    "De la observación a una hipótesis SAR",
    "Una serie comparable puede organizarse por núcleo común, posición modificada y resultado del ensayo. Conviene anotar la identidad de la muestra, pureza, concentración nominal y controles. Si una sustitución cambia simultáneamente lipofilia y afinidad, los datos no permiten atribuir todo el efecto a un único contacto.",
    "Una relación local puede fallar al trasladarse a otro núcleo. El análisis de pares relacionados conserva el contexto estructural y explicita si existen diferencias en solubilidad o agregación. En una tabla docente, separar una medición de la explicación propuesta ayuda a identificar hipótesis comprobables."
  ],
  [
    "Aplicación de Henderson–Hasselbalch",
    "Para una base monoprótica, [BH⁺]/[B] = 10^(pKa−pH). Con pKa 8 y pH 6 la razón es 100 y la fracción protonada es 100/101 ≈ 99,0 %. El resultado supone equilibrio y actividades aproximadas por concentraciones. La fracción no informa por sí sola la cantidad absoluta disuelta.",
    "En un sistema ideal con ácido monoprótico y fase sólida neutra, S = S₀(1+10^(pH−pKa)). Si S₀ = 0,2 mmol/L y pH−pKa = 1, S ≈ 2,2 mmol/L. Una sal distinta, precipitación o cambio de temperatura puede invalidar esta aproximación."
  ],
  [
    "Balance termodinámico",
    "La relación ΔG° = ΔH°−TΔS° permite distinguir contribuciones entálpicas y entrópicas. Una unión favorable puede combinar cambios de hidratación y conformación. Los contactos visibles en una estructura no cuantifican por separado esas contribuciones.",
    "En equilibrio ideal 1:1, comparar dos constantes exige usar las mismas unidades y temperatura. Si Kd pasa de 50 a 25 nM, ΔΔG° = RT ln(25/50) ≈ −1,72 kJ/mol a 298 K. El signo negativo indica unión más favorable en el segundo sistema bajo esos supuestos."
  ],
  [
    "Representaciones y simetría",
    "Las reglas de prioridad CIP permiten asignar configuración a un centro estereogénico mediante el orden de sus sustituyentes. Si el grupo de menor prioridad apunta hacia el observador, se invierte el sentido leído. Las estructuras con varios centros requieren comparar la molécula completa y revisar simetría interna.",
    "Una mezcla con 80 % de un enantiómero y 20 % del otro tiene 60 % de exceso enantiomérico. El signo de rotación óptica requiere información experimental y depende de condiciones como longitud de onda y disolvente."
  ],
  [
    "Transformaciones de escala y comparabilidad",
    "El pIC₅₀ se calcula con el valor molar referido a 1 mol/L. Una concentración de 25 nM corresponde a −log₁₀(25 × 10⁻⁹) ≈ 7,60. Una diferencia de 0,30 unidades equivale aproximadamente a un factor dos en concentración, si ambos datos pertenecen al mismo tipo de ensayo.",
    "Cuando una medición se informa como menor que el límite de cuantificación, debe conservarse la desigualdad. La transformación logarítmica invierte el sentido para pIC₅₀. Promediar límites como si fueran valores exactos puede distorsionar una serie."
  ],
  [
    "Validación y lectura de residuos",
    "Un conjunto externo debe permanecer separado durante selección de descriptores y ajuste. En validación cruzada, todo preprocesamiento aprendido se estima dentro de cada partición. El error de prueba puede ser mayor que el de entrenamiento por sobreajuste o cambio de distribución.",
    "Un modelo con residuos 0,2; −0,4 y 0,3 tiene RMSE = √((0,04+0,16+0,09)/3) ≈ 0,311. La métrica conserva las unidades de la respuesta. El error medio firmado puede ocultar errores que se compensan."
  ],
  [
    "Fracción libre y exposición",
    "La concentración libre es la parte no unida a proteínas u otros componentes en el medio considerado. Si la concentración total es 8 mg/L y la libre 1,6 mg/L, fᵤ = 0,20. Una modificación de unión puede acompañarse de cambios en aclaramiento y distribución.",
    "En un modelo de desaparición de primer orden, C(t) = C₀e^(−kt). Para k = 0,05 min⁻¹, t½ ≈ 13,9 min. Comparar ensayos exige conocer matriz, temperatura y método analítico. Una vida media in vitro describe ese sistema experimental."
  ],
  [
    "Integración de incertidumbre",
    "Un informe puede separar identidad química, resultado experimental, predicción y decisión provisional. Para cada dato se registran unidades, método, controles y límites. Si dos candidatos tienen actividades similares dentro de la dispersión, la clasificación requiere más evidencia.",
    "Una matriz de decisión con pesos explícitos permite explorar sensibilidad. Si A obtiene 0,8 y 0,4 en dos criterios y B obtiene 0,6 y 0,7, con pesos iguales B obtiene 0,65 y A 0,60. Con pesos 0,8 y 0,2, A obtiene 0,72 y B 0,62. La decisión cambia al modificar prioridades."
  ]
];
