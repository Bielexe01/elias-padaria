import type {
  BakeSlot,
  CateringService,
  ClubPlan,
  FaqItem,
  InstagramPost,
  Product,
  ProductCategory,
  QuickFilterTag,
  ReviewItem,
} from '../types/bakery';

export const MENU_CATEGORIES: ProductCategory[] = [
  'Todos',
  'Pães Artesanais',
  'Folhados & Confeitaria',
  'Cafeteria',
  'Salgados',
  'Cestas & Combos',
];

export const QUICK_FILTER_TAGS: QuickFilterTag[] = [
  'Mais Vendido',
  'Vegano',
  'Sem Lactose',
  'Quentinho',
];

export const MARQUEE_ITEMS: string[] = [
  'FERMENTAÇÃO NATURAL 48H',
  'FORNO DE LASTRO',
  'MANTEIGA FRANCESA',
  'CAFÉ ESPECIAL',
  'PRODUÇÃO 100% DIÁRIA',
  'RECEITAS AUTORAIS',
];

export const PRODUCTS: Product[] = [
  {
    id: 'sourdough-classico',
    name: 'Sourdough Clássico ELIAS',
    category: 'Pães Artesanais',
    shortDescription:
      'Crosta âmbar estaladiça, miolo aberto e acidez suave de levain cultivado na casa há 15 anos.',
    fullDescription:
      'Nosso pão-assinatura nasce de uma combinação de farinha orgânica moída em pedra, água filtrada, sal marinho e levain natural. Passa por 48 horas de maturação a frio e vai direto ao forno de lastro a 250°C para desenvolver pestana pronunciada e aroma de caramelo tostado.',
    weight: '650g',
    price: 28.0,
    image: '/images/sourdough-classico.jpg',
    tags: ['Mais Vendido', 'Vegano', 'Sem Lactose'],
    ingredients: [
      'Farinha de trigo orgânica tipo 1',
      'Farinha integral moída em pedra',
      'Água filtrada',
      'Levain natural da casa',
      'Sal marinho de Mossoró',
    ],
    allergens: ['Contém Glúten'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Pão inteiro', 'Fatiado na hora (grosso)', 'Fatiado na hora (fino)'],
    featuredRank: 1,
  },
  {
    id: 'focaccia-alecrim',
    name: 'Focaccia de Alecrim & Flor de Sal',
    category: 'Pães Artesanais',
    shortDescription:
      'Massa de alta hidratação banhada em azeite extravirgem, ramos frescos de alecrim e flor de sal.',
    fullDescription:
      'Fermentada lentamente com 85% de hidratação para alcançar base crocante e interior aerado como nuvem. Finalizada minutos antes do forno com azeite extravirgem da Mantiqueira, alecrim colhido no dia e flocos delicados de flor de sal.',
    weight: '400g',
    price: 24.0,
    image: '/images/focaccia-alecrim.jpg',
    tags: ['Vegano', 'Sem Lactose', 'Quentinho'],
    ingredients: [
      'Farinha italiana tipo 00',
      'Azeite extravirgem da Mantiqueira',
      'Levain natural',
      'Alecrim fresco',
      'Flor de sal',
    ],
    allergens: ['Contém Glúten'],
    pairingProductId: 'iced-latte-caramelo',
    pairingText: 'Combina perfeitamente com Iced Latte Caramelo Salgado',
    prepOptions: ['Peça inteira', 'Cortada em 6 quadrados', 'Aquecida na hora'],
    featuredRank: 3,
    lowStockNotice: 'Saindo do forno',
  },
  {
    id: 'baguete-francesa',
    name: 'Baguete Tradicional Francesa',
    category: 'Pães Artesanais',
    shortDescription:
      'Casca fina que canta ao cortar, miolo creme levemente alveolado e notas suaves de manteiga tostada.',
    fullDescription:
      'Modelada à mão em pequenas bateladas ao longo do dia com farinha francesa T65 e longa fermentação em câmara fria. Ideal para sanduíches rústicos, queijos curados ou acompanhada apenas de manteiga com sal.',
    weight: '300g',
    price: 14.5,
    image: '/images/baguete-francesa.jpg',
    tags: ['Vegano', 'Sem Lactose'],
    ingredients: [
      'Farinha de trigo francesa T65',
      'Água mineral',
      'Levain líquido',
      'Sal marinho',
    ],
    allergens: ['Contém Glúten'],
    pairingProductId: 'empada-frango',
    pairingText: 'Acompanha muito bem uma tábua com queijos e Cappuccino Cremoso',
    prepOptions: ['Inteira crocante', 'Cortada ao meio', 'Fatiada em diagonal'],
    featuredRank: 7,
  },
  {
    id: 'pao-multigraos',
    name: 'Pão Multigrãos & Mel Silvestre',
    category: 'Pães Artesanais',
    shortDescription:
      'Miolo macio e aromático salpicado com linhaça dourada, girassol, gergelim e toque de mel de florada silvestre.',
    fullDescription:
      'Os grãos são hidratados por 12 horas antes de entrar na massa para liberar sabor tostado sem ressecar o miolo. O mel silvestre orgânico traz leve doçura natural que harmoniza perfeitamente com ricota fresca e frutas.',
    weight: '600g',
    price: 31.0,
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=85',
    tags: ['Sem Lactose'],
    ingredients: [
      'Farinha orgânica integral e branca',
      'Semente de girassol',
      'Linhaça dourada',
      'Gergelim branco e preto',
      'Aveia em flocos',
      'Mel silvestre orgânico',
      'Levain natural',
    ],
    allergens: ['Contém Glúten', 'Nozes & Sementes'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Pão inteiro', 'Fatiado na hora (grosso)', 'Fatiado na hora (fino)'],
    featuredRank: 9,
  },
  {
    id: 'croissant-manteiga',
    name: 'Croissant de Manteiga Francesa',
    category: 'Folhados & Confeitaria',
    shortDescription:
      '27 camadas folhadas com manteiga de tourage extra, casca dourada delicada e centro alveolado.',
    fullDescription:
      'Nossa folhagem leva três dias entre fermentação da massa, laminação em sala refrigerada com manteiga francesa de 84% de gordura e descanso antes do forno. Chega morno, perfumado e leve a cada mordida.',
    weight: '90g',
    price: 15.0,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85',
    tags: ['Mais Vendido', 'Quentinho'],
    ingredients: [
      'Farinha francesa T55',
      'Manteiga francesa extra 84%',
      'Leite fresco tipo A',
      'Açúcar demerara',
      'Sal marinho',
      'Ovos caipiras (pincelagem)',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Morno na hora', 'Temperatura ambiente', 'Com pote de manteiga extra'],
    featuredRank: 2,
    lowStockNotice: 'Últimas unidades da fornada',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat Belga 70%',
    category: 'Folhados & Confeitaria',
    shortDescription:
      'Massa folhada de manteiga recheada com duas barras generosas de chocolate belga meio amargo.',
    fullDescription:
      'Feito com a mesma massa de croissant laminada em 72 horas, envolvendo dois bastões de chocolate belga Callebaut 70% cacau que derretem suavemente no calor do forno.',
    weight: '100g',
    price: 17.5,
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=85',
    tags: [],
    ingredients: [
      'Farinha francesa T55',
      'Manteiga francesa extra',
      'Chocolate belga 70% cacau',
      'Leite integral fresco',
      'Ovos caipiras',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Levemente aquecido', 'Temperatura ambiente'],
    featuredRank: 8,
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll com Glacê de Baunilha',
    category: 'Folhados & Confeitaria',
    shortDescription:
      'Brioche fofinho enrolado com açúcar mascavo e canela do Ceilão, coberto por glacê de fava de baunilha.',
    fullDescription:
      'Assado em fôrmas untadas com manteiga queimada para caramelizar a base enquanto o miolo permanece extremamente macio. O glacê cremoso de cream cheese e fava de baunilha de Madagascar é aplicado ainda morno.',
    weight: '130g',
    price: 16.0,
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=85',
    tags: ['Mais Vendido'],
    ingredients: [
      'Massa de brioche com fermentação lenta',
      'Canela do Ceilão',
      'Açúcar mascavo orgânico',
      'Manteiga extra',
      'Cream cheese',
      'Fava de baunilha natural',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'iced-latte-caramelo',
    pairingText: 'Combina perfeitamente com Iced Latte Caramelo Salgado',
    prepOptions: ['Aquecido com glacê extra', 'Temperatura ambiente'],
    featuredRank: 5,
  },
  {
    id: 'bolo-cenoura',
    name: 'Bolo de Cenoura com Brigadeiro Belga (Fatia)',
    category: 'Folhados & Confeitaria',
    shortDescription:
      'Massa úmida de cenoura orgânica fresca com camada generosa de brigadeiro cremoso de chocolate belga.',
    fullDescription:
      'Memória afetiva elevada ao padrão da confeitaria artesanal. Preparado com cenouras orgânicas batidas na hora, óleo de girassol prensado a frio e finalizado com calda espessa e brilhante de brigadeiro meio amargo.',
    weight: '180g',
    price: 18.0,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
    tags: [],
    ingredients: [
      'Cenoura orgânica fresca',
      'Ovos caipiras',
      'Farinha de trigo',
      'Chocolate belga 54%',
      'Leite condensado artesanal',
      'Manteiga sem sal',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Fatia fresca (temperatura ambiente)', 'Levemente aquecida'],
    featuredRank: 11,
  },
  {
    id: 'torta-basca',
    name: 'Torta Basca Queimada (Fatia)',
    category: 'Folhados & Confeitaria',
    shortDescription:
      'Topo intensamente caramelizado de notas amendoadas e interior cremoso que derrete na colher.',
    fullDescription:
      'Inspirada nos balcões de San Sebastián, nossa cheesecake basca assa em alta temperatura por poucos minutos para criar a crosta escura característica, preservando o centro aveludado com perfume de baunilha.',
    weight: '160g',
    price: 22.0,
    image: '/images/torta-basca.jpg',
    tags: [],
    ingredients: [
      'Cream cheese integral',
      'Creme de leite fresco',
      'Ovos caipiras',
      'Açúcar orgânico',
      'Extrato natural de baunilha',
      'Pitada de flor de sal',
    ],
    allergens: ['Lactose', 'Ovos'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Cremosa (temperatura ambiente)', 'Gelada da vitrine'],
    featuredRank: 10,
  },
  {
    id: 'pao-de-queijo',
    name: 'Pão de Queijo da Canastra (Porção 6 un.)',
    category: 'Salgados',
    shortDescription:
      'Casquinha dourada e crocante, interior elástico feito com queijo artesanal da Serra da Canastra curado.',
    fullDescription:
      'Receita mineira autêntica escaldada com leite integral, polvilho azedo artesanal e queijo Canastra maturado por 45 dias. Assado em pequenas fornadas a cada hora para sair sempre quente.',
    weight: '240g',
    price: 19.0,
    image: '/images/pao-de-queijo.jpg',
    tags: ['Mais Vendido', 'Quentinho'],
    ingredients: [
      'Queijo artesanal da Serra da Canastra',
      'Polvilho azedo e doce',
      'Leite fresco da fazenda',
      'Ovos caipiras',
      'Sal marinho',
    ],
    allergens: ['Lactose', 'Ovos'],
    pairingProductId: 'cappuccino-especial',
    pairingText: 'Combina perfeitamente com Cappuccino Cremoso Especial',
    prepOptions: ['Quentinhos na hora', 'Com potinho de requeijão de corte'],
    featuredRank: 4,
    lowStockNotice: 'Saindo do forno',
  },
  {
    id: 'empada-frango',
    name: 'Empada Cremosa de Frango Caipira',
    category: 'Salgados',
    shortDescription:
      'Massa podre amanteigada que desmancha na boca com recheio suculento de frango caipira e ervas.',
    fullDescription:
      'Recheio cozido lentamente no próprio caldo com tomate italiano, milho verde, salsinha fresca e requeijão cremoso de fazenda, envolvido em massa amanteigada pincelada com gema caipira.',
    weight: '140g',
    price: 14.0,
    image: '/images/empada-frango.jpg',
    tags: [],
    ingredients: [
      'Peito de frango caipira desfiado',
      'Manteiga extra sem sal',
      'Farinha de trigo',
      'Requeijão artesanal',
      'Tomate pelado e ervas frescas',
      'Gema de ovo caipira',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'iced-latte-caramelo',
    pairingText: 'Combina perfeitamente com Iced Latte Caramelo Salgado',
    prepOptions: ['Aquecida no forno', 'Temperatura ambiente'],
    featuredRank: 12,
  },
  {
    id: 'cappuccino-especial',
    name: 'Cappuccino Cremoso Especial',
    category: 'Cafeteria',
    shortDescription:
      'Espresso duplo de micro-lote mineiro (86 pontos) com leite vaporizado sedoso em textura aveludada.',
    fullDescription:
      'Extraído de grãos 100% Arábica Catuaí Vermelho torrados semanalmente no Sul de Minas, com notas naturais de chocolate ao leite e avelã. Sem adição de açúcar ou chocolate em pó na receita tradicional.',
    weight: '240ml',
    price: 13.5,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85',
    tags: ['Mais Vendido'],
    ingredients: [
      'Café especial 100% Arábica (Sul de Minas)',
      'Leite fresco vaporizado (ou leite vegetal de aveia)',
    ],
    allergens: ['Lactose', 'Opção Sem Lactose'],
    pairingProductId: 'croissant-manteiga',
    pairingText: 'Combina perfeitamente com Croissant de Manteiga Francesa',
    prepOptions: ['Leite integral da fazenda', 'Leite vegetal de aveia (Sem Lactose)', 'Com toque de canela'],
    featuredRank: 6,
  },
  {
    id: 'iced-latte-caramelo',
    name: 'Iced Latte Caramelo Salgado',
    category: 'Cafeteria',
    shortDescription:
      'Espresso duplo sobre gelo cristalino, leite cremoso e caramelo artesanal finalizado com flor de sal.',
    fullDescription:
      'Equilíbrio refrescante entre a intensidade do nosso espresso de torra média, cremosidade gelada e calda de caramelo preparada diariamente na cozinha da ELIAS com pitada de flor de sal.',
    weight: '300ml',
    price: 16.5,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
    tags: ['Sem Lactose'],
    ingredients: [
      'Espresso duplo 100% Arábica',
      'Leite de aveia barista (ou leite integral)',
      'Caramelo artesanal com flor de sal',
      'Gelo filtrado',
    ],
    allergens: ['Opção Sem Lactose'],
    pairingProductId: 'cinnamon-roll',
    pairingText: 'Combina perfeitamente com Cinnamon Roll com Glacê de Baunilha',
    prepOptions: ['Com leite de aveia (Sem Lactose)', 'Com leite integral', 'Menos doce'],
    featuredRank: 13,
  },
  {
    id: 'cesta-despertar',
    name: 'Cesta Despertar ELIAS (Para 2 Pessoas)',
    category: 'Cestas & Combos',
    shortDescription:
      '1 Sourdough pequeno, 2 Croissants, 6 Pães de Queijo, Geleia Artesanal, Manteiga Temperada e 2 Cafés.',
    fullDescription:
      'Montada à mão em cesta de vime reutilizável com pano de linho cru e cartão manuscrito opcional. Reúne os grandes clássicos da manhã na ELIAS prontos para transformar um aniversário, domingo ou agradecimento em memória.',
    weight: 'Combo 2 pessoas',
    price: 129.0,
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85',
    tags: ['Mais Vendido'],
    ingredients: [
      '1 Sourdough Clássico pequeno (350g)',
      '2 Croissants de Manteiga Francesa',
      '6 Pães de Queijo da Canastra',
      '1 Pote de geleia artesanal de frutas vermelhas',
      '1 Pote de manteiga aerada com flor de sal',
      '2 Cappuccinos Especiais ou Cafés Coados',
    ],
    allergens: ['Contém Glúten', 'Lactose', 'Ovos'],
    pairingProductId: 'torta-basca',
    pairingText: 'Complete o presente adicionando uma fatia de Torta Basca Queimada',
    prepOptions: ['Embalagem para presente com cartão', 'Caixa kraft para consumo imediato'],
    featuredRank: 1.5,
  },
];

export const BAKE_SCHEDULE: BakeSlot[] = [
  {
    id: 'fornada-0700',
    hour: 7,
    minute: 0,
    timeLabel: '07:00',
    title: 'Despertar do Forno',
    itemsSummary: 'Pão Francês de Levain, Pão de Queijo da Canastra e Croissants.',
    highlightProduct: 'Croissant de Manteiga & Pão de Queijo',
    productIds: ['croissant-manteiga', 'pao-de-queijo', 'cappuccino-especial'],
  },
  {
    id: 'fornada-1000',
    hour: 10,
    minute: 0,
    timeLabel: '10:00',
    title: 'Lastro de Pedra',
    itemsSummary: 'Sourdough Clássico, Ciabatta de Azeite e Focaccia de Alecrim.',
    highlightProduct: 'Sourdough Clássico & Focaccia',
    productIds: ['sourdough-classico', 'focaccia-alecrim', 'pao-multigraos'],
  },
  {
    id: 'fornada-1400',
    hour: 14,
    minute: 0,
    timeLabel: '14:00',
    title: 'Café da Tarde',
    itemsSummary: 'Bolos Caseiros, Cinnamon Rolls e Pain au Chocolat.',
    highlightProduct: 'Cinnamon Roll & Pain au Chocolat',
    productIds: ['cinnamon-roll', 'pain-au-chocolat', 'bolo-cenoura'],
  },
  {
    id: 'fornada-1630',
    hour: 16,
    minute: 30,
    timeLabel: '16:30',
    title: 'Fornada de Fim de Tarde',
    itemsSummary: 'Segunda fornada de Pão Francês, Baguete Tradicional e Brioche.',
    highlightProduct: 'Baguete Tradicional & Sourdough',
    productIds: ['baguete-francesa', 'sourdough-classico', 'pao-de-queijo'],
  },
];

export const PICKUP_TIME_OPTIONS: string[] = [
  'O quanto antes (20 min)',
  'Fornada das 07:00',
  'Fornada das 10:00',
  'Fornada das 14:00',
  'Fornada das 16:30',
  'Retirar às 18:30',
];

export const CLUB_PLANS: ClubPlan[] = [
  {
    id: 'manha-classica',
    name: 'Plano Manhã Clássica',
    subtitle: 'Ideal para casais e casas que não abrem mão de pão fresco toda semana.',
    priceWeekly: 68.0,
    items: [
      '1 Sourdough Clássico ELIAS (650g)',
      '1 Baguete Tradicional Francesa (300g)',
      '2 Croissants de Manteiga Francesa',
      'Acesso antecipado às fornadas sazonais',
    ],
    deliveryNote: 'Entrega fixa semanal sem taxa adicional no raio de 5 km.',
  },
  {
    id: 'familia-elias',
    name: 'Plano Família ELIAS',
    subtitle: 'A mesa farta do café da manhã ao lanche da tarde com pão vivo e café especial.',
    priceWeekly: 124.0,
    highlight: true,
    badge: 'Mais Escolhido',
    items: [
      '1 Sourdough Clássico + 1 Pão Multigrãos & Mel',
      '1 Focaccia de Alecrim & Flor de Sal',
      '4 Folhados à escolha (Croissant ou Pain au Chocolat)',
      '250g de Café Especial ELIAS moído na hora (quinzenal)',
      '10% OFF permanente em encomendas e cestas',
    ],
    deliveryNote: 'Entrega prioritária nas primeiras horas da manhã, grátis.',
  },
];

export const CATERING_SERVICES: CateringService[] = [
  {
    id: 'cestas',
    eventType: 'Cesta de Café da Manhã',
    title: 'Cestas de Café da Manhã',
    subtitle: 'Presentes sob medida',
    description:
      'Cestas de vime natural com pães recém-saídos do forno, geleias da casa, flores secas e cartão personalizado entregue na porta.',
    startingLabel: 'A partir de R$ 129',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85',
    highlights: ['Cartão caligrafado à mão', 'Entrega agendada a partir das 07h30'],
  },
  {
    id: 'bolos-tortas',
    eventType: 'Bolo ou Torta sob Encomenda',
    title: 'Bolos & Tortas sob Encomenda',
    subtitle: 'Festas e celebrações',
    description:
      'Torta Basca inteira, bolo de cenoura com brigadeiro belga e criações sazonais feitas com ovos caipiras e manteiga extra.',
    startingLabel: 'A partir de R$ 145',
    image: '/images/torta-basca.jpg',
    highlights: ['Serve de 10 a 28 fatias', 'Opções sem glúten sob consulta'],
  },
  {
    id: 'coffee-break',
    eventType: 'Coffee Break Corporativo',
    title: 'Coffee Break Corporativo',
    subtitle: 'Empresas e reuniões',
    description:
      'Mesas completas com mini folhados, tartines de sourdough, pão de queijo quente e garrafas térmicas de café especial.',
    startingLabel: 'A partir de R$ 48 / pessoa',
    image: '/images/encomenda-coffee-break.jpg',
    highlights: ['Atendimento de 10 a 150 pessoas', 'Nota fiscal e montagem opcional'],
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Mariana Azevedo',
    neighborhood: 'Pinheiros',
    rating: 5,
    favoriteProduct: 'Sourdough Clássico ELIAS',
    quote:
      'A casca crocante que estala quando corto em casa e o miolo úmido sem pesar no estômago fizeram a ELIAS virar ritual de todo sábado.',
    initials: 'MA',
  },
  {
    id: 'rev-2',
    name: 'Rafael Vasconcelos',
    neighborhood: 'Vila Madalena',
    rating: 5,
    favoriteProduct: 'Croissant de Manteiga Francesa',
    quote:
      'O croissant das sete da manhã tem cheiro de padaria de bairro em Paris. Com o cappuccino cremoso, não existe começo de dia melhor.',
    initials: 'RV',
  },
  {
    id: 'rev-3',
    name: 'Camila e Pedro Nogueira',
    neighborhood: 'Jardins',
    rating: 5,
    favoriteProduct: 'Cesta Despertar ELIAS',
    quote:
      'Encomendamos a Cesta Despertar para o aniversário da minha mãe. Chegou quentinha no horário exato e com um cuidado impecável.',
    initials: 'CP',
  },
  {
    id: 'rev-4',
    name: 'Henrique Bastos',
    neighborhood: 'Perdizes',
    rating: 5,
    favoriteProduct: 'Focaccia de Alecrim & Flor de Sal',
    quote:
      'A focaccia das dez horas é absurda de macia por dentro e dourada por baixo. Sempre levo duas porque uma acaba antes de chegar em casa.',
    initials: 'HB',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/images/insta-crumb.jpg',
    likes: 418,
    caption: 'Sourdough morno, manteiga de fazenda derretendo e flor de sal.',
    alt: 'Fatia grossa de sourdough com manteiga artesanal derretendo',
  },
  {
    id: 'ig-2',
    image: '/images/insta-croissant-tray.jpg',
    likes: 532,
    caption: 'Primeira assadeira de croissants saindo às 07h em ponto.',
    alt: 'Assadeira com croissants dourados recém-saídos do forno',
  },
  {
    id: 'ig-3',
    image: '/images/insta-latte-pour.jpg',
    likes: 289,
    caption: 'Micro-lote do Sul de Minas no moinho desta semana.',
    alt: 'Barista desenhando latte art em xícara de cerâmica',
  },
  {
    id: 'ig-4',
    image: '/images/focaccia-alecrim.jpg',
    likes: 374,
    caption: 'Azeite da Mantiqueira, alecrim fresco e forno a 250 graus.',
    alt: 'Focaccia dourada com alecrim fresco e flor de sal',
  },
  {
    id: 'ig-5',
    image: '/images/story-hands.jpg',
    likes: 615,
    caption: 'Modelagem manual depois de 48 horas de fermentação lenta.',
    alt: 'Mãos de padeiro modelando massa artesanal com farinha',
  },
  {
    id: 'ig-6',
    image: '/images/pao-de-queijo.jpg',
    likes: 461,
    caption: 'Queijo da Canastra maturado e forno aceso o dia inteiro.',
    alt: 'Tigela com pães de queijo dourados da Serra da Canastra',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como conservar e reaquecer o pão de fermentação natural em casa?',
    answer:
      'Guarde o pão em saco de linho ou papel kraft fora da geladeira por até 3 dias. Para recuperar a crosta estaladiça, borrife um fio de água e leve ao forno preaquecido a 200°C por 5 a 7 minutos. Você também pode congelar já fatiado por até 60 dias e levar direto à torradeira.',
  },
  {
    id: 'faq-2',
    question: 'Qual a antecedência mínima para encomendar bolos e cestas?',
    answer:
      'Para a Cesta Despertar ELIAS, pedimos 12 horas de antecedência (pedidos até as 19h entregam na manhã seguinte). Para bolos inteiros, tortas bascas e mesas de Coffee Break Corporativo, recomendamos 48 horas de antecedência para garantirmos ingredientes frescos e montagem personalizada.',
  },
  {
    id: 'faq-3',
    question: 'Vocês fazem entregas? Qual a área atendida?',
    answer:
      'Sim! Entregamos de terça a domingo em Pinheiros, Vila Madalena, Jardins, Perdizes, Higienópolis, Itaim Bibi e arredores (raio de 6 km da padaria). A taxa fixa é de R$ 9,90 e a entrega sai grátis em pedidos acima de R$ 80,00.',
  },
  {
    id: 'faq-4',
    question: 'Há opções veganas ou sem lactose no cardápio diário?',
    answer:
      'Sim. Nosso Sourdough Clássico, a Focaccia de Alecrim e a Baguete Tradicional são 100% veganos e livres de lactose. Na cafeteria, todos os cafés com leite podem ser preparados com leite vegetal de aveia barista sem custo adicional.',
  },
  {
    id: 'faq-5',
    question: 'Posso reservar pães de uma fornada específica?',
    answer:
      'Pode sim! Na seção de Fornadas ao Vivo acima, clique em "Reservar desta fornada" para escolher seus pães e definir o horário de retirada. Guardamos seu pedido separado por até 2 horas após o horário da fornada.',
  },
  {
    id: 'faq-6',
    question: 'Como funciona a pausa ou troca de itens no Clube do Pão?',
    answer:
      'O Clube do Pão não tem fidelidade nem multa. Se você for viajar ou quiser trocar o pão da semana, basta avisar pelo WhatsApp até 24 horas antes do seu dia de entrega que pausamos ou ajustamos sua cesta na hora.',
  },
];

export const BAKERY_INFO = {
  brandName: 'ELIAS',
  subtitle: 'Padaria Artesanal & Café',
  addressLine1: 'Rua dos Pinheiros, 842',
  addressLine2: 'Pinheiros · São Paulo, SP · CEP 05422-001',
  phoneDisplay: '(11) 98765-4321',
  email: 'ola@padariaelias.com.br',
  instagramHandle: '@padariaelias',
  instagramUrl: 'https://instagram.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+dos+Pinheiros+842+Sao+Paulo+SP',
  hours: [
    { days: 'Segunda a Sexta', time: '06:30 às 20:00' },
    { days: 'Sábados', time: '07:00 às 19:30' },
    { days: 'Domingos e Feriados', time: '07:30 às 18:00' },
  ],
  amenities: [
    'Wi-Fi Grátis',
    'Espaço Pet Friendly',
    'Estacionamento Próprio',
    'Mesas ao Ar Livre',
  ],
};
