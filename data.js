const TOPICS = [
["Saludos y cortesía", `
Hola = Olá
Buenos días = Bom dia
Buenas tardes = Boa tarde
Buenas noches = Boa noite
Adiós = Adeus
Hasta luego = Até logo
Hasta pronto = Até breve
Hasta mañana = Até amanhã
Que descanses = Descansa bem
Por favor = Por favor
Gracias / Muchas gracias = Obrigado(a) / Muito obrigado(a)
De nada = De nada
Disculpe / Perdone = Desculpe (formal)
Mucho gusto / Encantado de conocerle = Muito prazer / Prazer em conhecê-lo
Igualmente / El gusto es mío = Igualmente / O prazer é meu
¿Cómo estás? / ¿Qué tal? = Como estás? / Tudo bem?
Bien, gracias, ¿y usted? = Bem, obrigado(a), e você?
Dar la mano = Apertar a mão
Dar un beso = Dar um beijo
Dar un abrazo = Dar um abraço
`],
["Países y nacionalidades", `
España = Espanha · español = espanhol
México = México · mexicano = mexicano
Cuba = Cuba · cubano = cubano
Argentina = Argentina · argentino = argentino
Chile = Chile · chileno = chileno
Colombia = Colômbia · colombiano = colombiano
Perú = Peru · peruano = peruano
Venezuela = Venezuela · venezolano = venezuelano
Bolivia = Bolívia · boliviano = boliviano
Ecuador = Equador · ecuatoriano = equatoriano
Paraguay = Paraguai · paraguayo = paraguaio
Uruguay = Uruguai · uruguayo = uruguaio
Honduras = Honduras · hondureño = hondurenho
Guatemala = Guatemala · guatemalteco = guatemalteco
El Salvador = El Salvador · salvadoreño = salvadorenho
Nicaragua = Nicarágua · nicaragüense = nicaraguense
Costa Rica = Costa Rica · costarricense = costa-riquenho
Panamá = Panamá · panameño = panamenho
Rep. Dominicana = República Dominicana · dominicano = dominicano
Puerto Rico = Porto Rico · puertorriqueño = porto-riquenho
`],
["Ropa", `
Camisa = Camisa
Camiseta = T-shirt
Pantalones / vaqueros / jeans = Calças / ganga
Falda = Saia
Vestido = Vestido
Blusa = Blusa
Chaqueta = Casaco / blusão
Abrigo = Sobretudo
Jersey = Camisola
Traje = Fato
Pijama = Pijama
Bañador = Calção de banho / fato de banho
Biquini = Biquíni
Calzoncillos = Cuecas (homem)
Bragas = Cuecas / cuecas (mulher)
Sujetador = Soutien
Medias = Meias-calças
Calcetines = Meias
Guantes = Luvas
`],
["Complementos y calçado", `
Sombrero = Chapéu
Gorra = Boné
Bufanda = Cachecol
Pañuelo = Lenço
Paraguas = Guarda-chuva
Cinturón = Cinto
Corbata = Gravata
Bolso = Mala de mão / carteira de mulher
Mochila = Mochila
Gafas de sol = Óculos de sol
Zapatos = Sapatos
Zapatillas / deportivas = Ténis / sapatilhas
Botas = Botas
Anillo = Anel
Collar = Colar
Pendientes = Brincos
Pulsera = Pulseira
Reloj = Relógio
`],
["Partes da casa", `
Piso / apartamento = Apartamento
Chalé = Moradia
Ático = Cobertura / sótão
Dúplex = Duplex
Salón-comedor = Sala de estar e de jantar
Dormitorio / habitación = Quarto
Cuarto de baño = Casa de banho
Cocina = Cozinha
Pasillo = Corredor
Recibidor = Hall de entrada
Terraza = Terraço / varanda
Porche = Alpendre
Garaje = Garagem
Trastero = Arrecadação
Jardín = Jardim
Piscina = Piscina
Puerta = Porta
Ventana = Janela
Pared = Parede
Ascensor = Elevador
Alquiler = Arrendamento / aluguer
Plaza de garaje = Lugar de garagem
`],
["Cozinha", `
Armario de cocina = Armário de cozinha
Fregadero = Lava-loiça
Grifo = Torneira
Microondas = Micro-ondas
Lavadora = Máquina de lavar roupa
Lavavajillas / lavaplatos = Máquina de lavar loiça
Horno = Forno
Frigorífico / nevera / heladera = Frigorífico
Cocinar / calentar = Cozinhar / aquecer
Lavar / fregar = Lavar / lavar a loiça
Almacenar = Guardar / armazenar
Cerrar el grifo = Fechar a torneira
`],
["Mesa e utensílios", `
Mantel = Toalha de mesa
Servilleta = Guardanapo
Plato llano = Prato raso
Plato hondo = Prato fundo
Vaso = Copo
Copa = Taça / copo de vinho
Tenedor = Garfo
Cuchillo = Faca
Cuchara = Colher
Salero = Saleiro
Aceitera = Galheteiro (azeite)
Vinagrera = Vinagreira
Azucarero = Açucareiro
Jarra = Jarro
Bandeja = Tabuleiro
Cafetera = Cafeteira
Taza = Chávena
Poner la mesa = Pôr a mesa
Recoger / quitar la mesa = Tirar a mesa
`],
["Sala de estar", `
Sofá = Sofá
Sillón = Poltrona
Cojín = Almofada (de sofá)
Alfombra = Tapete
Estantería = Estante
Lámpara de techo = Candeeiro de teto
Lámpara de pie = Candeeiro de pé
Televisor = Televisor
Radio = Rádio
Equipo de música = Aparelhagem
Cuadro = Quadro (pintura)
Chimenea = Lareira
Suelo / piso = Chão / pavimento
Encender la luz = Acender a luz
Apagar la luz = Apagar a luz
`],
["Quarto", `
Cama = Cama
Colchón = Colchão
Almohada = Almofada (de cama)
Sábana = Lençol
Manta = Cobertor
Edredón = Edredão
Cortina = Cortina
Persiana = Persiana
Despertador = Despertador
Mesilla de noche = Mesinha de cabeceira
Cómoda = Cómoda
Armario = Armário
Hacer la cama = Fazer a cama
Cambiar las sábanas = Mudar os lençóis
`],
["Casa de banho", `
Ducha = Duche
Bañera = Banheira
Lavabo = Lavatório
Espejo = Espelho
Inodoro / váter / retrete = Sanita
Bidé = Bidé
Papel higiénico = Papel higiénico
Toalla de baño = Toalha de banho
Toalla de lavabo = Toalha de rosto
Escobilla = Escova da sanita
Cortina de baño = Cortina de chuveiro
Báscula = Balança
Armario de baño = Armário de casa de banho
Tirar de la cadena = Puxar o autoclismo
`],
["Profissões", `
Médico = Médico
Mecánico = Mecânico
Camarero = Empregado de mesa
Profesor / profesora = Professor / professora
Taxista / conductor = Taxista / motorista
Peluquero = Cabeleireiro
Dependiente = Vendedor(a)
Veterinario / veterinaria = Veterinário(a)
Ejecutivo = Executivo
Bombero = Bombeiro
Policía = Polícia
Pizzero = Pizzaiolo
Pasajero = Passageiro
¿A qué te dedicas? = Com que trabalhas?
¿Cuál es tu profesión? = Qual é a tua profissão?
¿Te gusta tu trabajo? = Gostas do teu trabalho?
¿Cuánto dinero ganas? = Quanto ganhas?
`],
["Compras e alimentos", `
Verdura / verduras = Legumes / verduras
Fruta / frutas = Fruta
Manzana = Maçã
Pera = Pera
Naranja = Laranja
Plátano = Banana
Fresa = Morango
Sandía = Melancia
Melón = Melão
Tomate = Tomate
Patata = Batata
Cebolla = Cebola
Zanahoria = Cenoura
Ajo = Alho
Perejil = Salsa
Huevo = Ovo
Leche = Leite
Yogur = Iogurte
Mantequilla = Manteiga
Queso = Queijo
Mermelada = Compota / doce de fruta
Jamón serrano = Presunto (curado)
Salchichas = Salsichas
Salami = Salame
Pan / barra de pan = Pão / baguete
Bocadillo = Sanduíche comprida (de pão)
Pescado = Peixe
Merluza = Pescada
Sardinas = Sardinhas
Salmón = Salmão
Gambas = Camarões
Carne = Carne
Filete de ternera = Bife de vaca
Pollo = Frango
Cerdo = Porco
Cordero = Cordeiro
Pasta = Massa
Arroz = Arroz
Azúcar = Açúcar
Aceite = Óleo / azeite
Aceitunas = Azeitonas
Chocolate = Chocolate
Galletas = Bolachas
Cereales = Cereais
Café = Café
Té = Chá
Zumo / jugo = Sumo
Agua mineral = Água mineral
Cerveza = Cerveja
Vino = Vinho
Tarta = Bolo / tarta
Helado = Gelado
Docena = Dúzia
Loncha = Fatia (fina)
Lata = Lata
Tarro = Boião / frasco
Paquete = Pacote
Botella = Garrafa
Litro = Litro
Kilo / medio kilo = Quilo / meio quilo
Frutería / verdulería = Loja de fruta / loja de legumes
`],
["Restaurante", `
Carta = Ementa
Menú del día = Menu do dia
Plato del día = Prato do dia
Primero = Primeiro prato
Segundo = Segundo prato
Postre = Sobremesa
Bebida = Bebida
Aperitivo = Aperitivo
Infusión = Infusão
Camarero = Empregado de mesa
Cuenta = Conta
Propina = Gorjeta
Reserva una mesa para dos = Reserve uma mesa para dois
¿Me trae la carta, por favor? = Pode trazer-me a ementa, por favor?
¿Qué quiere beber / tomar? = O que quer beber?
Tengo hambre / tengo sed = Tenho fome / tenho sede
Me gusta el filete bien hecho = Gosto do bife bem passado
Me encanta el zumo de naranja = Adoro sumo de laranja
¿Nos trae la cuenta, por favor? = Pode trazer-nos a conta, por favor?
Bar / restaurante = Bar / restaurante
`],
["Tempo e estações", `
Primavera = Primavera
Verano = Verão
Otoño = Outono
Invierno = Inverno
Hace sol = Está sol
Hace calor = Está calor
Hace mucho calor = Está muito calor
Hace frío = Está frio
Hace mucho frío = Está muito frio
Hace un poco de frío = Está um pouco frio
Hace viento = Está vento
Hace buen tiempo = Está bom tempo
Hace mal tiempo = Está mau tempo
Llueve = Chove
Está lloviendo = Está a chover
Nieva = Neva
Hay tormenta = Há trovoada
Hay relámpagos = Há relâmpagos
Hay niebla = Há nevoeiro
Hay nubes / está nublado = Há nuvens / está nublado
El cielo está despejado = O céu está limpo
El cielo está cubierto = O céu está encoberto
Está helando / hay hielo = Está a gelar / há gelo
El arco iris = O arco-íris
Estamos a 10 °C = Estamos a 10 graus
Templado = Temperatura amena
`],
["Números e horas", `
uno / una = um / uma
dos = dois
tres = três
cuatro = quatro
cinco = cinco
seis = seis
siete = sete
ocho = oito
nueve = nove
diez = dez
once = onze
doce = doze
trece = treze
catorce = catorze
quince = quinze
dieciséis = dezasseis
diecisiete = dezassete
dieciocho = dezoito
diecinueve = dezanove
veinte = vinte
treinta = trinta
cuarenta = quarenta
cincuenta = cinquenta
cien = cem
mil = mil
primero = primeiro
segundo = segundo
tercero = terceiro
cuarto = quarto
quinto = quinto
sexto = sexto
séptimo = sétimo
octavo = oitavo
noveno = nono
décimo = décimo
¿Qué hora es? = Que horas são?
Son las tres = São as três
Es la una = É a uma
En punto = Em ponto
Y cuarto = E um quarto
Y media = E meia
Menos cuarto = Menos um quarto
Menos cinco = Menos cinco
Por la mañana / por la tarde / por la noche = De manhã / à tarde / à noite
Del mediodía = Do meio-dia
`],
["Dias e meses", `
lunes = segunda-feira
martes = terça-feira
miércoles = quarta-feira
jueves = quinta-feira
viernes = sexta-feira
sábado = sábado
domingo = domingo
enero = janeiro
febrero = fevereiro
marzo = março
abril = abril
mayo = maio
junio = junho
julio = julho
agosto = agosto
septiembre = setembro
octubre = outubro
noviembre = novembro
diciembre = dezembro
¿Qué día es hoy? = Que dia é hoje?
Hoy es viernes = Hoje é sexta-feira
¿Qué fecha es hoy? = Qual é a data de hoje?
Ayer = Ontem
Mañana = Amanhã
Anteayer = Anteontem
Pasado mañana = Depois de amanhã
Día de Reyes = Dia de Reis
Día de la Mujer Trabajadora = Dia da Mulher Trabalhadora
Día Internacional del Trabajo = Dia do Trabalhador
Día Internacional del Libro = Dia Internacional do Livro
Día de los Muertos = Dia dos Mortos
Día de los Santos Inocentes = Dia dos Inocentes
`],
["Família", `
Padre / papá = Pai
Madre / mamá = Mãe
Hermano / hermana = Irmão / irmã
Hijo / hija = Filho / filha
Hijo único / hija única = Filho único / filha única
Abuelo / abuela = Avô / avó
Tío / tía = Tio / tia
Primo / prima = Primo / prima
Sobrino / sobrina = Sobrinho / sobrinha
Nieto / nieta = Neto / neta
Marido / esposo = Marido
Mujer / esposa = Mulher
Suegro / suegra = Sogro / sogra
Yerno = Genro
Nuera = Nora
Cuñado / cuñada = Cunhado / cunhada
Soltero / soltera = Solteiro / solteira
Casado / casada = Casado / casada
Divorciado / divorciada = Divorciado / divorciada
Separados = Separados
Ex marido / ex mujer = Ex-marido / ex-mulher
Familia multicultural = Família multicultural
`],
["Aparência física", `
Alto / alta = Alto / alta
Bajo / baja = Baixo / baixa
Delgado / delgada = Magro / magra
Gordito / gordita = Gordinho / gordinha
Guapo / guapa = Bonito / bonita
Feo / fea = Feio / feia
Calvo = Careca
Lleva barba = Tem barba
Lleva bigote = Tem bigode
Lleva gafas = Usa óculos
Tiene pecas = Tem sardas
Pelo liso = Cabelo liso
Pelo rizado = Cabelo encaracolado
Pelo largo / corto = Cabelo comprido / curto
Moreno / morena = Moreno / morena
Rubio / rubia = Louro / loura
Orejas grandes = Orelhas grandes
Nariz larga = Nariz comprida
Ojos oscuros = Olhos escuros
Ojos marrones / azules = Olhos castanhos / azuis
`],
["Carácter", `
Simpático / simpática = Simpático / simpática
Alegre = Alegre
Triste = Triste
Serio / seria = Sério / séria
Nervioso / nerviosa = Nervoso / nervosa
Amable = Amável
Egoísta = Egoísta
Tímido / tímida = Tímido / tímida
Generoso / generosa = Generoso / generosa
Trabajador / trabajadora = Trabalhador / trabalhadora
Optimista = Otimista
Pesimista = Pessimista
Enfadado / enfadada = Zangado / zangada
Preocupado / preocupada = Preocupado / preocupada
Reservado / reservada = Reservado / reservada
Tolerante = Tolerante
Tranquilo / tranquila = Tranquilo / tranquila
Inteligente = Inteligente
Sociable = Sociável
Abierto / abierta = Aberto / aberta
Contrario = Contrário (antónimo)
`],
["Aula e estudo", `
Pizarra = Quadro
Tiza = Giz
Borrador / goma de borrar = Borracha
Lápiz = Lápis
Sacapuntas = Afia-lápis
Bolígrafo = Caneta
Cuaderno = Caderno
Libro = Livro
Diccionario = Dicionário
Mapa = Mapa
Examen / prueba = Exame / teste
Aprobar el examen = Passar no exame
Suspender el examen = Chumbar no exame
Mañana tengo un examen = Amanhã tenho um teste
Deberes = Trabalhos de casa
Repasar = Rever
Memorizar = Memorizar
Escuchar = Ouvir
Comprender = Compreender
Escribir = Escrever
Cometer errores = Cometer erros
¿Puede repetir, por favor? = Pode repetir, por favor?
No entiendo bien el español = Não percebo bem o espanhol
Alumno / alumna = Aluno / aluna
Profesor / profesora = Professor / professora
`],
["Rotina diária", `
Levantarse = Levantar-se
Ducharse = Tomar banho (duche)
Lavarse las manos = Lavar as mãos
Desayunar = Tomar o pequeno-almoço
Comer = Almoçar / comer
Cenar = Jantar
Trabajar = Trabalhar
Estudiar = Estudar
Ir al gimnasio = Ir ao ginásio
Hacer la compra = Fazer as compras
Sacar al perro = Levar o cão à rua
Preparar la cena = Preparar o jantar
Ver la televisión = Ver televisão
Escuchar la radio = Ouvir rádio
Leer = Ler
Acostarse = Deitar-se
Pasear = Passear
Tomar el bus / coger un taxi = Apanhar o autocarro / apanhar um táxi
Ir al trabajo = Ir para o trabalho
`],
["Lazer e espetáculos", `
Cine = Cinema
Película = Filme
Teatro = Teatro
Obra de teatro = Peça de teatro
Museo / exposición = Museu / exposição
Concierto = Concerto
Musical = Musical
Ópera = Ópera
Discoteca = Discoteca
Circo = Circo
Zoo = Zoo
Parque de atracciones = Parque de diversões
Cantante = Cantor / cantora
Actor / actriz = Ator / atriz
Música clásica = Música clássica
Novela = Romance (livro)
Poesía = Poesia
Literatura = Literatura
Tango = Tango
Bailar = Dançar
Quedar = Combinar encontro
Excursión = Excursão
Me fascina = Fascina-me
No me gustan las películas de terror = Não gosto de filmes de terror
`]
];
