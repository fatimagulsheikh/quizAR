const questions = [
  {
    question: "No próximo entroncamento, o motorista deve ceder a passagem?",
    image: "/images/73.jpg",
    options: [
      "Sim.",
      "Não.",
    ],
    answer: "Não.",
  },

  {
    question: "Quando um peão atravessa numa passagem para peões, o motorista deve:",
    image: "/images/71.jpg",
    options: [
      "Reduzir a velocidade, mas continuar.",
      "Acelerar para passar antes do peão",
      "Parar e deixar o peão atravessar.",
    ],
    answer: "Parar e deixar o peão atravessar.",
  },

  {
    question: "Quem deve avançar primeiro num cruzamento sem sinalização:",
    image: "/images/70.jpg",
    options: [
      "O veículo mais rápido.",
      "O veículo que circula pela esquerda",
      "O veículo que circula pela direita.",
    ],
    answer: "O veículo que circula pela direita.",
  },

  {
    question: "O que deve fazer perante este sinal?",
    image: "/images/69.jpg",
    options: [
      "Ceder a passagem a todos os veículos.",
      "Avançar em primeiro lugar.",
      "Manter a velocidade.",
    ],
    answer: "Ceder a passagem a todos os veículos.",
  },


  {
    question: "Os sinais verticais de obrigação são:",
    options: [
      "Circulares com fundo azul.",
      "Retangulares com fundo verde.",
      "Triangulares com borda vermelha.",
    ],
    answer: "Circulares com fundo azul.",
  },

  {
    question: "O que deve respeitar em primeiro lugar?",
    options: [
      "Os sinais luminosos.",
      "As marcas rodoviárias.",
      "As ordens da polícia.",
    ],
    answer: "As ordens da polícia.",
  },

  {
    question: "O sinal com luz amarela está intermitente, pelo que o motorista:",
    image: "/images/66.jpg",
    options: [
      "Deve parar.",
      "Deve acelerar.",
      "Pode passar, mas com cuidado.",
    ],
    answer: "Pode passar, mas com cuidado.",
  },

   {
    question: "Uma condução defensiva é:",
    options: [
      "Estar atento aos outros condutores, antecipando situações de risco.",
      "Conduzir sempre a alta velocidade.",
    ],
    answer: "Estar atento aos outros condutores, antecipando situações de risco.",
  },

  {
    question: "Ao conduzir à noite, o motorista deve:",
    options: [
      "Reduzir a velocidade apenas nas curvas.",
      "Manter os máximos ligados em todas as situações.",
      "Ver e ser visto, usando corretamente as luzes.",
    ],
    answer: "Ver e ser visto, usando corretamente as luzes.",
  },

  {
    question: "O que deve fazer em condições de nevoeiro?",
    options: [
      "Usar as luzes de nevoeiro e ajustar a velocidade.",
      "Aumentar a velocidade para sair da área com nevoeiro.",
      "Manter as luzes desligadas para economizar energia.",
    ],
    answer: "Usar as luzes de nevoeiro e ajustar a velocidade.",
  },

  {
    question: "O que significa ´manter a distância de segurança´?",
    options: [
      "Garantir a distância mínima entre veículos, de modo a evitar acidentes.",
      "Estar muito próximo do veículo da frente.",
    ],
    answer: "Garantir a distância mínima entre veículos, de modo a evitar acidentes.",
  },


  {
    question: "O que significa ´eco condução´?",
    options: [
      "Utilizar apenas veículos elétricos.",
      "Conduzir de forma eficiente, reduzindo o consumo de combustível e poluição.",
      "Manter a velocidade máxima para chegar rapidamente ao destino.",
    ],
    answer: "Conduzir de forma eficiente, reduzindo o consumo de combustível e poluição.",
  },

  {
    question: "Como deve proceder ao conduzir com neve ou gelo?",
    options: [
      "Aumentar a velocidade para evitar derrapagens.",
      "Travar bruscamente.",
      "Colocar correntes nos pneus e circular devagar.",
    ],
    answer: "Colocar correntes nos pneus e circular devagar.",
  },

  {
    question: "A correta pressão dos pneus contribui para uma condução mais económica.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },

  {
    question: "A condução sob a influência do álcool provoca no condutor a diminuição dos reflexos.",
    options: [
      "Falso",
      "Verdadeiro",
    ],
    answer: "Verdadeiro",
  },

  {
    question: "O que deve fazer para diminuir as emissões de poluentes?",
    options: [
      "Conduzir com o motor a altas rotações.",
      "Fazer a manutenção regular do veículo.",
      "Andar sempre com o ar condicionado ligado.",
    ],
    answer: "Fazer a manutenção regular do veículo.",
  },


  {
    question: "Um motorista de TVDE pode conduzir com uma taxa de alcoolemia de 0,2 g/l.",
    options: [
      "Sim, se estiver em boas condições físicas.",
      "Não.",
      "Sim, porque é um valor permitido.",
    ],
    answer: "Não.",
  },


  {
    question: "Conduzir com chuva tem como resultado:",
    options: [
      "Maior aderência dos pneus ao piso.",
      "A redução da visibilidade.",
    ],
    answer: "A redução da visibilidade.",
  },


  {
    question: "O que deve fazer ao conduzir em zonas de vento forte?",
    options: [
      "Virar o volante no sentido contrário ao do vento.",
      "Aumentar a velocidade para atravessar a zona rapidamente.",
      "Reduzir a velocidade e manter firme o controlo do volante.",
    ],
    answer: "Reduzir a velocidade e manter firme o controlo do volante.",
  },


  {
    question: "A distância de travagem varia com:",
    options: [
      "As condições atmosféricas.",
      "A largura da via.",
      "A sinalização vertical existente no local.",
    ],
    answer: "As condições atmosféricas.",
  },


  {
    question: "Qual é o prazo de validade do certificado de motorista TVDE?",
    options: [
      "3 anos",
      "5 anos",
      "10 anos",
    ],
    answer: "5 anos",
  },


  {
    question: "Qual é a lotação máxima permitida para veículos utilizados no serviço TVDE?",
    options: [
      "7 lugares, incluindo o motorista",
      "9 lugares, incluindo o motorista",
      "12 lugares, incluindo o motorista",
    ],
    answer: "9 lugares, incluindo o motorista",
  },


  {
    question: "O que é obrigatório para o transporte de passageiros com mobilidade reduzida?",
    options: [
      "Um veículo com capacidade para transportar cadeiras de rodas",
      "Um veículo elétrico ou híbrido",
      "Um motorista com formação adicional",
    ],
    answer: "Um veículo com capacidade para transportar cadeiras de rodas",
  },


  {
    question: "O tempo máximo permitido para condução de motoristas TVDE é de 10 horas num período de 24 horas.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },


  {
    question: "Os serviços de TVDE podem ser pagos em dinheiro ou cartão de crédito.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Falso",
  },


  {
    question: "Qual é a idade máxima permitida para veículos utilizados no serviço TVDE?",
    options: [
      "5 anos",
      "10 anos.",
      "7 anos.",
    ],
    answer: "7 anos.",
  },

  
  {
    question: "Para se tornar motorista TVDE, tem de ter carta de condução da categoria B há mais de:",
    options: [
      "1 ano.",
      "2 anos.",
      "3 anos.",
    ],
    answer: "3 anos.",
  },


  {
    question: "Os motoristas TVDE podem recolher passageiros diretamente na via pública, sem recurso a plataforma eletrónica?",
    options: [
      "Sim.",
      "Não.",
    ],
    answer: "Não.",
  },


  {
    question: "Quem é responsável pela fiscalização do cumprimento das as no serviço TVDE?",
    options: [
      "GNR e IMT",
      "GNR e PSP",
      "PSP, GNR e IMT",
    ],
    answer: "PSP, GNR e IMT",
  },


  {
    question: "Os motoristas TVDE devem possuir um curso de formação rodoviária inicial de 50 horas para exercerem a atividade.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },


  {
    question: "O serviço de TVDE só pode ser contratado através de plataforma eletrónica.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },


  {
    question: "Veículos usados no serviço TVDE podem ter matrícula estrangeira, desde que sejam autorizados pelo IMT.",
    options: [
      "Sim.",
      "Não",
    ],
    answer: "Não",
  },


  {
    question: "Um veículo usado no serviço TVDE deve passar por uma inspeção técnica:",
    options: [
      "1 ano após a matrícula e, depois, todos os anos.",
      "2 anos após a matrícula e, depois, de dois em dois anos.",
      "No prazo estipulado pelo IMT.",
    ],
    answer: "1 ano após a matrícula e, depois, todos os anos.",
  },


  {
    question: "O tempo de espera para passageiros com mobilidade reduzida deve ser:",
    options: [
      "Superior a 30 minutos",
      "Superior a 15 minutos.",
      "Inferior a 15 minutos.",
    ],
    answer: "Inferior a 15 minutos.",
  },


  {
    question: "Os veículos TVDE podem circular nas vias reservadas a transportes públicos:",
    options: [
      "Sim.",
      "Não.",
    ],
    answer: "Não.",
  },


  {
    question: "A que distância deve colocar o triângulo de pré-sinalização de perigo em caso de avaria?",
    options: [
      "Pelo menos 10 metros.",
      "Pelo menos 50 metros.",
      "Pelo menos 30 metros.",
    ],
    answer: "Pelo menos 30 metros.",
  },


  {
    question: "O que deve fazer ao encontrar um acidente com vítimas?",
    options: [
      "Tentar resolver a situação sozinho.",
      "Garantir a segurança e ligar para o 112.",
      "Seguir a viagem, sem parar.",
    ],
    answer: "Garantir a segurança e ligar para o 112.",
  },


  {
    question: "Em que situação deve ligar para o número de emergência 112?",
    options: [
      "Para pedir informações de trânsito.",
      "Para chamar um reboque.",
      "Sempre que houver necessidade de assistência urgente.",
    ],
    answer: "Sempre que houver necessidade de assistência urgente.",
  },


  {
    question: "O que deve informar ao ligar para o 112, em caso de acidente?",
    options: [
      "Apenas o tipo de acidente.",
      "Localização exata, tipo de acidente e número de vítimas.",
      "A cor dos veículos envolvidos no acidente.",
    ],
    answer: "Localização exata, tipo de acidente e número de vítimas.",
  },


  {
    question: "O que deve fazer se houver um incêndio no motor do veículo?",
    options: [
      "Abrir o capot rapidamente e apagar as chamas com água.",
      "Usar o extintor e apontar à base das chamas.",
      "Esperar que o fogo se apague.",
    ],
    answer: "Usar o extintor e apontar à base das chamas.",
  },


  {
    question: "O que deve fazer após utilizar um extintor?",
    options: [
      "Recarregá-lo ou substituí-lo por um novo.",
      "Guardá-lo no veículo, para a próxima utilização.",
    ],
    answer: "Recarregá-lo ou substituí-lo por um novo.",
  },


  {
    question: "Quando deve usar o colete retrorrefletor?",
    options: [
      "Sempre que sair do veículo para sinalizar ou reparar.",
      "Somente em locais com pouca visibilidade.",
      "Apenas em estradas movimentadas.",
    ],
    answer: "Sempre que sair do veículo para sinalizar ou reparar.",
  },


  {
    question: "No primeiro contacto com uma vítima de um acidente, o que deve fazer primeiro?",
    options: [
      "Verificar se respira e se tem pulsação.",
      "Retirar a vítima do veículo imediatamente.",
      "Procurar por ferimentos visíveis.",
    ],
    answer: "Verificar se respira e se tem pulsação.",
  },


  {
    question: "Em caso de acidente com o seu veículo, deve:",
    options: [
      "Sair rapidamente do veículo sem avisar outros condutores.",
      "Garantir a segurança no local, sinalizar e ligar para o 112.",
      "Resolver a situação sozinho, sem pedir ajuda.",
    ],
    answer: "Garantir a segurança no local, sinalizar e ligar para o 112.",
  },


  {
    question: "Em caso de queimadura deve:",
    options: [
      "Lavar a zona afetada com água quente.",
      "Furar as bolhas existentes.",
      "Evitar tocar diretamente na área queimada.",
    ],
    answer: "Evitar tocar diretamente na área queimada.",
  },


  {
    question: "Para sinalizar corretamente o local de um acidente, o motorista deve:",
    options: [
      "Ligar as luzes de perigo, vestir o colete refletor e colocar o triângulo de pré – sinalização de perigo.",
      "Abandonar o local do acidente.",
    ],
    answer: "Ligar as luzes de perigo, vestir o colete refletor e colocar o triângulo de pré – sinalização de perigo.",
  },


  {
    question: "Os princípios gerais do socorrismo são:",
    options: [
      "Prever, ajudar e socorrer.",
      "Parar, socorrer e alertar.",
      "Prevenir, alertar e socorrer .",
    ],
    answer: "Prevenir, alertar e socorrer .",
  },

  {
    question: "O sinal indica:",
    image: "/images/65.jpg",
    options: [
      "Passagem de peões",
      "A existência de um túnel.",
      "Entrada num parque de estacionamento.",
    ],
    answer: "A existência de um túnel.",
  },

  
  {
    question: "O sinal indica:",
    image: "/images/64.jpg",
    options: [
      "Estacionamento autorizado.",
      "Estacionamento proibido.",
      "Apenas paragem permitida.",
    ],
    answer: "Estacionamento autorizado.",
  },

  
  {
    question: "O que deve fazer perante um sinal de STOP?",
    image: "/images/61.jpg",
    options: [
      "Parar apenas se vier outro veículo.",
      "Parar obrigatoriamente antes de avançar.",
      "Reduzir a velocidade",
    ],
    answer: "Parar obrigatoriamente antes de avançar.",
  },

  
  {
    question: "Quando a intensidade do trânsito aumenta, a velocidade deve:",
    options: [
      "Diminuir.",
      "Aumentar.",
      "Ser mantida.",
    ],
    answer: "Diminuir.",
  },

  
  {
    question: "Quando a visibilidade é reduzida, para além de utilizar as luzes, deve:",
    options: [
      "Continuar com a mesma velocidade.",
      "Parar o veículo.",
      "Reduzir a velocidade e aumentar a distância para o veículo da frente.",
    ],
    answer: "Reduzir a velocidade e aumentar a distância para o veículo da frente.",
  },

  
  {
    question: "Quando o piso está escorregadio, o motorista deve:",
    options: [
      "Travar bruscamente.",
      "Reduzir a velocidade e evitar manobras bruscas.",
      "Aumentar a velocidade.",
    ],
    answer: "Reduzir a velocidade e evitar manobras bruscas.",
  },

  
  {
    question: "A velocidade deve ser ajustada:",
    options: [
      "Apenas ao limite máximo permitido.",
      "Às condições da estrada e do trânsito.",
      "À vontade do condutor.",
    ],
    answer: "Às condições da estrada e do trânsito.",
  },

  
  {
    question: "O condutor da bicicleta deve ceder a passagem?",
    image: "/images/53.jpg",
    options: [
      "Sim, porque a bicicleta se apresenta pela esquerda.",
      "Não, porque a bicicleta circula na rotunda.",
      "Apenas se houver veículos à sua frente.",
    ],
    answer: "Não, porque a bicicleta circula na rotunda.",
  },

  
  {
    question: "Em rotundas, pode circular na via mais à direita:",
    options: [
      "Apenas para sair na primeira saída.",
      "Sempre, independentemente da saída.",
    ],
    answer: "Apenas para sair na primeira saída.",
  },

  
  {
    question: "Ao circular numa rotunda, o motorista deve saber que:",
    options: [
      "Todos os veículos entram ao mesmo tempo.",
      "Os veículos em serviço de urgência devem ceder a passagem aos veículos que circulam na rotunda.",
      "Deve ceder a passagem aos veículos em serviço de urgência que entram na rotunda.",
    ],
    answer: "Deve ceder a passagem aos veículos em serviço de urgência que entram na rotunda.",
  },

  
  {
    question: "Para mudar de via de circulação dentro de uma rotunda, o motorista deve:",
    options: [
      "Mudar de via sem sinalizar.",
      "Sinalizar e garantir que a manobra é segura.",
      "Mudar rapidamente para sair mais depressa.",
    ],
    answer: "Sinalizar e garantir que a manobra é segura.",
  },

  
  {
    question: "O motorista deve sinalizar a saída de uma rotunda:",
    options: [
      "Ao aproximar-se da saída.",
      "Não é necessário sinalizar.",
      "Apenas se houver trânsito intenso.",
    ],
    answer: "Ao aproximar-se da saída.",
  },

  
  {
    question: "Ao entrar numa rotunda deve:",
    image: "/images/47.jpg",
    options: [
      "Reduzir a velocidade e avançar sem parar.",
      "Avançar em primeiro lugar, porque tem prioridade de passagem.",
      "Ceder passagem aos veículos que já circulam na rotunda.",
    ],
    answer: "Ceder passagem aos veículos que já circulam na rotunda.",
  },

  
  {
    question: "Ao ultrapassar uma bicicleta, deve manter uma distância mínima lateral?",
    options: [
      "Sim, de 1,5 metros.",
      "Sim, de 1 metro",
      "Não",
    ],
    answer: "Sim, de 1,5 metros.",
  },

  
  {
    question: "É permitido ultrapassar em curvas com visibilidade reduzida?",
    options: [
      "Sim, é permitido.",
      "É proibido ultrapassar em curvas com visibilidade reduzida.",
      "Passar rapidamente antes que outro veículo chegue.",
    ],
    answer: "É proibido ultrapassar em curvas com visibilidade reduzida.",
  },

  
  {
    question: "O que deve fazer antes de iniciar uma ultrapassagem? ",
    options: [
      "Verificar se há espaço suficiente e visibilidade.",
      "Aumentar a velocidade.",
      "Aproximar-se ao máximo do veículo da frente.",
    ],
    answer: "Verificar se há espaço suficiente e visibilidade.",
  },

  
  {
    question: "Quando é permitido ultrapassar pela direita?",
    options: [
      "Quando o veículo da frente circula lentamente.",
      "Quando o veículo da frente sinaliza que vai virar à esquerda.",
      "Em qualquer situação",
    ],
    answer: "Quando o veículo da frente sinaliza que vai virar à esquerda.",
  },

  
  {
    question: "Na comunicação com os passageiros é importante:",
    options: [
      "Fazer perguntas durante toda a conversa",
      "Ouvir para compreender.",
      "Falar rapidamente para terminar a conversa.",
    ],
    answer: "Ouvir para compreender.",
  },

  
  {
    question: "Um motorista tem um comportamento profissional quando:",
    options: [
      "É apressado e impaciente durante a condução.",
      "Ignora os pedidos dos passageiros.",
      "É educado, respeita os passageiros e atende às suas necessidades.",
    ],
    answer: "É educado, respeita os passageiros e atende às suas necessidades.",
  },

  
  {
    question: "Chamamos feedback:",
    options: [
      "À resposta ou reação da pessoa à mensagem.",
      "Ao início de uma conversa.",
      "À forma como utilizamos o tom de voz.",
    ],
    answer: "À resposta ou reação da pessoa à mensagem.",
  },

  
  {
    question: "Quando se pode dizer que a comunicação tem sucesso?",
    options: [
      "Quando se fala muito rápido.",
      "Quando a mensagem é compreendida.",
      "Quando ninguém responde.",
    ],
    answer: "Quando a mensagem é compreendida.",
  },

  
  {
    question: "Um motorista deve comportar-se de forma?",
    options: [
      "Agressiva.",
      "Passiva.",
      "Assertiva.",
    ],
    answer: "Assertiva.",
  },

  
  {
    question: "Uma das funções importantes da comunicação é transmitir conhecimento.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },

  
  {
    question: "O que é a comunicação verbal?",
    options: [
      "Usar gestos e sinais para comunicar.",
      "Falar ou escrever para transmitir uma mensagem.",
      "Ficar em silêncio.",
    ],
    answer: "Falar ou escrever para transmitir uma mensagem.",
  },

  
  {
    question: "O que é o 'ruído' na comunicação?",
    options: [
      "Uma conversa entre duas pessoas.",
      "Algo que dificulta a compreensão da mensagem.",
      "O som do rádio.",
    ],
    answer: "Algo que dificulta a compreensão da mensagem.",
  },

  
  {
    question: "Como agir com um passageiro impaciente ou agressivo?",
    options: [
      "Responder com a mesma agressividade.",
      "Manter a calma, ser cordial e evitar o conflito.",
      "Ignorar o passageiro e continuar a viagem.",
    ],
    answer: "Manter a calma, ser cordial e evitar o conflito.",
  },

   {
    question: "O processo de comunicação requer, no mínimo:",
    options: [
      "Um emissor.",
      "Um recetor.",
      "Um emissor e um recetor.",
    ],
    answer: "Um emissor e um recetor.",
  },

  
  {
    question: "O primeiro contacto com o motorista ajuda a criar uma boa impressão sobre o serviço.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },

  
  {
    question: "É permitido ultrapassar neste local?",
    image: "/images/245.jpg",
    options: [
      "Sim.",
      "Näo",
    ],
    answer: "Näo",
  },

  
  {
    question: "- O exame primårio da vitima consiste:",
    options: [
      "Na observaqäo do diåmetro das pupilas, da coloraqäo, temperatura e grau de humidade da pele",
      "Na verificaqäo em primeiro lugar da existéncia de ventilaqäo.",
      "Na avaliaqäo em primeiro lugar da existéncia de pulsaq.äo.",
      "Na avaliaqäo em primeiro lugar do estado de consciéncia da vitima",
    ],
    answer: "Na avaliaqäo em primeiro lugar do estado de consciéncia da vitima",
  },

  
  {
    question: "Para se tornar motorista TVDE, tem que ter carta de condução da categoria B há mais de:",
    options: [
      "1 ano",
      "2 anos",
      "3 anos",
    ],
    answer: "3 anos",
  },

  
  {
    question: "Qual é a idade máxima permitida para veículos utilizados no serviço TVDE?",
    options: [
      "5 anos",
      "7 anos",
      "10 anos",
    ],
    answer: "7 anos",
  },

  
  {
    question: "Conduzir com chuva tem como resultado:",
    options: [
      "O aumento de aderência ao piso.",
      "A diminuição da distância de paragem.",
      "A redução da visibilidade.",
    ],
    answer: "A redução da visibilidade.",
  },

   {
    question: " Em caso de acidente com a sua viatura, qual o procedimento que näo deve ser adotado:",
    options: [
      "Manter a calma",
      "Avaliar a seguranqa do local",
      "Efetuar uma råpida avaliaq.äo da vitima",
      "Abandonar o local",
    ],
    answer: "Abandonar o local",
  },

  // extra add

  {
    question: "O condutor da bicicleta deve ceder a passagem?",
    image: "/images/53.jpg",
    options: [
      "Sim, porque a bicicleta se apresenta pela esquerda.",
      "Não, porque a bicicleta circula na rotunda.",
      "Apenas se houver veículos à sua frente.",
    ],
    answer: "Não, porque a bicicleta circula na rotunda.",
  },

  {
    question: "Neste local, posso transitar a 50 Km/h?",
    image: "/images/260.jpg",
    options: [
      "Não, porque a sinalização vertical o proíbe.",
      "Sim, porque dentro das localidades esta é a velocidade mínima obrigatória.",
      "Sim, porque o pavimento está em boas condições.",
    ],
    answer: "Não, porque a sinalização vertical o proíbe.",
  },

  {
    question: "Os sinais de proibição indicam:",
    options: [
      "Informações úteis.",
      "Obrigações a cumprir.",
      "Restrições ou limites.",
    ],
    answer: "Restrições ou limites.",
  },

  {
    question: "O sinal com luz amarela está intermitente, pelo que o motorista:",
    image: "/images/66.jpg",
    options: [
      "Deve parar.",
      "Deve acelerar.",
      "Pode passar, mas com cuidado.",
    ],
    answer: "Pode passar, mas com cuidado.",
  },

  
  {
    question: "Numa ultrapassagem, o motorista deve voltar à sua via de trânsito:",
    options: [
      "Após aumentar a velocidade.",
      "Logo após concluir a manobra.",
      "Assim que o veículo ultrapassado fique visível no retrovisor.",
    ],
    answer: "Assim que o veículo ultrapassado fique visível no retrovisor.",
  },

  {
    question: "O tempo máximo permitido para condução de motoristas TVDE é de 10 horas num período de 24 horas.",
    options: [
      "Verdadeiro",
      "Falso",
    ],
    answer: "Verdadeiro",
  },

  {
    question: "Em caso de acidente com o seu veículo, deve:",
    options: [
      "Sair rapidamente do veículo sem avisar outros condutores.",
      "Garantir a segurança no local, sinalizar e ligar para o 112.",
      "Resolver a situação sozinho, sem pedir ajuda.",
    ],
    answer: "Garantir a segurança no local, sinalizar e ligar para o 112.",
  },


  {
    question: "Em caso de queimadura deve:",
    options: [
      "Lavar a zona afetada com água quente.",
      "Furar as bolhas existentes.",
      "Evitar tocar diretamente na área queimada.",
    ],
    answer: "Evitar tocar diretamente na área queimada.",
  },

  {
    question: "Perante este sinal devo:",
     image: "/images/107.jpg",
    options: [
      "Avanqar em primeiro lugar.",
      "Ceder a passagem.",
    ],
    answer: "Ceder a passagem.",
  },

  {
    question: "Ao circular nesta via e perante este sinal, fico a saber que:",
     image: "/images/00.jpg",
    options: [
      "A 500 metros, vou ter informação sobre onde se encontra um posto de abastecimento de combustível.",
      "Se encontra a 500 metros um posto de abastecimento de combustível com GPL.",
      "Se encontra a 500 metros um posto de abastecimento de combustível."
    ],
    answer: "Se encontra a 500 metros um posto de abastecimento de combustível.",
  },





   {
    question: "Quem pode avançar em primeiro lugar nesta intersecção?",
     image: "/images/11.jpg",
    options: [
      "Eu.",
      "O condutor do veículo afecto à prestação de socorro.",
      "O condutor que primeiro chegou à intersecção."
    ],
    answer: "Eu.",
  },

   {
    question: "Perante a sinalização vertical, sou informado que a 250 metros vou encontrar:",
     image: "/images/22.jpg",
    options: [
      "Uma escapatória.",
      "Uma subida perigosa à direita.",
      "Um atalho."
    ],
    answer: "Uma escapatória.",
  },

   {
    question: "Que precauções devo adoptar no local em que me encontro?",
     image: "/images/33.jpg",
    options: [
      "Circular com velocidade moderada.",
      "Aumentar a distância de paragem.",
      "Travar o mais rapidamente possível."
    ],
    answer: "Circular com velocidade moderada.",
  },

   {
    question: "Ao circular nesta via de trânsito, como devo proceder em caso de súbita redução de velocidade?",
     image: "/images/44.jpg",
    options: [
      "Estou obrigado a utilizar as luzes de perigo.",
      "Estou obrigado a utilizar as luzes de perigo mas apenas se existirem condições meteorológicas ou ambientais que tornem a visibilidade insuficiente.",
      "Devo transitar pela berma."
    ],
    answer: "Estou obrigado a utilizar as luzes de perigo.",
  },

   {
    question: "Este sinal significa que os autom6veis pesados estäo proibidos de ultrapassar.",
     image: "/images/55.jpg",
    options: [
      "Sim",
      "Näo",
    ],
    answer: "Sim",
  },

  {
    question: "O sinal de mudanga de direqäo para a esquerda, pode indicar-me:",
     image: "/images/666.jpg",
    options: [
      "DiminuiGäo de velocidade.",
      "Inicio de manobra de marcha atrås.",
      "Inicio de uma ultrapassagem."
    ],
    answer: "Inicio de uma ultrapassagem.",
  },

  {
    question: "Pode ultrapassar o veiculo que circula å frente?",
     image: "/images/77.jpg",
    options: [
      "Sim, a manobra é permitida.",
      "Näo, devo aguardar que o veiculo termine a manobra.",
    ],
    answer: "Näo, devo aguardar que o veiculo termine a manobra.",
  },



  // new add

  {
    question: "Qual a importância do tom de voz na comunicação?",
    options: [
      "Ajuda a transmitir a mensagem de forma clara.",
      "Dificulta a compreensão da mensagem.",
    ],
    answer: "Ajuda a transmitir a mensagem de forma clara.",
  },

  {
    question: "A velocidade máxima permitida para um determinado veículo pode depender de:",
    options: [
      "As condições atmosféricas.",
      "A largura da via.",
      "A sinalização vertical existente no local."
    ],
    answer: "As condições atmosféricas.",
  },

  {
    question: "É proibido ultrapassar:",
    options: [
      "Em lombas ou cruzamentos sem visibilidade.",
      "Quando o veículo é lento.",
      "Em autoestradas"
    ],
    answer: "Em lombas ou cruzamentos sem visibilidade.",
  },

  {
    question: "Na ultrapassagem a uma bicicleta, deve manter uma distância mínima lateral?",
    options: [
      "Sim, de 1,5 metros.",
      "Sim, de 1 metro.",
    ],
    answer: "Sim, de 1,5 metros.",
  },

  {
    question: "A sinalização existente obriga o motorista a seguir em frente?",
    options: [
      "Sim.",
      "Não.",
    ],
    answer: "Não.",
  },

  {
    question: "Se pretender ultrapassar o veículo que circula à minha frente, como devo efectuar a manobra?",
     image: "/images/ex.jpg",
    options: [
      "Pelo lado direito.",
      "Pelo lado esquerdo.",
      "Posso ultrapassar pelo lado direito ou esquerdo, desde que sinalize a manobra."
    ],
    answer: "Pelo lado esquerdo.",
  },

  {
    question: "Conduzo um automóvel ligeiro de passageiros dentro duma localidade. Qual a velocidade máxima legalmente permitida?",
     image: "/images/ex1.jpg",
    options: [
      "60 Km/h.",
      "50 km/h.",
      "40 Km/h."
    ],
    answer: "50 km/h.",
  },

  {
    question: "O que o motorista deve fazer ao sair de um caminho particular?",
     image: "/images/ex2.jpg",
    options: [
      "Ceder a passagem a todos os veículos e peões na via pública.",
      "Avançar sem ceder passagem.",
    ],
    answer: "Ceder a passagem a todos os veículos e peões na via pública.",
  },

  {
    question: "Qual a velocidade máxima permitida a um automóvel ligeiro de tro de uma localidade?",
    options: [
      "50 km/h.",
      "60 km/h.",
      "90Km/h."
    ],
    answer: "50 km/h.",
  },

  {
    question: "Ao encontrar este sinal, o que devo fazer?",
     image: "/images/ex3.jpg",
    options: [
      "Parar e só dar passagem aos automóveis ligeiros.",
      "Parar e ceder a passagem a todos os veículos.",
      "Ceder a passagem aos veículos que se apresentem pela direita."
    ],
    answer: "Parar e ceder a passagem a todos os veículos.",
  },

   {
    question: "Este sinal indica-me que o desvio que vou encontrar a 250 metros aplica-se:",
    image: "/images/ex4.jpg",
    options: [
      "Aos veículos pesados com mais de 3,5 toneladas.",
      "Aos veículos de mercadorias com mais de 12 toneladas.",
      "Aos veículos com altura superior a 3,5 metros."
    ],
    answer: "Aos veículos com altura superior a 3,5 metros.",
  },

  {
    question: "Pretendo ultrapassar o veículo que segue à minha frente. Devo:",
    image: "/images/ex5.jpg",
    options: [
      "Aumentar a velocidade e realizar a manobra de imediato.",
      "Aguardar que o condutor da frente realize a manobra.",
      "Utilizar os sinais sonoros, para advertir o condutor da frente."
    ],
    answer: "Aguardar que o condutor da frente realize a manobra.",
  },

  {
    question: "Perante o sinal de obrigação devo:",
    image: "/images/ex6.jpg",
    options: [
      "Virar à esquerda.",
      "Seguir em frente ou virar à direita.",
      "Virar à esquerda ou inverter o sentido de marcha."
    ],
    answer: "Virar à esquerda.",
  },

  {
    question: "Atendendo a que nenhum dos veículos que se encontra neste cruzamento pretende mudar de direcção, qual o veículo que passa em primeiro lugar?",
    image: "/images/ex7.jpg",
    options: [
      "O veículo de cor preta.",
      "O veículo cinzento.",
      "O meu veículo."
    ],
    answer: "O meu veículo.",
  },
   
  {
    question: "Qual deve ser a ordem correcta de passagem nesta intersecção?",
    image: "/images/ex8.jpg",
    options: [
      "O veículo pesado, o motociclo, o velocípede e por último o meu veículo.",
      "O meu veículo, o motociclo, o veículo pesado e por último o velocípede.",
      "Motociclo, veículo pesado, velocípede e por último o meu veículo."
    ],
    answer: "O veículo pesado, o motociclo, o velocípede e por último o meu veículo.",
  },

  {
    question: "O sinal indica que vou transitar num local frequentado por:",
    image: "/images/ex9.jpg",
    options: [
      "Idosos e crianças.",
      "Pessoas portadoras de deficiência.",
      "Idosos."
    ],
    answer: "Idosos.",
  },

  {
    question: "Nesta situação se pretender ultrapassar o veículo da frente devo ter especial atenção:",
    image: "/images/ex10.jpg",
    options: [
      "À velocidade a que circula o veículo da frente.",
      "A largura da via.",
      "A presença de peões na berma esquerda e esperar por melhor local para efectuar a manobra."
    ],
    answer: "A presença de peões na berma esquerda e esperar por melhor local para efectuar a manobra.",
  },

  {
    question: "O sinal circular de fundo azul indica-me a velocidade:",
     image: "/images/ex11.jpg",
    options: [
      "Máxima recomendada.",
      "Mínima obrigatória.",
      "Máxima permitida."
    ],
    answer: "Mínima obrigatória.",
  },

  {
    question: "O sinal triangular de fundo branco indica-me que no próximo entroncamento após o sinal:",
     image: "/images/ex12.jpg",
    options: [
      "Os condutores que se apresentem pela esquerda devem ceder-me a passagem.",
      "Devo ceder a passagem aos condutores que se apresentem pela esquerda.",
      "Fico proibido de mudar de direcção à esquerda.",
    ],
    answer: "Os condutores que se apresentem pela esquerda devem ceder-me a passagem.",
  },

  {
    question: "Ao realizar a manobra de ultrapassagem o condutor deve retomar a direita logo que:",
     image: "/images/ex13.jpg",
    options: [
      "O condutor ultrapassado se aperceba da sua intenção.",
      "A manobra possa ser concluída em segurança.",
      "Se encontre a mais de 50 metros do veículo ultrapassado."
    ],
    answer: "A manobra possa ser concluída em segurança.",
  },

   {
    question: "O que me deve levar a moderar a velocidade no local em que circulo?",
     image: "/images/ex14.jpg",
    options: [
      "A diversidade de utentes de grande vulnerabilidade.",
      "O traçado e características da via.",
      "A possibilidade de ocorrência de condições atmosféricas adversas."
    ],
    answer: "A possibilidade de ocorrência de condições atmosféricas adversas.",
  },

  {
    question: "Ao circular neste local devo:",
     image: "/images/ex15.jpg",
    options: [
      "Moderar a velocidade e parar se necessário.",
      "Moderar a velocidade e utilizar os sinais sonoros.",
      "Aumentar um pouco a velocidade para não ter necessidade de parar."
    ],
    answer: "Moderar a velocidade e parar se necessário.",
  },

  {
    question: "Como devo proceder ao entrar nesta rotunda?",
     image: "/images/ex16.jpg",
    options: [
      "Tenho prioridade de passagem em relação aos veículos que circulam na rotunda.",
      "Devo ceder a passagem aos veículos que circulam na rotunda.",
    ],
    answer: "Devo ceder a passagem aos veículos que circulam na rotunda.",
  },

  
  {
    question: "Pode ultrapassar o veículo à sua frente?",
     image: "/images/ex17.jpg",
    options: [
      "Sim.",
      "Não.",
    ],
    answer: "Não.",
  },

  {
    question: "O motociclo que circula na rotunda deve:",
     image: "/images/ex35.jpg",
    options: [
      "Ceder a passagem apenas aos veículos com motor que pretendam entrar na rotunda.",
      "Avançar.",
      "Ceder a passagem."
    ],
    answer: "Avançar.",
  },

  {
    question: "O sinal de STOP indica-me que:",
     image: "/images/ex36.jpg",
    options: [
      "Não sou obrigado a parar mas, se necessário, devo reduzir a velocidade e ceder a passagem a todos os veículos.",
      "Sou obrigado a parar e ceder a passagem a todos os veículos que circulam na via que se aproxima.",
      "Ceder a passagem a todos os veículos que circulam na via que se aproxima."
    ],
    answer: "Sou obrigado a parar e ceder a passagem a todos os veículos que circulam na via que se aproxima.",
  },

  {
    question: "Como devo proceder nesta situação?",
     image: "/images/ex37.jpg",
    options: [
      "Aguardar a passagem do outro veículo porque o cruzamento é possível no local em que me encontro.",
      "Fazer sinais sonoros para que o outro condutor pare.",
      "Avançar para tentar passar em simultâneo com o outro veículo."
    ],
    answer: "Aguardar a passagem do outro veículo porque o cruzamento é possível no local em que me encontro.",
  },

  {
    question: "O que significa o sinal vertical?",
     image: "/images/ex38.jpg",
    options: [
      "Pavimento escorregadio.",
      "Projecção de gravilha.",
      "Queda de pedras."
    ],
    answer: "Queda de pedras.",
  },

  {
    question: "Posso ultrapassar pela direita este veículo de mercadorias?",
     image: "/images/ex39.jpg",
    options: [
      "Sim, posso.",
      "Não, a ultrapassagem pela direita é proibida.",
    ],
    answer: "Sim, posso.",
  },

  {
    question: "Nesta situação o condutor do veículo ultrapassado:",
     image: "/images/ex40.jpg",
    options: [
      "Deve reduzir a velocidade.",
      "Deve utilizar os sinais sonoros.",
      "Não deve aumentar a velocidade."
    ],
    answer: "Não deve aumentar a velocidade.",
  },

  {
    question: "O sinal indica-me que a via:",
     image: "/images/ex41.jpg",
    options: [
      "Não tem saída.",
      "Tem uma ponte móvel.",
      "Termina num cais ou precipício."
    ],
    answer: "Termina num cais ou precipício.",
  },

  {
    question: "O sinal de STOP indica-me que:",
     image: "/images/ex42.jpg",
    options: [
      "Não sou obrigado a parar mas, se necessário, devo reduzir a velocidade e ceder a passagem a todos os veículos.",
      "Sou obrigado a parar e ceder a passagem a todos os veículos que circulam na via em que se aproxima.",
      "Ceder a passagem a todos os veículos que circulam na via que se aproxima."
    ],
    answer: "Sou obrigado a parar e ceder a passagem a todos os veículos que circulam na via em que se aproxima.",
  },

  {
    question: "Qual a indicação que este sinal dá aos condutores?",
     image: "/images/ex43.jpg",
    options: [
      "Proximidade de um heliporto.",
      "A existência de um hospital.",
      "A existência de um posto de primeiros socorros."
    ],
    answer: "A existência de um hospital.",
  },

  {
    question: "O sinal de perigo indica:",
     image: "/images/ex44.jpg",
    options: [
      "Congestionamento",
      "Obstáculos ocasionais na via pública",
      "Via obstruída"
    ],
    answer: "Congestionamento",
  },

  {
    question: "Nesta situação o condutor do veículo ultrapassado:",
     image: "/images/ex45.jpg",
    options: [
      "Deve reduzir a velocidade.",
      "Deve utilizar os sinais sonoros.",
      "Não deve aumentar a velocidade."
    ],
    answer: "Não deve aumentar a velocidade.",
  },

  {
    question: "Face ao perigo anunciado pelo sinal vertical, no local em que me encontro devo circular:",
     image: "/images/ex46.jpg",
    options: [
      "Junto ao eixo da faixa de rodagem.",
      "Utilizando as luzes de perigo.",
      "A velocidade especialmente moderada."
    ],
    answer: "A velocidade especialmente moderada.",
  },

  {
    question: "Nesta passagem estreita quem deve recuar para possibilitar o cruzamento dos veículos?",
     image: "/images/ex47.jpg",
    options: [
      "Eu.",
      "O outro condutor, porque chegou primeiro ao estreitamento da via.",
      "O outro condutor, porque vem a descida."
    ],
    answer: "Eu.",
  },

  {
    question: "Devo ter especial atenção para regular a velocidade a que circulo no que se refere:",
     image: "/images/ex48.jpg",
    options: [
      "À largura da via e a distância que me separa dos veículos à minha retaguarda.",
      "A cilindrada do veículo que conduzo.",
      "À intensidade do trânsito e às características da via."
    ],
    answer: "À intensidade do trânsito e às características da via.",
  },

  {
    question: "Como devo proceder perante o sinal de obrigação?",
     image: "/images/ex49.jpg",
    options: [
      "Ceder a passagem aos veículos da direita.",
      "Contornar a placa ou obstáculo pelo lado indicado pela seta.",
      "Circular junto ao eixo da faixa de rodagem."
    ],
    answer: "Contornar a placa ou obstáculo pelo lado indicado pela seta.",
  },

  {
    question: "A distância indicada no sinal de aproximação de saída é relativa:",
     image: "/images/ex50.jpg",
    options: [
      "Ao início da próxima localidade.",
      "Ao início da via de abrandamento ou de saída.",
      "Ao próximo sinal de indicação de saída."
    ],
    answer: "Ao início da via de abrandamento ou de saída.",
  },

  {
    question: "O sinal vertical indica aos condutores a proximidade de um troço de via:",
     image: "/images/ex51.jpg",
    options: [
      "Com descida perigosa em que existe o risco de despiste.",
      "Em que o pavimento pode tornar-se escorregadio.",
      "Onde a circulação se encontra obstruída por veículos."
    ],
    answer: "Em que o pavimento pode tornar-se escorregadio.",
  },

  {
    question: "O que significa o sinal vertical?",
     image: "/images/ex52.jpg",
    options: [
      "Alargamento da via de trânsito mais à direita.",
      "Escapatória.",
      "Via obstruída."
    ],
    answer: "Escapatória.",
  },

  {
    question: "Para contornar o veículo e o peão em segurança, o que devo fazer?",
     image: "/images/ex53.jpg",
    options: [
      "Devo estar especialmente atento a qualquer reacção imprevisível por parte do peão.",
      "Devo aumentar a velocidade mantendo uma pequena distância lateral.",
      "Devo buzinar, manter a velocidade e continuar a marcha."
    ],
    answer: "Devo estar especialmente atento a qualquer reacção imprevisível por parte do peão.",
  },

  {
    question: "O que devo fazer nesta situação, atendendo a que circulo numa auto-estrada:",
     image: "/images/ex54.jpg",
    options: [
      "Parar obrigatoriamente para ceder a passagem à ambulância.",
      "Aumentar a velocidade, porque não é permitido ceder a passagem às ambulâncias.",
      "Facilitar a entrada da ambulância desde que não ponha em perigo outros utentes."
    ],
    answer: "Facilitar a entrada da ambulância desde que não ponha em perigo outros utentes.",
  },

  {
    question: "O sinal vertical significa:",
     image: "/images/ex55.jpg",
    options: [
      "Proibição de transitar a uma distância inferior a 70 metros do veículo da frente.",
      "Intensidade de trânsito proibindo os veículos de transitar a uma distância superior a 70 metros uns dos outros.",
      "Proibição de ultrapassar numa extensão de 70 metros."
    ],
    answer: "Proibição de transitar a uma distância inferior a 70 metros do veículo da frente.",
  },

  {
    question: "Perante o sinal de obrigação devo:",
     image: "/images/ex56.jpg",
    options: [
      "Ceder passagem aos veículos que venham da direita.",
      "Contornar a placa ou obstáculo.",
      "Mudar de direcção à direita."
    ],
    answer: "Contornar a placa ou obstáculo.",
  },

  {
    question: "Neste local a velocidade máxima legalmente permitida é de:",
     image: "/images/ex57.jpg",
    options: [
      "50 km/h.",
      "90 Km/h.",
      "100 Km/h."
    ],
    answer: "90 Km/h.",
  },

  {
    question: "Aumentando a velocidade, a distância de paragem:",
    options: [
      "Diminui.",
      "Aumenta.",
      "Não sofre alteração."
    ],
    answer: "Aumenta.",
  },

  {
    question: "O sinal vertical significa:",
     image: "/images/ex58.jpg",
    options: [
      "Proibição de transitar a uma distância inferior a 70 metros do veículo da frente.",
      "Intensidade de trânsito proibindo os veículos de transitar a uma distância superior a 70 metros uns dos outros.",
      "Via obstruída.",
      "Proibição de ultrapassar numa extensão de 70 metros."
    ],
    answer: "Proibição de transitar a uma distância inferior a 70 metros do veículo da frente.",
  },

  {
    question: "Quando a visibilidade é menor, a velocidade, deve ser:",
     image: "/images/ex59.jpg",
    options: [
      "Maior.",
      "Adaptada apenas às características do veículo.",
      "Menor e adaptada às características do meio envolvente."
    ],
    answer: "Menor e adaptada às características do meio envolvente.",
  },

  
  {
    question: "Perante o sinal existente na via de trânsito, fico a saber:",
     image: "/images/ex60.jpg",
    options: [
      "Maior.",
      "Que faltam 2000 metros para terminar a via.",
      "A distância até às localidades descritas no sinal.",
      "A distância até à saída mais próxima."
    ],
    answer: "A distância até à saída mais próxima.",
  },

  
  {
    question: "Perante o sinal existente na via de trânsito, fico a saber:",
     image: "/images/ex61.jpg",
    options: [
      "Que faltam 2000 metros para terminar a via.",
      "A distância até às localidades descritas no sinal.",
      "A distância até à saída mais próxima."
    ],
    answer: "A distância até às localidades descritas no sinal.",
  },

  
  {
    question: "Nesta situação, em qual dos casos se pode considerar que circulo a velocidade excessiva?",
     image: "/images/ex62.jpg",
    options: [
      "Quando atingir uma velocidade próxima dos 90 km/h.",
      "Quando não conseguir parar o veículo no espaço livre e visível à minha frente.",
      "Quando não conseguir avistar a largura da faixa de rodagem ao longo de, pelo menos, 50 metros."
    ],
    answer: "Quando não conseguir parar o veículo no espaço livre e visível à minha frente.",
  },

  
  {
    question: "Nesta situação em que o piso apresenta fraca aderência, devo:",
     image: "/images/ex63.jpg",
    options: [
      "Moderar a velocidade, porque nestas condições a distância de travagem diminui.",
      "Moderar a velocidade, porque nestas condições a distância de travagem aumenta.",
      "Manter a velocidade, porque nestas condições a distância de paragem diminui."
    ],
    answer: "Moderar a velocidade, porque nestas condições a distância de travagem aumenta.",
  },

  
  {
    question: "O sinal que se encontra na via indica-me:",
     image: "/images/ex64.jpg",
    options: [
      "Proximidade de uma curva perigosa à esquerda.",
      "Entroncamento com via sem prioridade.",
      "Entroncamento com via com prioridade."
    ],
    answer: "Entroncamento com via sem prioridade.",
  },

  
  {
    question: "Perante este sinal que precauções devo tomar?",
     image: "/images/ex65.jpg",
    options: [
      "Parar imediatamente.",
      "Avançar rapidamente.",
      "Reduzir a velocidade."
    ],
    answer: "Reduzir a velocidade.",
  },

  
  {
    question: "Pretendo seguir em frente e o condutor do veículo de tracção animal vai mudar de direcção à esquerda. O que devo fazer?",
     image: "/images/ex66.jpg",
    options: [
      "Devo aguardar que o outro condutor termine a manobra, porque não posso ultrapassar pela direita.",
      "Devo ultrapassar o outro condutor pela direita, porque tenho espaço livre.",
      "Devo utilizar os sinais sonoros, para que o outro condutor se aperceba da minha presença e aumente a velocidade."
    ],
    answer: "Devo ultrapassar o outro condutor pela direita, porque tenho espaço livre.",
  },

  {
    question: "Nesta situação devo estar especialmente atento:",
     image: "/images/ex67.jpg",
    options: [
      "Ao espelho reflector interior.",
      "À velocidade do veículo que me ultrapassa.",
      "À manobra que o veículo à retaguarda está a iniciar."
    ],
    answer: "À manobra que o veículo à retaguarda está a iniciar.",
  },

  {
    question: "Nesta situação, qual o motivo que deve levar o motociclista a moderar a velocidade?",
     image: "/images/ex68.jpg",
    options: [
      "O traçado e características da via.",
      "As condições atmosféricas.",
      "As deficientes condições de aderência do pavimento."
    ],
    answer: "O traçado e características da via.",
  },

  {
    question: "O sinal de perigo alerta-me para a possibilidade de encontrar:",
     image: "/images/ex69.jpg",
    options: [
      "Uma escola.",
      "Pista obrigatória para peões.",
      "Peões a atravessar a faixa de rodagem.   "
    ],
    answer: "Peões a atravessar a faixa de rodagem.   ",
  },

  {
    question: "Pretendo seguir em frente e o condutor do veículo de tracção animal vai mudar de direcção à esquerda. O que devo fazer?",
     image: "/images/ex70.jpg",
    options: [
      "Devo aguardar que o outro condutor termine a manobra, porque não posso ultrapassar pela direita.",
      "Devo ultrapassar o outro condutor pela direita, porque tenho espaço livre.",
      "Devo utilizar os sinais sonoros, para que o outro condutor se aperceba da minha presença."
    ],
    answer: "Devo aguardar que o outro condutor termine a manobra, porque não posso ultrapassar pela direita.",
  },




  {
    question: "Uma pessoa está caminhando por uma estrada. As redondezas estão limpas, verdes e bem planejadas.",
     image: "/images/ex18.jpg",
    options: [
      "A pessoa está aproveitando um dia bonito em uma cidade limpa.",
      "A pessoa está perdida e procurando algo.",
      "A pessoa está correndo porque está atrasada."
    ],
    answer: "A pessoa está aproveitando um dia bonito em uma cidade limpa.",
  },

  {
    question: "Posso ultrapassar o veículo que circula à minha frente?",
     image: "/images/ex19.jpg",
    options: [
      "Sim, a manobra é permitida.",
      "Não, devo aguardar que termine a manobra.",
    ],
    answer: "Não, devo aguardar que termine a manobra.",
  },

  {
    question: "Nesta situação, a ultrapassagem pela direita é permitida?",
     image: "/images/ex20.jpg",
    options: [
      "Sim, se o condutor do veículo de tracção animal mudar de direcção à esquerda.",
      "Sim, independentemente do trajecto a seguir pelo condutor de tracção animal.",
      "Não, nunca é permitido ultrapassar nas intersecções."
    ],
    answer: "Sim, se o condutor do veículo de tracção animal mudar de direcção à esquerda.",
  },

  {
    question: "Em caso de acidente com a sua viatura, qual o procedimento que não deve ser adoptado:",
    options: [
      "Manter a calma",
      "Avaliar a segurança do local",
      "Efectuar uma rápida avaliação da vítima",
      "Abandonar o local"
    ],
    answer: "Abandonar o local",
  },

  {
    question: "O sinal vertical de forma triangular é utilizado para avisar os condutores:",
     image: "/images/ex21.jpg",
    options: [
      "Da existência de vários perigos.",
      "De piso escorregadio.",
      "De elevado volume de trânsito.",
      "De que a via está obstruída por veículos acidentados."
    ],
    answer: "De elevado volume de trânsito.",
  },

  {
    question: "Qual deve ser o comportamento do veículo que está a ser ultrapassado?",
     image: "/images/ex22.jpg",
    options: [
      "Parar.",
      "Manter a velocidade.",
      "Diminuir a velocidade."
    ],
    answer: "Manter a velocidade.",
  },

  {
    question: "Os veículos, quando transitam em missão urgente de socorro, podem:",
     image: "/images/ex23.jpg",
    options: [
      "Exceder os limites de velocidade quando a situação o exigir.",
      "Deixar de parar perante a luz vermelha dos sinais luminosos.",
      "Não parar perante um sinal 'STOP'."
    ],
    answer: "Exceder os limites de velocidade quando a situação o exigir.",
  },

  {
    question: "Qual deve ser o último condutor a passar?",
     image: "/images/ex24.jpg",
    options: [
      "O que está à minha frente.",
      "O do veículo de tracção animal..",
      "O da esquerda.",
      "Eu"
    ],
    answer: "Eu",
  },

  {
    question: "Perante este sinal vertical devo ter a preocupação de adaptar a velocidade de circulação:",
     image: "/images/ex25.jpg",
    options: [
      "Às condições ambientais adversas.",
      "Às condições de aderência do piso.",
      "À inclinação da via.",
      "Às condições de visibilidade."
    ],
    answer: "À inclinação da via.",
  },

  {
    question: "Qualquer veículo que saia de uma passagem de nível deve:",
     image: "/images/ex26.jpg",
    options: [
      "Passar antes dos outros.",
      "Deixar os outros passarem primeiro.",
      "Parar em cima da passagem de nível."
    ],
    answer: "Deixar os outros passarem primeiro.",
  },

  {
    question: "Perante este sinal, podem realizar a manobra de ultrapassagem:",
     image: "/images/ex27.jpg",
    options: [
      "Os motociclos.",
      "Só os automóveis pesados.",
      "Todos os veículos, excepto os motociclos e ciclomotores."
    ],
    answer: "Todos os veículos, excepto os motociclos e ciclomotores.",
  },

  {
    question: "O automóvel branco que circula em sentido contrário ao meu segue em frente. Qual é a ordem de passagem no entroncamento?",
     image: "/images/ex28.jpg",
    options: [
      "O meu, o da direita e o branco.",
      "O da direita, o automóvel branco e o meu.",
      "O automóvel branco, o da direita e o meu."
    ],
    answer: "O automóvel branco, o da direita e o meu.",
  },

  {
    question: "Estou imobilizado à entrada do cruzamento, quando devo avançar?",
     image: "/images/ex29.jpg",
    options: [
      "Antes do automóvel pesado.",
      "Em primeiro lugar.",
      "Depois do automóvel ligeiro."
    ],
    answer: "Depois do automóvel ligeiro.",
  },

  {
    question: "Neste momento pretendo ultrapassar o veículo que circula à minha frente. Devo:",
     image: "/images/ex30.jpg",
    options: [
      "Iniciar a manobra, desde que sinalize a minha intenção.",
      "Aguardar por um momento adequado.",
      "Utilizar os sinais sonoros para que todos se apercebam da minha intenção e me cedam a passagem."
    ],
    answer: "Aguardar por um momento adequado.",
  },

  {
    question: "Quando deve avançar o verde, sabendo que se encontra perante o sinal de STOP?",
     image: "/images/ex31.jpg",
    options: [
      "Em primeiro lugar se pretende mudar de direcção à esquerda.",
      "Simultaneamente com o meu veículo, porque ambos seguimos em frente.",
      "Em último lugar."
    ],
    answer: "Em último lugar.",
  },

  {
    question: "O sinal vertical indica-me trânsito proibido a:",
    options: [
      "Automóveis de mercadorias e veículos de tracção animal.",
      "Automóveis de mercadorias e veículos a motor com reboque.",
      "Veículos com reboque."
    ],
    answer: "Automóveis de mercadorias e veículos a motor com reboque.",
  },

  {
    question: "Sou advertido(a) para a existência de um perigo que...",
    image: "/images/ex32.jpg",
    options: [
      "Se encontra a 1,45 km.",
      "Irá manter-se numa extensão de 1,3 km.",
      "Tem início dentro de 1,3 km."
    ],
    answer: "Irá manter-se numa extensão de 1,3 km.",
  },

  {
    question: "Nesta situação, se pretender ultrapassar o veículo que circula à minha frente devo:",
    image: "/images/ex33.jpg",
    options: [
      "Certificar-me que posso retomar a direita sem perigo para aqueles que aí transitam.",
      "Efectuar a manobra pelo lado direito da faixa de rodagem.",
      "Manter uma distância de segurança em relação ao veículo da frente não inferior a 50 metros."
    ],
    answer: "Certificar-me que posso retomar a direita sem perigo para aqueles que aí transitam.",
  },

  {
    question: "Perante os sinais, como devo proceder?",
    image: "/images/ex34.jpg",
    options: [
      "Acelerar e buzinar para assinalar a presença do veículo.",
      "Ligar o indicador luminoso de mudança de direcção à esquerda.",
      "Moderar a velocidade.",
      "Circular a mais de 50 Km/h."
    ],
    answer: "Moderar a velocidade.",
  },

  {
    question: "Imobilizei o meu automóvel porque sou obrigado a ceder a passagem ao carro eléctrico. Procedi correctamente?",
    image: "/images/ex71.jpg",
    options: [
      "Não.",
      "Sim.",
    ],
    answer: "Sim.",
  },

  {
    question: "Qual a indicação que este sinal vertical dá aos condutores?",
    image: "/images/ex72.jpg",
    options: [
      "Proibição de transitar com as luzes de cruzamento acesas.",
      "Obrigação de transitar com as luzes de estrada acesas.",
      "Fim da obrigação de transitar com as luzes de cruzamento acesas.   ",
    ],
    answer: "Fim da obrigação de transitar com as luzes de cruzamento acesas.   ",
  },

  {
    question: "Estes sinais indicam:",
    image: "/images/ex73.jpg",
    options: [
      "Uma curva muito apertada à esquerda, que exige do condutor particular atenção.",
      "O início de uma via reservada a automóveis e motociclos.",
      "Uma curva muito apertada à direita, que exige do condutor particular atenção.",
    ],
    answer: "Uma curva muito apertada à esquerda, que exige do condutor particular atenção.",
  },

  {
    question: "Na realização da manobra de ultrapassagem a um velocípede o condutor:",
    image: "/images/ex74.jpg",
    options: [
      "Deve guardar uma distância lateral mínima de 1,5 m e abrandar a velocidade.",
      "Não necessita de ter qualquer precaução.",
      "Deve guardar uma distância lateral mínima de 2,5 metros.",
    ],
    answer: "Deve guardar uma distância lateral mínima de 1,5 m e abrandar a velocidade.",
  },

  {
    question: "Qual deve ser a ordem de passagem nesta situação?",
    image: "/images/ex34.jpg",
    options: [
      "O meu veículo e o automóvel ligeiro em simultâneo, seguidos do motociclo e do velocípede em simultâneo.",
      "O meu veículo em primeiro lugar seguido do motociclo e em último lugar o automóvel ligeiro.",
      "O velocípede e o automóvel ligeiro em simultâneo, seguidos do motociclo e do meu veiculo em simultâneo.",
    ],
    answer: "O meu veículo e o automóvel ligeiro em simultâneo, seguidos do motociclo e do velocípede em simultâneo.",
  },
   

];

export default questions;