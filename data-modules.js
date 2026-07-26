const DOCTRINE = [
  {
    id:"d_authority", title:"Quand un désaccord doctrinal persiste", meta:"Bible, Tradition et autorité",
    body:["Deux chrétiens sincères étudient les mêmes textes bibliques et arrivent à des conclusions opposées. Tous deux affirment se soumettre à l’Écriture."],
    prompt:"Qu’est-ce qui doit principalement aider à trancher ?", certainty:true,
    options:[
      {text:"Une nouvelle étude du texte, en cherchant l’interprétation la plus directement fondée sur son contexte.",scores:{authority:-.95,governance:-.15}},
      {text:"La lecture collective de l’Église locale, conduite par des responsables formés et redevables.",scores:{authority:-.35,governance:-.25,pastoral:.15}},
      {text:"Les confessions de foi et le consensus historique des Églises doivent peser fortement.",scores:{authority:.55,governance:.35,worship:.15}},
      {text:"Une autorité ecclésiale reconnue doit pouvoir rendre une décision doctrinale normative.",scores:{authority:.95,governance:.9}}
    ]
  },
  {
    id:"d_scripture", title:"La doctrine chrétienne peut-elle se développer ?", meta:"Révélation et continuité",
    body:["Certaines formulations doctrinales importantes ont été précisées plusieurs siècles après les écrits du Nouveau Testament."],
    prompt:"Quelle affirmation vous paraît la plus juste ?", certainty:true,
    options:[
      {text:"Toute doctrine obligatoire doit pouvoir être démontrée explicitement par l’Écriture.",scores:{authority:-1}},
      {text:"Une doctrine peut être formulée plus tard si elle exprime fidèlement l’ensemble du témoignage biblique.",scores:{authority:-.35}},
      {text:"L’Esprit conduit aussi l’Église à expliciter progressivement ce qui était contenu implicitement dans la foi reçue.",scores:{authority:.45,spirit:.25}},
      {text:"La Tradition vivante de l’Église possède une autorité réelle pour définir la doctrine avec l’Écriture.",scores:{authority:1,governance:.55}}
    ]
  },
  {
    id:"d_grace", title:"Pourquoi une personne vient-elle à la foi ?", meta:"Grâce, liberté et conversion",
    body:["La conversion chrétienne est à la fois décrite comme une œuvre de Dieu et comme une réponse humaine."],
    prompt:"Quel accent vous semble déterminant ?", certainty:true,
    options:[
      {text:"Dieu renouvelle efficacement la personne ; sa réponse est le fruit de cette grâce souveraine.",scores:{salvation:-1}},
      {text:"La grâce précède et rend la réponse possible, sans la rendre inévitable.",scores:{salvation:.75}},
      {text:"Dieu attire réellement chacun, mais la décision humaine demeure le facteur décisif.",scores:{salvation:1}},
      {text:"Je préfère maintenir le mystère sans organiser ces affirmations en système précis.",scores:{salvation:.05,authority:.1}}
    ]
  },
  {
    id:"d_perseverance", title:"La foi peut-elle être définitivement abandonnée ?", meta:"Persévérance et apostasie",
    body:["Une personne a professé la foi pendant de nombreuses années, puis la renie durablement."],
    prompt:"Comment comprenez-vous principalement cette situation ?", certainty:true,
    options:[
      {text:"La foi véritable persévère finalement ; la rupture révèle que la conversion n’était pas authentique.",scores:{salvation:-1,pastoral:-.15}},
      {text:"Un croyant véritable peut traverser une rupture visible, mais Dieu le ramènera finalement.",scores:{salvation:-.65,pastoral:.2}},
      {text:"Une personne réellement croyante peut librement abandonner la foi.",scores:{salvation:.95}},
      {text:"Nous pouvons constater la rupture sans prétendre connaître définitivement la relation de cette personne à Dieu.",scores:{salvation:.05,pastoral:.65}}
    ]
  },
  {
    id:"d_baptism", title:"À qui le baptême doit-il être administré ?", meta:"Baptême et appartenance",
    body:["Le baptême peut être compris comme réponse personnelle de foi, signe d’alliance ou sacrement d’incorporation à l’Église."],
    prompt:"Quelle pratique vous paraît normalement la plus fidèle ?", certainty:true,
    options:[
      {text:"Baptiser uniquement ceux qui confessent personnellement la foi, normalement par immersion.",scores:{sacraments:-1,authority:-.35}},
      {text:"Baptiser les croyants et leurs enfants comme signe de l’alliance, sans attribuer au rite une efficacité automatique.",scores:{sacraments:.3,authority:-.15}},
      {text:"Baptiser les enfants de familles chrétiennes parce que le baptême est d’abord un acte de grâce et d’entrée dans l’Église.",scores:{sacraments:.85,authority:.35}},
      {text:"Reconnaître plusieurs pratiques selon les convictions des familles et des communautés.",scores:{sacraments:.05,governance:-.35,pastoral:.35}}
    ]
  },
  {
    id:"d_eucharist", title:"Que se passe-t-il dans la Cène ?", meta:"Présence du Christ et mémoire",
    body:["Les chrétiens parlent de mémorial, de présence spirituelle, de présence réelle ou de sacrifice sacramentel."],
    prompt:"Quelle formulation est la plus proche de votre compréhension ?", certainty:true,
    options:[
      {text:"La communauté commémore l’œuvre du Christ ; le pain et le vin restent essentiellement des signes.",scores:{sacraments:-1,worship:-.35}},
      {text:"Le Christ se donne réellement aux croyants par l’Esprit dans le repas, sans transformation matérielle des éléments.",scores:{sacraments:.25,worship:.2}},
      {text:"Le corps et le sang du Christ sont réellement reçus avec le pain et le vin, selon un mystère qui dépasse l’explication.",scores:{sacraments:.75,worship:.65}},
      {text:"L’Eucharistie rend sacramentellement présent l’unique sacrifice du Christ dans la communion de l’Église.",scores:{sacraments:1,worship:1,authority:.65}}
    ]
  },
  {
    id:"d_governance", title:"Qui possède l’autorité finale dans l’Église visible ?", meta:"Gouvernement ecclésial",
    body:["Une communauté locale adopte une doctrine contestée par les autres Églises de sa famille confessionnelle."],
    prompt:"Quelle instance doit avoir le dernier mot ?", certainty:true,
    options:[
      {text:"L’assemblée locale, tant qu’elle demeure responsable devant l’Écriture.",scores:{governance:-1,authority:-.45}},
      {text:"Un collège local d’anciens ou de pasteurs, redevable devant l’assemblée.",scores:{governance:-.55,ministry:-.2}},
      {text:"Un synode ou une structure régionale représentant plusieurs Églises.",scores:{governance:.55,authority:.2}},
      {text:"Des évêques situés dans une succession et une communion ecclésiales plus larges.",scores:{governance:1,authority:.75,ministry:-.2}}
    ]
  },
  {
    id:"d_spirit", title:"Les dons extraordinaires sont-ils attendus aujourd’hui ?", meta:"Saint-Esprit et charismes",
    body:["Prophétie, guérison et parler en langues sont interprétés très différemment selon les traditions."],
    prompt:"Quelle position vous paraît la plus équilibrée ?", certainty:true,
    options:[
      {text:"Ces dons étaient principalement liés à la période apostolique et ne doivent pas être recherchés comme pratique normale.",scores:{spirit:-1,authority:-.25}},
      {text:"Dieu peut agir exceptionnellement ainsi, mais l’Église ne doit pas organiser sa vie autour de ces manifestations.",scores:{spirit:-.45}},
      {text:"Ces dons continuent et peuvent être recherchés, à condition d’être sobrement discernés.",scores:{spirit:.65,authority:-.2}},
      {text:"Ils devraient constituer une dimension ordinaire et visible d’une Église conduite par l’Esprit.",scores:{spirit:1,worship:-.55}}
    ]
  },
  {
    id:"d_worship", title:"Qu’est-ce qui doit structurer le culte ?", meta:"Liturgie et spontanéité",
    body:["Une Église souhaite repenser ses rassemblements dominicaux."],
    prompt:"Quel principe devrait guider la réforme ?", certainty:true,
    options:[
      {text:"Une grande simplicité : lecture biblique, prédication, chants et prière dans un ordre flexible.",scores:{worship:-.9,authority:-.4}},
      {text:"Une structure stable, mais adaptable selon les besoins de la communauté.",scores:{worship:-.2,pastoral:.2}},
      {text:"Une liturgie nourrie par les textes historiques de l’Église et organisée autour de la Parole et de la Cène.",scores:{worship:.75,sacraments:.55,authority:.35}},
      {text:"Une forte liberté laissée aux manifestations spontanées et à la direction ressentie de l’Esprit.",scores:{worship:-.75,spirit:1}}
    ]
  },
  {
    id:"d_ministry", title:"Qui peut exercer les ministères d’enseignement et de gouvernement ?", meta:"Appel, dons et ministères",
    body:["Une femme reconnue pour ses dons théologiques et pastoraux est proposée comme pasteure principale."],
    prompt:"Quelle position vous paraît la plus juste ?", certainty:true,
    options:[
      {text:"Les fonctions de pasteur ou d’ancien sont réservées aux hommes, même si les femmes exercent de nombreux autres ministères.",scores:{ministry:-1,authority:-.35}},
      {text:"Une femme peut enseigner et prêcher, mais l’autorité collégiale d’ancien reste masculine.",scores:{ministry:-.35}},
      {text:"Tous les ministères sont ouverts selon l’appel, les dons et la reconnaissance de l’Église.",scores:{ministry:1,governance:-.15}},
      {text:"La réponse dépend de la tradition et de l’ordre ecclésial auquel la communauté appartient.",scores:{ministry:.15,authority:.45,governance:.5}}
    ]
  },
  {
    id:"d_mission", title:"Quelle est la mission prioritaire de l’Église ?", meta:"Évangélisation et justice",
    body:["Une communauté dispose de ressources limitées et doit déterminer ce qui constitue le cœur de sa mission."],
    prompt:"Quelle affirmation devrait orienter les autres ?", certainty:true,
    options:[
      {text:"Annoncer explicitement l’Évangile et appeler à la conversion et à la formation de disciples.",scores:{mission:-1,authority:-.25}},
      {text:"Annoncer l’Évangile tout en servant les besoins concrets comme conséquence inséparable de la foi.",scores:{mission:-.15}},
      {text:"Participer à la mission de Dieu en unissant proclamation, justice, réconciliation et soin de la création.",scores:{mission:.8,ethics:.45}},
      {text:"Être d’abord une présence de service et de transformation sociale, sans conditionner l’aide à une annonce religieuse.",scores:{mission:1,ethics:.75}}
    ]
  },
  {
    id:"d_ethics", title:"Comment une norme morale doit-elle être appliquée ?", meta:"Commandement, conscience et contexte",
    body:["Un principe biblique général entre en tension avec une situation humaine exceptionnelle et douloureuse."],
    prompt:"Quelle démarche doit primer ?", certainty:true,
    options:[
      {text:"Maintenir la règle clairement établie, même lorsque son application est coûteuse.",scores:{ethics:-1,authority:-.45,pastoral:-.55}},
      {text:"Maintenir la norme, mais adapter la manière d’accompagner et le rythme de sa mise en œuvre.",scores:{ethics:-.45,pastoral:.45}},
      {text:"Discerner le bien concret à partir de l’ensemble de l’Écriture, des conséquences et de la situation de la personne.",scores:{ethics:.55,pastoral:.7}},
      {text:"Reconnaître que la conscience personnelle peut exceptionnellement conduire à une autre décision que la règle communautaire.",scores:{ethics:1,governance:-.45}}
    ]
  }
];

const NARRATIVE = [
  {
    id:"n_silence", title:"Le silence", meta:"Récit 1 · Une prière sans réponse",
    body:["Depuis deux ans, Émilie prie pour la guérison de son frère. La communauté a prié avec assurance, parfois en annonçant une amélioration prochaine. Son frère meurt pourtant après une longue maladie.","Quelques semaines plus tard, Émilie vous confie qu’elle ne parvient plus à prier. Elle ne demande pas une explication complète, mais veut savoir ce que l’Église peut encore lui dire honnêtement."],
    voices:[["Émilie","Je peux entendre que vous ne savez pas. Je ne peux plus entendre que je n’ai pas eu assez de foi."],["Pasteur Daniel","Notre espérance doit survivre à nos explications trop rapides."]],
    prompt:"Quelle réponse vous paraît la plus fidèle ?",
    options:[
      {text:"Affirmer que Dieu avait un dessein précis, même s’il demeure incompréhensible.",scores:{salvation:-.45,pastoral:-.25,authority:-.1},out:"Émilie entend une affirmation de souveraineté, mais elle craint que sa douleur soit absorbée trop vite dans une explication.",tension:"Nommer la souveraineté de Dieu console-t-il toujours, ou peut-il fermer prématurément l’espace du deuil ?"},
      {text:"Reconnaître le mystère, pleurer avec elle et refuser d’attribuer la mort à un défaut de foi.",scores:{pastoral:.9,spirit:-.05},out:"La communauté renonce à expliquer ce qu’elle ne sait pas. Émilie retrouve progressivement un espace où sa colère et sa foi peuvent coexister.",tension:"Une présence sans explication est-elle une théologie suffisante face à la souffrance ?"},
      {text:"Insister sur l’espérance de la résurrection et replacer la guérison dans cette promesse ultime.",scores:{pastoral:.35,authority:-.35,worship:.2},out:"L’espérance future donne un langage à la communauté. Émilie l’accueille, tout en demandant que sa perte présente ne soit pas minimisée.",tension:"Comment annoncer l’espérance future sans raccourcir le temps du deuil ?"},
      {text:"Inviter Émilie à continuer de chercher une expérience renouvelée de l’Esprit avant de conclure que Dieu est silencieux.",scores:{spirit:.75,pastoral:-.3},out:"Quelques membres l’entourent dans la prière. Émilie apprécie leur présence, mais refuse que son deuil devienne une nouvelle épreuve de performance spirituelle.",tension:"L’attente d’une expérience nouvelle soutient-elle la foi ou lui impose-t-elle une charge supplémentaire ?"}
    ]
  },
  {
    id:"n_call", title:"L’appel contesté", meta:"Récit 2 · Vocation et reconnaissance",
    body:["Nicolas est convaincu que Dieu l’appelle à quitter son emploi pour devenir missionnaire. Son conjoint est inquiet, leurs finances sont fragiles et les responsables de l’Église estiment que son projet manque de préparation.","Nicolas répond que l’obéissance ne peut pas dépendre de l’approbation d’un comité."],
    voices:[["Nicolas","Je demande à l’Église de me soutenir, pas de décider si Dieu m’a parlé."],["Claire","Un appel qui engage d’autres personnes doit aussi pouvoir être discerné par elles."]],
    prompt:"Quel conseil lui donnez-vous ?",
    options:[
      {text:"Suivre l’appel reçu, même sans validation institutionnelle, si sa conscience demeure convaincue.",scores:{spirit:.65,governance:-.85,ethics:.45},out:"Nicolas commence son projet avec peu de soutien. Son initiative est courageuse, mais son couple porte une grande part du risque.",tension:"Une conviction personnelle peut-elle obliger moralement ceux qui en subiront aussi les conséquences ?"},
      {text:"Attendre une confirmation claire de l’Église et de son conjoint avant toute décision irréversible.",scores:{governance:.35,pastoral:.45,ethics:-.2},out:"Le départ est reporté. Nicolas vit ce délai comme une épreuve, mais le projet se précise et son conjoint participe enfin au discernement.",tension:"Le discernement communautaire protège-t-il l’appel ou risque-t-il de l’étouffer ?"},
      {text:"Commencer par une mission limitée permettant de tester l’appel sans rompre immédiatement tous les équilibres.",scores:{pastoral:.7,ethics:.35,governance:-.1},out:"Une expérience de trois mois révèle des dons réels et des fragilités ignorées. Le projet évolue sans être abandonné.",tension:"La prudence progressive est-elle une forme de foi ou une manière de retarder l’obéissance ?"},
      {text:"Considérer que l’opposition répétée est probablement un signe que l’appel n’est pas authentique.",scores:{governance:.7,spirit:-.35,pastoral:-.2},out:"Nicolas renonce pour l’instant. La stabilité familiale est préservée, mais une amertume durable s’installe envers les responsables.",tension:"L’absence de consensus suffit-elle à invalider une vocation intérieure ?"}
    ]
  },
  {
    id:"n_doubt", title:"La foi fissurée", meta:"Récit 3 · Doute intellectuel",
    body:["Aline anime depuis plusieurs années un groupe biblique. Après des lectures historiques, elle ne sait plus comment comprendre certains récits bibliques et craint de tromper les participants.","Elle envisage de démissionner immédiatement et de garder ses questions secrètes pour ne pas troubler les plus jeunes."],
    voices:[["Aline","Je ne veux pas enseigner une certitude que je n’ai plus."],["Léa","Peut-être que les jeunes ont aussi besoin de voir une foi capable de poser des questions."]],
    prompt:"Que lui proposez-vous ?",
    options:[
      {text:"Suspendre l’enseignement jusqu’à ce qu’elle puisse à nouveau adhérer clairement à la position de l’Église.",scores:{authority:-.65,pastoral:-.15,governance:.15},out:"Aline se retire. Le groupe conserve une ligne claire, mais ses questions deviennent plus solitaires et plus lourdes.",tension:"La protection doctrinale du groupe justifie-t-elle de séparer le doute de la vie communautaire ?"},
      {text:"Continuer en distinguant honnêtement les convictions de l’Église, ses propres questions et les différentes lectures chrétiennes.",scores:{authority:.05,pastoral:.75,ethics:.45},out:"Le groupe apprend à différencier confession commune et recherche personnelle. Certains parents craignent cependant une relativisation de la foi.",tension:"La transparence intellectuelle forme-t-elle la maturité ou fragilise-t-elle inutilement la confiance ?"},
      {text:"L’accompagner dans un parcours théologique approfondi avant de décider de son ministère.",scores:{authority:.25,pastoral:.65,governance:.25},out:"Aline reçoit du temps et des interlocuteurs compétents. La communauté accepte de ne pas résoudre immédiatement son statut.",tension:"Combien de temps une Église peut-elle habiter une incertitude sans redéfinir les responsabilités ?"},
      {text:"L’encourager à faire confiance au témoignage spirituel de l’Écriture plutôt qu’aux objections historiques.",scores:{authority:-.9,spirit:.25,pastoral:-.15},out:"Aline retrouve certains repères dévotionnels, mais ses questions intellectuelles restent sans interlocuteur réel.",tension:"La confiance spirituelle répond-elle à une question critique ou la déplace-t-elle seulement ?"}
    ]
  },
  {
    id:"n_experience", title:"Une nuit de prière", meta:"Récit 4 · Expérience et interprétation",
    body:["Lors d’une retraite, Karim vit une expérience intense : chaleur, larmes, conviction d’être profondément aimé de Dieu. Il affirme ensuite que toute personne réellement remplie de l’Esprit devrait connaître une expérience comparable.","Plusieurs participants se sentent désormais spirituellement inférieurs."],
    voices:[["Karim","Je ne peux pas nier ce que Dieu a fait. Pourquoi ne pas inviter chacun à le rechercher ?"],["Anna","Un don peut devenir une norme injuste lorsqu’on le transforme en mesure de la foi des autres."]],
    prompt:"Comment interprétez-vous cette expérience ?",
    options:[
      {text:"Comme une visitation authentique à accueillir et à proposer comme expérience normalement accessible.",scores:{spirit:1,pastoral:-.2,worship:-.45},out:"La communauté organise de nouveaux temps d’attente. Plusieurs vivent des moments forts ; d’autres se sentent davantage exclus.",tension:"Une expérience féconde peut-elle devenir une norme sans produire une hiérarchie spirituelle ?"},
      {text:"Comme une expérience possiblement authentique, mais personnelle et non normative.",scores:{spirit:.45,pastoral:.65},out:"Karim est encouragé à témoigner sans généraliser. Son expérience demeure reconnue, tandis que la diversité des parcours est protégée.",tension:"Peut-on honorer pleinement un témoignage tout en limitant les conclusions qu’il en tire ?"},
      {text:"Comme un phénomène émotionnel dont la valeur doit être jugée uniquement à ses fruits durables.",scores:{spirit:-.45,ethics:.15},out:"L’Église attend avant de donner un sens spirituel précis. Karim se sent refroidi, mais l’attention se déplace vers les transformations durables.",tension:"Le critère des fruits suffit-il à interpréter l’origine d’une expérience ?"},
      {text:"Comme une expérience privée qui ne devrait pas intervenir dans l’enseignement public de l’Église.",scores:{spirit:-.9,governance:.25},out:"Le témoignage n’est pas repris publiquement. La paix revient, mais une partie du groupe estime que l’Église ne sait plus accueillir l’imprévisible.",tension:"La protection de l’espace commun peut-elle appauvrir le langage de l’expérience spirituelle ?"}
    ]
  },
  {
    id:"n_forgiveness", title:"Pardonner sans revenir", meta:"Récit 5 · Réconciliation et limites",
    body:["Après plusieurs années d’humiliations, Thomas coupe tout contact avec son père. Il dit lui avoir pardonné devant Dieu, mais refuse de reprendre la relation tant qu’aucun changement sérieux n’est visible.","Un membre de sa famille lui reproche de contredire l’Évangile de la réconciliation."],
    voices:[["Thomas","Je ne cherche pas à punir mon père. Je ne peux simplement plus lui donner le même accès à ma vie."],["Samuel","Le pardon chrétien ne supprime pas nécessairement toutes les conséquences."]],
    prompt:"Quelle compréhension du pardon soutenez-vous ?",
    options:[
      {text:"Le pardon authentique implique de reprendre la relation, même progressivement.",scores:{pastoral:-.5,ethics:-.7,authority:-.25},out:"Thomas tente une reprise de contact. Le geste ouvre une possibilité, mais les anciens comportements réapparaissent rapidement.",tension:"La réconciliation peut-elle être exigée avant que la sécurité et la vérité soient suffisamment établies ?"},
      {text:"Le pardon peut être accordé intérieurement tout en maintenant une distance protectrice.",scores:{pastoral:.85,ethics:.45},out:"Thomas cesse de nourrir un projet de vengeance sans rouvrir immédiatement la relation. La famille doit apprendre à distinguer pardon et accès.",tension:"Comment éviter que la distance protectrice devienne une rupture figée sans possibilité de réévaluation ?"},
      {text:"Le pardon relationnel dépend d’une reconnaissance du tort et d’un changement observable.",scores:{pastoral:.35,ethics:-.1,authority:-.25},out:"La responsabilité du père est clairement nommée. Certains craignent toutefois que le pardon soit transformé en récompense conditionnelle.",tension:"Le pardon est-il un don unilatéral ou une réalité relationnelle qui suppose la vérité et la repentance ?"},
      {text:"L’Église ne devrait pas définir à la place de Thomas ce que le pardon exige concrètement dans cette histoire.",scores:{ethics:.95,governance:-.6,pastoral:.55},out:"Thomas conserve la responsabilité de ses limites. La communauté l’accompagne sans imposer une formule unique.",tension:"Respecter la conscience individuelle dispense-t-il l’Église de proposer une compréhension commune du pardon ?"}
    ]
  },
  {
    id:"n_community", title:"Rester ou partir", meta:"Récit 6 · Fidélité à une communauté",
    body:["Sofia ne se reconnaît plus dans les orientations de son Église, mais elle y possède des relations profondes et y a grandi. Aucune faute grave n’est en cause ; le désaccord porte sur le culte, la gouvernance et l’enseignement.","Une nouvelle communauté correspond beaucoup mieux à ses convictions."],
    voices:[["Sofia","Je ne sais pas si partir serait une libération honnête ou une incapacité à vivre avec des différences."],["Daniel","La fidélité chrétienne est parfois locale et concrète, mais elle n’est pas une captivité."]],
    prompt:"Quel principe devrait guider sa décision ?",
    options:[
      {text:"Rester tant que l’Évangile essentiel est fidèlement annoncé, en acceptant les différences secondaires.",scores:{governance:.15,pastoral:-.05,authority:-.4},out:"Sofia reste et apprend à distinguer désaccord et rupture. Certaines tensions continuent néanmoins d’user sa participation.",tension:"La fidélité à une communauté peut-elle devenir une manière de minimiser des désaccords qui structurent réellement la vie spirituelle ?"},
      {text:"Rejoindre paisiblement une Église plus cohérente avec ses convictions, sans dramatiser le départ.",scores:{governance:-.45,ethics:.4,pastoral:.35},out:"Sofia part sans conflit et retrouve une plus grande cohérence. Des relations anciennes s’espacent malgré les intentions initiales.",tension:"La recherche de cohérence personnelle fragmente-t-elle inévitablement la communion chrétienne ?"},
      {text:"Demander d’abord si elle peut contribuer à une évolution interne avant de décider.",scores:{governance:-.15,pastoral:.55,mission:.15},out:"Un dialogue s’ouvre sur certaines pratiques. Sofia découvre ce qui peut changer et ce qui appartient profondément à l’identité de l’Église.",tension:"La volonté de transformer une communauté respecte-t-elle son identité ou la traite-t-elle comme un projet personnel ?"},
      {text:"Soumettre sa décision aux responsables qui connaissent son parcours et accepter leur conseil.",scores:{governance:.7,pastoral:.1},out:"Les responsables l’encouragent finalement à partir en paix. Leur avis aide, mais Sofia doit encore assumer personnellement la décision.",tension:"Le conseil pastoral éclaire-t-il la conscience ou risque-t-il de se substituer à elle ?"}
    ]
  },
  {
    id:"n_failure", title:"Après la chute", meta:"Récit 7 · Échec moral et restauration",
    body:["Un responsable apprécié reconnaît une faute grave qui n’implique pas de violence, mais détruit la confiance de nombreuses personnes. Il démissionne immédiatement et demande s’il pourra un jour exercer à nouveau un ministère public.","Certains parlent de grâce et de restauration ; d’autres estiment que certaines responsabilités exigent une confiance qui ne peut pas simplement être reconstruite."],
    voices:[["Le responsable","Je n’exige pas de revenir. Je demande si mon avenir est définitivement défini par ma faute."],["Claire","Le pardon, l’appartenance et l’aptitude à diriger sont trois questions distinctes."]],
    prompt:"Quelle orientation retenez-vous ?",
    options:[
      {text:"Après repentance et accompagnement, tout ministère doit rester théoriquement accessible.",scores:{pastoral:.65,ethics:.5,governance:-.25},out:"La communauté refuse de fixer une exclusion définitive. Les personnes blessées craignent que la restauration du responsable redevienne le centre du récit.",tension:"La grâce exige-t-elle de maintenir ouverte toute fonction, ou seulement la communion et un avenir nouveau ?"},
      {text:"La restauration spirituelle est possible, mais certaines fonctions d’autorité peuvent demeurer définitivement fermées.",scores:{pastoral:.3,ethics:-.25,governance:.25},out:"Le responsable est accompagné comme membre, sans promesse de retour à la direction. Cette distinction apaise certains et semble trop sévère à d’autres.",tension:"Une conséquence durable peut-elle coexister avec une restauration pleinement chrétienne ?"},
      {text:"Aucune règle générale : la décision doit dépendre de la faute, des victimes, du temps et des fruits observables.",scores:{ethics:.8,pastoral:.75},out:"L’Église refuse un calendrier prédéfini. Le discernement reste ouvert, mais l’absence de règle entretient aussi l’incertitude.",tension:"Le discernement au cas par cas protège-t-il la justice ou manque-t-il de critères publics ?"},
      {text:"La priorité doit être la protection de la communauté ; le retour à une fonction publique ne doit pas être envisagé.",scores:{ethics:-.55,pastoral:-.05,governance:.55},out:"Une limite claire est posée. Le responsable peut reconstruire sa vie dans la communauté, mais pas son ancienne position.",tension:"Une limite institutionnelle définitive réduit-elle une personne à son échec ou reconnaît-elle la nature particulière de l’autorité ?"}
    ]
  },
  {
    id:"n_belonging", title:"Une foi sans certitude", meta:"Récit 8 · Appartenance et confession",
    body:["Après plusieurs années de doute, Julien ne sait plus s’il peut affirmer les principales doctrines chrétiennes. Il souhaite néanmoins continuer à participer à la vie de l’Église, à servir les repas et à accompagner ses amis.","Il demande s’il peut encore se dire membre sans prononcer une confession qu’il ne croit plus honnêtement."],
    voices:[["Julien","Je ne veux ni mentir ni perdre toutes les relations qui ont construit ma vie."],["Marc","Une Église doit pouvoir dire ce qu’elle confesse, mais elle doit aussi savoir accueillir ceux qui cherchent."]],
    prompt:"Quelle réponse lui donnez-vous ?",
    options:[
      {text:"Il peut participer largement, mais le statut de membre suppose une confession de foi minimale.",scores:{authority:-.45,governance:-.1,pastoral:.25},out:"Julien reste proche de la communauté sans être membre votant. La distinction est claire, mais il ressent une perte réelle d’appartenance.",tension:"Une frontière confessionnelle peut-elle être claire sans devenir une frontière relationnelle ?"},
      {text:"Il peut demeurer membre pendant une période ouverte de recherche, sans calendrier imposé.",scores:{pastoral:.85,governance:-.25,ethics:.35},out:"L’Église choisit de porter l’incertitude avec lui. Certains demandent toutefois ce que signifie encore l’adhésion commune.",tension:"Combien d’indétermination une communauté confessionnelle peut-elle accueillir sans vider l’appartenance de son sens ?"},
      {text:"Son baptême et son histoire ecclésiale fondent une appartenance plus profonde que ses certitudes actuelles.",scores:{sacraments:.8,authority:.45,pastoral:.55},out:"Julien est reconnu dans une histoire reçue qui dépasse son état présent. Il apprécie la fidélité, mais craint que sa parole actuelle soit relativisée.",tension:"Une appartenance objective peut-elle être maintenue lorsque la personne ne se reconnaît plus dans la confession commune ?"},
      {text:"Il devrait quitter formellement l’Église tout en restant bienvenu comme ami et participant.",scores:{authority:-.7,pastoral:-.2,ethics:-.35},out:"La situation institutionnelle devient nette. Les relations peuvent continuer, mais la rupture formelle produit un deuil partagé.",tension:"La clarté institutionnelle aide-t-elle la vérité relationnelle ou rend-elle une recherche encore plus difficile ?"}
    ]
  }
];

const ETHICS = [
  {
    id:"e_shelter", title:"Ouvrir le bâtiment", meta:"Dilemme 1 · Hospitalité et responsabilité",
    body:["En plein hiver, une famille sans solution d’hébergement demande à dormir temporairement dans une salle de l’Église. Le bâtiment n’est pas organisé pour cet usage et le conseil craint des risques matériels et institutionnels. Plusieurs enfants sont présents."],
    voices:[["Samuel","Nous ne pouvons pas parler d’hospitalité uniquement lorsque tout est prévu."],["Marc","Aider réellement exige aussi de ne pas créer une situation que nous serions incapables de tenir."]],
    prompt:"Quelle décision défendez-vous ?",
    options:[
      {text:"Ouvrir immédiatement pour quelques nuits, puis rechercher une solution plus sûre.",scores:{mission:1,ethics:.65,pastoral:.5,governance:-.3},out:"La famille est mise à l’abri. La communauté découvre sa capacité d’accueil, mais doit improviser des règles et mobiliser rapidement des bénévoles.",tension:"L’urgence morale justifie-t-elle de commencer avant que toutes les responsabilités soient maîtrisées ?"},
      {text:"Ne pas héberger sur place, mais financer immédiatement une solution professionnelle.",scores:{mission:.55,ethics:-.05,governance:.35,pastoral:.35},out:"Une solution temporaire est financée. L’aide est concrète, mais certains membres regrettent une hospitalité déléguée.",tension:"L’efficacité d’une aide peut-elle remplacer la proximité personnelle de l’accueil ?"},
      {text:"Attendre l’accord des partenaires compétents avant d’ouvrir le bâtiment.",scores:{governance:.7,ethics:-.45,mission:.15},out:"Le cadre est clarifié après plusieurs jours. Entre-temps, la famille dépend de solutions précaires.",tension:"La responsabilité institutionnelle devient-elle une manière de différer l’obligation immédiate envers le prochain ?"},
      {text:"Refuser l’hébergement pour préserver la mission principale de l’Église, tout en orientant la famille.",scores:{mission:-.8,ethics:-.75,pastoral:-.45},out:"Le fonctionnement de l’Église reste protégé. La famille reçoit des contacts, mais la communauté mesure la distance entre orientation et accueil.",tension:"Une institution chrétienne peut-elle limiter son aide au nom de sa mission spécifique lorsqu’un besoin vital est devant elle ?"}
    ]
  },
  {
    id:"e_donor", title:"Le don conditionnel", meta:"Dilemme 2 · Argent et indépendance",
    body:["Un entrepreneur propose un don très important pour financer le travail jeunesse. Il demande en échange qu’un proche soit intégré au conseil de l’association et que son entreprise soit publiquement remerciée à chaque événement."],
    voices:[["Léa","Cet argent permettrait d’accompagner des dizaines de jeunes que nous refusons aujourd’hui faute de moyens."],["Claire","Un don qui achète de l’influence transforme silencieusement la gouvernance."]],
    prompt:"Quelle réponse choisissez-vous ?",
    options:[
      {text:"Accepter, car les bénéfices concrets pour les jeunes dépassent les réserves sur la visibilité du donateur.",scores:{ethics:.45,governance:-.65,mission:.35},out:"Le programme jeunesse se développe rapidement. L’influence informelle du donateur devient cependant difficile à contester.",tension:"Une bonne finalité peut-elle justifier une dépendance qui modifie les rapports de pouvoir ?"},
      {text:"Accepter la reconnaissance publique, mais refuser toute place garantie dans la gouvernance.",scores:{ethics:.05,governance:.2,mission:.25},out:"Un compromis est trouvé. Le donateur finance le projet sans droit formel, mais son importance continue de peser dans les conversations.",tension:"L’absence de pouvoir juridique suffit-elle à prévenir un pouvoir réel ?"},
      {text:"Refuser les conditions et n’accepter le don que s’il devient sans contrepartie institutionnelle.",scores:{ethics:-.55,governance:.55},out:"Le conseil protège son indépendance. Le don est fortement réduit, obligeant le projet à avancer plus lentement.",tension:"La liberté institutionnelle justifie-t-elle de renoncer à un bien important qui aurait pu être réalisé ?"},
      {text:"Refuser entièrement le don afin d’éviter toute ambiguïté future.",scores:{ethics:-1,governance:.75,mission:-.15},out:"La limite est incontestable. Certains membres admirent la cohérence ; d’autres voient une pureté coûteuse pour les bénéficiaires.",tension:"Une règle très protectrice peut-elle devenir indifférente aux conséquences de son application ?"}
    ]
  },
  {
    id:"e_violence", title:"Protéger avant de réconcilier", meta:"Dilemme 3 · Violence et couple",
    body:["Une personne confie subir des violences répétées de son conjoint, également membre actif de l’Église. Elle demande que l’information reste absolument secrète et dit ne pas être prête à partir. Le conjoint souhaite commencer une thérapie de couple."],
    voices:[["La personne","Je veux de l’aide, mais je ne veux pas perdre le contrôle de ce qui va arriver."],["Samuel","Une démarche de couple peut être dangereuse lorsque l’un exerce déjà une domination."]],
    prompt:"Quelle priorité doit guider l’accompagnement ?",
    options:[
      {text:"Organiser d’abord la mise en sécurité et l’aide spécialisée, même si cela limite la confidentialité demandée.",scores:{pastoral:.85,ethics:.25,governance:.35},out:"La protection devient prioritaire et des professionnels sont associés. La personne se sent à la fois soutenue et partiellement dépossédée du contrôle du récit.",tension:"Comment protéger sans reproduire une logique de décision prise à la place de la personne ?"},
      {text:"Respecter son rythme et sa demande de confidentialité tout en préparant avec elle un plan de sécurité.",scores:{pastoral:1,ethics:.8,governance:-.25},out:"La confiance est préservée et un plan concret est élaboré. Le risque demeure toutefois présent plus longtemps.",tension:"Le respect de l’autonomie peut-il devenir insuffisant lorsque le danger est grave et répétitif ?"},
      {text:"Proposer une médiation et une thérapie de couple sous contrôle pastoral strict.",scores:{pastoral:-.45,governance:.25,ethics:-.35},out:"La démarche commune donne rapidement au conjoint de nouvelles informations sur ce qui a été confié. Le rapport de force se déplace peu.",tension:"La recherche de réconciliation peut-elle précéder la fin effective de la violence et de la domination ?"},
      {text:"Convoquer publiquement le conjoint et imposer une séparation immédiate comme condition de maintien dans l’Église.",scores:{ethics:-.75,governance:.65,pastoral:-.1},out:"Une limite ferme est posée. La communauté prend position, mais la personne concernée subit aussi les conséquences d’une procédure qu’elle ne maîtrisait pas.",tension:"Une action ferme contre l’auteur peut-elle être juste tout en aggravant le risque ou la perte de contrôle de la victime ?"}
    ]
  },
  {
    id:"e_politics", title:"Une chaire électorale", meta:"Dilemme 4 · Foi et politique",
    body:["À l’approche d’une élection, plusieurs responsables estiment qu’un candidat défend nettement mieux les valeurs chrétiennes. Ils souhaitent l’inviter au culte et recommander explicitement son programme."],
    voices:[["Marc","Le silence de l’Église est aussi un choix politique lorsque des principes essentiels sont en jeu."],["Anna","La table du Christ ne doit pas devenir l’annexe spirituelle d’un parti."]],
    prompt:"Quelle ligne adoptez-vous ?",
    options:[
      {text:"Soutenir publiquement le candidat considéré comme le plus cohérent avec les convictions chrétiennes.",scores:{mission:.35,governance:-.2,ethics:-.7},out:"Le message est clair et mobilisateur. Des membres qui partagent la foi mais pas ce choix politique se sentent marginalisés.",tension:"Une communauté peut-elle identifier publiquement une option politique sans confondre unité de foi et jugement prudentiel ?"},
      {text:"Présenter les grands principes chrétiens et comparer les programmes sans donner de consigne de vote.",scores:{ethics:-.1,mission:.3,pastoral:.25},out:"L’Église assume une parole publique sans transformer le discernement en ordre. Les conclusions restent cependant faciles à deviner.",tension:"Une neutralité formelle suffit-elle lorsque la sélection des sujets oriente déjà fortement le jugement ?"},
      {text:"Organiser un échange pluraliste avec plusieurs sensibilités politiques représentées dans l’Église.",scores:{ethics:.65,governance:-.35,pastoral:.5},out:"Le débat révèle des désaccords profonds mais légitimes. La communauté apprend à ne pas mesurer la fidélité chrétienne à un vote unique.",tension:"Le pluralisme risque-t-il de placer toutes les options sur le même plan moral ?"},
      {text:"Ne pas utiliser le culte ou l’autorité pastorale pour intervenir directement dans le choix électoral.",scores:{mission:-.25,ethics:.25,worship:.35},out:"L’espace cultuel reste commun. Certains regrettent que l’Église n’aide pas davantage à discerner les conséquences publiques de la foi.",tension:"Préserver la communion du culte conduit-il à privatiser excessivement la responsabilité politique ?"}
    ]
  },
  {
    id:"e_truth", title:"Dire toute la vérité ?", meta:"Dilemme 5 · Vérité et protection",
    body:["Une bénévole apprend qu’une adolescente a fait une erreur grave. L’adolescente veut réparer discrètement et craint qu’une révélation complète à sa famille provoque une réaction disproportionnée et humiliante."],
    voices:[["L’adolescente","Je veux assumer ce que j’ai fait. Je ne veux pas être détruite publiquement pour cela."],["Léa","La vérité chrétienne n’est pas seulement l’exposition maximale de toutes les informations."]],
    prompt:"Comment articuler vérité et protection ?",
    options:[
      {text:"Dire immédiatement toute la vérité aux responsables familiaux compétents, quelles que soient les conséquences relationnelles.",scores:{ethics:-1,pastoral:-.55,authority:-.2},out:"La situation devient transparente, mais la réaction familiale produit une humiliation durable et détourne l’attention de la réparation.",tension:"L’exigence de vérité porte-t-elle aussi la responsabilité de la manière et du contexte de sa révélation ?"},
      {text:"Accompagner l’adolescente pour qu’elle dise elle-même la vérité dans un cadre préparé et protecteur.",scores:{ethics:.25,pastoral:.85},out:"La vérité est dite avec une médiation. La responsabilité demeure personnelle, tandis que le risque d’écrasement est limité.",tension:"La préparation protectrice respecte-t-elle la vérité ou contrôle-t-elle trop fortement ses effets ?"},
      {text:"Permettre une réparation discrète sans révélation complète si personne n’est exposé à un risque nouveau.",scores:{ethics:.8,pastoral:.55},out:"Le tort est réparé et l’adolescente évite l’exposition. Certains estiment néanmoins qu’une part importante de la vérité reste administrée par quelques personnes.",tension:"Une vérité partielle peut-elle être moralement juste lorsqu’elle protège sans maintenir un dommage ?"},
      {text:"Laisser l’adolescente décider seule de ce qu’elle dira, car elle doit rester propriétaire de son histoire.",scores:{ethics:1,governance:-.65,pastoral:.35},out:"Son autonomie est respectée. La bénévole doit cependant vivre avec l’incertitude sur la réparation et les conséquences pour d’autres.",tension:"La propriété de son récit suffit-elle lorsque des responsabilités envers autrui sont également engagées ?"}
    ]
  },
  {
    id:"e_exclusion", title:"Une personne difficile à intégrer", meta:"Dilemme 6 · Inclusion et capacité communautaire",
    body:["Un adulte présentant un handicap psychique souhaite participer à toutes les activités. Ses interventions imprévisibles fatiguent les bénévoles et perturbent parfois les rencontres. Sa famille demande une inclusion complète sans conditions particulières."],
    voices:[["La famille","Il a déjà été exclu partout au nom de contraintes raisonnables."],["Léa","L’inclusion réelle demande des moyens, pas seulement une déclaration de principe."]],
    prompt:"Quelle réponse communautaire vous paraît juste ?",
    options:[
      {text:"L’accueillir dans toutes les activités sans restriction, quitte à demander davantage aux bénévoles.",scores:{mission:1,ethics:.75,pastoral:.45},out:"La présence devient réellement ordinaire, mais plusieurs bénévoles s’épuisent et certaines activités perdent leur stabilité.",tension:"L’inclusion peut-elle reposer durablement sur une disponibilité illimitée de personnes non formées ?"},
      {text:"Construire avec lui et sa famille un accompagnement spécifique, avec des limites révisables.",scores:{pastoral:.9,ethics:.35,governance:.15},out:"Un cadre individualisé rend la participation plus stable. La famille apprécie l’effort, tout en craignant que la différence reste institutionnalisée.",tension:"Une adaptation personnalisée favorise-t-elle l’inclusion ou maintient-elle la personne dans un statut à part ?"},
      {text:"Limiter sa participation aux activités où l’équipe se sent capable de l’accueillir correctement.",scores:{ethics:-.35,pastoral:.1,governance:.45},out:"Les activités choisies se passent mieux, mais l’accès dépend principalement du confort et des ressources de l’institution.",tension:"Une limite réaliste devient-elle une exclusion lorsque l’institution ne cherche pas activement à augmenter sa capacité ?"},
      {text:"Orienter vers une structure spécialisée mieux équipée que l’Église.",scores:{mission:-.65,ethics:-.6,governance:.55},out:"La famille reçoit une orientation compétente, mais comprend que la communauté chrétienne ne se considère pas comme un lieu d’appartenance possible.",tension:"Reconnaître ses limites dispense-t-il une communauté de transformer ses pratiques pour accueillir la vulnérabilité ?"}
    ]
  },
  {
    id:"e_discipline", title:"Une faute devenue publique", meta:"Dilemme 7 · Discipline et réputation",
    body:["La faute d’un membre connu est révélée sur les réseaux sociaux. Les faits sont sérieux et partiellement reconnus, mais plusieurs informations restent incertaines. Les médias locaux demandent une réaction immédiate de l’Église."],
    voices:[["Claire","Le silence peut protéger une enquête juste, mais il peut aussi sembler protéger l’institution."],["Samuel","La première communication doit penser aux personnes atteintes, pas seulement à notre réputation."]],
    prompt:"Quelle stratégie adoptez-vous ?",
    options:[
      {text:"Suspendre immédiatement la personne et publier une déclaration claire avant la fin de l’examen interne.",scores:{ethics:-.55,governance:.7,pastoral:-.1},out:"L’Église montre qu’elle prend les faits au sérieux. La déclaration contient toutefois des formulations difficiles à corriger lorsque certains éléments évoluent.",tension:"Une réaction rapide protège-t-elle les personnes ou risque-t-elle de préjuger ce qui n’est pas encore établi ?"},
      {text:"Annoncer la suspension provisoire, le processus d’examen et les mesures de protection, sans conclure sur les faits.",scores:{ethics:.05,governance:.55,pastoral:.45},out:"La communauté communique ce qu’elle fait sans prétendre savoir ce qu’elle ignore. L’attente reste inconfortable mais les rôles sont clarifiés.",tension:"Une communication procédurale peut-elle paraître trop froide lorsque des personnes attendent une reconnaissance morale immédiate ?"},
      {text:"Ne rien communiquer avant d’avoir établi les faits avec suffisamment de certitude.",scores:{ethics:-.25,governance:.2,pastoral:-.45},out:"L’examen est plus protégé, mais le silence est interprété comme une stratégie de défense institutionnelle.",tension:"La prudence factuelle peut-elle devenir une injustice symbolique envers ceux qui ont déjà parlé ?"},
      {text:"Confier l’examen et la communication à une instance extérieure indépendante.",scores:{governance:1,ethics:.35,pastoral:.25},out:"Le regard extérieur renforce la crédibilité du processus. La communauté accepte cependant de perdre une part importante du contrôle de la situation.",tension:"L’indépendance extérieure garantit-elle la justice ou déplace-t-elle seulement la responsabilité ?"}
    ]
  },
  {
    id:"e_ecumenism", title:"Servir avec une autre Église", meta:"Dilemme 8 · Coopération et identité",
    body:["Une paroisse d’une tradition très différente propose de gérer ensemble une permanence alimentaire. Les deux communautés ne partagent pas la même compréhension des sacrements, du ministère et de certains sujets éthiques."],
    voices:[["Anna","Nous pouvons servir ensemble sans prétendre que toutes nos doctrines sont identiques."],["Marc","Une coopération visible peut être comprise comme une reconnaissance ecclésiale plus large que ce que nous voulons dire."]],
    prompt:"Jusqu’où coopérer ?",
    options:[
      {text:"Créer un projet pleinement commun, y compris des temps réguliers de prière et de célébration.",scores:{mission:.85,authority:.55,worship:.45,sacraments:.2},out:"La coopération devient un signe public d’unité. Les différences doctrinales apparaissent rapidement dans les célébrations communes.",tension:"L’unité vécue peut-elle précéder un accord plus profond sur la nature de l’Église et des sacrements ?"},
      {text:"Coopérer sur l’action sociale et la prière, tout en maintenant des célébrations sacramentelles séparées.",scores:{mission:.7,authority:.15,sacraments:.05},out:"Le service et la prière rapprochent les communautés, tandis que les frontières ecclésiales restent explicites.",tension:"Cette distinction est-elle honnête ou maintient-elle artificiellement séparées des communautés qui agissent déjà comme partenaires ?"},
      {text:"Coopérer uniquement sur la logistique sociale, sans dimension spirituelle commune officielle.",scores:{mission:.35,authority:-.25,sacraments:-.2},out:"Le projet fonctionne efficacement et évite la confusion cultuelle. Certains bénévoles trouvent cependant étrange de servir ensemble sans jamais prier ensemble.",tension:"La prudence doctrinale peut-elle appauvrir le témoignage commun au point de le rendre purement technique ?"},
      {text:"Développer un projet séparé afin que l’aide demeure clairement liée à l’identité de chaque Église.",scores:{mission:-.45,authority:-.65,governance:-.25},out:"L’identité est préservée, mais les ressources sont dupliquées et l’impact global diminue.",tension:"La protection de l’identité confessionnelle justifie-t-elle une moindre efficacité au service des personnes ?"}
    ]
  },
  {
    id:"e_climate", title:"Un investissement coûteux", meta:"Dilemme 9 · Création et finances",
    body:["L’Église pourrait réduire fortement l’impact environnemental de son bâtiment, mais les travaux absorberaient pendant plusieurs années une part importante du budget de mission et d’aide sociale."],
    voices:[["Samuel","Le soin de la création ne peut pas rester un thème de prédication sans conséquences matérielles."],["Léa","Les personnes que nous aidons aujourd’hui ne peuvent pas attendre les bénéfices futurs du bâtiment."]],
    prompt:"Quelle priorité donnez-vous ?",
    options:[
      {text:"Réaliser immédiatement les travaux comme expression concrète de la responsabilité envers la création.",scores:{mission:.9,ethics:.55,governance:.2},out:"Le bâtiment devient exemplaire, mais plusieurs programmes humains doivent être réduits pendant la période de financement.",tension:"Une responsabilité à long terme peut-elle justifier une diminution immédiate de l’aide aux personnes présentes ?"},
      {text:"Échelonner les travaux et accepter un résultat moins ambitieux pour préserver les autres missions.",scores:{mission:.45,ethics:.25,pastoral:.25},out:"La transition est plus lente mais aucun domaine n’est totalement sacrifié. Certains regrettent une réponse proportionnée mais peu courageuse.",tension:"Le compromis progressif est-il un discernement équilibré ou une manière de ne jamais assumer le coût réel d’une conviction ?"},
      {text:"Donner priorité aux programmes d’évangélisation et de solidarité ; le bâtiment reste un moyen secondaire.",scores:{mission:-.45,ethics:-.4},out:"Les actions humaines continuent sans réduction. L’impact matériel de la communauté reste cependant largement inchangé.",tension:"La priorité aux personnes permet-elle de repousser indéfiniment une responsabilité collective envers la création ?"},
      {text:"Soumettre le choix à un vote de l’assemblée après présentation transparente des coûts et des effets.",scores:{governance:-.85,ethics:.1},out:"La décision devient collectivement assumée. Le débat révèle toutefois que la majorité ne dispose pas toujours des mêmes connaissances techniques.",tension:"La légitimité démocratique garantit-elle un discernement juste sur des conséquences complexes et différées ?"}
    ]
  },
  {
    id:"e_conscience", title:"La conscience minoritaire", meta:"Dilemme 10 · Communion et désaccord",
    body:["L’Église adopte après un long processus une position éthique officielle. Une minorité demeure en désaccord, mais souhaite rester membre, servir et enseigner sur d’autres sujets sans promouvoir publiquement sa position."],
    voices:[["Claire","Une confession commune a besoin de frontières, mais toutes les divergences n’ont pas le même poids."],["Marc","Autoriser le désaccord privé peut créer une doctrine officielle que personne n’est réellement tenu de croire."]],
    prompt:"Quelle place donner à cette minorité ?",
    options:[
      {text:"Exiger l’adhésion intérieure à la position officielle pour conserver toute responsabilité d’enseignement.",scores:{authority:-.7,ethics:-.8,governance:.25},out:"La cohérence doctrinale est forte. Plusieurs personnes honnêtes quittent cependant la communauté plutôt que de simuler un accord.",tension:"Une institution peut-elle exiger une conviction intérieure, ou seulement une conduite et une loyauté publiques ?"},
      {text:"Autoriser le désaccord privé et l’enseignement sur d’autres sujets, avec une obligation de présenter loyalement la position commune.",scores:{ethics:.35,pastoral:.55,authority:-.15},out:"La communauté distingue adhésion complète et loyauté. Certains craignent une ambiguïté durable, d’autres y voient une maturité confessionnelle.",tension:"La loyauté dans le désaccord renforce-t-elle la communion ou installe-t-elle une double parole ?"},
      {text:"Permettre aussi un désaccord public argumenté dans des espaces identifiés de dialogue.",scores:{ethics:.85,governance:-.45,pastoral:.45},out:"Le débat demeure vivant et transparent. La position officielle devient plus contestable et doit être régulièrement défendue.",tension:"Une doctrine commune reste-t-elle réellement normative lorsqu’elle peut être publiquement combattue par ses propres responsables ?"},
      {text:"Ne pas adopter de position institutionnelle sur les sujets qui divisent durablement des chrétiens sincères.",scores:{ethics:1,authority:.15,governance:-.7},out:"La communion évite une frontière explicite, mais les décisions pastorales concrètes deviennent variables selon les responsables.",tension:"L’absence de doctrine commune protège-t-elle la diversité ou transfère-t-elle silencieusement le pouvoir aux décisions locales ?"}
    ]
  }
];

const MODE_DEFINITIONS = {
  doctrine:{
    id:"doctrine", number:"I", title:"Mes convictions", short:"Questionnaire doctrinal", tag:"Chemin théorique",
    description:"Définir explicitement ce que vous croyez sur l’Écriture, le salut, le baptême, l’Église, les dons et la mission.",
    lead:"Un questionnaire direct pour cartographier vos convictions déclarées. Chaque réponse peut être indiquée comme conviction ferme, position actuelle ou question encore ouverte.",
    details:["12 questions doctrinales","Degré de certitude pris en compte","Environ 8 à 12 minutes"],
    notice:"Ce mode est précis pour les doctrines explicites, mais il ne montre pas encore comment vous les appliquez face à des personnes et à des conséquences réelles.",
    data:DOCTRINE, tone:"theory", icon:"∴"
  },
  narrative:{
    id:"narrative", number:"II", title:"Chemins de foi", short:"Narration personnelle", tag:"Chemin existentiel",
    description:"Suivre des histoires de doute, d’appel, de souffrance, d’expérience spirituelle, de pardon et d’appartenance.",
    lead:"Vous ne dirigez pas une institution. Vous accompagnez des personnes dont la foi traverse une épreuve. Vos réponses révèlent votre théologie pastorale et votre manière d’interpréter l’expérience.",
    details:["8 récits humains","Choix sans réponse parfaite","Environ 10 à 14 minutes"],
    notice:"Les personnages sont fictifs. Les situations cherchent à faire apparaître vos priorités, non à évaluer votre capacité de conseil pastoral professionnel.",
    data:NARRATIVE, tone:"narrative", icon:"↝"
  },
  church:{
    id:"church", number:"III", title:"L’Église de l’Espérance", short:"Simulation décisionnelle", tag:"Chemin pratique",
    description:"Prendre pendant une année les décisions d’une Église en transition : gouvernance, baptême, prophétie, budget, ministères et crise doctrinale.",
    lead:"Vous entrez au conseil d’une communauté protestante évangélique traversée par plusieurs sensibilités. Les décisions ont des conséquences et certaines situations font écho aux choix précédents.",
    details:["11 dossiers ecclésiaux","Personnages récurrents","Environ 15 à 20 minutes"],
    notice:"Aucune option ne représente la réponse officiellement correcte. Chaque modèle protège certaines valeurs et accepte certains risques.",
    data:S, tone:"church", icon:"⌂"
  },
  ethics:{
    id:"ethics", number:"IV", title:"Foi et dilemmes", short:"Discernement éthique", tag:"Chemin éthique",
    description:"Arbitrer entre principes, conséquences, conscience, protection des personnes, justice et responsabilité institutionnelle.",
    lead:"Dix situations confrontent plusieurs biens légitimes : vérité et protection, hospitalité et responsabilité, unité et conscience, mission et indépendance.",
    details:["10 dilemmes éthiques","Priorités et risques explicités","Environ 12 à 16 minutes"],
    notice:"Ce parcours n’établit pas un classement entre profils « conservateur » et « progressiste ». Il analyse surtout votre méthode de discernement.",
    data:ETHICS, tone:"ethics", icon:"⚖"
  }
};
