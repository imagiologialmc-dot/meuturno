(function () {
  const ARMAZENS = ["RM", "Piso 6"];
  const DIAS_ALERTA_VALIDADE = 30;
  const ORDEM_CATEGORIAS = ["Contrastes — RM", "Contrastes — TC", "Material de Anestesia & Emergência", "Material de Biópsia & BAAF", "Material de Punção Venosa", "Apoio a Exames / Procedimentos", "Específicos — RM", "Específicos — Piso 6 (TC / Eco / RX)", "Desinfeção, EPI & Consumíveis Gerais", "Impressão de CDs"];
  const CATALOGO_BASE = [
  {
    "id": "item_001",
    "codigo": "2103049",
    "codigoDuplicado": false,
    "nome": "ADESIVO PLÁSTICO - TEGADERM FILM 3M 6*7CM + PAD (100UN)",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_002",
    "codigo": "2102028",
    "codigoDuplicado": false,
    "nome": "AGULHAS AZUIS 22G - IV CANNULA CATHY 22G",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_003",
    "codigo": "2102017",
    "codigoDuplicado": false,
    "nome": "AGULHAS ROSA 18G - STERILE NEEDLE 18G",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_004",
    "codigo": "2105001",
    "codigoDuplicado": false,
    "nome": "BALDE CORTANTES - BIO HAZARD RECIPIENT 7L",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_005",
    "codigo": "2105040",
    "codigoDuplicado": false,
    "nome": "BATAS - VISITOR DISPOSABLE GOWNS GREEN",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_006",
    "codigo": "2111002",
    "codigoDuplicado": false,
    "nome": "BOTINHAS - CPE SHOES COVER 17x41CM",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_007",
    "codigo": "2102032",
    "codigoDuplicado": false,
    "nome": "CATÉTERES AMARELOS - BD VENFLON IV CATHETER 24G X 45MM- YELLOW",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_008",
    "codigo": "2102031",
    "codigoDuplicado": false,
    "nome": "CATÉTERES AZUIS - BD VENFLON IV CATHETER 22G X 45MM- BLUE- BD 391451",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_009",
    "codigo": "2102027",
    "codigoDuplicado": false,
    "nome": "CATÉTERES ROSA - BD VENFLON IV CATHETER 20Gx32MM - PINK - BD391452",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_010",
    "codigo": "2102026",
    "codigoDuplicado": false,
    "nome": "CATÉTERES VERDES - BD VENFLON IV CATHETER 18G X 45MM- GREEN- BD 391453",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_011",
    "codigo": "4141004",
    "codigoDuplicado": false,
    "nome": "CD'S - HP - CD- PRINTABLE 800MIN-700MB",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_012",
    "codigo": "2103007",
    "codigoDuplicado": false,
    "nome": "COMPRESSAS ESTERILIZADAS - COMPRESSAS ESTERILIZADAS 8PLY 10*10 (2COMP) STERILE",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "emb.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_013",
    "codigo": "2103020",
    "codigoDuplicado": false,
    "nome": "COMPRESSAS GRANDES DE 10X10 - NON WOVEN PAD 10*10 4 PLY (PACK-100) (NON STERILE)",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_014",
    "codigo": "2103019",
    "codigoDuplicado": false,
    "nome": "COMPRESSAS MÉDIAS DE 7.5X7.5 - NON WOVEN PAD 7.5*7.5 4 PLY (PACK-100) (NON STERILE)",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_015",
    "codigo": "2103018",
    "codigoDuplicado": false,
    "nome": "COMPRESSAS PEQUENAS DE 5X5 - NON WOVEN PAD 5*5 4 PLY (PACK-100) (NON STERILE)",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_016",
    "codigo": "2115011",
    "codigoDuplicado": false,
    "nome": "DESINFECTANTE MÃOS - AGADERM 500ML",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_017",
    "codigo": "2115004",
    "codigoDuplicado": false,
    "nome": "DESINFECTANTE PELE E SONDAS - SEPTOL 500ML",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_018",
    "codigo": "2105034",
    "codigoDuplicado": true,
    "nome": "ELECTRODOS RM - ELECTRODE ECG ADULT RM",
    "categoria": "Específicos — RM",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_019",
    "codigo": "2105034",
    "codigoDuplicado": true,
    "nome": "ELECTRODOS TAC - ELECTRODE ECG ADULT TC",
    "categoria": "Específicos — Piso 6 (TC / Eco / RX)",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_020",
    "codigo": "2115005",
    "codigoDuplicado": false,
    "nome": "FRASCO ANTIGONE - ANTIGONE  1 LITER",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_021",
    "codigo": "2114088",
    "codigoDuplicado": false,
    "nome": "FRASCOS BAAF'S - SEP SCI - PRESERVCYT SOLUTION 20ML HOL 70098-002",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_022",
    "codigo": "2105042",
    "codigoDuplicado": false,
    "nome": "GARROTE - GARROTE ELASTIC",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_023",
    "codigo": "2309005",
    "codigoDuplicado": false,
    "nome": "GEL ECOGRAFIA - ULTRASOUND GEL 350ML BOTTLED",
    "categoria": "Específicos — Piso 6 (TC / Eco / RX)",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_024",
    "codigo": "2105010",
    "codigoDuplicado": false,
    "nome": "GILETES - DISPOSABLE STERILE RAZOR (GILETES)",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_025",
    "codigo": "2207044",
    "codigoDuplicado": false,
    "nome": "LÂMINAS BAAF - MICROSCOPE SLIDES 76X 26X 1MM - FROSTED END (PACK=50 UN)",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_026",
    "codigo": "2104014",
    "codigoDuplicado": false,
    "nome": "LUVAS ESTERILIZADAS 7.5 - SURGEONS GLOVES 7,5 STERILE (PAIR)",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "par",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_027",
    "codigo": "2104005",
    "codigoDuplicado": false,
    "nome": "LUVAS NÃO ESTÉREIS SEM PÓ M - NITRILE EXAMINATION GLOVES M POWDER FREE BLUE",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_028",
    "codigo": "2105031",
    "codigoDuplicado": false,
    "nome": "MÁSCARAS CIRURGICAS - SURGICAL FACE MASK WITH RIBBON 50 PCS",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_029",
    "codigo": "2105090",
    "codigoDuplicado": false,
    "nome": "MÁSCARAS KN95 - KN95 FACE MASK",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_030",
    "codigo": "2101026",
    "codigoDuplicado": false,
    "nome": "CANULA OXIGÉNIO ADULTO - OXYGEN MASK ADULT",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_031",
    "codigo": "2101024",
    "codigoDuplicado": false,
    "nome": "CANULA OXIGÉNIO CRIANÇA - OXYGEN MASK CHILD 2M TUBE BESM-PN-1108 WITHOUT RESERVOIR",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_032",
    "codigo": "2105049",
    "codigoDuplicado": false,
    "nome": "PENSOS HIGIÉNICOS FEMININOS - DRESSING INTIMATE HYGIENE",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_033",
    "codigo": "2105038",
    "codigoDuplicado": false,
    "nome": "PENSOS RÁPIDOS - ADHESIVE PLASTERS - (BOX100)",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_034",
    "codigo": "2114002",
    "codigoDuplicado": false,
    "nome": "PRESERVATIVOS - ULTRASOUND PROBE COVER",
    "categoria": "Específicos — Piso 6 (TC / Eco / RX)",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_035",
    "codigo": "2106016",
    "codigoDuplicado": false,
    "nome": "PROLONGAMENTO 100CM - EXTENTION TUBE LENGHT 100CM",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_036",
    "codigo": "2309008",
    "codigoDuplicado": true,
    "nome": "PROLONGAMENTO 150CM - EXTENTION TUBE LENGHT 150CM - 120758",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_037",
    "codigo": "2106014",
    "codigoDuplicado": false,
    "nome": "PROLONGAMENTO 50CM - EXTENTION TUBE LENGHT 50CM",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_038",
    "codigo": "2105053",
    "codigoDuplicado": false,
    "nome": "RESGUARDOS - ABSORVENT DISPOSABLE UNDERPADS 60X90CM",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_039",
    "codigo": "2103093",
    "codigoDuplicado": false,
    "nome": "ROLO DE ADESIVO (PARA CORTAR) - OMNIFIX ADHESIVE 10CMx10M",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "rolo",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_040",
    "codigo": "2103042",
    "codigoDuplicado": false,
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 1 INCH STERILE",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "rolo",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_041",
    "codigo": "2103044",
    "codigoDuplicado": false,
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 1/2 INCH STERILE 1530-0",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "rolo",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_042",
    "codigo": "2103043",
    "codigoDuplicado": false,
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 2 INCH STERILE",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "rolo",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_043",
    "codigo": "2105021",
    "codigoDuplicado": false,
    "nome": "ROLOS PAPEL MARQUESA - PATIENT BED PAPER ROLL 60CM X 100M",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "rolo",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_044",
    "codigo": "2102003",
    "codigoDuplicado": false,
    "nome": "SERINGAS 10ML - DISPOSABLE SYRINGE 10ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_045",
    "codigo": "2102004",
    "codigoDuplicado": false,
    "nome": "SERINGAS 20ML - DISPOSABLE SYRINGE 20ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_046",
    "codigo": "2102008",
    "codigoDuplicado": false,
    "nome": "SERINGAS 50ML - DISPOSABLE SYRINGE 50ML - BD - LUER LOCK",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_047",
    "codigo": "2102002",
    "codigoDuplicado": false,
    "nome": "SERINGAS 5ML - DISPOSABLE SYRINGE 5ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_048",
    "codigo": "2102035",
    "codigoDuplicado": false,
    "nome": "SERINGAS 50ML PONTA GROSSA (TOOMEY)",
    "categoria": "Apoio a Exames / Procedimentos",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_049",
    "codigo": "2106005",
    "codigoDuplicado": false,
    "nome": "SISTEMA DE SORO - INFUSION SET IAP - LS",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_050",
    "codigo": "2101073",
    "codigoDuplicado": false,
    "nome": "SONDAS DE ASPIRAÇÃO - SUCTION CATHETER 6 FR",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_051",
    "codigo": "2101074",
    "codigoDuplicado": false,
    "nome": "SONDAS DE ASPIRAÇÃO - SUCTION CATHETER 8 FR",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_052",
    "codigo": "2105016",
    "codigoDuplicado": false,
    "nome": "SONDAS RECTAIS -RECTAL TUBE SIZE 28",
    "categoria": "Apoio a Exames / Procedimentos",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_053",
    "codigo": "1116015",
    "codigoDuplicado": false,
    "nome": "SORO 100 ML - SODIUM CHLORIDE 0.9% IV SOL INJ VIAFLO 100ML - IE1307",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_054",
    "codigo": "1116016",
    "codigoDuplicado": false,
    "nome": "SORO 1000ML - SODIUM CHLORIDE 0.9% VIAFLO 1000ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_055",
    "codigo": "2115006",
    "codigoDuplicado": false,
    "nome": "SPRAY DESINFECTANTE - ANTIGONE SPRAY 500ML",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_056",
    "codigo": "2207028",
    "codigoDuplicado": false,
    "nome": "SPRAY FIXADOR BAAF'S - CITO-FIX 200ML",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_057",
    "codigo": "2106047",
    "codigoDuplicado": false,
    "nome": "TAMPAS VERMELHAS - LUER LOCK M/F STOPPER COMBI (100PCS)",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_058",
    "codigo": "7059004",
    "codigoDuplicado": false,
    "nome": "TAMPÕES OUVIDOS RM - EAR PLUGS ( PAIR) -( BOX= 200 PAIRS)",
    "categoria": "Específicos — RM",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_059",
    "codigo": "2115007",
    "codigoDuplicado": false,
    "nome": "TOALHITAS DESINFECTANTES - ANTIGONE WIPES 200 WIPES",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "emb.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_060",
    "codigo": "2111001",
    "codigoDuplicado": false,
    "nome": "TOCAS - BLUE DISPOSABLE SURGICAL CAP (PACK=100 UN)",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "cx.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_061",
    "codigo": "2106043",
    "codigoDuplicado": false,
    "nome": "TORNEIRAS 3 VIAS - INFU-LINE 3 WAY STOPCOCK MLL 3201 WHIHE (50 PCS)",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_062",
    "codigo": "2106065",
    "codigoDuplicado": false,
    "nome": "TORNEIRAS 3 VIAS COM PROLONGAMENTO - INFU-LINE 3 WAY STOPCOCK WHIITE WITH EXTENSION 10CM",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_063",
    "codigo": "2102047",
    "codigoDuplicado": false,
    "nome": "INFO VALVE - REFLUX B BRAUN",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_064",
    "codigo": "2111534",
    "codigoDuplicado": false,
    "nome": "PROTECTORES DE HEADPHONES TNT",
    "categoria": "Específicos — RM",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_065",
    "codigo": "2101079",
    "codigoDuplicado": false,
    "nome": "SUCTION CONNECTING TUBE 300CM",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_066",
    "codigo": "2111030",
    "codigoDuplicado": false,
    "nome": "PROMAG BIOPSY NEEDLE 18GX20CM",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_067",
    "codigo": "2111020",
    "codigoDuplicado": false,
    "nome": "PRO-MAG BIOPSY NEEDLE 14GA X 10CM",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_068",
    "codigo": "11967",
    "codigoDuplicado": false,
    "nome": "Cloredex - Spray Baff",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_069",
    "codigo": "2208054",
    "codigoDuplicado": false,
    "nome": "Frascos de Urina",
    "categoria": "Específicos — Piso 6 (TC / Eco / RX)",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_070",
    "codigo": "2115030",
    "codigoDuplicado": false,
    "nome": "HEXIRUB - ANTIMICROBIAL",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_071",
    "codigo": "2309012",
    "codigoDuplicado": false,
    "nome": "KIT SERINGAS INJECTOR RM - DISPOSABLE MRI KIT FOR 65/115 MR INJECTOR SYSTEM",
    "categoria": "Contrastes — RM",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM"
    ],
    "unidadeMedida": "kit",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_072",
    "codigo": "2309011",
    "codigoDuplicado": false,
    "nome": "KIT SERINGAS INJECTOR TAC - STERILE DISPOSABLE SYRINGE -SDS-CTP-SPK - MEDRAD",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "kit",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_073",
    "codigo": "2309008",
    "codigoDuplicado": true,
    "nome": "PROLONGAMENTO ESPIRAL INJECTOR TAC - LOW PRESSURE CONNECTOR TUBING - SSS-LP-60T - MEDRAD",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_074",
    "codigo": "2309007",
    "codigoDuplicado": false,
    "nome": "PROLONGAMNETO INJECTOR TAC - DUAL CHECK VALVE TRANSFER SET - CVTS - MEDRAD",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_075",
    "codigo": "4141019",
    "codigoDuplicado": false,
    "nome": "TINTEIRO AMARELO - EPSON INK CARTRIGE YELLOW - PJIC5-Y",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_076",
    "codigo": "4141016",
    "codigoDuplicado": false,
    "nome": "TINTEIRO AZUL - EPSON INK CARTRIGE CYAN - PJIC1-C",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_077",
    "codigo": "4141015",
    "codigoDuplicado": false,
    "nome": "TINTEIRO AZUL CLARO - EPSON INK CARTRIGE LIGHT CYAN - PJIC2-LC",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_078",
    "codigo": "4141018",
    "codigoDuplicado": false,
    "nome": "TINTEIRO MANGENTA - EPSON INK CARTRIGE MANGENTA - PJIC4-M",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_079",
    "codigo": "4141017",
    "codigoDuplicado": false,
    "nome": "TINTEIRO MANGENTA CLARO - EPSON INK CARTRIGE LIGHT MANGENTA - PJIC3-LM",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_080",
    "codigo": "4141020",
    "codigoDuplicado": false,
    "nome": "TINTEIRO PRETO - EPSON INK CARTRIGE BLACK - PJIC6-K",
    "categoria": "Impressão de CDs",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_081",
    "codigo": "1124001",
    "codigoDuplicado": false,
    "nome": "ADRENALINA - ADRENALINA (EPINEFRINA) 1MG/ML IM/IV/SC/IC INJ AMP 1ML",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_082",
    "codigo": "1116026",
    "codigoDuplicado": false,
    "nome": "ÁGUA BIDESTILADA - AGUA BIDESTILADA ESTERIL (WFI) AMP 10ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_083",
    "codigo": "1116030",
    "codigoDuplicado": false,
    "nome": "ALCÓOL - ALCOOL SANITARIO 70% 250ML",
    "categoria": "Material de Punção Venosa",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_084",
    "codigo": "1126223",
    "codigoDuplicado": false,
    "nome": "ALPRAZOLAM / XANAX - ALPRAZOLAM 0.25MG COMP",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_085",
    "codigo": "1126017",
    "codigoDuplicado": false,
    "nome": "ATROPINA - ATROPINA 1MG/ML IM/IV/SC AMP 1ML",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_086",
    "codigo": "1129065",
    "codigoDuplicado": false,
    "nome": "BISOPROLOL / CONCORD - BISOPROLOL 5MG COMP - CONCOR",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_087",
    "codigo": "1126121",
    "codigoDuplicado": false,
    "nome": "BUSCOPAN - BUTILESCOPOLAMINA 20MG/ML SOL. INJ. (BUSCOPAN)",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_088",
    "codigo": "1129073",
    "codigoDuplicado": false,
    "nome": "CAPTOPRIL - CAPTOPRIL 25MG COMP",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_089",
    "codigo": "1109010",
    "codigoDuplicado": false,
    "nome": "CONTRASTE RM - GADOTERATO MEGLUMINA 279.32MG/ML IV SOL INJ FR 20ML - DOTAREM / CLARISCAN",
    "categoria": "Contrastes — RM",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_090",
    "codigo": "1109003",
    "codigoDuplicado": false,
    "nome": "CONTRASTE TAC 300 - IOHEXOL 300MG I/ML 100ML=30G IODO 1X100ML SOL. INJECTAVEL OMNIPAQUE 300",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_091",
    "codigo": "1109002",
    "codigoDuplicado": false,
    "nome": "CONTRASTE TAC 350 - IOHEXOL 350MG I/ML 100ML=35G IODO 1X100ML SOL. INJECTAVEL OMNIPAQUE 350",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_092",
    "codigo": "10054060",
    "codigoDuplicado": false,
    "nome": "CONTRASTE TAC 370 - ULTRAVIST 370",
    "categoria": "Contrastes — TC",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_093",
    "codigo": "1126101",
    "codigoDuplicado": false,
    "nome": "FLUMAZENILO - FLUMAZENILO 0.1MG/ML IV AMP 5ML",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_094",
    "codigo": "1123016",
    "codigoDuplicado": false,
    "nome": "HIDROCORTISONA - HIDROCORTISONA 100MG IM/IV AMP",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_095",
    "codigo": "1101005",
    "codigoDuplicado": false,
    "nome": "HIRUDOID - HEPARINOIDE 3MG/G CREME 40G - HIRUDOID",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "bisn.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_096",
    "codigo": "1126180",
    "codigoDuplicado": false,
    "nome": "LIDOCAÍNA GEL - LIDOCAINA 20MG/G GEL 30G - LIDONOSTRUM / ESRACAIN",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "bisn.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_097",
    "codigo": "1126002",
    "codigoDuplicado": false,
    "nome": "LIDOCAINA INJECTÁVEL - LIDOCAINA IV/SC 2% AMP 20ML - LIDOJECT",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_098",
    "codigo": "1126173",
    "codigoDuplicado": false,
    "nome": "MIDAZOLAM - MIDAZOLAM 15MG/3ML IM/IV/RETAL AMP 3ML",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_099",
    "codigo": "1129135",
    "codigoDuplicado": false,
    "nome": "NITROMINT - NITROGLICERINA 0.5MG COMP - NITROMINT",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_100",
    "codigo": "1124004",
    "codigoDuplicado": false,
    "nome": "PROMETAZINA - PROMETAZINA 50MG/2ML IM AMP 2ML - FENERGAN",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_101",
    "codigo": "1126065",
    "codigoDuplicado": false,
    "nome": "PROPOFOL - PROPOFOL 1% IV EMULS INJ AMP 20ML",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "amp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_102",
    "codigo": "1129046",
    "codigoDuplicado": false,
    "nome": "PROPRANOLOL / INDERAL - PROPRANOLOL 10MG COMP - INDERAL",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_103",
    "codigo": "1201013",
    "codigoDuplicado": false,
    "nome": "PAPAVERINA",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_104",
    "codigo": "1126115",
    "codigoDuplicado": false,
    "nome": "DIAZEPAM",
    "categoria": "Material de Anestesia & Emergência",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "comp.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_125",
    "codigo": "4442204",
    "codigoDuplicado": false,
    "nome": "SACOS DE GELO",
    "categoria": "Desinfeção, EPI & Consumíveis Gerais",
    "departamentoPedido": "Logística Geral",
    "armazens": [
      "RM",
      "Piso 6"
    ],
    "unidadeMedida": "un.",
    "requerValidade": false,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_126",
    "codigo": "POR ATRIBUIR",
    "codigoDuplicado": false,
    "nome": "LIDOCAÍNA EM SPRAY",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_127",
    "codigo": "POR ATRIBUIR",
    "codigoDuplicado": false,
    "nome": "CLORETO DE ETILO — SPRAY ANESTÉSICO",
    "categoria": "Material de Biópsia & BAAF",
    "departamentoPedido": "Farmácia",
    "armazens": [
      "Piso 6"
    ],
    "unidadeMedida": "fr.",
    "requerValidade": true,
    "minRM": 0,
    "minPiso6": 0
  }
];

  let ctxUser = null;
  let catalogoState = [];
  let contagensBase = { RM: {}, "Piso 6": {} };
  let rascunhoContagem = { RM: {}, "Piso 6": {} };
  let rascunhoMinimos = {};
  let rascunhoPedidos = {};
  let ultimaSubmissao = { RM: null, "Piso 6": null };
  let encomendasList = [];

  let armazemAtivo = "RM";
  let subtabMaterial = "contagem";
  let pesquisaContagem = "";
  let filtroCategoria = "TODAS";
  let pesquisaMinimos = "";
  let filtroArmazemMin = "TODOS";
  let filtroArmazemRep = "TODOS";
  let mostrarTodosRep = false;
  let pesquisaRep = "";
  let filtroEstadoEnc = "abertas";

  let categoriasAbertasContagem = new Set([ORDEM_CATEGORIAS[0], ORDEM_CATEGORIAS[1], ORDEM_CATEGORIAS[2]]);
  let categoriasAbertasMinimos = new Set([ORDEM_CATEGORIAS[0], ORDEM_CATEGORIAS[1], ORDEM_CATEGORIAS[2]]);

  let unsubCatalogo = null;
  let unsubContagens = null;
  let unsubEncomendas = null;

  function injectStyles() {
    if (document.getElementById("mat-v2-styles")) return;
    const style = document.createElement("style");
    style.id = "mat-v2-styles";
    style.textContent = `
      #tab-material .mat-item-card {
        border: 1px solid var(--border);
        border-left: 4px solid var(--primary);
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
        background: var(--bg);
      }
      #tab-material .mat-item-card.mat-warn { border-left-color: #f59e0b; }
      #tab-material .mat-item-card.mat-crit { border-left-color: #e74c3c; }
      #tab-material .mat-item-title {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 8px;
        font-size: 13px;
        line-height: 1.3;
      }
      #tab-material .mat-code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        color: var(--text-muted);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 5px;
        padding: 1px 6px;
        margin-right: 4px;
        white-space: nowrap;
      }
      #tab-material .mat-dup-badge {
        font-size: 10px;
        font-weight: 700;
        color: #856404;
        background: #fff3cd;
        border: 1px solid #ffe69c;
        border-radius: 999px;
        padding: 1px 6px;
        white-space: nowrap;
      }
      #tab-material .mat-grid-contagem {
        display: grid;
        grid-template-columns: 92px 1fr 1fr;
        gap: 8px;
        align-items: end;
      }
      #tab-material .mat-grid-min {
        display: grid;
        grid-template-columns: 1fr 86px 86px auto;
        gap: 8px;
        align-items: center;
        padding: 8px 6px;
        border-bottom: 1px solid var(--border);
      }
      #tab-material .mat-grid-rep {
        display: grid;
        grid-template-columns: 1fr 82px;
        gap: 8px;
        align-items: center;
        padding: 8px 10px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        margin-bottom: 6px;
      }
      #tab-material .mat-grid-enc {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr auto;
        gap: 6px;
        align-items: end;
      }
      #tab-material .mat-lbl {
        display: block;
        font-size: 10px;
        font-weight: 700;
        color: var(--text-muted);
        margin-bottom: 2px;
      }
      #tab-material .mat-inp {
        width: 100%;
        padding: 7px 8px;
        margin-bottom: 0;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text-main);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      #tab-material .mat-cat-meta {
        font-size: 11px;
        font-weight: 700;
        color: var(--text-muted);
        margin-right: 4px;
        font-variant-numeric: tabular-nums;
      }
      #tab-material .mat-dept-box {
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 12px;
        background: var(--bg);
        margin-bottom: 12px;
      }
      #tab-material .mat-dept-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 8px;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--border);
      }
      #tab-material .mat-dept-actions {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      #tab-material .mat-btn-sm {
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--primary);
        background: var(--surface);
        color: var(--primary);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      #tab-material .mat-btn-sm.primary {
        background: var(--primary);
        color: #fff;
      }
      #tab-material .mat-btn-sm:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      #tab-material .mat-check-row {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: var(--text-main);
        cursor: pointer;
        user-select: none;
      }
      #tab-material .mat-check-row input[type="checkbox"] {
        width: auto;
        margin: 0;
        accent-color: var(--primary);
      }
      #tab-material .mat-search-row {
        display: grid;
        grid-template-columns: 1fr 195px;
        gap: 8px;
        margin-bottom: 8px;
      }
      #tab-material .mat-toast {
        font-size: 12px;
        font-weight: 700;
        color: var(--primary);
        margin-top: 8px;
        min-height: 16px;
      }
      @media (max-width: 600px) {
        #tab-material .mat-search-row { grid-template-columns: 1fr; }
        #tab-material .mat-grid-contagem { grid-template-columns: 82px 1fr; }
        #tab-material .mat-grid-contagem > div:last-child { grid-column: 1 / -1; }
        #tab-material .mat-grid-min { grid-template-columns: 1fr 1fr; }
        #tab-material .mat-grid-min > div:first-child { grid-column: 1 / -1; }
        #tab-material .mat-grid-min > button { grid-column: 1 / -1; justify-self: end; }
        #tab-material .mat-grid-enc { grid-template-columns: 1fr 1fr; }
        #tab-material .mat-grid-enc > button { grid-column: 1 / -1; justify-content: center; }
      }
    `;
    document.head.appendChild(style);
  }

  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isGestao() {
    return Boolean(ctxUser?.isAdmin);
  }

  function getAutor() {
    return ctxUser?.nomePerfil || ctxUser?.user?.email?.split("@")[0] || "Utilizador";
  }

  function getSemanaId(dateRef = new Date()) {
    const d = new Date(Date.UTC(dateRef.getFullYear(), dateRef.getMonth(), dateRef.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
  }

  function diasAteValidade(dataStr) {
    if (!dataStr) return null;
    const p = String(dataStr).split("-");
    if (p.length !== 3) return null;
    const alvo = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return Math.round((alvo - hoje) / 86400000);
  }

  function ordemCat(cat) {
    const idx = ORDEM_CATEGORIAS.indexOf(cat);
    return idx === -1 ? 99 : idx;
  }

  function itemNoArmazem(item, arm) {
    return Array.isArray(item.armazens) ? item.armazens.includes(arm) : true;
  }

  function getMinimo(item, arm) {
    const draft = rascunhoMinimos[item.id];
    if (arm === "RM") {
      if (draft && draft.minRM !== undefined) return Number(draft.minRM) || 0;
      return Number(item.minRM ?? 0) || 0;
    }
    if (draft && draft.minPiso6 !== undefined) return Number(draft.minPiso6) || 0;
    return Number(item.minPiso6 ?? 0) || 0;
  }

  function getContagem(arm, itemId) {
    const base = (contagensBase[arm] && contagensBase[arm][itemId]) || {
      qtd: 0,
      validade: "",
      lote: "",
      submetidoPor: ""
    };
    const draft = rascunhoContagem[arm] && rascunhoContagem[arm][itemId];
    return draft ? { ...base, ...draft } : base;
  }

  function setRascunhoContagem(arm, itemId, campo, valor) {
    if (!rascunhoContagem[arm]) rascunhoContagem[arm] = {};
    const atual = { ...getContagem(arm, itemId) };
    if (campo === "qtd") atual.qtd = Math.max(0, Number(valor) || 0);
    else atual[campo] = valor;
    rascunhoContagem[arm][itemId] = { qtd: atual.qtd, validade: atual.validade || "", lote: atual.lote || "" };
  }

  function formatarCodigo(item) {
    const cod = esc(item.codigo || "POR ATRIBUIR");
    const dup = item.codigoDuplicado ? `<span class="mat-dup-badge" title="Código repetido na lista original — confirmar pela descrição">cód. dup.</span>` : "";
    return `<span class="mat-code">${cod}</span>${dup}`;
  }

  function toast(idEl, txt) {
    const el = document.getElementById(idEl);
    if (!el) return;
    el.textContent = txt;
    setTimeout(() => { if (el.textContent === txt) el.textContent = ""; }, 3500);
  }

  function getItensArmazem(arm) {
    return catalogoState
      .filter(i => itemNoArmazem(i, arm))
      .sort((a, b) => ordemCat(a.categoria) - ordemCat(b.categoria) || a.nome.localeCompare(b.nome, "pt-PT"));
  }

  function getCategoriasArmazem(arm) {
    const set = new Set(getItensArmazem(arm).map(i => i.categoria));
    return ORDEM_CATEGORIAS.filter(c => set.has(c)).concat(Array.from(set).filter(c => !ORDEM_CATEGORIAS.includes(c)));
  }

  function activePillStyle(ativo) {
    return ativo ? "background:var(--primary);color:#fff;border-color:var(--primary);" : "";
  }

  // ==============================================================
  // SHELL & CONTROLO DE ACESSO
  // ==============================================================
  function normalizarSubtab() {
    if (!isGestao() && (subtabMaterial === "reporte" || subtabMaterial === "minimos")) {
      subtabMaterial = "contagem";
    }
  }

  function renderShell(container) {
    normalizarSubtab();
    const admin = isGestao();
    const mostrarToggleArmazem = subtabMaterial === "contagem";

    container.innerHTML = `
      <div class="section-title"><span class="material-symbols-rounded">inventory_2</span> Gestão de Material (RM & Piso 6)</div>

      <div class="filter-container" style="margin-bottom:10px;">
        <button type="button" class="btn-filter ${subtabMaterial === "contagem" ? "active" : ""}" data-mat-sub="contagem" style="${activePillStyle(subtabMaterial === "contagem")}">
          <span class="material-symbols-rounded">fact_check</span> Contagem & Validades
        </button>
        <button type="button" class="btn-filter ${subtabMaterial === "encomendas" ? "active" : ""}" data-mat-sub="encomendas" style="${activePillStyle(subtabMaterial === "encomendas")}">
          <span class="material-symbols-rounded">local_shipping</span> Encomendas & Receção
        </button>
        ${admin ? `
        <button type="button" class="btn-filter ${subtabMaterial === "reporte" ? "active" : ""}" data-mat-sub="reporte" style="${activePillStyle(subtabMaterial === "reporte")}">
          <span class="material-symbols-rounded">summarize</span> Reporte 2.ª Feira
        </button>
        <button type="button" class="btn-filter ${subtabMaterial === "minimos" ? "active" : ""}" data-mat-sub="minimos" style="${activePillStyle(subtabMaterial === "minimos")}">
          <span class="material-symbols-rounded">tune</span> Valores Mínimos
        </button>` : ""}
      </div>

      ${mostrarToggleArmazem ? `
      <div class="toggle-container" style="margin-bottom:10px;">
        <button type="button" class="btn-toggle ${armazemAtivo === "RM" ? "active" : "inactive"}" data-mat-arm="RM">Armazém RM</button>
        <button type="button" class="btn-toggle ${armazemAtivo === "Piso 6" ? "active" : "inactive"}" data-mat-arm="Piso 6">Armazém Piso 6</button>
      </div>` : ""}

      <div id="mat-view-contagem"></div>
      <div id="mat-view-encomendas" class="hidden"></div>
      ${admin ? `<div id="mat-view-reporte" class="hidden"></div>` : ""}
      ${admin ? `<div id="mat-view-minimos" class="hidden"></div>` : ""}
    `;

    container.querySelectorAll("[data-mat-sub]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.matSub;
        if ((target === "reporte" || target === "minimos") && !isGestao()) return;
        subtabMaterial = target;
        renderShell(container);
        renderAllViews();
      });
    });

    container.querySelectorAll("[data-mat-arm]").forEach(btn => {
      btn.addEventListener("click", () => {
        armazemAtivo = btn.dataset.matArm;
        filtroCategoria = "TODAS";
        renderShell(container);
        renderAllViews();
      });
    });
  }

  function renderAllViews() {
    normalizarSubtab();
    const admin = isGestao();
    document.getElementById("mat-view-contagem")?.classList.toggle("hidden", subtabMaterial !== "contagem");
    document.getElementById("mat-view-encomendas")?.classList.toggle("hidden", subtabMaterial !== "encomendas");
    const repView = document.getElementById("mat-view-reporte");
    if (repView) repView.classList.toggle("hidden", !admin || subtabMaterial !== "reporte");
    const minView = document.getElementById("mat-view-minimos");
    if (minView) minView.classList.toggle("hidden", !admin || subtabMaterial !== "minimos");

    if (subtabMaterial === "contagem") renderContagemView();
    if (subtabMaterial === "encomendas") renderEncomendasView();
    if (subtabMaterial === "reporte" && admin) renderReporteView();
    if (subtabMaterial === "minimos" && admin) renderMinimosView();
  }

  // ==============================================================
  // 1. CONTAGEM & VALIDADES (SEM SEPARAÇÃO FARMÁCIA / LOGÍSTICA)
  // ==============================================================
  function renderContagemView() {
    const host = document.getElementById("mat-view-contagem");
    if (!host) return;

    const semanaAtual = getSemanaId();
    const cats = getCategoriasArmazem(armazemAtivo);
    const itensArm = getItensArmazem(armazemAtivo);
    const contados = itensArm.filter(i => {
      const c = getContagem(armazemAtivo, i.id);
      return Number(c.qtd || 0) > 0 || Boolean(c.validade);
    }).length;
    const alertasVal = itensArm.filter(i => {
      const c = getContagem(armazemAtivo, i.id);
      if (!c.validade) return false;
      const d = diasAteValidade(c.validade);
      return d !== null && d <= DIAS_ALERTA_VALIDADE;
    }).length;
    const ult = ultimaSubmissao[armazemAtivo];
    const rascunhoQtd = Object.keys(rascunhoContagem[armazemAtivo] || {}).length;
    const submissaoTxt = ult
      ? (ult.semanaId === semanaAtual
          ? `Submetido (${ult.semanaId}) por ${ult.submetidoPor || "Equipa"}`
          : `Última: ${ult.semanaId} (${ult.submetidoPor || "Equipa"}) · Pendente esta semana`)
      : `Pendente esta semana (${semanaAtual})`;

    host.innerHTML = `
      <div class="form-card" style="padding:14px;">
        <div class="stats-grid-3" style="margin-bottom:8px;">
          <div class="stat-box"><div class="stat-num-sm">${esc(armazemAtivo)}</div><div class="stat-lbl">Armazém</div></div>
          <div class="stat-box"><div class="stat-num-sm">${contados}/${itensArm.length}</div><div class="stat-lbl">Contados</div></div>
          <div class="stat-box"><div class="stat-num-sm" style="color:${alertasVal > 0 ? "#e74c3c" : "var(--primary)"};">${alertasVal}</div><div class="stat-lbl">Validade ≤${DIAS_ALERTA_VALIDADE}d</div></div>
        </div>
        <div style="font-size:11px; color:var(--text-muted); margin-bottom:10px; font-weight:600;">
          ${esc(submissaoTxt)}${rascunhoQtd > 0 ? ` · <span style="color:#f59e0b;">${rascunhoQtd} alteração(ões) por submeter</span>` : ""}
        </div>
        <div class="mat-search-row">
          <input type="text" id="mat-pesquisa" class="mat-inp" value="${esc(pesquisaContagem)}" placeholder="Pesquisar código ou consumível...">
          <select id="mat-categoria" class="mat-inp">
            <option value="TODAS" ${filtroCategoria === "TODAS" ? "selected" : ""}>Todas as categorias</option>
            ${cats.map(c => `<option value="${esc(c)}" ${c === filtroCategoria ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>
        </div>
        <button type="button" class="btn-main" id="btn-submeter-contagem" style="margin-top:4px; padding:11px; font-size:13px;">
          <span class="material-symbols-rounded" style="font-size:18px;">cloud_upload</span> Submeter Contagem Semanal (${esc(armazemAtivo)})
        </button>
        <div class="mat-toast" id="mat-contagem-toast"></div>
      </div>
      <div id="mat-lista-contagem"></div>
    `;

    const inpPesq = document.getElementById("mat-pesquisa");
    inpPesq?.addEventListener("input", (e) => {
      pesquisaContagem = e.target.value;
      renderListaContagem();
    });
    document.getElementById("mat-categoria")?.addEventListener("change", (e) => {
      filtroCategoria = e.target.value;
      renderListaContagem();
    });
    document.getElementById("btn-submeter-contagem")?.addEventListener("click", submeterContagemSemanal);

    renderListaContagem();
  }

  function renderListaContagem() {
    const listaHost = document.getElementById("mat-lista-contagem");
    if (!listaHost) return;

    const q = pesquisaContagem.trim().toLowerCase();
    const itensFiltrados = getItensArmazem(armazemAtivo).filter(i => {
      const okCat = filtroCategoria === "TODAS" || i.categoria === filtroCategoria;
      const okTxt = !q || i.nome.toLowerCase().includes(q) || String(i.codigo).toLowerCase().includes(q) || i.categoria.toLowerCase().includes(q);
      return okCat && okTxt;
    });

    if (itensFiltrados.length === 0) {
      listaHost.innerHTML = `<div class="empty-state"><span class="material-symbols-rounded">search_off</span>Sem consumíveis para este filtro.</div>`;
      return;
    }

    const porCat = new Map();
    itensFiltrados.forEach(item => {
      if (!porCat.has(item.categoria)) porCat.set(item.categoria, []);
      porCat.get(item.categoria).push(item);
    });

    const autoAbrir = Boolean(q) || filtroCategoria !== "TODAS";

    listaHost.innerHTML = Array.from(porCat.entries()).map(([cat, itens]) => {
      const contadosCat = itens.filter(i => {
        const c = getContagem(armazemAtivo, i.id);
        return Number(c.qtd || 0) > 0 || Boolean(c.validade);
      }).length;
      const isOpen = autoAbrir || categoriasAbertasContagem.has(cat);

      return `
        <details class="form-section" data-mat-cat-details="${esc(cat)}" ${isOpen ? "open" : ""}>
          <summary>
            <span class="summary-left">${esc(cat)}</span>
            <span style="display:inline-flex; align-items:center; gap:6px;">
              <span class="mat-cat-meta">${contadosCat}/${itens.length}</span>
              <span class="material-symbols-rounded chevron">expand_more</span>
            </span>
          </summary>
          ${itens.map(item => {
            const c = getContagem(armazemAtivo, item.id);
            const min = getMinimo(item, armazemAtivo);
            const dias = diasAteValidade(c.validade);
            let cls = "mat-item-card";
            let badgeVal = "";
            if (dias !== null) {
              if (dias < 0) {
                cls += " mat-crit";
                badgeVal = `<span class="status-badge status-reprovado">VENCIDO</span>`;
              } else if (dias <= DIAS_ALERTA_VALIDADE) {
                cls += " mat-warn";
                badgeVal = `<span class="status-badge status-pendente">EXP. ${dias}d</span>`;
              }
            }
            const abaixoMin = min > 0 && Number(c.qtd || 0) < min;
            if (abaixoMin && !cls.includes("mat-crit")) cls += " mat-warn";

            return `
              <div class="${cls}">
                <div class="mat-item-title">
                  <div>${formatarCodigo(item)}<strong>${esc(item.nome)}</strong></div>
                  <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                    ${badgeVal}
                    ${min > 0 ? `<span class="status-badge" style="background:var(--surface); color:var(--text-muted); border:1px solid var(--border);">Mín: ${min}</span>` : ""}
                  </div>
                </div>
                <div class="mat-grid-contagem">
                  <div>
                    <label class="mat-lbl">Qtd (${esc(item.unidadeMedida || "un.")})</label>
                    <input type="number" min="0" class="mat-inp" value="${Number(c.qtd || 0)}" data-mat-id="${esc(item.id)}" data-campo="qtd">
                  </div>
                  <div>
                    <label class="mat-lbl">Validade ${item.requerValidade ? "" : "(opc.)"}</label>
                    <input type="date" class="mat-inp" value="${esc(c.validade || "")}" data-mat-id="${esc(item.id)}" data-campo="validade">
                  </div>
                  <div>
                    <label class="mat-lbl">Lote (opc.)</label>
                    <input type="text" class="mat-inp" value="${esc(c.lote || "")}" data-mat-id="${esc(item.id)}" data-campo="lote" placeholder="Lote">
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </details>
      `;
    }).join("");

    listaHost.querySelectorAll("[data-mat-cat-details]").forEach(det => {
      det.addEventListener("toggle", () => {
        if (q || filtroCategoria !== "TODAS") return;
        const catName = det.dataset.matCatDetails;
        if (det.open) categoriasAbertasContagem.add(catName);
        else categoriasAbertasContagem.delete(catName);
      });
    });

    listaHost.querySelectorAll("[data-mat-id]").forEach(inp => {
      const handler = () => {
        setRascunhoContagem(armazemAtivo, inp.dataset.matId, inp.dataset.campo, inp.value);
      };
      inp.addEventListener("input", handler);
      inp.addEventListener("change", handler);
    });
  }

  async function submeterContagemSemanal() {
    const { db, doc, setDoc, addDoc, collection, serverTimestamp, enviarNtfy } = window.MeuTurnoCtx || {};
    if (!db || !ctxUser) return;

    const btn = document.getElementById("btn-submeter-contagem");
    if (btn) btn.disabled = true;

    try {
      const semanaId = getSemanaId();
      const autor = getAutor();
      const itensArm = getItensArmazem(armazemAtivo);

      const itensPayload = itensArm.map(item => {
        const c = getContagem(armazemAtivo, item.id);
        return {
          id: item.id,
          codigo: item.codigo,
          nome: item.nome,
          categoria: item.categoria,
          qtd: Number(c.qtd || 0),
          validade: c.validade || "",
          lote: c.lote || ""
        };
      });

      const alertasVal = itensPayload.filter(i => {
        if (!i.validade) return false;
        const d = diasAteValidade(i.validade);
        return d !== null && d <= DIAS_ALERTA_VALIDADE;
      }).length;

      const docId = `${semanaId}_${armazemAtivo.replace(/\s+/g, "_")}`;
      await setDoc(doc(db, "Contagens_Material", docId), {
        semanaId,
        armazem: armazemAtivo,
        submetidoPor: autor,
        uid: ctxUser.user.uid,
        itens: itensPayload,
        totalItens: itensPayload.length,
        alertasValidade: alertasVal,
        atualizadoEm: serverTimestamp()
      }, { merge: true });

      await addDoc(collection(db, "Historico_Contagens_Material"), {
        semanaId,
        armazem: armazemAtivo,
        submetidoPor: autor,
        uid: ctxUser.user.uid,
        itens: itensPayload,
        createdAt: serverTimestamp()
      });

      rascunhoContagem[armazemAtivo] = {};

      if (typeof enviarNtfy === "function") {
        enviarNtfy(
          "aliva-meuturno-gestao",
          `Contagem Material (${armazemAtivo})`,
          `Semana ${semanaId} submetida por ${autor}.\nAlertas validade ≤${DIAS_ALERTA_VALIDADE}d: ${alertasVal}`,
          alertasVal > 0 ? 4 : 3,
          ["package"]
        );
      }

      toast("mat-contagem-toast", `Contagem de ${armazemAtivo} (${semanaId}) submetida.`);
    } catch (e) {
      alert("Erro ao submeter contagem: " + e.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  // ==============================================================
  // 2. ENCOMENDAS & RECEÇÃO (VALIDAÇÃO PELAS ASSISTENTES)
  // ==============================================================
  function renderEncomendasView() {
    const host = document.getElementById("mat-view-encomendas");
    if (!host) return;
    const admin = isGestao();

    const filtradas = encomendasList.filter(e => {
      const fechada = e.estado === "concluida";
      return filtroEstadoEnc === "concluidas" ? fechada : !fechada;
    });

    host.innerHTML = `
      <div class="filter-container" style="margin-bottom:10px;">
        <button type="button" class="btn-filter ${filtroEstadoEnc === "abertas" ? "active" : ""}" data-enc-f="abertas" style="${activePillStyle(filtroEstadoEnc === "abertas")}">Em aberto</button>
        <button type="button" class="btn-filter ${filtroEstadoEnc === "concluidas" ? "active" : ""}" data-enc-f="concluidas" style="${activePillStyle(filtroEstadoEnc === "concluidas")}">Concluídas</button>
      </div>
      <div id="mat-enc-lista"></div>
    `;

    host.querySelectorAll("[data-enc-f]").forEach(btn => {
      btn.addEventListener("click", () => {
        filtroEstadoEnc = btn.dataset.encF;
        renderEncomendasView();
      });
    });

    const lista = document.getElementById("mat-enc-lista");
    if (!lista) return;

    if (filtradas.length === 0) {
      lista.innerHTML = `<div class="empty-state"><span class="material-symbols-rounded">local_shipping</span>Sem encomendas ${filtroEstadoEnc === "concluidas" ? "concluídas" : "em aberto"}.</div>`;
      return;
    }

    lista.innerHTML = filtradas.map(enc => {
      const itens = enc.itens || [];
      const validados = itens.filter(i => i.estadoItem === "validado").length;
      const parciais = itens.filter(i => i.estadoItem === "parcial").length;
      const badgeCls = enc.estado === "concluida" ? "status-aprovado" : "status-pendente";
      const labelEstado = enc.estado === "concluida" ? "CONCLUÍDA" : (enc.estado === "em_rececao" ? "EM RECEÇÃO" : "AGUARDA ENTREGA");

      return `
        <div class="card" style="border-left-color:${enc.estado === "concluida" ? "var(--primary)" : "#f59e0b"};">
          <div class="pedido-header" style="justify-content:space-between;">
            <span><span class="material-symbols-rounded">local_shipping</span> ${esc(enc.semanaId || "")}${enc.notaGestao ? ` · ${esc(enc.notaGestao)}` : ""}</span>
            <span class="status-badge ${badgeCls}">${labelEstado}</span>
          </div>
          <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">
            Validados: <strong>${validados}/${itens.length}</strong>${parciais > 0 ? ` · Parciais: <strong>${parciais}</strong>` : ""} · Emitido por ${esc(enc.criadoPor || "")}
          </div>

          ${itens.map((it, iIdx) => {
            const stCls = it.estadoItem === "validado" ? "status-aprovado" : (it.estadoItem === "parcial" ? "status-pendente" : "status-reprovado");
            return `
              <div style="border:1px solid var(--border); border-radius:10px; padding:10px; margin-bottom:8px; background:var(--bg);">
                <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                  <div style="font-size:12px;">
                    <span class="mat-code">${esc(it.codigo || "")}</span>
                    <strong>[${esc(it.armazem)}] ${esc(it.nome)}</strong>
                  </div>
                  <span class="status-badge ${stCls}">Pedido: ${Number(it.qtdPedida || 0)} · Entregue: ${Number(it.qtdEntregue || 0)}</span>
                </div>
                <div class="mat-grid-enc">
                  <div>
                    <label class="mat-lbl">Qtd Entregue</label>
                    <input type="number" min="0" class="mat-inp" value="${Number(it.qtdEntregue || 0)}" id="ent-qtd-${enc.id}-${iIdx}">
                  </div>
                  <div>
                    <label class="mat-lbl">Validade</label>
                    <input type="date" class="mat-inp" value="${esc(it.validadeRececao || "")}" id="ent-val-${enc.id}-${iIdx}">
                  </div>
                  <div>
                    <label class="mat-lbl">Lote</label>
                    <input type="text" class="mat-inp" value="${esc(it.loteRececao || "")}" id="ent-lote-${enc.id}-${iIdx}" placeholder="Lote">
                  </div>
                  <button type="button" class="mat-btn-sm primary" onclick="window.__matValidarItem('${enc.id}', ${iIdx})">
                    <span class="material-symbols-rounded" style="font-size:15px;">check_circle</span> Validar
                  </button>
                </div>
                ${it.validadoPor ? `<div style="font-size:10px; color:var(--text-muted); margin-top:5px;">Validado por ${esc(it.validadoPor)}</div>` : ""}
              </div>
            `;
          }).join("")}

          ${admin && enc.estado !== "concluida" ? `
            <button type="button" class="mat-btn-sm" style="margin-top:4px;" onclick="window.__matFecharEncomenda('${enc.id}')">Fechar encomenda</button>
          ` : ""}
        </div>
      `;
    }).join("");
  }

  window.__matValidarItem = async (encId, iIdx) => {
    const { db, doc, updateDoc, setDoc, serverTimestamp, enviarNtfy } = window.MeuTurnoCtx || {};
    if (!db || !ctxUser) return;
    const enc = encomendasList.find(e => e.id === encId);
    if (!enc) return;

    const qtdEnt = Math.max(0, Number(document.getElementById(`ent-qtd-${encId}-${iIdx}`)?.value) || 0);
    const valLote = document.getElementById(`ent-val-${encId}-${iIdx}`)?.value || "";
    const lote = document.getElementById(`ent-lote-${encId}-${iIdx}`)?.value.trim() || "";
    const autor = getAutor();

    const prevItem = (enc.itens || [])[iIdx];
    if (!prevItem) return;
    const delta = qtdEnt - Number(prevItem.qtdEntregue || 0);

    const itensAtualizados = (enc.itens || []).map((it, idx) => {
      if (idx !== iIdx) return it;
      const pedido = Number(it.qtdPedida || 0);
      const estadoItem = qtdEnt >= pedido && pedido > 0 ? "validado" : "parcial";
      return {
        ...it,
        qtdEntregue: qtdEnt,
        validadeRececao: valLote,
        loteRececao: lote,
        validadoPor: autor,
        validadoEm: new Date().toISOString(),
        estadoItem
      };
    });

    const itemValidado = itensAtualizados[iIdx];
    const todosValidados = itensAtualizados.every(i => i.estadoItem === "validado");

    try {
      await updateDoc(doc(db, "Encomendas_Material", encId), {
        itens: itensAtualizados,
        estado: todosValidados ? "concluida" : "em_rececao"
      });

      // Atualiza e persiste corretamente o array `itens` da contagem do armazém com apenas o delta entregue
      const arm = itemValidado.armazem === "Piso 6" ? "Piso 6" : "RM";
      const semanaId = getSemanaId();
      const itensArm = getItensArmazem(arm);
      const itensContagemPersistir = itensArm.map(catItem => {
        const atual = getContagem(arm, catItem.id);
        if (catItem.id === itemValidado.id) {
          const novaQtd = Math.max(0, Number(atual.qtd || 0) + delta);
          return {
            id: catItem.id,
            codigo: catItem.codigo,
            nome: catItem.nome,
            categoria: catItem.categoria,
            qtd: novaQtd,
            validade: valLote || atual.validade || "",
            lote: lote || atual.lote || ""
          };
        }
        return {
          id: catItem.id,
          codigo: catItem.codigo,
          nome: catItem.nome,
          categoria: catItem.categoria,
          qtd: Number(atual.qtd || 0),
          validade: atual.validade || "",
          lote: atual.lote || ""
        };
      });

      await setDoc(doc(db, "Contagens_Material", `${semanaId}_${arm.replace(/\s+/g, "_")}`), {
        semanaId,
        armazem: arm,
        submetidoPor: autor,
        itens: itensContagemPersistir,
        totalItens: itensContagemPersistir.length,
        atualizadoEm: serverTimestamp()
      }, { merge: true });

      if (Number(itemValidado.qtdEntregue || 0) < Number(itemValidado.qtdPedida || 0) && typeof enviarNtfy === "function") {
        enviarNtfy(
          "aliva-meuturno-gestao",
          `Entrega Parcial (${arm})`,
          `${itemValidado.codigo} ${itemValidado.nome}: ${itemValidado.qtdEntregue}/${itemValidado.qtdPedida} (${autor})`,
          3,
          ["warning"]
        );
      }
    } catch (e) {
      alert("Erro ao validar receção: " + e.message);
    }
  };

  window.__matFecharEncomenda = async (encId) => {
    if (!isGestao()) return;
    const { db, doc, updateDoc } = window.MeuTurnoCtx || {};
    try {
      await updateDoc(doc(db, "Encomendas_Material", encId), { estado: "concluida" });
    } catch (e) {
      alert("Erro ao fechar encomenda: " + e.message);
    }
  };

  // ==============================================================
  // 3. REPORTE 2.ª FEIRA (EXCLUSIVO COORDENAÇÃO — AQUI SEPARA FARMÁCIA / LOGÍSTICA GERAL)
  // ==============================================================
  function calcularLinhasReporte() {
    const linhas = [];
    for (const arm of ARMAZENS) {
      for (const item of getItensArmazem(arm)) {
        const min = getMinimo(item, arm);
        const c = getContagem(arm, item.id);
        const dias = diasAteValidade(c.validade);
        const vencido = dias !== null && dias < 0;
        const qtdContada = Number(c.qtd || 0);
        const qtdUtil = vencido ? 0 : qtdContada;
        const necessidade = Math.max(0, min - qtdUtil);
        linhas.push({
          chave: `${arm}__${item.id}`,
          id: item.id,
          codigo: item.codigo,
          codigoDuplicado: Boolean(item.codigoDuplicado),
          nome: item.nome,
          categoria: item.categoria,
          departamentoPedido: item.departamentoPedido || "Logística Geral",
          unidadeMedida: item.unidadeMedida || "un.",
          armazem: arm,
          qtdContada,
          qtdUtil,
          minimo: min,
          necessidade,
          validade: c.validade || "",
          diasValidade: dias,
          vencido
        });
      }
    }
    return linhas.sort((a, b) =>
      ordemCat(a.categoria) - ordemCat(b.categoria) ||
      a.nome.localeCompare(b.nome, "pt-PT") ||
      a.armazem.localeCompare(b.armazem, "pt-PT")
    );
  }

  function getQtdPedido(linha) {
    if (rascunhoPedidos[linha.chave] !== undefined) return Math.max(0, Number(rascunhoPedidos[linha.chave]) || 0);
    return linha.necessidade;
  }

  function renderReporteView() {
    if (!isGestao()) return;
    const host = document.getElementById("mat-view-reporte");
    if (!host) return;

    const semanaId = getSemanaId();
    const todas = calcularLinhasReporte();
    const necess = todas.filter(l => l.necessidade > 0);
    const alertasVal = todas.filter(l => l.diasValidade !== null && l.diasValidade <= DIAS_ALERTA_VALIDADE);
    const farmCount = necess.filter(l => l.departamentoPedido === "Farmácia").length;
    const logCount = necess.filter(l => l.departamentoPedido === "Logística Geral").length;

    host.innerHTML = `
      <div class="form-card" style="padding:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <div style="font-weight:800; color:var(--primary); font-size:15px;">Reporte de 2.ª Feira (${esc(semanaId)})</div>
            <div style="font-size:11px; color:var(--text-muted);">Coordenação · Separação Farmácia / Logística Geral aplicada apenas na lista para pedir</div>
          </div>
          <button type="button" class="mat-btn-sm primary" id="btn-export-necessidades">
            <span class="material-symbols-rounded" style="font-size:16px;">download</span> Exportar .xlsx
          </button>
        </div>

        <div class="stats-grid-3" style="margin-bottom:10px;">
          <div class="stat-box"><div class="stat-num-sm">${farmCount}</div><div class="stat-lbl">Farmácia (em falta)</div></div>
          <div class="stat-box"><div class="stat-num-sm">${logCount}</div><div class="stat-lbl">Logística (em falta)</div></div>
          <div class="stat-box"><div class="stat-num-sm" style="color:${alertasVal.length > 0 ? "#e74c3c" : "var(--primary)"};">${alertasVal.length}</div><div class="stat-lbl">Validade ≤${DIAS_ALERTA_VALIDADE}d</div></div>
        </div>

        <div class="mat-search-row">
          <input type="text" id="rep-pesquisa" class="mat-inp" value="${esc(pesquisaRep)}" placeholder="Pesquisar código ou artigo...">
          <select id="rep-armazem" class="mat-inp">
            <option value="TODOS" ${filtroArmazemRep === "TODOS" ? "selected" : ""}>RM + Piso 6</option>
            <option value="RM" ${filtroArmazemRep === "RM" ? "selected" : ""}>Apenas RM</option>
            <option value="Piso 6" ${filtroArmazemRep === "Piso 6" ? "selected" : ""}>Apenas Piso 6</option>
          </select>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <label class="mat-check-row">
            <input type="checkbox" id="rep-mostrar-todos" ${mostrarTodosRep ? "checked" : ""}>
            Incluir artigos sem falta (pedido manual)
          </label>
          <input type="text" id="rep-ref-nota" class="mat-inp" placeholder="Nota da encomenda (opc.)" style="max-width:260px;">
        </div>

        <div id="rep-listas-separadas"></div>
        <div class="mat-toast" id="mat-reporte-toast"></div>
      </div>

      <div class="section-title"><span class="material-symbols-rounded">warning</span> Alertas de Validade (≤ ${DIAS_ALERTA_VALIDADE} dias)</div>
      ${alertasVal.length === 0
        ? `<div class="empty-state" style="padding:22px;"><span class="material-symbols-rounded">verified</span>Sem lotes próximos da validade.</div>`
        : alertasVal.map(a => `
          <div class="card" style="border-left-color:${a.vencido ? "#e74c3c" : "#f59e0b"}; padding:12px;">
            <div class="pedido-header" style="justify-content:space-between; margin-bottom:4px;">
              <span>${formatarCodigo(a)}<strong>[${esc(a.armazem)}] ${esc(a.nome)}</strong></span>
              <span class="status-badge ${a.vencido ? "status-reprovado" : "status-pendente"}">${a.vencido ? "VENCIDO" : `EXP. ${a.diasValidade}d`}</span>
            </div>
            <div class="pedido-corpo" style="font-size:12px; margin-bottom:0;">Validade: <strong>${esc(a.validade)}</strong> · Qtd: <strong>${a.qtdContada} ${esc(a.unidadeMedida)}</strong></div>
          </div>
        `).join("")}
    `;

    document.getElementById("rep-pesquisa")?.addEventListener("input", (e) => {
      pesquisaRep = e.target.value;
      renderListasSeparadasReporte();
    });
    document.getElementById("rep-armazem")?.addEventListener("change", (e) => {
      filtroArmazemRep = e.target.value;
      renderListasSeparadasReporte();
    });
    document.getElementById("rep-mostrar-todos")?.addEventListener("change", (e) => {
      mostrarTodosRep = e.target.checked;
      renderListasSeparadasReporte();
    });
    document.getElementById("btn-export-necessidades")?.addEventListener("click", exportarNecessidadesXlsx);

    renderListasSeparadasReporte();
  }

  function filtrarLinhasPedido(dept) {
    const q = pesquisaRep.trim().toLowerCase();
    return calcularLinhasReporte().filter(l => {
      if (l.departamentoPedido !== dept) return false;
      if (filtroArmazemRep !== "TODOS" && l.armazem !== filtroArmazemRep) return false;
      if (!mostrarTodosRep && l.necessidade <= 0 && getQtdPedido(l) <= 0) return false;
      if (q && !l.nome.toLowerCase().includes(q) && !String(l.codigo).toLowerCase().includes(q) && !l.categoria.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderListasSeparadasReporte() {
    if (!isGestao()) return;
    const box = document.getElementById("rep-listas-separadas");
    if (!box) return;

    const grupos = [
      { dept: "Farmácia", icon: "medication", slug: "farmacia" },
      { dept: "Logística Geral", icon: "local_shipping", slug: "logistica" }
    ];

    box.innerHTML = grupos.map(g => {
      const linhas = filtrarLinhasPedido(g.dept);
      return `
        <div class="mat-dept-box">
          <div class="mat-dept-head">
            <strong style="color:var(--primary); font-size:14px; display:inline-flex; align-items:center; gap:6px;">
              <span class="material-symbols-rounded" style="font-size:18px;">${g.icon}</span>
              Pedido — ${esc(g.dept)} (${linhas.length})
            </strong>
            <div class="mat-dept-actions">
              <button type="button" class="mat-btn-sm" data-copy-dept="${esc(g.dept)}">
                <span class="material-symbols-rounded" style="font-size:15px;">content_copy</span> Copiar
              </button>
              <button type="button" class="mat-btn-sm primary" data-emit-dept="${esc(g.dept)}">
                <span class="material-symbols-rounded" style="font-size:15px;">send</span> Emitir Pedido
              </button>
            </div>
          </div>
          ${linhas.length === 0
            ? `<div style="font-size:12px; color:var(--text-muted); padding:8px 0;">Sem itens em falta nesta lista.</div>`
            : `<div style="max-height:310px; overflow-y:auto;">
                ${linhas.map(l => `
                  <div class="mat-grid-rep">
                    <div>
                      <div style="font-size:12px; line-height:1.3;">${formatarCodigo(l)}<strong>[${esc(l.armazem)}] ${esc(l.nome)}</strong></div>
                      <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">
                        ${esc(l.categoria)} · Útil: ${l.qtdUtil} · Mín: ${l.minimo} · Sugerido: <strong>${l.necessidade}</strong> ${esc(l.unidadeMedida)}
                      </div>
                    </div>
                    <div>
                      <label class="mat-lbl">Pedir</label>
                      <input type="number" min="0" class="mat-inp" value="${getQtdPedido(l)}" data-rep-chave="${esc(l.chave)}">
                    </div>
                  </div>
                `).join("")}
              </div>`}
        </div>
      `;
    }).join("");

    box.querySelectorAll("[data-rep-chave]").forEach(inp => {
      const handler = () => {
        rascunhoPedidos[inp.dataset.repChave] = Math.max(0, Number(inp.value) || 0);
      };
      inp.addEventListener("input", handler);
      inp.addEventListener("change", handler);
    });

    box.querySelectorAll("[data-copy-dept]").forEach(btn => {
      btn.addEventListener("click", () => copiarListaPedido(btn.dataset.copyDept));
    });

    box.querySelectorAll("[data-emit-dept]").forEach(btn => {
      btn.addEventListener("click", () => emitirEncomendaDept(btn.dataset.emitDept));
    });
  }

  function copiarListaPedido(dept) {
    if (!isGestao()) return;
    const semanaId = getSemanaId();
    const linhas = filtrarLinhasPedido(dept).filter(l => getQtdPedido(l) > 0);
    if (linhas.length === 0) {
      alert(`Sem artigos com quantidade > 0 para copiar em ${dept}.`);
      return;
    }
    const texto = [
      `PEDIDO ${dept.toUpperCase()} — ${semanaId} (Aliva Saúde Imagiologia)`,
      "",
      ...linhas.map(l => {
        const dupTag = l.codigoDuplicado ? " [CÓD. DUP.]" : "";
        return `• ${l.codigo}${dupTag} | ${l.nome} | ${l.armazem} | Pedir: ${getQtdPedido(l)} ${l.unidadeMedida}`;
      })
    ].join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto)
        .then(() => toast("mat-reporte-toast", `Lista de ${dept} copiada.`))
        .catch(() => prompt("Copia o texto abaixo:", texto));
    } else {
      prompt("Copia o texto abaixo:", texto);
    }
  }

  async function emitirEncomendaDept(dept) {
    if (!isGestao()) return;
    const { db, collection, addDoc, serverTimestamp, enviarNtfy } = window.MeuTurnoCtx || {};
    if (!db) return;

    const semanaId = getSemanaId();
    const notaExtra = document.getElementById("rep-ref-nota")?.value.trim() || "";
    const notaGestao = notaExtra ? `${dept} — ${notaExtra}` : dept;
    const linhas = filtrarLinhasPedido(dept).filter(l => getQtdPedido(l) > 0);

    if (linhas.length === 0) {
      alert(`Indica pelo menos 1 artigo com quantidade > 0 em ${dept}.`);
      return;
    }

    const itensPedidos = linhas.map(l => ({
      id: l.id,
      codigo: l.codigo,
      nome: l.nome,
      categoria: l.categoria,
      armazem: l.armazem,
      qtdMinima: l.minimo,
      qtdNecessariaCalc: l.necessidade,
      qtdPedida: getQtdPedido(l),
      qtdEntregue: 0,
      validadeRececao: "",
      loteRececao: "",
      validadoPor: "",
      validadoEm: null,
      estadoItem: "aguardando"
    }));

    try {
      await addDoc(collection(db, "Encomendas_Material"), {
        semanaId,
        armazemEscopo: filtroArmazemRep,
        notaGestao,
        criadoPor: getAutor(),
        estado: "aguardando_entrega",
        itens: itensPedidos,
        createdAt: serverTimestamp()
      });

      linhas.forEach(l => { delete rascunhoPedidos[l.chave]; });

      if (typeof enviarNtfy === "function") {
        enviarNtfy(
          "aliva-meuturno-gestao",
          `Pedido ${dept} (${semanaId})`,
          `${itensPedidos.length} artigo(s) prontos para validação de receção.${notaExtra ? "\nNota: " + notaExtra : ""}`,
          3,
          ["local_shipping"]
        );
      }

      toast("mat-reporte-toast", `Pedido ${dept} (${itensPedidos.length} itens) registado para validação.`);
      renderListasSeparadasReporte();
    } catch (e) {
      alert("Erro ao emitir encomenda: " + e.message);
    }
  }

  function exportarNecessidadesXlsx() {
    if (!isGestao()) return;
    if (typeof XLSX === "undefined") return alert("Biblioteca XLSX não carregada.");

    const semanaId = getSemanaId();
    const todas = calcularLinhasReporte();
    const mapRow = (l) => ({
      "Código": l.codigo,
      "Cód. Duplicado": l.codigoDuplicado ? "Sim" : "Não",
      "Consumível": l.nome,
      "Categoria": l.categoria,
      "Armazém": l.armazem,
      "Qtd Contada": l.qtdContada,
      "Qtd Útil": l.qtdUtil,
      "Valor Mínimo": l.minimo,
      "Necessidade Sugerida": l.necessidade,
      "Qtd a Pedir": getQtdPedido(l),
      "Unidade": l.unidadeMedida,
      "Validade": l.validade
    });

    const wb = XLSX.utils.book_new();

    const resumoRows = [
      { "Indicador": "Semana", "Valor": semanaId },
      { "Indicador": "Itens em falta — Farmácia", "Valor": todas.filter(l => l.departamentoPedido === "Farmácia" && l.necessidade > 0).length },
      { "Indicador": "Itens em falta — Logística Geral", "Valor": todas.filter(l => l.departamentoPedido === "Logística Geral" && l.necessidade > 0).length },
      { "Indicador": `Alertas validade ≤ ${DIAS_ALERTA_VALIDADE} dias`, "Valor": todas.filter(l => l.diasValidade !== null && l.diasValidade <= DIAS_ALERTA_VALIDADE).length },
      { "Indicador": "Última submissão RM", "Valor": ultimaSubmissao.RM ? `${ultimaSubmissao.RM.semanaId} (${ultimaSubmissao.RM.submetidoPor})` : "Pendente" },
      { "Indicador": "Última submissão Piso 6", "Valor": ultimaSubmissao["Piso 6"] ? `${ultimaSubmissao["Piso 6"].semanaId} (${ultimaSubmissao["Piso 6"].submetidoPor})` : "Pendente" }
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(resumoRows), "Resumo");

    const farmRows = todas.filter(l => l.departamentoPedido === "Farmácia" && (mostrarTodosRep || l.necessidade > 0 || getQtdPedido(l) > 0)).map(mapRow);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(farmRows.length ? farmRows : [{ "Info": "Sem necessidades" }]), "Pedido Farmácia");

    const logRows = todas.filter(l => l.departamentoPedido === "Logística Geral" && (mostrarTodosRep || l.necessidade > 0 || getQtdPedido(l) > 0)).map(mapRow);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(logRows.length ? logRows : [{ "Info": "Sem necessidades" }]), "Pedido Logística Geral");

    const valRows = todas.filter(l => l.diasValidade !== null && l.diasValidade <= DIAS_ALERTA_VALIDADE).map(l => ({
      "Código": l.codigo, "Consumível": l.nome, "Armazém": l.armazem,
      "Qtd Contada": l.qtdContada, "Validade": l.validade, "Dias Restantes": l.diasValidade
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(valRows.length ? valRows : [{ "Info": "Sem alertas" }]), "Alertas Validade");

    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(todas.map(mapRow)), "Stock Completo");
    XLSX.writeFile(wb, `Pedido_Material_Aliva_${semanaId}.xlsx`);
  }

  // ==============================================================
  // 4. VALORES MÍNIMOS (EXCLUSIVO COORDENAÇÃO — SEM SEPARAÇÃO FARMÁCIA / LOGÍSTICA)
  // ==============================================================
  function renderMinimosView() {
    if (!isGestao()) return;
    const host = document.getElementById("mat-view-minimos");
    if (!host) return;

    const dirtyCount = Object.keys(rascunhoMinimos).length;
    host.innerHTML = `
      <div class="form-card" style="padding:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div class="form-label" style="margin-bottom:0;"><span class="material-symbols-rounded">admin_panel_settings</span> Valores Mínimos por Armazém</div>
          <button type="button" class="mat-btn-sm primary" id="btn-guardar-todos-min" ${dirtyCount === 0 ? "disabled" : ""}>
            <span class="material-symbols-rounded" style="font-size:15px;">save</span> Guardar alterações (${dirtyCount})
          </button>
        </div>
        <div class="mat-search-row">
          <input type="text" id="min-pesquisa" class="mat-inp" value="${esc(pesquisaMinimos)}" placeholder="Filtrar código ou consumível...">
          <select id="min-filtro-arm" class="mat-inp">
            <option value="TODOS" ${filtroArmazemMin === "TODOS" ? "selected" : ""}>Todos os artigos (107)</option>
            <option value="RM" ${filtroArmazemMin === "RM" ? "selected" : ""}>Aplicáveis à RM</option>
            <option value="Piso 6" ${filtroArmazemMin === "Piso 6" ? "selected" : ""}>Aplicáveis ao Piso 6</option>
          </select>
        </div>
        <div class="mat-toast" id="mat-minimos-toast"></div>
      </div>
      <div id="mat-lista-minimos"></div>
    `;

    document.getElementById("min-pesquisa")?.addEventListener("input", (e) => {
      pesquisaMinimos = e.target.value;
      renderListaMinimos();
    });
    document.getElementById("min-filtro-arm")?.addEventListener("change", (e) => {
      filtroArmazemMin = e.target.value;
      renderListaMinimos();
    });
    document.getElementById("btn-guardar-todos-min")?.addEventListener("click", guardarTodosMinimos);

    renderListaMinimos();
  }

  function renderListaMinimos() {
    if (!isGestao()) return;
    const host = document.getElementById("mat-lista-minimos");
    if (!host) return;

    const q = pesquisaMinimos.trim().toLowerCase();
    const filtrados = catalogoState
      .filter(i => {
        if (filtroArmazemMin !== "TODOS" && !itemNoArmazem(i, filtroArmazemMin)) return false;
        if (q && !i.nome.toLowerCase().includes(q) && !String(i.codigo).toLowerCase().includes(q) && !i.categoria.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => ordemCat(a.categoria) - ordemCat(b.categoria) || a.nome.localeCompare(b.nome, "pt-PT"));

    if (filtrados.length === 0) {
      host.innerHTML = `<div class="empty-state"><span class="material-symbols-rounded">search_off</span>Sem artigos encontrados.</div>`;
      return;
    }

    const porCat = new Map();
    filtrados.forEach(item => {
      if (!porCat.has(item.categoria)) porCat.set(item.categoria, []);
      porCat.get(item.categoria).push(item);
    });

    const autoAbrir = Boolean(q) || filtroArmazemMin !== "TODOS";

    host.innerHTML = Array.from(porCat.entries()).map(([cat, itens]) => `
      <details class="form-section" data-min-cat-details="${esc(cat)}" ${autoAbrir || categoriasAbertasMinimos.has(cat) ? "open" : ""}>
        <summary>
          <span class="summary-left">${esc(cat)}</span>
          <span style="display:inline-flex; align-items:center; gap:6px;">
            <span class="mat-cat-meta">${itens.length} itens</span>
            <span class="material-symbols-rounded chevron">expand_more</span>
          </span>
        </summary>
        ${itens.map(item => {
          const temRM = itemNoArmazem(item, "RM");
          const temP6 = itemNoArmazem(item, "Piso 6");
          return `
            <div class="mat-grid-min">
              <div>
                <div style="font-size:12px; line-height:1.3;">${formatarCodigo(item)}<strong>${esc(item.nome)}</strong></div>
                <div style="font-size:10px; color:var(--text-muted); margin-top:2px;">Unidade: ${esc(item.unidadeMedida || "un.")}</div>
              </div>
              <div>
                ${temRM ? `<label class="mat-lbl">Mín RM</label><input type="number" min="0" class="mat-inp" value="${getMinimo(item, "RM")}" data-min-id="${esc(item.id)}" data-min-arm="minRM" id="min-rm-${esc(item.id)}">` : `<div style="font-size:10px; color:var(--text-muted); text-align:center;">— RM</div>`}
              </div>
              <div>
                ${temP6 ? `<label class="mat-lbl">Mín Piso 6</label><input type="number" min="0" class="mat-inp" value="${getMinimo(item, "Piso 6")}" data-min-id="${esc(item.id)}" data-min-arm="minPiso6" id="min-p6-${esc(item.id)}">` : `<div style="font-size:10px; color:var(--text-muted); text-align:center;">— Piso 6</div>`}
              </div>
              <button type="button" class="mat-btn-sm" onclick="window.__matGuardarMin('${esc(item.id)}')">Guardar</button>
            </div>
          `;
        }).join("")}
      </details>
    `).join("");

    host.querySelectorAll("[data-min-cat-details]").forEach(det => {
      det.addEventListener("toggle", () => {
        if (q || filtroArmazemMin !== "TODOS") return;
        const catName = det.dataset.minCatDetails;
        if (det.open) categoriasAbertasMinimos.add(catName);
        else categoriasAbertasMinimos.delete(catName);
      });
    });

    host.querySelectorAll("[data-min-id]").forEach(inp => {
      const handler = () => {
        const id = inp.dataset.minId;
        const field = inp.dataset.minArm;
        const baseItem = catalogoState.find(i => i.id === id);
        if (!rascunhoMinimos[id]) {
          rascunhoMinimos[id] = {
            minRM: Number(baseItem?.minRM ?? 0) || 0,
            minPiso6: Number(baseItem?.minPiso6 ?? 0) || 0
          };
        }
        rascunhoMinimos[id][field] = Math.max(0, Number(inp.value) || 0);
        const btnAll = document.getElementById("btn-guardar-todos-min");
        if (btnAll) {
          const n = Object.keys(rascunhoMinimos).length;
          btnAll.disabled = n === 0;
          btnAll.innerHTML = `<span class="material-symbols-rounded" style="font-size:15px;">save</span> Guardar alterações (${n})`;
        }
      };
      inp.addEventListener("input", handler);
      inp.addEventListener("change", handler);
    });
  }

  window.__matGuardarMin = async (itemId) => {
    if (!isGestao()) return;
    const { db, doc, setDoc } = window.MeuTurnoCtx || {};
    const baseItem = catalogoState.find(i => i.id === itemId);
    const minRM = itemNoArmazem(baseItem, "RM")
      ? Math.max(0, Number(document.getElementById(`min-rm-${itemId}`)?.value) || 0)
      : 0;
    const minPiso6 = itemNoArmazem(baseItem, "Piso 6")
      ? Math.max(0, Number(document.getElementById(`min-p6-${itemId}`)?.value) || 0)
      : 0;
    try {
      await setDoc(doc(db, "Catalogo_Material", itemId), { minRM, minPiso6 }, { merge: true });
      delete rascunhoMinimos[itemId];
      const btnAll = document.getElementById("btn-guardar-todos-min");
      if (btnAll) {
        const n = Object.keys(rascunhoMinimos).length;
        btnAll.disabled = n === 0;
        btnAll.innerHTML = `<span class="material-symbols-rounded" style="font-size:15px;">save</span> Guardar alterações (${n})`;
      }
      toast("mat-minimos-toast", "Valor mínimo guardado.");
    } catch (e) {
      alert("Erro ao guardar mínimo: " + e.message);
    }
  };

  async function guardarTodosMinimos() {
    if (!isGestao()) return;
    const { db, doc, setDoc } = window.MeuTurnoCtx || {};
    const entries = Object.entries(rascunhoMinimos);
    if (entries.length === 0) return;

    const btnAll = document.getElementById("btn-guardar-todos-min");
    if (btnAll) btnAll.disabled = true;

    try {
      await Promise.all(entries.map(([id, vals]) => {
        const baseItem = catalogoState.find(i => i.id === id);
        return setDoc(doc(db, "Catalogo_Material", id), {
          minRM: itemNoArmazem(baseItem, "RM") ? Math.max(0, Number(vals.minRM) || 0) : 0,
          minPiso6: itemNoArmazem(baseItem, "Piso 6") ? Math.max(0, Number(vals.minPiso6) || 0) : 0
        }, { merge: true });
      }));
      rascunhoMinimos = {};
      toast("mat-minimos-toast", `${entries.length} mínimo(s) guardado(s).`);
      renderMinimosView();
    } catch (e) {
      alert("Erro ao guardar alterações: " + e.message);
      if (btnAll) btnAll.disabled = false;
    }
  }

  // ==============================================================
  // LISTENERS FIRESTORE
  // ==============================================================
  function assinarDados() {
    const { db, collection, query, orderBy, onSnapshot } = window.MeuTurnoCtx || {};
    if (!db) return;

    catalogoState = CATALOGO_BASE.map(i => ({ ...i }));

    if (unsubCatalogo) unsubCatalogo();
    unsubCatalogo = onSnapshot(collection(db, "Catalogo_Material"), (snap) => {
      const overrides = {};
      snap.forEach(d => { overrides[d.id] = d.data(); });
      catalogoState = CATALOGO_BASE.map(item => ({
        ...item,
        minRM: overrides[item.id]?.minRM ?? item.minRM ?? 0,
        minPiso6: overrides[item.id]?.minPiso6 ?? item.minPiso6 ?? 0
      }));
      renderAllViews();
    }, (err) => console.warn("Erro ao ler Catalogo_Material:", err));

    if (unsubContagens) unsubContagens();
    unsubContagens = onSnapshot(collection(db, "Contagens_Material"), (snap) => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      // Ordena por semanaId ascendente para que a contagem mais recente prevaleça sempre
      docs.sort((a, b) => String(a.semanaId || "").localeCompare(String(b.semanaId || "")));

      contagensBase = { RM: {}, "Piso 6": {} };
      ultimaSubmissao = { RM: null, "Piso 6": null };
      docs.forEach(docData => {
        const arm = docData.armazem === "Piso 6" ? "Piso 6" : "RM";
        ultimaSubmissao[arm] = {
          semanaId: docData.semanaId || "",
          submetidoPor: docData.submetidoPor || ""
        };
        (docData.itens || []).forEach(it => {
          contagensBase[arm][it.id] = {
            qtd: Number(it.qtd || 0),
            validade: it.validade || "",
            lote: it.lote || "",
            submetidoPor: docData.submetidoPor || ""
          };
        });
      });
      renderAllViews();
    }, (err) => console.warn("Erro ao ler Contagens_Material:", err));

    if (unsubEncomendas) unsubEncomendas();
    unsubEncomendas = onSnapshot(query(collection(db, "Encomendas_Material"), orderBy("createdAt", "desc")), (snap) => {
      encomendasList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      if (subtabMaterial === "encomendas") renderEncomendasView();
    }, (err) => console.warn("Erro ao ler Encomendas_Material:", err));
  }

  window.iniciarAbaMaterial = function (userData) {
    ctxUser = userData;
    injectStyles();
    const container = document.getElementById("tab-material");
    if (!container) return;
    normalizarSubtab();
    renderShell(container);
    assinarDados();
  };
})();
