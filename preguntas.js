// ========================================================================
// BASE DE DATOS DE PREGUNTAS: INTRODUCCIÓN AL ANÁLISIS DE DATOS (UNED)
// ========================================================================

const BBDD_PREGUNTAS = [
  // ================= UNIDAD 2 - REPASO =================
  
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En 10 estudiantes se asignan los rangos (sin empates) a un test de dificultades lectoras (X) y a la nota final de Lengua (Y), obteniéndose ∑X = 55, ∑Y = 55, ∑X² = 385, ∑Y² = 385 y ∑XY = 236. Calcule el coeficiente de correlación lineal de Pearson aplicado a estos rangos:",
    "opciones": ["-0,806", "0,806", "-0,665"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 estudiantes se analizan dos variables ordinales con empates en los rangos: nivel de estudios de la madre (X) y calificación en la PAU (Y). Los sumatorios de los rangos son ∑X = 55, ∑Y = 55, ∑X² = 377,5, ∑Y² = 382 y ∑XY = 355,25. Calcule el coeficiente de correlación lineal de Pearson:",
    "opciones": ["0,703", "0,683", "0,528"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Al calcular la correlación entre dos variables ordinales que presentan numerosos empates en los rangos, el coeficiente de Spearman y el de Pearson aplicado a los rangos arrojan valores ligeramente distintos. ¿Cuál de ellos se debe utilizar?",
    "opciones": ["El coeficiente de Spearman", "El coeficiente de correlación lineal de Pearson aplicado a los rangos", "El coeficiente V de Cramer"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En 40 participantes se codifican dos variables dicotómicas: Sexo (0 = hombre, 1 = mujer) y Grupo (0 = control, 1 = experimental), obteniéndose ∑X = 17, ∑Y = 20, ∑X² = 17, ∑Y² = 20 y ∑XY = 11. Calcule el coeficiente de correlación de Pearson (equivalente a φ):",
    "opciones": ["0,253", "0,500", "0,110"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un grupo de 10 estudiantes (4 mujeres codificadas como 1 y 6 hombres codificados como 0), las mujeres estudian una media de 13,75 horas semanales y los hombres una media de 7,833 horas. Si la desviación típica total de las horas de estudio es Sx = 4,238, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,512", "0,684", "0,792"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 estudiantes de la UNED se mide motivación (X) y rendimiento (Y), obteniéndose una covarianza Sxy = 3,98 y una varianza de la motivación Sx² = 6,24. Calcule la pendiente (b) de la recta de regresión del rendimiento sobre la motivación:",
    "opciones": ["0,638", "1,568", "0,746"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Sabiendo que la media de motivación (X) es 6,6, la media de rendimiento (Y) es 5,2 y la pendiente de la recta de regresión de Y sobre X es b = 0,638, calcule la ordenada en el origen (a):",
    "opciones": ["4,211", "0,989", "1,400"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "La recta de regresión que pronostica el rendimiento académico (Y) a partir de la motivación (X) es Y' = 0,989 + 0,638X. ¿Qué rendimiento se pronostica para un estudiante con una puntuación de 5 en motivación?",
    "opciones": ["4,179", "3,190", "5,583"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Con la recta de regresión Y' = 0,989 + 0,638X, un estudiante obtuvo una puntuación real en motivación de X = 5 y un rendimiento observado de Y = 6. Calcule el residuo o error de pronóstico (Ei) cometido para este estudiante:",
    "opciones": ["-1,821", "1,821", "0,821"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 estudiantes cuyas puntuaciones pronosticadas en rendimiento tienen media 5,2 y suma de cuadrados ∑Y'² = 295,779, calcule la varianza de las puntuaciones pronosticadas (Sy'²):",
    "opciones": ["2,538", "4,560", "2,021"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "La recta de regresión que pronostica el bienestar percibido (Y) a partir de los años transcurridos desde el diagnóstico (X) es Y' = 11,06 - 0,81X. ¿Qué puntuación en bienestar se pronostica a un paciente diagnosticado hace 10 años?",
    "opciones": ["2,96", "19,16", "3,87"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Utilizando la recta de regresión Y' = 11,06 - 0,81X para pronosticar el bienestar (Y) según los años desde el diagnóstico (X), si un paciente con X = 1 año presentó un bienestar observado de Y = 10, ¿cuál es su error de pronóstico (Ei = Y - Y')?",
    "opciones": ["0,25", "-0,25", "1,06"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un estudio de regresión lineal simple se sabe que la pendiente de la recta de Y sobre X es b = 0,20, la desviación típica de X es Sx = 6 y la desviación típica de Y es Sy = 2. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,067", "0,600", "0,400"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "La recta de regresión de Y sobre X tiene ordenada en el origen a = -2 y pendiente b = 0,20. ¿Qué puntuación en Y se pronosticará a una persona que ha obtenido X = 56?",
    "opciones": ["13,2", "9,2", "11,2"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Se utiliza la regresión lineal para pronosticar el rendimiento en matemáticas (Y) en función del razonamiento abstracto (X). Sabiendo que la proporción de varianza explicada es 0,64 y que la pendiente de la recta es mayor que 0, ¿cuál es el valor de rxy?",
    "opciones": ["-0,80", "0,80", "0,41"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un modelo de regresión lineal simple la proporción de varianza explicada del criterio es 0,64 y la pendiente de la recta de regresión es negativa (b < 0). ¿Cuál es el valor del coeficiente de correlación lineal de Pearson?",
    "opciones": ["0,80", "-0,80", "-0,36"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Para dos variables cuantitativas X e Y se conoce que Sx = 10, Sy = 2 y la ecuación de la recta de regresión de Y sobre X es Y' = -8 + 0,16X. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,80", "-0,80", "0,32"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 40 estudiantes, la recta de regresión que pronostica la calificación en la PAU (Y) a partir de las horas semanales de estudio (X) es Y' = 2,82 + 0,292X. ¿Qué calificación se pronostica para un estudiante que dedica 10 horas semanales?",
    "opciones": ["5,74", "3,11", "6,24"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Un profesor relaciona las horas de estudio (X) con la calificación (Y) y obtiene la recta Y' = 2 + 1X con una correlación rxy = 0,70. ¿Qué porcentaje de la variabilidad de las calificaciones queda SIN explicar por las horas de estudio?",
    "opciones": ["49%", "51%", "30%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En el estudio de la relación entre nivel de arousal (X) y rendimiento (Y) se obtiene un coeficiente de correlación de Pearson rxy = -0,079, pese a que en el diagrama de dispersión se observa una clara forma de U invertida. ¿A qué se debe ese valor cercano a cero?",
    "opciones": ["A un error en las unidades de medida", "A que el coeficiente de Pearson solo mide relaciones lineales y no detecta relaciones curvilíneas", "A que la covarianza es necesariamente positiva en curvas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "¿Qué investigador del siglo XIX introdujo el término 'regresión' al observar que los hijos de padres muy altos o muy bajos tendían a regresar hacia la estatura media de la población?",
    "opciones": ["Karl Pearson", "Francis Galton", "Charles Spearman"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "¿Qué minimiza exactamente el criterio de mínimos cuadrados utilizado para estimar los coeficientes a y b de la recta de regresión lineal?",
    "opciones": ["La suma de las diferencias simples entre Y e Y'", "La suma de los errores de pronóstico elevados al cuadrado (SCE)", "La varianza de la variable predictora X"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En la ecuación de la recta de regresión Y' = a + bX, ¿cómo se interpreta estadísticamente el coeficiente 'a' (ordenada en el origen)?",
    "opciones": ["El incremento de Y por cada unidad que aumenta X", "El valor que adopta la variable pronosticada Y' cuando X vale cero", "La proporción de varianza explicada por el modelo"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En la ecuación de la recta de regresión Y' = a + bX, ¿cómo se interpreta el coeficiente 'b' (pendiente)?",
    "opciones": ["El valor de Y cuando X es igual a su media", "El cambio esperado en los valores de Y por cada incremento de una unidad en X", "La correlación entre las puntuaciones observadas y las pronosticadas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b_yx = 0,4 y la pendiente de la recta de regresión de X sobre Y es b_xy = 0,9, ¿cuál es el valor del coeficiente de correlación lineal de Pearson (rxy)?",
    "opciones": ["0,36", "0,60", "0,65"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b_yx = -0,5 y la pendiente de la recta de regresión de X sobre Y es b_xy = -0,5, ¿cuál es el valor de rxy?",
    "opciones": ["0,50", "-0,50", "-0,25"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Conociendo que b_yx = 0,8 y b_xy = 0,2, ¿qué porcentaje de la varianza de Y es explicada por X?",
    "opciones": ["16%", "40%", "50%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si dos variables cuantitativas X e Y tienen una correlación rxy = -1, ¿qué signo tendrá necesariamente su covarianza Sxy?",
    "opciones": ["Positivo", "Negativo", "Puede ser positivo o negativo según las medias"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 sujetos se sabe que la covarianza entre X e Y es Sxy = 12, la media de X es 5 y la media de Y es 8. Calcule el valor del sumatorio ∑XY:",
    "opciones": ["520", "400", "280"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un grupo de 20 personas la covarianza es Sxy = -4, la media de X es 10 y la media de Y es 6. ¿Cuánto vale ∑XY?",
    "opciones": ["1280", "1120", "1200"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Se sabe que la covarianza entre X e Y es Sxy = 15, el coeficiente de correlación es rxy = 0,5 y la desviación típica de Y es Sy = 6. Calcule la desviación típica de X (Sx):",
    "opciones": ["5", "2,5", "10"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Dada una pendiente b = 0,75 de la recta de Y sobre X, una correlación rxy = 0,60 y una desviación típica Sx = 8, calcule la desviación típica de Y (Sy):",
    "opciones": ["10", "6,4", "9"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Sabiendo que la pendiente de la recta de Y sobre X es b = 1,2, la correlación es rxy = 0,8 y la desviación típica de Y es Sy = 6, calcule la desviación típica de X (Sx):",
    "opciones": ["4", "9", "5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la varianza de Y es Sy² = 100 y el coeficiente de determinación es rxy² = 0,84, calcule la desviación típica de los errores de pronóstico o error típico de estimación (Sy·x):",
    "opciones": ["16", "4", "8,4"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un modelo de regresión lineal simple, la desviación típica de Y es Sy = 5 y la correlación de Pearson es rxy = 0,6. Calcule el error típico de estimación (Sy·x):",
    "opciones": ["4", "16", "3"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la desviación típica de Y es Sy = 10 y la correlación entre X e Y es rxy = 0,8, calcule la desviación típica de las puntuaciones pronosticadas (Sy'):",
    "opciones": ["6", "8", "64"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un modelo de regresión lineal con 25 sujetos, la suma de los errores al cuadrado es SCE = 150. Calcule la varianza error (Sy·x²):",
    "opciones": ["6", "2,45", "12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si en una muestra de 50 sujetos la varianza error de un modelo de regresión es Sy·x² = 4,5, ¿cuánto vale la suma de los errores al cuadrado (SCE)?",
    "opciones": ["225", "11,11", "450"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Para dos variables cuantitativas se tiene Sx = 4, Sy = 5 y rxy = 0,6. Calcule la pendiente de la recta de regresión de X sobre Y (para predecir X a partir de Y):",
    "opciones": ["0,75", "0,48", "0,60"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la media de X es 12, la media de Y es 20, Sx = 3, Sy = 6 y rxy = 0,5, obtenga la ecuación de la recta de regresión de X sobre Y (X' = a' + b'Y):",
    "opciones": ["X' = 7 + 0,25Y", "X' = 8 + 1Y", "X' = 2 + 0,5Y"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la recta de regresión de X sobre Y es X' = 7 + 0,25Y, ¿qué valor de X pronosticamos para un sujeto con Y = 28?",
    "opciones": ["14", "12", "15"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "¿Por qué la ecuación de regresión de Y sobre X y la de X sobre Y no suelen ser la misma recta (despejando una de la otra)?",
    "opciones": ["Porque la correlación de Pearson es asimétrica", "Porque en regresión la relación es asimétrica y cada recta minimiza los errores en el eje de su respectiva variable criterio", "Porque la media de X siempre es distinta a la media de Y"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "¿En qué caso concreto coinciden exactamente la recta de regresión de Y sobre X y la de X sobre Y?",
    "opciones": ["Cuando rxy = 0", "Cuando la relación lineal es perfecta (rxy = 1 o rxy = -1)", "Cuando las medias de X e Y son iguales"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 5 sujetos se obtienen los pares (X, Y): (1, 2), (2, 4), (3, 5), (4, 4) y (5, 5), con ∑X = 15, ∑Y = 20, ∑X² = 55 y ∑XY = 66. Calcule la covarianza Sxy:",
    "opciones": ["1,2", "2,4", "0,6"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En 5 sujetos se obtienen ∑X = 15, ∑Y = 20, ∑X² = 55, ∑Y² = 86 y ∑XY = 66. Calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["0,6", "1,2", "0,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En 5 sujetos se tiene ∑X = 15, ∑Y = 20, ∑X² = 55, ∑Y² = 86 y ∑XY = 66. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,775", "0,600", "0,894"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un grupo de 4 sujetos se registran los valores (X, Y): (2, 10), (4, 8), (6, 6) y (8, 4). ¿Cuánto vale el coeficiente de correlación lineal de Pearson?",
    "opciones": ["-1", "1", "-0,8"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En 4 sujetos con los valores (X, Y): (2, 10), (4, 8), (6, 6) y (8, 4), ¿cuál es el valor de la varianza error (Sy·x²) al pronosticar Y a partir de X?",
    "opciones": ["1", "0", "4"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la covarianza entre X e Y es Sxy = 10 y realizamos las transformaciones lineales U = 2X + 5 y W = 3Y - 1, ¿cuál será la nueva covarianza Suw?",
    "opciones": ["10", "60", "50"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la correlación entre X e Y es rxy = -0,55 y definimos las variables transformadas U = -2X + 4 y W = -5Y + 10, ¿cuál será el valor de ruw?",
    "opciones": ["0,55", "-0,55", "-1"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la correlación entre X e Y es rxy = 0,48 y definimos U = 3X - 7 y W = -2Y + 1, ¿cuál será el valor de ruw?",
    "opciones": ["0,48", "-0,48", "-0,96"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Una variable X se transforma en Z = 5 - 3X. ¿Cuál es el coeficiente de correlación lineal de Pearson entre X y Z?",
    "opciones": ["1", "-1", "0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Según la tabla resumen de coeficientes de correlación (Tabla 5.3 del libro), ¿qué coeficiente debe utilizarse para cuantificar la relación entre dos variables cualitativas nominales (con más de dos categorías)?",
    "opciones": ["Coeficiente de contingencia C o V de Cramer", "Coeficiente de Spearman", "Coeficiente biserial-puntual"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si deseamos estudiar la relación entre una variable cuantitativa (puntuación en un test de ansiedad) y una variable dicotómica natural (tener o no hermanos), ¿qué coeficiente es el más apropiado?",
    "opciones": ["Coeficiente de correlación biserial", "Coeficiente de correlación biserial-puntual (rbp)", "Coeficiente de contingencia C"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Se quiere analizar la relación entre la variable 'rendimiento académico' (cuantitativa) y la variable 'nivel de ingresos' dicotomizada en 'bajo' y 'alto' (con un continuo latente). ¿Qué coeficiente corresponde aplicar?",
    "opciones": ["Coeficiente de correlación biserial-puntual", "Coeficiente de correlación biserial", "Coeficiente phi (φ)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un estudio con 80 participantes, 20 pertenecen al grupo codificado como 1 (media en X = 30) y 60 al grupo codificado como 0 (media en X = 22). Si la desviación típica total de X es Sx = 8, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,433", "0,500", "0,325"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 50 personas, 30 están en el grupo 1 (media = 18) y 20 en el grupo 0 (media = 13). Sabiendo que Sx = 5, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,490", "0,600", "0,240"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Para una variable dicotómica (p = 0,5 y q = 0,5) y una cuantitativa (Sx = 6), se sabe que el coeficiente biserial-puntual es rbp = 0,5. ¿Cuál es la diferencia entre las medias de ambos grupos (Xp - Xq)?",
    "opciones": ["3", "6", "12"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 100 sujetos se calcula rbp = -0,40. Si p = 0,64, q = 0,36 y la desviación típica total es Sx = 12, ¿cuál es el valor de la diferencia de medias (Xp - Xq)?",
    "opciones": ["-10", "10", "-4,8"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una prueba con 20 sujetos, los 10 que acertaron el ítem (grupo 1) obtuvieron una media de 9 en el test y los 10 que fallaron (grupo 0) una media de 5. Si Sx = 4, calcule rbp:",
    "opciones": ["0,25", "0,50", "0,75"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un análisis de regresión lineal múltiple con dos predictoras X1 y X2 se conocen las correlaciones r(Y,X1) = 0,6, r(Y,X2) = 0,4 y r(X1,X2) = 0. Calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,52", "1,00", "0,24"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Con los datos r(Y,X1) = 0,6, r(Y,X2) = 0,4 y r(X1,X2) = 0,5, calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,373", "0,520", "0,693"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Calcule el coeficiente de determinación múltiple (R²) sabiendo que r(Y,X1) = 0,6, r(Y,X2) = 0,6 y r(X1,X2) = 0,2:",
    "opciones": ["0,60", "0,72", "0,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Dadas las correlaciones r(Y,X1) = 0,5, r(Y,X2) = -0,5 y r(X1,X2) = -0,2, calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,417", "0,625", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una regresión múltiple se obtiene r(Y,X1) = 0,4, r(Y,X2) = 0,3 y r(X1,X2) = 0. Calcule el coeficiente de correlación múltiple (R):",
    "opciones": ["0,25", "0,50", "0,70"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una matriz de correlaciones entre tres variables X1, X2 e Y, ¿qué valor aparece siempre en la diagonal principal?",
    "opciones": ["0", "1", "La varianza de cada variable"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si en una regresión múltiple el coeficiente de determinación es R² = 0,81, ¿cuál es el porcentaje de varianza de Y que NO queda explicada por las variables predictoras?",
    "opciones": ["81%", "19%", "10%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "¿Qué rango de valores puede tomar el coeficiente de determinación (rxy² o R²)?",
    "opciones": ["Entre -1 y 1", "Entre 0 y 1", "Entre 0 e infinito"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 sujetos se obtienen ∑X = 50, ∑Y = 80, ∑X² = 340, ∑Y² = 800 y ∑XY = 460. Calcule la covarianza Sxy:",
    "opciones": ["6", "46", "12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Con los datos de 10 sujetos: ∑X = 50, ∑Y = 80, ∑X² = 340, ∑Y² = 800 y ∑XY = 460, calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,50", "0,75", "0,60"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Con los datos de 10 sujetos: ∑X = 50, ∑Y = 80, ∑X² = 340 y ∑XY = 460, calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["0,667", "1,500", "0,375"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 10 sujetos se sabe que la media de X es 5, la media de Y es 8 y la pendiente de la recta de regresión de Y sobre X es b = 0,667. Calcule la ordenada en el origen (a):",
    "opciones": ["4,665", "11,335", "3,335"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra de 20 sujetos se obtienen ∑X = 60, ∑Y = 100, ∑X² = 260, ∑Y² = 680 y ∑XY = 240. Calcule la covarianza Sxy:",
    "opciones": ["-3", "3", "-12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Para 20 sujetos se tienen los sumatorios ∑X = 60, ∑Y = 100, ∑X² = 260, ∑Y² = 680 y ∑XY = 240. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["-0,50", "-0,75", "0,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un estudio con 50 sujetos la covarianza es Sxy = 0. ¿Cuál será el valor de la pendiente (b) de la recta de regresión de Y sobre X?",
    "opciones": ["1", "0", "Igual a la media de Y"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si el coeficiente de correlación lineal de Pearson entre X e Y es rxy = 0, ¿qué puntuación pronosticará la recta de regresión de Y sobre X para cualquier valor de X?",
    "opciones": ["Cero (0)", "La media de Y", "La media de X"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la correlación entre X e Y es nula (rxy = 0), ¿a qué es igual la varianza error (Sy·x²)?",
    "opciones": ["A cero (0)", "A la varianza total de Y (Sy²)", "A la varianza de X (Sx²)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un modelo de regresión lineal simple, si la correlación es perfecta (rxy = 1 o rxy = -1), ¿cuál es el valor de la varianza explicada (Sy'²)?",
    "opciones": ["Cero (0)", "Igual a la varianza total de Y (Sy²)", "Igual a 1"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si en una muestra la varianza total de Y es Sy² = 64 y la varianza error es Sy·x² = 28, calcule la varianza explicada (Sy'²):",
    "opciones": ["36", "92", "18"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Sabiendo que la varianza explicada es Sy'² = 36 y la varianza total de Y es Sy² = 64, calcule el coeficiente de determinación (rxy²):",
    "opciones": ["0,5625", "0,7500", "0,4375"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una regresión lineal con relación directa (b > 0), la varianza explicada es Sy'² = 36 y la varianza total es Sy² = 64. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,5625", "0,75", "0,80"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b = -2 y la desviación típica de X es Sx = 3, calcule la varianza de las puntuaciones pronosticadas (Sy'²):",
    "opciones": ["-18", "36", "12"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la desviación típica de las puntuaciones pronosticadas es Sy' = 6 y la desviación típica de los errores es Sy·x = 8, calcule la varianza total de la variable criterio (Sy²):",
    "opciones": ["14", "100", "196"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un modelo de regresión, Sy' = 6 y Sy·x = 8. ¿Cuál es la desviación típica total de la variable Y (Sy)?",
    "opciones": ["10", "14", "7"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un estudio con relación inversa (b < 0) se obtiene Sy' = 6 y Sy·x = 8. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["-0,60", "-0,80", "-0,36"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Dada la recta de regresión Y' = 15 - 0,4X, si la media de X es 10, ¿cuánto vale la media de las puntuaciones observadas en Y?",
    "opciones": ["11", "19", "4"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si la recta de regresión de Y sobre X es Y' = 2 + 1,5X y la media de Y es 14, ¿cuál es el valor de la media de X?",
    "opciones": ["8", "12", "10,67"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una recta de regresión Y' = a + 2,5X, se sabe que la media de X es 4 y la media de Y es 7. Calcule el valor de la ordenada en el origen (a):",
    "opciones": ["-3", "3", "17"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Un sujeto obtuvo X = 12 e Y = 18. Si la recta de regresión es Y' = 4 + 1,25X, ¿cuál es el residuo (Ei = Y - Y') para este sujeto?",
    "opciones": ["-1", "1", "19"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si para un participante el residuo de regresión es Ei = 2,5 y su puntuación pronosticada fue Y' = 14,5, ¿cuál fue su puntuación real observada en Y?",
    "opciones": ["12", "17", "14,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Al aumentar la correlación lineal entre X e Y (en valor absoluto), ¿qué ocurre con la varianza error (Sy·x²) del modelo de regresión?",
    "opciones": ["Aumenta", "Disminuye", "Permanece constante"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Respecto a la simetría del coeficiente de correlación lineal de Pearson, se cumple siempre que:",
    "opciones": ["rxy = ryx", "rxy = 1 / ryx", "rxy = -ryx"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Para poder afirmar que una variable X es la causa de una variable Y, ¿basta con obtener un coeficiente de correlación de Pearson muy próximo a 1?",
    "opciones": ["Sí, si rxy > 0,80 se demuestra causalidad", "No, la correlación no implica causalidad; se requieren requisitos de diseño experimental", "Sí, siempre que la pendiente sea positiva"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En un grupo de 100 sujetos se conocen Sx² = 16, Sy² = 25 y Sxy = 16. Calcule el coeficiente de correlación de Pearson (rxy):",
    "opciones": ["0,80", "0,64", "0,40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si Sx² = 16, Sy² = 25 y Sxy = 16, calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["1", "0,64", "0,80"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Si Sx² = 16, Sy² = 25 y Sxy = 16, calcule la varianza error (Sy·x²) al pronosticar Y a partir de X:",
    "opciones": ["9", "16", "5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una muestra se tiene rxy = -0,5, Sx = 4 y Sy = 12. Calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["-1,5", "-0,167", "1,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Con los datos media de X = 10, media de Y = 30, rxy = -0,5, Sx = 4 y Sy = 12, escriba la ecuación de la recta de regresión de Y sobre X:",
    "opciones": ["Y' = 45 - 1,5X", "Y' = 15 - 1,5X", "Y' = 30 - 0,5X"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "Dada la recta de regresión Y' = 45 - 1,5X, ¿qué puntuación pronosticaremos en Y para un sujeto con X = 14?",
    "opciones": ["24", "66", "21"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5 - Repaso",
    "pregunta": "En una regresión lineal múltiple con dos predictoras se tienen r(Y,X1) = 0,8, r(Y,X2) = 0,2 y r(X1,X2) = 0. ¿Qué porcentaje de la varianza de Y es explicada conjuntamente por X1 y X2?",
    "opciones": ["68%", "100%", "64%"],
    "correcta": 0
  }
  ,{
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 10 pacientes con anorexia nerviosa se mide la ingesta diaria de calorías (X) y la gravedad de la enfermedad (Y), obteniéndose ∑X = 12900, ∑Y = 33 y ∑XY = 33000. Calcule la covarianza (Sxy) entre ambas variables:",
    "opciones": ["-957", "957", "-330"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Qué representación gráfica es la más adecuada para estudiar de manera visual la relación entre dos variables cuantitativas?",
    "opciones": ["Diagrama de barras agrupado", "Diagrama de dispersión", "Histograma de frecuencias acumuladas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 10 estudiantes se registran la edad (X) y el nivel de motivación (Y), obteniéndose ∑X = 370, ∑Y = 50 y ∑XY = 1850. ¿Cuál es el valor de la covarianza?",
    "opciones": ["18,5", "0", "-18,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 10 estudiantes de la UNED se mide su motivación (X) y su rendimiento (Y), obteniéndose ∑X = 66, ∑Y = 52, ∑XY = 383, ∑X² = 498 y ∑Y² = 316. Calcule la covarianza Sxy:",
    "opciones": ["3,98", "6,24", "4,56"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Cuál es la principal limitación de la covarianza a la hora de interpretar la intensidad de la relación lineal entre dos variables?",
    "opciones": ["Solo puede tomar valores positivos", "Depende de las unidades de medida y no tiene valores máximo ni mínimo acotados", "No permite saber si la relación es directa o inversa"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Para dos variables cuantitativas X e Y se conoce que Sxy = 3,98, Sx = 2,498 y Sy = 2,135. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,533", "0,746", "0,812"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se miden las puntuaciones de 5 niños en razonamiento abstracto (X) y razonamiento espacial (Y): (92,5; 100,5), (77,5; 103,5), (100; 105), (107,5; 106,5) y (122,5; 109,5). Calcule la covarianza entre X e Y:",
    "opciones": ["6", "63", "36"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la covarianza entre dos variables X e Y es Sxy = 36, la desviación típica de X es Sx = 15 y la desviación típica de Y es Sy = 3, el coeficiente de correlación lineal de Pearson vale:",
    "opciones": ["0,6", "0,8", "0,4"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la relación entre dos variables cuantitativas X e Y tiene forma de 'V' o de 'U' invertida en el diagrama de dispersión, ¿es adecuado utilizar el coeficiente de correlación lineal de Pearson para cuantificarla?",
    "opciones": ["Sí, porque detecta cualquier tipo de relación funcional", "No, porque el coeficiente de Pearson solo detecta relaciones lineales", "Sí, siempre que la covarianza sea distinta de cero"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 500 niños se mide el razonamiento numérico (X) y la nota en matemáticas (Y), obteniéndose ∑X = 50000, ∑Y = 3500 y ∑XY = 368000. Calcule la covarianza entre X e Y:",
    "opciones": ["25", "36", "40"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 500 niños se tienen los siguientes datos de dos variables cuantitativas X e Y: ∑X = 50000, ∑Y = 3500, ∑X² = 5112500, ∑Y² = 29000 y ∑XY = 368000. Calcule el coeficiente de correlación lineal de Pearson:",
    "opciones": ["0,6", "0,8", "0,9"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si el coeficiente de correlación lineal de Pearson entre dos variables X e Y es rxy = 0,8, ¿cómo se interpreta esta relación?",
    "opciones": ["Las puntuaciones altas en X se corresponden con puntuaciones bajas en Y", "Las puntuaciones bajas en X se corresponden con puntuaciones bajas en Y", "No existe relación lineal entre X e Y"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En 5 pacientes se miden los años desde el diagnóstico de una enfermedad (X) y el deterioro de capacidades motoras (V), obteniendo los pares (1, 1), (3, 2), (6, 5), (8, 5) y (12, 9). Calcule el coeficiente de correlación lineal de Pearson (rxv):",
    "opciones": ["-0,96", "0,735", "0,984"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la covarianza entre dos variables cuantitativas es negativa (Sxy < 0), entonces podemos afirmar con seguridad que:",
    "opciones": ["La relación lineal es inversa y tanto rxy como la pendiente b son negativas", "La relación lineal es directa pero la ordenada en el origen es negativa", "Las variables son independientes entre sí"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Para dos variables cuantitativas X e Y disponemos de los siguientes datos: media de X = 8, Sx = 2, media de Y = 100, Sy = 10 y Sxy = 18. Calcule el coeficiente de correlación de Pearson:",
    "opciones": ["0,85", "0,90", "0,72"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 10 pacientes con anorexia se mide la ingesta calórica (X) y el grado de anorexia (Y), obteniéndose ∑X = 12900, ∑Y = 33, ∑XY = 33000, ∑X² = 23910000 y ∑Y² = 125. Calcule rxy:",
    "opciones": ["-0,885", "0,885", "-0,746"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si en una muestra de niños de Primaria encontramos una correlación de Pearson muy alta entre estatura y razonamiento abstracto, podemos concluir que:",
    "opciones": ["Tener mayor estatura causa un mejor razonamiento abstracto", "La correlación puede deberse al efecto de una tercera variable, como la edad", "El coeficiente de Pearson se ha calculado mal porque no son variables cuantitativas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Una variable Y se somete a la transformación lineal Y2 = 2Y + 3. ¿Cuál será el valor del coeficiente de correlación lineal de Pearson entre Y e Y2?",
    "opciones": ["0,5", "1", "2"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la correlación lineal de Pearson entre X e Y es rxy = 0,65, y creamos una nueva variable W = 4X + 12, ¿cuál será el valor de la correlación rwy?",
    "opciones": ["0,65", "2,60", "0,1625"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la correlación lineal de Pearson entre X e Y es rxy = 0,72, y definimos una nueva variable Z = -3X + 10, ¿cuál será el valor de rzy?",
    "opciones": ["0,72", "-0,72", "-0,24"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 10 estudiantes se mide el acierto en una pregunta (1 = acierto, 0 = fallo) y la nota total en el examen: los 4 que acertaron sacaron 10, 9, 5 y 8; los 6 que fallaron sacaron 3, 6, 2, 5, 7 y 1. Sabiendo que la desviación típica total de las notas del examen es Sx = 2,835, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,691", "0,715", "0,565"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Qué coeficiente de correlación es el más apropiado para estudiar la relación entre una variable dicotómica (sin continuo latente, como el sexo) y una variable cuantitativa?",
    "opciones": ["Coeficiente phi (φ)", "Coeficiente de correlación biserial-puntual (rbp)", "Coeficiente de correlación biserial"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si queremos estudiar la relación entre una variable cuantitativa y una variable dicotomizada (con un continuo latente, como clasificar el peso en 'alto' y 'bajo'), el coeficiente apropiado es:",
    "opciones": ["El coeficiente de correlación biserial", "El coeficiente de correlación biserial-puntual", "El coeficiente de Spearman"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un estudio con 100 participantes, el grupo codificado con 1 (n = 50) obtiene una media de 15 puntos en una escala cuantitativa X, y el grupo codificado con 0 (n = 50) obtiene una media de 10 puntos. Si la desviación típica total es Sx = 5, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,25", "0,50", "0,75"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Para calcular el coeficiente de correlación biserial-puntual se dispone de los siguientes datos: media del grupo 1 = 20, media del grupo 0 = 14, Sx = 4, proporción del grupo 1 (p) = 0,36 y proporción del grupo 0 (q) = 0,64. ¿Cuál es el valor de rbp?",
    "opciones": ["0,72", "0,48", "0,36"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 100 sujetos, 20 pertenecen al grupo codificado como 1 (media en X = 8) y 80 al grupo codificado como 0 (media en X = 12). Si la desviación típica total de X es Sx = 5, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,32", "-0,32", "-0,64"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Cuando se calcula el coeficiente de correlación lineal de Pearson entre dos variables dicotómicas codificadas como 0 y 1, el resultado coincide exactamente con:",
    "opciones": ["El coeficiente V de Cramer", "El coeficiente phi (φ)", "El coeficiente de contingencia C"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 10 estudiantes se analiza la relación entre sexo (codificado 0 = hombre, 1 = mujer) y horas de estudio semanales (X), obteniéndose ∑X = 102, ∑Y = 4, ∑XY = 55, ∑X² = 1220 y ∑Y² = 4. Calcule la correlación biserial-puntual (equivalente a Pearson):",
    "opciones": ["0,684", "0,542", "0,791"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si aplicamos el coeficiente de correlación lineal de Pearson a los rangos de dos variables ordinales (sin empates), el valor obtenido coincide con:",
    "opciones": ["El coeficiente phi (φ)", "El coeficiente de correlación de Spearman (rs)", "El coeficiente biserial-puntual"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Con los datos de una muestra de 50 sujetos, se sabe que ∑X = 500, ∑Y = 200 y ∑XY = 2400. ¿Cuál es la covarianza entre X e Y?",
    "opciones": ["8", "48", "40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si en una muestra de 25 personas se obtiene ∑XY = 450, una media en X de 4 y una media en Y de 6, calcule la covarianza Sxy:",
    "opciones": ["6", "-6", "-18"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Sabiendo que el coeficiente de correlación lineal de Pearson entre dos variables es rxy = -0,6, la desviación típica de X es Sx = 5 y la desviación típica de Y es Sy = 8, calcule la covarianza Sxy:",
    "opciones": ["-24", "24", "-15"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Cuál es la diferencia fundamental entre el objetivo de la correlación y el objetivo de la regresión lineal?",
    "opciones": ["La correlación es asimétrica y la regresión es simétrica", "La correlación cuantifica la variación conjunta (simétrica) y la regresión busca predecir una variable a partir de otra (asimétrica)", "La correlación requiere variables cualitativas y la regresión variables cuantitativas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b = 1,5 y la varianza de X es Sx² = 16, ¿cuánto vale la covarianza Sxy?",
    "opciones": ["6", "24", "10,67"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se sabe que la pendiente de la recta de regresión de Y sobre X es b = -0,4 y la desviación típica de X es Sx = 5. Calcule la covarianza Sxy:",
    "opciones": ["-2", "-10", "-12,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra se obtiene que rxy = 0,8, Sx = 15 y Sy = 3. Calcule la pendiente (b) de la recta de regresión que pronostica Y a partir de X:",
    "opciones": ["2", "0,50", "0,16"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la media de X es 100, la media de Y es 105 y la pendiente de la recta de regresión de Y sobre X es b = 0,16, calcule la ordenada en el origen (a):",
    "opciones": ["20", "60", "89"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Cuáles son las tres fases ordenadas al aplicar un modelo de regresión lineal?",
    "opciones": ["Aplicación, valoración e identificación del modelo", "Identificación del modelo, valoración del modelo y aplicación para predecir", "Valoración, cálculo de la covarianza y diagrama de barras"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 500 niños se tiene media de X = 100, media de Y = 7, Sx = 15, Sy = 3 y rxy = 0,8. Determine la ecuación de la recta de regresión de Y sobre X:",
    "opciones": ["Y' = 10 - 0,2X", "Y' = 0,16X - 9", "Y' = 20 - 0,16X"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la recta de regresión que pronostica la nota de matemáticas (Y) a partir de un test de razonamiento numérico (X) es Y' = 0,16X - 9, ¿qué puntuación pronosticaremos a un niño que obtuvo 90 en el test?",
    "opciones": ["9", "5,4", "5,6"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dada la ecuación de la recta de regresión Y' = 0,2X + 3, ¿cuál es el valor de la pendiente?",
    "opciones": ["0,2", "3", "3,2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Con la recta de regresión Y' = 0,2X + 3, ¿qué puntuación pronosticamos en Y a un sujeto que ha obtenido X = 20?",
    "opciones": ["4", "7", "10"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 5 niños cuyas puntuaciones en X son 8, 16, 20, 24 y 32, se aplica la recta de regresión Y' = 0,2X + 3. ¿Cuál es la varianza de las puntuaciones pronosticadas (Sy'²)?",
    "opciones": ["2,56", "4,25", "5,36"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se sabe que la pendiente de la recta de regresión de Y sobre X es b = 0,2, la desviación típica de X es Sx = 8 y la desviación típica de Y es Sy = 2. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,6", "0,7", "0,8"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si el coeficiente de correlación lineal de Pearson entre X e Y es rxy = 0,8, ¿qué porcentaje de la varianza del criterio Y es explicada por la variable predictora X?",
    "opciones": ["36%", "49%", "64%"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En el modelo de regresión lineal simple, ¿a qué equivale siempre la media de los errores o residuos de pronóstico?",
    "opciones": ["A la media de Y", "A cero (0)", "Al coeficiente de determinación"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un estudio con 5 pacientes sobre años desde el diagnóstico (X) y bienestar percibido (Y) se obtienen los pares (1, 10), (3, 10), (6, 5), (8, 4) y (12, 2), siendo ∑X = 30, ∑Y = 31, ∑XY = 126 y ∑X² = 254. Calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["-0,811", "0,811", "-1,233"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la recta de regresión del bienestar percibido (Y) sobre los años desde el diagnóstico (X) es Y' = 11,06 - 0,811X, ¿qué puntuación en bienestar se pronostica para un paciente diagnosticado hace 5 años?",
    "opciones": ["7,01", "15,12", "6,20"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se analizan la fluidez verbal (X) y las ventas diarias (Y) de 5 comerciales: (10, 2), (50, 4), (50, 5), (60, 3) y (20, 1), siendo ∑X = 190, ∑Y = 15, ∑XY = 670 y ∑X² = 9100. Calcule la pendiente (b) para pronosticar ventas a partir de la fluidez verbal:",
    "opciones": ["0,053", "0,530", "0,125"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 5 comerciales se mide la fluidez verbal (X) y las ventas diarias (Y), obteniéndose ∑X = 190, ∑Y = 15, ∑XY = 670, ∑X² = 9100 y ∑Y² = 55. Calcule el coeficiente de correlación lineal de Pearson:",
    "opciones": ["0,73", "-0,73", "0,53"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 10 estudiantes se obtiene ∑X = 20, ∑Y = 30, ∑X² = 50, ∑Y² = 100 y ∑XY = 68. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,60", "0,80", "0,90"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Con los datos de 10 sujetos: ∑X = 40, ∑Y = 50, ∑X² = 200, ∑Y² = 290 y ∑XY = 172, calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["-0,70", "0,70", "-0,56"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Cuál de las siguientes igualdades refleja correctamente la descomposición de la varianza total de la variable criterio (Y) en regresión lineal?",
    "opciones": ["Sy² = Sy'² + Sy·x²", "Sy² = Sy'² - Sy·x²", "Sy² = Sy'² × Sy·x²"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 10 estudiantes se aplicó una recta de regresión y la suma de los errores al cuadrado fue ∑Ei² = 20,213. Calcule la varianza error (Sy·x²):",
    "opciones": ["20,213", "2,021", "4,496"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la varianza de la variable criterio es Sy² = 25 y el coeficiente de correlación lineal de Pearson es rxy = 0,6, calcule la varianza error (Sy·x²):",
    "opciones": ["9", "16", "15"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la desviación típica de Y es Sy = 10 y la correlación entre X e Y es rxy = -0,8, ¿cuál es el valor de la varianza error (Sy·x²)?",
    "opciones": ["64", "36", "20"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Sabiendo que la varianza total de Y es Sy² = 50 y el coeficiente de correlación de Pearson es rxy = 0,8, calcule la varianza explicada (Sy'²):",
    "opciones": ["32", "18", "40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un modelo de regresión lineal simple, si la pendiente es b = 0,5 y la varianza de la variable predictora es Sx² = 40, ¿cuánto vale la varianza de las puntuaciones pronosticadas (Sy'²)?",
    "opciones": ["20", "10", "80"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si en un modelo de regresión lineal la varianza total de Y es Sy² = 40 y la varianza de las puntuaciones pronosticadas es Sy'² = 15, ¿cuánto vale la varianza error (Sy·x²)?",
    "opciones": ["25", "55", "15"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una regresión lineal, la varianza explicada es Sy'² = 18 y la varianza error es Sy·x² = 12. ¿Cuál es la varianza total de la variable criterio (Sy²)?",
    "opciones": ["6", "30", "15"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la varianza de las puntuaciones pronosticadas es Sy'² = 9 y la varianza total de la variable criterio es Sy² = 25, ¿qué proporción de la varianza de Y es explicada por X (rxy²)?",
    "opciones": ["0,36", "0,64", "0,60"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un estudio de regresión lineal, la varianza total de Y es Sy² = 40 y la varianza error es Sy·x² = 10. Calcule el coeficiente de determinación (rxy²):",
    "opciones": ["0,25", "0,75", "0,50"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Qué propiedad se cumple siempre respecto a la media de las puntuaciones pronosticadas (Y') en regresión lineal simple?",
    "opciones": ["Es siempre igual a 0", "Es siempre igual a la media de las puntuaciones observadas en Y", "Es siempre mayor que la media de Y"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la correlación entre dos variables es rxy = -0,7, ¿qué porcentaje de la varianza de Y NO es explicada por el modelo de regresión?",
    "opciones": ["49%", "51%", "30%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si el coeficiente de correlación lineal de Pearson entre X e Y es rxy = -0,9, ¿qué porcentaje de la varianza de Y queda explicada por X?",
    "opciones": ["90%", "81%", "19%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un modelo de regresión con relación inversa (b < 0), la varianza explicada es Sy'² = 16 y la varianza total de Y es Sy² = 25. ¿Cuál es el valor del coeficiente de correlación lineal de Pearson (rxy)?",
    "opciones": ["0,80", "-0,80", "-0,64"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Sabiendo que en una regresión con relación directa la varianza explicada es Sy'² = 9 y la varianza error es Sy·x² = 16, calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,60", "0,36", "0,75"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la recta de regresión de Y sobre X es Y' = 3 + 0,5X y un sujeto obtiene X = 10 e Y = 9,5, calcule el error o residuo (Ei) cometido en su pronóstico:",
    "opciones": ["1,5", "-1,5", "8"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dada la recta de regresión Y' = 10 + 2X, si un participante tiene una puntuación X = 4 y una puntuación observada Y = 16, ¿cuál es su residuo (Ei)?",
    "opciones": ["2", "-2", "18"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la recta de regresión de Y sobre X es Y' = 5 + 0,6X y la media de X es 15, ¿cuánto vale la media de Y?",
    "opciones": ["9", "14", "15"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Por qué punto concreto del plano cartesiano pasa siempre la recta de regresión lineal simple de Y sobre X?",
    "opciones": ["Por el origen de coordenadas (0, 0)", "Por el punto formado por las medias de ambas variables (media de X, media de Y)", "Por el punto (1, 1)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un estudio sobre la calificación en la PAU (Y) a partir de horas de estudio (X1) y ansiedad ante los exámenes (X2), se obtienen las correlaciones r(Y,X1) = 0,584, r(Y,X2) = -0,793 y r(X1,X2) = -0,185. Calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,827", "0,970", "0,629"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se utilizan los ingresos anuales (X1) y la regulación afectiva (X2) para predecir la calidad de vida percibida (Y), con las correlaciones r(Y,X1) = 0,3, r(Y,X2) = 0,8 y r(X1,X2) = -0,1. ¿Qué porcentaje de la variabilidad de la calidad de vida explican ambas predictoras conjuntamente?",
    "opciones": ["73%", "68%", "79%"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un modelo de regresión lineal múltiple con dos variables predictoras X1 y X2 incorrelacionadas entre sí (r(X1,X2) = 0), si r(Y,X1) = 0,5 y r(Y,X2) = 0,6, calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,61", "0,55", "0,30"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Calcule el coeficiente de determinación múltiple (R²) para predecir Y a partir de X1 y X2 sabiendo que r(Y,X1) = 0,5, r(Y,X2) = 0,5 y r(X1,X2) = 0,5:",
    "opciones": ["0,500", "0,333", "0,667"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dadas las correlaciones r(Y,X1) = 0,7, r(Y,X2) = 0,5 y r(X1,X2) = 0,2, calcule el coeficiente de determinación múltiple (R²):",
    "opciones": ["0,625", "0,740", "0,510"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si en una regresión múltiple se obtienen r(Y,X1) = 0,4, r(Y,X2) = 0,7 y r(X1,X2) = 0,1, ¿cuál es el porcentaje de varianza de Y explicado conjuntamente por X1 y X2?",
    "opciones": ["60%", "65%", "54%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si el coeficiente de determinación múltiple en un modelo con dos predictoras es R² = 0,64, ¿cuál es el valor del coeficiente de correlación múltiple (R)?",
    "opciones": ["0,41", "0,80", "0,32"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un modelo de regresión múltiple, si las dos variables predictoras X1 y X2 son completamente independientes entre sí (r(X1,X2) = 0), el coeficiente de determinación múltiple R² es igual a:",
    "opciones": ["La suma de los cuadrados de las correlaciones de cada predictora con Y", "El producto de las correlaciones de cada predictora con Y", "Cero"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Para dos variables cuantitativas X e Y se conoce que Sxy = -21, Sx² = 36 y Sy² = 49. Calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["-0,50", "-0,35", "0,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Sabiendo que la pendiente de la recta de regresión de Y sobre X es b = 0,5, Sx = 6 y Sy = 4, calcule el coeficiente de correlación lineal de Pearson (rxy):",
    "opciones": ["0,33", "0,75", "0,50"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b = -1,2, Sx = 3 y Sy = 6, ¿cuál es el valor del coeficiente de correlación de Pearson?",
    "opciones": ["-0,60", "-0,40", "0,60"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Se conoce que rxy = 0,6, Sxy = 18 y Sx = 5. Calcule la desviación típica de la variable Y (Sy):",
    "opciones": ["6", "3", "9"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la covarianza entre X e Y es Sxy = 20, la varianza de X es Sx² = 10 y la varianza de Y es Sy² = 25, ¿cuál es la pendiente de la recta de regresión de X sobre Y (para predecir X a partir de Y)?",
    "opciones": ["2", "0,8", "0,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la pendiente de la recta de regresión de Y sobre X es b = 1,8, la media de X es 10 y la media de Y es 25, calcule la ordenada en el origen (a):",
    "opciones": ["7", "43", "18"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dada una pendiente b = -0,5, una media de X igual a 20 y una media de Y igual a 15, calcule la ordenada en el origen (a) de la recta de regresión de Y sobre X:",
    "opciones": ["5", "25", "-5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Con los datos media de X = 5, media de Y = 12, rxy = 0,6, Sx = 2 y Sy = 4, obtenga la ecuación de la recta de regresión de Y sobre X:",
    "opciones": ["Y' = 6 + 1,2X", "Y' = 12 + 0,3X", "Y' = 10,5 + 0,3X"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Sabiendo que media de X = 8, media de Y = 20, Sxy = -16 y Sx² = 8, ¿cuál es la ecuación de la recta de regresión de Y sobre X?",
    "opciones": ["Y' = 4 - 2X", "Y' = 36 - 2X", "Y' = 20 - 0,5X"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la recta de regresión de Y sobre X es Y' = 4,5 + 0,8X, ¿qué valor se pronostica en Y para un sujeto con X = 15?",
    "opciones": ["16,5", "12,0", "19,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dada la recta de regresión Y' = 22 - 1,5X, calcule la puntuación pronosticada en Y para un sujeto cuya puntuación en X es 6:",
    "opciones": ["31", "13", "9"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra se sabe que la media de X es 50, la media de Y es 80 y la pendiente de la recta de regresión de Y sobre X es b = 0,4. ¿Qué puntuación en Y se pronostica para X = 60?",
    "opciones": ["84", "76", "104"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si dos variables cuantitativas son estadísticamente independientes, ¿qué valor adopta su coeficiente de correlación lineal de Pearson?",
    "opciones": ["1", "-1", "0"],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si el coeficiente de correlación lineal de Pearson entre dos variables es rxy = 0, ¿podemos asegurar que no existe ningún tipo de relación entre ellas?",
    "opciones": ["Sí, siempre implica ausencia total de relación", "No, porque puede existir una relación curvilínea intensa entre ambas", "Sí, salvo que las variables sean dicotómicas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 100 sujetos, 36 pertenecen al grupo codificado como 1 (media en X = 50) y 64 al grupo codificado como 0 (media en X = 40). Si la desviación típica total de X es Sx = 10, calcule el coeficiente biserial-puntual (rbp):",
    "opciones": ["0,48", "0,64", "0,36"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En una muestra de 20 sujetos se obtiene ∑XY = 1200, una media en X de 10 y una media en Y de 5. Calcule la covarianza Sxy:",
    "opciones": ["10", "60", "50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Dada la covarianza Sxy = 27 y la varianza Sx² = 9, ¿cuál es el valor de la pendiente (b) de la recta de regresión de Y sobre X?",
    "opciones": ["0,33", "3", "9"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "Si la covarianza entre X e Y es Sxy = -18 y la desviación típica de X es Sx = 3, calcule la pendiente (b) de la recta de regresión de Y sobre X:",
    "opciones": ["-6", "-2", "-0,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un grupo de 4 sujetos se obtienen los pares (X, Y): (2, 4), (4, 6), (6, 8) y (8, 10). Calcule la covarianza Sxy:",
    "opciones": ["5", "10", "35"],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "¿Qué indica la expresión 'error cuadrático medio' en el contexto de la valoración del modelo de regresión lineal?",
    "opciones": ["El coeficiente de determinación", "La varianza error (Sy·x²)", "La pendiente de la recta de regresión"],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "En un estudio con dos variables predictoras X1 y X2 incorrelacionadas entre sí (r(X1,X2) = 0), si r(Y,X1) = 0,4 y r(Y,X2) = -0,6, ¿cuál es el coeficiente de determinación múltiple (R²)?",
    "opciones": ["0,52", "0,20", "0,24"],
    "correcta": 0
  }
  ,{
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2×2 se cruza Sexo (Hombre/Mujer) con Bachillerato (Ciencias/Humanidades) en 34 estudiantes: Hombre (10 Ciencias, 10 Humanidades) y Mujer (3 Ciencias, 11 Humanidades). Calcule la frecuencia teórica correspondiente a Hombre-Ciencias:",
    "opciones": ["7,647", "12,353", "5,353"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos de 34 estudiantes: Hombre (10 Ciencias, 10 Humanidades) y Mujer (3 Ciencias, 11 Humanidades), calcule el valor del estadístico χ²:",
    "opciones": ["2,846", "5,537", "1,423"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de 34 estudiantes clasificados en una tabla 2×2 sobre Sexo y Bachillerato se obtiene χ² = 2,846. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,277", "0,077", "0,534"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 de 34 estudiantes se obtiene un coeficiente de contingencia C = 0,277, siendo el valor máximo posible para esa tabla Cmáx = 0,707. ¿Cómo se interpreta la intensidad de la relación entre las variables?",
    "opciones": ["Relación entre baja y moderada", "Relación casi nula", "Relación perfecta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia con 400 participantes se obtienen las siguientes frecuencias observadas: X0-Y0 = 160, X0-Y1 = 70, X1-Y0 = 60, X1-Y1 = 110. Calcule el valor de χ²:",
    "opciones": ["46,38", "23,19", "126,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una investigación con 400 sujetos en una tabla 2×2 se obtiene un estadístico χ² = 46,38. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,32", "0,10", "0,46"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos de 400 participantes: n11 = 160, n12 = 70, n21 = 60, n22 = 110, calcule el coeficiente V de Cramer:",
    "opciones": ["0,34", "0,12", "0,68"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 400 se tienen las frecuencias conjuntas: n11 = 160, n12 = 70, n21 = 60, n22 = 110. Calcule el coeficiente φ (phi):",
    "opciones": ["0,34", "-0,34", "0,17"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un ensayo clínico con 150 pacientes se evalúa la mejoría según el fármaco administrado (A, B o C). Los marginales de fila son 50 para cada fármaco, y en total mejoran 100 pacientes y no mejoran 50. Calcule la frecuencia teórica de mejorar tras recibir el fármaco B:",
    "opciones": ["33,3", "16,7", "50,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de 150 pacientes evaluados en una tabla 3×2 se obtiene un valor de χ² = 10,5. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,256", "0,065", "0,512"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 3 filas y 2 columnas con n = 150 sujetos se obtiene χ² = 10,5. ¿Se puede calcular el valor máximo del coeficiente de contingencia (Cmáx) para esta tabla?",
    "opciones": ["No, porque el número de filas es distinto al de columnas", "Sí, y su valor es 0,707", "Sí, y su valor es 0,816"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un estudio con 800 escolares sobre dificultades de aprendizaje (Disortografía/Disgrafía) y Sexo (Niño/Niña) se obtiene χ² = 17,83. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,15", "0,02", "0,30"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 3 columnas (Sexo × Modalidad de Bachillerato) con n = 40 estudiantes: Hombre (10 Ciencias, 10 Humanidades, 3 Artes) y Mujer (3 Ciencias, 11 Humanidades, 3 Artes). Calcule el valor de χ²:",
    "opciones": ["2,985", "1,492", "5,970"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de 40 estudiantes clasificados en una tabla de 2×3 se obtiene χ² = 2,985. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,263", "0,069", "0,526"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si en una tabla de contingencia 2×2 se codifican las variables en 0 (ausencia) y 1 (presencia) y se obtiene un coeficiente φ = -0,42, ¿cómo debe interpretarse este signo?",
    "opciones": ["Los sujetos tienden a estar clasificados en 1 en una variable y en 0 en la otra", "Los sujetos tienden a presentar ausencia (0) en ambas variables", "No existe relación porque el índice es negativo"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un estudio con 5 estudiantes evaluados en Matemáticas se obtienen las siguientes notas: Estudiante 1 = 5; Estudiante 2 = 5; Estudiante 3 = 7; Estudiante 4 = 8; Estudiante 5 = 8. ¿Qué rangos corresponden a los estudiantes 1, 3 y 4 respectivamente para calcular Spearman?",
    "opciones": ["1,5; 3; 4,5", "1; 3; 4", "1,5; 2; 3,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Cuando al calcular el coeficiente de correlación por rangos de Spearman existen empates en las puntuaciones, ¿qué procedimiento recomienda el manual para obtener el valor exacto?",
    "opciones": ["Aplicar el coeficiente de correlación de Pearson sobre los rangos ya asignados", "Eliminar los sujetos empatados de la muestra", "Sumar 0,5 a la constante 6 del numerador"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En términos empíricos, ¿qué valor del coeficiente V de Cramer suele considerarse prácticamente como un máximo habitual en la investigación psicológica?",
    "opciones": ["0,60", "0,95", "0,25"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si al analizar la relación entre dos variables obtenemos un coeficiente V de Cramer igual a 0,30, ¿cómo conviene interpretarlo según el manual?",
    "opciones": ["Como un valor intermedio, dado que rara vez se superan valores de 0,60", "Como una relación nula por estar más cerca de 0 que de 1", "Como una asociación perfecta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 200 sujetos: n11 = 80, n12 = 20, n21 = 30, n22 = 70. Calcule el valor de χ²:",
    "opciones": ["50,51", "25,25", "101,01"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos de 200 sujetos: n11 = 80, n12 = 20, n21 = 30, n22 = 70, calcule el coeficiente φ (phi):",
    "opciones": ["0,503", "-0,503", "0,253"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 de 200 sujetos se obtiene χ² = 50,51. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,449", "0,202", "0,503"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 120 sujetos clasificados en una tabla de 3 filas y 4 columnas, se obtiene χ² = 48. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,447", "0,365", "0,200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 4 filas y 5 columnas con n = 250 sujetos, ¿cuál es el valor de 'm' que debe sustituirse en la fórmula del coeficiente V de Cramer?",
    "opciones": ["4", "5", "20"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 6 filas y 6 columnas, ¿cuál es el valor máximo que puede alcanzar el coeficiente de contingencia C?",
    "opciones": ["0,913", "0,833", "0,950"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si en una tabla de contingencia 2×2 se cumple que el producto n11 × n22 es igual al producto n12 × n21, ¿qué valores tomarán los coeficientes φ, χ², C y V?",
    "opciones": ["Todos serán exactamente iguales a 0", "φ valdrá 0, pero χ² será mayor que 0", "Todos valdrán 1"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 100 sujetos: n11 = 15, n12 = 35, n21 = 35, n22 = 15. Calcule el coeficiente φ (phi):",
    "opciones": ["-0,400", "0,400", "-0,160"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos de 100 sujetos: n11 = 15, n12 = 35, n21 = 35, n22 = 15, calcule el valor del estadístico χ²:",
    "opciones": ["16,00", "8,00", "32,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 100 se obtiene χ² = 16,00. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,371", "0,400", "0,138"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Para estudiar la relación entre 'Nivel de estudios' (Primarios, Secundarios, Universitarios) y 'Grado de satisfacción laboral' (Bajo, Medio, Alto), si las categorías son pocas y se dispone de una tabla 3×3, ¿qué estrategia se utiliza habitualmente?",
    "opciones": ["Tablas de contingencia e índices como χ², C o V de Cramer", "Únicamente el coeficiente φ (phi)", "Únicamente el diagrama de dispersión"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "¿En qué situación de variables cuantitativas resulta apropiado utilizar el coeficiente de correlación por rangos de Spearman en lugar de Pearson?",
    "opciones": ["Cuando las variables cuantitativas no siguen una distribución normal", "Cuando ambas variables son dicotómicas", "Cuando las variables tienen distribución normal y relación lineal"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 6 sujetos, la suma de los cuadrados de las diferencias entre los rangos de dos variables ordinales es Σd² = 21. Calcule el coeficiente de Spearman:",
    "opciones": ["0,400", "0,600", "0,300"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Para una muestra de n = 6 sujetos se obtiene Σd² = 35. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,000", "0,500", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un grupo de n = 6 sujetos, la suma de las diferencias de rangos al cuadrado es Σd² = 56. Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["-0,600", "0,600", "-0,400"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 6 sujetos, las diferencias de rangos entre X e Y son: 0, 0, 0, 0, 0, 0. ¿Cuánto vale el coeficiente de Spearman?",
    "opciones": ["1,000", "0,000", "-1,000"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 8 sujetos, la suma de las diferencias al cuadrado entre los rangos de X e Y es Σd² = 42. Calcule el coeficiente de Spearman:",
    "opciones": ["0,500", "0,250", "0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Para n = 8 sujetos se obtiene Σd² = 126. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["-0,500", "0,500", "0,000"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 8 sujetos, la suma de las diferencias al cuadrado entre rangos es Σd² = 168. Calcule el coeficiente de Spearman:",
    "opciones": ["-1,000", "1,000", "0,000"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un estudio con n = 5 sujetos, las puntuaciones en X son (10, 15, 20, 25, 30) y en Y son (2, 4, 6, 8, 10). Sin hacer cálculos complejos, ¿cuál es el valor de rs?",
    "opciones": ["1", "-1", "0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un grupo de n = 5 sujetos, las puntuaciones en X son (10, 20, 30, 40, 50) y en Y son (100, 80, 60, 40, 20). ¿Cuál es el valor del coeficiente de Spearman?",
    "opciones": ["-1", "1", "0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 5 sujetos, las puntuaciones en X son (4, 8, 12, 16, 20) y en Y son (15, 5, 25, 10, 20). Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["0,500", "0,300", "0,700"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un estudio con n = 5 sujetos, las puntuaciones en X son (3, 7, 11, 15, 19) y en Y son (20, 30, 10, 25, 5). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["-0,500", "-0,300", "-0,700"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 3 filas y 3 columnas con n = 90 sujetos, los marginales de fila son 30, 30 y 30, y los marginales de columna son 45, 30 y 15. ¿Cuál es la frecuencia teórica de la casilla (Fila 2, Columna 3)?",
    "opciones": ["5", "10", "15"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia con n = 90 sujetos, una celdilla presenta una frecuencia empírica ne = 12 y una frecuencia teórica nt = 5. ¿Cuánto aporta esa celdilla al cálculo de χ²?",
    "opciones": ["9,80", "1,40", "4,08"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 3 columnas con n = 100 sujetos: Fila 1 (20, 30, 10) y Fila 2 (20, 10, 10). Calcule el valor de χ²:",
    "opciones": ["4,17", "2,08", "8,33"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 3 columnas con n = 100 se obtiene χ² = 4,167. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,204", "0,144", "0,042"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia 2×3 con n = 100 se obtiene χ² = 4,167. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,200", "0,040", "0,400"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "¿Por qué el estadístico χ² nunca puede adoptar valores negativos?",
    "opciones": ["Porque en su fórmula las diferencias entre frecuencias empíricas y teóricas se elevan al cuadrado y las teóricas son positivas", "Porque se calcula aplicando siempre una raíz cuadrada", "Porque es un porcentaje condicionado"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si en una tabla de contingencia multiplicamos por 3 las frecuencias de todas las casillas, ¿qué sucede con el coeficiente V de Cramer?",
    "opciones": ["Permanece exactamente igual", "Se multiplica por 3", "Se multiplica por √3"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si multiplicamos por 4 todas las frecuencias de una tabla de contingencia, ¿qué ocurre con el coeficiente de contingencia C?",
    "opciones": ["No varía, ya que tanto χ² como n se multiplican por 4 y se cancelan", "Se multiplica por 4", "Se multiplica por 2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 50 sujetos, las frecuencias observadas son: n11 = 20, n12 = 5, n21 = 10, n22 = 15. Calcule el coeficiente φ (phi):",
    "opciones": ["0,408", "0,204", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos n11 = 20, n12 = 5, n21 = 10, n22 = 15 (n = 50), calcule el valor del estadístico χ²:",
    "opciones": ["8,33", "4,17", "16,67"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 de 50 sujetos se obtiene χ² = 8,333. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,378", "0,143", "0,408"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia, la notación 'n2+' representa:",
    "opciones": ["La frecuencia marginal de la segunda fila", "La frecuencia marginal de la segunda columna", "La frecuencia conjunta de la fila 2 y columna 2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia con n = 250 sujetos, la frecuencia conjunta de la casilla (1,2) es n12 = 35. ¿Cuál es el porcentaje del total correspondiente a esa casilla?",
    "opciones": ["14%", "35%", "7%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia, la columna Y1 tiene un total marginal de 80 sujetos, de los cuales 24 pertenecen a la fila X1 y 56 a la fila X2. ¿Cuál es el porcentaje condicionado a Y1 de la casilla (X2, Y1)?",
    "opciones": ["70%", "56%", "30%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Cuando queremos representar gráficamente una tabla de contingencia mediante un diagrama de barras adosadas, ¿qué representan las barras que aparecen juntas en cada categoría del eje horizontal?",
    "opciones": ["Las distintas modalidades de la segunda variable", "Los totales marginales de ambas variables", "Las frecuencias teóricas frente a las empíricas"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 9 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 60. Calcule el coeficiente de Spearman:",
    "opciones": ["0,500", "0,250", "0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un grupo de n = 9 sujetos se obtiene Σd² = 120. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,000", "0,500", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Para una muestra de n = 9 sujetos, la suma de los cuadrados de las diferencias entre rangos es Σd² = 180. Calcule el coeficiente de Spearman:",
    "opciones": ["-0,500", "0,500", "-0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 120 sujetos: n11 = 45, n12 = 15, n21 = 15, n22 = 45. Calcule el coeficiente φ (phi):",
    "opciones": ["0,500", "0,250", "0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos n11 = 45, n12 = 15, n21 = 15, n22 = 45 (n = 120), calcule el estadístico χ²:",
    "opciones": ["30,00", "15,00", "60,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 120 sujetos en una tabla 2×2 se obtiene χ² = 30,00. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,447", "0,200", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "¿Qué ocurre con el coeficiente de contingencia C a medida que aumenta el número de filas y columnas (k) en una tabla cuadrada bajo asociación perfecta?",
    "opciones": ["Su valor máximo (Cmáx) se aproxima cada vez más a 1, sin llegar nunca a alcanzarlo", "Su valor máximo disminuye acercándose a 0", "Su valor máximo es siempre 0,707 independientemente de k"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 7 filas y 7 columnas, ¿cuál es el valor máximo que puede alcanzar el coeficiente de contingencia C?",
    "opciones": ["0,926", "0,857", "0,962"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 3 filas y 4 columnas con n = 180 sujetos se obtiene χ² = 36. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,316", "0,258", "0,447"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 3 filas y 4 columnas con n = 180 sujetos se obtiene χ² = 36. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,408", "0,167", "0,316"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 4 sujetos, las puntuaciones en X son (5, 12, 18, 25) y en Y son (30, 22, 14, 8). Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["-1,000", "1,000", "-0,800"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un grupo de n = 4 sujetos, las puntuaciones en X son (2, 6, 10, 14) y en Y son (10, 20, 30, 15). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,400", "0,800", "0,200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 4 sujetos, las puntuaciones en X son (100, 200, 300, 400) y en Y son (50, 40, 60, 30). Calcule el coeficiente de Spearman:",
    "opciones": ["-0,400", "0,400", "-0,800"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Al ordenar 8 puntuaciones de menor a mayor para calcular el coeficiente de Spearman, cuatro sujetos obtienen exactamente la misma puntuación y ocupan las posiciones 3ª, 4ª, 5ª y 6ª. ¿Qué rango promedio se les asigna?",
    "opciones": ["4,5", "4", "5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia, ¿qué nombre recibe la distribución de frecuencias de una variable (por ejemplo, Y) considerando únicamente a los sujetos que pertenecen a una categoría específica de la otra variable (por ejemplo, X = Mujer)?",
    "opciones": ["Distribución condicionada de Y dado X = Mujer", "Distribución marginal de Y", "Distribución conjunta de X e Y"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 160 sujetos: n11 = 20, n12 = 60, n21 = 60, n22 = 20. Calcule el coeficiente φ (phi):",
    "opciones": ["-0,500", "0,500", "-0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos de 160 sujetos: n11 = 20, n12 = 60, n21 = 60, n22 = 20, calcule el valor del estadístico χ²:",
    "opciones": ["40,00", "20,00", "80,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 de 160 sujetos se obtiene χ² = 40,00. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,500", "0,250", "0,447"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 de 160 sujetos se obtiene χ² = 40,00. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,447", "0,500", "0,200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "¿Qué índice de asociación entre variables ordinales menciona el manual junto a Spearman para el caso en que las variables adopten un número amplio de valores?",
    "opciones": ["El coeficiente tau-b de Kendall", "El coeficiente V de Cramer", "El coeficiente de contingencia C"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Cuando dos variables ordinales adoptan un número reducido de valores y se analizan mediante tablas de contingencia, ¿qué índices específicos diseñados para variables ordinales menciona el manual (aunque excedan su alcance introductorio)?",
    "opciones": ["La d de Sommers y el coeficiente Gamma", "El coeficiente phi y la V de Cramer", "La covarianza y el coeficiente de Pearson"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 2 columnas con n = 200 sujetos, los totales marginales de fila son 80 y 120, y los totales marginales de columna son 100 y 100. Si la frecuencia empírica n11 = 50, calcule el valor de χ²:",
    "opciones": ["8,33", "4,17", "16,67"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con n = 200, marginales de fila (80 y 120), marginales de columna (100 y 100) y n11 = 50 en una tabla 2×2, calcule el coeficiente φ (phi):",
    "opciones": ["0,204", "0,408", "-0,204"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 10 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 82,5. Calcule el coeficiente de Spearman:",
    "opciones": ["0,500", "0,250", "0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Para n = 10 sujetos se obtiene Σd² = 247,5. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["-0,500", "0,500", "-0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia 3×3 con n = 300 sujetos se obtiene un valor de χ² = 75. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,354", "0,500", "0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia 3×3 con n = 300 sujetos se obtiene χ² = 75. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,447", "0,354", "0,200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 90 sujetos: n11 = 30, n12 = 15, n21 = 15, n22 = 30. Calcule el valor del estadístico χ²:",
    "opciones": ["10,00", "5,00", "20,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos n11 = 30, n12 = 15, n21 = 15, n22 = 30 (n = 90), calcule el coeficiente φ (phi):",
    "opciones": ["0,333", "0,667", "0,111"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 90 sujetos en una tabla 2×2 se obtiene χ² = 10,00. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,316", "0,100", "0,333"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si en una investigación se obtiene un coeficiente de correlación de Spearman rs = 0,03, ¿qué conclusión debemos extraer?",
    "opciones": ["Existe muy poca o nula relación monotónica entre ambas variables", "Existe una relación inversa muy fuerte", "Los cálculos son erróneos porque rs debe ser mayor que 0,10"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 5 columnas con n = 200 sujetos se obtiene χ² = 32. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,400", "0,200", "0,283"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 5 columnas con n = 200 sujetos se obtiene χ² = 32. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,371", "0,400", "0,138"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 100 sujetos: n11 = 10, n12 = 40, n21 = 40, n22 = 10. Calcule el coeficiente φ (phi):",
    "opciones": ["-0,600", "0,600", "-0,360"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Con los datos n11 = 10, n12 = 40, n21 = 40, n22 = 10 (n = 100), calcule el estadístico χ²:",
    "opciones": ["36,00", "18,00", "72,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla 2×2 con n = 100 se obtiene χ² = 36,00. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,514", "0,600", "0,265"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 6 sujetos, las puntuaciones en X son (12, 15, 20, 22, 28, 35) y en Y son (18, 16, 14, 10, 8, 4). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["-1,000", "1,000", "-0,943"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un estudio con n = 6 sujetos, las puntuaciones en X son (10, 20, 30, 40, 50, 60) y en Y son (15, 25, 20, 35, 30, 45). Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["0,886", "0,771", "0,943"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una muestra de n = 5 sujetos, las puntuaciones en X son (5, 10, 15, 20, 25) y en Y son (2, 10, 6, 14, 18). Calcule el coeficiente de Spearman:",
    "opciones": ["0,900", "0,800", "0,700"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En un grupo de n = 5 sujetos, las puntuaciones en X son (1, 2, 3, 4, 5) y en Y son (4, 5, 3, 1, 2). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["-0,800", "-0,900", "-0,700"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "¿Por qué el estadístico χ² solo puede compararse directamente entre dos investigaciones cuando ambas tienen tablas de contingencia de las mismas dimensiones (I × J) y el mismo tamaño muestral (n)?",
    "opciones": ["Porque el valor de χ² aumenta al incrementarse el tamaño de la muestra o el número de celdillas, careciendo de un límite superior fijo", "Porque χ² solo es válido cuando n es igual a 100", "Porque χ² cambia de signo según el tamaño de la tabla"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "Si en una tabla de contingencia de 2 filas y 2 columnas con n = 80 sujetos se obtiene un valor de χ² = 20, calcule el coeficiente V de Cramer:",
    "opciones": ["0,500", "0,250", "0,447"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4 - Repaso",
    "pregunta": "En una tabla de contingencia de 2 filas y 2 columnas con n = 80 sujetos se obtiene χ² = 20. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,447", "0,500", "0,200"],
    "correcta": 0
  }
  ,{
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia donde los valores de X se sitúan en las filas y los de Y en las columnas, ¿cómo se denomina al número de casos de cada celdilla dividido por el total de casos de Y y multiplicado por 100?",
    "opciones": ["Porcentaje condicionado a filas", "Porcentaje condicionado a columnas", "Porcentaje del total"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una investigación se analiza la relación entre el nivel de ansiedad (Normal vs. Alto) y el resultado en un examen (Apto vs. No Apto) en 200 personas: Ansiedad Normal (100 Apto, 10 No Apto) y Ansiedad Alta (40 Apto, 50 No Apto). Calcule el valor del estadístico χ²:",
    "opciones": ["25,40", "50,89", "33,12"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con 200 personas sobre nivel de ansiedad y nota de examen se obtiene un valor de χ² = 50,893. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,203", "0,451", "0,707"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si tenemos una tabla de contingencia de dimensiones 2×2 (dos variables dicotómicas), ¿cuál es el valor máximo que puede adoptar el coeficiente de contingencia C?",
    "opciones": ["0,500", "0,707", "1,000"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de 200 participantes clasificados en una tabla 2×2, se obtiene un estadístico χ² = 50,893. Calcule el valor del coeficiente V de Cramer:",
    "opciones": ["0,254", "0,504", "0,689"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con 1000 estudiantes se cruza Altruismo (Sí/No) con Voluntariado (Sí/No): Altruismo Sí (250 Voluntarios, 150 No voluntarios) y Altruismo No (550 Voluntarios, 50 No voluntarios). Calcule el valor del estadístico χ²:",
    "opciones": ["108,40", "117,50", "127,60"],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los siguientes datos de 1000 estudiantes clasificados según Altruismo y Voluntariado: Sí-Sí = 250, Sí-No = 150, No-Sí = 550, No-No = 50. Calcule el valor del coeficiente φ (phi):",
    "opciones": ["-0,680", "-0,357", "0,289"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si al calcular el coeficiente φ (phi) entre dos variables dicotómicas obtenemos un valor de -0,357, ¿qué conclusión debemos extraer?",
    "opciones": ["No existe asociación porque el valor es negativo", "No existe asociación porque es cercano a cero", "Existe asociación entre ambas variables porque el valor es distinto de cero"],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una relación asimétrica entre dos variables cualitativas donde consideramos que el altruismo influye en hacer voluntariado, ¿cómo deben calcularse los porcentajes para interpretar la tabla de contingencia?",
    "opciones": ["Sobre el total de la muestra (n)", "Condicionados a la variable altruismo", "Condicionados a la variable voluntariado"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Para estudiar la asociación entre las variables 'estado civil' (soltero, casado, viudo) y 'sexo' (hombre, mujer), ¿qué coeficiente evitaría utilizar?",
    "opciones": ["Coeficiente C de contingencia", "Coeficiente V de Cramer", "Coeficiente φ (phi)"],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un grupo de 400 personas se estudia la ansiedad (Baja/Alta) y la realización de una tarea (Sí/No): Ansiedad Baja (68 Sí, 92 No) y Ansiedad Alta (144 Sí, 96 No). Calcule el valor de χ²:",
    "opciones": ["7,17", "11,80", "16,80"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de 400 sujetos se obtiene un valor de χ² = 11,80 en una tabla de contingencia 2×2. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,17", "0,45", "0,82"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con un estadístico χ² = 11,80 obtenido en una tabla de contingencia de 2 filas y 2 columnas con n = 400, calcule el coeficiente V de Cramer:",
    "opciones": ["0,029", "0,173", "0,689"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Entre qué valores oscila el coeficiente de contingencia C?",
    "opciones": ["Mayores o iguales a 0 y menores que 1", "Entre -1 y 1", "Entre 0 y 100"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia con 100 personas se cruza Edad (<51 y >50) con Estrés (No y Sí): <51 años (12 No, 38 Sí) y >50 años (4 No, 46 Sí). Calcule el valor de χ²:",
    "opciones": ["4,76", "12,34", "21,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con 100 personas se obtiene un estadístico χ² = 4,762. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,212", "0,485", "0,810"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los siguientes datos de 100 personas cruzando Edad (<51 / >50) y Estrés (No / Sí): (<51, No)=12; (<51, Sí)=38; (>50, No)=4; (>50, Sí)=46. Calcule el coeficiente φ (phi):",
    "opciones": ["0,150", "0,218", "0,436"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con 100 pacientes se analiza la aceptación de tratamiento (Sí/No) según el trastorno (Depresión/Personalidad): Depresión (36 Sí, 4 No) y Personalidad (44 Sí, 16 No). Calcule χ²:",
    "opciones": ["0", "4,17", "7,25"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los datos de 100 pacientes: Depresión-Sí = 36, Personalidad-Sí = 44, Depresión-No = 4, Personalidad-No = 16. Calcule el valor del coeficiente φ (phi):",
    "opciones": ["0,204", "0,512", "0,800"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Dos profesores califican los TFM de 5 estudiantes: Estudiante 1 (7 y 6), Estudiante 2 (10 y 9), Estudiante 3 (5,5 y 5), Estudiante 4 (7,5 y 8,5), Estudiante 5 (9 y 9,5). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,26", "0,65", "0,90"],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 40 sujetos sobre Sexo y Grupo: Hombre-Control = 14, Hombre-Experimental = 9, Mujer-Control = 6, Mujer-Experimental = 11. Calcule el valor de χ²:",
    "opciones": ["2,556", "4,120", "1,345"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los datos de 40 estudiantes: Hombre-Control = 14, Hombre-Experimental = 9, Mujer-Control = 6, Mujer-Experimental = 11. Calcule el coeficiente φ (phi):",
    "opciones": ["0,253", "-0,253", "0,506"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio sobre la relación entre una prueba de lectura y la nota en Lengua en 10 estudiantes, la suma de las diferencias de rangos al cuadrado (Σd²) es igual a 298. Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["-0,806", "0,806", "-0,452"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué indica un coeficiente de correlación de Spearman de rs = -0,806 entre dificultades lectoras y nota en Lengua?",
    "opciones": ["A mayores puntuaciones en dificultades lectoras, menores notas en Lengua", "No existe relación lineal ni monotónica entre ambas variables", "A mayores dificultades lectoras, mayores notas en Lengua"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una investigación con 300 alumnos sobre la realización de la PEC en dos asignaturas (A y B): Asignatura A (60 Sí, 40 No) y Asignatura B (60 Sí, 140 No). Calcule el coeficiente φ (phi):",
    "opciones": ["-0,680", "0,289", "-0,289"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en la Asignatura B hay 200 alumnos matriculados y el 30% ha realizado la PEC, ¿cuántos alumnos de dicha asignatura han hecho la PEC?",
    "opciones": ["30", "60", "70"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, el número total de alumnos que ha realizado una prueba (sin distinguir por asignatura) se denomina frecuencia:",
    "opciones": ["Marginal", "Conjunta", "Condicional"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué representan las frecuencias teóricas (nt) que se calculan en una tabla de contingencia para obtener el estadístico χ²?",
    "opciones": ["El número de observaciones que debería haber en cada celdilla si las variables fueran independientes", "El número de casos observados empíricamente en la muestra", "El porcentaje condicionado a cada fila"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de n = 200 sujetos, una fila tiene un total marginal de 110 y una columna tiene un total marginal de 140. ¿Cuál es la frecuencia teórica (nt) de la casilla donde se cruzan?",
    "opciones": ["77", "63", "84"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si multiplicamos por una constante (por ejemplo, por 2) todas las frecuencias de las casillas de una tabla de contingencia, ¿qué ocurre con el valor del estadístico χ²?",
    "opciones": ["Permanece exactamente igual", "Aumenta (se multiplica por dicha constante)", "Disminuye a la mitad"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Cuál es la principal limitación del estadístico χ² como medida de intensidad de la asociación?",
    "opciones": ["No tiene un límite superior fijo y depende del tamaño de la muestra y de la tabla", "Solo puede aplicarse a variables dicotómicas", "Puede tomar valores negativos difíciles de interpretar"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Cómo se calcula el coeficiente de contingencia máximo (Cmáx) en una tabla cuadrada de k filas y k columnas?",
    "opciones": ["√((k - 1) / k)", "(k - 1) / k", "√(k / (k - 1))"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Calcule el valor máximo que puede alcanzar el coeficiente de contingencia C en una tabla de contingencia de 3 filas por 3 columnas:",
    "opciones": ["0,707", "0,816", "0,866"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Calcule el valor máximo del coeficiente de contingencia C para una tabla de contingencia de dimensiones 4×4:",
    "opciones": ["0,816", "0,866", "0,750"],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En la fórmula del coeficiente V de Cramer, V = √[χ² / (n · (m - 1))], ¿qué representa el término 'm'?",
    "opciones": ["El valor más pequeño entre el número de filas y el número de columnas", "El número total de celdillas de la tabla", "La media de las frecuencias marginales"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 3 filas y 5 columnas con n = 150 sujetos, se obtiene un valor de χ² = 30. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,316", "0,224", "0,447"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 4 filas y 2 columnas con n = 200 sujetos, se obtiene un estadístico χ² = 32. Calcule el valor del coeficiente V de Cramer:",
    "opciones": ["0,400", "0,231", "0,160"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Cuando trabajamos con tablas de contingencia de 2×2, ¿qué relación existe entre el valor absoluto del coeficiente φ (phi) y el coeficiente V de Cramer?",
    "opciones": ["Son exactamente iguales", "El coeficiente V siempre es el doble que phi", "El coeficiente phi siempre es mayor que V"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Por qué el coeficiente φ (phi) puede tomar valores negativos mientras que C y V son siempre mayores o iguales a cero?",
    "opciones": ["Porque en el numerador de phi se restan los productos cruzados de las celdas sin elevar al cuadrado", "Porque phi se calcula a partir de la raíz cuadrada de χ²", "Porque phi solo se aplica a variables cuantitativas"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2, las frecuencias observadas son: n11 = 10, n12 = 20, n21 = 30, n22 = 40. Sin necesidad de calcular el denominador, ¿qué signo tendrá el coeficiente φ (phi)?",
    "opciones": ["Negativo", "Positivo", "Será igual a cero"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Calcule el coeficiente φ (phi) para una tabla 2×2 con las siguientes frecuencias: n11 = 10, n12 = 20, n21 = 30, n22 = 40:",
    "opciones": ["-0,091", "0,091", "-0,200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2 tenemos las siguientes frecuencias conjuntas: n11 = 30, n12 = 10, n21 = 15, n22 = 45. Calcule el coeficiente φ (phi):",
    "opciones": ["0,480", "0,350", "-0,480"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2 se observa: n11 = 20, n12 = 30, n21 = 10, n22 = 15. ¿Cuánto vale el estadístico χ²?",
    "opciones": ["0", "1,50", "5,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en una tabla de contingencia todas las frecuencias empíricas coinciden exactamente con las frecuencias teóricas, ¿cuál será el valor de χ², C y V?",
    "opciones": ["Todos valdrán 0", "χ² valdrá 0, pero C y V valdrán 1", "Todos valdrán 1"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué índice de asociación es el más adecuado para estudiar la relación entre dos variables medidas a nivel ordinal?",
    "opciones": ["Coeficiente de correlación por rangos de Spearman", "Coeficiente C de contingencia", "Estadístico χ²"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 6 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 14. Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["0,600", "0,400", "0,800"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Para n = 8 sujetos, la suma de los cuadrados de las diferencias entre los rangos de X e Y es Σd² = 84. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,000", "0,500", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un grupo de n = 5 pacientes evaluados en dos pruebas ordinales, las diferencias de rangos (di) son: 0, 0, 0, 0, 0. ¿Cuál es el valor del coeficiente de Spearman?",
    "opciones": ["1", "0", "-1"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 5 sujetos, los rangos en X son (1, 2, 3, 4, 5) y los rangos en Y son (5, 4, 3, 2, 1). Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["-1", "1", "0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Al ordenar las puntuaciones de 6 sujetos de menor a mayor para calcular Spearman, dos sujetos empatan en las posiciones 3ª y 4ª. ¿Qué rango promedio se les debe asignar a ambos?",
    "opciones": ["3,5", "3", "4"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Tres sujetos empatan en las posiciones 2ª, 3ª y 4ª al asignar rangos para el coeficiente de Spearman. ¿Qué rango les corresponde?",
    "opciones": ["3", "2,5", "3,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué ocurre con el coeficiente de correlación de Spearman si no hay empates en los rangos de las variables?",
    "opciones": ["Coincide exactamente con el coeficiente de correlación de Pearson calculado sobre los rangos", "Siempre es mayor que el coeficiente de Pearson", "Solo puede tomar valores positivos"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, ¿qué nombre recibe la distribución de frecuencias unidimensional que informa del número de observaciones para cada valor de X prescindiendo de Y?",
    "opciones": ["Distribución marginal de X", "Distribución condicionada de X", "Distribución conjunta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia con n = 120 sujetos, la frecuencia conjunta de la casilla (x2, y3) es n23 = 18. ¿Cuál es el porcentaje del total (P23) correspondiente a esa casilla?",
    "opciones": ["15%", "18%", "20%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, la fila correspondiente a 'Mujer' tiene un total marginal de 45 casos, distribuidos en tres columnas con frecuencias 25, 15 y 5. ¿Cuál es el porcentaje condicionado a 'Mujer' de la primera columna?",
    "opciones": ["55,56%", "25,00%", "33,33%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué representación gráfica es adecuada para mostrar conjuntamente dos variables cualitativas a partir de una tabla de contingencia?",
    "opciones": ["Diagrama de barras conjunto (adosadas o apiladas)", "Diagrama de dispersión", "Histograma acumulado"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Cuando construimos un diagrama de barras apiladas utilizando porcentajes condicionados a las categorías de la variable del eje horizontal, ¿qué altura alcanzan todas las barras?",
    "opciones": ["100%", "La frecuencia marginal de cada grupo", "50%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con n = 100 sujetos se obtiene un estadístico χ² = 25. Calcule el valor del coeficiente de contingencia C:",
    "opciones": ["0,447", "0,250", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia 3×3 con n = 100 sujetos se obtiene χ² = 50. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,500", "0,707", "0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 80 personas, la variable X (Fumar: Sí/No) y la variable Y (Deporte: Sí/No) presentan los siguientes datos: Sí-Sí = 10, Sí-No = 30, No-Sí = 30, No-No = 10. Calcule χ²:",
    "opciones": ["20", "10", "40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los siguientes datos de 80 personas: Fumar Sí / Deporte Sí = 10; Fumar Sí / Deporte No = 30; Fumar No / Deporte Sí = 30; Fumar No / Deporte No = 10. Calcule el coeficiente φ (phi):",
    "opciones": ["-0,500", "0,500", "-0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 2 filas y 3 columnas, los totales marginales de las filas son 60 y 40 (n = 100). Los totales marginales de las columnas son 20, 50 y 30. ¿Cuál es la frecuencia teórica de la casilla (Fila 2, Columna 2)?",
    "opciones": ["20", "30", "12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia 2×3 con n = 100, la fila 1 suma 60 y la columna 3 suma 30. Si la frecuencia observada en la casilla (1,3) es 24, ¿cuánto aporta esa única casilla al sumatorio de χ²?",
    "opciones": ["2,00", "6,00", "1,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 50 sujetos se obtiene un valor de χ² = 12,5. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,447", "0,250", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en una tabla de contingencia de 3 filas y 4 columnas con n = 120 se obtiene un valor de χ² = 24, ¿cuál es el valor del coeficiente V de Cramer?",
    "opciones": ["0,316", "0,258", "0,447"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Por qué no es correcto hablar de 'relación lineal' al interpretar un coeficiente φ (phi) positivo o negativo?",
    "opciones": ["Porque las variables cualitativas no tienen métricas de intervalo o razón que permitan ajustar una recta", "Porque el coeficiente phi siempre es positivo", "Porque phi solo mide variables ordinales"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en una tabla 2×2 intercambiamos el orden de las dos columnas entre sí, ¿qué ocurre con el valor del coeficiente φ (phi)?",
    "opciones": ["Mantiene su valor absoluto pero cambia de signo", "Cambia completamente su magnitud numérica", "Se vuelve igual a cero"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con n = 7 sujetos, las diferencias entre los rangos de dos variables ordinales (di) son: 1, -1, 2, -2, 0, 1, -1. Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["0,786", "0,214", "0,857"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un grupo de n = 9 sujetos, la suma de las diferencias de rangos al cuadrado es Σd² = 30. Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,750", "0,250", "0,833"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Calcule el coeficiente de correlación de Spearman para n = 10 sujetos sabiendo que Σd² = 165:",
    "opciones": ["0,000", "0,500", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Para una muestra de n = 10 sujetos, la suma de las diferencias de rangos al cuadrado es Σd² = 330. Calcule el coeficiente de Spearman:",
    "opciones": ["-1,000", "1,000", "0,000"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 200 sujetos, una casilla tiene una frecuencia observada ne = 40 y una frecuencia teórica nt = 50. ¿Cuál es el valor del término (ne - nt)² / nt para esa casilla?",
    "opciones": ["2,0", "0,2", "10,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia 2×2 con n = 60, las frecuencias observadas son: n11 = 20, n12 = 10, n21 = 10, n22 = 20. Calcule el valor de χ²:",
    "opciones": ["6,67", "3,33", "10,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los datos n11 = 20, n12 = 10, n21 = 10, n22 = 20 (n = 60), calcule el coeficiente φ (phi):",
    "opciones": ["0,333", "0,667", "-0,333"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una investigación con 50 sujetos, se obtiene un coeficiente de contingencia C = 0,048. ¿Cómo se interpreta este resultado?",
    "opciones": ["La relación entre las variables es prácticamente nula", "Existe una asociación intensa entre las variables", "Hay una relación inversa perfecta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si queremos analizar la asociación entre 'Tipo de terapia' (Cognitiva, Conductual, Sistémica) y 'Mejoría clínica' (Sí, No), ¿qué coeficientes podemos calcular?",
    "opciones": ["χ², C de contingencia y V de Cramer", "Coeficiente φ y Spearman", "Spearman y V de Cramer"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 5 filas y 5 columnas, ¿cuál es el valor máximo que puede alcanzar el coeficiente de contingencia C?",
    "opciones": ["0,894", "0,800", "0,949"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 2 filas y 4 columnas con n = 100 sujetos, se obtiene un valor de χ² = 25. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,500", "0,289", "0,354"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, la suma de todas las frecuencias conjuntas (nij) es siempre igual a:",
    "opciones": ["El tamaño total de la muestra (n)", "100", "1"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, si sumamos todos los porcentajes condicionados a una fila determinada (por ejemplo, la fila de 'Hombres'), ¿qué resultado obtenemos?",
    "opciones": ["100%", "El porcentaje marginal de los hombres", "Depende del tamaño de la muestra"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 4 sujetos, las puntuaciones en X son (10, 20, 30, 40) y en Y son (5, 15, 10, 20). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,800", "0,600", "1,000"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un estudio con n = 5 sujetos, las puntuaciones en X son (2, 4, 6, 8, 10) y en Y son (9, 7, 8, 3, 1). Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["-0,900", "-0,800", "-0,700"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 4 sujetos, las puntuaciones en X son (12, 18, 25, 30) y en Y son (40, 10, 35, 20). Calcule el coeficiente de Spearman:",
    "opciones": ["-0,400", "0,400", "-0,800"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un grupo de n = 6 sujetos, las diferencias de rangos entre X e Y son: 2, -1, 0, 1, -2, 0. Calcule el coeficiente de correlación de Spearman:",
    "opciones": ["0,714", "0,286", "0,829"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2, las frecuencias observadas son: n11 = 40, n12 = 10, n21 = 20, n22 = 30 (n = 100). Calcule el valor de χ²:",
    "opciones": ["16,67", "12,50", "20,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los datos n11 = 40, n12 = 10, n21 = 20, n22 = 30 (n = 100), calcule el coeficiente φ (phi):",
    "opciones": ["0,408", "0,167", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en una investigación con n = 100 sujetos se obtiene un estadístico χ² = 16,67, ¿cuál es el valor del coeficiente de contingencia C?",
    "opciones": ["0,378", "0,143", "0,408"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Cuál es la fórmula correcta para calcular la frecuencia teórica (nt) de una celdilla en una tabla de contingencia?",
    "opciones": ["(Total fila × Total columna) / n", "(Total fila + Total columna) / n", "(ne × n) / Total fila"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, ¿qué ocurre si la relación entre las dos variables cualitativas es simétrica (ninguna se considera explicativa de la otra)?",
    "opciones": ["Se puede utilizar cualquiera de los tres tipos de porcentajes (del total, por filas o por columnas)", "Solo se pueden calcular porcentajes por filas", "No se puede construir una tabla de contingencia"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2, los totales marginales de las filas son 30 y 70 (n = 100), y los totales marginales de las columnas son 40 y 60. Si la frecuencia observada en la casilla (1,1) es 18, ¿cuál es el valor de χ² de toda la tabla?",
    "opciones": ["7,14", "3,57", "10,20"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2 con n = 100, se obtiene χ² = 7,143. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,267", "0,071", "0,534"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 200 sujetos se obtiene χ² = 36 en una tabla de contingencia 3×3. Calcule el coeficiente V de Cramer:",
    "opciones": ["0,300", "0,424", "0,180"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 200 sujetos se obtiene χ² = 36. Calcule el coeficiente de contingencia C:",
    "opciones": ["0,391", "0,153", "0,300"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia de 2 filas y 2 columnas con n = 50 sujetos, las frecuencias observadas son: n11 = 15, n12 = 10, n21 = 5, n22 = 20. Calcule el coeficiente φ (phi):",
    "opciones": ["0,408", "0,204", "0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En un grupo de n = 50 sujetos con n11 = 15, n12 = 10, n21 = 5, n22 = 20, calcule el valor del estadístico χ²:",
    "opciones": ["8,33", "4,17", "12,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Qué rango de valores puede adoptar el coeficiente de correlación por rangos de Spearman (rs)?",
    "opciones": ["Entre -1 y +1", "Entre 0 y +1", "Entre 0 e infinito"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 7 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 28. Calcule el coeficiente de Spearman:",
    "opciones": ["0,500", "0,250", "0,750"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 7 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 56. Calcule el coeficiente de Spearman:",
    "opciones": ["0,000", "0,500", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 7 sujetos, la suma de las diferencias al cuadrado entre los rangos de dos variables ordinales es Σd² = 84. Calcule el coeficiente de Spearman:",
    "opciones": ["-0,500", "0,500", "-0,250"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla 2×2, las frecuencias observadas son: n11 = 5, n12 = 25, n21 = 25, n22 = 5 (n = 60). Calcule el coeficiente φ (phi):",
    "opciones": ["-0,667", "0,667", "-0,333"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Con los datos n11 = 5, n12 = 25, n21 = 25, n22 = 5 (n = 60), calcule el estadístico χ²:",
    "opciones": ["26,67", "13,33", "40,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "Si en una tabla de contingencia de 4 filas y 4 columnas se obtiene C = 0,65, sabiendo que Cmáx = 0,866, ¿qué intensidad tiene la relación entre las variables?",
    "opciones": ["Relación media-alta, ya que 0,65 se aproxima bastante al máximo posible (0,866)", "Relación casi nula, porque está lejos de 1", "Independencia total"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "¿Por qué se desaconseja el uso de la variación del coeficiente φ (phi) para variables politómicas (más de dos categorías)?",
    "opciones": ["Porque en variables politómicas no tiene un valor máximo fijo, lo que dificulta su interpretación", "Porque solo puede dar valores negativos", "Porque exige que las variables sean continuas"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una muestra de n = 6 sujetos, las puntuaciones en X son (5, 10, 15, 20, 25, 30) y en Y son (2, 8, 6, 12, 10, 14). Calcule el coeficiente de correlación por rangos de Spearman:",
    "opciones": ["0,886", "0,771", "0,943"],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "En una tabla de contingencia, el subíndice 'n+2' hace referencia a:",
    "opciones": ["La frecuencia marginal de la segunda columna (valor y2)", "La frecuencia marginal de la segunda fila (valor x2)", "La frecuencia conjunta de la fila 1 y columna 2"],
    "correcta": 0
  }
  ,{
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 100 niños de 12 meses, la estatura en centímetros se agrupa en intervalos enteros siendo el inferior 70-72 cm y el superior 79-81 cm. Calcule la amplitud total o rango mediante límites exactos:",
    "opciones": ["11 cm", "12 cm", "11,5 cm"],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las puntuaciones de Cociente Intelectual de 5 alumnos: 122, 130, 124, 123 y 135, ¿cuál es el rango o amplitud total de la variable?",
    "opciones": ["13", "14", "13,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una prueba de ansiedad cuyos resultados se miden con precisión de una décima, el intervalo inferior es 1,0-4,9 y el superior es 20,0-23,9. ¿Cuál es la amplitud total con límites exactos?",
    "opciones": ["22,9", "23,0", "23,9"],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de 50 sujetos, la puntuación mínima en tiempo de reacción es 210 ms y la máxima es 385 ms (unidad de medida = 1 ms). Si los datos no están agrupados en intervalos, la amplitud total vale:",
    "opciones": ["175 ms", "176 ms", "174 ms"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución agrupada en intervalos enteros donde el intervalo más bajo es 1-5 y el más alto es 26-30, calcule la amplitud total utilizando límites exactos:",
    "opciones": ["29", "30", "29,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una distribución el primer cuartil vale Q1 = 18,5 y el tercer cuartil vale Q3 = 31,2, ¿cuál es el valor de la amplitud intercuartil (AI)?",
    "opciones": ["12,7", "24,85", "49,7"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 1000 alumnos de ESO evaluados en razonamiento abstracto, se sabe que la proporción acumulada hasta el límite superior exacto 24,5 es pa = 0,25 y hasta el límite superior exacto 36,5 es pa = 0,75. Calcule la amplitud intercuartil:",
    "opciones": ["8", "12", "16"],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución de 40 alumnos, para calcular la amplitud intercuartil se obtiene que el percentil 75 es P75 = 13,63 y el percentil 25 es P25 = 4,35. ¿Cuánto vale la amplitud intercuartil?",
    "opciones": ["9,28", "8,99", "17,98"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una clase de 40 estudiantes evaluados en extraversión, el percentil 75 calculado es 24,68 y el percentil 25 es 18,21. Determine la amplitud intercuartil:",
    "opciones": ["6,47", "21,45", "42,89"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una tabla de frecuencias agrupadas de n = 80 sujetos, el intervalo crítico para Q1 es [2,5-3,5] con frecuencia acumulada inferior nd = 15, frecuencia del intervalo nc = 10 y amplitud I = 1; el intervalo crítico para Q3 es [5,5-6,5] con nd = 56, nc = 12 e I = 1. Calcule la amplitud intercuartil (Q3 - Q1):",
    "opciones": ["2,83", "3,00", "2,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las 5 puntuaciones de Cociente Intelectual: 122, 130, 124, 123 y 135 (cuya media es 126,8), calcule el valor de la desviación media (DM):",
    "opciones": ["4,56", "3,78", "2,40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un grupo de 4 pacientes obtiene las siguientes puntuaciones en una escala de depresión: 10, 14, 18 y 22. Calcule la desviación media:",
    "opciones": ["4", "0", "16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 5 sujetos se registran las puntuaciones: 2, 4, 6, 8 y 10. ¿Cuánto vale la desviación media (DM)?",
    "opciones": ["2,4", "0,0", "3,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para las notas obtenidas por 4 estudiantes: 4, 5, 7 y 8, sabiendo que la media aritmética es 6, calcule la desviación media:",
    "opciones": ["1,5", "2,0", "1,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Las puntuaciones de ansiedad de 5 alumnos son: 5, 13, 4, 15 y 3. Sabiendo que la media es 8 y que la suma de sus cuadrados es Σ Xi^2 = 444, calcule la varianza muestral (S_X^2):",
    "opciones": ["24,8", "31,0", "4,98"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Las notas medias de 5 alumnos al finalizar el curso son: 5,7; 8,4; 6,0; 6,1 y 8,6. Sabiendo que Σ Yi = 34,8 y Σ Yi^2 = 250,22, calcule la varianza muestral:",
    "opciones": ["1,60", "2,00", "1,26"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 100 estudiantes evaluados en tiempo de reacción, se conoce que Σ ni·Xi^2 = 12.132.725 y la media es 347,5 ms. Calcule la varianza de la distribución:",
    "opciones": ["571,00", "23,90", "576,77"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para la estatura de 100 niños de 12 meses se tiene que Σ ni·Xi = 7.475 y Σ ni·Xi^2 = 559.465. Calcule la varianza muestral:",
    "opciones": ["7,09", "2,66", "7,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución de 250 observaciones agrupadas en intervalos con marca de clase Xi, se obtiene Σ ni·Xi^2 = 160.750 y una media aritmética igual a 25. ¿Cuál es el valor de la varianza?",
    "opciones": ["18,0", "4,24", "18,07"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de 40 alumnos evaluados sobre 10 puntos, la suma de los cuadrados de las puntuaciones ponderadas por su frecuencia es Σ ni·Xi^2 = 1.540 y la media es 5,9. Calcule la varianza:",
    "opciones": ["3,69", "1,92", "3,78"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una tabla de frecuencias relativas (pi) donde la media aritmética es 5,9, se ha calculado que el sumatorio Σ pi·Xi^2 es igual a 38,5. ¿Cuánto vale la varianza?",
    "opciones": ["3,69", "32,60", "1,92"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 20 alumnos evaluados en ansiedad ante los exámenes, se cumple que Σ ni·Xi^2 = 3.600 y la media grupal es 11,5. Calcule la varianza:",
    "opciones": ["47,75", "6,91", "50,26"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una clase de 40 alumnos, los resultados en un test de rendimiento arrojan Σ ni·Xi^2 = 107.790 y una media aritmética exacta de 50. Calcule la varianza muestral:",
    "opciones": ["194,75", "13,96", "199,74"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución con tamaño muestral n = 60, se conoce que la suma de las desviaciones al cuadrado respecto a la media es Σ ni·(Xi - Media)^2 = 403,934. Calcule la varianza muestral (dividiendo entre n):",
    "opciones": ["6,73", "6,85", "2,59"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dada una variable con frecuencias relativas: X1 = 10 (p1 = 0,2), X2 = 20 (p2 = 0,5) y X3 = 30 (p3 = 0,3). Sabiendo que la media es 21, calcule la varianza:",
    "opciones": ["49", "7", "490"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de 200 niños evaluados en matemáticas, los puntos medios de los intervalos y sus frecuencias son: X1=9,5 (n1=30); X2=7,5 (n2=80); X3=5,5 (n3=60); X4=3,5 (n4=20); X5=1,5 (n5=10). Calcule la varianza de la distribución:",
    "opciones": ["4,20", "2,05", "4,22"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para las puntuaciones directas de hábitos de estudio de 5 sujetos: 2, 8, 12, 3 y 1 (Media = 5,2), calcule la desviación típica muestral (S_X):",
    "opciones": ["4,17", "17,36", "4,66"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las 7 puntuaciones en agudeza visual: 20, 6, 9, 6, 12, 8 y 16 (Media = 11), calcule la desviación típica muestral (S_X):",
    "opciones": ["4,93", "24,29", "5,32"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución de 40 sujetos donde Σ ni·Xi^2 = 107.790 y la media es 50 (varianza = 194,75), ¿cuál es el valor de la desviación típica?",
    "opciones": ["13,96", "14,13", "97,38"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si la suma de cuadrados respecto a la media en un grupo de n = 25 sujetos es Σ (Xi - Media)^2 = 400, calcule la desviación típica muestral:",
    "opciones": ["4,00", "16,00", "4,08"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 16 participantes, se obtiene Σ Xi = 160 y Σ Xi^2 = 1.744. Calcule la desviación típica muestral:",
    "opciones": ["3,00", "9,00", "3,10"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una evaluación de 10 sujetos, la suma de las puntuaciones directas es 80 y la suma de sus cuadrados es 730. Calcule la desviación típica muestral:",
    "opciones": ["3,00", "9,00", "3,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una distribución se conoce que Σ Xi^2 / n = 116 y la varianza muestral es 35, ¿cuál es el valor de la media aritmética?",
    "opciones": ["9,00", "81,00", "12,29"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un conjunto de datos donde la media es 12 y la desviación típica es 5, calcule el promedio de las puntuaciones elevadas al cuadrado (Σ Xi^2 / n):",
    "opciones": ["169", "119", "17"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un estudio con n = 50 sujetos, la media es 20 y la varianza es 16. ¿Cuánto vale la suma total de los cuadrados de las puntuaciones directas (Σ Xi^2)?",
    "opciones": ["20.800", "416", "19.200"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 60 varones evaluados en fluidez verbal, la suma de cuadrados de las desviaciones respecto a la media es Σ ni·(Xi - Media)^2 = 403,934. Calcule la cuasivarianza muestral (s^2):",
    "opciones": ["6,85", "6,73", "3,54"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las 5 puntuaciones de un grupo: 10, 12, 14, 16 y 18 (Media = 14), calcule el valor de la cuasivarianza muestral:",
    "opciones": ["10,0", "8,0", "3,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 25 sujetos, la varianza muestral calculada dividiendo entre n es S_X^2 = 24. ¿Cuál es el valor de la cuasivarianza muestral?",
    "opciones": ["25,00", "23,04", "24,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una muestra de n = 15 sujetos la cuasivarianza muestral es s^2 = 30, ¿cuánto vale la varianza muestral (S_X^2)?",
    "opciones": ["28,00", "32,14", "29,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de n = 10 participantes, la suma de los cuadrados de las puntuaciones directas es Σ Xi^2 = 1.090 y la media es 10. Calcule la cuasidesviación típica (s):",
    "opciones": ["3,16", "3,00", "10,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para los datos: 4, 6, 8 y 10 (n = 4, Media = 7), calcule la cuasivarianza muestral:",
    "opciones": ["6,67", "5,00", "2,58"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una muestra de n = 41 sujetos la desviación típica muestral es S_X = 4, ¿cuál es el valor de la cuasivarianza muestral?",
    "opciones": ["16,40", "15,61", "4,05"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un grupo de alumnos tiene una media de 12 y una varianza de 9 en una prueba X. Si aplicamos a todas las puntuaciones la transformación lineal Y = 3X + 5, calcule la nueva media y la nueva varianza:",
    "opciones": ["Media = 41 y Varianza = 81", "Media = 41 y Varianza = 32", "Media = 36 y Varianza = 27"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Una variable X tiene desviación típica S_X = 4,5. Si definimos la variable transformada Y = -2X + 10, ¿cuál es el valor de la desviación típica de Y (S_Y)?",
    "opciones": ["9,0", "-9,0", "19,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un test de atención, la media es 50 y la desviación típica es 8. Si el investigador decide restar 10 puntos a todos los sujetos y dividir el resultado entre 2, es decir Y = (X - 10) / 2, calcule la nueva desviación típica:",
    "opciones": ["4", "2", "16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dada una distribución con media = 20 y varianza = 25, se aplica la transformación Y = 0,4X - 3. ¿Cuánto vale la nueva varianza S_Y^2?",
    "opciones": ["4,0", "10,0", "1,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si una distribución de puntuaciones X tiene una cuasivarianza de 10 y multiplicamos todas las puntuaciones por b = 3 y sumamos a = 4 (Y = 3X + 4), la nueva cuasivarianza será:",
    "opciones": ["90", "34", "94"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de varones la media en una variable X es 30 y la varianza es 64; en un grupo de mujeres la media en Y es 15 y la varianza es 36. Calcule los coeficientes de variación de ambos grupos (CV_X y CV_Y):",
    "opciones": ["CV_X = 26,67% y CV_Y = 40,00%", "CV_X = 213,33% y CV_Y = 240,00%", "CV_X = 37,50% y CV_Y = 25,00%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un grupo de estudiantes obtiene en inteligencia una media de 108 con desviación típica 6, y en matemáticas una media de 41 con desviación típica 5. Calcule el coeficiente de variación en matemáticas:",
    "opciones": ["12,20%", "5,56%", "8,20%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una investigación sobre ansiedad ante los exámenes, el Grupo 1 obtiene una media de 11,5 y desviación típica 6,91; el Grupo 2 obtiene media 7,75 y desviación típica 5,36. Calcule el coeficiente de variación del Grupo 2:",
    "opciones": ["69,16%", "60,09%", "144,59%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un estudio con 500 alumnos, las puntuaciones en lengua tienen media = 47 y varianza = 400. Calcule el coeficiente de variación de la variable lengua:",
    "opciones": ["42,55%", "851,06%", "23,50%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una muestra el coeficiente de variación es exactamente del 25% y la media aritmética vale 60, ¿cuál es el valor de la varianza muestral?",
    "opciones": ["225", "15", "36"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un test de memoria tiene un coeficiente de variación del 15% y una desviación típica de 9 puntos. Calcule la media aritmética de la prueba:",
    "opciones": ["60", "135", "1,67"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución de puntuaciones de rendimiento en 40 alumnos, la media es 50, la moda es 50,5 y la desviación típica es 13,96. Calcule el índice de asimetría de Pearson (Ap):",
    "opciones": ["-0,036", "+0,036", "-0,500"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución unimodal donde la media vale 42, la moda vale 42 y la desviación típica es 5,86, calcule el índice de asimetría de Pearson:",
    "opciones": ["0,00", "7,17", "1,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo evaluado en velocidad de procesamiento, la media es 34, la moda es 28 y la varianza es 16. Calcule el índice de asimetría de Pearson (Ap):",
    "opciones": ["+1,50", "+0,375", "-1,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Una prueba de habilidad espacial tiene media = 65, moda = 74 y desviación típica = 6. Determine el valor del índice de asimetría de Pearson:",
    "opciones": ["-1,50", "+1,50", "-0,67"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si una distribución unimodal tiene un índice de asimetría de Pearson Ap = +0,80, una desviación típica S_X = 5 y una moda Mo = 20, ¿cuánto vale la media aritmética?",
    "opciones": ["24", "16", "20,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Sabiendo que en una distribución unimodal el índice de asimetría de Pearson es Ap = -0,50, la media es 30 y la desviación típica es 8, calcule el valor de la moda:",
    "opciones": ["34", "26", "30,06"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 40 alumnos, la suma de las desviaciones al cubo ponderadas es Σ ni·(Xi - Media)^3 = -85,68 y la desviación típica es S_X = 1,92. Calcule el índice de asimetría de Fisher (A_F):",
    "opciones": ["-0,30", "+0,30", "-1,12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de n = 40 sujetos evaluados en una variable X, se obtiene Σ ni·(Xi - Media)^3 = 201,69 y una desviación típica S_X = 2,28. Calcule el índice de asimetría de Fisher:",
    "opciones": ["+0,43", "-0,43", "+2,21"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 50 participantes, la desviación típica es S_X = 2 y la suma de las desviaciones al cubo respecto a la media es Σ (Xi - Media)^3 = 600. Calcule el índice de asimetría de Fisher (A_F):",
    "opciones": ["+1,50", "+6,00", "+3,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las 5 observaciones: 1, 2, 3, 4 y 10 (Media = 4, S_X = 3,16), sabiendo que Σ (Xi - Media)^3 = 180, calcule el índice de asimetría de Fisher:",
    "opciones": ["+1,14", "+3,60", "+0,57"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución con n = 100 sujetos y desviación típica S_X = 3, se conoce que Σ ni·(Xi - Media)^3 = -1.350. Calcule el coeficiente de asimetría de Fisher:",
    "opciones": ["-0,50", "-4,50", "+0,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 40 estudiantes, se conoce que Σ ni·(Xi - Media)^4 = 1.538,44 y la desviación típica es S_X = 1,92. Calcule el coeficiente de curtosis (Cr):",
    "opciones": ["-0,17", "+2,83", "+0,17"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para una distribución de n = 40 sujetos con desviación típica S_X = 2,28, se obtiene Σ ni·(Xi - Media)^4 = 2.507,65. Calcule el coeficiente de curtosis (Cr):",
    "opciones": ["-0,68", "+2,32", "+0,68"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de n = 50 observaciones con desviación típica S_X = 2, se calcula que Σ (Xi - Media)^4 = 3.200. Calcule el valor del índice de curtosis (Cr):",
    "opciones": ["+1,00", "+4,00", "-1,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de n = 100 sujetos con varianza S_X^2 = 9, se obtiene Σ ni·(Xi - Media)^4 = 16.200. Calcule el coeficiente de curtosis (Cr):",
    "opciones": ["-1,00", "+2,00", "+1,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una muestra de n = 20 participantes la desviación típica es S_X = 3 y Σ (Xi - Media)^4 = 4.860, ¿cuánto vale el coeficiente de curtosis (Cr)?",
    "opciones": ["0,00", "+3,00", "-3,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Para construir un diagrama de caja (boxplot) de una distribución donde Q1 = 5,5 y Q3 = 15,5, calcule el límite superior teórico (LS = Q3 + 1,5·AI):",
    "opciones": ["30,5", "25,5", "45,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Con los datos de un grupo donde Q1 = 5,5 y Q3 = 15,5, calcule el límite inferior teórico del diagrama de caja (LI = Q1 - 1,5·AI):",
    "opciones": ["-9,5", "-4,5", "0,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una escala de flexibilidad psicológica se obtienen los cuartiles Q1 = 4 y Q3 = 7. Calcule el límite superior para la detección de valores atípicos leves:",
    "opciones": ["11,5", "10,0", "16,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Con los mismos cuartiles Q1 = 4 y Q3 = 7, calcule el límite inferior para la detección de valores atípicos leves:",
    "opciones": ["-0,5", "1,0", "-5,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de datos, el percentil 25 es 20 y el percentil 75 es 36. ¿A partir de qué valor superior una observación se considerará un caso atípico extremo (Q3 + 3·AI)?",
    "opciones": ["84", "60", "52"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dada una distribución con Q1 = 22 y Q3 = 30, determine el intervalo exacto fuera del cual cualquier puntuación se clasifica como valor atípico leve (LI y LS):",
    "opciones": ["[10, 42]", "[14, 38]", "[-2, 54]"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de pacientes, Q1 = 40 y Q3 = 60. Si el valor mínimo observado en la muestra es 15 y el máximo es 95, determine cuáles de estos dos valores son atípicos según el criterio de 1,5·AI:",
    "opciones": ["Solo el 95 es atípico (LS = 90), mientras que el 15 está dentro del límite inferior (LI = 10)", "Tanto el 15 como el 95 son atípicos", "Ninguno de los dos es atípico"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 40 sujetos la media es 50. Si un alumno obtiene una puntuación directa X = 55, ¿cuál es su puntuación diferencial (xi)?",
    "opciones": ["+5", "-5", "+1,10"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un test de hábitos de estudio con 5 alumnos, las puntuaciones directas son: 2, 8, 12, 3 y 1. Calcule la puntuación diferencial del alumno que obtuvo un 3:",
    "opciones": ["-2,2", "+2,2", "-0,53"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una distribución de puntuaciones la media es 64 y un sujeto presenta una puntuación diferencial de xi = -11,5, ¿cuál fue su puntuación directa X?",
    "opciones": ["52,5", "75,5", "-52,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas 4 puntuaciones diferenciales de una muestra de 5 sujetos: -4, -2, +1 y +5, ¿cuánto vale obligatoriamente la quinta puntuación diferencial?",
    "opciones": ["0", "+2", "-2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un adolescente obtiene una puntuación directa X = 100 en una escala donde la media es 120 y la desviación típica es 10. Calcule su puntuación típica (z):",
    "opciones": ["-2,0", "+2,0", "-0,2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una prueba de agudeza visual con media = 11 y desviación típica = 4,93, un sujeto obtiene X = 6. Calcule su puntuación típica z:",
    "opciones": ["-1,01", "+1,01", "-5,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un test de hábitos de estudio donde la media es 5,2 y la desviación típica es 4,17, un alumno obtiene X = 3. Calcule su puntuación típica z:",
    "opciones": ["-0,53", "+0,53", "-2,20"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un examen de Psicología con media = 6,5 y varianza = 2,25, una estudiante saca un 8,75. ¿Cuál es su puntuación típica z?",
    "opciones": ["+1,50", "+1,00", "+2,25"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un sujeto obtiene una puntuación típica z = +2,0 en una prueba cuya media es 10 y cuya varianza es 9. Calcule su puntuación directa X:",
    "opciones": ["16", "28", "12"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un test de personalidad con media = 45 y desviación típica = 6, una participante obtiene una puntuación típica z = -1,5. ¿Cuál fue su puntuación directa X?",
    "opciones": ["36", "54", "43,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si un estudiante tiene una puntuación directa X = 82 que equivale a una puntuación típica z = +1,5 en un grupo cuya desviación típica es 8, calcule la media del grupo:",
    "opciones": ["70", "94", "74"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución con media = 50, un sujeto con puntuación directa X = 38 presenta una puntuación típica z = -2,4. Calcule el valor de la desviación típica (S_X):",
    "opciones": ["5,0", "25,0", "12,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un aspirante obtiene X = 75 en Razonamiento Verbal (Media = 60, S_X = 10) y X = 48 en Razonamiento Numérico (Media = 40, S_X = 4). Calcule sus puntuaciones típicas z en ambas pruebas respectivamente:",
    "opciones": ["z = +1,5 en Verbal y z = +2,0 en Numérico", "z = +2,0 en Verbal y z = +1,5 en Numérico", "z = +15 en Verbal y z = +8 en Numérico"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si a las puntuaciones típicas z de una muestra se les aplica la transformación T = 10z + 50, ¿qué puntuación T corresponde a un sujeto cuya puntuación directa es X = 28 en un test con media = 40 y desviación típica = 8?",
    "opciones": ["35", "65", "38"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una escala derivada CI con media = 100 y desviación típica = 15 (CI = 15z + 100), ¿qué puntuación CI obtiene un sujeto que en el test original sacó X = 46 siendo la media 38 y la varianza 16?",
    "opciones": ["130", "115", "70"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de 5 vendedores, las puntuaciones en fluidez verbal son: 10, 50, 50, 60 y 20 (Media = 38, S_X = 19,39). Calcule la puntuación típica z del vendedor que obtuvo 20:",
    "opciones": ["-0,93", "+0,93", "-18,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una muestra de 30 alumnos, la media de una prueba es 25 y la cuasivarianza es 16,55 (lo que corresponde a una varianza muestral S_X^2 = 16). Calcule la puntuación típica z de un alumno que obtuvo X = 31:",
    "opciones": ["+1,50", "+1,47", "+6,00"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Dadas las 4 observaciones de una muestra: 6, 8, 10 y 12, calcule simultáneamente la varianza muestral y la cuasivarianza muestral:",
    "opciones": ["Varianza = 5,00 y Cuasivarianza = 6,67", "Varianza = 6,67 y Cuasivarianza = 5,00", "Varianza = 2,24 y Cuasivarianza = 2,58"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución simétrica normal con media = 100 y varianza = 225, ¿entre qué dos puntuaciones directas se encuentra aproximadamente el 68% central de los sujetos (Media ± 1·S_X)?",
    "opciones": ["Entre 85 y 115", "Entre 70 y 130", "Entre 0 y 225"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si en una distribución normal el 95% central de los datos (Media ± 2·S_X) se sitúa entre las puntuaciones 40 y 80, ¿cuánto valen la media y la varianza?",
    "opciones": ["Media = 60 y Varianza = 100", "Media = 60 y Varianza = 10", "Media = 60 y Varianza = 400"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En una distribución con n = 10 sujetos, se conoce que Σ Xi = 150 y Σ Xi^2 = 2.410. Calcule el coeficiente de variación (CV):",
    "opciones": ["26,67%", "106,67%", "16,00%"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Un grupo de 20 pacientes tiene una puntuación total Σ Xi = 400 y Σ Xi^2 = 8.720. Calcule la desviación típica muestral (S_X):",
    "opciones": ["6,00", "36,00", "6,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "Si una variable X tiene media = 15, moda = 12 y varianza = 9, y aplicamos la transformación Y = 2X + 10, calcule el índice de asimetría de Pearson de la nueva variable Y:",
    "opciones": ["+1,00", "+2,00", "+0,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - problemas",
    "pregunta": "En un grupo de 50 sujetos, la media es 40, la mediana es 38, la moda es 35 y la desviación típica es 10. Calcule el índice de asimetría de Pearson (Ap):",
    "opciones": ["+0,50", "+0,20", "-0,50"],
    "correcta": 0
  }
  ,{
    "tema": "Unidad 2 - repaso",
    "pregunta": "Dadas las puntuaciones directas: 2, 4, 6, 8 y 10, ¿cuál es el valor de la media aritmética?",
    "opciones": ["5,0", "6,0", "6,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la muestra [2, 4, 6, 8, 10], la suma de las desviaciones de todas las puntuaciones respecto a su media aritmética es:",
    "opciones": ["0", "10", "30"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una variable X tiene una media de 14 y se aplica la transformación lineal Y = 2X + 5, la media de la nueva variable Y es:",
    "opciones": ["28", "33", "19"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si la media en un test de razonamiento es 20 y a cada sujeto se le aplica la transformación Y = 0,5X - 3, la nueva media obtenida es:",
    "opciones": ["7", "10", "17"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Un grupo de 20 estudiantes tiene una nota media de 6, y otro grupo de 30 estudiantes tiene una nota media de 8. La media aritmética ponderada de la muestra total combinada es:",
    "opciones": ["7,0", "7,2", "7,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Se tienen tres subgrupos: n1 = 10 con media = 5; n2 = 20 con media = 4; n3 = 10 con media = 7. ¿Cuál es la media del conjunto total?",
    "opciones": ["5,0", "5,33", "5,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una tabla de frecuencias con datos sin agrupar se registran las parejas (Xi; ni): (2; 3), (5; 4) y (8; 3). La media aritmética es:",
    "opciones": ["4,5", "5,0", "5,2"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Disponemos de las frecuencias relativas simples pi: para X=10, p=0,2; para X=20, p=0,5; y para X=30, p=0,3. La media aritmética es:",
    "opciones": ["20", "21", "22"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una distribución de frecuencias solo muestra la columna de frecuencias absolutas acumuladas (na), ¿qué paso previo es imprescindible para calcular la media?",
    "opciones": ["Dividir na entre n", "Obtener las frecuencias absolutas simples (ni) restando cada acumulada de la anterior", "Calcular directamente la semisuma de los extremos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si las frecuencias acumuladas en cuatro intervalos son: na1 = 12, na2 = 28, na3 = 45 y na4 = 50, la frecuencia absoluta simple del tercer intervalo (n3) es:",
    "opciones": ["17", "28", "45"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para un intervalo de edad delimitado por los valores aparentes 25 - 29, ¿cuál es su punto medio (Xi) para el cálculo de la media?",
    "opciones": ["26,5", "27,0", "27,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para el intervalo 10 - 14, cuyos límites exactos son 9,5 y 14,5, su punto medio coincide con:",
    "opciones": ["(10 + 14) / 2 = 12", "(9,5 + 14,5) / 2 = 12", "Ambas fórmulas arrojan exactamente el mismo resultado"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si se resta una constante c a todas las observaciones de una muestra con media 15, la nueva media aritmética es:",
    "opciones": ["15 - c", "15 / c", "15"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si la suma de las puntuaciones de 25 sujetos es 175, la media aritmética de esa muestra es:",
    "opciones": ["6", "7", "8"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Qué propiedad geométrica o física define a la media aritmética?",
    "opciones": ["Divide el polígono de frecuencias en dos áreas exactamente iguales", "Es el centro de gravedad donde la suma de momentos o desviaciones se anula", "Representa la máxima ordenada del histograma"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Dada la muestra [1, 2, 3, 4, 5], la suma de los cuadrados de las desviaciones respecto a la media (3) es: (1-3)^2 + (2-3)^2 + (3-3)^2 + (4-3)^2 + (5-3)^2 = 10. Si calculamos dicha suma respecto a cualquier otro valor (por ejemplo 2), el resultado obtenido será:",
    "opciones": ["Menor que 10", "Exactamente 10", "Mayor que 10, pues respecto a la media la suma de cuadrados es mínima"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si multiplicamos todos los valores de una variable por la constante 0, la media aritmética resultante será:",
    "opciones": ["0", "Indeterminada", "La misma que antes"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si sumamos 3 puntos a 5 sujetos y restamos 3 puntos a los otros 5 sujetos de una muestra de 10 alumnos, la media aritmética global:",
    "opciones": ["Aumenta en 3", "Permanece inalterada", "Disminuye en 3"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Es posible calcular la media aritmética si el primer intervalo de una tabla es 'Menor de 18 años' y el último es 'Mayor de 65 años'?",
    "opciones": ["Sí, sustituyendo los intervalos abiertos por la moda", "No, porque no es posible determinar la marca de clase o punto medio de intervalos abiertos", "Sí, siempre que conozcamos el número total de sujetos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si la media de un test es 50 y la puntuación de un sujeto es 58, su puntuación diferencial (x = X - Media) es:",
    "opciones": ["+8", "-8", "1,16"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para los valores no agrupados: 12, 15, 11, 19, 14, 18, 20, ¿cuál es la mediana?",
    "opciones": ["14", "15", "16"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una muestra con un número par de observaciones: 4, 7, 9, 12, 16, 20, la mediana es:",
    "opciones": ["9", "10,5", "12"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si tenemos los datos: 2, 3, 3, 4, 5, 8, 9, 10, ¿cuál es la mediana?",
    "opciones": ["4,0", "4,5", "5,0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para calcular la mediana con datos agrupados en intervalos en una muestra de n = 60 sujetos, el valor de búsqueda para localizar el intervalo crítico es:",
    "opciones": ["15", "30", "45"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una tabla ordenada de menor a mayor, con n = 40 y frecuencias acumuladas: na1 = 8, na2 = 18, na3 = 31, na4 = 40, ¿en qué intervalo se encuentra la mediana (n/2 = 20)?",
    "opciones": ["En el segundo intervalo", "En el tercer intervalo, por ser el primero con na mayor o igual a 20", "En el cuarto intervalo"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Se tiene una muestra de n = 50 sujetos. El intervalo crítico de la mediana tiene límites exactos [19,5 - 24,5], frecuencia absoluta nc = 10 y frecuencia acumulada inferior nd = 20. Sabiendo que I = 5, la mediana es:",
    "opciones": ["21,5", "22,0", "22,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Un intervalo crítico para la mediana presenta: Li = 10,5, n = 80, nd = 32, nc = 16 e I = 3. ¿Cuál es el valor exacto de la mediana?",
    "opciones": ["11,5", "12,0", "12,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si al calcular la mediana con datos agrupados n/2 coincide exactamente con la frecuencia acumulada del intervalo inferior (n/2 - nd = 0), la fórmula indica que la mediana es:",
    "opciones": ["El punto medio del intervalo crítico", "Exactamente el límite inferior exacto (Li) del intervalo crítico", "0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una tabla con un intervalo abierto superior 'X ≥ 50', ¿se puede calcular la mediana si n = 80 y la frecuencia acumulada del intervalo anterior a este es na = 55?",
    "opciones": ["No, nunca se puede calcular si hay algún intervalo abierto en la tabla", "Sí, porque el intervalo crítico (n/2 = 40) cae en un intervalo cerrado y no en el abierto", "Sí, asignando amplitud 10 al intervalo abierto"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una tabla donde el intervalo abierto superior es 'X ≥ 68' con na = 60, y el intervalo anterior tiene na = 25 sobre un total de n = 60. ¿Se puede calcular la mediana?",
    "opciones": ["Sí, da exactamente 68", "No, porque n/2 = 30 cae dentro del intervalo abierto y se desconoce su amplitud (I)", "Sí, tomando como amplitud la del intervalo precedente"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Por qué en el numerador de la fórmula de la mediana y de los percentiles (n/2 - nd) nunca puede resultar un número negativo si el procedimiento es correcto?",
    "opciones": ["Porque nd es la frecuencia acumulada hasta el intervalo anterior y siempre es menor o igual al valor acumulado de búsqueda", "Porque la fórmula incluye un valor absoluto implícito", "Porque nd siempre vale cero"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si a todas las puntuaciones de una distribución cuya mediana es 24 se les resta 4 puntos, la nueva mediana será:",
    "opciones": ["20", "24", "28"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si todas las puntuaciones de una distribución con mediana 15 se multiplican por 3, la nueva mediana es:",
    "opciones": ["15", "30", "45"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la distribución de tiempos de reacción: 180, 190, 200, 210, 950 ms, ¿cuál es el valor de la mediana?",
    "opciones": ["200 ms", "346 ms", "210 ms"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la distribución de tiempos de reacción [180, 190, 200, 210, 950 ms], si el valor extremo 950 se sustituye por 1.500 ms, ¿qué le ocurre a la mediana?",
    "opciones": ["Aumenta considerablemente", "Permanece exactamente en 200 ms", "Disminuye"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Qué estadístico de tendencia central representa el percentil 50 (P50)?",
    "opciones": ["La media", "La mediana", "La moda"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Cuál es el punto de corte que divide un polígono o histograma de frecuencias en dos partes de superficie idéntica?",
    "opciones": ["La mediana", "La media", "La moda"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si la mediana de una variable ordinal toma el valor 'Notable', ¿podemos calcular válidamente la media aritmética?",
    "opciones": ["Sí, asignando un 8 numérico a Notable", "No, porque la media no está definida para escalas ordinales", "Sí, si la muestra es grande"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una muestra de 10 datos, 5 sujetos obtienen un 3 y 5 sujetos obtienen un 7. La mediana es:",
    "opciones": ["3", "5", "7"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si en la fórmula de la mediana los datos son: Li = 4,5; n = 30; nd = 12; nc = 6; I = 2, el valor de la mediana es:",
    "opciones": ["5,0", "5,5", "6,0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para calcular el percentil 25 (P25) en una muestra de n = 80 casos, el valor acumulado inicial de búsqueda (k · n / 100) es:",
    "opciones": ["20", "25", "40"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una muestra de n = 120 sujetos, el valor acumulado de búsqueda para hallar el percentil 75 (P75) es:",
    "opciones": ["75", "90", "100"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una persona obtiene una puntuación directa correspondiente al Percentil 65 en un test de aptitud espacial, podemos concluir que:",
    "opciones": ["Ha fallado el 65% de los ítems", "Deja por debajo de su puntuación al 65% de los sujetos de su grupo", "Deja por encima de sí al 65% de los sujetos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución con n = 100, para calcular el P30 el intervalo crítico tiene Li = 20,5, nd = 22, nc = 16 e I = 4. ¿Cuál es el percentil 30?",
    "opciones": ["21,5", "22,5", "23,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución continua con n = 200, ¿cuántos casos se sitúan teóricamente entre el percentil 20 y el percentil 70?",
    "opciones": ["50 casos", "100 casos", "140 casos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "El primer cuartil (Q1) equivale siempre exactamente al:",
    "opciones": ["Percentil 10", "Percentil 25", "Percentil 50"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "El tercer cuartil (Q3) deja por encima de sí al:",
    "opciones": ["25% de los casos", "75% de los casos", "50% de los casos"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "El cuarto decil (D4) equivale formalmente al:",
    "opciones": ["Percentil 4", "Percentil 40", "Cuartil 2"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si el decil 8 (D8) de una prueba de memoria es 38 puntos, el porcentaje de participantes que superan los 38 puntos es:",
    "opciones": ["80%", "20%", "8%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si nos dan una puntuación directa X = 20 y queremos saber a qué percentil k corresponde, ¿qué fórmula debemos aplicar?",
    "opciones": ["La fórmula directa de Pk sustituyendo k por 20", "La fórmula donde k está despejada: k = (100 / n) · [nd + ((X - Li) · nc / I)]", "La media dividida entre la varianza multiplicada por 100"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En un intervalo [16 - 20] con límites exactos [15,5 - 20,5], I = 5, nc = 4, nd = 33 y n = 40. Para la puntuación X = 20, el cálculo da k = 91,5. Siguiendo la regla de redondeo oficial de la UNED, a X = 20 le corresponde el percentil:",
    "opciones": ["P91", "P92", "P91,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Según el criterio de redondeo para percentiles en los manuales de la UNED, si el valor de k resulta 74,4, el percentil asignado es:",
    "opciones": ["P74", "P75", "P74,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una puntuación coincide exactamente con el límite exacto superior de un intervalo y el límite exacto inferior del siguiente:",
    "opciones": ["No se puede calcular su percentil", "Se puede utilizar cualquiera de los dos intervalos como intervalo crítico y el resultado es idéntico", "Es obligatorio descartar la observación"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para calcular percentiles con pocos datos sin agrupar (por ejemplo: 2, 3, 4, 5, 6, 7, 9 con n = 7), ¿qué amplitud (I) se asume para cada valor entero?",
    "opciones": ["0", "1", "0,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si para el valor entero 6 sus límites exactos son 5,5 y 6,5, la amplitud es:",
    "opciones": ["6,5 - 5,5 = 1", "6,5 + 5,5 = 12", "0,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución con n = 150 y frecuencias acumuladas para los intervalos [1-2]: 10, [3-4]: 40, [5-6]: 90, [7-8]: 130, [9-10]: 150. Para el Percentil 30, k·n/100 = 45. El intervalo crítico es:",
    "opciones": ["[3 - 4]", "[5 - 6]", "[7 - 8]"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución con n = 150 y frecuencias acumuladas [1-2]: 10, [3-4]: 40, [5-6]: 90, [7-8]: 130, [9-10]: 150, tomando para el P30 los datos Li = 4,5; k·n/100 = 45; nd = 40; nc = 50 e I = 2, el valor del P30 es:",
    "opciones": ["4,6", "4,7", "5,1"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si en una muestra de n = 50 el percentil 40 tiene un valor de búsqueda kn/100 = 20, con Li = 9,5, nd = 15, nc = 10 e I = 3, el P40 vale:",
    "opciones": ["10,5", "11,0", "11,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "El rango intercuartílico (RQ = Q3 - Q1) en una distribución con Q1 = 18 y Q3 = 42 es igual a:",
    "opciones": ["12", "24", "60"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para una distribución con Q1 = 18 y Q3 = 42, la desviación cuartílica o rango semi-intercuartílico ((Q3 - Q1)/2) es:",
    "opciones": ["12", "24", "30"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la muestra de respuestas: 'Rojo', 'Azul', 'Rojo', 'Verde', 'Rojo', 'Azul', la moda es:",
    "opciones": ["Azul", "Rojo", "Verde"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la serie de puntuaciones: 2, 3, 5, 6, 8, 9, ¿cuál es la moda?",
    "opciones": ["5,5", "No existe moda (distribución amodal)", "2"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la serie de datos: 3, 3, 4, 5, 6, 6, 7, 8, las modas son:",
    "opciones": ["Solo el 3", "3 y 6 (distribución bimodal)", "No tiene moda"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una distribución está agrupada en intervalos de igual amplitud y las frecuencias son: [10-14]: 4; [15-19]: 15; [20-24]: 8; [25-29]: 3, ¿cuál es la moda aproximada?",
    "opciones": ["15 (el límite inferior)", "17 (el punto medio del intervalo modal)", "19 (el límite superior)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la distribución de frecuencias [1-5]: 6; [6-10]: 14; [11-15]: 14; [16-20]: 5, los dos intervalos modales son adyacentes ([6-10] y [11-15]). En este caso, la moda se calcula como:",
    "opciones": ["El punto medio global entre ambos o el límite común (10,5)", "No tiene moda", "14"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si los intervalos de una tabla tienen diferente amplitud, el intervalo modal no es necesariamente el de mayor frecuencia absoluta, sino el de mayor:",
    "opciones": ["Frecuencia relativa acumulada", "Densidad de frecuencia (ni / I)", "Punto medio"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "El intervalo A tiene ni = 20 y amplitud I = 5 (densidad = 4). El intervalo B tiene ni = 15 y amplitud I = 2 (densidad = 7,5). ¿En qué intervalo se sitúa la moda?",
    "opciones": ["En el intervalo A por tener mayor ni", "En el intervalo B por presentar mayor densidad de frecuencia", "En ambos simultáneamente"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Cuál es el único índice de tendencia central que se puede calcular en variables con nivel de medida nominal?",
    "opciones": ["La media", "La mediana", "La moda"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución asimétrica positiva (con cola hacia la derecha), el orden característico de las medidas suele ser:",
    "opciones": ["Media > Mediana > Moda", "Moda > Mediana > Media", "Mediana > Media > Moda"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución asimétrica negativa (con cola hacia la izquierda), el orden característico de las medidas suele ser:",
    "opciones": ["Media < Mediana < Moda", "Media > Mediana > Moda", "Moda < Mediana < Media"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución unimodal y perfectamente simétrica se verifica que:",
    "opciones": ["Media = Mediana = Moda", "Media > Mediana > Moda", "Media < Mediana < Moda"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si en un informe estadístico se indica que Media = 45 y Mediana = 32, ¿qué forma de distribución cabe esperar razonablemente?",
    "opciones": ["Asimetría positiva", "Asimetría negativa", "Distribución normal simétrica"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si en un examen muy difícil la mayoría de los alumnos obtiene puntuaciones muy bajas y solo unos pocos obtienen notas altas, la distribución presentará:",
    "opciones": ["Asimetría positiva", "Asimetría negativa", "Simetría perfecta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En un examen extraordinariamente sencillo donde casi todos los estudiantes obtienen calificaciones altas, la distribución presentará:",
    "opciones": ["Asimetría negativa", "Asimetría positiva", "Forma bimodal sin sesgo"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una distribución salarial en una empresa tiene Media = 3.500 € y Mediana = 1.400 €, ¿cuál es el índice más adecuado para reflejar el salario típico?",
    "opciones": ["La media aritmética", "La mediana, al no verse afectada por los sueldos atípicos de la directiva", "El percentil 90"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Cuál de los siguientes índices es más sensible a valores extremos o 'outliers'?",
    "opciones": ["La mediana", "La media aritmética", "La moda"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si a todas las puntuaciones de un conjunto se les suma la constante 10, ¿qué ocurre con la moda?",
    "opciones": ["Permanece igual", "Aumenta en 10", "Se multiplica por 10"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si a todas las puntuaciones se las multiplica por 4, la nueva moda será:",
    "opciones": ["La moda original dividida entre 4", "4 veces la moda original", "La moda original"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Una variable cuantitativa discreta toma los valores 1, 2, 3 con frecuencias 10, 20, 10. La media, mediana y moda son respectivamente:",
    "opciones": ["Media = 2, Mediana = 2, Moda = 2", "Media = 2, Mediana = 20, Moda = 2", "Media = 1,5, Mediana = 2, Moda = 3"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Se puede calcular la moda en una distribución con intervalos abiertos en los extremos?",
    "opciones": ["No, en ningún caso", "Sí, siempre que el intervalo modal no coincida con el intervalo abierto", "Solo si la variable es nominal"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Dadas las frecuencias acumuladas na: [0-9]: 5; [10-19]: 15; [20-29]: 30; [30-39]: 40. ¿Cuál es la frecuencia absoluta (ni) del intervalo [20-29]?",
    "opciones": ["15", "30", "45"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Dadas las frecuencias acumuladas na: [0-9]: 5; [10-19]: 15; [20-29]: 30; [30-39]: 40, ¿cuál es el tamaño muestral total (n)?",
    "opciones": ["30", "40", "90"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Dadas las frecuencias acumuladas na: [0-9]: 5; [10-19]: 15; [20-29]: 30; [30-39]: 40 (con n = 40), ¿en qué intervalo cae la mediana (n/2 = 20)?",
    "opciones": ["[10 - 19]", "[20 - 29]", "[30 - 39]"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para calcular la mediana en el intervalo [20 - 29] (límites exactos 19,5 - 29,5; I = 10; nd = 15; nc = 15; n = 40), el valor resultante de Md es:",
    "opciones": ["22,83", "23,33", "24,50"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una muestra de n = 40 sujetos, para calcular el primer cuartil Q1 (k = 25), el caso acumulado de búsqueda (k·n/100) es:",
    "opciones": ["10", "15", "25"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución con frecuencias acumuladas na1 = 5 (intervalo [0-9]) y na2 = 15 (intervalo [10-19]) sobre n = 40, dado que para Q1 el caso acumulado de búsqueda es 10, ¿en qué intervalo se encuentra Q1?",
    "opciones": ["[0 - 9]", "[10 - 19]", "[20 - 29]"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para el intervalo [10 - 19] de Q1 (Li = 9,5; I = 10; nd = 5; nc = 10; kn/100 = 10), ¿cuál es el valor exacto de Q1?",
    "opciones": ["14,5", "15,0", "15,5"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una distribución con n = 40, para hallar el tercer cuartil Q3 (k = 75), el caso de búsqueda es kn/100 = 30. Si la frecuencia acumulada na del intervalo [20-29] es exactamente 30, el valor de Q3 coincide con:",
    "opciones": ["El punto medio del intervalo", "El límite exacto superior del intervalo: 29,5", "35,0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si en una muestra el primer cuartil es Q1 = 14,5 y el tercer cuartil es Q3 = 29,5, el recorrido intercuartílico (Q3 - Q1) es:",
    "opciones": ["14,5", "15,0", "15,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Para una distribución con Q1 = 14,5 y Q3 = 29,5, la desviación cuartílica ((Q3 - Q1) / 2) es:",
    "opciones": ["7,5", "15,0", "22,0"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En un estudio, las puntuaciones son: 4, 4, 4, 8, 8, 8. La media aritmética es:",
    "opciones": ["4", "6", "8"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la muestra [4, 4, 4, 8, 8, 8], la distribución es:",
    "opciones": ["Unimodal con moda 6", "Bimodal con modas 4 y 8", "Amodal"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En la muestra [4, 4, 4, 8, 8, 8], la mediana es:",
    "opciones": ["4", "6", "8"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si una distribución acumulada se construye de arriba hacia abajo (orden descendente de X), ¿desde dónde deben acumularse las frecuencias para calcular correctamente los percentiles?",
    "opciones": ["Desde el valor más alto hacia el más bajo", "Siempre desde el valor más bajo de X hasta el más alto", "Da exactamente igual"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si a una variable con media 100 se le resta 100 a cada puntuación y luego el resultado se divide entre 10, la nueva media aritmética es:",
    "opciones": ["0", "1", "10"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "¿Cuál es la media aritmética de una distribución compuesta exclusivamente por puntuaciones diferenciales (x = X - Media)?",
    "opciones": ["0", "1", "La varianza"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En un test de 50 preguntas, la nota media es 25. Si cada acierto vale 2 puntos y se otorgan 5 puntos adicionales a todos los alumnos (Y = 2X + 5), la nueva media es:",
    "opciones": ["50", "55", "60"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si dos sujetos pertenecen a grupos distintos y ambos obtienen una puntuación que se ubica en el Percentil 85 de su respectivo grupo, podemos afirmar que:",
    "opciones": ["Ambos tienen la misma puntuación directa", "Ambos ocupan exactamente la misma posición relativa dentro de sus respectivos grupos", "El sujeto del grupo con mayor media acertó más preguntas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "Si el recorrido intercuartílico contiene al 50% central de los datos, ¿qué porcentaje de datos queda por fuera de dicho intervalo?",
    "opciones": ["El 25% por debajo y el 25% por encima (50% en total)", "El 50% por debajo", "Ninguno"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2 - repaso",
    "pregunta": "En una muestra de n = 50 sujetos con media = 30, si sumamos una puntuación atípica extrema de 200 (n = 51), la nueva media:",
    "opciones": ["Permanece prácticamente inalterada", "Pasa a ser (50 · 30 + 200) / 51 = 1.700 / 51 = 33,33", "Baja a 25"],
    "correcta": 1
  },

  // ================= UNIDAD 3 - REPASO =================
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué relación existe conceptualmente entre los términos 'dispersión' y 'variabilidad' en el análisis de datos?",
    "opciones": [
      "Son términos formalmente equivalentes y pueden emplearse indistintamente",
      "La dispersión solo se aplica a variables cualitativas y la variabilidad a cuantitativas",
      "La variabilidad mide la posición central y la dispersión mide el apuntamiento"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un conjunto de observaciones presenta una dispersión igual a cero, significa que:",
    "opciones": [
      "La media de la variable es igual a cero",
      "Todas las observaciones tienen exactamente el mismo valor",
      "La distribución tiene asimetría positiva extrema"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuál de los siguientes estadísticos es una medida de variabilidad relativa y carece de unidades de medida?",
    "opciones": [
      "La desviación típica",
      "La varianza",
      "El coeficiente de variación"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Una distribución con baja variabilidad se caracteriza por ser:",
    "opciones": [
      "Homogénea, con valores muy concentrados en torno al centro",
      "Heterogénea, con valores muy distantes entre sí",
      "Bimodal y platicúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Cuando una muestra es muy heterogénea y la dispersión es muy elevada, la media aritmética:",
    "opciones": [
      "Pasa a coincidir necesariamente con la moda",
      "Pierde representatividad como resumen de la tendencia central",
      "Se hace numéricamente igual a cero"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuáles de las siguientes medidas de variabilidad se calculan a partir de distancias respecto a una medida de tendencia central?",
    "opciones": [
      "La varianza y la desviación típica",
      "La amplitud total y la amplitud intercuartil",
      "El rango y el percentil 90"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuáles de las siguientes medidas de dispersión NO se apoyan en una medida de tendencia central para su formulación?",
    "opciones": [
      "La desviación media y la varianza",
      "La amplitud total y la amplitud intercuartil",
      "La cuasivarianza y el coeficiente de variación"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una escala de intervalos de valores enteros donde el intervalo inferior es 70-72 y el superior es 79-81, la amplitud total calculada mediante límites exactos es:",
    "opciones": [
      "81 - 70 = 11",
      "81,5 - 69,5 = 12",
      "81,5 - 70,5 = 11"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las observaciones no agrupadas: 122, 130, 124, 123, 135, la amplitud total o rango vale:",
    "opciones": [
      "13",
      "14",
      "135"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una investigación sobre tiempo de respuesta los límites exactos van de 10,5 a 45,5 ms, la amplitud total es:",
    "opciones": [
      "35 ms",
      "35,5 ms",
      "36 ms"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La principal desventaja del rango o amplitud total es que:",
    "opciones": [
      "Es muy sensible a los dos valores extremos y no informa sobre la estructura interna de los datos",
      "Requiere conocer obligatoriamente la mediana",
      "Siempre toma valores inferiores a la desviación típica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La amplitud intercuartil (AI) se obtiene restando:",
    "opciones": [
      "P75 - P25 (es decir, Q3 - Q1)",
      "P90 - P10",
      "Media - Mediana"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué proporción o porcentaje central de observaciones queda comprendido en el intervalo intercuartílico?",
    "opciones": [
      "El 25% de los datos",
      "El 50% de los datos",
      "El 75% de los datos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un test de razonamiento abstracto Q1 = 4 y Q3 = 7, la amplitud intercuartil vale:",
    "opciones": [
      "11",
      "3",
      "5,5"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución presenta valores acumulados con pa(19-24) = 0,25 y pa(31-36) = 0,75, tomando los límites superiores exactos 24,5 y 36,5, la amplitud intercuartil es:",
    "opciones": [
      "36,5 - 24,5 = 12",
      "36 - 19 = 17",
      "31 - 24 = 7"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué la amplitud intercuartil es preferible al rango tradicional en distribuciones con sesgo o valores atípicos?",
    "opciones": [
      "Porque elimina el 25% inferior y el 25% superior, siendo resistente a valores extremos",
      "Porque siempre resulta idéntica a la desviación típica",
      "Porque permite calcularse en variables nominales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La suma simple de todas las diferencias de las puntuaciones respecto a la media aritmética, Σ (Xi - Media), siempre es igual a:",
    "opciones": [
      "0",
      "1",
      "n · Media"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Para evitar que la suma de desviaciones se anule por compensación de signos positivos y negativos, la desviación media (DM):",
    "opciones": [
      "Toma el valor absoluto de cada una de las diferencias antes de promediarlas",
      "Multiplica las desviaciones por n",
      "Resta la mediana en lugar de la media"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las puntuaciones directas: 122, 130, 124, 123 y 135 (media = 126,8), la desviación media es:",
    "opciones": [
      "4,56",
      "22,8",
      "0"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si las puntuaciones de un sujeto son 4 y 8 (media = 6), ¿cuánto vale la desviación media?",
    "opciones": [
      "0",
      "2",
      "4"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué en la estadística aplicada actual se utiliza preferentemente la varianza en lugar de la desviación media?",
    "opciones": [
      "Porque la función cuadrática tiene propiedades matemáticas y operativas mucho más tratables que el valor absoluto",
      "Porque la desviación media solo admite números enteros",
      "Porque la varianza siempre es un número menor que la desviación media"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La definición formal de la varianza muestral (S_X^2) es:",
    "opciones": [
      "El promedio de las desviaciones absolutas respecto a la mediana",
      "El promedio de los cuadrados de las desviaciones de las puntuaciones respecto a la media",
      "La raíz cuadrada de las puntuaciones directas elevadas al cuadrado"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula abreviada de cálculo de la varianza para datos sin agrupar es:",
    "opciones": [
      "S_X^2 = (Σ Xi^2 / n) - (Media)^2",
      "S_X^2 = (Σ Xi / n)^2 - Media^2",
      "S_X^2 = Σ (Xi - Media) / n"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las 5 puntuaciones: 5, 13, 4, 15, 3. La media es 8 y Σ Xi^2 = 444. ¿Cuál es su varianza?",
    "opciones": [
      "24,8",
      "88,8",
      "4,98"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Para las 5 puntuaciones [5, 13, 4, 15, 3] cuya varianza es 24,8, la desviación típica muestral es:",
    "opciones": [
      "4,98",
      "6,15",
      "2,23"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Para las notas: 5,7; 8,4; 6,0; 6,1; 8,6. Sabiendo que Σ Yi = 34,8 (media = 6,96) y Σ Yi^2 = 250,22, la varianza es:",
    "opciones": [
      "1,60",
      "2,44",
      "1,26"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué valor adquiere la desviación típica si todos los sujetos obtienen la misma nota de 7 en una evaluación?",
    "opciones": [
      "0",
      "7",
      "1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Puede la desviación típica o la varianza adoptar un valor estrictamente negativo?",
    "opciones": [
      "Sí, cuando todas las puntuaciones son negativas",
      "Sí, si la asimetría de la curva es negativa",
      "No, nunca pueden ser negativas; su valor mínimo posible es cero"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la varianza de un conjunto de tiempos de reacción es 571,21 ms^2, la desviación típica es aproximadamente:",
    "opciones": [
      "23,9 ms",
      "285,6 ms",
      "15,2 ms"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la desviación típica de una variable psicológica es 4,17, su varianza vale:",
    "opciones": [
      "17,39",
      "2,04",
      "8,34"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué es tan empleada la desviación típica en informes diagnósticos y clínicos?",
    "opciones": [
      "Porque restituye la métrica original de la variable al aplicar la raíz cuadrada",
      "Porque no se ve afectada por ninguna transformación lineal",
      "Porque siempre oscila entre 0 y 1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una distribución agrupada en intervalos con frecuencias absolutas ni, la fórmula de la varianza es:",
    "opciones": [
      "S_X^2 = [Σ ni · (Xi - Media)^2] / n",
      "S_X^2 = [Σ ni · Xi] / n - Media",
      "S_X^2 = [Σ (Xi - Media)^2] / Σ ni^2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula de cálculo abreviada de la varianza con frecuencias absolutas ni es:",
    "opciones": [
      "S_X^2 = [(Σ ni · Xi^2) / n] - (Media)^2",
      "S_X^2 = [(Σ ni · Xi) / n]^2 - Media",
      "S_X^2 = [Σ ni · Xi^2 - Media] / n"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si los datos vienen dados en frecuencias relativas (pi), la fórmula de la varianza equivale a:",
    "opciones": [
      "S_X^2 = Σ pi · Xi^2 - (Media)^2",
      "S_X^2 = (Σ pi · Xi)^2 - Media^2",
      "S_X^2 = [Σ pi · Xi^2] / n"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una muestra de 100 estudiantes, Σ ni·Xi^2 = 12.132.725 y la media es 347,5. La varianza es:",
    "opciones": [
      "571",
      "23,9",
      "1.518,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la varianza del tiempo de reacción en una muestra es S_X^2 = 571, su desviación típica es:",
    "opciones": [
      "23,9",
      "57,1",
      "12,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una distribución de 100 niños donde Σ ni·Xi^2 = 559.465 y la media es 74,75 cm, la varianza es:",
    "opciones": [
      "7,09",
      "2,66",
      "18,45"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la varianza de la estatura en un grupo de niños es S_X^2 = 7,09, su desviación típica es:",
    "opciones": [
      "2,66",
      "3,55",
      "5,03"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Al calcular la varianza de datos en intervalos mediante la calculadora, el valor Xi que se introduce representa:",
    "opciones": [
      "El punto medio o marca de clase de cada intervalo",
      "El límite superior exacto exclusivamente",
      "La amplitud del intervalo dividida por la frecuencia"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un estudiante introduce frecuencias acumuladas (na) directamente en la función estadística de la calculadora:",
    "opciones": [
      "Obtendrá un resultado incorrecto, porque deben introducirse frecuencias absolutas (ni) o relativas (pi)",
      "El cálculo será idéntico y correcto",
      "La calculadora se bloqueará por desbordamiento"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si a todas las puntuaciones Xi de una distribución se les suma una constante a (cambio de origen, Y = X + a):",
    "opciones": [
      "La varianza no se modifica: S_Y^2 = S_X^2",
      "La varianza aumenta en a unidades: S_Y^2 = S_X^2 + a",
      "La varianza se eleva al cuadrado: S_Y^2 = (S_X^2)^2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si a cada una de las puntuaciones de un test con S_X = 4 se le suman 10 puntos de bonificación, la nueva desviación típica S_Y será:",
    "opciones": [
      "4",
      "14",
      "40"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si a todas las puntuaciones de una distribución con varianza S_X^2 = 9 se les resta una constante k = 4, la nueva varianza es:",
    "opciones": [
      "9",
      "5",
      "1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si todas las puntuaciones de una variable X se multiplican por una constante b (cambio de escala, Y = b·X), la nueva varianza es:",
    "opciones": [
      "S_Y^2 = b^2 · S_X^2",
      "S_Y^2 = b · S_X^2",
      "S_Y^2 = S_X^2 / b"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si todas las puntuaciones de una variable con S_X = 5 se multiplican por b = 3, la nueva desviación típica es:",
    "opciones": [
      "15",
      "45",
      "75"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si multiplicamos todas las puntuaciones de una variable con S_X = 3 por la constante negativa b = -4, la nueva desviación típica es:",
    "opciones": [
      "12, porque se multiplica por el valor absoluto |-4|",
      "-12",
      "48"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dada la transformación lineal Y = 3X + 7, si la varianza de X es S_X^2 = 4, ¿cuál es la varianza de Y?",
    "opciones": [
      "36",
      "19",
      "43"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dada la transformación lineal Y = -2X + 15, si la desviación típica de X es S_X = 4, ¿cuál es la desviación típica de Y?",
    "opciones": [
      "8",
      "-8",
      "23"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una variable X tiene media = 20 y varianza = 16, y definimos Y = 0,5·X - 2, la desviación típica de Y es:",
    "opciones": [
      "2",
      "4",
      "8"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La cuasivarianza muestral (s^2) se define como:",
    "opciones": [
      "[Σ (Xi - Media)^2] / (n - 1)",
      "[Σ (Xi - Media)^2] / n",
      "[Σ (Xi - Media)^2] / (n + 1)"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué motivo fundamental se introduce la cuasivarianza en el programa de análisis de datos?",
    "opciones": [
      "Porque la varianza muestral divide entre n y subestima el parámetro poblacional, mientras que la cuasivarianza es un estimador insesgado",
      "Porque permite calcular la dispersión en variables cualitativas",
      "Porque es obligatoria para calcular percentiles"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula de conversión para obtener la cuasivarianza a partir de la varianza muestral S_X^2 es:",
    "opciones": [
      "s^2 = S_X^2 · [n / (n - 1)]",
      "s^2 = S_X^2 · [(n - 1) / n]",
      "s^2 = S_X^2 / (n - 1)"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una muestra de 60 varones, la suma de cuadrados ponderada es Σ ni·(Xi - Media)^2 = 403,934. La cuasivarianza es:",
    "opciones": [
      "6,85",
      "6,73",
      "3,54"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una muestra de n = 21 sujetos la varianza es S_X^2 = 20, la cuasivarianza vale:",
    "opciones": [
      "21",
      "19,05",
      "20"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En las calculadoras científicas estándar con modo estadístico, la tecla identificada habitualmente como σ_n (o xσn) calcula:",
    "opciones": [
      "La desviación típica muestral (dividida por n)",
      "La cuasidesviación típica (dividida por n - 1)",
      "La media aritmética ponderada"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En la calculadora científica, la tecla rotulada como s (o xσn-1) corresponde a:",
    "opciones": [
      "La cuasidesviación típica muestral",
      "La desviación típica dividida entre n",
      "El error típico de la moda"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Cuando el tamaño muestral n es extremadamente grande (por ejemplo, n = 50.000):",
    "opciones": [
      "La diferencia numérica entre la varianza y la cuasivarianza es prácticamente despreciable",
      "La cuasivarianza se vuelve exactamente el doble que la varianza",
      "La varianza deja de ser calculable"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "El coeficiente de variación (CV) se define formalmente como:",
    "opciones": [
      "(S_X / Media) · 100",
      "(Media / S_X) · 100",
      "(S_X^2 / Media) · 100"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuándo resulta imprescindible emplear el coeficiente de variación en lugar de la desviación típica?",
    "opciones": [
      "Al comparar la dispersión entre grupos con medias notablemente distintas o medidos en escalas diferentes",
      "Cuando la distribución es perfectamente normal y mesocúrtica",
      "Cuando todos los sujetos obtienen puntuaciones diferenciales nulas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un grupo de varones tiene media = 30 y S_X = 8 (CV_X = 26,67%), y un grupo de mujeres tiene media = 15 y S_Y = 6 (CV_Y = 40%):",
    "opciones": [
      "El grupo de mujeres presenta mayor grado de dispersión relativa que el de varones",
      "El grupo de varones presenta mayor variabilidad relativa por tener mayor desviación típica",
      "Ambos grupos presentan la misma variabilidad"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una prueba de matemáticas la media es 41 con S_Y = 5 (CV = 12,20%), y en inteligencia la media es 108 con S_X = 6 (CV = 5,56%). ¿Dónde es mayor la dispersión relativa?",
    "opciones": [
      "En matemáticas",
      "En inteligencia",
      "Es idéntica en ambas materias"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si dos grupos evaluados en la misma variable tienen idéntica media aritmética:",
    "opciones": [
      "Basta con comparar directamente sus desviaciones típicas para saber cuál tiene mayor dispersión",
      "El coeficiente de variación no se puede calcular",
      "Obligatoriamente ambos grupos tienen el mismo apuntamiento"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la media de un test es 50 y la desviación típica es 10, ¿cuánto vale el coeficiente de variación?",
    "opciones": [
      "20%",
      "5%",
      "50%"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si a todas las puntuaciones de un grupo se les multiplica por una constante positiva c = 4 (c > 0), el coeficiente de variación:",
    "opciones": [
      "Permanece inalterado, pues tanto la media como la desviación típica se multiplican por 4",
      "Se cuadruplica",
      "Se divide por 4"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "El concepto de asimetría hace referencia a:",
    "opciones": [
      "El grado en que los datos se distribuyen equilibradamente a ambos lados de los valores centrales",
      "La altura o agudeza máxima que alcanza la curva de frecuencias",
      "La distancia euclídea entre el primer decil y el noveno decil"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una distribución unimodal simétrica se cumple teóricamente que:",
    "opciones": [
      "Media = Mediana = Moda",
      "Media > Mediana > Moda",
      "Media < Mediana < Moda"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué caracteriza a una distribución con asimetría positiva o a la derecha?",
    "opciones": [
      "A valores bajos de la variable corresponden frecuencias altas y la cola se prolonga hacia las puntuaciones altas",
      "A valores altos de la variable corresponden frecuencias altas y la cola se alarga a la izquierda",
      "Todas las frecuencias son perfectamente uniformes"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué orden de relación guardan los estadísticos en una distribución unimodal con asimetría positiva?",
    "opciones": [
      "Media > Mediana > Moda",
      "Moda > Mediana > Media",
      "Mediana > Media > Moda"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué caracteriza a una distribución con asimetría negativa o a la izquierda?",
    "opciones": [
      "Las mayores frecuencias se agrupan en las puntuaciones altas y la cola se alarga hacia los valores bajos",
      "Las mayores frecuencias se agrupan en las puntuaciones bajas",
      "La varianza es un número estrictamente negativo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una distribución unimodal con asimetría negativa, ¿cuál es la relación ordinal esperada?",
    "opciones": [
      "Media < Mediana < Moda",
      "Media > Mediana > Moda",
      "Media = Moda ≠ Mediana"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un examen es sumamente asequible y casi todos los alumnos obtienen sobresaliente, la distribución resultante es:",
    "opciones": [
      "Asimétrica negativa",
      "Asimétrica positiva",
      "Simétrica mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una prueba diagnóstica es muy compleja y la inmensa mayoría obtiene puntuaciones mínimas, la distribución es:",
    "opciones": [
      "Asimétrica positiva",
      "Asimétrica negativa",
      "Platicúrtica uniforme"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula del índice de asimetría de Pearson (Ap) es:",
    "opciones": [
      "Ap = (Media - Moda) / S_X",
      "Ap = (Moda - Media) / S_X",
      "Ap = (Media - Mediana) / S_X^2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "El índice de asimetría de Pearson tiene como requisito de aplicación que la variable sea:",
    "opciones": [
      "Unimodal",
      "Bimodal o multimodal",
      "Exclusivamente cualitativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución de notas tiene Media = 42, Moda = 42 y S_X = 5,86, el índice de asimetría de Pearson es:",
    "opciones": [
      "0",
      "1",
      "-1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un estudio de inteligencia la Media es 108, la Moda es 105 y la desviación típica es 6, el índice de Pearson es:",
    "opciones": [
      "+0,50",
      "-0,50",
      "+0,30"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución bimodal presenta modas en X = 27,5 y X = 33,5, ¿puede calcularse el índice de asimetría de Pearson?",
    "opciones": [
      "No, porque al no ser unimodal no se puede aplicar la fórmula de Pearson",
      "Sí, calculando la media de ambas modas",
      "Sí, restando ambas modas en el numerador"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula del índice de asimetría de Fisher (A_F) con frecuencias absolutas se basa en:",
    "opciones": [
      "[Σ ni · (Xi - Media)^3] / (n · S_X^3)",
      "[Σ ni · (Xi - Media)^2] / (n · S_X^2)",
      "[Σ ni · (Xi - Media)^4] / (n · S_X^4) - 3"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué el índice de Fisher eleva las desviaciones a la tercera potencia (al cubo)?",
    "opciones": [
      "Para conservar el signo de las diferencias y detectar hacia qué cola se concentran las desviaciones mayores",
      "Para eliminar los valores negativos como en la varianza",
      "Para equiparar las dimensiones con la media"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una muestra simétrica Σ ni·(Xi - Media)^3 = 0, el índice de asimetría de Fisher vale:",
    "opciones": [
      "0",
      "1",
      "-3"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un análisis el índice de asimetría de Fisher resulta A_F = +0,43, se concluye que:",
    "opciones": [
      "La distribución tiene asimetría positiva",
      "La distribución tiene asimetría negativa",
      "La distribución es mesocúrtica perfecta"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si tras calcular la asimetría de Fisher se obtiene A_F = -0,30, la interpretación correcta es:",
    "opciones": [
      "Asimetría negativa (la cola se alarga hacia las puntuaciones bajas)",
      "Asimetría positiva",
      "Distribución con curtosis nula"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La curtosis o apuntamiento mide:",
    "opciones": [
      "La mayor o menor concentración de frecuencias en la zona central en comparación con la distribución normal",
      "La diferencia entre la puntuación máxima y mínima observada",
      "La distancia de la mediana al cuartil tercero"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Una distribución con un apuntamiento muy similar al de la distribución normal se denomina:",
    "opciones": [
      "Mesocúrtica",
      "Leptocúrtica",
      "Platicúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Una distribución muy apuntada, con frecuencias muy concentradas en torno al centro, es:",
    "opciones": [
      "Leptocúrtica",
      "Platicúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Una distribución más aplanada o achatada que la distribución normal se define como:",
    "opciones": [
      "Platicúrtica",
      "Leptocúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En la fórmula UNED de curtosis, Cr = [Σ ni·(Xi - Media)^4 / (n·S_X^4)] - 3, una distribución mesocúrtica arroja un Cr de:",
    "opciones": [
      "0",
      "3",
      "-3"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un ejercicio resuelto ofrece un índice de curtosis Cr = -0,68, la distribución debe clasificarse como:",
    "opciones": [
      "Platicúrtica",
      "Leptocúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un informe señala que Cr = -0,17, se indica frecuentemente que:",
    "opciones": [
      "Es ligeramente platicúrtica pero su apuntamiento es muy próximo al de la normal por estar cerca de 0",
      "Es fuertemente leptocúrtica",
      "Tiene asimetría negativa acusada"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Por qué se resta 3 en la formulación clásica del coeficiente de curtosis?",
    "opciones": [
      "Para tomar como punto de referencia 0 a la distribución normal, cuyo cociente de orden 4 vale exactamente 3",
      "Porque existen tres cuartiles en la distribución",
      "Para corregir los grados de libertad muestrales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "El diagrama de caja y bigotes (boxplot) es especialmente apropiado para variables de nivel de medida:",
    "opciones": [
      "Cuantitativo (escala de intervalo o de razón)",
      "Cualitativo nominal exclusivamente",
      "Cualitativo dicotómico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué estadísticos delimitan exactamente los extremos de la caja central en un boxplot?",
    "opciones": [
      "El primer cuartil Q1 (borde inferior) y el tercer cuartil Q3 (borde superior)",
      "El valor mínimo y el valor máximo de la muestra",
      "La media menos una desviación típica y la media más una desviación típica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La línea transversal dibujada en el interior de la caja de un boxplot representa siempre:",
    "opciones": [
      "La mediana (segundo cuartil, Q2)",
      "La media aritmética",
      "La moda de la variable"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La anchura o altura de la caja del boxplot equivale matemáticamente a:",
    "opciones": [
      "La amplitud intercuartil (Q3 - Q1)",
      "La amplitud total (Xmáx - Xmín)",
      "La cuasivarianza muestral"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuál es la fórmula para determinar el límite superior (LS) en la detección de valores atípicos en un diagrama de caja?",
    "opciones": [
      "LS = Q3 + 1,5 · AI",
      "LS = Q3 + 3 · AI",
      "LS = Media + 1,5 · S_X"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuál es la fórmula para determinar el límite inferior (LI) en un diagrama de caja?",
    "opciones": [
      "LI = Q1 - 1,5 · AI",
      "LI = Q1 - 3 · AI",
      "LI = Media - 1,5 · S_X"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en flexibilidad psicológica Q1 = 4 y Q3 = 7 (AI = 3), el límite superior del boxplot es:",
    "opciones": [
      "7 + 1,5 · 3 = 11,5",
      "7 + 3 = 10",
      "7 + 1,5 · 4 = 13"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Para una distribución con Q1 = 4, Q3 = 7 y AI = 3, el límite inferior del boxplot vale:",
    "opciones": [
      "4 - 1,5 · 3 = -0,5",
      "4 - 3 = 1",
      "4 - 1,5 = 2,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un diagrama de caja el límite superior para valores atípicos es LS = 11,5 y un sujeto presenta una puntuación X = 13, dicho valor:",
    "opciones": [
      "Es considerado formalmente un valor atípico",
      "Forma parte habitual del bigote superior",
      "Obliga a recalcular el cuartil 3"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En un diagrama de caja se considera valor atípico extremo (en lugar de leve o moderado) si queda situado más allá de:",
    "opciones": [
      "3 veces la amplitud intercuartil respecto a los cuartiles",
      "1,5 veces la amplitud intercuartil respecto a los cuartiles",
      "2 desviaciones típicas respecto a la mediana"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un boxplot ambos bigotes tienen igual longitud y no hay atípicos o estos se reparten equitativamente a ambos lados, la distribución es:",
    "opciones": [
      "Simétrica",
      "Asimétrica positiva",
      "Platicúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un boxplot el bigote superior es mucho más largo que el inferior y la mediana está pegada a Q1, la distribución tiene:",
    "opciones": [
      "Asimetría positiva",
      "Asimetría negativa",
      "Simetría bilateral"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la mediana está próxima a Q3 y el bigote inferior se estira considerablemente hacia abajo, la distribución es:",
    "opciones": [
      "Asimetría negativa",
      "Asimetría positiva",
      "Normal estandarizada"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Una puntuación diferencial (xi) representa matemáticamente:",
    "opciones": [
      "La distancia de la puntuación directa a la media: xi = Xi - Media",
      "El cociente entre la puntuación directa y la desviación típica",
      "La resta entre la puntuación directa y el valor mínimo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuál es siempre el valor de la media aritmética de las puntuaciones diferenciales de cualquier muestra?",
    "opciones": [
      "0",
      "1",
      "La media original dividida entre dos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué valor tiene la varianza de las puntuaciones diferenciales respecto a la varianza de las puntuaciones directas?",
    "opciones": [
      "Es exactamente igual a la varianza de las directas, pues restar la media no altera la dispersión",
      "Es siempre igual a 1",
      "Es igual a 0"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula general de la puntuación típica (zi) o estandarizada es:",
    "opciones": [
      "zi = (Xi - Media) / S_X",
      "zi = (Xi - Media) / S_X^2",
      "zi = (Xi - S_X) / Media"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Cuáles son la media y la desviación típica universales de cualquier variable expresada en puntuaciones típicas z?",
    "opciones": [
      "Media = 0 y Desviación típica = 1",
      "Media = 1 y Desviación típica = 0",
      "Media = 50 y Desviación típica = 10"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un adolescente obtiene una puntuación directa X = 100 en un test con Media = 120 y S_X = 10, su puntuación z es:",
    "opciones": [
      "-2,0 (está dos desviaciones típicas por debajo de la media)",
      "-1,0",
      "+2,0"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un vendedor tiene una puntuación en fluidez verbal X = 20 y la media grupal es 38 con S_X > 0, su puntuación típica z necesariamente es:",
    "opciones": [
      "Negativa",
      "Positiva",
      "Cero"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las puntuaciones de agudeza visual de 7 personas: 20, 6, 9, 6, 12, 8, 16 (Media = 11, S_X = 4,93), la puntuación z de la segunda persona (X = 6) es:",
    "opciones": [
      "-1,01",
      "-0,41",
      "-5,00"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En un test de hábitos de estudio con 5 sujetos (X = 2, 8, 12, 3, 1), Media = 5,2 y S_X = 4,17. La puntuación típica del alumno D (X = 3) es:",
    "opciones": [
      "-0,53",
      "+0,53",
      "-1,20"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la puntuación típica de un sujeto es z = 2, la media es 10 y la varianza es 9 (S_X = 3), ¿cuál es su puntuación diferencial?",
    "opciones": [
      "x = z · S_X = 2 · 3 = 6",
      "x = 16",
      "x = 0"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la puntuación típica de un sujeto es z = 2, la media de su grupo es 10 y la desviación típica es S_X = 3 (siendo su puntuación diferencial x = 6), ¿cuál es su puntuación directa X?",
    "opciones": [
      "X = Media + x = 10 + 6 = 16",
      "X = 12",
      "X = 23"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Para qué sirve transformar variables a puntuaciones típicas z?",
    "opciones": [
      "Para comparar la posición relativa de sujetos en pruebas o escalas que tienen diferentes medias y desviaciones típicas",
      "Para convertir cualquier distribución asimétrica en una distribución simétrica",
      "Para eliminar los valores decimales de las puntuaciones"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una persona obtiene z = +1,5 en extraversión y z = +0,8 en rendimiento académico, podemos afirmar que:",
    "opciones": [
      "Ocupa una posición relativa más elevada respecto a su grupo en extraversión que en rendimiento",
      "Ha obtenido mayor número de respuestas correctas en extraversión",
      "El rendimiento académico no tiene dispersión"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué ocurre con la forma de la distribución original de puntuaciones directas cuando se transforma a puntuaciones típicas z?",
    "opciones": [
      "Conserva exactamente la misma forma y asimetría que la distribución original (la tipificación lineal no normaliza la forma)",
      "Se convierte obligatoriamente en una distribución normal",
      "Pasa a ser platicúrtica y simétrica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución de puntuaciones tiene Media = 11,5 y Desviación típica = 6,91, ¿cuál es el coeficiente de variación?",
    "opciones": [
      "60,09%",
      "16,64%",
      "47,75%"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un grupo 1 tiene CV = 60,09% y un grupo 2 tiene CV = 82,50% en ansiedad ante los exámenes, ¿qué grupo presenta mayor heterogeneidad?",
    "opciones": [
      "El grupo 2",
      "El grupo 1",
      "Ambos grupos son igual de heterogéneos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la varianza de una variable X es 16, ¿cuál es la varianza de la variable Y = -3X + 5?",
    "opciones": [
      "144",
      "-48",
      "53"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la desviación típica de una variable X es 2,5, ¿cuál es la desviación típica de Y = 4X - 12?",
    "opciones": [
      "10",
      "-2",
      "40"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un histograma la cola se extiende hacia la derecha (valores positivos) con un coeficiente de Fisher A_F = +1,2, las frecuencias más altas están en:",
    "opciones": [
      "Las puntuaciones bajas de la escala",
      "Las puntuaciones altas de la escala",
      "Exclusivamente en los valores extremos de ambas colas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una distribución simétrica unimodal la media es 50, ¿qué valores tomarán la mediana y la moda?",
    "opciones": [
      "Mediana = 50 y Moda = 50",
      "Mediana = 25 y Moda = 75",
      "Mediana = 0 y Moda = 1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si conocemos que la desviación típica es S_X = 2 y el índice de asimetría de Pearson es Ap = -1, siendo la media igual a 18, la moda vale:",
    "opciones": [
      "20",
      "16",
      "19"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una distribución el cuartil 1 es 10, la mediana es 15 y el cuartil 3 es 20, la distancia de Q3 a la mediana es 5 y de la mediana a Q1 es 5. Esto refleja:",
    "opciones": [
      "Simetría en el rango intercuartílico",
      "Asimetría positiva",
      "Asimetría negativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un diagrama de caja Q1 = 10, Mediana = 12 y Q3 = 25, la distribución en el tramo central es:",
    "opciones": [
      "Asimétrica positiva, porque (Q3 - Mediana) = 13 es mucho mayor que (Mediana - Q1) = 2",
      "Asimétrica negativa",
      "Simétrica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué ocurre con la desviación típica si a todas las puntuaciones directas se las divide por una constante positiva c = 2?",
    "opciones": [
      "La desviación típica queda dividida por 2",
      "La desviación típica queda dividida por 4",
      "La desviación típica no cambia"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué ocurre con la varianza si a todas las puntuaciones directas se las divide por una constante positiva c = 2?",
    "opciones": [
      "La varianza queda dividida por 4 (c^2)",
      "La varianza queda dividida por 2",
      "La varianza permanece invariable"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la media de una variable es negativa o cero, el coeficiente de variación:",
    "opciones": [
      "Pierde su sentido interpretativo estándar o no se puede calcular por división por cero",
      "Sigue funcionando con total normalidad tomando el valor al cuadrado",
      "Siempre da 100%"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución tiene una varianza S_X^2 = 25 y se crea una variable estandarizada z = (X - Media)/S_X, la varianza de z es:",
    "opciones": [
      "1",
      "25",
      "5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En el estudio de las propiedades de la varianza, si Y = X + 50, se deduce que:",
    "opciones": [
      "La dispersión de Y es idéntica a la dispersión de X",
      "Y tiene mucha mayor dispersión que X",
      "La varianza de Y es 50 veces la varianza de X"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En un diagrama de dispersión o en el cálculo con frecuencias, si una categoría de la variable no tiene sujetos (ni = 0):",
    "opciones": [
      "No afecta a la suma puesto que ni·Xi^2 será cero",
      "Invalida por completo la fórmula de la varianza",
      "Hace que la varianza resultante sea negativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las puntuaciones directas: 2, 4, 6, 8, 10. La media es 6. La suma de cuadrados de las diferencias respecto a la media es:",
    "opciones": [
      "40",
      "20",
      "10"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las puntuaciones directas [2, 4, 6, 8, 10] cuya suma de cuadrados respecto a la media es 40, la varianza muestral es:",
    "opciones": [
      "40 / 5 = 8",
      "40 / 4 = 10",
      "6"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dadas las puntuaciones directas [2, 4, 6, 8, 10] cuya suma de cuadrados respecto a la media es 40, la cuasivarianza muestral es:",
    "opciones": [
      "40 / 4 = 10",
      "8",
      "12,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La raíz cuadrada de la cuasivarianza recibe el nombre de:",
    "opciones": [
      "Cuasidesviación típica",
      "Desviación media",
      "Error asimétrico cuadrático"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un sujeto se sitúa en z = 0, su puntuación directa es exactamente:",
    "opciones": [
      "Igual a la media aritmética de su grupo",
      "Igual a cero",
      "Igual a la desviación típica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una distribución unimodal tiene Media = 30 y Moda = 36, con S_X = 3, el índice de asimetría de Pearson es:",
    "opciones": [
      "-2,0",
      "+2,0",
      "-0,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un informe psicológico se indica que el coeficiente de curtosis de las puntuaciones en estrés es Cr = +2,85, la curva es:",
    "opciones": [
      "Leptocúrtica",
      "Platicúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En un diagrama de caja, si una puntuación queda comprendida entre Q3 + 1,5·AI y Q3 + 3·AI, se clasifica como:",
    "opciones": [
      "Valor atípico moderado o leve",
      "Valor atípico extremo",
      "Valor típico dentro del bigote"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la puntuación de un sujeto en un test con Media = 80 y S_X = 8 es X = 68, su puntuación típica es:",
    "opciones": [
      "-1,5",
      "+1,5",
      "-1,2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un estudiante sabe que su puntuación típica en Neuropsicología es z = +1,0 y en Psicopatología es z = +1,8:",
    "opciones": [
      "Ha obtenido un mejor rendimiento relativo en Psicopatología respecto a su grupo de referencia",
      "Ha obtenido mejor rendimiento en Neuropsicología",
      "Ha obtenido la misma nota exacta en ambas pruebas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dada una distribución con Q1 = 15 y Q3 = 35 (AI = 20), ¿cuál es el límite superior para no ser considerado caso atípico?",
    "opciones": [
      "65",
      "55",
      "45"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Dada una distribución con Q1 = 15 y Q3 = 35 (AI = 20), ¿cuál es el límite inferior para valores atípicos?",
    "opciones": [
      "-15",
      "-5",
      "0"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una variable la suma de cuadrados de las puntuaciones es Σ Xi^2 = 1.000, n = 40 y la media es 4,45, la varianza es:",
    "opciones": [
      "5,20",
      "2,28",
      "25,00"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si la varianza de una variable es S_X^2 = 5,20, su desviación típica es:",
    "opciones": [
      "2,28",
      "1,85",
      "3,14"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En una distribución con S_X = 2,28 y n = 40, si la suma de desviaciones al cubo ponderada es Σ ni·(Xi - Media)^3 = 201,69, el índice de Fisher es:",
    "opciones": [
      "+0,43",
      "+1,25",
      "-0,43"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "¿Qué ocurre si a cada puntuación de una distribución se le multiplica por -1 (inversión de escala, Y = -X)?",
    "opciones": [
      "La desviación típica sigue siendo positiva e idéntica a la original",
      "La desviación típica se convierte en negativa",
      "La varianza se convierte en negativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un examen de Psicología el profesor suma 1 punto a todos los alumnos por una pregunta errónea, el rango de notas:",
    "opciones": [
      "Permanece exactamente igual",
      "Aumenta en 1 punto",
      "Aumenta en el número de alumnos de la clase"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si el rango de una variable es 20 y multiplicamos todas las observaciones por 3, el nuevo rango será:",
    "opciones": [
      "60",
      "20",
      "180"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "En un estudio sobre asimetría, si la Media es menor que la Mediana y esta es menor que la Moda, la representación gráfica mostrará:",
    "opciones": [
      "Una cola alargada hacia el lado izquierdo del eje horizontal",
      "Una curva perfectamente simétrica",
      "Una cola alargada hacia el lado derecho del eje horizontal"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "El índice de curtosis estandarizado de una distribución normal teórica es:",
    "opciones": [
      "0",
      "1",
      "-1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si un psicólogo quiere comparar la variabilidad en tiempo de reacción (medido en milisegundos) con la variabilidad en errores cometidos (frecuencia simple):",
    "opciones": [
      "Debe recurrir al coeficiente de variación por ser una medida adimensional",
      "Debe comparar las dos varianzas directamente",
      "Debe restar ambas desviaciones típicas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La fórmula de cálculo abreviada de la varianza S_X^2 = (Σ ni·Xi^2 / n) - Media^2 se recomienda frente a la fórmula directa porque:",
    "opciones": [
      "Reduce sensiblemente el número de operaciones intermedias y errores por redondeo",
      "Produce un valor numérico diferente y más exacto",
      "Permite prescindir de los puntos medios de los intervalos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en una distribución con n = 50 sujetos la varianza es 9,8, la suma total de desviaciones al cuadrado Σ (Xi - Media)^2 es igual a:",
    "opciones": [
      "490",
      "98",
      "245"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si a todas las puntuaciones típicas z de un test se las multiplica por 10 y se les suma 50 (puntuaciones T), la nueva media y desviación típica serán:",
    "opciones": [
      "Media = 50 y Desviación típica = 10",
      "Media = 10 y Desviación típica = 50",
      "Media = 0 y Desviación típica = 1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si una puntuación directa X coincide con el percentil 50 de una distribución simétrica:",
    "opciones": [
      "Su puntuación típica z correspondiente es igual a 0",
      "Su puntuación típica z es igual a +1",
      "Su puntuación típica z es igual a -1"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "Si en un diagrama de caja el valor mínimo de la muestra es mayor que el límite inferior calculado (LI = Q1 - 1,5·AI):",
    "opciones": [
      "El bigote inferior se dibuja hasta el valor mínimo observado y no hay atípicos por debajo",
      "Se considera que toda la muestra es atípica inferior",
      "El límite inferior se desplaza a cero obligatoriamente"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3 - repaso",
    "pregunta": "La relación fundamental entre la varianza (S_X^2) y la desviación típica (S_X) es que:",
    "opciones": [
      "S_X es siempre la raíz cuadrada positiva de S_X^2",
      "S_X^2 es siempre la raíz cuadrada de S_X",
      "S_X se divide siempre entre el tamaño muestral n"
    ],
    "correcta": 0
  },

  // ================= UNIDAD 3 =================
  {
    "tema": "Unidad 3",
    "pregunta": "El concepto de variabilidad o dispersión hace referencia a:",
    "opciones": [
      "El valor central hacia el que tienden a agruparse las observaciones",
      "El grado de semejanza o diferencia entre las puntuaciones de una distribución",
      "La frecuencia acumulada de los valores situados por debajo de la mediana"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si un grupo de datos presenta una baja variabilidad, podemos deducir que la muestra es:",
    "opciones": [
      "Homogénea",
      "Heterogénea",
      "Asimétrica positiva"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál de los siguientes estadísticos de variabilidad NO se basa en distancias respecto a una medida de tendencia central?",
    "opciones": [
      "La varianza",
      "La amplitud total o rango",
      "La desviación típica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La amplitud total o rango (A_T) de una distribución se define formalmente como:",
    "opciones": [
      "La diferencia entre la puntuación máxima y la mínima observada",
      "La raíz cuadrada de la diferencia de los cuadrados extremos",
      "La distancia entre el percentil 75 y el percentil 25"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las siguientes puntuaciones: 2, 5, 7, 8, 14, ¿cuál es la amplitud total?",
    "opciones": [
      "14",
      "12",
      "7"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En una distribución de datos agrupados en intervalos donde el intervalo inferior es 10-14 y el superior es 40-44 (unidad de medida = 1), la amplitud total calculada con límites exactos es:",
    "opciones": [
      "44 - 10 = 34",
      "44,5 - 9,5 = 35",
      "44,5 - 10,5 = 34"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál es la principal limitación que presenta la amplitud total como medida de variabilidad?",
    "opciones": [
      "Que depende exclusivamente de los dos valores extremos e ignora el resto de observaciones",
      "Que siempre produce un valor negativo en distribuciones asimétricas",
      "Que no puede calcularse en variables cuantitativas continuas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La amplitud intercuartil (AI) se obtiene restando:",
    "opciones": [
      "El percentil 90 menos el percentil 10",
      "El cuartil tercero menos el cuartil primero (Q3 - Q1)",
      "El valor máximo menos la mediana"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué porcentaje central de las observaciones queda comprendido en la amplitud intercuartil?",
    "opciones": [
      "25%",
      "50%",
      "75%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en una muestra el cuartil 1 vale 15 y el cuartil 3 vale 27, la amplitud intercuartil es:",
    "opciones": [
      "12",
      "21",
      "42"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La amplitud intercuartil es una medida de dispersión especialmente recomendada cuando:",
    "opciones": [
      "La distribución es perfectamente normal y no hay valores atípicos",
      "La media aritmética no es representativa debido a la presencia de valores extremos o asimetría",
      "La muestra tiene un tamaño superior a mil sujetos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La varianza muestral (S_X^2) se define como:",
    "opciones": [
      "El promedio de las desviaciones de las puntuaciones respecto a la media",
      "El promedio de los cuadrados de las desviaciones de las puntuaciones respecto a la media",
      "La raíz cuadrada de la media de las puntuaciones"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Por qué se elevan al cuadrado las desviaciones (X_i - media) en el cálculo de la varianza?",
    "opciones": [
      "Para aumentar el valor de la variabilidad de forma arbitraria",
      "Porque la suma simple de las desviaciones respecto a la media siempre es igual a cero",
      "Para que el resultado coincida con la mediana"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál de las siguientes expresiones representa la fórmula abreviada o de cálculo de la varianza?",
    "opciones": [
      "S_X^2 = (Σ X_i^2 / n) - (media)^2",
      "S_X^2 = (Σ X_i / n)^2 - media",
      "S_X^2 = Σ (X_i^2 - media) / n"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las puntuaciones directas: 3, 5, 7. Sabiendo que la media es 5, ¿cuál es la varianza?",
    "opciones": [
      "2,67",
      "4,00",
      "8,00"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Para la serie de datos: 4, 4, 4, 4, 4, el valor de la varianza es:",
    "opciones": [
      "4",
      "1",
      "0"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Puede la varianza de un conjunto de datos tomar un valor negativo?",
    "opciones": [
      "Sí, cuando todas las puntuaciones originales son negativas",
      "Sí, cuando la asimetría de la distribución es negativa",
      "No, la varianza siempre es mayor o igual a cero"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La desviación típica se calcula como:",
    "opciones": [
      "El cuadrado de la varianza",
      "La raíz cuadrada con signo positivo de la varianza",
      "El cociente entre la varianza y la media"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si la varianza de una muestra es igual a 16, la desviación típica es:",
    "opciones": [
      "256",
      "8",
      "4"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si la desviación típica de una variable es 2,5, el valor de su varianza es:",
    "opciones": [
      "5,00",
      "6,25",
      "1,58"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál es la principal ventaja práctica de la desviación típica frente a la varianza?",
    "opciones": [
      "Que no utiliza la media en su formulación",
      "Que viene expresada en las mismas unidades de medida que la variable original",
      "Que siempre vale 1 en cualquier distribución"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si a todas las puntuaciones de una distribución se les suma una constante k = 5:",
    "opciones": [
      "La varianza aumenta en 5 unidades",
      "La varianza se multiplica por 25",
      "La varianza permanece invariable"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si a todas las puntuaciones de una distribución con varianza S_X^2 = 9 se les resta 3 puntos, la nueva varianza será:",
    "opciones": [
      "6",
      "9",
      "0"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si todas las puntuaciones de una variable X con varianza S_X^2 = 4 se multiplican por una constante c = 3, la nueva varianza de la variable Y = 3X es:",
    "opciones": [
      "12",
      "36",
      "24"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una variable X tiene una desviación típica S_X = 5 y se define Y = 2X + 10, la desviación típica de Y será:",
    "opciones": [
      "10",
      "20",
      "25"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si multiplicamos todas las observaciones por una constante negativa c = -3, la nueva desviación típica será:",
    "opciones": [
      "La desviación típica original multiplicada por -3",
      "La desviación típica original multiplicada por 3 (el valor absoluto de la constante)",
      "Cero, porque no existen desviaciones típicas negativas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En una muestra de 50 alumnos sabemos que Σ X_i^2 = 5400 y que la media es 10. ¿Cuál es el valor de la varianza?",
    "opciones": [
      "8",
      "108",
      "18"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en una distribución Σ X_i^2 / n = 85 y la varianza es 16, la media de la distribución vale:",
    "opciones": [
      "69",
      "8,31",
      "5,20"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La cuasivarianza muestral se diferencia de la varianza en que en el denominador divide entre:",
    "opciones": [
      "n",
      "n - 1",
      "n + 1"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué propiedad estadística posee la cuasivarianza respecto a la varianza poblacional?",
    "opciones": [
      "Es un estimador insesgado",
      "Siempre es menor que la varianza muestral",
      "Es una medida relativa independiente de las unidades de medida"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La relación matemática entre la cuasivarianza (s^2) y la varianza muestral (S_X^2) viene dada por:",
    "opciones": [
      "s^2 = S_X^2 · [n / (n - 1)]",
      "s^2 = S_X^2 · [(n - 1) / n]",
      "s^2 = S_X^2 / n"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en una muestra de n = 10 sujetos la varianza muestral es 9, la cuasivarianza es:",
    "opciones": [
      "8,1",
      "10",
      "12"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "El coeficiente de variación (CV) se define formalmente como:",
    "opciones": [
      "(S_X / media) · 100",
      "(S_X^2 / media) · 100",
      "(media / S_X) · 100"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál es la principal utilidad del coeficiente de variación?",
    "opciones": [
      "Calcular la mediana en distribuciones con intervalos abiertos",
      "Comparar la variabilidad relativa de dos grupos o variables con distintas medias o unidades de medida",
      "Determinar si la distribución es platicúrtica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En un test de memoria el Grupo 1 tiene media = 50 y S_X = 10. El Grupo 2 tiene media = 20 y S_X = 6. ¿Qué grupo presenta mayor variabilidad relativa?",
    "opciones": [
      "El Grupo 1, porque su desviación típica absoluta es mayor (10 frente a 6)",
      "El Grupo 2, porque su coeficiente de variación es del 30% frente al 20% del Grupo 1",
      "Ambos grupos presentan la misma dispersión relativa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si dos grupos evaluados en la misma variable tienen idéntica media aritmética, para comparar su dispersión basta con:",
    "opciones": [
      "Comparar directamente sus desviaciones típicas",
      "Calcular obligatoriamente el índice de curtosis",
      "Determinar la moda de cada grupo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si un grupo presenta media = 40 y desviación típica = 8, su coeficiente de variación es:",
    "opciones": [
      "5%",
      "20%",
      "32%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si a todas las puntuaciones de un grupo se les multiplica por una constante positiva c = 2, el coeficiente de variación:",
    "opciones": [
      "Se duplica",
      "Se cuadruplica",
      "Permanece inalterado"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La desviación media (DM) de un conjunto de observaciones es:",
    "opciones": [
      "El promedio de las diferencias en valor absoluto de las puntuaciones respecto a la media",
      "La raíz cuadrada de la media aritmética",
      "La suma simple de las puntuaciones diferenciales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Para las observaciones: 2, 4, 6 (media = 4), el valor de la desviación media es:",
    "opciones": [
      "0",
      "1,33",
      "2,00"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En una distribución unimodal simétrica se cumple que:",
    "opciones": [
      "Media > Mediana > Moda",
      "Media = Mediana = Moda",
      "Media < Mediana < Moda"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Una distribución presenta asimetría positiva cuando:",
    "opciones": [
      "Las frecuencias más altas se concentran en las puntuaciones bajas y la cola se alarga a la derecha",
      "Las frecuencias más altas se concentran en las puntuaciones altas y la cola se alarga a la izquierda",
      "Todos los valores presentan la misma frecuencia"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En una distribución con asimetría positiva se verifica típicamente que:",
    "opciones": [
      "Media < Moda",
      "Media = Moda",
      "Media > Moda"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en un examen sumamente difícil la inmensa mayoría de los estudiantes obtiene notas muy bajas y solo unos pocos logran sobresaliente, la distribución es:",
    "opciones": [
      "Asimétrica positiva",
      "Asimétrica negativa",
      "Mesocúrtica simétrica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si un examen es muy fácil y la mayoría de los alumnos obtiene puntuaciones muy altas, la distribución resultante presentará:",
    "opciones": [
      "Asimetría positiva",
      "Asimetría negativa",
      "Varianza negativa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "El índice de asimetría de Pearson (A_p) se calcula mediante la fórmula:",
    "opciones": [
      "A_p = (Media - Moda) / S_X",
      "A_p = (Media - Mediana) · S_X",
      "A_p = (Moda - Media) / S_X^2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución unimodal tiene media = 25, moda = 20 y desviación típica = 5, el índice de asimetría de Pearson vale:",
    "opciones": [
      "-1,0",
      "+1,0",
      "+0,2"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si el índice de asimetría de Pearson es igual a -0,85, esto nos indica que la distribución es:",
    "opciones": [
      "Simétrica",
      "Asimétrica negativa",
      "Asimétrica positiva"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "El índice de asimetría de Fisher (A_F) se fundamenta en el promedio de las desviaciones respecto a la media elevadas:",
    "opciones": [
      "Al cuadrado",
      "Al cubo",
      "A la cuarta potencia"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si el índice de asimetría de Fisher resulta ser exactamente cero (A_F = 0), concluimos que la distribución es:",
    "opciones": [
      "Simétrica",
      "Platicúrtica",
      "Bimodal asimétrica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "El concepto de curtosis o apuntamiento evalúa:",
    "opciones": [
      "El desplazamiento horizontal de la distribución respecto al eje vertical",
      "La mayor o menor concentración de frecuencias en torno a la media en comparación con la distribución normal",
      "La amplitud total entre los valores mínimo y máximo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Una distribución más apuntada o con mayor concentración de frecuencias en el centro que la curva normal se denomina:",
    "opciones": [
      "Mesocúrtica",
      "Platicúrtica",
      "Leptocúrtica"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Una distribución con forma aplanada y baja concentración central respecto a la curva normal es:",
    "opciones": [
      "Platicúrtica",
      "Leptocúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si el coeficiente de curtosis estandarizado Cr = 0, la distribución es:",
    "opciones": [
      "Leptocúrtica",
      "Mesocúrtica",
      "Platicúrtica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Un valor de curtosis Cr = -1,45 indica una distribución:",
    "opciones": [
      "Leptocúrtica",
      "Platicúrtica",
      "Simétrica perfecta"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Un valor de curtosis Cr = +2,30 indica que la distribución es:",
    "opciones": [
      "Leptocúrtica",
      "Platicúrtica",
      "Mesocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En la fórmula de cálculo de la curtosis de la UNED, las desviaciones respecto a la media se elevan a:",
    "opciones": [
      "La segunda potencia",
      "La tercera potencia",
      "La cuarta potencia"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Por qué en la fórmula del coeficiente de curtosis se resta 3?",
    "opciones": [
      "Porque el momento central estandarizado de orden cuatro de la distribución normal es igual a 3",
      "Porque hay tres cuartiles en la distribución de frecuencias",
      "Porque corrige el sesgo en muestras de tamaño n < 30"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "El diagrama de caja y bigotes (boxplot) es especialmente útil para:",
    "opciones": [
      "Estudiar la forma, dispersión y detectar posibles valores atípicos en variables cuantitativas",
      "Representar variables cualitativas nominales dicotómicas",
      "Calcular directamente la moda sin ordenar los datos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué valores delimitan los bordes inferior y superior de la caja central en un diagrama de caja?",
    "opciones": [
      "El valor mínimo y el valor máximo",
      "El primer cuartil (Q1) y el tercer cuartil (Q3)",
      "La media menos una desviación típica y la media más una desviación típica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué estadístico de tendencia central viene representado por la línea trazada en el interior de la caja?",
    "opciones": [
      "La media aritmética",
      "La moda",
      "La mediana (Q2)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En un diagrama de caja, la longitud o altura de la caja equivale a:",
    "opciones": [
      "La amplitud total",
      "La amplitud intercuartil (AI)",
      "La desviación típica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La fórmula para calcular el límite superior para la detección de valores atípicos leves es:",
    "opciones": [
      "Q3 + 1,5 · AI",
      "Q3 + 3 · AI",
      "Mediana + 1,5 · S_X"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La fórmula para calcular el límite inferior para la detección de valores atípicos es:",
    "opciones": [
      "Q1 - 1,5 · AI",
      "Q1 - 3 · AI",
      "Media - 2 · S_X"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si Q1 = 10 y Q3 = 20 (AI = 10), ¿a partir de qué valor superior una puntuación se considera atípica?",
    "opciones": [
      "25",
      "35",
      "30"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si Q1 = 12 y Q3 = 18 (AI = 6), ¿por debajo de qué valor una puntuación se considerará atípica?",
    "opciones": [
      "3",
      "6",
      "9"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en un diagrama de caja el bigote superior es notablemente más largo que el inferior y la mediana está próxima a Q1, la distribución presenta:",
    "opciones": [
      "Asimetría positiva",
      "Asimetría negativa",
      "Simetría perfecta"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en un diagrama de caja el bigote inferior es mucho más largo que el superior y la mediana se sitúa próxima a Q3, la distribución tiene:",
    "opciones": [
      "Asimetría positiva",
      "Asimetría negativa",
      "Curtosis leptocúrtica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Una puntuación diferencial (x_i) se define como:",
    "opciones": [
      "x_i = X_i - Media",
      "x_i = X_i / S_X",
      "x_i = X_i - Mediana"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuánto vale siempre la media de las puntuaciones diferenciales de cualquier distribución?",
    "opciones": [
      "1",
      "0",
      "Depende de la desviación típica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La varianza de las puntuaciones diferenciales (x_i = X_i - Media) es:",
    "opciones": [
      "Igual a cero",
      "Igual a la varianza de las puntuaciones directas originales",
      "Igual a 1"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Una puntuación típica (z_i) se obtiene dividiendo la puntuación diferencial entre:",
    "opciones": [
      "La varianza",
      "La media",
      "La desviación típica"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué valores tienen siempre la media y la varianza de un conjunto de puntuaciones típicas z?",
    "opciones": [
      "Media = 0 y Varianza = 1",
      "Media = 1 y Varianza = 0",
      "Media = 50 y Varianza = 10"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si un alumno tiene una puntuación directa X = 70 en un test con media = 60 y S_X = 5, su puntuación típica z es:",
    "opciones": [
      "+1,0",
      "+2,0",
      "+0,5"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si un sujeto obtiene z = -1,5 en una prueba, significa que su puntuación directa se encuentra:",
    "opciones": [
      "1,5 desviaciones típicas por debajo de la media",
      "1,5 puntos por debajo de la media",
      "En el percentil 1,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las puntuaciones: 1, 2, 3, 4, 5. Su media es 3. ¿Cuánto vale la suma de cuadrados Σ (X_i - media)^2?",
    "opciones": [
      "10",
      "15",
      "2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las puntuaciones [1, 2, 3, 4, 5] (n = 5, suma de cuadrados = 10), la varianza muestral es:",
    "opciones": [
      "2,0",
      "2,5",
      "1,41"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las puntuaciones [1, 2, 3, 4, 5] cuya varianza muestral es 2,0, la desviación típica muestral es aproximadamente:",
    "opciones": [
      "2,00",
      "1,41",
      "1,58"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dadas las puntuaciones [1, 2, 3, 4, 5] (n = 5, suma de cuadrados = 10), la cuasivarianza muestral es:",
    "opciones": [
      "2,0",
      "2,5",
      "3,0"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución de 100 sujetos presenta media = 30 y S_X = 6, y a cada puntuación se le multiplica por 2 y luego se le suma 5, ¿cuál es la nueva media y desviación típica?",
    "opciones": [
      "Media = 65 y S_Y = 12",
      "Media = 65 y S_Y = 17",
      "Media = 60 y S_Y = 12"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si la varianza de una muestra es S_X^2 = 25, la varianza de la variable transformada Y = -2X + 8 es:",
    "opciones": [
      "-50",
      "100",
      "58"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Qué ocurre con la desviación típica si a todas las puntuaciones se les multiplica por -4?",
    "opciones": [
      "Se multiplica por -4",
      "Se multiplica por 4",
      "Se multiplica por 16"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en una distribución de frecuencias en intervalos el intervalo 20-29 tiene frecuencia 0, la varianza:",
    "opciones": [
      "No se puede calcular",
      "Se calcula normalmente teniendo en cuenta únicamente las frecuencias observadas",
      "Es obligatoriamente igual a cero"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Dada la distribución de frecuencias relativas: p_1 = 0,5 para X_1 = 2; p_2 = 0,5 para X_2 = 6. La media es 4. Aplicando la fórmula de frecuencias relativas, la varianza es:",
    "opciones": [
      "4",
      "8",
      "2"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Al comparar dos distribuciones con distinta media y distintas unidades (ej. peso en kg y altura en cm), la única medida adecuada para comparar su dispersión es:",
    "opciones": [
      "La varianza",
      "La amplitud intercuartil",
      "El coeficiente de variación"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si el coeficiente de variación de un grupo A es 15% y el de un grupo B es 35%, podemos afirmar que:",
    "opciones": [
      "El grupo A es más heterogéneo que el grupo B",
      "El grupo B tiene una variabilidad relativa mayor que el grupo A",
      "La desviación típica de B es necesariamente mayor que la de A"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si la media de una variable es 0, ¿qué ocurre con el coeficiente de variación?",
    "opciones": [
      "Vale exactamente 0",
      "No está definido porque no se puede dividir por cero",
      "Es igual a la desviación típica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si todos los sujetos de una muestra obtienen la misma puntuación en un examen (ej. todos sacan un 7):",
    "opciones": [
      "La media es 7 y la varianza es 7",
      "La media es 7 y la varianza es 0",
      "No se puede calcular la varianza"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución de notas presenta un índice de asimetría de Pearson de +0,60, podemos deducir que:",
    "opciones": [
      "La media es mayor que la moda",
      "La moda es mayor que la media",
      "La distribución es leptocúrtica"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución tiene media = 12, moda = 15 y S_X = 3, su índice de asimetría de Pearson es:",
    "opciones": [
      "+1",
      "-1",
      "-3"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si conocemos que el percentil 25 es 20, la mediana es 30 y el percentil 75 es 40, la distribución en el tramo central es:",
    "opciones": [
      "Simétrica, porque (P75 - P50) = (P50 - P25) = 10",
      "Asimétrica positiva",
      "Asimétrica negativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si P25 = 10, P50 = 12 y P75 = 25, la caja del diagrama de bigotes muestra:",
    "opciones": [
      "Asimetría negativa, porque la mediana está cerca del límite superior",
      "Asimetría positiva, porque la distancia de la mediana al cuartil 3 (13) es mucho mayor que al cuartil 1 (2)",
      "Simetría perfecta"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En un diagrama de caja, si un valor se sitúa a una distancia superior a 3 veces la amplitud intercuartil por encima de Q3, se clasifica como:",
    "opciones": [
      "Valor típico normal",
      "Valor atípico moderado o leve",
      "Valor atípico extremo"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La varianza calculada en una muestra de n sujetos tiende sistemáticamente a:",
    "opciones": [
      "Infraestimar la varianza poblacional (es un estimador sesgado)",
      "Sobreestimar la varianza poblacional",
      "Ser idéntica a la varianza de la población en cualquier caso"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Al pasar de varianza muestral a cuasivarianza multiplicando por n/(n-1), el valor resultante es siempre:",
    "opciones": [
      "Ligeramente menor que la varianza",
      "Ligeramente mayor que la varianza",
      "Exactamente el doble"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si el número de observaciones n tiende a infinito (n muy grande), el cociente n/(n-1):",
    "opciones": [
      "Tiende a 0",
      "Tiende a 1, haciendo que varianza y cuasivarianza sean prácticamente idénticas",
      "Tiende a infinito"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "¿Cuál de las siguientes afirmaciones sobre la varianza es FALSA?",
    "opciones": [
      "Se mide en las mismas unidades que la variable original",
      "Siempre toma valores mayores o iguales a cero",
      "Se ve afectada por transformaciones multiplicativas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si la media de un test es 50 y la varianza es 25, ¿cuál es el coeficiente de variación?",
    "opciones": [
      "50%",
      "10%",
      "2%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución tiene Q1 = 18 y Q3 = 30, la amplitud intercuartil es:",
    "opciones": [
      "12",
      "24",
      "48"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Para una distribución con Q1 = 18 y Q3 = 30 (AI = 12), ¿cuál es el límite superior para valores atípicos?",
    "opciones": [
      "42",
      "48",
      "36"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Para una distribución con Q1 = 18 y Q3 = 30 (AI = 12), ¿cuál es el límite inferior para valores atípicos?",
    "opciones": [
      "0",
      "6",
      "-6"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "En un diagrama de caja donde el límite superior para atípicos es 48, si una puntuación observada es 50, se considerará:",
    "opciones": [
      "Una puntuación dentro del bigote normal",
      "Un valor atípico, por superar el límite superior de 48",
      "El nuevo cuartil 3"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si en una distribución el índice de curtosis es Cr = +0,02, se concluye que:",
    "opciones": [
      "Es marcadamente leptocúrtica",
      "Su apuntamiento es prácticamente idéntico al de la distribución normal (mesocúrtica)",
      "Es una distribución bimodal platicúrtica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "Si una distribución simétrica tiene varianza S_X^2 = 9 y media = 20, el porcentaje de puntuaciones comprendidas entre 17 y 23 en una distribución normal es aproximadamente:",
    "opciones": [
      "50%",
      "68%",
      "95%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "La suma Σ (X_i - media) para cualquier muestra de tamaño n es:",
    "opciones": [
      "Siempre igual a 0",
      "Igual a n · Media",
      "Igual a la varianza dividida entre n"
    ],
    "correcta": 0
  },

  // ================= UNIDAD 2 =================
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuál de los siguientes es un índice de tendencia central?",
    "opciones": ["La varianza", "La media aritmética", "El rango intercuartílico"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La media aritmética se define fundamentalmente como:",
    "opciones": ["El valor que más se repite en la muestra", "El centro de gravedad de la distribución de frecuencias", "El valor situado exactamente en el percentil 25"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En el cálculo de la media para datos agrupados en intervalos, ¿qué representa Xi?",
    "opciones": ["La frecuencia absoluta del intervalo", "El límite inferior exacto", "El punto medio o marca de clase del intervalo"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Cuando los datos no están agrupados en intervalos, Xi representa:",
    "opciones": ["Los valores individuales o categorías que toma la variable", "El número de sujetos acumulados", "La amplitud del intervalo"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Una propiedad fundamental de la media aritmética establece que la suma de las desviaciones de todos los valores respecto a su media es igual a:",
    "opciones": ["Uno", "Cero", "N (el tamaño muestral)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si a todos los valores de una variable X se les suma una constante 'a' (Y = X + a), la media de la nueva variable Y es:",
    "opciones": ["La media de X multiplicada por a", "La media de X más la constante a", "Exactamente igual a la media de X"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si a todos los valores de una variable X se les multiplica por una constante 'b' (Y = b · X), la nueva media aritmética será:",
    "opciones": ["b multiplicada por la media de X", "La media de X dividida entre b", "Invariable"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Ante una transformación lineal del tipo Y = b · X + a, la media de Y es:",
    "opciones": ["Media(Y) = b + a · Media(X)", "Media(Y) = b · Media(X) + a", "Media(Y) = Media(X)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La suma de los cuadrados de las desviaciones de las puntuaciones respecto a la media aritmética es:",
    "opciones": ["Máxima", "Mínima", "Cero"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué principal desventaja presenta la media aritmética frente a la mediana?",
    "opciones": ["No utiliza todos los datos de la distribución", "Es muy sensible a valores extremos o atípicos (outliers)", "No permite realizar transformaciones algebraicas"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Se puede calcular la media aritmética si la distribución tiene intervalos abiertos en los extremos?",
    "opciones": ["Sí, calculando la mediana de esos intervalos", "No, porque no se puede calcular el punto medio de un intervalo abierto", "Sí, asignándoles frecuencia cero"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La mediana es aquel valor de la variable que deja por debajo de sí al:",
    "opciones": ["25% de los datos", "50% de los datos", "75% de los datos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si disponemos de un número impar de datos ordenados (por ejemplo: 3, 5, 8, 9, 12), la mediana es:",
    "opciones": ["5", "8", "7,4"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si disponemos de un número par de datos ordenados (por ejemplo: 2, 4, 6, 8), la mediana se calcula como:",
    "opciones": ["El valor 4", "La semisuma de los dos valores centrales: (4 + 6) / 2 = 5", "El valor 6"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿A qué percentil equivale exactamente la mediana?",
    "opciones": ["Percentil 25", "Percentil 50", "Percentil 100"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Con qué decil y cuartil coincide el percentil 50?",
    "opciones": ["D5 y Q2", "D2 y Q1", "D5 y Q3"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para localizar el intervalo crítico en el cálculo de la mediana con datos agrupados, se busca en las frecuencias acumuladas el valor que contiene a:",
    "opciones": ["n / 4", "n / 2", "3n / 4"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En la fórmula de cálculo de la mediana e índices de posición, Li representa:",
    "opciones": ["El límite inferior exacto o real del intervalo crítico", "El límite superior aparente", "La frecuencia acumulada"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En la fórmula de la mediana y percentiles, nd representa:",
    "opciones": ["El número total de sujetos", "La frecuencia acumulada por debajo del intervalo crítico", "La frecuencia absoluta del intervalo crítico"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La moda de una distribución se define como:",
    "opciones": ["El promedio ponderado de los datos", "El valor o categoría con mayor frecuencia absoluta", "El valor central una vez ordenados los datos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Una distribución que presenta dos puntuaciones no consecutivas con la frecuencia más alta se denomina:",
    "opciones": ["Amodal", "Unimodal", "Bimodal"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una distribución todas las puntuaciones tienen exactamente la misma frecuencia absoluta, la distribución es:",
    "opciones": ["Amodal (carece de moda)", "Unimodal", "Multimodal"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si los datos están agrupados en intervalos, la moda se aproxima mediante:",
    "opciones": ["La frecuencia acumulada del intervalo", "El punto medio o marca de clase del intervalo modal", "El límite inferior exacto"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuál es el único índice de tendencia central aplicable a variables medidas en escala nominal?",
    "opciones": ["La media", "La mediana", "La moda"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para variables medidas en escala ordinal, el índice de tendencia central más idóneo es:",
    "opciones": ["La media aritmética", "La mediana", "La varianza"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué índice de tendencia central es más adecuado cuando la distribución es marcadamente asimétrica o contiene valores extremos atípicos?",
    "opciones": ["La media aritmética", "La mediana", "La media geométrica"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución perfectamente simétrica y unimodal, la relación entre media, mediana y moda es:",
    "opciones": ["Media > Mediana > Moda", "Media = Mediana = Moda", "Moda > Mediana > Media"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución con asimetría positiva (sesgada a la derecha), habitualmente se cumple que:",
    "opciones": ["Media > Mediana > Moda", "Moda > Mediana > Media", "Media = Mediana = Moda"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución con asimetría negativa (sesgada a la izquierda), habitualmente se cumple que:",
    "opciones": ["Media > Mediana > Moda", "Moda > Mediana > Media", "Media < Mediana < Moda"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Los percentiles son valores que dividen la distribución de frecuencias en:",
    "opciones": ["4 partes iguales", "10 partes iguales", "100 partes iguales"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuántos percentiles distintos se pueden calcular en una distribución continua?",
    "opciones": ["99", "100", "101"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuántos cuartiles dividen la distribución en 4 partes iguales?",
    "opciones": ["3 cuartiles", "4 cuartiles", "2 cuartiles"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuántos deciles dividen la distribución en 10 partes iguales?",
    "opciones": ["10 deciles", "9 deciles", "8 deciles"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El primer cuartil (Q1) deja por debajo de sí al:",
    "opciones": ["10% de las observaciones", "25% de las observaciones", "50% de las observaciones"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El tercer cuartil (Q3) equivale exactamente al percentil:",
    "opciones": ["P30", "P75", "P85"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El decil 7 (D7) equivale al percentil:",
    "opciones": ["P7", "P70", "P75"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Es un percentil un porcentaje?",
    "opciones": ["Sí, son conceptos idénticos", "No, el percentil es un valor concreto de la escala de la variable", "Sí, siempre se expresa con el símbolo %"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si una persona obtiene una puntuación directa correspondiente al Percentil 80 (P80), esto significa que:",
    "opciones": ["Ha respondido correctamente al 80% del examen", "Supera al 80% de los sujetos de su grupo de referencia", "El 80% de los sujetos obtiene una puntuación superior a la suya"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En la fórmula general para calcular el Percentil k: Pk = Li + I · ((k·n/100 - nd) / nc), ¿qué representa 'nc'?",
    "opciones": ["La frecuencia acumulada de la distribución", "La frecuencia absoluta del intervalo crítico", "El número total de sujetos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En la fórmula del Percentil k, 'I' representa:",
    "opciones": ["La amplitud del intervalo crítico", "El índice de asimetría", "El percentil buscado"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una muestra de 5 sujetos las notas son 4, 6, 6, 7 y 7, la media es:",
    "opciones": ["5,5", "6,0", "6,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En la muestra de notas [4, 6, 6, 7, 7], la distribución es:",
    "opciones": ["Unimodal con moda 6", "Bimodal con modas 6 y 7", "Amodal"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si la media de un examen es 5 y el profesor decide sumar 1,5 puntos a cada alumno, la nueva media será:",
    "opciones": ["5,0", "6,5", "7,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si la media de un test es 20 y multiplicamos cada puntuación directa por 1,2, la nueva media es:",
    "opciones": ["20", "21,2", "24"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Dada la transformación Y = 3·X - 2, si la media de X es 10, ¿cuál es la media de Y?",
    "opciones": ["28", "30", "32"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué ocurre con la mediana si a todos los valores de la variable se les suma una constante 'c'?",
    "opciones": ["No se altera", "Queda sumada por la constante c", "Se multiplica por c"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El concepto de 'puntuación diferencial' (x = X - Media) tiene como media siempre:",
    "opciones": ["Uno", "Cero", "La varianza"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para calcular la media ponderada de dos grupos combinados se requiere conocer:",
    "opciones": ["Solo la suma de las medias", "La media y el tamaño muestral (n) de cada grupo", "Únicamente el rango de cada grupo"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si el grupo 1 tiene n1 = 10 con media 5, y el grupo 2 tiene n2 = 10 con media 7, la media combinada es:",
    "opciones": ["5,5", "6,0", "6,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si el grupo 1 tiene n1 = 10 con media 4, y el grupo 2 tiene n2 = 30 con media 8, la media ponderada total es:",
    "opciones": ["6,0", "7,0", "7,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Al calcular percentiles con pocos datos sin agrupar, la amplitud de cada intervalo (I) se asume formalmente como:",
    "opciones": ["0", "1", "0,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si el valor de la variable es 7 (número entero discreto), sus límites exactos son:",
    "opciones": ["6 y 8", "6,5 y 7,5", "6,9 y 7,1"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución acumulada, el porcentaje de casos comprendido entre el percentil 25 y el percentil 75 es exactamente el:",
    "opciones": ["25%", "50%", "75%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El rango o recorrido intercuartílico se define como la distancia entre:",
    "opciones": ["Q3 y Q1", "Q4 y Q1", "Q3 y Q2"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Los índices de posición como los percentiles requieren como mínimo una escala de medida:",
    "opciones": ["Nominal", "Ordinal", "De razón exclusivamente"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si un estudiante obtiene una puntuación correspondiente al Decil 3 (D3), el porcentaje de sujetos con puntuación superior a la suya es:",
    "opciones": ["30%", "70%", "3%"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para calcular la media a partir de frecuencias relativas (pi), se utiliza la expresión:",
    "opciones": ["Suma de (Xi / pi)", "Suma de (Xi · pi)", "Suma de (pi) / N"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una variable cualitativa nominal las frecuencias son: Opción A = 12, Opción B = 25, Opción C = 8, la moda es:",
    "opciones": ["25", "Opción B", "Opción A"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El percentil que deja por encima de sí al 10% de los sujetos es el:",
    "opciones": ["P10", "P90", "P99"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El cuartil que deja por encima de sí al 75% de las observaciones es:",
    "opciones": ["Q1", "Q2", "Q3"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En el cálculo de la media, ¿se ven afectados los resultados si se multiplica cada puntuación por 0?",
    "opciones": ["La media resultante es 0", "La media no cambia", "Es una operación no permitida"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Cuando calculamos percentiles a partir de un histograma, el área total de las barras representa:",
    "opciones": ["La media de la muestra", "El número total de sujetos o el 100% de los datos", "El recorrido intercuartílico"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué medida de tendencia central divide el histograma de frecuencias en dos áreas de igual superficie?",
    "opciones": ["La media", "La mediana", "La moda"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La media aritmética es el punto de apoyo donde la suma de momentos o desviaciones:",
    "opciones": ["Se anula (centro de gravedad físico)", "Es máxima", "Es igual a la desviación típica"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una muestra con valores [1, 2, 3, 4, 100], la medida de tendencia central más representativa es:",
    "opciones": ["La media aritmética (22)", "La mediana (3)", "El rango"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si ordenamos los datos de mayor a menor en vez de menor a mayor, el cálculo de las frecuencias acumuladas para percentiles debe:",
    "opciones": ["Acumularse siempre desde los valores menores hacia los mayores", "Acumularse desde arriba sin importar el orden", "Multiplicarse por -1"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El percentil de orden cero (P0) y el percentil cien (P100):",
    "opciones": ["Se calculan habitualmente con la fórmula estándar", "No se definen como percentiles formales ya que dividen 99 puntos", "Son equivalentes a la media"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para despejar el percentil (k) al que corresponde una puntuación conocida X, la fórmula utilizada es:",
    "opciones": ["k = (100 / n) · [nd + ((X - Li) · nc / I)]", "k = (n / 100) · [Li + nd]", "k = (X - Media) / Desviación"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución con intervalos de diferente amplitud, la moda debe buscarse en el intervalo con mayor:",
    "opciones": ["Frecuencia absoluta simple", "Densidad de frecuencia (ni / I)", "Frecuencia acumulada"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Cuál de las siguientes afirmaciones sobre la mediana es VERDADERA?",
    "opciones": ["Utiliza en su cálculo el valor algebraico de todas las observaciones", "No se ve afectada si modificamos el valor del dato máximo extremo", "Solo se puede calcular para variables cualitativas nominales"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una muestra de 10 sujetos todos obtienen una puntuación de 8, la media y la varianza de las puntuaciones son respectivamente:",
    "opciones": ["8 y 8", "8 y 0", "0 y 8"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si multiplicamos cada valor por -1, la nueva media aritmética:",
    "opciones": ["Permanece positiva", "Cambia de signo respecto a la original", "Se vuelve cero"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿En qué nivel de medida se encuentra autorizado el cálculo de la media aritmética?",
    "opciones": ["Nominal", "Ordinal", "Intervalo y de razón"],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Al calcular la mediana para datos agrupados en intervalos, si n/2 coincide exactamente con la frecuencia acumulada del intervalo inferior, la mediana es:",
    "opciones": ["El punto medio del intervalo", "El límite exacto común entre ambos intervalos", "Cero"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si el Decil 5 de una distribución es 40, podemos afirmar con certeza que:",
    "opciones": ["La media es 40", "La mediana es 40", "La moda es 40"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si el Percentil 25 es 15 y el Percentil 75 es 35, el recorrido semi-intercuartílico ((Q3 - Q1)/2) vale:",
    "opciones": ["20", "10", "25"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La mediana es un caso particular de percentil correspondiente a:",
    "opciones": ["k = 25", "k = 50", "k = 75"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué representa 'k · n / 100' en la fórmula de posición?",
    "opciones": ["El orden o número de caso acumulado correspondiente a dicho percentil", "El valor exacto de la variable", "La amplitud total"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una muestra de 200 sujetos queremos hallar el percentil 40, el valor acumulado de búsqueda (k·n/100) es:",
    "opciones": ["40", "80", "100"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución unimodal simétrica con media = 50, ¿cuánto valen la mediana y la moda?",
    "opciones": ["Mediana = 50 y Moda = 50", "Mediana = 25 y Moda = 50", "No se puede saber sin las frecuencias"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si una distribución tiene una media de 30 y una mediana de 20, la forma de la distribución es predominantemente:",
    "opciones": ["Simétrica", "Asimétrica positiva", "Asimétrica negativa"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si una distribución tiene una media de 18 y una mediana de 24, la forma de la distribución tiende a ser:",
    "opciones": ["Asimétrica negativa", "Asimétrica positiva", "Simétrica perfecta"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Por qué se prefiere calcular la media con datos sin agrupar cuando es posible?",
    "opciones": ["Porque el punto medio del intervalo es una aproximación que introduce error", "Porque la fórmula sin agrupar es más compleja", "Porque con intervalos no se puede calcular la media"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La suma de las frecuencias absolutas simples de una distribución (∑ ni) es igual a:",
    "opciones": ["Uno", "El tamaño total de la muestra (n)", "100"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La suma de las frecuencias relativas simples de una distribución (∑ pi) es igual a:",
    "opciones": ["n", "1 (o 100 si son porcentajes)", "0"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una tabla de intervalos [10-19], [20-29], los límites exactos del primer intervalo son:",
    "opciones": ["10 y 19", "9,5 y 19,5", "10,5 y 18,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para el intervalo de límites exactos 9,5 a 19,5, la amplitud (I) es:",
    "opciones": ["9", "10", "19,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Para el intervalo con límites exactos 9,5 y 19,5, el punto medio (Xi) es:",
    "opciones": ["14", "14,5", "15"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si conocemos las frecuencias acumuladas na, la frecuencia absoluta del intervalo k (nk) se obtiene mediante:",
    "opciones": ["na(k) + na(k-1)", "na(k) - na(k-1)", "na(k) / n"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "El percentil 90 deja por debajo de sí al:",
    "opciones": ["10% de los sujetos", "90% de los sujetos", "99% de los sujetos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué percentil coincide con el decil 2 (D2)?",
    "opciones": ["Percentil 2", "Percentil 20", "Percentil 25"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "¿Qué percentil coincide con el decil 8 (D8)?",
    "opciones": ["Percentil 8", "Percentil 80", "Percentil 88"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si una puntuación individual es idéntica a la media de su grupo, su puntuación diferencial es:",
    "opciones": ["1", "0", "Indeterminada"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En una distribución trimodal existen:",
    "opciones": ["Tres modas distintas", "Tres valores consecutivos de baja frecuencia", "Una moda dividida entre tres"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una distribución de frecuencias agrupada en intervalos el intervalo con mayor frecuencia absoluta es [20 - 24] (límites exactos 19,5 - 24,5), la moda es:",
    "opciones": ["20", "22", "24,5"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Si en una muestra se duplica cada puntuación y luego se resta 4, la nueva media se calcula como:",
    "opciones": ["Media anterior - 4", "2 · (Media anterior) - 4", "2 · (Media anterior)"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Un percentil informa principalmente sobre:",
    "opciones": ["La dispersión absoluta de la muestra", "La posición relativa de un individuo respecto a su grupo de referencia", "La forma geométrica del sesgo"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "La propiedad que establece que ∑ (Xi - Media) = 0 se cumple:",
    "opciones": ["Solo en distribuciones simétricas", "En cualquier conjunto de datos numéricos cuantitativos", "Únicamente si no hay valores repetidos"],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "Al comparar dos sujetos de grupos diferentes, los índices de posición como los percentiles permiten:",
    "opciones": ["Comparar su rendimiento relativo independientemente de las unidades de medida originales", "Sumar directamente sus puntuaciones directas", "Calcular la covarianza entre grupos"],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "En un conjunto de datos donde la variable es el estado civil (soltero, casado, viudo, divorciado), la medida de tendencia central apropiada es:",
    "opciones": ["La media", "La mediana", "La moda"],
    "correcta": 2
  },

  // ================= UNIDAD 1 =================
  {
    "tema": "Unidad 1",
    "pregunta": "El proceso por el cual se asignan números a objetos o características según determinadas reglas se denomina:",
    "opciones": [
      "muestreo",
      "estadística",
      "medición"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Mediante la Estadística Descriptiva se organizan y resumen conjuntos de observaciones procedentes de:",
    "opciones": [
      "muestras exclusivamente",
      "muestras aleatorias exclusivamente",
      "muestras o poblaciones totales"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La estadística inferencial:",
    "opciones": [
      "permite analizar descriptivamente la muestra bajo estudio",
      "no tiene en cuenta las leyes de probabilidad",
      "permite realizar generalizaciones a la población con una muestra"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Un estadístico:",
    "opciones": [
      "se puede utilizar para estimar algún parámetro de la población",
      "adopta el mismo valor en cada muestra",
      "coincide con el parámetro cuando el muestreo es probabilístico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable Género, con las categorías Hombre y Mujer, está medida en una escala:",
    "opciones": [
      "de razón",
      "ordinal",
      "nominal"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable X, puntuaciones en una prueba de fluidez verbal recogidas en la distribución (8-9: 20M/12V, 6-7: 16M/13V, 4-5: 10M/17V, 2-3: 8M/10V, 0-1: 6M/8V), es:",
    "opciones": [
      "dicotómica",
      "cualitativa",
      "cuantitativa"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Los datos de fluidez verbal (X) agrupados en intervalos (8-9, 6-7, 4-5, 2-3, 0-1) para el grupo de mujeres pueden representarse adecuadamente mediante un:",
    "opciones": [
      "histograma",
      "diagrama de sectores",
      "diagrama de dispersión"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable 'tipo de trastorno psicológico' puede adoptar los valores 'depresión' y 'trastorno de personalidad'. ¿Qué nivel de medida presenta?",
    "opciones": [
      "Nominal",
      "Ordinal",
      "De razón"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable 'Poder adquisitivo' con categorías Bajo (1), Medio (2) y Alto (3) está medida en una escala:",
    "opciones": [
      "de razón",
      "ordinal",
      "nominal"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En un gráfico de frecuencia absoluta acumulada (na) del poder adquisitivo con valores acumulados: Bajo(1)=10, Medio(2)=40 y Alto(3)=45, el número de familias con nivel alto es:",
    "opciones": [
      "5",
      "45",
      "95"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Para que tenga sentido calcular las frecuencias acumuladas de una variable, ésta debe ser, como mínimo:",
    "opciones": [
      "nominal",
      "ordinal",
      "de intervalo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Al clasificar a los sujetos en grupo 'clínico' (enfermos) y 'no clínico' (sanos), la variable 'grupo' es:",
    "opciones": [
      "de intervalo",
      "nominal",
      "politómica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si en un cuestionario de depresión aplicado a 300 personas del grupo clínico la proporción (pi) en el intervalo 4-8 es 0,11, la frecuencia absoluta (ni) de dicho intervalo es:",
    "opciones": [
      "33",
      "17",
      "11"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "El número de sujetos de una muestra que realizaron correctamente una tarea de discriminación en un experimento psicofísico es 80, lo que representa el 40% de la muestra. ¿Cuál es el número total de sujetos de la muestra?",
    "opciones": [
      "200",
      "320",
      "500"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En una distribución acumulada de edad con límites exactos donde la frecuencia absoluta acumulada para 20,5 es 50 y para 23,5 es 100, el número de sujetos con edades comprendidas entre 20,5 y 23,5 es:",
    "opciones": [
      "22",
      "50",
      "100"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Las puntuaciones de una distribución de frecuencias están agrupadas en 4 intervalos ordenados de menor a mayor, siendo los puntos medios de estos intervalos: 2, 5, 8 y 11. La amplitud de los intervalos:",
    "opciones": [
      "es 2",
      "es 3",
      "no se puede calcular"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En un polígono de frecuencias de conductas obsesivas (X) con frecuencias absolutas: X=1: 10, X=2: 20, X=3: 70, X=4: 60, X=5: 30, X=6: 10, el número total de enfermos de la muestra es:",
    "opciones": [
      "70",
      "80",
      "200"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Un gráfico que representa en el eje horizontal los valores de una variable cuantitativa discreta y en el eje vertical sus frecuencias uniendo los puntos con segmentos de línea recta es:",
    "opciones": [
      "un histograma",
      "un diagrama de dispersión",
      "un polígono de frecuencias"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si en una prueba de competencia lectora los alumnos más avanzados (bachillerato) obtienen mayoritariamente puntuaciones altas, concentrándose la curva a la derecha con una cola hacia los valores bajos, la distribución es:",
    "opciones": [
      "asimétrica positiva",
      "asimétrica negativa",
      "simétrica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En una escala de intervalo se han asignado a tres sujetos los valores X=0, X=3, y X=6. Con esta escala es correcto afirmar que:",
    "opciones": [
      "el tercer sujeto con X=6 tiene el doble de la variable medida que el segundo sujeto con X=3",
      "el primer sujeto presenta carencia absoluta de variable medida",
      "la diferencia entre X=0 y X=3 es la misma que entre X=3 y X=6 en la variable medida"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En una distribución agrupada en intervalos cuyas clases son 16-21, 22-27, 28-33, 34-39, etc. (límites exactos 15,5-21,5; 21,5-27,5...), la amplitud de los intervalos es:",
    "opciones": [
      "5",
      "4",
      "6"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable 'número de asignaturas matriculadas en la UNED' (que solo admite valores enteros aislados como 1, 2, 3...) es:",
    "opciones": [
      "de intervalo",
      "continua",
      "discreta"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Dadas tres formas de agrupar datos: Distribución 1 (intervalos 1-2, 3-4, 5-6, 7-8, 9-10), Distribución 2 (0-2, 3-5, 6-8, 9-11) y Distribución 3 (valores sin agrupar 1, 2, 3, 4, 5, 6, 7 o más), ¿cuál está agrupada en intervalos de amplitud 2?",
    "opciones": [
      "La distribución 1",
      "La distribución 2",
      "La distribución 3"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "¿Cuáles son los límites exactos del intervalo aparente 32,74 - 32,75 (unidad de medida = 0,01)?",
    "opciones": [
      "32,73 - 32,76",
      "32,735 - 32,755",
      "32,745 - 32,755"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En un diagrama de sectores de trastornos psicológicos donde el 'Trastorno por Estrés Postraumático' ocupa el 45%, si participan 60 víctimas en el proyecto, ¿cuántos presentarían este trastorno?",
    "opciones": [
      "27",
      "45",
      "75"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En la notación estadística habitual, los parámetros poblacionales se representan mediante:",
    "opciones": [
      "letras latinas mayúsculas (como X, S)",
      "letras griegas (como μ, σ)",
      "números subindexados exclusivamente"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si una característica observada en los elementos de una investigación presenta una única modalidad idéntica para todos los sujetos, se denomina:",
    "opciones": [
      "constante",
      "variable cualitativa dicotómica",
      "parámetro muestral"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable 'Estado civil' (soltero, casado, divorciado, viudo) es una variable:",
    "opciones": [
      "cualitativa dicotómica",
      "cuasicuantitativa ordinal",
      "cualitativa politómica"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En una escala de medida ordinal, los números asignados a las distintas categorías permiten establecer relaciones de:",
    "opciones": [
      "igualdad/desigualdad y orden (mayor que / menor que)",
      "igualdad de diferencias entre valores sucesivos",
      "razón o cociente entre valores absolutos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La diferencia fundamental entre una escala de intervalo y una escala de razón radica en que:",
    "opciones": [
      "la escala de razón carece de unidad de medida constante",
      "en la escala de razón el cero es absoluto (ausencia del rasgo) y en la de intervalo es relativo o arbitrario",
      "en la escala de intervalo se pueden calcular razones y cocientes entre valores"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La temperatura medida en grados centígrados (ºC) pertenece a una escala:",
    "opciones": [
      "ordinal",
      "de intervalo",
      "de razón"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "El tiempo de reacción ante un estímulo sonoro (en milisegundos) está medido en una escala:",
    "opciones": [
      "de razón",
      "de intervalo",
      "ordinal"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si un sujeto A tarda 400 ms en responder y un sujeto B tarda 200 ms, es legítimo afirmar que 'A tarda el doble que B' porque la variable está medida en una escala:",
    "opciones": [
      "de intervalo",
      "ordinal",
      "de razón"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Las puntuaciones directas obtenidas en un test psicométrico estandarizado de inteligencia o de ansiedad se consideran convencionalmente medidas en escala:",
    "opciones": [
      "de razón",
      "de intervalo",
      "nominal politómica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Una variable cuantitativa para la cual siempre es posible encontrar, en teoría, un valor intermedio entre dos valores dados cualesquiera es:",
    "opciones": [
      "discreta",
      "continua",
      "cuasicuantitativa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La variable 'número de errores cometidos por un participante en un laberinto' es una variable:",
    "opciones": [
      "cuantitativa continua",
      "cuantitativa discreta",
      "cualitativa politómica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La suma de todas las frecuencias relativas o proporciones (pi) de una distribución de frecuencias es siempre igual a:",
    "opciones": [
      "el tamaño muestral (n)",
      "100",
      "1"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "El porcentaje (Pi) correspondiente a una categoría de la variable se obtiene mediante la fórmula:",
    "opciones": [
      "Pi = pi * 100",
      "Pi = ni / 100",
      "Pi = na * 100"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En una distribución con variables de escala nominal (como 'Tipo de bachillerato' o 'Color de ojos'), ¿por qué carece de sentido calcular frecuencias acumuladas?",
    "opciones": [
      "porque sus frecuencias relativas siempre suman 100",
      "porque las categorías no admiten un orden intrínseco o jerarquía fija",
      "porque en escalas nominales solo se pueden calcular frecuencias relativas pero no absolutas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si los datos de una variable continua están dados en números enteros (unidad de medida U = 1), los límites exactos del intervalo aparente 10 - 14 son:",
    "opciones": [
      "9,5 a 14,5",
      "10,0 a 14,0",
      "9,95 a 14,05"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Para el intervalo con límites aparentes 10 - 14, el punto medio o marca de clase (PM) es:",
    "opciones": [
      "11,5",
      "12",
      "12,5"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si una variable tiene puntuaciones con un decimal (U = 0,1) y un intervalo aparente es 4,5 - 5,4, su límite inferior exacto (LIE) y superior exacto (LSE) son:",
    "opciones": [
      "4,0 a 5,5",
      "4,45 a 5,45",
      "4,495 a 5,405"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "La amplitud de un intervalo (I) se calcula formalmente restando:",
    "opciones": [
      "el límite superior aparente menos el límite inferior aparente (LSA - LIA)",
      "el límite superior exacto menos el límite inferior exacto (LSE - LIE)",
      "la suma de los límites dividida entre dos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Un intervalo situado en los extremos que carece formalmente de límite inferior o de límite superior (por ejemplo, '65 años o más') se denomina:",
    "opciones": [
      "intervalo abierto",
      "intervalo ficticio",
      "intervalo nulo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Para representar gráficamente una variable cuantitativa continua con datos agrupados en intervalos de clase, el gráfico más adecuado es:",
    "opciones": [
      "el diagrama de barras separadas",
      "el diagrama de sectores",
      "el histograma"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "En un histograma, los rectángulos verticales se dibujan contiguos (sin espacios entre ellos) porque:",
    "opciones": [
      "la variable representada es cualitativa continua",
      "las bases de las barras se levantan sobre los límites exactos de los intervalos",
      "representa frecuencias acumuladas en lugar de frecuencias absolutas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Para estudiar conjuntamente la relación entre dos variables cuantitativas mediante una nube de puntos se utiliza:",
    "opciones": [
      "un diagrama de dispersión",
      "un histograma acumulativo conjunto",
      "un ciclograma"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Una distribución de frecuencias donde las mayores concentraciones de datos se sitúan en las puntuaciones bajas de la variable y la cola se alarga hacia la derecha presenta:",
    "opciones": [
      "asimétrica negativa",
      "asimétrica positiva",
      "distribución mesocúrtica simétrica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Una distribución en la que la mayoría de los estudiantes obtienen notas muy altas en un examen fácil y la cola de frecuencias se alarga hacia los valores bajos (a la izquierda) tiene:",
    "opciones": [
      "asimétrica negativa",
      "asimétrica positiva",
      "simétrica perfecta"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "Si una distribución de frecuencias es simétrica:",
    "opciones": [
      "las dos mitades de la curva respecto a su punto central son superponibles",
      "la variabilidad de los datos es obligatoriamente igual a cero",
      "todas las frecuencias de los intervalos tienen exactamente el mismo valor"
    ],
    "correcta": 0
  },

  // ================= TEMA 1 AMPLIACIÓN =================
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Un grupo de investigadores de la UNED estudia la comprensión lectora de los estudiantes de la Facultad de Psicología evaluando a 2000 estudiantes. ¿Cuál es la población objeto de estudio?",
    "opciones": [
      "Los 2000 estudiantes evaluados",
      "Los estudiantes de Psicología de la UNED",
      "Los estudiantes de la UNED en general"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Las variables medidas en una escala nominal:",
    "opciones": [
      "solo admiten dos valores posibles",
      "admiten relaciones de orden",
      "admiten dos o más valores"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En el marco del método científico y la estadística inferencial, a las propiedades numéricas descriptivas de una población se les denomina:",
    "opciones": [
      "estadísticos",
      "parámetros",
      "estimadores muestrales"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una investigación sobre la eficacia de un fármaco se mide el 'tiempo en milisegundos que tarda un sujeto en encontrar la salida de un laberinto', dicha variable actúa metodológicamente como:",
    "opciones": [
      "variable independiente",
      "variable dependiente",
      "variable extraña"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un diseño experimental donde se administran tres tipos de tratamientos ('Fármaco A', 'Fármaco B' y 'Fármaco C'), la variable 'tipo de fármaco' es:",
    "opciones": [
      "cualitativa politómica",
      "cuasicuantitativa ordinal",
      "cuantitativa discreta"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "¿Cuáles de las siguientes escalas de medida cuentan con un valor cero en su estructura?",
    "opciones": [
      "solo la de intervalo",
      "solo la de razón",
      "tanto la de intervalo como la de razón"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si dos sujetos obtienen en una prueba de CI (medida en escala de intervalo) puntuaciones de 70 y 140 respectivamente, es correcto afirmar que:",
    "opciones": [
      "el segundo sujeto es el doble de inteligente que el primero",
      "el segundo sujeto supera al primero en 70 unidades de medida",
      "las dos afirmaciones anteriores son correctas"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La variable 'Nivel de estudios finalizados' (Sin estudios, Básicos, Medios, Licenciatura, Doctorado) presenta una escala de medida:",
    "opciones": [
      "nominal",
      "ordinal",
      "de intervalo"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Cuando se quiere representar gráficamente la distribución conjunta de dos variables cualitativas (o al menos una cualitativa) organizadas en una tabla de doble entrada, el gráfico adecuado es:",
    "opciones": [
      "el diagrama de barras conjunto",
      "el diagrama de dispersión",
      "el polígono de frecuencias simple"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para comparar gráficamente las puntuaciones en una variable entre dos grupos que tienen tamaños muestrales diferentes (por ejemplo, n1 = 300 y n2 = 200), se debe utilizar en el eje de ordenadas:",
    "opciones": [
      "las frecuencias absolutas (ni)",
      "las frecuencias absolutas acumuladas (na)",
      "las frecuencias relativas o proporciones (pi)"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La rama de la estadística que se ocupa de los aspectos puramente formales y normativos del método matemático se denomina:",
    "opciones": [
      "estadística aplicada",
      "estadística teórica",
      "estadística inferencial"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En la distribución de frecuencias de una variable continua agrupada en intervalos con números enteros (U = 1), ¿cuál es la amplitud del intervalo 17 - 20?",
    "opciones": [
      "3",
      "4",
      "3,5"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para una variable continua con datos en números enteros, los límites exactos correspondientes al intervalo 20 - 24 son:",
    "opciones": [
      "19,5 y 24,5",
      "20,0 y 24,0",
      "19,95 y 24,05"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tabla de distribución con proporciones acumuladas (Pa), si el intervalo 13-15 tiene Pa = 0,24 y el intervalo anterior 10-12 tiene Pa = 0,10, la proporción de casos que se encuentran en el intervalo 13-15 es:",
    "opciones": [
      "0,34",
      "0,14",
      "0,24"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una muestra aleatoria representativa de estudiantes de Secundaria de una Comunidad Autónoma concreta, las conclusiones obtenidas:",
    "opciones": [
      "se pueden generalizar a todos los estudiantes de Secundaria de esa Comunidad Autónoma",
      "se pueden generalizar a toda la población española de Secundaria",
      "no se pueden generalizar a ninguna población"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "El diagrama de barras acumulativo es una modalidad gráfica que solo resulta adecuada para variables:",
    "opciones": [
      "nominales y ordinales",
      "ordinales y cuantitativas discretas",
      "cuantitativas continuas agrupadas en intervalos"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La variable 'número de personas detenidas por delitos' o 'número de hijos por familia' está clasificada como:",
    "opciones": [
      "cuantitativa continua en escala de intervalo",
      "cuantitativa discreta en escala de razón",
      "cuasicuantitativa en escala ordinal"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si los puntos medios de cuatro intervalos consecutivos en una distribución agrupada son 10, 15, 20 y 25, la amplitud de los intervalos es igual a:",
    "opciones": [
      "4",
      "5",
      "10"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Una variable dicotómica que asigna el código 1 a 'Tiene diagnóstico de depresión' y el código 2 a 'No tiene diagnóstico de depresión' pertenece a una escala:",
    "opciones": [
      "nominal",
      "ordinal",
      "de razón"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un polígono de frecuencias (o diagrama de líneas) de una variable cuantitativa continua agrupada en clases, los puntos del gráfico se sitúan a la altura de las frecuencias sobre:",
    "opciones": [
      "los límites inferiores aparentes",
      "los límites superiores exactos",
      "los puntos medios (o marcas de clase) de cada intervalo"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una muestra de N = 250 sujetos, las frecuencias relativas acumuladas de los tres primeros intervalos son pa1 = 0,12, pa2 = 0,36 y pa3 = 0,60. ¿Cuál es la frecuencia absoluta (n3) del tercer intervalo?",
    "opciones": [
      "24",
      "60",
      "90"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tabla de distribución de frecuencias de 50 observaciones, la frecuencia absoluta acumulada del intervalo 20 - 29 es na = 38 y la del intervalo inmediatamente anterior (10 - 19) es na = 22. El porcentaje de casos (P) que caen dentro del intervalo 20 - 29 es:",
    "opciones": [
      "16%",
      "32%",
      "44%"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una distribución de frecuencias en la que N = 120 presenta un intervalo aparente 15 - 19 con un porcentaje acumulado Pa = 75% y el intervalo anterior tiene Pa = 45%, la frecuencia absoluta (ni) de dicho intervalo 15 - 19 es:",
    "opciones": [
      "30",
      "36",
      "42"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tabla de frecuencias agrupadas con datos de tiempos de reacción (U = 1 ms), un intervalo aparente es 240 - 279. Su amplitud exacta (I) y su marca de clase (PM) son, respectivamente:",
    "opciones": [
      "I = 39 y PM = 259,5",
      "I = 40 y PM = 259,5",
      "I = 40 y PM = 260"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Se administra un test a 40 pacientes y las frecuencias absolutas por niveles de gravedad son: Leve (ni = 14), Moderado (ni = 18) y Grave (ni = 8). ¿Cuál es la proporción relativa acumulada (pa) de la categoría 'Moderado'?",
    "opciones": [
      "0,45",
      "0,80",
      "0,32"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una variable continua está medida con una precisión de décimas (U = 0,1) y un intervalo de clase tiene los límites exactos 14,95 - 19,95, ¿cuál es su intervalo de límites aparentes o informados?",
    "opciones": [
      "14,9 - 19,9",
      "15,0 - 19,9",
      "15,0 - 20,0"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un histograma donde los intervalos tienen distinta amplitud, la altura del rectángulo vertical correspondiente a cada intervalo debe ser proporcional a:",
    "opciones": [
      "la frecuencia absoluta directa (ni)",
      "la densidad de frecuencia (ni / I)",
      "el punto medio del intervalo (PM)"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una investigación se clasifica el nivel de satisfacción laboral en tres grados (Bajo, Medio, Alto). Si la frecuencia absoluta acumulada en 'Bajo' es 15, en 'Medio' es 45 y el total de la muestra es N = 60, ¿cuántos trabajadores tienen nivel 'Alto'?",
    "opciones": [
      "15",
      "30",
      "45"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tabla de distribución de frecuencias acumuladas, el número de sujetos que han obtenido una puntuación menor o igual que el límite exacto superior de un intervalo viene dado directamente por:",
    "opciones": [
      "su frecuencia absoluta simple (ni)",
      "su frecuencia absoluta acumulada (na)",
      "la semisuma de las frecuencias de la tabla"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un estudio psicofísico se mide el umbral de detección auditiva en decibelios (escala continua). Si un intervalo informado es 25 - 34 (unidad de medida U = 1 dB), el intervalo comprende exactamente un número de unidades enteras igual a:",
    "opciones": [
      "9",
      "10",
      "11"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un estudio sobre el estrés en el ámbito laboral, los participantes son clasificados en tres grupos según su sector: 'Sanidad', 'Educación' e 'Industria'. Esta variable está medida en una escala:",
    "opciones": [
      "ordinal",
      "nominal",
      "de razón"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La proporción acumulada (pa) correspondiente al último intervalo o categoría superior de una distribución de frecuencias es siempre igual a:",
    "opciones": [
      "1,00",
      "100",
      "n (tamaño muestral)"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "¿Cuál de las siguientes variables constituye un ejemplo de variable cuasicuantitativa u ordinal?",
    "opciones": [
      "Puesto obtenido en una carrera de velocidad (1º, 2º, 3º)",
      "Número de pulsaciones por minuto en reposo",
      "Nacionalidad de los participantes en un congreso"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si los límites exactos de un intervalo de clase son 19,5 y 29,5, la amplitud (I) de dicho intervalo es igual a:",
    "opciones": [
      "9",
      "10",
      "11"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una distribución de frecuencias con una muestra de 80 participantes, si un intervalo tiene una frecuencia absoluta ni = 16, su porcentaje correspondiente (Pi) es:",
    "opciones": [
      "16%",
      "20%",
      "25%"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "El tipo de representación gráfica más idóneo para reflejar las frecuencias acumuladas de una variable cuantitativa continua agrupada en intervalos es:",
    "opciones": [
      "el polígono de frecuencias acumuladas (ojiva)",
      "el diagrama de sectores circular",
      "el diagrama de dispersión"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para la variable 'nivel socioeconómico' codificada como Bajo = 1, Medio = 2 y Alto = 3, la asignación de números refleja relaciones de:",
    "opciones": [
      "orden y equivalencia de intervalos numéricos",
      "únicamente igualdad y orden jerárquico",
      "razón con cero absoluto"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si un investigador registra el número de hijos que tiene cada familia en una muestra de 50 hogares, la variable analizada es:",
    "opciones": [
      "cuantitativa discreta en escala de razón",
      "cuantitativa continua en escala de intervalo",
      "cualitativa politómica en escala ordinal"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una variable continua presenta medidas redondeadas al número entero (U = 1) y el intervalo aparente es 50 - 59, su punto medio o marca de clase (PM) es:",
    "opciones": [
      "54",
      "54,5",
      "55"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un estudio sobre memoria de trabajo, la media obtenida en la muestra se simboliza como un estadístico mediante letras:",
    "opciones": [
      "latinas, como X̄",
      "griegas, como μ",
      "griegas, como σ"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una investigación se evalúa a una muestra aleatoria de 1600 ciudadanos españoles mayores de edad para conocer su opinión sobre el principal problema del país. La población objeto de estudio de esta investigación es:",
    "opciones": [
      "los 1600 ciudadanos encuestados",
      "la población española mayor de edad",
      "el censo total de la población europea"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una encuesta realizada a una muestra de 1600 ciudadanos el 52,5% opina que el desempleo es el principal problema del país, dicho porcentaje (52,5%) es el valor de:",
    "opciones": [
      "un parámetro",
      "un estadístico",
      "una variable continua"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Las variables dicotómicas se caracterizan formalmente porque:",
    "opciones": [
      "solo admiten dos categorías o valores posibles",
      "admiten tres o más categorías ordenadas",
      "poseen siempre unidad de medida física constante"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una distribución de frecuencias agrupada en intervalos, los puntos medios (marcas de clase) consecutivos son 11, 14, 17, 20 y 23. La amplitud (I) de dichos intervalos es igual a:",
    "opciones": [
      "2",
      "3",
      "4"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para un intervalo de una variable continua (U = 1) cuyo punto medio es PM = 11 y su amplitud es I = 3, los límites exactos de dicho intervalo son:",
    "opciones": [
      "9,5 a 12,5",
      "10,0 a 12,0",
      "10,5 a 13,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una muestra de 150 participantes las frecuencias acumuladas de los tres primeros intervalos son na1 = 15, na2 = 36 y na3 = 87, la frecuencia relativa simple (pi) del tercer intervalo es:",
    "opciones": [
      "0,34",
      "0,58",
      "0,76"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si deseamos calcular los límites exactos para una puntuación observada de 18,56 registrada con dos cifras decimales (unidad de medida U = 0,01), dichos límites son:",
    "opciones": [
      "18,55 a 18,56",
      "18,555 a 18,565",
      "18,560 a 18,570"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tarea psicofísica se cronometra el tiempo de reacción en milisegundos que tarda un sujeto en pulsar una tecla. Esta variable dependiente se encuentra en una escala de medida:",
    "opciones": [
      "ordinal",
      "de intervalo",
      "de razón"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para una distribución agrupada en intervalos donde una de las clases aparentes es 381 - 400 (con U = 1 ms), los límites exactos correspondientes son:",
    "opciones": [
      "380,5 a 400,5",
      "380,0 a 401,0",
      "381,5 a 400,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En el intervalo informado 381 - 400 (con datos enteros, U = 1), el valor del punto medio o marca de clase (PM) es:",
    "opciones": [
      "390,0",
      "390,5",
      "391,0"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un experimento de laboratorio con animales, el tiempo que tarda una rata en alcanzar la salida de un laberinto actúa como:",
    "opciones": [
      "variable independiente",
      "variable dependiente",
      "variable de control"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una investigación clínica se comparan cuatro tipos distintos de fármacos antidepresivos administrados a los grupos, la variable 'tipo de fármaco' es:",
    "opciones": [
      "cualitativa politómica",
      "cuasicuantitativa ordinal",
      "cuantitativa discreta"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una investigación se recogen datos de una muestra sobre la variable 'lugar de nacimiento', registrando más de diez provincias españolas distintas. Esta variable se clasifica como:",
    "opciones": [
      "cualitativa dicotómica",
      "cualitativa politómica",
      "cuantitativa discreta"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Al registrar en una muestra la variable 'número de personas detenidas por delitos fiscales' en distintos municipios, su escala de medida es:",
    "opciones": [
      "nominal",
      "de intervalo",
      "de razón"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en un cuestionario una pregunta sobre presencia de acoso laboral solo admite las respuestas 'Sí' y 'No', la variable resultante es:",
    "opciones": [
      "politómica",
      "dicotómica",
      "de razón"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para comparar de manera gráfica y precisa dos grupos que tienen tamaños muestrales diferentes (por ejemplo, n1 = 60 y n2 = 180) en una misma variable, en el eje de ordenadas es preceptivo utilizar:",
    "opciones": [
      "frecuencias absolutas simples",
      "frecuencias relativas (o porcentajes)",
      "frecuencias absolutas acumuladas"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Al representar simultáneamente la distribución de dos variables cualitativas (por ejemplo, nivel de estudios y género) para comparar ambos grupos, el gráfico adecuado es:",
    "opciones": [
      "un diagrama de dispersión",
      "un diagrama de barras conjunto (adosadas o agrupadas)",
      "un histograma contiguo"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si un estudio sobre rendimiento académico extrae una muestra aleatoria y representativa de estudiantes de Secundaria de una sola Comunidad Autónoma, sus conclusiones científicas:",
    "opciones": [
      "pueden generalizarse a la población de Secundaria de dicha Comunidad Autónoma",
      "pueden generalizarse a toda la población escolar europea",
      "no admiten ningún tipo de generalización estadística"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "¿Cuál de las siguientes escalas de medida carece totalmente de un valor cero que represente ausencia total de la propiedad medida?",
    "opciones": [
      "la escala de razón",
      "la escala de intervalo",
      "la escala de frecuencias"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una escala de medida de razón, si un sujeto registra un valor de 0 en la variable 'número de ausencias al puesto de trabajo', dicho cero indica:",
    "opciones": [
      "un origen arbitrario fijado por convenio",
      "ausencia total o empírica de la propiedad evaluada",
      "que la variable debe reclasificarse como nominal"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una distribución de frecuencias presenta su intervalo superior definido formalmente como '60 años o más', nos encontramos ante:",
    "opciones": [
      "un intervalo ficticio",
      "un intervalo abierto",
      "un error de tabulación"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En un diagrama circular o de sectores, la amplitud en grados sexagesimales de un sector correspondiente a una categoría que agrupa al 25% de la muestra es igual a:",
    "opciones": [
      "25 grados",
      "90 grados",
      "180 grados"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una categoría de una variable nominal reúne al 40% de los sujetos analizados en una muestra, ¿cuántos grados sexagesimales abarcará en un diagrama de sectores?",
    "opciones": [
      "40 grados",
      "120 grados",
      "144 grados"
    ],
    "correcta": 2
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La suma de todas las frecuencias absolutas simples (Σ ni) de una distribución de frecuencias coincide exactamente con:",
    "opciones": [
      "el número total de intervalos",
      "el tamaño total de la muestra (n)",
      "la última frecuencia relativa de la serie"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una muestra de n = 200 observaciones un intervalo tiene una frecuencia relativa pi = 0,18, el número absoluto de observaciones (ni) en ese intervalo es:",
    "opciones": [
      "18",
      "36",
      "54"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una distribución ordenada con N = 80 sujetos, la frecuencia acumulada del tercer intervalo es na3 = 48. ¿Qué porcentaje de la muestra presenta puntuaciones iguales o inferiores al límite exacto superior de dicho intervalo?",
    "opciones": [
      "48%",
      "60%",
      "75%"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para una variable cualitativa medida en escala nominal (por ejemplo, 'Grupo sanguíneo': A, B, AB, 0), el índice descriptivo de tendencia central adecuado es:",
    "opciones": [
      "la media aritmética",
      "la moda",
      "la mediana"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para una variable cuantitativa continua agrupada en intervalos regulares de amplitud constante, el gráfico donde las áreas de los rectángulos son proporcionales a las frecuencias es:",
    "opciones": [
      "el histograma",
      "el ciclograma",
      "el diagrama de dispersión"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La disciplina estadística que se encarga de recoger, clasificar, resumir y representar visualmente las puntuaciones de un grupo observado se define como:",
    "opciones": [
      "Estadística Descriptiva",
      "Estadística Inferencial",
      "Contraste de Hipótesis"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La Estadística Inferencial se fundamenta obligatoriamente en:",
    "opciones": [
      "el cálculo de probabilidades para extrapolar resultados muestrales a la población",
      "la tabulación no numérica de variables cualitativas exclusivamente",
      "la certeza matemática libre de todo margen de error"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La media calculada a partir de las puntuaciones de todos los individuos que componen una población completa es:",
    "opciones": [
      "un estadístico muestral",
      "un parámetro poblacional",
      "un porcentaje acumulado"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una investigación se desea conocer el peso corporal (en kilogramos) de los neonatos ingresados en un hospital. La variable 'peso' es:",
    "opciones": [
      "cuantitativa continua",
      "cuantitativa discreta",
      "cualitativa ordinal"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Una variable como el 'número de cigarrillos consumidos al día por una persona fumadora' se clasifica formalmente como:",
    "opciones": [
      "cuantitativa discreta",
      "cuantitativa continua",
      "cuasicuantitativa"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una escala de medida los sujetos solo pueden ordenarse como 'primero', 'segundo' o 'tercero', pero desconocemos la distancia real entre ellos, la escala es:",
    "opciones": [
      "nominal",
      "ordinal",
      "de razón"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si los límites aparentes de un intervalo son 20 - 24 y la unidad de medida es el número entero (U = 1), la amplitud del intervalo (I) es:",
    "opciones": [
      "4",
      "5",
      "6"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para el intervalo aparente 20 - 24 (con datos enteros, U = 1), el límite inferior exacto (LIE) y el límite superior exacto (LSE) son:",
    "opciones": [
      "19,5 y 24,5",
      "20,0 y 24,0",
      "19,0 y 25,0"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Para una serie de intervalos consecutivos donde I = 5 y el primer intervalo tiene límites exactos 4,5 - 9,5, los límites exactos del siguiente intervalo son:",
    "opciones": [
      "9,5 a 14,5",
      "10,0 a 15,0",
      "10,5 a 15,5"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una distribución donde la media es arrastrada hacia valores bajos por la existencia de puntuaciones extremas inferiores, cumpliéndose Media < Mediana ≤ Moda, se observa:",
    "opciones": [
      "asimetría negativa",
      "asimetría positiva",
      "simetría perfecta"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Cuando la cola de la curva de frecuencias se prolonga hacia las puntuaciones altas de la derecha y la Media es mayor que la Mediana, la distribución presenta:",
    "opciones": [
      "asimetría positiva",
      "asimetría negativa",
      "curva mesocúrtica simétrica"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una investigación sobre memoria operativa se administra una prueba psicométrica estandarizada, la puntuación obtenida en el test se sitúa convencionalmente en escala:",
    "opciones": [
      "de intervalo",
      "de razón",
      "nominal"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "El proceso sistemático que consiste en asignar símbolos o números a características de personas o entidades siguiendo pautas normativas precisas se denomina:",
    "opciones": [
      "medición",
      "estimación",
      "inferencia"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si una propiedad de los sujetos bajo estudio permanece fija y no adopta modalidades distintas a lo largo de toda la investigación, constituye:",
    "opciones": [
      "una constante",
      "una variable ordinal",
      "un estimador insesgado"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "La proporción relativa (pi) asociada a una modalidad de una variable siempre satisface la condición matemática:",
    "opciones": [
      "estar comprendida obligatoriamente en el rango entre 0 y 1",
      "ser un número entero estrictamente mayor que 1",
      "ser igual a la suma acumulada de los porcentajes"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una tabla de distribución de frecuencias para variables agrupadas, la marca de clase o punto medio (PM) se calcula mediante:",
    "opciones": [
      "(LIE + LSE) / 2",
      "(LSE - LIE) * 2",
      "LSE - LIE"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una variable con datos dados al centésimo (U = 0,01), para el valor observado X = 5,42 sus límites exactos son:",
    "opciones": [
      "5,415 a 5,425",
      "5,410 a 5,430",
      "5,400 a 5,450"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si un intervalo aparente está delimitado como 40 - 49 (U = 1), el número total de unidades enteras que contiene dicho intervalo es:",
    "opciones": [
      "9",
      "10",
      "11"
    ],
    "correcta": 1
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "¿Cuál de los siguientes gráficos resulta totalmente inadecuado para representar datos de una variable cualitativa nominal sin orden?",
    "opciones": [
      "un histograma con barras continuas adosadas en límites reales",
      "un diagrama de barras separadas",
      "un diagrama de sectores (ciclograma)"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "En una distribución unimodal simétrica en forma de campana, las medidas de tendencia central presentan la siguiente relación teórica:",
    "opciones": [
      "Media ≈ Mediana ≈ Moda",
      "Media < Mediana < Moda",
      "Moda < Mediana < Media"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Si en una investigación sobre eficacia terapéutica se mide el número de sesiones a las que asiste cada paciente hasta obtener el alta médica, dicha variable es:",
    "opciones": [
      "cuantitativa discreta en escala de razón",
      "cuantitativa continua en escala de intervalo",
      "cualitativa politómica en escala ordinal"
    ],
    "correcta": 0
  },
  {
    "tema": "Tema 1 Ampliación",
    "pregunta": "Cuando se asignan códigos numéricos 1 = Primaria, 2 = Secundaria y 3 = Universidad para indicar el nivel formativo de los participantes, los números reflejan:",
    "opciones": [
      "únicamente una relación de jerarquía u orden entre categorías",
      "igualdad estricta de distancias cuantitativas entre niveles",
      "una proporción matemática donde el valor 2 representa el doble del 1"
    ],
    "correcta": 0
  },

  // ================= AUTOEVALUACIÓN TEMA 1 =================
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "¿Cómo se denomina a una característica del conjunto de la población?",
    "opciones": [
      "Estadístico",
      "Parámetro",
      "Estimador"
    ],
    "correcta": 1
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "Se considera muestra a:",
    "opciones": [
      "Cualquier subconjunto de una población",
      "Sólo a un subconjunto que sea representativo de la población",
      "Sólo a un subconjunto seleccionado mediante técnicas de muestreo probabilístico"
    ],
    "correcta": 0
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "En un estudio realizado con niños autistas, con síndrome de Down, con déficit de atención por hiperactividad y con psicosis infantil, ¿cuál es el nivel de medida de la variable tipo de trastorno?",
    "opciones": [
      "Ordinal",
      "Nominal",
      "De intervalo"
    ],
    "correcta": 1
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "En relación al tiempo que hay que esperar, el número que aparece en el ticket del turno del supermercado representa una variable:",
    "opciones": [
      "Nominal",
      "De intervalo",
      "Ordinal"
    ],
    "correcta": 2
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "En una distribución de frecuencias carece de sentido el cálculo de frecuencias acumuladas en las variables:",
    "opciones": [
      "Ordinal",
      "Nominal",
      "Cuantitativas"
    ],
    "correcta": 1
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "En una distribución de frecuencias se hace necesario trabajar con intervalos cuando:",
    "opciones": [
      "Se prioriza no perder nada de información sobre la variable",
      "El número de valores que toma la variable es demasiado reducido",
      "El número de valores que toma la variable es muy amplio"
    ],
    "correcta": 2
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "Cuanto mayor sea la amplitud del intervalo en una distribución de frecuencias:",
    "opciones": [
      "Mayor será la diferencia entre los límites exactos del intervalo",
      "Mayor será el número de intervalos",
      "Menor será la frecuencia del intervalo"
    ],
    "correcta": 0
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "Para representar gráficamente la variable \"nacionalidad\" es apropiado utilizar un:",
    "opciones": [
      "Diagrama de sectores",
      "Histograma",
      "Polígono de frecuencias"
    ],
    "correcta": 0
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "Si la distribución de una variable es asimétrica negativa, significaría que...",
    "opciones": [
      "la mayoría de las observaciones de la variable son valores altos, mientras que unas pocas observaciones de la variable son valores bajos",
      "la mayoría de las observaciones de la variable son valores bajos, mientras que unas pocas observaciones de la variable son valores altos",
      "hay el mismo número de observaciones bajas que de observaciones altas"
    ],
    "correcta": 0
  },
  {
    "tema": "Autoevaluación Tema1",
    "pregunta": "Sobre la variable \"número de hijos\" en la población española cabe esperar una distribución:",
    "opciones": [
      "Simétrica",
      "Asimétrica negativa",
      "Asimétrica positiva"
    ],
    "correcta": 2
  }
];