(function () {
  const ARMAZENS = ["RM", "Piso 6"];
  const DIAS_ALERTA_VALIDADE = 30;
  const CATALOGO_BASE = [
  {
    "id": "item_001",
    "codigo": "2103049",
    "nome": "ADESIVO PLÁSTICO - TEGADERM FILM 3M 6*7CM + PAD (100UN)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_002",
    "codigo": "2102028",
    "nome": "AGULHAS AZUIS 22G - IV CANNULA CATHY 22G",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_003",
    "codigo": "2102017",
    "nome": "AGULHAS ROSA 18G - STERILE NEEDLE 18G",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_004",
    "codigo": "2105001",
    "nome": "BALDE CORTANTES - BIO HAZARD RECIPIENT 7L",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_005",
    "codigo": "2105040",
    "nome": "BATAS - VISITOR DISPOSABLE GOWNS GREEN",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_006",
    "codigo": "2111002",
    "nome": "BOTINHAS - CPE SHOES COVER 17x41CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_007",
    "codigo": "2102032",
    "nome": "CATÉTERES AMARELOS - BD VENFLON IV CATHETER 24G X 45MM- YELLOW",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_008",
    "codigo": "2102031",
    "nome": "CATÉTERES AZUIS - BD VENFLON IV CATHETER 22G X 45MM- BLUE- BD 391451",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_009",
    "codigo": "2102027",
    "nome": "CATÉTERES ROSA - BD VENFLON IV CATHETER 20Gx32MM - PINK - BD391452",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_010",
    "codigo": "2102026",
    "nome": "CATÉTERES VERDES - BD VENFLON IV CATHETER 18G X 45MM- GREEN- BD 391453",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_011",
    "codigo": "4141004",
    "nome": "CD'S - HP - CD- PRINTABLE 800MIN-700MB",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_012",
    "codigo": "2103007",
    "nome": "COMPRESSAS ESTERILIZADAS - COMPRESSAS ESTERILIZADAS 8PLY 10*10 (2COMP) STERILE",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_013",
    "codigo": "2103020",
    "nome": "COMPRESSAS GRANDES DE 10X10 - NON WOVEN PAD 10*10 4 PLY (PACK-100) (NON STERILE)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_014",
    "codigo": "2103019",
    "nome": "COMPRESSAS MÉDIAS DE 7.5X7.5 - NON WOVEN PAD 7.5*7.5 4 PLY (PACK-100) (NON STERILE)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_015",
    "codigo": "2103018",
    "nome": "COMPRESSAS PEQUENAS DE 5X5 - NON WOVEN PAD 5*5 4 PLY (PACK-100) (NON STERILE)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_016",
    "codigo": "2115011",
    "nome": "DESINFECTANTE MÃOS - AGADERM 500ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_017",
    "codigo": "2115004",
    "nome": "DESINFECTANTE PELE E SONDAS - SEPTOL 500ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_018",
    "codigo": "2105034",
    "nome": "ELECTRODOS RM - ELECTRODE ECG ADULT RM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_019",
    "codigo": "2105034",
    "nome": "ELECTRODOS TAC - ELECTRODE ECG ADULT TC",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_020",
    "codigo": "2115005",
    "nome": "FRASCO ANTIGONE - ANTIGONE  1 LITER",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_021",
    "codigo": "2114088",
    "nome": "FRASCOS BAAF'S - SEP SCI - PRESERVCYT SOLUTION 20ML HOL 70098-002",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_022",
    "codigo": "2105042",
    "nome": "GARROTE - GARROTE ELASTIC",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_023",
    "codigo": "2309005",
    "nome": "GEL ECOGRAFIA - ULTRASOUND GEL 350ML BOTTLED",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_024",
    "codigo": "2105010",
    "nome": "GILETES - DISPOSABLE STERILE RAZOR (GILETES)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_025",
    "codigo": "2207044",
    "nome": "LÂMINAS BAAF - MICROSCOPE SLIDES 76X 26X 1MM - FROSTED END (PACK=50 UN)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_026",
    "codigo": "2104014",
    "nome": "LUVAS ESTERILIZADAS 7.5 - SURGEONS GLOVES 7,5 STERILE (PAIR)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_027",
    "codigo": "2104005",
    "nome": "LUVAS NÃO ESTÉREIS SEM PÓ M - NITRILE EXAMINATION GLOVES M POWDER FREE BLUE",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_028",
    "codigo": "2105031",
    "nome": "MÁSCARAS CIRURGICAS - SURGICAL FACE MASK WITH RIBBON 50 PCS",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_029",
    "codigo": "2105090",
    "nome": "MÁSCARAS KN95 - KN95 FACE MASK",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_030",
    "codigo": "2101026",
    "nome": "CANULA OXIGÉNIO ADULTO - OXYGEN MASK ADULT",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_031",
    "codigo": "2101024",
    "nome": "CANULA OXIGÉNIO CRIANÇA - OXYGEN MASK CHILD 2M TUBE BESM-PN-1108 WITHOUT RESERVOIR",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_032",
    "codigo": "2105049",
    "nome": "PENSOS HIGIÉNICOS FEMININOS - DRESSING INTIMATE HYGIENE",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_033",
    "codigo": "2105038",
    "nome": "PENSOS RÁPIDOS - ADHESIVE PLASTERS - (BOX100)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_034",
    "codigo": "2114002",
    "nome": "PRESERVATIVOS - ULTRASOUND PROBE COVER",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_035",
    "codigo": "2106016",
    "nome": "PROLONGAMENTO 100CM - EXTENTION TUBE LENGHT 100CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_036",
    "codigo": "2309008",
    "nome": "PROLONGAMENTO 150CM - EXTENTION TUBE LENGHT 150CM - 120758",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_037",
    "codigo": "2106014",
    "nome": "PROLONGAMENTO 50CM - EXTENTION TUBE LENGHT 50CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_038",
    "codigo": "2105053",
    "nome": "RESGUARDOS - ABSORVENT DISPOSABLE UNDERPADS 60X90CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_039",
    "codigo": "2103093",
    "nome": "ROLO DE ADESIVO (PARA CORTAR) - OMNIFIX ADHESIVE 10CMx10M",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_040",
    "codigo": "2103042",
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 1 INCH STERILE",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_041",
    "codigo": "2103044",
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 1/2 INCH STERILE 1530-0",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_042",
    "codigo": "2103043",
    "nome": "ROLO DE ADESIVO TIPO TECIDO - MICROPORUS TAPE 2 INCH STERILE",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_043",
    "codigo": "2105021",
    "nome": "ROLOS PAPEL MARQUESA - PATIENT BED PAPER ROLL 60CM X 100M",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_044",
    "codigo": "2102003",
    "nome": "SERINGAS 10ML - DISPOSABLE SYRINGE 10ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_045",
    "codigo": "2102004",
    "nome": "SERINGAS 20ML - DISPOSABLE SYRINGE 20ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_046",
    "codigo": "2102008",
    "nome": "SERINGAS 50ML - DISPOSABLE SYRINGE 50ML - BD - LUER LOCK",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_047",
    "codigo": "2102002",
    "nome": "SERINGAS 5ML - DISPOSABLE SYRINGE 5ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_048",
    "codigo": "2102035",
    "nome": "SERINGAS VESICAIS 60ML - DISPOSABLE  EVACUATING SYRINGE 50 ML \" TOOMEY\"",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_049",
    "codigo": "2106005",
    "nome": "SISTEMA DE SORO - INFUSION SET IAP - LS",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_050",
    "codigo": "2101073",
    "nome": "SONDAS DE ASPIRAÇÃO - SUCTION CATHETER 6 FR",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_051",
    "codigo": "2101074",
    "nome": "SONDAS DE ASPIRAÇÃO - SUCTION CATHETER 8 FR",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_052",
    "codigo": "2105016",
    "nome": "SONDAS RECTAIS -RECTAL TUBE SIZE 28",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_053",
    "codigo": "1116015",
    "nome": "SORO 100 ML - SODIUM CHLORIDE 0.9% IV SOL INJ VIAFLO 100ML - IE1307",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_054",
    "codigo": "1116016",
    "nome": "SORO 1000ML - SODIUM CHLORIDE 0.9% VIAFLO 1000ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_055",
    "codigo": "2115006",
    "nome": "SPRAY DESINFECTANTE - ANTIGONE SPRAY 500ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_056",
    "codigo": "2207028",
    "nome": "SPRAY FIXADOR BAAF'S - CITO-FIX 200ML",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_057",
    "codigo": "2106047",
    "nome": "TAMPAS VERMELHAS - LUER LOCK M/F STOPPER COMBI (100PCS)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_058",
    "codigo": "7059004",
    "nome": "TAMPÕES OUVIDOS RM - EAR PLUGS ( PAIR) -( BOX= 200 PAIRS)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_059",
    "codigo": "2115007",
    "nome": "TOALHITAS DESINFECTANTES - ANTIGONE WIPES 200 WIPES",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_060",
    "codigo": "2111001",
    "nome": "TOCAS - BLUE DISPOSABLE SURGICAL CAP (PACK=100 UN)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "cx.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_061",
    "codigo": "2106043",
    "nome": "TORNEIRAS 3 VIAS - INFU-LINE 3 WAY STOPCOCK MLL 3201 WHIHE (50 PCS)",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_062",
    "codigo": "2106065",
    "nome": "TORNEIRAS 3 VIAS COM PROLONGAMENTO - INFU-LINE 3 WAY STOPCOCK WHIITE WITH EXTENSION 10CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_063",
    "codigo": "2102047",
    "nome": "INFO VALVE - REFLUX B BRAUN",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_064",
    "codigo": "2111534",
    "nome": "PROTECTORES DE HEADPHONES TNT",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_065",
    "codigo": "2101079",
    "nome": "SUCTION CONNECTING TUBE 300CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_066",
    "codigo": "2111030",
    "nome": "PROMAG BIOPSY NEEDLE 18GX20CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_067",
    "codigo": "2111020",
    "nome": "PRO-MAG BIOPSY NEEDLE 14GA X 10CM",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_068",
    "codigo": "11967",
    "nome": "Cloredex - Spray Baff",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_069",
    "codigo": "2208054",
    "nome": "Frascos de Urina",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_070",
    "codigo": "2115030",
    "nome": "HEXIRUB - ANTIMICROBIAL",
    "seccao": "MATERIAIS DE CONSUMO CLÍNICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_071",
    "codigo": "2309012",
    "nome": "KIT SERINGAS INJECTOR RM - DISPOSABLE MRI KIT FOR 65/115 MR INJECTOR SYSTEM",
    "seccao": "MATERIAL INJECTOR AUTOMÁTICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_072",
    "codigo": "2309011",
    "nome": "KIT SERINGAS INJECTOR TAC - STERILE DISPOSABLE SYRINGE -SDS-CTP-SPK - MEDRAD",
    "seccao": "MATERIAL INJECTOR AUTOMÁTICO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_073",
    "codigo": "2309008",
    "nome": "PROLONGAMENTO ESPIRAL INJECTOR TAC - LOW PRESSURE CONNECTOR TUBING - SSS-LP-60T - MEDRAD",
    "seccao": "MATERIAL INJECTOR AUTOMÁTICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_074",
    "codigo": "2309007",
    "nome": "PROLONGAMNETO INJECTOR TAC - DUAL CHECK VALVE TRANSFER SET - CVTS - MEDRAD",
    "seccao": "MATERIAL INJECTOR AUTOMÁTICO",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_075",
    "codigo": "4141019",
    "nome": "TINTEIRO AMARELO - EPSON INK CARTRIGE YELLOW - PJIC5-Y",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_076",
    "codigo": "4141016",
    "nome": "TINTEIRO AZUL - EPSON INK CARTRIGE CYAN - PJIC1-C",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_077",
    "codigo": "4141015",
    "nome": "TINTEIRO AZUL CLARO - EPSON INK CARTRIGE LIGHT CYAN - PJIC2-LC",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_078",
    "codigo": "4141018",
    "nome": "TINTEIRO MANGENTA - EPSON INK CARTRIGE MANGENTA - PJIC4-M",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_079",
    "codigo": "4141017",
    "nome": "TINTEIRO MANGENTA CLARO - EPSON INK CARTRIGE LIGHT MANGENTA - PJIC3-LM",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_080",
    "codigo": "4141020",
    "nome": "TINTEIRO PRETO - EPSON INK CARTRIGE BLACK - PJIC6-K",
    "seccao": "TINTEIROS EPSON",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_081",
    "codigo": "1124001",
    "nome": "ADRENALINA - ADRENALINA (EPINEFRINA) 1MG/ML IM/IV/SC/IC INJ AMP 1ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_082",
    "codigo": "1116026",
    "nome": "ÁGUA BIDESTILADA - AGUA BIDESTILADA ESTERIL (WFI) AMP 10ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_083",
    "codigo": "1116030",
    "nome": "ALCÓOL - ALCOOL SANITARIO 70% 250ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_084",
    "codigo": "1126223",
    "nome": "ALPRAZOLAM / XANAX - ALPRAZOLAM 0.25MG COMP",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_085",
    "codigo": "1126017",
    "nome": "ATROPINA - ATROPINA 1MG/ML IM/IV/SC AMP 1ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_086",
    "codigo": "1129065",
    "nome": "BISOPROLOL / CONCORD - BISOPROLOL 5MG COMP - CONCOR",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "rolo",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_087",
    "codigo": "1126121",
    "nome": "BUSCOPAN - BUTILESCOPOLAMINA 20MG/ML SOL. INJ. (BUSCOPAN)",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_088",
    "codigo": "1129073",
    "nome": "CAPTOPRIL - CAPTOPRIL 25MG COMP",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_089",
    "codigo": "1109010",
    "nome": "CONTRASTE RM - GADOTERATO MEGLUMINA 279.32MG/ML IV SOL INJ FR 20ML - DOTAREM / CLARISCAN",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_090",
    "codigo": "1109003",
    "nome": "CONTRASTE TAC 300 - IOHEXOL 300MG I/ML 100ML=30G IODO 1X100ML SOL. INJECTAVEL OMNIPAQUE 300",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_091",
    "codigo": "1109002",
    "nome": "CONTRASTE TAC 350 - IOHEXOL 350MG I/ML 100ML=35G IODO 1X100ML SOL. INJECTAVEL OMNIPAQUE 350",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_092",
    "codigo": "10054060",
    "nome": "CONTRASTE TAC 370 - ULTRAVIST 370",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_093",
    "codigo": "1126101",
    "nome": "FLUMAZENILO - FLUMAZENILO 0.1MG/ML IV AMP 5ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_094",
    "codigo": "1123016",
    "nome": "HIDROCORTISONA - HIDROCORTISONA 100MG IM/IV AMP",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_095",
    "codigo": "1101005",
    "nome": "HIRUDOID - HEPARINOIDE 3MG/G CREME 40G - HIRUDOID",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_096",
    "codigo": "1126180",
    "nome": "LIDOCAÍNA GEL - LIDOCAINA 20MG/G GEL 30G - LIDONOSTRUM / ESRACAIN",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_097",
    "codigo": "1126002",
    "nome": "LIDOCAINA INJECTÁVEL - LIDOCAINA IV/SC 2% AMP 20ML - LIDOJECT",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_098",
    "codigo": "1126173",
    "nome": "MIDAZOLAM - MIDAZOLAM 15MG/3ML IM/IV/RETAL AMP 3ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_099",
    "codigo": "1129135",
    "nome": "NITROMINT - NITROGLICERINA 0.5MG COMP - NITROMINT",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_100",
    "codigo": "1124004",
    "nome": "PROMETAZINA - PROMETAZINA 50MG/2ML IM AMP 2ML - FENERGAN",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_101",
    "codigo": "1126065",
    "nome": "PROPOFOL - PROPOFOL 1% IV EMULS INJ AMP 20ML",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_102",
    "codigo": "1129046",
    "nome": "PROPRANOLOL / INDERAL - PROPRANOLOL 10MG COMP - INDERAL",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_103",
    "codigo": "1201013",
    "nome": "PAPAVERINA",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_104",
    "codigo": "1126115",
    "nome": "DIAZEPAM",
    "seccao": "FARMÁCIA",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_105",
    "codigo": "4442069",
    "nome": "AGRAFADOR - STAPLER SAX 359",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_106",
    "codigo": "4442066",
    "nome": "AGRÁFOS - STAPLES 26/6",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_107",
    "codigo": "4442080",
    "nome": "CAIXOTE DO LIXO - OFFICE BIN",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_108",
    "codigo": "4442002",
    "nome": "CANETA AZUL - BLUE PEN",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_109",
    "codigo": "4442001",
    "nome": "CANETA PRETA - BLACK PEN",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_110",
    "codigo": "4442003",
    "nome": "CANETA VERMELHA - RED PEN",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_111",
    "codigo": "4442063",
    "nome": "CLIPS - PAPER CLIPS #5",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_112",
    "codigo": "4442052",
    "nome": "COLA UHU - UHU GLUE 8GR.",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_113",
    "codigo": "4442036",
    "nome": "DOSSIER - BINDER 8CM DIFF COLORS",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_114",
    "codigo": "4442055",
    "nome": "FITA-COLA - ELLOTAPE (FOR DISPENSER)",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_115",
    "codigo": "4442075",
    "nome": "LÁPIS - PENCIL WITH ERASER",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_116",
    "codigo": "4442005",
    "nome": "MARCADOR AZUL PERMANENTE - BLUE PERMANENT MARKER",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_117",
    "codigo": "4442004",
    "nome": "MARCADOR PRETO PERMANENTE - BLACK PERMANENT MARKER",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_118",
    "codigo": "4442048",
    "nome": "MICAS TRANSPARENTES - TRANSPARENT SLEEVES-POUCHE (100 UN)",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_119",
    "codigo": "4442038",
    "nome": "POST- IT - BLOCO POST IT STICK 125X75MM",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_120",
    "codigo": "4442027",
    "nome": "SEPARADORES DOSSIER - DIVIDER SET 1-12",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_121",
    "codigo": "4442028",
    "nome": "SEPARADORES DOSSIER- DIVIDER SET 1-31",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_122",
    "codigo": "4442054",
    "nome": "SUPER COLA - SUPER GLUE 3SEC",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_123",
    "codigo": "4442072",
    "nome": "SUPORTE FITA-COLA - DESK TAPE DISPENSER",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_124",
    "codigo": "4442062",
    "nome": "TESOURA - OFFICE SCISSORS",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "un.",
    "minRM": 0,
    "minPiso6": 0
  },
  {
    "id": "item_125",
    "codigo": "4442204",
    "nome": "SACOS DE GELO",
    "seccao": "MATERIAL ESCRITÓRIO",
    "unidadeMedida": "fr.",
    "minRM": 0,
    "minPiso6": 0
  }
];

  let ctxUser = null;
  let catalogoState = [];
  let contagensPorArmazem = { RM: {}, "Piso 6": {} };
  let encomendasList = [];
  let armazemAtivo = "RM";
  let subtabMaterial = "contagem";
  let filtroSeccao = "TODAS";
  let pesquisaTexto = "";
  let unsubCatalogo = null;
  let unsubContagens = null;
  let unsubEncomendas = null;

  function esc(v) {
    return String(v ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    const partes = dataStr.split("-");
    if (partes.length !== 3) return null;
    const alvo = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return Math.round((alvo - hoje) / 86400000);
  }

  function getMinimoArmazem(item, armazem) {
    if (armazem === "RM") return Number(item.minRM ?? item.stockMinimo_RM ?? 0) || 0;
    return Number(item.minPiso6 ?? item.stockMinimo_Piso6 ?? 0) || 0;
  }

  function getContagemItem(armazem, itemId) {
    return (contagensPorArmazem[armazem] && contagensPorArmazem[armazem][itemId]) || {
      qtd: 0,
      validade: "",
      lote: "",
      atualizadoEm: null,
      submetidoPor: ""
    };
  }

  function renderShell(container) {
    const isGestao = Boolean(ctxUser?.isAdmin);
    container.innerHTML = `
      <div class="section-title"><span class="material-symbols-rounded">inventory_2</span> Gestão de Material (RM & Piso 6)</div>

      <div class="toggle-container" style="margin-bottom:10px;">
        <button type="button" class="btn-toggle ${armazemAtivo === "RM" ? "active" : "inactive"}" data-mat-arm="RM">Armazém RM</button>
        <button type="button" class="btn-toggle ${armazemAtivo === "Piso 6" ? "active" : "inactive"}" data-mat-arm="Piso 6">Armazém Piso 6</button>
      </div>

      <div class="filter-container" style="margin-bottom:12px;">
        <button type="button" class="btn-filter ${subtabMaterial === "contagem" ? "active" : ""}" data-mat-sub="contagem" style="${subtabMaterial === "contagem" ? "background:var(--primary);color:#fff;border-color:var(--primary);" : ""}"><span class="material-symbols-rounded">fact_check</span> Contagem & Validades</button>
        <button type="button" class="btn-filter ${subtabMaterial === "encomendas" ? "active" : ""}" data-mat-sub="encomendas" style="${subtabMaterial === "encomendas" ? "background:var(--primary);color:#fff;border-color:var(--primary);" : ""}"><span class="material-symbols-rounded">local_shipping</span> Encomendas & Receção</button>
        <button type="button" class="btn-filter ${subtabMaterial === "reporte" ? "active" : ""}" data-mat-sub="reporte" style="${subtabMaterial === "reporte" ? "background:var(--primary);color:#fff;border-color:var(--primary);" : ""}"><span class="material-symbols-rounded">summarize</span> Reporte 2.ª Feira</button>
        ${isGestao ? `<button type="button" class="btn-filter ${subtabMaterial === "minimos" ? "active" : ""}" data-mat-sub="minimos" style="${subtabMaterial === "minimos" ? "background:var(--primary);color:#fff;border-color:var(--primary);" : ""}"><span class="material-symbols-rounded">tune</span> Valores Mínimos</button>` : ""}
      </div>

      <div id="mat-view-contagem"></div>
      <div id="mat-view-encomendas" class="hidden"></div>
      <div id="mat-view-reporte" class="hidden"></div>
      <div id="mat-view-minimos" class="hidden"></div>
    `;

    container.querySelectorAll("[data-mat-arm]").forEach(btn => {
      btn.addEventListener("click", () => {
        armazemAtivo = btn.dataset.matArm;
        renderShell(container);
        renderAllViews();
      });
    });

    container.querySelectorAll("[data-mat-sub]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.matSub;
        if (target === "minimos" && !ctxUser?.isAdmin) return;
        subtabMaterial = target;
        renderShell(container);
        renderAllViews();
      });
    });
  }

  function renderAllViews() {
    const isGestao = Boolean(ctxUser?.isAdmin);
    document.getElementById("mat-view-contagem")?.classList.toggle("hidden", subtabMaterial !== "contagem");
    document.getElementById("mat-view-encomendas")?.classList.toggle("hidden", subtabMaterial !== "encomendas");
    document.getElementById("mat-view-reporte")?.classList.toggle("hidden", subtabMaterial !== "reporte");
    const minView = document.getElementById("mat-view-minimos");
    if (minView) minView.classList.toggle("hidden", !isGestao || subtabMaterial !== "minimos");

    if (subtabMaterial === "contagem") renderContagemView();
    if (subtabMaterial === "encomendas") renderEncomendasView();
    if (subtabMaterial === "reporte") renderReporteView();
    if (subtabMaterial === "minimos" && isGestao) renderMinimosView();
  }

  function getSeccoes() {
    const set = new Set(catalogoState.map(i => i.seccao || "Geral"));
    return ["TODAS", ...Array.from(set)];
  }

  function renderContagemView() {
    const host = document.getElementById("mat-view-contagem");
    if (!host) return;
    const semanaAtual = getSemanaId();
    const mapaArm = contagensPorArmazem[armazemAtivo] || {};
    const itensContados = catalogoState.filter(i => (mapaArm[i.id]?.qtd ?? 0) > 0 || mapaArm[i.id]?.validade).length;
    const alertasVal = catalogoState.filter(i => {
      const d = diasAteValidade(mapaArm[i.id]?.validade);
      return d !== null && d <= DIAS_ALERTA_VALIDADE;
    }).length;

    const seccoes = getSeccoes();
    const filtrados = catalogoState.filter(i => {
      const okSec = filtroSeccao === "TODAS" || i.seccao === filtroSeccao;
      const q = pesquisaTexto.trim().toLowerCase();
      const okTxt = !q || i.nome.toLowerCase().includes(q) || String(i.codigo).toLowerCase().includes(q);
      return okSec && okTxt;
    });

    host.innerHTML = `
      <div class="form-card" style="padding:14px;">
        <div class="stats-grid-3" style="margin-bottom:10px;">
          <div class="stat-box"><div class="stat-num-sm">${esc(armazemAtivo)}</div><div class="stat-lbl">Armazém</div></div>
          <div class="stat-box"><div class="stat-num-sm">${itensContados}/${catalogoState.length}</div><div class="stat-lbl">Contados (${semanaAtual})</div></div>
          <div class="stat-box"><div class="stat-num-sm" style="color:${alertasVal > 0 ? "#e74c3c" : "var(--primary)"};">${alertasVal}</div><div class="stat-lbl">Validade ≤${DIAS_ALERTA_VALIDADE}d</div></div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 180px; gap:8px; margin-bottom:8px;">
          <input type="text" id="mat-pesquisa" value="${esc(pesquisaTexto)}" placeholder="Pesquisar por código ou consumível..." style="margin-bottom:0;">
          <select id="mat-seccao" style="margin-bottom:0;">
            ${seccoes.map(s => `<option value="${esc(s)}" ${s === filtroSeccao ? "selected" : ""}>${esc(s)}</option>`).join("")}
          </select>
        </div>
        <button type="button" class="btn-main" id="btn-submeter-contagem" style="margin-top:4px; padding:11px; font-size:13px;">
          <span class="material-symbols-rounded" style="font-size:18px;">cloud_upload</span> Submeter Contagem Semanal (${esc(armazemAtivo)})
        </button>
      </div>

      <div id="mat-lista-contagem">
        ${filtrados.map(item => {
          const c = getContagemItem(armazemAtivo, item.id);
          const min = getMinimoArmazem(item, armazemAtivo);
          const dias = diasAteValidade(c.validade);
          let valBadge = "";
          if (dias !== null) {
            if (dias < 0) valBadge = `<span class="status-badge status-reprovado">VENCIDO (${Math.abs(dias)}d)</span>`;
            else if (dias <= DIAS_ALERTA_VALIDADE) valBadge = `<span class="status-badge status-pendente">EXPIRA EM ${dias}d</span>`;
          }
          const abaixoMin = min > 0 && Number(c.qtd || 0) < min;
          return `
            <div class="card" style="border-left-color:${dias !== null && dias < 0 ? "#e74c3c" : (abaixoMin ? "#f59e0b" : "var(--primary)")}; padding:12px;">
              <div class="pedido-header" style="justify-content:space-between; margin-bottom:6px;">
                <span><span style="color:var(--text-muted); font-size:11px;">[${esc(item.codigo)}]</span> <strong>${esc(item.nome)}</strong></span>
                <span style="display:flex; gap:6px; align-items:center;">${valBadge}<span class="status-badge" style="background:var(--bg); color:var(--text-muted); border:1px solid var(--border);">Mín: ${min}</span></span>
              </div>
              <div style="display:grid; grid-template-columns:100px 1fr 1fr; gap:8px; align-items:center;">
                <div>
                  <label style="font-size:10px; color:var(--text-muted); font-weight:700;">Qtd (${esc(item.unidadeMedida || "un.")})</label>
                  <input type="number" min="0" value="${Number(c.qtd || 0)}" data-item-id="${esc(item.id)}" data-campo="qtd" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
                </div>
                <div>
                  <label style="font-size:10px; color:var(--text-muted); font-weight:700;">Validade</label>
                  <input type="date" value="${esc(c.validade || "")}" data-item-id="${esc(item.id)}" data-campo="validade" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
                </div>
                <div>
                  <label style="font-size:10px; color:var(--text-muted); font-weight:700;">Lote (opcional)</label>
                  <input type="text" value="${esc(c.lote || "")}" data-item-id="${esc(item.id)}" data-campo="lote" placeholder="Lote" style="width:100%; padding:8px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    document.getElementById("mat-pesquisa")?.addEventListener("input", (e) => {
      pesquisaTexto = e.target.value;
      renderContagemView();
    });
    document.getElementById("mat-seccao")?.addEventListener("change", (e) => {
      filtroSeccao = e.target.value;
      renderContagemView();
    });

    host.querySelectorAll("[data-item-id]").forEach(inp => {
      inp.addEventListener("change", () => {
        const id = inp.dataset.itemId;
        const campo = inp.dataset.campo;
        const atual = { ...getContagemItem(armazemAtivo, id) };
        if (campo === "qtd") atual.qtd = Math.max(0, Number(inp.value) || 0);
        else atual[campo] = inp.value;
        contagensPorArmazem[armazemAtivo][id] = atual;
      });
    });

    document.getElementById("btn-submeter-contagem")?.addEventListener("click", submeterContagemSemanal);
  }

  async function submeterContagemSemanal() {
    const { db, doc, setDoc, addDoc, collection, serverTimestamp, enviarNtfy } = window.MeuTurnoCtx || {};
    if (!db || !ctxUser) return;
    const semanaId = getSemanaId();
    const mapa = contagensPorArmazem[armazemAtivo] || {};
    const autor = ctxUser.nomePerfil || ctxUser.user.email.split("@")[0];

    const itensPayload = catalogoState.map(item => {
      const c = mapa[item.id] || {};
      return {
        id: item.id,
        codigo: item.codigo,
        nome: item.nome,
        seccao: item.seccao,
        qtd: Number(c.qtd || 0),
        validade: c.validade || "",
        lote: c.lote || ""
      };
    });

    const comValidadeProxima = itensPayload.filter(i => {
      const d = diasAteValidade(i.validade);
      return d !== null && d <= DIAS_ALERTA_VALIDADE;
    }).length;

    await setDoc(doc(db, "Contagens_Material", `${semanaId}_${armazemAtivo.replace(/\s+/g, "_")}`), {
      semanaId,
      armazem: armazemAtivo,
      submetidoPor: autor,
      uid: ctxUser.user.uid,
      itens: itensPayload,
      totalItens: itensPayload.length,
      alertasValidade: comValidadeProxima,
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

    if (typeof enviarNtfy === "function") {
      enviarNtfy(
        "aliva-meuturno-gestao",
        `Contagem Material (${armazemAtivo})`,
        `Semana ${semanaId} submetida por ${autor}. Alertas validade ≤${DIAS_ALERTA_VALIDADE}d: ${comValidadeProxima}`,
        comValidadeProxima > 0 ? 4 : 3,
        ["package"]
      );
    }

    alert(`Contagem semanal do Armazém ${armazemAtivo} (${semanaId}) submetida com sucesso!`);
  }

  function calcularListaNecessidades() {
    const linhas = [];
    for (const arm of ARMAZENS) {
      const mapa = contagensPorArmazem[arm] || {};
      for (const item of catalogoState) {
        const min = getMinimoArmazem(item, arm);
        const c = mapa[item.id] || {};
        const dias = diasAteValidade(c.validade);
        const vencido = dias !== null && dias < 0;
        const qtdUtil = vencido ? 0 : Number(c.qtd || 0);
        const necessidade = Math.max(0, min - qtdUtil);
        if (necessidade > 0 || (dias !== null && dias <= DIAS_ALERTA_VALIDADE)) {
          linhas.push({
            id: item.id,
            codigo: item.codigo,
            nome: item.nome,
            seccao: item.seccao,
            armazem: arm,
            qtdContada: Number(c.qtd || 0),
            qtdUtil,
            minimo: min,
            necessidade,
            validade: c.validade || "",
            diasValidade: dias,
            vencido
          });
        }
      }
    }
    return linhas;
  }

  function renderReporteView() {
    const host = document.getElementById("mat-view-reporte");
    if (!host) return;
    const isGestao = Boolean(ctxUser?.isAdmin);
    const necessidades = calcularListaNecessidades().filter(l => l.necessidade > 0);
    const alertasVal = calcularListaNecessidades().filter(l => l.diasValidade !== null && l.diasValidade <= DIAS_ALERTA_VALIDADE);
    const semanaId = getSemanaId();

    host.innerHTML = `
      <div class="form-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <div style="font-weight:800; color:var(--primary); font-size:15px;">Reporte Semanal & Lista de Necessidades (${esc(semanaId)})</div>
            <div style="font-size:12px; color:var(--text-muted);">Consolidado RM + Piso 6 · Alerta de validade ≤ ${DIAS_ALERTA_VALIDADE} dias (lotes vencidos contam como 0 útil)</div>
          </div>
          <button type="button" class="btn-main" id="btn-export-necessidades" style="width:auto; margin:0; padding:9px 14px; font-size:12px;">
            <span class="material-symbols-rounded" style="font-size:16px;">download</span> Exportar .xlsx
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-box"><div class="stat-num">${necessidades.length}</div><div class="stat-lbl">Itens Abaixo do Mínimo</div></div>
          <div class="stat-box"><div class="stat-num" style="color:#e74c3c;">${alertasVal.length}</div><div class="stat-lbl">Validade Crítica / Vencida</div></div>
        </div>

        ${isGestao ? `
          <div style="border-top:1px solid var(--border); padding-top:12px; margin-top:8px;">
            <div class="form-label"><span class="material-symbols-rounded">edit_note</span> Gestão: Definir Quantidade Pedida & Emitir Encomenda</div>
            <div style="display:grid; grid-template-columns:160px 1fr; gap:8px; margin-bottom:10px;">
              <select id="rep-armazem" style="margin-bottom:0;">
                <option value="TODOS">Consolidado (RM + Piso 6)</option>
                <option value="RM">Apenas RM</option>
                <option value="Piso 6">Apenas Piso 6</option>
              </select>
              <input type="text" id="rep-ref-pedido" placeholder="Ref. / Nota da encomenda (ex.: Pedido 2.ª feira compras)">
            </div>
            <div id="rep-lista-pedido" style="max-height:320px; overflow-y:auto; border:1px solid var(--border); border-radius:10px; padding:8px; background:var(--bg);">
              ${necessidades.length === 0 ? `<div class="empty-state" style="padding:16px;">Sem necessidades calculadas (verifique Valores Mínimos em Gestão).</div>` : necessidades.map((n, idx) => `
                <div style="display:grid; grid-template-columns:1fr 78px 92px; gap:8px; align-items:center; padding:8px; border-bottom:1px solid var(--border); background:var(--surface); border-radius:8px; margin-bottom:6px;">
                  <div>
                    <strong style="font-size:12px;">[${esc(n.armazem)}] ${esc(n.nome)}</strong><br>
                    <span style="font-size:11px; color:var(--text-muted);">Útil: ${n.qtdUtil} · Mín: ${n.minimo} · Sugerido: ${n.necessidade}</span>
                  </div>
                  <div>
                    <label style="font-size:10px; color:var(--text-muted);">Pedir</label>
                    <input type="number" min="0" value="${n.necessidade}" data-rep-idx="${idx}" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
                  </div>
                  <div style="text-align:right; font-size:11px; color:var(--text-muted);">${esc(n.codigo)}</div>
                </div>
              `).join("")}
            </div>
            <button type="button" class="btn-main" id="btn-emitir-encomenda" style="margin-top:10px;">
              <span class="material-symbols-rounded" style="font-size:18px;">send</span> Registar Lista Pedida para Validação das Assistentes
            </button>
          </div>
        ` : `<div style="font-size:12px; color:var(--text-muted);">Apenas a Gestão pode definir as quantidades finais pedidas e emitir a encomenda para validação.</div>`}
      </div>

      <div class="section-title"><span class="material-symbols-rounded">warning</span> Alertas de Validade (≤ ${DIAS_ALERTA_VALIDADE} dias)</div>
      ${alertasVal.length === 0 ? `<div class="empty-state"><span class="material-symbols-rounded">verified</span>Sem lotes próximos da validade.</div>` : alertasVal.map(a => `
        <div class="card" style="border-left-color:${a.vencido ? "#e74c3c" : "#f59e0b"}; padding:12px;">
          <div class="pedido-header" style="justify-content:space-between;">
            <span>[${esc(a.armazem)}] ${esc(a.nome)}</span>
            <span class="status-badge ${a.vencido ? "status-reprovado" : "status-pendente"}">${a.vencido ? "VENCIDO" : `EXPIRA EM ${a.diasValidade}d`}</span>
          </div>
          <div class="pedido-corpo" style="font-size:12px;">Validade: <strong>${esc(a.validade)}</strong> · Qtd: <strong>${a.qtdContada}</strong></div>
        </div>
      `).join("")}
    `;

    document.getElementById("btn-export-necessidades")?.addEventListener("click", () => {
      if (typeof XLSX === "undefined") return alert("Biblioteca XLSX não carregada.");
      const rows = calcularListaNecessidades().map(r => ({
        "Semana": semanaId, "Armazém": r.armazem, "Código": r.codigo, "Consumível": r.nome,
        "Secção": r.seccao, "Qtd Contada": r.qtdContada, "Qtd Útil": r.qtdUtil,
        "Valor Mínimo": r.minimo, "Necessidade Calculada": r.necessidade, "Validade": r.validade
      }));
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Necessidades");
      XLSX.writeFile(wb, `Necessidades_Material_${semanaId}.xlsx`);
    });

    document.getElementById("btn-emitir-encomenda")?.addEventListener("click", async () => {
      if (!ctxUser?.isAdmin) return;
      const { db, collection, addDoc, serverTimestamp, enviarNtfy } = window.MeuTurnoCtx || {};
      const filtroArm = document.getElementById("rep-armazem")?.value || "TODOS";
      const refNota = document.getElementById("rep-ref-pedido")?.value.trim() || "";
      const inputs = host.querySelectorAll("[data-rep-idx]");
      const itensPedidos = [];

      inputs.forEach(inp => {
        const idx = Number(inp.dataset.repIdx);
        const base = necessidades[idx];
        const qtdPedida = Math.max(0, Number(inp.value) || 0);
        if (!base || qtdPedida <= 0) return;
        if (filtroArm !== "TODOS" && base.armazem !== filtroArm) return;
        itensPedidos.push({
          id: base.id,
          codigo: base.codigo,
          nome: base.nome,
          seccao: base.seccao,
          armazem: base.armazem,
          qtdMinima: base.minimo,
          qtdNecessariaCalc: base.necessidade,
          qtdPedida,
          qtdEntregue: 0,
          validadeRececao: "",
          loteRececao: "",
          validadoPor: "",
          validadoEm: null,
          estadoItem: "aguardando"
        });
      });

      if (itensPedidos.length === 0) return alert("Indica pelo menos 1 item com quantidade pedida > 0.");

      await addDoc(collection(db, "Encomendas_Material"), {
        semanaId,
        armazemEscopo: filtroArm,
        notaGestao: refNota,
        criadoPor: ctxUser.nomePerfil || ctxUser.user.email.split("@")[0],
        estado: "aguardando_entrega",
        itens: itensPedidos,
        createdAt: serverTimestamp()
      });

      if (typeof enviarNtfy === "function") {
        enviarNtfy(
          "aliva-meuturno-gestao",
          `Encomenda Emitida (${semanaId})`,
          `${itensPedidos.length} artigo(s) registados para validação das assistentes.${refNota ? "\nNota: " + refNota : ""}`,
          3,
          ["local_shipping"]
        );
      }

      alert("Encomenda registada! As assistentes já podem validar a chegada e quantidade entregue em 'Encomendas & Receção'.");
      subtabMaterial = "encomendas";
      renderShell(document.getElementById("tab-material"));
      renderAllViews();
    });
  }

  function renderEncomendasView() {
    const host = document.getElementById("mat-view-encomendas");
    if (!host) return;
    const isGestao = Boolean(ctxUser?.isAdmin);

    if (encomendasList.length === 0) {
      host.innerHTML = `<div class="empty-state"><span class="material-symbols-rounded">local_shipping</span>Sem encomendas registadas para validação.</div>`;
      return;
    }

    host.innerHTML = encomendasList.map(enc => {
      const itens = enc.itens || [];
      const validados = itens.filter(i => i.estadoItem === "validado" || i.estadoItem === "parcial").length;
      const badgeCls = enc.estado === "concluida" ? "status-aprovado" : "status-pendente";
      return `
        <div class="card" style="border-left-color:${enc.estado === "concluida" ? "var(--primary)" : "#f59e0b"};">
          <div class="pedido-header" style="justify-content:space-between;">
            <span><span class="material-symbols-rounded">local_shipping</span> Semana ${esc(enc.semanaId)} · Âmbito: ${esc(enc.armazemEscopo || "TODOS")}</span>
            <span class="status-badge ${badgeCls}">${esc((enc.estado || "aguardando_entrega").toUpperCase())}</span>
          </div>
          ${enc.notaGestao ? `<div class="pedido-obs"><span>Nota Gestão: ${esc(enc.notaGestao)}</span></div>` : ""}
          <div style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">Validados: <strong>${validados}/${itens.length}</strong> · Emitido por: ${esc(enc.criadoPor || "")}</div>

          ${itens.map((it, iIdx) => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:10px; margin-bottom:8px; background:var(--bg);">
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <strong style="font-size:12px;">[${esc(it.armazem)}] ${esc(it.nome)}</strong>
                <span class="status-badge ${it.estadoItem === "validado" ? "status-aprovado" : (it.estadoItem === "parcial" ? "status-pendente" : "status-reprovado")}">
                  Pedido: ${Number(it.qtdPedida || 0)} · Entregue: ${Number(it.qtdEntregue || 0)}
                </span>
              </div>
              <div style="display:grid; grid-template-columns:1fr 1fr 1fr auto; gap:6px; align-items:end;">
                <div>
                  <label style="font-size:10px; color:var(--text-muted);">Qtd Entregue</label>
                  <input type="number" min="0" value="${Number(it.qtdEntregue || 0)}" id="ent-qtd-${enc.id}-${iIdx}" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--surface); color:var(--text-main);">
                </div>
                <div>
                  <label style="font-size:10px; color:var(--text-muted);">Validade Lote</label>
                  <input type="date" value="${esc(it.validadeRececao || "")}" id="ent-val-${enc.id}-${iIdx}" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--surface); color:var(--text-main);">
                </div>
                <div>
                  <label style="font-size:10px; color:var(--text-muted);">Lote</label>
                  <input type="text" value="${esc(it.loteRececao || "")}" id="ent-lote-${enc.id}-${iIdx}" placeholder="Lote" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--surface); color:var(--text-main);">
                </div>
                <button type="button" class="aviso-item-btn" onclick="window.__matValidarItem('${enc.id}', ${iIdx})">
                  <span class="material-symbols-rounded" style="font-size:16px;">check_circle</span> Validar
                </button>
              </div>
              ${it.validadoPor ? `<div style="font-size:10px; color:var(--text-muted); margin-top:4px;">Validado por ${esc(it.validadoPor)}</div>` : ""}
            </div>
          `).join("")}

          ${isGestao && enc.estado !== "concluida" ? `
            <button type="button" class="btn-main" style="padding:9px; font-size:12px;" onclick="window.__matFecharEncomenda('${enc.id}')">Marcar Encomenda Como Concluída</button>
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
    const autor = ctxUser.nomePerfil || ctxUser.user.email.split("@")[0];

    const itensAtualizados = (enc.itens || []).map((it, idx) => {
      if (idx !== iIdx) return it;
      const pedido = Number(it.qtdPedida || 0);
      const estadoItem = qtdEnt >= pedido && pedido > 0 ? "validado" : "parcial";
      return { ...it, qtdEntregue: qtdEnt, validadeRececao: valLote, loteRececao: lote, validadoPor: autor, validadoEm: new Date().toISOString(), estadoItem };
    });

    const itemValidado = itensAtualizados[iIdx];
    const todosValidados = itensAtualizados.every(i => i.estadoItem === "validado");

    await updateDoc(doc(db, "Encomendas_Material", encId), {
      itens: itensAtualizados,
      estado: todosValidados ? "concluida" : "em_rececao"
    });

    // Atualiza stock atual do armazém com a entrega validada
    if (itemValidado && qtdEnt > 0) {
      const arm = itemValidado.armazem === "Piso 6" ? "Piso 6" : "RM";
      const atualCont = getContagemItem(arm, itemValidado.id);
      const novoQtd = Number(atualCont.qtd || 0) + qtdEnt;
      const novaVal = valLote || atualCont.validade || "";
      contagensPorArmazem[arm][itemValidado.id] = { ...atualCont, qtd: novoQtd, validade: novaVal, lote: lote || atualCont.lote || "" };
      await setDoc(doc(db, "Contagens_Material", `${getSemanaId()}_${arm.replace(/\s+/g, "_")}`), {
        armazem: arm,
        semanaId: getSemanaId(),
        atualizadoEm: serverTimestamp()
      }, { merge: true });
    }

    if (itemValidado && Number(itemValidado.qtdEntregue || 0) < Number(itemValidado.qtdPedida || 0) && typeof enviarNtfy === "function") {
      enviarNtfy(
        "aliva-meuturno-gestao",
        `Entrega Parcial (${itemValidado.armazem})`,
        `${itemValidado.nome}: entregue ${itemValidado.qtdEntregue}/${itemValidado.qtdPedida} (validado por ${autor})`,
        3,
        ["warning"]
      );
    }
  };

  window.__matFecharEncomenda = async (encId) => {
    if (!ctxUser?.isAdmin) return;
    const { db, doc, updateDoc } = window.MeuTurnoCtx || {};
    await updateDoc(doc(db, "Encomendas_Material", encId), { estado: "concluida" });
  };

  function renderMinimosView() {
    const host = document.getElementById("mat-view-minimos");
    if (!host || !ctxUser?.isAdmin) return;
    const q = pesquisaTexto.trim().toLowerCase();
    const filtrados = catalogoState.filter(i => !q || i.nome.toLowerCase().includes(q) || String(i.codigo).toLowerCase().includes(q));

    host.innerHTML = `
      <div class="form-card" style="padding:14px;">
        <div class="form-label"><span class="material-symbols-rounded">admin_panel_settings</span> Valores Mínimos por Armazém (Exclusivo Gestão)</div>
        <input type="text" id="min-pesquisa" value="${esc(pesquisaTexto)}" placeholder="Filtrar consumível...">
        <div style="max-height:460px; overflow-y:auto;">
          ${filtrados.map(item => `
            <div style="display:grid; grid-template-columns:1fr 84px 84px auto; gap:8px; align-items:center; padding:8px; border-bottom:1px solid var(--border);">
              <div>
                <strong style="font-size:12px;">[${esc(item.codigo)}] ${esc(item.nome)}</strong><br>
                <span style="font-size:10px; color:var(--text-muted);">${esc(item.seccao)}</span>
              </div>
              <div>
                <label style="font-size:10px; color:var(--text-muted);">Mín RM</label>
                <input type="number" min="0" value="${getMinimoArmazem(item, "RM")}" id="min-rm-${esc(item.id)}" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
              </div>
              <div>
                <label style="font-size:10px; color:var(--text-muted);">Mín Piso 6</label>
                <input type="number" min="0" value="${getMinimoArmazem(item, "Piso 6")}" id="min-p6-${esc(item.id)}" style="width:100%; padding:6px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text-main);">
              </div>
              <button type="button" class="aviso-item-btn" onclick="window.__matGuardarMin('${esc(item.id)}')">Guardar</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    document.getElementById("min-pesquisa")?.addEventListener("input", (e) => {
      pesquisaTexto = e.target.value;
      renderMinimosView();
    });
  }

  window.__matGuardarMin = async (itemId) => {
    if (!ctxUser?.isAdmin) return;
    const { db, doc, setDoc } = window.MeuTurnoCtx || {};
    const minRM = Math.max(0, Number(document.getElementById(`min-rm-${itemId}`)?.value) || 0);
    const minPiso6 = Math.max(0, Number(document.getElementById(`min-p6-${itemId}`)?.value) || 0);
    await setDoc(doc(db, "Catalogo_Material", itemId), { minRM, minPiso6 }, { merge: true });
    alert("Valores mínimos guardados.");
  };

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
    });

    if (unsubContagens) unsubContagens();
    unsubContagens = onSnapshot(collection(db, "Contagens_Material"), (snap) => {
      contagensPorArmazem = { RM: {}, "Piso 6": {} };
      snap.forEach(d => {
        const docData = d.data();
        const arm = docData.armazem === "Piso 6" ? "Piso 6" : "RM";
        (docData.itens || []).forEach(it => {
          contagensPorArmazem[arm][it.id] = {
            qtd: Number(it.qtd || 0),
            validade: it.validade || "",
            lote: it.lote || "",
            submetidoPor: docData.submetidoPor || ""
          };
        });
      });
      renderAllViews();
    });

    if (unsubEncomendas) unsubEncomendas();
    unsubEncomendas = onSnapshot(query(collection(db, "Encomendas_Material"), orderBy("createdAt", "desc")), (snap) => {
      encomendasList = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      renderAllViews();
    });
  }

  window.iniciarAbaMaterial = function (userData) {
    ctxUser = userData;
    const container = document.getElementById("tab-material");
    if (!container) return;
    renderShell(container);
    assinarDados();
  };
})();
