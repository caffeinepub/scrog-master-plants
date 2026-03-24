import Text "mo:core/Text";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let plantLibrary = Map.empty<Text, Plant>();
  let projects = Map.empty<Nat, Project>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextProjectId = 1;

  module Plant {
    public func compare(pl1 : Plant, pl2 : Plant) : Order.Order {
      Text.compare(pl1.name, pl2.name);
    };
  };

  module Project {
    public func compareByProjectId(prj1 : Project, prj2 : Project) : Order.Order {
      Int.compare(prj1.id, prj2.id);
    };
  };

  type Plant = {
    name : Text;
    description : Text;
    vegetativeDays : Nat;
    floweringDays : Nat;
    lightHoursVeg : Nat;
    lightHoursFlower : Nat;
    tempMin : Nat;
    tempMax : Nat;
    humidityMin : Nat;
    humidityMax : Nat;
    fertilizerVeg : Nat;
    fertilizerFlower : Nat;
    tips : [Text];
    difficulty : Text;
  };

  type Project = {
    id : Nat;
    name : Text;
    plantName : Text;
    startDate : Int;
    currentPhase : Text;
    notes : Text;
    owner : Principal;
  };

  public type UserProfile = {
    name : Text;
  };

  /// Authorization system with role-based access control.
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let initialProjects = [
    {
      id = 0;
      name = "dummy";
      plantName = "cannabis";
      startDate = 0;
      currentPhase = "waiting";
      notes = "dummy project";
      owner = Principal.anonymous();
    },
  ];

  let initialPlants = [
    {
      name = "Cannabis Sativa";
      description = "Planta de crescimento alto e esguio, com galhos longos e flores leves. A Sativa responde excepcionalmente bem ao SCROG pela sua tendencia de esticar durante a floracao, preenchendo a rede de forma natural.";
      vegetativeDays = 70;
      floweringDays = 80;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 21;
      tempMax = 30;
      humidityMin = 40;
      humidityMax = 70;
      fertilizerVeg = 9;
      fertilizerFlower = 8;
      tips = [
        "Inicie o SCROG com 18/6 e 5-7 semanas de vegetativo para galhos bem desenvolvidos",
        "Mude para 12/12 com apenas 50-60% da rede preenchida - o stretch de Sativa preenche o resto",
        "pH ideal entre 6.0 e 7.0 em solo, ou 5.5-6.5 em hidroponia",
        "Controle a umidade abaixo de 50% na floracao para evitar mofo em colas densas",
        "Faca lollipopping nos galhos inferiores no 21 dia de floracao para concentrar energia nos topos"
      ];
      difficulty = "Medium";
    },
    {
      name = "Cannabis Indica";
      description = "Planta compacta e robusta, ideal para espacos menores. As Indicas crescem em largura e produzem flores densas e resinosas. No SCROG, preenchem a rede rapidamente com muitos galhos curtos.";
      vegetativeDays = 50;
      floweringDays = 60;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 18;
      tempMax = 28;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 8;
      fertilizerFlower = 10;
      tips = [
        "Monte a rede a 20-25 cm acima do vaso - Indicas crescem menos em altura",
        "Inicie o florescimento com 70-80% da rede preenchida pois o stretch e limitado",
        "Reduza umidade para 40-50% na floracao para evitar podridao nas colas compactas",
        "Use vasos de 11-15L para 1-2 plantas por m2 com rede bem trabalhada",
        "Desfolhe levemente pois as Indicas tendem a ser mais frondosas e bloqueiam a luz"
      ];
      difficulty = "Easy";
    },
    {
      name = "Cannabis Hibrida";
      description = "Combinacao de caracteristicas Sativa e Indica. As hibridas oferecem o melhor dos dois mundos: boa producao com tempo de cultivo moderado. Sao as mais populares para SCROG por serem equilibradas.";
      vegetativeDays = 60;
      floweringDays = 65;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 20;
      tempMax = 28;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 9;
      fertilizerFlower = 9;
      tips = [
        "Verifique se o hibrido e Sativa-dominante (mais stretch) ou Indica-dominante (mais compacta)",
        "Inicie o florescimento com 60-70% da rede preenchida como regra geral",
        "pH 6.0-6.8 em solo para melhor absorcao de nutrientes",
        "Topping + SCROG e a combinacao ideal para maximizar o numero de topos principais",
        "Sativas e Hibridas Sativa-dom respondem melhor ao SCROG - escolha geneticas com muitos galhos laterais"
      ];
      difficulty = "Medium";
    },
    {
      name = "Cannabis Ruderalis";
      description = "Variedade autoflorescente de origem russa. Floresce automaticamente por idade, sem depender do fotoperiodo. Plantas pequenas mas de ciclo ultra-rapido. Adaptacao especial e necessaria para SCROG.";
      vegetativeDays = 25;
      floweringDays = 40;
      lightHoursVeg = 20;
      lightHoursFlower = 20;
      tempMin = 15;
      tempMax = 25;
      humidityMin = 40;
      humidityMax = 60;
      fertilizerVeg = 6;
      fertilizerFlower = 7;
      tips = [
        "Use LST suave em vez de topping - o ciclo curto nao permite recuperacao de estresse alto",
        "Monte a rede bem baixa (15-20 cm) pois Ruderalis e compacta",
        "Mantenha 20h de luz durante todo o ciclo para maxima producao",
        "Use 4-6 plantas em vasos de 7-11L para preencher a rede rapidamente",
        "O SCROG com auto-florescente e desafiador - priorize LST e dobramento suave"
      ];
      difficulty = "Hard";
    },
    {
      name = "OG Kush";
      description = "Uma das geneticas mais iconicas do mundo, OG Kush e uma Indica-dominante com aroma terroso de pinho e limao. Compacta e robusta, e excelente para SCROG em espacos fechados, produzindo colas densas e resinosas quando bem treinada.";
      vegetativeDays = 55;
      floweringDays = 63;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 18;
      tempMax = 26;
      humidityMin = 40;
      humidityMax = 60;
      fertilizerVeg = 8;
      fertilizerFlower = 10;
      tips = [
        "Sensivel a nutrientes - comece com 70% da dose recomendada para evitar burn",
        "Monte a rede a 20-25 cm do vaso - o stretch e moderado (30-40% durante floracao)",
        "pH rigoroso entre 6.0-6.5 em solo; OG Kush e sensivel a deficiencias de Mg e Ca",
        "Reduza umidade para 45% ou menos na floracao - suscetivel a podridao em colas compactas",
        "Topping duplo + SCROG maximiza o numero de topos; inicie o florescimento com 65-70% da rede preenchida"
      ];
      difficulty = "Medium";
    },
    {
      name = "White Widow";
      description = "Classico holandes dos anos 90, White Widow e uma hibrida equilibrada (Indica x Sativa) coberta de cristais de resina. Robusta, resistente e muito adaptavel, e considerada ideal para iniciantes que querem resultados de qualidade no SCROG.";
      vegetativeDays = 56;
      floweringDays = 60;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 20;
      tempMax = 28;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 8;
      fertilizerFlower = 9;
      tips = [
        "Muito resistente a variacoes de temperatura - ideal para primeiros cultivos com SCROG",
        "Preenche a rede de forma equilibrada; inicie floracao com 65-70% da rede ocupada",
        "Producao de resina intensa - desfolhe levemente para maximizar luz nos topos principais",
        "pH 6.0-7.0 em solo; tolera pequenas variacoes sem grandes impactos",
        "Excelente resposta ao Topping + FIM; cria multiplos topos uniformes perfeitos para SCROG"
      ];
      difficulty = "Easy";
    },
    {
      name = "Blue Dream";
      description = "A Sativa-dominante mais cultivada nos EUA, Blue Dream e o cruzamento de Blueberry com Haze. Crescimento vigoroso e rapido, galhos laterais abundantes e aroma adocicado de mirtilo. Uma das melhores escolhas absolutas para SCROG.";
      vegetativeDays = 63;
      floweringDays = 67;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 21;
      tempMax = 29;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 9;
      fertilizerFlower = 8;
      tips = [
        "Crescimento explosivo na vegetacao - faca Topping cedo (3-4 semana) para controle",
        "Inicie o florescimento com apenas 50-55% da rede - o stretch de Blue Dream e intenso",
        "Excelente producao lateral - cada broto treinado na rede vira um topo principal de qualidade",
        "Cal-Mag extra recomendado durante floracao pelo alto metabolismo da planta",
        "Colha pelo cheiro (aroma de mirtilo intenso) e pelos tricomas - 30-40% ambar para efeito equilibrado"
      ];
      difficulty = "Easy";
    },
    {
      name = "Northern Lights";
      description = "Uma das Indicas puras mais famosas da historia, Northern Lights e compacta, rapida e extremamente produtiva. Galhos robustos que seguram colas pesadas com facilidade. Perfeita para SCROG em espacos compactos com ciclo curto.";
      vegetativeDays = 45;
      floweringDays = 56;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 18;
      tempMax = 27;
      humidityMin = 40;
      humidityMax = 60;
      fertilizerVeg = 8;
      fertilizerFlower = 10;
      tips = [
        "Ciclo muito rapido - planeje 4-5 semanas de vegetativo no maximo antes do SCROG",
        "Stretch minimo (20-30%) - floresça com 75-80% da rede preenchida",
        "Galhos robustos aguentam colas pesadas sem suporte extra",
        "Reduza umidade para 40-45% na segunda metade da floracao para potencializar resina",
        "Uma das geneticas mais resistentes a erros de cultivo - ideal para quem esta aprendendo SCROG"
      ];
      difficulty = "Easy";
    },
    {
      name = "AK-47";
      description = "Apesar do nome agressivo, AK-47 e uma Sativa-dominante amigavel e muito produtiva. Hibrida multigeracoes, floresce rapido para uma Sativa e produz colas longas cobertas de resina branca. Excelente resposta ao treinamento SCROG.";
      vegetativeDays = 56;
      floweringDays = 63;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 20;
      tempMax = 28;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 9;
      fertilizerFlower = 8;
      tips = [
        "Galhos laterais vigorosos - AK-47 preenche a rede de forma natural e uniforme",
        "Inicie floracao com 60-65% da rede preenchida - stretch moderado de 40-50%",
        "Producao de resina muito alta - proteja da umidade acima de 55% na floracao",
        "pH 6.0-6.8 em solo; boa tolerancia a nutrientes, pode usar doses cheias com cautela",
        "Colhe rapido para uma Sativa - observe tricomas com lupa para timing preciso"
      ];
      difficulty = "Easy";
    },
    {
      name = "Gorilla Glue #4";
      description = "GG4 e uma hibrida pesada conhecida por producao absurda de resina - tao pegajosa que gruda tesoura e dedos. Estrutura compacta com colas enormes e densas. Uma maquina de producao para cultivadores experientes de SCROG.";
      vegetativeDays = 60;
      floweringDays = 63;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 20;
      tempMax = 28;
      humidityMin = 40;
      humidityMax = 60;
      fertilizerVeg = 9;
      fertilizerFlower = 10;
      tips = [
        "Producao de resina extrema - use luvas ao manipular na floracao tardia",
        "Colas muito pesadas - adicione suporte adicional (ioios) na segunda metade da floracao",
        "Controle rigoroso de umidade abaixo de 50% - colas compactas sao suscetíveis a mofo",
        "Nutricao generosa na floracao: P e K altos de semana 3 a 8",
        "Inicie floracao com 65% da rede preenchida; GG4 tem bom stretch de 40-50%"
      ];
      difficulty = "Medium";
    },
    {
      name = "Girl Scout Cookies";
      description = "GSC (Girl Scout Cookies) e uma Indica-dominante americana de alta potencia e aroma complexo de baunilha e terra. Compacta e produtiva, com flores densas e cobertas de resina. Muito popular entre cultivadores de SCROG por sua estrutura perfeita.";
      vegetativeDays = 56;
      floweringDays = 63;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 20;
      tempMax = 27;
      humidityMin = 40;
      humidityMax = 60;
      fertilizerVeg = 8;
      fertilizerFlower = 10;
      tips = [
        "GSC responde muito bem ao Topping + LST antes do SCROG para maximizar galhos laterais",
        "Stretch moderado (30-40%) - floresça com 70-75% da rede preenchida",
        "Sensivel a nitrogenio em excesso na floracao - reduza N apos a 2a semana de floracao",
        "Umidade rigorosa abaixo de 50% - colas compactas com alta resina sao vulneraveis",
        "Colha com 30-40% dos tricomas ambar para o efeito caracteristico relaxante e euforico"
      ];
      difficulty = "Medium";
    },
    {
      name = "Amnesia Haze";
      description = "Sativa pura de ciclo longo e producao epica, Amnesia Haze e campea de cups europeus. Crescimento explosivo, flores compridas e resinosas com aroma citrico. Exige paciencia mas recompensa generosamente quem domina o SCROG.";
      vegetativeDays = 63;
      floweringDays = 84;
      lightHoursVeg = 18;
      lightHoursFlower = 12;
      tempMin = 21;
      tempMax = 30;
      humidityMin = 40;
      humidityMax = 65;
      fertilizerVeg = 9;
      fertilizerFlower = 8;
      tips = [
        "Ciclo longo (12-14 semanas de floracao) - planeje com antecedencia; vale cada dia extra",
        "Stretch muito intenso (50-80%) - floresça com apenas 40-50% da rede preenchida",
        "Treinamento agressivo na vegetacao: multiplos Toppings e FIM para controlar altura",
        "Ventilacao excelente obrigatoria - colas longas de Haze sao vulneraveis a mofo",
        "Uma das geneticas mais premiadas do mundo - resultados extraordinarios com SCROG bem executado"
      ];
      difficulty = "Hard";
    },
  ];

  system func preupgrade() {
    projects.clear();
    plantLibrary.clear();
  };

  system func postupgrade() {
    initialProjects.values().forEach(
      func(project) {
        projects.add(project.id, project);
      }
    );
    initialPlants.values().forEach(
      func(plant) {
        plantLibrary.add(plant.name, plant);
      }
    );
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Plant search - Public, no authentication required
  public query func searchPlants(searchTerm : Text) : async [Plant] {
    let term = searchTerm.toLower();
    let results = plantLibrary.values().toArray().filter(
      func(p) {
        let name = p.name.toLower();
        let desc = p.description.toLower();
        name.contains(#text term) or desc.contains(#text term);
      }
    );
    results.sort();
  };

  // Project CRUD
  public shared ({ caller }) func createProject(projectInput : Project) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };
    let id = nextProjectId;
    nextProjectId += 1;
    let newProject : Project = {
      id;
      name = projectInput.name;
      plantName = projectInput.plantName;
      startDate = projectInput.startDate;
      currentPhase = projectInput.currentPhase;
      notes = projectInput.notes;
      owner = caller;
    };
    projects.add(id, newProject);
    id;
  };

  public query ({ caller }) func getOwnProjects() : async [Project] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access projects");
    };
    projects.values().toArray().filter(
      func(p) {
        p.owner == caller;
      }
    ).sort(Project.compareByProjectId);
  };

  public query ({ caller }) func getProject(id : Nat) : async ?Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access projects");
    };
    switch (projects.get(id)) {
      case (null) { null };
      case (?project) {
        if (project.owner != caller) {
          Runtime.trap("Unauthorized: Only project owner can access this project");
        };
        ?project;
      };
    };
  };

  public shared ({ caller }) func updateProject(project : Project) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update projects");
    };
    switch (projects.get(project.id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?existingProject) {
        if (existingProject.owner != caller) {
          Runtime.trap("Unauthorized: Only project owner can update this project");
        };
        projects.add(project.id, { project with owner = caller });
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete projects");
    };
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) {
        if (project.owner != caller) {
          Runtime.trap("Unauthorized: Only project owner can delete this project");
        };
        projects.remove(id);
      };
    };
  };
};
