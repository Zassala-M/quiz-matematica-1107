// Banco de 3 provas por classe (cada prova tem 15 perguntas)
const examsByClass = {
    7: [
        // Prova 1 - 7ª Classe
        [
            {
                question: "Qual é o m.d.c (máximo divisor comum) de 12 e 18?",
                options: ["2", "3", "6", "9"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "Os divisores de 12: 1,2,3,4,6,12. Os divisores de 18: 1,2,3,6,9,18. O m.d.c é 6"
            },
            {
                question: "Calcula: (-5) + (+12)",
                options: ["-7", "7", "17", "-17"],
                correctAnswer: 1,
                timeLimit: 30,
                explanation: "(-5) + (+12) = 12 - 5 = 7"
            },
            {
                question: "Quanto é 2³ × 2²?",
                options: ["32", "16", "64", "8"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "2³ × 2² = 2⁵ = 32"
            },
            {
                question: "Resolve: 2x + 5 = 13",
                options: ["x = 3", "x = 6", "x = 9", "x = 4"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "2x = 13 - 5 = 8, logo x = 4"
            },
            {
                question: "Qual é a soma dos ângulos internos de um triângulo?",
                options: ["90°", "360°", "180°", "270°"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "A soma dos ângulos internos de um triângulo é sempre 180°"
            },
            {
                question: "Qual é a área de um triângulo com base 8 cm e altura 5 cm?",
                options: ["20 cm²", "40 cm²", "13 cm²", "15 cm²"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "Área = (base × altura) / 2 = (8 × 5) / 2 = 20 cm²"
            },
            {
                question: "Calcula o volume de um cubo com aresta de 3 cm",
                options: ["36 cm³", "27 cm³", "12 cm³", "18 cm³"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "Volume = aresta³ = 3³ = 27 cm³"
            },
            {
                question: "Qual é a média de 5, 8, 12, 15?",
                options: ["12", "8", "10", "9"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "Média = (5+8+12+15)/4 = 40/4 = 10"
            },
            {
                question: "Qual é a moda no conjunto: 3, 5, 5, 7, 9, 5, 11?",
                options: ["5", "7", "9", "3"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "A moda é o valor que mais se repete: 5 (aparece 3 vezes)"
            },
            {
                question: "Qual é o perímetro de um retângulo com 6 cm de comprimento e 4 cm de largura?",
                options: ["22 cm", "24 cm", "10 cm", "20 cm"],
                correctAnswer: 3,
                timeLimit: 35,
                explanation: "Perímetro = 2(6+4) = 2(10) = 20 cm"
            },
            {
                question: "Calcula: 3/4 + 1/4",
                options: ["1/4", "1", "4/8", "3/2"],
                correctAnswer: 1,
                timeLimit: 35,
                explanation: "3/4 + 1/4 = 4/4 = 1"
            },
            {
                question: "Quanto é √64?",
                options: ["8", "7", "6", "9"],
                correctAnswer: 0,
                timeLimit: 30,
                explanation: "√64 = 8, porque 8 × 8 = 64"
            },
            {
                question: "Qual é o m.m.c (mínimo múltiplo comum) de 4 e 6?",
                options: ["12", "24", "6", "8"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "Múltiplos de 4: 4,8,12,16... Múltiplos de 6: 6,12,18... O m.m.c é 12"
            },
            {
                question: "Se um ângulo mede 45°, qual é o seu complementar?",
                options: ["90°", "135°", "45°", "180°"],
                correctAnswer: 2,
                timeLimit: 40,
                explanation: "Ângulos complementares somam 90°. 90° - 45° = 45°"
            },
            {
                question: "Qual é a mediana no conjunto ordenado: 2, 4, 7, 9, 12?",
                options: ["9", "4", "7", "6"],
                correctAnswer: 2,
                timeLimit: 40,
                explanation: "A mediana é o valor central do conjunto ordenado: 7"
            }
        ],
        // Prova 2 - 7ª Classe
        [
            {
                question: "Decompõe 24 em fatores primos",
                options: ["3 × 8", "2² × 6", "2 × 12", "2³ × 3"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "24 = 2 × 12 = 2 × 2 × 6 = 2 × 2 × 2 × 3 = 2³ × 3"
            },
            {
                question: "Calcula: (-8) - (-3)",
                options: ["-5", "-11", "5", "11"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "(-8) - (-3) = -8 + 3 = -5"
            },
            {
                question: "Qual é o valor de 5²?",
                options: ["15", "10", "25", "20"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "5² = 5 × 5 = 25"
            },
            {
                question: "Resolve: 3x - 7 = 8",
                options: ["x = 15", "x = 5", "x = 1", "x = 3"],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "3x = 8 + 7 = 15, logo x = 5"
            },
            {
                question: "Quantos lados tem um hexágono?",
                options: ["7", "5", "6", "8"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "Hexágono = 6 lados"
            },
            {
                question: "Qual é a área de um quadrado com lado de 7 cm?",
                options: ["7 cm²", "28 cm²", "14 cm²", "49 cm²"],
                correctAnswer: 3,
                timeLimit: 35,
                explanation: "Área = lado² = 7² = 49 cm²"
            },
            {
                question: "Qual o valor da expressão (4/5 x 3/4)/3?",
                options: ["12/20", "1/5", "5", "1/60"],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "(4/5 x 3/4)/3 = (12/20)/3 = 12/60, simplificando por 12 = 1/5"
            },
            {
                question: "Qual é a média de 10, 15, 20?",
                options: ["15", "10", "20", "12"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "Média = (10+15+20)/3 = 45/3 = 15"
            },
            {
                question: "Num conjunto de dados, qual é a medida que mais se repete?",
                options: ["Moda", "Média", "Mediana", "Amplitude"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "A moda é o valor que mais se repete num conjunto de dados"
            },
            {
                question: "Calcula: 5/6 - 1/6",
                options: ["2/6", "6/12", "2/3", "1/3"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "5/6 - 1/6 = 4/6, simplicando por 2 = 2/3"
            },
            {
                question: "Qual é o dobro de 35?",
                options: ["35", "60", "75", "70"],
                correctAnswer: 3,
                timeLimit: 30,
                explanation: "Dobro = 2 × 35 = 70"
            },
            {
                question: "Quanto é √100?",
                options: ["10", "9", "11", "50"],
                correctAnswer: 0,
                timeLimit: 30,
                explanation: "√100 = 10, porque 10 × 10 = 100"
            },
            {
                question: "Qual é o suplementar de um ângulo de 70°?",
                options: ["140°", "20°", "290°", "110°"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "Ângulos suplementares somam 180°. 180° - 70° = 110°"
            },
            {
                question: "Se um triângulo tem lados 3, 4 e 5, ele é:",
                options: ["Retângulo", "Equilátero", "Isósceles", "Obtusângulo"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "3² + 4² = 9 + 16 = 25 = 5². Satisfaz o Teorema de Pitágoras"
            },
            {
                question: "Qual é o valor de 3/5 em decimal?",
                options: ["0,5", "0,6", "0,75", "0,3"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "3/5 = 3 ÷ 5 = 0,6"
            }
        ],
        // Prova 3 - 7ª Classe
        [
            {
                question: "Qual é o m.d.c de 18 e 24?",
                options: ["2", "3", "12", "6"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "Os divisores comuns são 1,2,3,6. O maior é 6"
            },
            {
                question: "Calcula: (-10) + (-5)",
                options: ["15", "-5", "-15", "5"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "(-10) + (-5) = -15"
            },
            {
                question: "Quanto é 10² - 5²?",
                options: ["75", "50", "25", "100"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "10² - 5² = 100 - 25 = 75"
            },
            {
                question: "Resolve: x/3 = 4",
                options: ["x = 7", "x = 12", "x = 1", "x = 3"],
                correctAnswer: 1,
                timeLimit: 35,
                explanation: "x = 4 × 3 = 12"
            },
            {
                question: "A = {1, 2, 3}  e B = {3, 4, 5}. Determine A U B",
                options: ["{1, 2, 3, 4}", "{1, 2, 4}", "{2, 3, 4, 5}", "{1, 2, 3, 4, 5}"],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "A união (U) é  dada por todos elementos dos conjuntos sem repetição."
            },
            {
                question: "Qual é o perímetro de um quadrado com área de 36 cm²?",
                options: ["24 cm", "36 cm", "12 cm", "18 cm"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Área = 36, logo lado = 6 cm. Perímetro = 4 × 6 = 24 cm"
            },
            {
                question: "Qual é o quarto termo da sequência 2, 10, 50 ?",
                options: ["100", "150", "250", "300"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "A razão é 5. 2 x 5 = 10, 10 x 5 = 50 e 50 x 5 = 250."
            },
            {
                question: "Qual é a mediana de: 1, 3, 5, 7, 9, 11?",
                options: ["5", "6", "7", "5,5"],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "Com número par de elementos, mediana = (5+7)/2 = 6"
            },
            {
                question: "Num gráfico circular, quantos graus representa 50%?",
                options: ["180°", "90°", "270°", "360°"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "50% de 360° = 180°"
            },
            {
                question: "Calcula: 2/3 × 3/4",
                options: ["8/12", "5/7", "6/7", "6/12"],
                correctAnswer: 3,
                timeLimit: 30,
                explanation: "2/3 × 3/4 = 6/12 = 1/2"
            },
            {
                question: "Qual é o triplo de 150?",
                options: ["30", "300", "450", "900"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "Triplo = 3 × 150 = 450"
            },
            {
                question: "Quanto é √144?",
                options: ["14", "11", "13", "12"],
                correctAnswer: 3,
                timeLimit: 30,
                explanation: "√144 = 12, porque 12 × 12 = 144"
            },
            {
                question: "Qual é o m.m.c de 3 e 5?",
                options: ["15", "8", "10", "3"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "3 e 5 são primos entre si, logo m.m.c = 3 × 5 = 15"
            },
            {
                question: "Quantos vértices tem uma pirâmide triangular?",
                options: ["4", "3", "5", "6"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "Pirâmide triangular: 3 vértices na base + 1 vértice no topo = 4"
            },
            {
                question: "Qual é a amplitude do conjunto: 5, 12, 3, 18, 7?",
                options: ["19", "12", "15", "9"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "Amplitude = maior valor - menor valor = 18 - 3 = 15"
            }
        ]
    ],
    8: [
        // Prova 1 - 8ª Classe
        [
            {
                question: "Escreve 0,00045 em notação científica",
                options: ["4,5 × 10⁻⁴", "4,5 × 10⁴", "45 × 10⁻⁵", "0,45 × 10⁻³"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "0,00045 = 4,5 × 10⁻⁴"
            },
            {
                question: "Simplifica: 5a + 3a - 2a",
                options: ["4a", "10a", "8a", "6a"],
                correctAnswer: 3,
                timeLimit: 35,
                explanation: "5a + 3a - 2a = (5+3-2)a = 6a"
            },
            {
                question: "Desenvolve: (x + 5)²",
                options: ["x² + 5x + 25", "x² + 25", "x² + 10x + 25", "x² + 10x + 5"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "(x+5)² = x² + 2(5)x + 5² = x² + 10x + 25"
            },
            {
                question: "Resolve: 3x - 5 = 2x + 7",
                options: ["x = 2", "x = 12", "x = 7", "x = 5"],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "3x - 2x = 7 + 5, logo x = 12"
            },
            {
                question: "Qual é o valor de f(x) = 2x + 3 para x = 4?",
                options: ["11", "10", "9", "8"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "f(4) = 2(4) + 3 = 8 + 3 = 11"
            },
            {
                question: "Numa função linear y = 3x, qual é o coeficiente angular?",
                options: ["0", "3", "1", "x"],
                correctAnswer: 1,
                timeLimit: 30,
                explanation: "O coeficiente angular (declive) é 3"
            },
            {
                question: "Dois triângulos são semelhantes quando têm:",
                options: ["Mesmo peímetro", "Mesma área", "Ângulos correspondentes iguais", "Mesma cor"],
                correctAnswer: 2,
                timeLimit: 40,
                explanation: "Triângulos semelhantes têm ângulos correspondentes iguais"
            },
            {
                question: "Aplica o Teorema de Pitágoras: se a=3 e b=4, quanto é c?",
                options: ["25", "7", "6", "5"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "c² = a² + b² = 9 + 16 = 25, logo c = 5"
            },
            {
                question: "Qual é o perímetro de uma circunferência com raio 7 cm? (π ≈ 3,14)",
                options: ["43,96 cm", "21,98 cm", "153,86 cm", "49 cm"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Perímetro = 2πr = 2 × 3,14 × 7 = 43,96 cm"
            },
            {
                question: "Qual é a área de um círculo com raio 5 cm? (π ≈ 3,14)",
                options: ["15,7 cm²", "31,4 cm²", "78,5 cm²", "157 cm²"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "Área = πr² = 3,14 × 5² = 3,14 × 25 = 78,5 cm²"
            },
            {
                question: "Calcula: (2a²)(3a³)",
                options: ["5a⁵", "6a⁵", "6a⁶", "5a⁶"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "(2a²)(3a³) = 2×3 × a²⁺³ = 6a⁵"
            },
            {
                question: "Fatoriza: x² - 9",
                options: ["(x+3)(x-3)", "(x-9)(x+1)", "x(x-9)", "(x-3)²"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "x² - 9 = x² - 3² = (x+3)(x-3)"
            },
            {
                question: "Se y é diretamente proporcional a x, e y=10 quando x=2, qual é y quando x=5?",
                options: ["5", "20", "25", "30"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "y/x = constante. 10/2 = 5, logo y = 5×5 = 25"
            },
            {
                question: "Qual é o valor de 3⁰?",
                options: ["11", "0", "1", "Indefinido"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "Qualquer número elevado a 0 é igual a 1"
            },
            {
                question: "Resolve: 2(x+3) = 16",
                options: ["x = 6", "x = 8", "x = 11", "x = 5"],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "2(x+3) = 16 → x+3 = 8 → x = 5"
            }
        ],
        // Prova 2 - 8ª Classe
        [
            {
                question: "Escreve 3 200 000 em notação científica",
                options: ["0,32 × 10⁷", "32 × 10⁵", "3,2 × 10⁵", "3,2 × 10⁶"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "3 200 000 = 3,2 × 10⁶"
            },
            {
                question: "Simplifica: 8x²y ÷ 2xy",
                options: ["4x", "4xy", "6x", "4x²"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "8x²y ÷ 2xy = (8÷2)(x²÷x)(y÷y) = 4x"
            },
            {
                question: "Desenvolve: (x - 3)²",
                options: ["x² - 9", "x² -6x + 9", "x² - 3x + 9", "x² - 6x - 9"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "(x-3)² = x² - 2(3)x + 3² = x² - 6x + 9"
            },
            {
                question: "Resolve: 5x + 3 = 3x + 11",
                options: ["x = 2", "x = 8", "x = 4", "x = 14"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "5x - 3x = 11 - 3 → 2x = 8 → x = 4"
            },
            {
                question: "Se f(x) = x² - 1, qual é f(3)?",
                options: ["4", "10", "8", "9"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "f(3) = 3² - 1 = 9 - 1 = 8"
            },
            {
                question: "Numa função afim y = 2x + 5, qual é o termo independente?",
                options: ["5", "2", "x", "7"],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "O termo independente é 5"
            },
            {
                question: "Se dois polígonos são semelhantes com razão 2:3, e um lado do menor é 4 cm, qual é o lado correspondente do maior?",
                options: ["8 cm", "6 cm", "12 cm", "5 cm"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "4/x = 2/3 → 2x = 12 → x = 6 cm"
            },
            {
                question: "Num triângulo retângulo, se a=5 e b=12, quanto é c?",
                options: ["11", "17", "15", "13"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "c² = 5² + 12² = 25 + 144 = 169, logo c = 13"
            },
            {
                question: "Desenvolve: (x - 5)²",
                options: ["x² + 5x + 25", "x² + 25", "x² - 10x + 25", "x² + 10x + 5"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "(x-5)² = x² - 2(5)x + 5² = x² - 10x + 25"
            },
            {
                question: "Qual é a área de um trapézio com bases 8 cm e 12 cm e altura 5 cm?",
                options: ["50 cm²", "40 cm²", "60 cm²", "100 cm²"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Área = [(B+b)×h]/2 = [(12+8)×5]/2 = 50 cm²"
            },
            {
                question: "Calcula: (3x²y)²",
                options: ["27x⁴y²", "9x²y²", "6x⁴y²", "9x⁴y²"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "(3x²y)² = 3² × (x²)² × y² = 9x⁴y²"
            },
            {
                question: "Fatoriza: x² + 5x + 6",
                options: ["(x+2)(x+6)", "(x+2)(x+3)", "(x-2)(x-3)", "x(x+5)+6"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "x² + 5x + 6 = (x+2)(x+3)"
            },
            {
                question: "Numa translação, o vetor (3,2) move um ponto de (1,1) para:",
                options: ["(4,3)", "(3,2)", "(-2,-1)", "(2,3)"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "(1,1) + (3,2) = (1+3, 1+2) = (4,3)"
            },
            {
                question: "Qual é o valor de 2⁻³?",
                options: ["-8", "1/6", "1/8", "-6"],
                correctAnswer: 2,
                timeLimit: 40,
                explanation: "2⁻³ = 1/2³ = 1/8"
            },
            {
                question: "Resolve: x/4 + 3 = 5",
                options: ["x = 18", "x = 8", "x = 32", "x = 2"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "x/4 = 5 - 3 = 2 → x = 8"
            }
        ],
        // Prova 3 - 8ª Classe
        [
            {
                question: "Calcula: 10⁵ × 10⁻³",
                options: ["10", "10⁸", "10⁻²", "10²"],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "10⁵ × 10⁻³ = 10⁵⁺⁽⁻³⁾ = 10²"
            },
            {
                question: "Simplifica: 12ab² ÷ 3ab",
                options: ["4b", "4ab", "9b", "4a"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "12ab² ÷ 3ab = (12÷3)(a÷a)(b²÷b) = 4b"
            },
            {
                question: "Desenvolve: (x+2)(x-2)",
                options: ["x² - 2x + 4", "x² + 2x + 4", "x² - 4", "x² + 4"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "(x+2)(x-2) = x² - 4 (produto da soma pela diferença)"
            },
            {
                question: "Resolve: 4(x-1) = 2(x+3)",
                options: ["x = 3", "x = 5", "x = 2", "x = 7"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "4x - 4 = 2x + 6 → 4x - 2x = 6 + 4 → 2x = 10 → x = 5"
            },
            {
                question: "Se f(x) = 3x - 4, qual é o valor de x quando f(x) = 11?",
                options: ["x = 5", "x = 7", "x = 3", "x = 15"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "3x - 4 = 11 → 3x = 15 → x = 5"
            },
            {
                question: "Qual é o zero da função y = 4x - 8?",
                options: ["x = 4", "x = 8", "x = -2", "x = 2"],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "Zero da função: 4x - 8 = 0 → 4x = 8 → x = 2"
            },
            {
                question: "Dois triângulos semelhantes têm perímetros de 15 cm e 30 cm. Qual é a razão de semelhança?",
                options: ["1:3", "2:1", "1:2", "15:30"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "Razão = 15:30 = 1:2"
            },
            {
                question: "Num triângulo retângulo, se a=8 e c=10, quanto é b?",
                options: ["16", "18", "2", "6"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "c² = a² + b² → 100 = 64 + b² → b² = 36 → b = 6"
            },
            {
                question: "Qual é a área de um círculo com diâmetro 10 cm? (π ≈ 3,14)",
                options: ["78,5 cm²", "31,4 cm²", "314 cm²", "157 cm²"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Raio = 5 cm. Área = πr² = 3,14 × 25 = 78,5 cm²"
            },
            {
                question: "Um vetor v = (2,-3) aplicado ao ponto P(1,4) resulta em:",
                options: ["(3,7)", "(2,-3)", "(-1,7)", "(3,1)"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "P + v = (1+2, 4+(-3)) = (3,1)"
            },
            {
                question: "Calcula: a⁶ ÷ a²",
                options: ["a⁶", "a³", "a⁴", "a¹²"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "a⁶ ÷ a² = a⁶⁻² = a⁴"
            },
            {
                question: "Fatoriza: 2x² - 8",
                options: ["2(x+2)(x-2)", "(2x+4)(x-2)", "2(x²-4)", "2x(x-4)"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "2x² - 8 = 2(x² - 4) = 2(x+2)(x-2)"
            },
            {
                question: "Se y é proporcional a x, e y=15 quando x=3, qual é a constante de proporcionalidade?",
                options: ["3", "5", "15", "45"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "k = y/x = 15/3 = 5"
            },
            {
                question: "Qual é o valor de (5²)³?",
                options: ["5⁶", "5⁵", "15⁶", "125"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "(5²)³ = 5²ˣ³ = 5⁶"
            },
            {
                question: "Resolve: 3x - 7 = x + 5",
                options: ["x = 4", "x = 12", "x = -1", "x = 6"],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "3x - x = 5 + 7 → 2x = 12 → x = 6"
            }
        ]
    ],
    9: [
        // Prova 1 - 9ª Classe
        [
            {
                question: "Resolve a equação: x² - 7x + 12 = 0",
                options: ["x = 3 ou x = 6", "x = 3 ou x = 4", "x = 1 ou x = 12", "x = -3 ou x = -4"],
                correctAnswer: 1,
                timeLimit: 60,
                explanation: "Fatorando: (x-3)(x-4) = 0, logo x = 3 ou x = 4"
            },
            {
                question: "Qual é o valor de sen(45°)?",
                options: ["√2/2 ≈ 0,707", "0,5", "√3/2 ≈ 0,866", "1"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "sen(45°) = √2/2 ≈ 0,707"
            },
            {
                question: "Resolve a inequação: 3x - 5 > 10",
                options: ["x > 3", "x > 15", "x < 5", "x > 5"],
                correctAnswer: 3,
                timeLimit: 45,
                explanation: "3x > 15 → x > 5"
            },
            {
                question: "Qual é o intervalo que representa x ≤ 3?",
                options: ["]-∞, 3[", "[3, +∞[", "]-∞, 3]", "[3, 3]"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "x ≤ 3 representa todos os valores de -∞ até 3, incluindo o 3: ]-∞, 3]"
            },
            {
                question: "Resolve o sistema: x + y = 7 e x - y = 1",
                options: ["x = 4, y = 3", "x = 3, y = 4", "x = 5, y = 2", "x = 6, y = 1"],
                correctAnswer: 0,
                timeLimit: 45,
                explanation: "Somando: 2x = 8 → x = 4. Substituindo: y = 3"
            },
            {
                question: "Se y é inversamente proporcional a x, e y=6 quando x=2, qual é y quando x=3?",
                options: ["9", "4", "12", "18"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "xy = constante. 6×2 = 12, logo y = 12/3 = 4"
            },
            {
                question: "Qual é o valor de cos(60°)?",
                options: ["√2/2 ≈ 0,707", "0,5", "√3/2 ≈ 0,866", "1"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "cos(80°) = 1/2 = 0,5"
            },
            {
                question: "Num triângulo retângulo com ângulo de 30°, se a hipotenusa é 10, qual é o cateto oposto?",
                options: ["8,66", "10", "5√3", "5"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "sen(30°) = 0,5, logo cateto = 10 × 0,5 = 5"
            },
            {
                question: "Qual dos números seguintes é irracional?",
                options: ["3,14", "4/5", "√2", "2,5"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "√2 = 1,414213562373..."
            },
            {
                question: "Qual é a área de um polígono regular de 6 lados com lado 4 cm e apótema 3 cm?",
                options: ["41,52 cm²", "24 cm²", "36 cm²", "20,76 cm²"],
                correctAnswer: 2,
                timeLimit: 60,
                explanation: "Área = (Perímetro × apótema)/2 = (24 × 3)/2 = 36 cm²"
            },
            {
                question: "Qual é a dízima periódica de 1/3?",
                options: ["0,3", "0,333...", "0,1", "0,666..."],
                correctAnswer: 1,
                timeLimit: 35,
                explanation: "1/3 = 0,333... (dízima periódica simples)"
            },
            {
                question: "Resolve: x² - 4x + 4 = 0",
                options: ["x = 1 ou x = 4", "x = 4", "x = 0 ou x = 4", "x = 2 (duplo)"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "(x-2)² = 0, logo x = 2 (raiz dupla)"
            },
            {
                question: "Qual é o valor de tan(60°)?",
                options: ["√3 ≈ 1,732", "1", "0,577", "0,5"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "tan(60°) = √3 ≈ 1,732"
            },
            {
                question: "Qual o valor de (3√5)² - (√45)²",
                options: ["10", "0", "15", "30"],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "√45 = √(9x5) = 3√5. Logo, (3√5)² - (3√5)²  = 0"
            },
            {
                question: "Qual é o volume de uma esfera com raio 3 cm? (π ≈ 3,14)",
                options: ["113,04 cm³", "28,26 cm³", "37,68 cm³", "84,78 cm³"],
                correctAnswer: 0,
                timeLimit: 60,
                explanation: "Volume = (4/3)πr³ = (4/3) × 3,14 × 27 = 113,04 cm³"
            }
        ],
        // Prova 2 - 9ª Classe
        [
            {
                question: "Resolve: x² + 2x - 15 = 0",
                options: ["x = 3 ou x = 5", "x = -5 ou x = 3", "x = 15 ou x = -1", "x = 5 ou x = 3"],
                correctAnswer: 1,
                timeLimit: 60,
                explanation: "Fatorando: (x+5)(x-3) = 0, logo x = -5 ou x = 3"
            },
            {
                question: "Qual é o valor de sen(60°)?",
                options: ["√3/2 ≈ 0,866", "0,5", "√2/2 ≈ 0,707", "1"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "sen(60°) = √3/2 ≈ 0,866"
            },
            {
                question: "Resolve: -2x + 6 ≤ 0",
                options: ["x ≥ -3", "x ≤ 3", "x ≥ 3", "x ≤ -3"],
                correctAnswer: 2,
                timeLimit: 45,
                explanation: "-2x ≤ -6 → x ≥ 3 (inverte o sinal ao dividir por negativo)"
            },
            {
                question: "Qual é o intervalo que representa 2 < x < 5?",
                options: ["[2, 5[", "[2, 5]", "]2, 5]", "]2, 5["],
                correctAnswer: 3,
                timeLimit: 40,
                explanation: "2 < x < 5 é um intervalo aberto nos dois extremos: ]2, 5["
            },
            {
                question: "Resolve o sistema: 2x + y = 10 e x - y = 2",
                options: ["x = 4, y = 2", "x = 3, y = 4", "x = 5, y = 0", "x = 2, y = 6"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Somando: 3x = 12 → x = 4. Substituindo: y = 2"
            },
            {
                question: "Se y é inversamente proporcional a x², e y=4 quando x=2, qual é y quando x=4?",
                options: ["16", "2", "8", "1"],
                correctAnswer: 3,
                timeLimit: 60,
                explanation: "yx² = constante. 4×4 = 16, logo y = 16/16 = 1"
            },
            {
                question: "Qual é o valor de cos(30°)?",
                options: ["1", "√3/2 ≈ 0,866", "√2/2 ≈ 0,707", "0,5"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "cos(30°) = √3/2 ≈ 0,866"
            },
            {
                question: "Num triângulo retângulo, se um cateto é 5 e a hipotenusa é 13, qual é o outro cateto?",
                options: ["1", "8", "12", "10"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "13² = 5² + b² → 169 = 25 + b² → b² = 144 → b = 12"
            },
            {
                question: "Qual são os valores de x e y neste sistema de equação: x + y = 10 e x - y = 2?",
                options: ["x = 6 e y = 4", "x = 8 e y = 2", "x = 4 e y = 6", "x = 5 e y = 5"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "Somando vem: 2x = 12, x = 12/2, x = 6."
            },
            {
                question: "Qual é o volume de um cilindro com raio 2 cm e altura 5 cm? (π ≈ 3,14)",
                options: ["62,8 cm³", "31,4 cm³", "125,6 cm³", "20 cm³"],
                correctAnswer: 0,
                timeLimit: 60,
                explanation: "Volume = πr²h = 3,14 × 4 × 5 = 62,8 cm³"
            },
            {
                question: "Converte a dízima 0,666... em fração",
                options: ["2/5", "1/3", "3/4", "2/3"],
                correctAnswer: 3,
                timeLimit: 50,
                explanation: "0,666... = 2/3"
            },
            {
                question: "Resolve: x² = 16",
                options: ["x = 3 ou x = -4", "x = 4", "x = -4 ou x = 4", "x = 16"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "x² = 16 → x = ±√16 = ±4"
            },
            {
                question: "Qual é o valor de tan(45°)?",
                options: ["√2", "1", "0,5", "√3"],
                correctAnswer: 1,
                timeLimit: 30,
                explanation: "tan(45°) = 1"
            },
            {
                question: "A área de um triângulo de base 8 cm e altura 6 cm é: ",
                options: ["24 cm² ", "14 cm² ", "48 cm² ", "56 cm² "],
                correctAnswer: 0,
                timeLimit: 35,
                explanation: "(8 x 6)/2 = 48/2 = 24 cm²"
            },
            {
                question: "Qual é o valor da expressão (x - 2)(x + 3)?",
                options: ["x² + x + 6", "x² + x", "x² + x - 6", "x² - 6"],
                correctAnswer: 2,
                timeLimit: 60,
                explanation: "(x - 2)(x + 3) = x² -2x + 3x -6 = x² + x - 6 "
            }
        ],
        // Prova 3 - 9ª Classe
        [
            {
                question: "Resolve: 2x² - 8 = 0",
                options: ["x = 2 ou x = -2", "x = 4 ou x = -4", "x = 2", "x = 4"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "2x² = 8 → x² = 4 → x = ±2"
            },
            {
                question: "Qual é o valor de sen(90°)?",
                options: ["0.5", "0", "1", "√2/2"],
                correctAnswer: 2,
                timeLimit: 30,
                explanation: "sen(90°) = 1"
            },
            {
                question: "Resolve: 5x - 3 < 12",
                options: ["x < 15", "x > 3", "x < 3", "x > 9"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "5x < 15 → x < 3"
            },
            {
                question: "Qual é a representação em intervalo de x ≥ -2?",
                options: ["]-2, +∞[", "[-2, +∞[", "]-∞, -2]", "]-∞, -2["],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "x ≥ -2 inclui o -2 e vai até +∞: [-2, +∞["
            },
            {
                question: "Resolve o sistema: 3x - y = 5 e x + y = 7",
                options: ["x = 3, y = 4", "x = 4, y = 3", "x = 2, y = 5", "x = 5, y = 2"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Somando: 4x = 12 → x = 3. Substituindo: y = 4"
            },
            {
                question: "Se xy = 24 (proporcionalidade inversa), e x=3, qual é y?",
                options: ["24", "6", "21", "8"],
                correctAnswer: 3,
                timeLimit: 30,
                explanation: "y = 24/3 = 8"
            },
            {
                question: "Qual é o valor de cos(60°)?",
                options: ["√3/2", "√2/2", "0.5", "1"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "cos(60°) = 1/2 = 0,5"
            },
            {
                question: "Se A = ]2, +∞[ e B = ]-2, +∞[. Qual é a interseção entre os conjuntos?",
                options: ["]-2, +∞[", "]2, +∞[", "]+∞, 2[", "]-2, 2["],
                correctAnswer: 1,
                timeLimit: 45,
                explanation: "A interseção é dada pelos elementos comuns entre os dois conjuntos. R: ]2, +∞["
            },
            {
                question: "Se Δ = 0, a equação do segundo grau tem:",
                options: ["Raízes nulas ", "Duas raízes diferentes", "Duas raízes iguais", "Nenhuma"],
                correctAnswer: 2,
                timeLimit: 50,
                explanation: "Numa equação dos segundo grau, se Δ = 0 a equação tem duas raízes iguais."
            },
            {
                question: "Classifique π como dizima.",
                options: ["Dizima infinta periódica", "Dizima infinita aperiódica", "Dizima finita", "Nenhuma"],
                correctAnswer: 1,
                timeLimit: 60,
                explanation: "π = 3,14159... (É uma dizima infinta aperiódica)"
            },
            {
                question: "Qual é o número real representado por √2?",
                options: ["1,714...", "1,5", "1,414...", "2"],
                correctAnswer: 2,
                timeLimit: 35,
                explanation: "√2 ≈ 1,414... (número irracional)"
            },
            {
                question: "Quantas soluções tem a equação x² + x + 1 = 0?",
                options: ["Nenhuma (real)", "Uma", "Duas", "Infinitas"],
                correctAnswer: 0,
                timeLimit: 50,
                explanation: "Δ = 1² - 4(1)(1) = 1 - 4 = -3 < 0, logo não há soluções reais"
            },
            {
                question: "Qual é o valor de tan(30°)?",
                options: ["√3/3 ≈ 1", "0.577", "√3", "0,5"],
                correctAnswer: 1,
                timeLimit: 40,
                explanation: "tan(30°) = √3/3 ≈ 0,577"
            },
            {
                question: "Numa  triângulo retângulo, o cateto oposto mede 12 cm e o ângulo é 30°, o comprimento da hipotenusa é:",
                options: ["24 cm ", "12 cm", "12√3 cm", "6 cm"],
                correctAnswer: 0,
                timeLimit: 40,
                explanation: "sin 30° = 1/2, h = 12/0,5 = 24 cm"
            },
            {
                question: "Converte a dízima 0,1666... em fração",
                options: ["2/5", "1/6", "3/4", "2/3"],
                correctAnswer: 1,
                timeLimit: 50,
                explanation: "0,1666... = 1/6"
            }
        ]
    ]
};

// Estado global
let selectedClass = null;
let currentExamIndex = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 0;
let timerInterval = null;
let completedExams = new Set(); // Rastreia provas já feitas

// Telas
const classSelectionScreen = document.getElementById('classSelectionScreen');
const welcomeScreen = document.getElementById('welcomeScreen');
const questionScreen = document.getElementById('questionScreen');
const resultsScreen = document.getElementById('resultsScreen');

// Funções de navegação
function selectClass(classNumber) {
    selectedClass = classNumber;
    completedExams = new Set(); // Reseta provas feitas ao escolher classe
    document.getElementById('classTitle').textContent = `${classNumber}ª Classe - Teste os teus conhecimentos`;
    document.getElementById('selectedClassInfo').textContent = `${classNumber}ª`;

    hideAllScreens();
    welcomeScreen.classList.remove('hidden');
}

function startQuiz() {
    // Seleciona aleatoriamente uma prova que ainda não foi feita
    const availableExams = [0, 1, 2].filter(index => !completedExams.has(index));

    if (availableExams.length === 0) {
        // Se todas as provas foram feitas, reseta e permite refazer
        completedExams = new Set();
        availableExams.push(0, 1, 2);
    }

    currentExamIndex = availableExams[Math.floor(Math.random() * availableExams.length)];
    completedExams.add(currentExamIndex);

    currentQuestions = examsByClass[selectedClass][currentExamIndex];
    currentQuestionIndex = 0;
    score = 0;

    hideAllScreens();
    questionScreen.classList.remove('hidden');
    loadQuestion();
}

function restartQuiz() {
    // Ao clicar em "Tentar Novamente", seleciona outra prova
    startQuiz();
}

function backToClassSelection() {
    selectedClass = null;
    currentExamIndex = null;
    completedExams = new Set();

    hideAllScreens();
    classSelectionScreen.classList.remove('hidden');
}

function hideAllScreens() {
    classSelectionScreen.classList.add('hidden');
    welcomeScreen.classList.add('hidden');
    questionScreen.classList.add('hidden');
    resultsScreen.classList.add('hidden');
}

// Funções do quiz
function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];

    // Atualiza contador e tempo
    document.getElementById('questionNumber').textContent = `Pergunta ${currentQuestionIndex + 1} de 15`;
    timeLeft = question.timeLimit;
    document.getElementById('timeLeft').textContent = timeLeft;

    // Atualiza barra de progresso
    const progressPercentage = (timeLeft / question.timeLimit) * 100;
    document.getElementById('progressFill').style.width = `${progressPercentage}%`;

    // Remove classe de aviso
    document.getElementById('timer').classList.remove('warning');
    document.getElementById('progressFill').classList.remove('warning');

    // Atualiza pergunta
    document.getElementById('questionText').textContent = question.question;

    // Cria opções
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `<span class="option-letter">${letters[index]})</span><span>${option}</span>`;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });

    // Esconde feedback
    document.getElementById('feedback').classList.add('hidden');

    // Inicia cronômetro
    startTimer();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timeLeft').textContent = timeLeft;

        const question = currentQuestions[currentQuestionIndex];
        const progressPercentage = (timeLeft / question.timeLimit) * 100;
        document.getElementById('progressFill').style.width = `${progressPercentage}%`;

        // Adiciona aviso quando restam 10 segundos
        if (timeLeft <= 10) {
            document.getElementById('timer').classList.add('warning');
            document.getElementById('progressFill').classList.add('warning');
        }

        // Tempo esgotado
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectAnswer(null); // null = tempo esgotado
        }
    }, 1000);
}

function selectAnswer(selectedIndex) {
    clearInterval(timerInterval);

    const question = currentQuestions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll('.option-btn');

    // Desabilita todos os botões
    optionButtons.forEach(btn => btn.disabled = true);

    // Marca resposta correta
    optionButtons[question.correctAnswer].classList.add('correct');

    // Se respondeu incorretamente, marca em vermelho
    if (selectedIndex !== null && selectedIndex !== question.correctAnswer) {
        optionButtons[selectedIndex].classList.add('incorrect');
    }

    // Esmaecer outras opções
    optionButtons.forEach((btn, index) => {
        if (index !== question.correctAnswer && index !== selectedIndex) {
            btn.classList.add('faded');
        }
    });

    // Mostra feedback
    const feedbackDiv = document.getElementById('feedback');
    const feedbackStatus = document.getElementById('feedbackStatus');
    const feedbackExplanation = document.getElementById('feedbackExplanation');

    if (selectedIndex === question.correctAnswer) {
        score++;
        feedbackStatus.textContent = '✅ Correto!';
    } else if (selectedIndex === null) {
        feedbackStatus.textContent = '⏰ Tempo esgotado!';
    } else {
        feedbackStatus.textContent = '❌ Incorreto!';
    }

    feedbackExplanation.textContent = question.explanation;
    feedbackDiv.classList.remove('hidden');

    // Próxima pergunta após 3 segundos
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 3000);
}

function showResults() {
    const percentage = Math.round((score / 15) * 100);
    const finalScore = (score / 15) * 20;
    const wrongAnswers = 15 - score;

    // Define emoji e mensagem baseado na performance
    let emoji, title;
    if (percentage >= 90) {
        emoji = '🏆';
        title = 'Excelente!';
    } else if (percentage >= 70) {
        emoji = '🌟';
        title = 'Muito Bom!';
    } else if (percentage >= 50) {
        emoji = '👍';
        title = 'Bom Trabalho!';
    } else {
        emoji = '📚';
        title = 'Continua a Estudar!';
    }

    // Atualiza conteúdo
    document.getElementById('resultsEmoji').textContent = emoji;
    document.getElementById('resultsTitle').textContent = title;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('finalScore').textContent = finalScore.toFixed(1);
    document.getElementById('percentageValue').textContent = percentage;
    document.getElementById('wrongCount').textContent = wrongAnswers;

    // Anima barra de progresso
    setTimeout(() => {
        document.getElementById('progressFillResult').style.width = `${percentage}%`;
    }, 100);

    // Mostra tela de resultados
    hideAllScreens();
    resultsScreen.classList.remove('hidden');
}