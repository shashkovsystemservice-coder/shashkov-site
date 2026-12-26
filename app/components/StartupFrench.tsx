"use client";

import { useState } from "react";
import Image from "next/image";
import "./StartupNext.css";
import "./StartupEnglish.css";

const mapExamples = [
  {
    id: "customer",
    question: "Quel est le bon client pour cette entreprise ?",
    chain: ["Marché", "Segments", "ICP", "Situation d’achat", "Besoins clients", "Proposition de valeur"],
    title: "Passer d’un public large à une situation d’achat précise.",
    text: "Le système doit relier la structure du marché, l’attractivité des segments, le profil client idéal et le besoin que le client cherche à satisfaire. La définition du client n’est pas une étiquette isolée : elle influence le positionnement, la conception de l’offre, les canaux et les priorités commerciales.",
  },
  {
    id: "value",
    question: "Pourquoi les clients devraient-ils choisir cette entreprise ?",
    chain: ["Besoins clients", "Alternatives", "Proposition de valeur", "Positionnement", "Preuves", "Offre"],
    title: "Une différence revendiquée n’est pas automatiquement un avantage concurrentiel.",
    text: "La promesse de l’entreprise doit être comparée aux priorités des clients et aux alternatives disponibles. Le système relie la proposition de valeur aux preuves qui la soutiennent et à la capacité réelle de l’entreprise à tenir sa promesse.",
  },
  {
    id: "growth",
    question: "Qu’est-ce qui limite la croissance ?",
    chain: ["Objectif d’entreprise", "Preuves de marché", "Parcours client", "Processus de vente", "Capacités", "Contrainte principale"],
    title: "Ne pas prescrire un outil marketing avant de comprendre la contrainte.",
    text: "Des ventes faibles peuvent être liées au choix du marché, à l’adéquation client, à la valeur du produit, au prix, à la confiance, à la distribution ou à l’exécution. Le système aide à déterminer ce qu’il faut examiner avant d’engager des ressources.",
  },
] as const;

const managementTools = [
  {
    name: "Stratégie",
    question: "Où et comment l’entreprise doit-elle se positionner face à la concurrence ?",
    detail: "Évaluer la situation de l’entreprise, les marchés, clients, la valeur, le positionnement et les alternatives stratégiques avant de choisir les priorités.",
    result: "Une orientation stratégique argumentée, des priorités et initiatives.",
    stage: "Méthodologie documentée et instrument sur tableur ; un prototype interactif limité existe. L’implémentation logicielle complète et l’intégration sont en développement.",
  },
  {
    name: "Plan annuel",
    question: "Que faut-il réaliser pendant l’année ?",
    detail: "Traduire les choix stratégiques en objectifs, initiatives, activités, responsabilités, échéances, ressources et résultats mesurables.",
    result: "Un programme annuel relié aux priorités stratégiques.",
    stage: "Méthodologie documentée et instrument sur tableur ; implémentation logicielle et intégration à réaliser.",
  },
  {
    name: "Budget",
    question: "Quelles ressources le plan nécessitera-t-il ?",
    detail: "Relier les activités prévues aux quantités, coûts, capacités internes, dépenses externes et contraintes financières.",
    result: "Un plan de ressources et un budget reliés aux activités.",
    stage: "Instrument budgétaire sur tableur ; certains calculs testés. Implémentation logicielle intégrée à réaliser.",
  },
  {
    name: "Pilotage et contrôle",
    question: "Qu’est-ce qui fonctionne et que faut-il changer ?",
    detail: "Comparer les objectifs aux résultats réels, examiner les écarts, revoir les hypothèses et identifier quand les plans ou décisions stratégiques doivent être réexaminés.",
    result: "Un cycle de pilotage, d’apprentissage et de décisions correctives.",
    stage: "Méthodologie et module numérique en cours de conception.",
  },
] as const;

export default function StartupFrench() {
  const [mapChoice, setMapChoice] = useState(0);
  const [managementChoice, setManagementChoice] = useState(0);
  const selectedMap = mapExamples[mapChoice];
  const selectedTool = managementTools[managementChoice];

  return (
    <main className="sn sn-en sn-fr" id="top" lang="fr">
      <nav className="product-nav">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Accueil Marketing Studio">
            <span className="wordmark">
              <strong>MARKETING STUDIO</strong>
              <em>CARTOGRAPHIE · RECHERCHE · STRATÉGIE · PILOTAGE</em>
            </span>
          </a>
          <div className="nav-end">
            <div className="links">
              <a href="/en/startup-next" lang="en" aria-label="English version">EN</a>
              <a href="/fr/startup-next" aria-current="page">FR</a>
              <a href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Démo interactive ↗︎</a>
              <a href="#innovation">Innovation</a>
              <a href="#architecture">Produit</a>
              <a href="#map">Marketing Map</a>
              <a href="#management">Pilotage</a>
              <a href="#progress">Avancement</a>
              <a href="#stage">Stade de développement</a>
              <a href="#pilot">Pilotes</a>
            </div>
          </div>
        </div>
      </nav>

      <header className="startup-hero en-hero" id="intro">
        <div className="wrap">
          <div className="en-overview">
            <div className="new-status"><span className="new-status-dot" aria-hidden="true" />PROJET TECHNOLOGIQUE EN PHASE DE PRÉ-AMORÇAGE</div>
            <div className="hero-mission">Le marketing professionnel ne devrait pas être réservé aux grandes entreprises.</div>
            <h1>Donner aux petites entreprises accès au travail d’une équipe marketing professionnelle.</h1>
            <p className="en-overview-intro" style={{marginBottom:12}}><strong>Notre priorité est la recherche professionnelle, l’aide à la prise de décisions commerciales fondées sur des preuves et le pilotage du marketing, plutôt que l’automatisation de la promotion.</strong></p>
            <p className="en-overview-intro">Marketing Studio développe un système logiciel B2B destiné à permettre aux dirigeants de PME d’obtenir des résultats marketing professionnels sans devoir définir au préalable la tâche spécialisée ni la méthode à employer.</p>
            <p className="en-overview-innovation"><strong>Notre hypothèse d’innovation : réorganiser le travail marketing professionnel.</strong> Le système logiciel envisagé détermine le travail dont une PME a besoin, encadre son exécution assistée par l’IA à l’aide de méthodes professionnelles et de contrôles des preuves, et conserve les fondements des résultats pour permettre leur réexamen ciblé lorsque les informations évoluent. L’objectif est de réduire le besoin de compétences marketing préalables sans simplifier le métier lui-même.</p>
            <div className="en-overview-actions">
              <a className="en-review-primary" href="#research-collaboration">Évaluation indépendante par des experts <span aria-hidden="true">→</span></a>
              <a className="en-review-secondary" href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Explorer la démo interactive <span aria-hidden="true">↗︎</span></a>
            </div>
            <p className="en-evidence-note">Spécifications méthodologiques, prototypes et rapports expérimentaux disponibles sur demande pour une évaluation indépendante.</p>
            <section className="en-overview-evidence" aria-label="Aperçu du développement documenté">
              <div className="en-overview-label">APERÇU DU DÉVELOPPEMENT DOCUMENTÉ</div>
              <div className="en-overview-metrics">
                {[["13","Domaines marketing"],["185","Entités marketing"],["21","Projets de spécifications d’opérations professionnelles"],["Environnement IA","Intégration expérimentale · test réel partiel"]].map(([value,label])=><div key={value}><strong>{value}</strong><small>{label}</small></div>)}
              </div>
            <div className="hero-proof">
              <span>ÉTAT DU DÉVELOPPEMENT</span>
              <strong>
                Une méthodologie documentée, des protocoles de recherche, des outils algorithmiques et sur tableur ainsi qu’un prototype de démonstration interactif existent. L’intégration de l’IA progresse dans un environnement de recherche expérimental distinct ; le produit intégré complet n’est pas encore achevé.
              </strong>
            </div>
            </section>
            <nav className="en-overview-links" aria-label="Explorer le projet en détail">
              <a href="#innovation">Innovation et recherche <span aria-hidden="true">↓</span></a>
              <a href="#architecture">Architecture <span aria-hidden="true">↓</span></a>
              <a href="#stage">Développement et preuves <span aria-hidden="true">↓</span></a>
              <a href="#pilot">Collaboration pilote <span aria-hidden="true">↓</span></a>
            </nav>
            <div className="en-overview-context">
              <div>
                <p className="en-context-label">LE BESOIN DES ENTREPRISES</p>
                <p>Les petites entreprises sont confrontées aux mêmes questions de marketing stratégique que les grandes, mais disposent souvent de ressources professionnelles et financières moindres. L’accès à l’expertise ne se limite pas à acheter des outils ou des conseils : il faut déterminer le travail professionnel nécessaire et juger si ses résultats sont suffisants.</p>
              </div>
              <div>
                <p className="en-context-label">UN SYSTÈME INTÉGRÉ ENVISAGÉ · TROIS CAPACITÉS INTERCONNECTÉES</p>
                <h2>D’une question d’entreprise à des décisions marketing éclairées.</h2>
                <p>Les résultats visés vont du diagnostic d’entreprise, de l’étude du marché ou des concurrents et de l’évaluation des alternatives à la stratégie, aux plans annuels, aux budgets et au suivi des performances. Les dirigeants n’ont pas à organiser eux-mêmes le processus professionnel ; ils restent responsables des décisions de l’entreprise.</p><p>Par exemple, une entreprise envisageant un nouveau marché pourrait obtenir une comparaison de concurrents comprenant des constats reliés aux sources, les lacunes des preuves et les implications pour sa décision.</p>
              </div>
            </div>
            <section className="en-market-scope" id="marketing-scope" aria-labelledby="ms-marketing-scope">
              <div className="en-context-label">NOTRE VISION DU MARKETING</div>
              <h2 id="ms-marketing-scope">Le marketing ne se limite pas à la promotion.</h2>
              <p>Le marketing est un travail professionnel qui consiste à comprendre les marchés et les clients, à définir la valeur qui leur est proposée et à organiser les activités permettant de traduire les décisions commerciales en résultats. Nous distinguons trois domaines de travail interdépendants.</p>
              <div className="en-company-model-grid en-market-scope-grid">
                <div className="en-market-scope-focus"><span>01 · CŒUR DE MARKETING STUDIO</span><strong>Études et décisions commerciales</strong><small>Comprendre les marchés, les clients et les concurrents. Évaluer les alternatives, choisir les segments cibles, préciser l’offre, le positionnement et les prix.</small></div>
                <div className="en-market-scope-focus"><span>02 · CŒUR DE MARKETING STUDIO</span><strong>Pilotage du marketing</strong><small>Relier les choix stratégiques aux plans annuels, aux budgets et aux objectifs ; examiner les résultats et réviser les décisions si nécessaire.</small></div>
                <div className="en-market-scope-related"><span>03 · DOMAINE CONNEXE</span><strong>Exécution opérationnelle</strong><small>Diffuser des publicités, créer du contenu, gérer les canaux, automatiser le CRM, acquérir et fidéliser les clients.</small></div>
              </div>
              <p className="en-evidence-note"><strong>Notre périmètre :</strong> Marketing Studio est développé pour les deux premiers domaines. Les décisions et les plans peuvent orienter le travail opérationnel, mais l’exécution directe des campagnes, le déploiement de CRM et l’acquisition automatisée de clients ne font pas partie du produit actuellement implémenté. La recherche et l’aide à la décision sont partiellement implémentées ; la stratégie, la planification et la budgétisation disposent d’outils documentés, et le contrôle intégré reste en développement.</p>
            </section>
            <section className="en-company-book" style={{margin:"24px 0"}} aria-labelledby="ms-three-outcomes">
              <div className="eyebrow">TROIS RÉSULTATS COMPLÉMENTAIRES</div>
              <h2 id="ms-three-outcomes">Résoudre un problème. Capitaliser les connaissances. Développer les compétences.</h2>
              <p>Le travail marketing professionnel reste la finalité première. Ce même travail vise trois résultats complémentaires :</p>
              <div className="en-company-model-grid" style={{marginTop:16}}>
                <div><span>01 · RÉSULTAT PROFESSIONNEL</span><strong>Réaliser le travail nécessaire</strong><small>Recherche, analyse, stratégie ou décision de gestion étayée par des méthodes appropriées et des preuves.</small></div>
                <div><span>02 · CONNAISSANCES DE L’ENTREPRISE</span><strong>Capitaliser les acquis</strong><small>Conserver les faits vérifiés, les hypothèses, les fondements des décisions et leurs dépendances dans Marketing State pour les travaux ultérieurs.</small></div>
                <div><span>03 · COMPÉTENCES DE L’UTILISATEUR</span><strong>Apprendre en situation de travail</strong><small>Explorer, si on le souhaite, pourquoi une méthode a été choisie, comment les preuves ont été évaluées et pourquoi une décision est justifiée, à partir d’une question réelle de l’entreprise.</small></div>
              </div>
              <p className="en-evidence-note">Le troisième résultat constitue une hypothèse pédagogique, et non un effet d’apprentissage démontré ni un substitut à la formation professionnelle.</p>
            </section>
            <div className="en-overview-founder">
          <a className="founder-intro" href="#founder" aria-label="À propos du fondateur Vladimir Shashkov">
            <Image src="/about-photo.webp" alt="Vladimir Shashkov" width={80} height={80} />
            <span>
              <strong>Vladimir Shashkov</strong>
              <small>Fondateur · Plus de 25 ans d’expérience en entreprise et en marketing</small>
              <em>Parcours du fondateur →</em>
            </span>
          </a>
            </div>
          </div>
        </div>
      </header>

      <section className="startup-section en-evidence-section" id="innovation">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">INNOVATION ET FONDEMENTS SCIENTIFIQUES</div>
            <h2>Ne pas simplifier le métier. Simplifier son accès.</h2>
            <p><strong>L’accès aux outils ne signifie pas l’accès à l’expertise professionnelle.</strong> Deux obstacles liés en découlent. D’une part, un dirigeant sans équipe marketing dédiée peut manquer de compétences pour définir la bonne tâche professionnelle, sélectionner les méthodes et évaluer les résultats. D’autre part, les consultants, les plateformes spécialisées et l’IA généraliste ont leurs propres limites. Le manque d’expertise interne peut rendre leur utilisation efficace encore plus difficile. Marketing Studio est conçu pour répondre conjointement à ces deux obstacles.</p>
            <p>Une enquête sectorielle américaine de 2025 a constaté que 54 % des dirigeants de petites entreprises géraient leur marketing sans salarié ni équipe interne (<a href="https://www.brightlocal.com/research/smb-marketing-2025/" target="_blank" rel="noopener noreferrer">BrightLocal, enquête sectorielle 2025 ↗︎</a>). L’OCDE identifie les compétences, le temps et les coûts comme des obstacles à l’intégration ciblée des technologies (<a href="https://doi.org/10.1787/bf5a9816-en" target="_blank" rel="noopener noreferrer">OCDE D4SME, 2026 ↗︎</a>). Des recherches indiquent également que la capacité de l’IA générative à combler les lacunes d’expertise dépend des compétences de l’utilisateur et de la tâche (<a href="https://digitaleconomy.stanford.edu/publication/the-genai-wall-effect-examining-the-limits-to-horizontal-expertise-transfer-between-occupational-insiders-and-outsiders/" target="_blank" rel="noopener noreferrer">Document de travail Stanford/HBS, 2025 ↗︎</a>).</p>
          </div>
          <div className="en-stage-grid">
            <article><span className="en-stage-mark">01</span><h3>Consultants professionnels et spécialistes externes</h3><p><strong>Évaluer la pertinence et la qualité de l’expertise externe.</strong> Les coûts comprennent le temps des spécialistes et, si nécessaire, les recherches et données supplémentaires.</p><p>Quatre études de cas de conseil auprès de microentreprises ont souligné la nécessité d’adapter les méthodes, de définir conjointement le problème et d’assurer un suivi (<a href="https://doi.org/10.53703/001c.151292" target="_blank" rel="noopener noreferrer">Garrido-Lopez et al., 2026 ↗︎</a>). Une étude portant sur une mission auprès d’une grande entreprise a constaté que les clients évaluent continuellement l’expertise des consultants (<a href="https://vbn.aau.dk/en/publications/expertise-put-to-the-test-how-clients-continually-assess-the-wort/" target="_blank" rel="noopener noreferrer">Elmholdt et al., 2025 ↗︎</a>). L’OCDE identifie le recours ponctuel à l’expertise numérique externe et le transfert limité de connaissances comme des risques de dépendance aux prestataires (<a href="https://www.oecd.org/en/publications/western-balkans-enterprise-survey_a1b14188-en/full-report/component-4.html" target="_blank" rel="noopener noreferrer">OCDE, 2026 ↗︎</a>).</p><p><strong>Notre réponse envisagée :</strong> des méthodes réutilisables et adaptables, des preuves et motifs de décision enregistrés, une connaissance durable de l’entreprise et un apprentissage contextualisé, afin de réduire les coûts et les efforts de coordination.</p></article>
            <article><span className="en-stage-mark">02</span><h3>Outils et plateformes spécialisés</h3><p><strong>Choisir le bon travail et relier les outils.</strong> Un outil peut bien exécuter une tâche spécifique sans établir si celle-ci est la plus nécessaire à l’entreprise. Le dirigeant peut encore devoir choisir et coordonner les outils.</p><p>L’étude de l’OCDE sur le Royaume-Uni souligne la difficulté de choisir des outils numériques adaptés à des besoins opérationnels précis (<a href="https://www.oecd.org/en/publications/sme-technology-adoption-in-the-united-kingdom_5f25ce2a-en/full-report/main-findings-from-the-consultation-process_5320b0bc.html" target="_blank" rel="noopener noreferrer">OCDE, 2026 ↗︎</a>). Des recherches sur les ensembles d’outils des PME d’ingénierie identifient des facteurs d’intégration, humains, organisationnels, méthodologiques et financiers influençant leur mise en œuvre (<a href="https://journals.sagepub.com/doi/10.1177/18479790251383180" target="_blank" rel="noopener noreferrer">Balder et al., 2025 ↗︎</a>).</p><p><strong>Notre réponse envisagée :</strong> déterminer les travaux applicables à partir de Marketing Map, de MASTER et du contexte de l’entreprise, puis relier leurs résultats dans un modèle commun plutôt que d’exiger des dirigeants qu’ils coordonnent eux-mêmes chaque outil.</p></article>
            <article><span className="en-stage-mark">03</span><h3>IA généraliste</h3><p><strong>La fiabilité professionnelle dépend de la formulation des tâches et de la vérification.</strong> L’accès à l’IA ne garantit ni une formulation appropriée de la tâche, ni des méthodes professionnelles rigoureuses, ni un résultat fiable.</p><p>Une étude pilote de 81 résultats d’études de marché B2B produits avec ChatGPT, Gemini et Perplexity a observé des différences selon la formulation des requêtes et l’outil, et proposé des règles d’acceptation, de révision ou de reprise du travail (<a href="https://doi.org/10.1108/jbim-07-2025-0700" target="_blank" rel="noopener noreferrer">Saxena et Mahajan, 2026 ↗︎</a>). Dans la synthèse scientifique, une architecture spécialisée de recherche documentaire a amélioré l’exactitude des citations par rapport à un modèle généraliste (<a href="https://pubmed.ncbi.nlm.nih.gov/41639446/" target="_blank" rel="noopener noreferrer">Asai et al., Nature, 2026 ↗︎</a>). Une étude d’un développeur a constaté que les explications des modèles de raisonnement pouvaient omettre des facteurs influençant la réponse (<a href="https://www.anthropic.com/research/reasoning-models-dont-say-think" target="_blank" rel="noopener noreferrer">Recherche Anthropic, 2025 ↗︎</a>).</p><p><strong>Notre réponse envisagée :</strong> des contrats d’opérations professionnelles et des exigences de preuves encadrent le travail assisté par l’IA. Les méthodes, sources, contrôles et motifs de décision enregistrés permettent le réexamen, plutôt que de se fier aux seules explications générées.</p></article>
          </div>
          <div className="en-company-book"><strong>L’innovation proposée : réorganiser le travail marketing professionnel</strong><p>L’innovation proposée concerne l’organisation du travail marketing professionnel et la manière dont les PME y accèdent. Nous partons de la discipline elle-même : Marketing Map décrit ses concepts et relations ; MASTER spécifie les conditions d’application des opérations, leurs exigences et les critères d’acceptation des résultats. Associés aux connaissances propres à l’entreprise, ces fondements visent à déterminer le travail nécessaire et suffisant pour répondre au besoin d’un non-spécialiste, en sélectionnant et combinant des méthodes professionnelles spécialisées, avec des prérequis explicites, des contrôles de preuves et des retours lorsque les fondements sont insuffisants.</p><p>L’IA assiste certaines opérations intellectuelles sous des règles professionnelles, aux côtés des contrôles logiciels et du jugement humain. L’objectif est de réduire le besoin d’expertise marketing préalable du dirigeant tout en conservant les fondements des résultats, en reliant les décisions ultérieures et en favorisant l’apprentissage par le travail. Le dirigeant reste responsable des choix de l’entreprise.</p><p>Les systèmes de gestion marketing existants combinent également procédures structurées, contexte d’entreprise et gouvernance. La méthode proposée pour déterminer le travail nécessaire est au cœur de notre validation comparative : qualité des résultats, effort humain et coût total de réalisation. Aucune supériorité n’a été établie.</p><p>Un autre objectif de conception est d’étendre les capacités professionnelles du système par l’étude systématique, la validation et l’intégration de méthodes spécialisées et de l’expérience de résolution de problèmes professionnels dans une architecture méthodologique commune.</p></div>
          <div className="en-company-book"><strong>Recherches éclairant l’architecture proposée</strong><p>La taxonomie marketing-IA du MSI identifie la refonte des processus de travail et l’évaluation de la qualité et de la valeur de l’IA comme des axes de développement (<a href="https://msi.org/working-paper/tracking-progress-of-ai-adoption-a-marketing-applications-taxonomy-and-scorecard/" target="_blank" rel="noopener noreferrer">Keller, Kotler et Richey, 2026 ↗︎</a>). Une expérimentation de terrain INSEAD/HBS auprès de 515 startups souligne la valeur des informations sur la réorganisation des processus de travail autour de l’IA (<a href="https://sites.insead.edu/facultyresearch/research/doc.cfm?did=75343" target="_blank" rel="noopener noreferrer">Kim et al., document de travail 2026 ↗︎</a>). Les recommandations professionnelles d’ESOMAR insistent sur la validation et la documentation dans la recherche assistée par l’IA (<a href="https://preview.esomar.org/resources/publications/10-questions-to-consider-when-using-ai-in-the-research-process" target="_blank" rel="noopener noreferrer">ESOMAR, 2026 ↗︎</a>).</p><p>Ces sources éclairent l’architecture proposée ; elles n’établissent ni l’originalité, ni la conformité, ni l’efficacité de Marketing Studio.</p></div>
        </div>
      </section>

      <section className="startup-section en-architecture" id="architecture">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">01 · ARCHITECTURE DU PRODUIT</div>
            <h2>Trois capacités. Un modèle marketing propre à chaque entreprise.</h2>
            <p>
              Marketing Studio n’est pas un ensemble d’applications marketing indépendantes. Ses trois domaines sont conçus pour travailler sur le même modèle évolutif de l’entreprise et transmettre les connaissances et résultats d’une activité à l’autre.
            </p>
          </div>
          <div className="en-architecture-grid">
            <article className="en-capability en-capability-primary">
              <span className="en-index">01</span>
              <div className="eyebrow">RESEARCH HARNESS</div>
              <h3>Veille économique et concurrentielle</h3>
              <p>
                Recherche structurée sur les entreprises, marchés, clients, produits et concurrents à partir d’informations publiques, de la vérification des sources et de procédures analytiques reproductibles.
              </p>
              <div className="en-output"><strong>Résultat</strong><span>Recherche fondée sur des preuves, avec sources, comparaisons, constats et limites explicites des connaissances.</span></div>
            </article>
            <article className="en-capability">
              <span className="en-index">02</span>
              <div className="eyebrow">MARKETING MAP</div>
              <h3>Des connaissances professionnelles pour comprendre l’entreprise</h3>
              <p>
                Un modèle interconnecté de 13 domaines marketing et 185 entités constitue le fondement professionnel pour comprendre les marchés, clients, produits, la valeur et le positionnement d’une entreprise.
              </p>
              <div className="en-output"><strong>Résultat</strong><span>Un cadre professionnel pour structurer les connaissances marketing de l’entreprise dans Marketing State.</span></div>
            </article>
            <article className="en-capability">
              <span className="en-index">03</span>
              <div className="eyebrow">MARKETING MANAGEMENT SYSTEM</div>
              <h3>Stratégie, planification, budget et pilotage</h3>
              <p>
                Des outils de gestion interconnectés traduisent la recherche et les choix stratégiques en plans annuels, allocation de ressources, exécution et suivi des performances.
              </p>
              <div className="en-output"><strong>Résultat</strong><span>Décisions et plans de gestion reliés au même modèle d’entreprise et aux preuves qui les étayent.</span></div>
            </article>
          </div>
          <div style={{marginTop:32}} aria-label="Architecture méthodologique et technologique proposée">
            <div className="sectionhead" style={{marginBottom:16}}><div className="eyebrow">INNOVATION MÉTHODOLOGIQUE ET TECHNOLOGIQUE</div><h2>Les connaissances professionnelles encadrent le travail professionnel.</h2><p><strong>Le mécanisme proposé utilise des connaissances professionnelles formalisées pour encadrer la détermination, la composition, l’exécution, la validation et la révision du travail.</strong> Notre développement méthodologique synthétise les connaissances académiques en marketing et les pratiques professionnelles par la spécification et l’affinement expérimental. Marketing Map définit les concepts et relations ; MASTER spécifie les opérations professionnelles générales et leurs conditions. Des algorithmes spécialisés fournissent les méthodes concrètes. La couche d’exécution envisagée détermine les méthodes nécessaires, leur combinaison et les prérequis à satisfaire dans le contexte de chaque entreprise, dont les faits, preuves et décisions sont conservés séparément dans Marketing State. L’objectif est d’étendre les capacités professionnelles en intégrant des méthodes validées dans une architecture commune plutôt que de créer des outils isolés pour chaque nouvelle tâche. Parallèlement aux connaissances académiques et aux méthodes spécialisées, nous étudions des cas professionnels et l’expérience de résolution de problèmes marketing afin d’explorer comment ils peuvent enrichir la méthodologie et aider à résoudre des problèmes complexes.</p></div>
            <div className="en-target-architecture" style={{display:"grid",gap:12,border:"1px solid #cbd8cd",padding:"clamp(14px,3vw,28px)",background:"#f7f8f3"}}>
              <style>{`@media print { .en-target-architecture { break-inside:avoid; page-break-inside:avoid; gap:5px !important; padding:10px !important; font-size:9pt; line-height:1.25; } .en-target-architecture div { padding:6px !important; } .en-target-architecture div[aria-hidden] { padding:0 !important; line-height:1; } .en-target-architecture p { font-size:inherit !important; line-height:1.25 !important; margin:3px 0 0 !important; } .en-target-architecture small { font-size:8pt; } .en-target-architecture .en-method-examples { padding:0 !important; gap:3px !important; } .en-method-examples span { padding:3px !important; font-size:8pt !important; } }`}</style>
              <div style={{textAlign:"center",padding:12,background:"#e5efe3",color:"#173e32",fontWeight:700}}>Question d’entreprise ou autodiagnostic</div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12}}>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Marketing Map · connaissances du domaine</strong><p style={{margin:"6px 0 0"}}>Concepts, entités, relations et connaissances professionnelles applicables.</p></div>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>MASTER · méthodologie professionnelle</strong><p style={{margin:"6px 0 0"}}>Contrats d’opérations, dépendances, entrées, sorties, méthodes, preuves et règles d’acceptation.</p></div>
              </div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))",gap:12,alignItems:"stretch"}}>
                <div style={{background:"#173e32",color:"#fff",padding:16,gridColumn:"1 / -1"}}><strong style={{color:"#fff"}}>Couche d’exécution envisagée · détermine le travail</strong><p style={{color:"#e1ebe2",margin:"6px 0 0"}}>Utiliser les règles professionnelles et le contexte de l’entreprise pour sélectionner uniquement les opérations applicables, résoudre les prérequis et composer les méthodes. Vérifier les preuves ; revenir en arrière, réviser ou arrêter si nécessaire. Par exemple, une question de prix peut exiger une étude des clients et de l’économie unitaire plutôt qu’une stratégie marketing complète.</p></div>
                <div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Algorithmes professionnels spécialisés · fournissent les méthodes</strong><p style={{margin:"6px 0 0"}}>Les méthodes se rattachent aux contrats d’opérations par leurs conditions d’application, entrées, sorties et exigences de preuves. Les parcours spécialisés peuvent combiner des opérations, se ramifier et revenir à des prérequis antérieurs.</p><div className="en-method-examples" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:5,marginTop:8}}>{["Étude de marché","Analyse concurrentielle","Segmentation","Étude des clients","Tarification","Positionnement","Économie unitaire","Audit marketing","Planification de la croissance","Évaluation de la performance"].map(method=><span key={method} style={{border:"1px solid #cbd8cd",background:"#edf4ed",padding:5,fontSize:".8rem",lineHeight:1.2}}>{method}</span>)}</div><div style={{border:"1px dashed #819b85",padding:6,marginTop:6,textAlign:"center",fontSize:".8rem"}}>+ Autres méthodes, sous réserve de validation</div><small style={{display:"block",marginTop:6}}>Catégories de méthodes illustratives, et non modules implémentés. Cartographie et intégration des méthodes en développement.</small></div><div style={{border:"1px solid #cbd8cd",padding:16,background:"#fff"}}><strong>Expérience de résolution de problèmes professionnels</strong><p style={{margin:"6px 0 0"}}>Recherche sur les cas professionnels et les modes de résolution des problèmes marketing pratiques.</p><div className="en-method-examples" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:5,marginTop:8}}>{["Études de cas professionnelles","Problèmes marketing pratiques","Solutions documentées","Critères d’évaluation professionnelle"].map(item=><span key={item} style={{border:"1px solid #cbd8cd",background:"#edf4ed",padding:5,fontSize:".8rem",lineHeight:1.2}}>{item}</span>)}</div><small style={{display:"block",marginTop:6}}>Recherche en cours. L’intégration potentielle dans les méthodes professionnelles et les processus de décision est à l’étude.</small></div>
              </div>
              <div style={{textAlign:"center",fontSize:".85rem",color:"#425f50"}}>Sélection et composition ↔ exécution des méthodes et contrôle des preuves · Research Harness, assistance IA, contrôles logiciels et jugement humain selon les besoins</div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{border:"1px solid #a9c4b0",padding:16,background:"#e5efe3",textAlign:"center"}}><strong>Marketing State · connaissances propres à l’entreprise</strong><p style={{margin:"6px 0 0"}}>Faits, hypothèses, preuves, décisions et dépendances · réutiliser les connaissances valides · signaler les décisions affectées pour réexamen.</p></div>
              <div aria-hidden="true" style={{textAlign:"center",color:"#317554"}}>↕</div>
              <div style={{textAlign:"center",padding:12,background:"#fff",border:"1px solid #cbd8cd"}}><strong>Résultats professionnels · stratégie · plan · budget · pilotage</strong><p style={{margin:"6px 0 0"}}>Les nouvelles observations alimentent les connaissances et les décisions.</p></div>
              <small>Architecture fonctionnelle cible. Les parcours peuvent se ramifier, s’exécuter en parallèle ou revenir aux prérequis manquants. L’intégration des méthodes, le routage et l’exécution intégrée nécessitent une validation. Le rôle et l’intégration des connaissances issues des cas restent des questions de recherche.</small>
            </div>
          </div>
          <figure className="ms-master-route" aria-labelledby="ms-master-route-title" style={{margin:"24px 0",padding:"clamp(16px, 3vw, 28px)",border:"1px solid #cbd8cd",borderRadius:12,background:"#fff",minWidth:0}}>
            <style>{`
              .ms-master-route .ms-master-wide {display:block;width:100%;height:auto;}
              .ms-master-route .ms-master-narrow {display:none;}
              .ms-master-route .ms-route-step {border:1px solid #b6cdbb;background:#edf4ed;border-radius:7px;padding:12px;text-align:center;}
              .ms-master-route .ms-route-step small {display:block;margin-top:4px;color:#425f50;}
              .ms-master-route .ms-route-gate {text-align:center;margin:8px 0;color:#78501d;}
              .ms-master-route .ms-route-return {border-left:2px dashed #aa7735;padding:6px 10px;margin:6px 0 14px;color:#72501f;font-size:.88rem;}
              @media screen and (max-width: 680px) {
                .ms-master-route .ms-master-wide {display:none;}
                .ms-master-route .ms-master-narrow {display:block;}
              }
              @media print {
                .ms-master-route {break-inside:avoid;}
                .ms-master-route .ms-master-wide {display:block;}
                .ms-master-route .ms-master-narrow {display:none;}
              }
            `}</style>
            <div className="eyebrow">MASTER v1.5 · MÉTHODOLOGIE DOCUMENTÉE</div>
            <h3 id="ms-master-route-title" style={{margin:"8px 0 10px",fontSize:"clamp(19px, 2.2vw, 26px)"}}>Un graphe de dépendances, et non une séquence fixe</h3>
            <p style={{margin:"0 0 14px",lineHeight:1.6}}>Exemple : une entreprise souhaite formuler une promesse crédible qui distingue son offre des alternatives. Chaque opération possède des entrées définies, une méthode, un résultat, des critères d’acceptation et une étape suivante ou un point de retour.</p>
            <svg className="ms-master-wide" viewBox="0 0 860 344" role="img" aria-labelledby="ms-master-svg-title ms-master-svg-desc">
              <title id="ms-master-svg-title">Parcours illustratif MASTER avec contrôles d’acceptation G1, G2 et G3</title>
              <desc id="ms-master-svg-desc">Les preuves concernant l’entreprise, le marché, les clients et les concurrents alimentent le parcours. Le résultat du produit et le besoin client sont vérifiés en G1 avant le travail sur la valeur et la différenciation. G2 vérifie l’importance et la faisabilité avant la promesse et les preuves. G3 vérifie les preuves avant une offre et un test de marché. Chaque contrôle comporte un parcours d’acceptation et un retour ciblé à l’opération ou à la preuve concernée ; il s’agit d’un exemple, non d’une séquence universelle.</desc>
              <defs>
                <marker id="ms-master-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#286e52"/></marker>
                <marker id="ms-master-return" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#a87532"/></marker>
              </defs>
              <g fontFamily="inherit">
                <text x="20" y="17" fontSize="11" fontWeight="700" letterSpacing="1.1" fill="#476555">DONNÉES DE RECHERCHE</text>
                {["Entreprise","Marché","Clients","Concurrents"].map((label,i)=><g key={label}><rect x={20+i*210} y="27" width="190" height="34" rx="7" fill="#e8f0e9" stroke="#b6cdbb"/><text x={115+i*210} y="49" fontSize="13" fontWeight="600" textAnchor="middle" fill="#214b39">{label}</text><path d={`M ${115+i*210} 61 V 78`} fill="none" stroke="#719b83" strokeWidth="1.4" strokeDasharray="4 4"/></g>)}
                <path d="M115 78 H745 M145 78 V116 M430 78 V116 M715 78 V116" fill="none" stroke="#719b83" strokeWidth="1.4" strokeDasharray="4 4"/>
                <text x="20" y="105" fontSize="11" fontWeight="700" letterSpacing="1.1" fill="#476555">EXEMPLE D’UTILISATION CONTRÔLÉE DES RÉSULTATS</text>
                {[
                  ["Produit / résultat + ICP / JTBD","Résultat client et besoin d’achat","G1","Adéquation produit–besoin"],
                  ["CVP / différenciation","Valeur et alternatives concurrentes","G2","Importance et faisabilité"],
                  ["USP / preuves","Promesse et preuves à l’appui","G3","Preuves"]
                ].map(([label,sub,gate,check],i)=>{const x=145+i*285;return <g key={gate}>
                  <rect x={x-125} y="120" width="250" height="62" rx="8" fill="#e8f0e9" stroke="#8fb39b"/>
                  <text x={x} y="145" fontSize="13.5" fontWeight="700" textAnchor="middle" fill="#153c2d">{label}</text>
                  <text x={x} y="164" fontSize="11.5" textAnchor="middle" fill="#425f50">{sub}</text>
                  <path d={`M ${x} 182 V 194`} stroke="#286e52" strokeWidth="1.8" fill="none" markerEnd="url(#ms-master-arrow)"/>
                  <path d={`M ${x} 196 l38 22 -38 22 -38 -22 Z`} fill="#fff3dc" stroke="#b78a4b" strokeWidth="1.5"/>
                  <text x={x} y="222" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78501d">{gate}</text>
                  <text x={x} y="257" textAnchor="middle" fontSize="11.5" fill="#78501d">{check}</text>
                  <path d={`M ${x-38} 218 H ${x-94} V 183`} fill="none" stroke="#a87532" strokeWidth="1.7" strokeDasharray="5 4" markerEnd="url(#ms-master-return)"/>
                  <text x={x-67} y="209" textAnchor="middle" fontSize="10" fill="#78501d">NON VALIDÉ</text>
                </g>})}
                <path d="M183 218 H282 V151 H303" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="229" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">VALIDÉ</text>
                <path d="M468 218 H567 V151 H588" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="514" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">VALIDÉ</text>
                <path d="M753 218 H825 V277 H715 V282" fill="none" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/>
                <text x="774" y="209" fontSize="10.5" fontWeight="700" fill="#286e52">VALIDÉ</text>
                <rect x="590" y="286" width="250" height="36" rx="7" fill="#e8f0e9" stroke="#8fb39b"/>
                <text x="715" y="309" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#214b39">Offre et test de marché</text>
                <path d="M20 283 H47" stroke="#286e52" strokeWidth="2" markerEnd="url(#ms-master-arrow)"/><text x="55" y="287" fontSize="11.5" fill="#425f50">Le résultat accepté peut alimenter la suite</text>
                <path d="M20 306 H47" stroke="#a87532" strokeWidth="1.7" strokeDasharray="5 4" markerEnd="url(#ms-master-return)"/><text x="55" y="310" fontSize="11.5" fill="#72501f">Retour à l’opération ou à la preuve concernée</text>
              </g>
            </svg>
            <div className="ms-master-narrow">
              <div className="ms-route-step"><strong>Données de recherche</strong><small>Entreprise · Marché · Clients · Concurrents</small></div>
              <div style={{textAlign:"center",color:"#286e52",padding:"6px 0"}} aria-hidden="true">↓</div>
              {[
                ["Produit / résultat + ICP / JTBD","Résultat client et besoin d’achat","G1 · Adéquation produit–besoin","Revoir le produit, le besoin client ou les preuves à l’appui."],
                ["CVP / différenciation","Valeur et alternatives concurrentes","G2 · Importance et faisabilité","Revoir la valeur ou la définition du client concernée."],
                ["USP / preuves","Promesse et preuves à l’appui","G3 · Preuves","Revoir l’opération concernée, nuancer l’affirmation ou recueillir des preuves."]
              ].map(([label,sub,gate,returnText])=><div key={gate}>
                <div className="ms-route-step"><strong>{label}</strong><small>{sub}</small></div>
                <div className="ms-route-gate"><strong>◇ {gate}</strong></div>
                <div className="ms-route-return"><strong>NON VALIDÉ ↶</strong> {returnText}</div>
                <div style={{textAlign:"center",color:"#286e52",padding:"4px 0 10px",fontSize:".82rem",fontWeight:700}}>VALIDÉ ↓</div>
              </div>)}
              <div className="ms-route-step"><strong>Offre et test de marché</strong></div>
            </div>
            <figcaption style={{fontSize:".85rem",color:"#425f50",lineHeight:1.6,marginTop:12}}>ICP : profil client idéal · JTBD : besoin à satisfaire · CVP : proposition de valeur client · USP : proposition unique de vente. Extrait public simplifié de MASTER v1.5. La recherche peut être parallèle ou répétée ; le point de retour dépend de la cause de l’échec du contrôle. Cet exemple illustre des règles méthodologiques documentées, et non un projet client achevé ni un moteur d’exécution autonome validé.</figcaption>
          </figure>
          <div className="en-stage-grid" style={{marginTop:22}}>
            <article><span className="en-stage-mark">01</span><h3>Des méthodes aux preuves (Method-to-Evidence)</h3><p><strong>Exemple issu de MASTER v1.5 documenté :</strong> EVIDENCE PASS (validation des preuves) et OWNER APPROVAL (approbation du dirigeant) sont des contrôles distincts. Des preuves insuffisantes appellent une hypothèse et une tâche de recherche, et non une conclusion approuvée. L’acceptation des preuves ne remplace pas la décision du dirigeant.</p><b style={{gridColumn:"2 / -1",minWidth:0}}>Règle documentée · automatisation intégrée non validée</b></article>
            <article><span className="en-stage-mark">02</span><h3>Dépendance et révision des décisions</h3><p>Marketing State vise à conserver les faits, hypothèses, preuves et décisions propres à l’entreprise, avec leurs relations explicites. Une preuve modifiée devrait signaler les décisions affectées pour réexamen tout en préservant les travaux indépendants encore valides.</p><b>Mécanisme cible</b></article>
            <article><span className="en-stage-mark">03</span><h3>Accès progressif aux connaissances professionnelles</h3><p>Un non-spécialiste doit pouvoir obtenir un résultat professionnel sans suivre au préalable une formation complète en marketing. Si l’utilisateur souhaite approfondir, le même travail peut rendre le raisonnement professionnel accessible : pourquoi une opération est nécessaire, comment la méthode fonctionne, quelles preuves sont suffisantes et pourquoi certaines alternatives ont été écartées. Les explications doivent refléter le travail professionnel enregistré et non de simples justifications générées. La démonstration comprend un apprentissage contextualisé sur les questions de recherche, les preuves, les choix stratégiques et l’examen de l’exécution ; le produit proposé l’étend aux trois modes d’utilisation. Notre hypothèse est que la résolution répétée de problèmes réels peut développer la compréhension du marketing et la capacité du dirigeant à évaluer les décisions.</p><b>Hypothèse d’expérience utilisateur et d’apprentissage · efficacité pédagogique non validée</b></article>
            <article><span className="en-stage-mark">04</span><h3>Méthodologie, IA, logiciel et jugement humain</h3><p>Le modèle du domaine professionnel et les règles d’opérations sont destinés à guider l’IA indépendamment d’un modèle linguistique particulier. Le logiciel coordonne les contrôles et l’état ; l’IA assiste les opérations intellectuelles ; les personnes fournissent le contexte et approuvent les décisions.</p><b>Architecture d’exécution proposée</b></article>
          </div>
        </div>
      </section>

      <section className="en-demo-banner" aria-label="Démonstration interactive du produit" style={{background:"#103c36",color:"#ffffff",padding:"clamp(24px, 4vw, 48px) 0",borderBottom:"4px solid #50cbb0"}}>
        <div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"24px"}}>
          <div style={{flex:"1 1 380px",minWidth:0}}>
            <p style={{color:"#a6efdc",fontSize:"0.8rem",fontWeight:700,letterSpacing:"0.12em",margin:"0 0 10px"}}>MARKETING STUDIO · EXPLORER LE PRODUIT</p>
            <h2 style={{color:"#ffffff",fontSize:"clamp(1.8rem, 4vw, 3rem)",lineHeight:1.12,margin:"0 0 12px",fontWeight:750}}>Essayez la démonstration interactive du produit.</h2>
            <p style={{color:"#e3f2ef",fontSize:"1.05rem",lineHeight:1.5,margin:"0 0 8px"}}>Explorez un espace d’entreprise fictive, la recherche, la stratégie, la planification, le budget et le pilotage des performances.</p>
            <p style={{color:"#bde0d8",fontSize:"0.85rem",margin:0}}>En anglais · Sans connexion · Données illustratives et recherches préparées ; l’exécution IA en direct n’est pas encore intégrée.</p>
          </div>
          <a href="https://marketing-studio-product-demo.vercel.app/" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",flex:"1 1 250px",maxWidth:"420px",boxSizing:"border-box",background:"#d2fae9",color:"#103c36",textDecoration:"none",fontSize:"clamp(1.15rem, 2.2vw, 1.5rem)",fontWeight:800,textAlign:"center",padding:"24px 28px",borderRadius:"8px",lineHeight:1.25}}>LANCER LA DÉMO INTERACTIVE <span aria-hidden="true">↗︎</span></a>
        </div>
      </section>

      <section className="startup-section en-map-section" id="map">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">02 · MARKETING MAP</div>
            <h2>Les décisions marketing sont liées. Le système doit montrer comment.</h2>
            <p>
              Une question d’entreprise relève rarement d’un seul concept marketing. Découvrez comment elle peut conduire à des entités, méthodes et décisions connexes.
            </p>
          </div>
          <div className="en-map-demo">
            <div className="en-map-questions" role="group" aria-label="Choisir une question d’entreprise">
              {mapExamples.map((item, index) => (
                <button key={item.id} type="button" className={mapChoice === index ? "is-selected" : ""} aria-pressed={mapChoice === index} onClick={() => setMapChoice(index)}>
                  <span>0{index + 1}</span><strong>{item.question}</strong><b aria-hidden="true">→</b>
                </button>
              ))}
            </div>
            <div className="en-map-answer" aria-live="polite">
              <div className="eyebrow">ENTITÉS RELIÉES</div>
              <div className="en-map-chain">
                {selectedMap.chain.map((item, index) => <span key={item}>{item}{index < selectedMap.chain.length - 1 && <i aria-hidden="true">→</i>}</span>)}
              </div>
              <h3>{selectedMap.title}</h3>
              <p>{selectedMap.text}</p>
              <small>Démonstration du concept. Cet exemple interactif ne réalise pas une véritable analyse d’entreprise et n’enregistre pas les résultats.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="startup-section en-management-section" id="management">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">03 · PILOTAGE MARKETING</div>
            <h2>De la compréhension du marché au pilotage de l’action.</h2>
            <p>
              Quatre instruments de gestion interconnectés forment un cycle professionnel. Chacun dépend des décisions et informations établies en amont.
            </p>
          </div>
          <div className="en-management-tabs" role="tablist" aria-label="Instruments de pilotage">
            {managementTools.map((tool, index) => (
              <button key={tool.name} type="button" role="tab" aria-selected={managementChoice === index} className={managementChoice === index ? "is-selected" : ""} onClick={() => setManagementChoice(index)}>
                <span>0{index + 1}</span><strong>{tool.name}</strong>
              </button>
            ))}
          </div>
          <div className="en-management-panel" role="tabpanel">
            <div>
              <div className="eyebrow">LA QUESTION CENTRALE</div>
              <h3>{selectedTool.question}</h3>
              <p>{selectedTool.detail}</p>
              <div className="en-output"><strong>Résultat attendu</strong><span>{selectedTool.result}</span></div>
            </div>
            <aside>
              <span>ÉTAT DU DÉVELOPPEMENT</span>
              <p>{selectedTool.stage}</p>
            </aside>
          </div>
          <div className="en-cycle-line">STRATÉGIE <i>→</i> PLAN ANNUEL <i>→</i> BUDGET <i>→</i> PILOTAGE ET CONTRÔLE <i>→</i> RÉEXAMEN</div>
          <div className="en-company-book"><strong>Des décisions de gestion interconnectées</strong><p>Un choix stratégique oriente les initiatives ; celles-ci déterminent les actions annuelles et leurs besoins en ressources ; les résultats réels peuvent déclencher un réexamen des décisions antérieures. L’architecture de données proposée vise à préserver l’identité et les fondements de ces décisions entre les instruments. La démonstration comprend des transmissions structurées limitées, des contrôles des instantanés d’entrées enregistrés et une demande manuelle de révision. Le système de gestion intégré complet reste en développement.</p></div>
          <figure className="en-company-book" aria-labelledby="ms-strategy-example-title" style={{margin:"18px 0 0",padding:"clamp(14px, 2.5vw, 24px)",minWidth:0}}>
            <div className="eyebrow">STRATEGY CREATION TOOL v1.4.1 · MÉTHODE DOCUMENTÉE</div>
            <h3 id="ms-strategy-example-title" style={{margin:"8px 0",fontSize:"clamp(19px, 2.2vw, 25px)"}}>Des décisions provisoires à une stratégie approuvée</h3>
            <p>Sept blocs de travail et huit contrôles professionnels. Cet extrait montre pourquoi les choix préliminaires ne sont pas traités comme des décisions définitives.</p>
            <div style={{display:"grid",gap:8,maxWidth:760,margin:"14px auto",textAlign:"center",fontSize:".92rem"}}>
              <div style={{padding:10,border:"1px solid #b6cdbb",background:"#edf4ed",borderRadius:7}}><strong>Objectif d’entreprise · Preuves · Hypothèses</strong><div>Choix candidats : segment, valeur, avantage et croissance</div></div>
              <div aria-hidden="true" style={{color:"#286e52"}}>↓</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>{["S-A","S-B","S-C"].map(label=><div key={label} style={{padding:"8px 3px",background:"#edf4ed",border:"1px solid #b6cdbb",borderRadius:6}}><strong>{label}</strong><div>Alternative</div></div>)}</div>
              <div aria-hidden="true" style={{color:"#286e52"}}>↓</div>
              <div style={{padding:10,background:"#fff5e5",border:"1px solid #b78a4b",borderRadius:7,color:"#78501d"}}><strong>◇ Évaluation commune et choix stratégique</strong><div>Preuves, cohérence stratégique, économie, risques et faisabilité ; aucune somme automatique des scores</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(210px,100%),1fr))",gap:8}}>
                <div style={{border:"1px solid #b78a4b",borderRadius:6,padding:10,color:"#78501d"}}><strong>↶ Réexaminer</strong><div>Revoir les hypothèses, choix provisoires ou alternatives si les fondements sont insuffisants.</div></div>
                <div style={{border:"1px solid #8fb39b",borderRadius:6,padding:10,color:"#214b39"}}><strong>↓ Choix de la direction</strong><div>Enregistrer les motifs, les alternatives rejetées et les non-choix explicites.</div></div>
              </div>
              <div style={{color:"#286e52",fontWeight:600}}>À partir de la stratégie choisie ↓</div>
              <div style={{padding:10,background:"#fff5e5",border:"1px solid #b78a4b",borderRadius:7,color:"#78501d"}}><strong>◇ Contrôle des initiatives</strong><div>Pertinence, effet attendu, ressources, économie et preuves</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>
                { [["APPROUVER","Continuer","#214b39"],["SUSPENDRE","Résoudre","#78501d"],["REJETER","Exclure","#973e36"]].map(([label,detail,color])=><div key={label} style={{border:"1px solid #cbd8cd",borderRadius:6,padding:"8px 3px",color}}><strong>{label}</strong><div>{detail}</div></div>) }
              </div>
              <div style={{color:"#286e52",fontWeight:600}}>Initiatives approuvées uniquement ↓</div>
              <div style={{padding:10,border:"1px solid #b78a4b",borderRadius:7,background:"#fff5e5",color:"#78501d"}}><strong>◇ Économie du portefeuille · Chaîne des KPI · Réexamen des hypothèses</strong><div>Vérifier les hypothèses critiques et les fondements de la stratégie finale.</div></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(210px,100%),1fr))",gap:8}}><div style={{border:"1px solid #b78a4b",borderRadius:6,padding:10,color:"#78501d"}}><strong>NON VALIDÉ ↶</strong><div>Réexaminer le choix concerné ; suspendre la transmission jusqu’à résolution.</div></div><div style={{border:"1px solid #8fb39b",borderRadius:6,padding:10,color:"#214b39"}}><strong>VALIDÉ ↓</strong><div>Passer à la synthèse de stratégie et à sa transmission.</div></div></div>
              <div style={{color:"#286e52",fontWeight:600}}>Stratégie acceptée uniquement ↓</div>
              <div style={{padding:10,border:"1px solid #8fb39b",borderRadius:7,background:"#edf4ed"}}><strong>Synthèse stratégique → Plan annuel</strong><div>Initiatives, KPI, cibles, calendrier et motifs de décision</div></div>
            </div>
            <figcaption style={{fontSize:".85rem",color:"#425f50",lineHeight:1.6}}>Extrait visuel public du tableur documenté v1.4.1 Final Candidate. La méthode synthétise des cadres établis de marketing stratégique ; le schéma illustre leur organisation et leurs contrôles, non un moteur autonome de décision stratégique validé. La démonstration interactive utilise des données d’entreprise préparées et des transmissions structurées limitées.</figcaption>
          </figure>
        </div>
      </section>

      <section className="startup-section en-evidence-section" id="progress">
        <div className="wrap">
          <div className="en-architecture-note"><strong>Avancement du produit</strong><p><a href="#stage" style={{color:"inherit",textDecoration:"underline"}}>Consulter l’état du développement et les preuves de recherche →</a></p></div>
        </div>
      </section>

      <section className="startup-section en-evidence-section">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">04 · PREUVES ET TRAÇABILITÉ</div>
            <h2>Des sources publiques aux décisions, sans masquer l’incertitude.</h2>
            <p>
              L’approche de recherche vise à distinguer les faits documentés, les déclarations des entreprises, les interprétations analytiques, les hypothèses et les questions sans réponse.
            </p>
          </div>
          <div className="en-evidence-flow">
            {["Source publique", "Fait vérifié", "Comparaison et contexte", "Constat et limite", "Décision à examiner"].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}
          </div>
          <p className="en-evidence-note">
            Un catalogue ne prouve pas des ventes. Une référence de projet n’établit pas automatiquement qui a acheté le produit. Une hypothèse n’est pas présentée comme un fait. Les constats importants doivent rester traçables à leurs sources et dates.
          </p>
          <div className="en-company-book" style={{marginTop:18}}>
            <div className="eyebrow">RESEARCH HARNESS · DEUX CONTRÔLES DISTINCTS</div>
            <h3 style={{margin:"8px 0 12px",fontSize:"clamp(19px, 2.2vw, 25px)"}}>Quand la recherche est-elle suffisante et quand un résultat peut-il être accepté ?</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(250px,100%),1fr))",gap:12}}>
              <div style={{padding:14,border:"1px solid #b78a4b",borderRadius:7,background:"#fffaf0",minWidth:0}}>
                <strong style={{color:"#78501d"}}>◇ STOP · règle de recherche documentée</strong>
                <p>Comprendre l’entreprise et le périmètre de décision, rechercher les mécanismes concurrentiels distincts, examiner les omissions et tester la stabilité des décisions. Onze critères documentés régissent l’autorisation d’arrêter la recherche.</p>
                <p><strong>Critères remplis :</strong> arrêter en indiquant les limites explicites. <strong>Non remplis :</strong> combler la lacune de preuves concernée ou signaler l’insuffisance. Trouver davantage de noms ne suffit pas à déterminer si la recherche est terminée.</p>
                <small>Version candidate Production Harness v1.1 ; validation formelle de la convergence incomplète.</small>
              </div>
              <div style={{padding:14,border:"1px solid #8fb39b",borderRadius:7,background:"#edf4ed",minWidth:0}}>
                <strong style={{color:"#214b39"}}>ACCEPT · test hors ligne observé</strong>
                <p><strong>Condition du test :</strong> une source critique était explicitement marquée comme non lue, alors qu’un résultat ACCEPT était imposé dans le test.</p>
                <p><strong>Résultat observé :</strong> le processus a bloqué l’acceptation inconditionnelle.</p>
                <small>Rapport d’implémentation de lecture des sources PILOT01. Test technique limité, non validation du processus de recherche complet ni du mécanisme STOP.</small>
              </div>
            </div>
            <p style={{marginTop:12}}>Le modèle documenté v10.0 de rapport de recherche concurrentielle transmet les constats significatifs aux conclusions orientées vers la décision via des identifiants de preuves communs, les dates des sources, le statut des preuves et les inconnues explicites. Le modèle et les rapports d’exécution sont disponibles sur demande pour une évaluation indépendante.</p>
          </div>
        </div>
      </section>

      <section className="startup-section en-company-model">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">05 · CONNAISSANCES MARKETING DE L’ENTREPRISE</div>
            <h2>Un modèle marketing vivant, et non un dossier de rapports isolés.</h2>
            <p>
              Les recherches, définitions, hypothèses, décisions et résultats ont vocation à s’accumuler dans un environnement structuré de connaissances de l’entreprise, afin que les travaux antérieurs éclairent la question suivante.
            </p>
          </div>
          <div className="en-company-model-grid">
            <div><span>MARCHÉ</span><strong>Marchés et alternatives</strong><small>Demande, concurrents, forces sectorielles</small></div>
            <div><span>CLIENT</span><strong>Segments et besoins d’achat</strong><small>ICP, décideurs, besoins et critères</small></div>
            <div><span>OFFRE</span><strong>Produits et valeur</strong><small>Proposition de valeur, positionnement, preuves</small></div>
            <div><span>ACCÈS AU MARCHÉ</span><strong>Ventes et canaux</strong><small>Accès au marché, promotion, parcours client</small></div>
            <div><span>PILOTAGE</span><strong>Stratégie et ressources</strong><small>Objectifs, initiatives, plans, budget</small></div>
            <div><span>APPRENTISSAGE</span><strong>Résultats et évolution</strong><small>Performance, hypothèses, révisions</small></div>
          </div>
          <div className="en-company-book">
            <strong>Le référentiel marketing de l’entreprise (Marketing Book)</strong>
            <p>
              Une vue consolidée envisagée du modèle marketing de l’entreprise, permettant de comprendre son état actuel, ses décisions, preuves et priorités. Il s’agit d’un concept de produit en développement, non d’une fonctionnalité automatisée achevée.
            </p>
          </div>
        </div>
      </section>

      <section className="startup-section en-stage-section" id="stage">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">06 · STADE ACTUEL DU DÉVELOPPEMENT</div>
            <h2>Ce qui existe aujourd’hui et ce qui reste à construire.</h2>
            <p>
              Les preuves actuelles et les prochaines étapes sont distinguées ci-dessous.
            </p>
          </div>
          <div className="en-stage-grid">
            <article><span className="en-stage-mark">01</span><h3>Fondements méthodologiques</h3><p>Marketing Map, MASTER, protocoles de recherche documentés, méthodes de stratégie, de planification annuelle et de budget, ainsi que des instruments sur tableur. Un prototype web fonctionnel d’autodiagnostic couvre cinq scénarios d’entreprise ou un examen général de 13 domaines marketing, à l’aide de parcours prédéfinis plutôt que d’une vérification automatisée des preuves.</p><b>Développé / documenté</b></article>
            <article><span className="en-stage-mark">02</span><h3>Recherche et expérimentations analytiques</h3><p>Dix cas simulés ont permis de tester la méthodologie. Des expérimentations de recherche guidées manuellement sur des informations d’entreprises réelles ont révélé des lacunes de preuves ; elles sont distinctes des tests de l’environnement IA expérimental. Un expert indépendant du marketing B2B industriel a examiné les résultats de recherche et les concepts du produit ; ses retours ont éclairé les améliorations.</p><b>Développé / testé expérimentalement</b></article>
            <article><span className="en-stage-mark">03</span><h3>Intégration de l’IA et développement de l’environnement d’exécution</h3><p>Un environnement expérimental Research Harness relie les appels aux modèles, l’orchestration d’agents, la recherche web et la lecture des sources, avec des enregistrements de recherche persistants et des règles de validation. Des contrôles hors ligne et une exécution partielle de recherche sur une entreprise en conditions réelles ont été réalisés ; cette dernière s’est arrêtée sur un délai d’attente dépassé lors d’un appel au modèle, avant l’examen final. La prochaine étape est un processus complet et validé reliant recherche, contrôle des preuves et connaissances réutilisables de l’entreprise.</p><b>Implémentation expérimentale / intégration en cours</b></article>
            <article><span className="en-stage-mark">04</span><h3>Validation commerciale</h3><p>Découverte client, tests pilotes, étude de la disposition à payer et affinage du modèle économique avec des PME.</p><b>Prochaine phase de validation</b></article>
          </div>
          <div className="en-company-book"><strong>La recherche éclaire la conception</strong><p>La recherche concurrentielle guidée manuellement a révélé des concurrents omis, des références produit pertinentes découvertes tardivement, des différences entre les parcours de recherche et des erreurs persistantes. Ces observations motivent les contrôles de couverture, la recherche adaptative, le suivi des preuves et la vérification indépendante envisagés. Ce sont des constats diagnostiques, non des références de performance d’un produit autonome.</p></div><div className="en-company-book"><strong>Élargir les connaissances professionnelles</strong><p>La recherche sur les parcours professionnels spécialisés et les connaissances issues des cas est en cours. Les méthodes candidates et les schémas décisionnels synthétisés nécessitent un examen académique, des contrôles d’applicabilité et des tests d’intégration avant de pouvoir soutenir le travail professionnel.</p></div>
          <div className="en-company-book"><strong>Une démonstration technique limitée</strong><p>Dans un modèle préparé d’entreprise fictive comportant 27 enregistrements, une expérience de dépendances fondée sur des règles a signalé trois enregistrements à réexaminer (dont l’enregistrement modifié lui-même) après un changement hypothétique de preuve ; les 24 autres n’ont pas été signalés dans ce test. Cela illustre la révision sélective sur un exemple fixe, sans établir une exactitude générale, une révision automatique de la stratégie ni un moteur décisionnel déployé. La démonstration de transmission entre instruments et cette expérience de dépendances sont des implémentations distinctes ; un processus automatisé complet de révision n’a pas été validé.</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(180px,100%),1fr))",gap:10,marginTop:12}} aria-label="Expérience illustrative de dépendances">{["Les preuves sur l’acheteur changent","Hypothèse d’avantage à réexaminer","Décision de croissance dépendante à réexaminer"].map((label,i)=><div key={label} style={{border:"1px solid #cbd8cd",padding:14,background:"#fff"}}><small>0{i+1}</small><p style={{margin:"5px 0 0"}}><strong>{label}</strong></p></div>)}</div>
          <div className="sectionhead" style={{marginTop:32,marginBottom:16}}><div className="eyebrow">TROIS MODES D’UTILISATION INDÉPENDANTS</div><h2>Commencez là où votre entreprise a besoin d’aide.</h2></div>
          <div className="en-company-model-grid">
            <div><span>TRAVAIL PONCTUEL</span><strong>Un résultat professionnel</strong><small>Par exemple, une comparaison de concurrents reliée aux sources, un profil diagnostique ou un examen d’un projet d’entrée sur un marché.</small></div>
            <div><span>TRAVAIL INTERCONNECTÉ</span><strong>S’appuyer sur les résultats précédents</strong><small>Par exemple, réutiliser des recherches validées lors de l’évaluation du positionnement, des offres et des alternatives stratégiques.</small></div>
            <div><span>PILOTAGE CONTINU</span><strong>Gérer dans la durée</strong><small>Traduire les choix stratégiques en plans annuels, budgets, mesures de performance et décisions correctives.</small></div>
          </div>
          <p className="en-evidence-note">Il s’agit de modes indépendants envisagés et non d’étapes obligatoires. L’apprentissage contextualisé facultatif couvre les trois.</p>
          <div className="en-company-book en-commercial-model">
            <strong>Modèle commercial centré sur le produit</strong>
            <p>
              La première hypothèse commerciale est un service de recherche concurrentielle circonscrit pour les petites entreprises B2B techniques et industrielles : identifier les concurrents pertinents, comparer leurs offres aux besoins clients et fournir un rapport relié aux sources, comprenant constats, limites et implications pour les décisions. Valider ce résultat payant avant d’étendre l’offre aux travaux interconnectés et à un accès logiciel continu facultatif. Les méthodes réutilisables et les connaissances accumulées sur l’entreprise doivent permettre des usages répétés sans affecter un consultant à chaque entreprise. Les prix, la demande, l’effort humain et les coûts de réalisation restent à valider. Il n’existe pas encore de clients payants du logiciel ni de pilotes confirmés.
            </p>
          </div>
        </div>
      </section>

      <section className="startup-section en-founder-section" id="founder">
        <div className="wrap founder-editorial">
          <Image src="/about-photo.webp" alt="Vladimir Shashkov, fondateur de Marketing Studio" width={640} height={800} />
          <div>
            <div className="eyebrow">LE FONDATEUR</div>
            <h2>Un projet issu de l’expérience en entreprise.</h2>
            <p className="founder-voice">
              J’ai consacré plus de 25 ans au marketing, au développement commercial, à la technologie et aux opérations. Mon expérience m’a montré que les décisions marketing ne peuvent être dissociées des produits, des ventes, des capacités de l’entreprise et de son aptitude à tenir ses promesses.
            </p>
            <div className="founder-credentials">
              <div>Plus de 25 ans en développement commercial, marketing et management</div>
              <div>Executive MBA · Graduate School of Management, Université d’État de Saint-Pétersbourg</div>
              <div>Operations Management · HKUST Business School, Hong Kong</div>
              <div>Diplôme d’ingénieur avec mention · Logiciels pour systèmes informatiques et automatisés</div>
              <div>Gestion de projet (PMBOK 7), management de la qualité et conduite du changement</div>
              <div>Expérience de direction d’équipes pluridisciplinaires, de sélection de fournisseurs et de gestion de la qualité des prestations externes</div>
              <div>Expérience dans l’industrie, la technologie, les biens de consommation et les services</div>
            </div>
            <div className="founder-name">Vladimir Shashkov <span>· Fondateur</span></div>
            <a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Contacter le fondateur →</a>
          </div>
        </div>
      </section>

      <section className="startup-section en-expert-section" id="research-collaboration" aria-labelledby="en-expert-title">
        <div className="wrap">
          <div className="sectionhead">
            <div className="eyebrow">ÉVALUATION INDÉPENDANTE</div>
            <h2 id="en-expert-title">Évaluation indépendante par des experts et collaboration scientifique</h2>
          </div>
          <div className="en-expert-content"><p>Nous invitons les experts en innovation, chercheurs, professionnels et organisations entrepreneuriales à évaluer l’originalité, l’importance et la faisabilité de l’innovation proposée, et à indiquer les preuves nécessaires à un examen plus complet. L’accent porte sur le modèle du domaine, les spécifications d’opérations, la détermination et le contrôle du travail professionnel ainsi que la connexion des résultats au pilotage continu.</p><p><strong>Éléments de preuve disponibles sur demande pour une évaluation indépendante</strong></p><p>Un dossier complet d’évaluation de l’innovation, couvrant les fondements scientifiques et méthodologiques, l’analyse comparative, les développements documentés, les preuves expérimentales et les limites, est disponible sur demande pour un examen indépendant par des experts.</p><ul style={{paddingLeft:20,lineHeight:1.65}}><li><strong>Marketing Map RC3 et MASTER v1.5 / projets de spécifications d’opérations</strong> — modèle documenté du domaine, applicabilité, règles de preuves et d’acceptation.</li><li><strong>Research Harness</strong> — rapport d’implémentation expérimentale de lecture des sources (PILOT01), enregistrements des sources, contrôles de validation et limites des tests partiels en conditions réelles.</li><li><strong>Marketing Management System</strong> — méthodes documentées de stratégie, planification annuelle et budget, instruments sur tableur et démonstration interactive de transmissions structurées limitées.</li><li><strong>Dépendance et révision des décisions</strong> — exemple préparé de 27 enregistrements, trois signalés dont l’enregistrement modifié ; test limité, non validation intégrée.</li></ul><p>Nous constituons également un corpus de tâches professionnelles de marketing et de critères d’évaluation pour des comparaisons. Les tâches de contrôle indépendantes et les solutions de référence seront séparées des matériaux utilisés pour le développement et l’exécution. Les performances comparatives n’ont pas encore été établies. Nous accueillons les recommandations sur les tests comparatifs et les preuves nécessaires à une évaluation plus complète, ainsi que les possibilités de collaboration scientifique et technique.</p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Research%20collaboration">Discuter de recherche et de collaboration avec des experts →</a></p><p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Expert%20review%20materials">Demander les éléments pour une évaluation indépendante →</a></p></div>
        </div>
      </section>

      <section className="startup-section pilot en-pilot-section" id="pilot">
        <div className="wrap">
          <div className="collab-intro">
            <div>
              <div className="eyebrow">COLLABORATION PILOTE</div>
              <h2>Aidez-nous à tester des outils marketing professionnels sur des problématiques réelles de PME.</h2>
            </div>
            <p>
              Nous recherchons des collaborations avec des dirigeants de PME, des spécialistes du marketing, des chercheurs et des partenaires technologiques. La prochaine phase prévoit des entretiens clients et 3 à 5 entreprises pilotes, sous réserve d’implémentation et de recrutement. Il s’agit de comparer les mêmes tâches aux alternatives existantes selon la qualité des résultats acceptés, la couverture des preuves, l’exactitude des révisions, l’effort humain et le coût complet de réalisation. La validation commerciale mesurera l’acceptation client, la disposition à payer et l’usage répété. Une étude pédagogique distincte est envisagée pour comparer la compréhension, la capacité à expliquer les fondements des décisions et les résultats sur de nouvelles tâches avec une assistance réduite ; elle devra distinguer le développement réel des compétences de la simple dépendance au logiciel.
            </p>
          </div>
          <div className="en-pilot-grid">
            <article><span>01 / PME</span><h3>Pour les dirigeants et responsables d’entreprise</h3><p>Apportez une question réelle de marketing ou d’entreprise. Aidez à évaluer l’utilité du processus de recherche et de décision pour votre entreprise.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20SME%20pilot">Discuter d’un pilote PME →</a></article>
            <article><span>02 / PROFESSIONNELS</span><h3>Pour les spécialistes du marketing et consultants</h3><p>Examinez la méthodologie, questionnez la logique analytique et identifiez les conditions nécessaires à un usage professionnel.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Professional%20feedback">Partager un avis professionnel →</a></article>
            <article><span>03 / PARTENAIRES</span><h3>Pour les partenaires de l’écosystème et de la technologie</h3><p>Explorez les collaborations autour du développement produit, de l’accès aux PME, de la recherche et de la validation du marché.</p><a href="mailto:vladimir.v.shashkov@gmail.com?subject=Marketing%20Studio%20-%20Partnership">Explorer une collaboration →</a></article>
          </div>
          <div className="en-pilot-footer">
            <strong>Commencez par une question réelle d’entreprise.</strong>
            <span>Contact direct avec le fondateur · Aucun engagement d’achat</span>
          </div>
        </div>
      </section>

      <footer className="en-footer">
        <div className="wrap">
          <a className="brand" href="#top"><strong>MARKETING STUDIO</strong><span>Gestion marketing professionnelle pour les PME</span></a>
          <div><a href="mailto:vladimir.v.shashkov@gmail.com">E-mail</a><a href="https://t.me/ShashkovVlad" target="_blank" rel="noreferrer">Telegram</a><a href="#founder">Profil du fondateur</a></div>
          <small>Vladimir Shashkov · Marketing Studio · Projet en développement</small>
        </div>
      </footer>
    </main>
  );
}
