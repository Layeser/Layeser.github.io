import type { Project } from './types'

// Source of every number: ai-portfolio/<repo>/README.md (see CONTENT_SOURCES.md).
// Prose numbers are written per language (decimal comma in French); headline metrics are shared numbers.

export const projects: Project[] = [
  {
    slug: 'fraudguard',
    repo: 'fraud-detection-platform',
    featured: true,
    domain: { en: 'ML · LLM agent', fr: 'ML · agent LLM' },
    cover: { kind: 'figure', src: 'fraudguard/pr_curves', width: 1024, height: 736, fit: 'contain' },
    title: { en: 'FraudGuard', fr: 'FraudGuard' },
    line: {
      en: 'Fraud detection from point-in-time features to an LLM agent that investigates alerts, with deterministic guardrails.',
      fr: "Une détection de fraude, des features point-in-time jusqu'à un agent LLM qui instruit les alertes, encadré par des garde-fous déterministes.",
    },
    headline: { value: 0.905, digits: 3, label: { en: 'PR-AUC on a chronological test split', fr: 'PR-AUC sur un test chronologique' } },
    headlineNote: { en: 'expert rules: 0.426', fr: 'règles expertes : 0,426' },
    metrics: [
      { value: 0.905, digits: 3, label: { en: 'PR-AUC, LightGBM', fr: 'PR-AUC, LightGBM' } },
      { value: 0.426, digits: 3, label: { en: 'PR-AUC, expert rules', fr: 'PR-AUC, règles expertes' } },
      { value: 0.92, digits: 2, label: { en: 'precision at the block threshold', fr: 'précision au seuil de blocage' } },
      { value: 28, digits: 0, suffix: ' ms', label: { en: 'scoring latency p50 (laptop CPU)', fr: 'latence de scoring p50 (CPU portable)' } },
    ],
    stack: ['LightGBM', 'SHAP', 'FastAPI', 'Prometheus', 'MLflow', 'LangGraph', 'MCP', 'Pydantic', 'Docker', 'GitHub Actions'],
    sections: [
      {
        kind: 'problem',
        title: { en: "Rare, costly, and it must explain itself", fr: "Rare, coûteuse, et elle doit s'expliquer" },
        body: {
          en: [
            "Card fraud is rare (0.25 % of transactions), expensive to miss, and expensive to over-flag: every false alert lands in an analyst's queue. The model also has to explain itself, and the explanation has to be computed the same way online and offline.",
          ],
          fr: [
            "La fraude à la carte est rare (0,25 % des transactions), coûteuse quand on la rate, et coûteuse quand on sur-alerte : chaque fausse alerte arrive dans la file d'un analyste. Le modèle doit aussi s'expliquer, et cette explication doit être calculée de la même façon en ligne et hors ligne.",
          ],
        },
      },
      {
        kind: 'context',
        title: { en: "A public rebuild of client work", fr: "La reconstruction publique d'un travail client" },
        body: {
          en: [
            'A public reconstruction, on synthetic data, of an architecture I built as a freelancer for a microfinance institution. No client code or data is used.',
          ],
          fr: [
            "Une reconstruction publique, sur données synthétiques, d'une architecture que j'ai construite en freelance pour une institution de microfinance. Aucun code ni donnée client n'est utilisé.",
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "From features to an investigating agent", fr: "Des features à l'agent qui instruit les alertes" },
        body: {
          en: [
            'Point-in-time features (velocity, novelty, ratios) → LightGBM, compared with logistic regression and weighted expert rules → a real-time FastAPI service that returns its reasons: the rules fired and the top SHAP contributions.',
            'PSI drift monitoring with a retraining trigger, MLflow tracking, Prometheus metrics, CI with ruff, pytest and a Docker smoke test.',
            'A LangGraph agent that investigates alerts through an MCP server exposing the case data (labels removed), writes a structured report validated by Pydantic, then hands it to deterministic policy code.',
          ],
          fr: [
            'Features point-in-time (vélocité, nouveauté, ratios) → LightGBM, comparé à une régression logistique et à des règles expertes pondérées → un service FastAPI temps réel qui renvoie ses raisons : les règles déclenchées et les principales contributions SHAP.',
            'Monitoring du drift par PSI avec déclencheur de réentraînement, suivi MLflow, métriques Prometheus, CI avec ruff, pytest et un smoke test Docker.',
            "Un agent LangGraph qui instruit les alertes via un serveur MCP exposant les données du dossier (labels retirés), rédige un rapport structuré validé par Pydantic, puis le confie à un code de politique déterministe.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "On days the model never saw", fr: "Sur des jours que le modèle n'a jamais vus" },
        figures: ["fraudguard/pr_curves", "fraudguard/drift_psi"],
        body: {
          en: [
            'Chronological split: train on days 30–90, thresholds on days 90–105, test on days 105–120 (71k transactions, 142 frauds). PR-AUC **0.905** for LightGBM against 0.644 for logistic regression and 0.426 for the expert rules.',
            'Block threshold, chosen on validation from a 90 % precision constraint: precision **0.92**, recall **0.89** on test. Scoring latency p50 28 ms, p95 32 ms on a laptop CPU.',
            'Drift scenario with a new fraud pattern: PR-AUC fell from 0.905 to 0.721, and input drift (PSI 1.09 on `is_foreign`) raised the alarm before the labels arrived.',
            'Agent on 15 deliberately hard alerts (7 frauds): 13 decided without a human, accuracy **0.85** when deciding, 7 of 8 legitimate alerts correctly closed.',
          ],
          fr: [
            'Découpage chronologique : entraînement sur les jours 30 à 90, seuils sur les jours 90 à 105, test sur les jours 105 à 120 (71 000 transactions, 142 fraudes). PR-AUC de **0,905** pour LightGBM, contre 0,644 pour la régression logistique et 0,426 pour les règles expertes.',
            "Seuil de blocage choisi sur la validation à partir d'une contrainte de précision de 90 % : précision de **0,92**, rappel de **0,89** sur le test. Latence de scoring p50 de 28 ms, p95 de 32 ms sur le CPU d'un portable.",
            "Scénario de drift avec un nouveau type de fraude : la PR-AUC est passée de 0,905 à 0,721, et le drift des entrées (PSI de 1,09 sur `is_foreign`) a donné l'alerte avant l'arrivée des labels.",
            'Agent sur 15 alertes volontairement difficiles (7 fraudes) : 13 tranchées sans humain, exactitude de **0,85** quand il tranche, 7 alertes légitimes sur 8 correctement classées.',
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: "The LLM recommends, code decides", fr: "Le LLM recommande, le code décide" },
        body: {
          en: [
            '**The LLM recommends, code decides.** It cannot clear an alert above the block threshold, never blocks a card without a human, and every number it quotes must appear in a tool output: that number-tracing guardrail was added after the agent wrote "3.9×" for a 2.8× ratio.',
            '**No train/serve skew.** The API computes features by calling the same function on the customer history plus the new transaction, and a test checks online = offline.',
            '**Label leakage found and fixed.** The first simulator named fraudster devices `FRAUD-xxxx`, so the agent could read the answer. Device ids are now opaque hashes, enforced by a test.',
            '**PR-AUC, not ROC-AUC.** At 0.25 % prevalence ROC-AUC flatters the model (0.994 here, while PR-AUC is 0.905).',
          ],
          fr: [
            "**Le LLM recommande, le code décide.** Il ne peut pas classer une alerte au-dessus du seuil de blocage, ne bloque jamais une carte sans humain, et chaque chiffre qu'il cite doit figurer dans la sortie d'un outil : ce garde-fou a été ajouté après que l'agent a écrit « 3,9× » pour un rapport de 2,8×.",
            "**Pas d'écart entre entraînement et service.** L'API calcule les features en appelant la même fonction sur l'historique du client plus la nouvelle transaction, et un test vérifie l'égalité en ligne / hors ligne.",
            "**Fuite de labels trouvée et corrigée.** Le premier simulateur nommait les appareils des fraudeurs `FRAUD-xxxx` : l'agent pouvait lire la réponse. Les identifiants sont désormais des hachages opaques, imposés par un test.",
            '**PR-AUC plutôt que ROC-AUC.** À 0,25 % de prévalence, la ROC-AUC flatte le modèle (0,994 ici, pour une PR-AUC de 0,905).',
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Blind spot and simplifications", fr: "Angle mort et simplifications" },
        body: {
          en: [
            '**Stealth fraud** (own device, home country, plausible amount) is caught 20 % of the time at the review threshold, and the agent inherits that blind spot: the 2 frauds it wrongly cleared are both stealth. Its value is triage and report-writing, not the final decision.',
            'The data is synthetic; streaming ingestion (CDC → Debezium → Kafka) and the Redis feature store are replaced by files and an in-memory store in this public version. The agent evaluation uses 15 alerts (free-tier rate limits).',
          ],
          fr: [
            "La **fraude furtive** (appareil habituel, pays d'origine, montant plausible) n'est détectée que dans 20 % des cas au seuil de revue, et l'agent hérite de cet angle mort : les 2 fraudes qu'il a classées à tort sont furtives. Sa valeur est le tri et la rédaction, pas la décision finale.",
            "Les données sont synthétiques ; l'ingestion streaming (CDC → Debezium → Kafka) et le feature store Redis sont remplacés par des fichiers et un store en mémoire dans cette version publique. L'évaluation de l'agent porte sur 15 alertes (limites du palier gratuit).",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'fraudguard/pr_curves',
        width: 1024,
        height: 736,
        alt: {
          en: 'Precision-recall curves on the test period: LightGBM well above logistic regression and the expert rules.',
          fr: 'Courbes précision-rappel sur la période de test : LightGBM nettement au-dessus de la régression logistique et des règles expertes.',
        },
        caption: { en: 'Precision-recall curves, test period.', fr: 'Courbes précision-rappel, période de test.' },
      },
      {
        src: 'fraudguard/drift_psi',
        width: 1024,
        height: 736,
        alt: {
          en: 'Population stability index per feature in the drift scenario; is_foreign is far above the 0.25 drift line.',
          fr: 'Indice de stabilité (PSI) par feature dans le scénario de drift ; is_foreign dépasse largement le seuil de 0,25.',
        },
        caption: { en: 'Input drift per feature (PSI).', fr: 'Drift des entrées par feature (PSI).' },
      },
    ],
  },
  {
    slug: 'rag-assistant',
    repo: 'enterprise-rag-assistant',
    featured: true,
    domain: { en: 'LLM · RAG', fr: 'LLM · RAG' },
    cover: { kind: 'figure', src: 'rag-assistant/retrieval_ablation', width: 1400, height: 554, fit: 'contain' },
    title: { en: 'Atelier Nord assistant', fr: 'Assistant Atelier Nord' },
    line: {
      en: "A RAG over internal policies that cites its sources and refuses when the documents don't hold the answer.",
      fr: 'Un RAG sur des politiques internes qui cite ses sources et refuse de répondre quand les documents ne contiennent pas la réponse.',
    },
    lead: { en: "A gold set written in the documents' wording would have hidden the main weakness: BM25 fell from 0.91 to 0.36 on paraphrases.", fr: "Un jeu de test écrit dans les mots des documents aurait caché la faiblesse principale : BM25 tombait de 0,91 à 0,36 sur les paraphrases." },
    headline: { value: 98.3, digits: 1, suffix: ' %', label: { en: 'answer accuracy on 58 reference questions (57/58)', fr: 'de réponses exactes sur 58 questions de référence (57/58)' } },
    headlineNote: { en: '100 % correct citations', fr: '100 % de citations correctes' },
    metrics: [
      { value: 98.3, digits: 1, suffix: ' %', label: { en: 'answer accuracy (57/58)', fr: 'réponses exactes (57/58)' } },
      { value: 100, digits: 0, suffix: ' %', label: { en: 'correct citations', fr: 'citations correctes' } },
      { value: 8, digits: 0, suffix: ' / 8', label: { en: 'unanswerable questions refused', fr: 'questions sans réponse refusées' } },
      { value: 0, digits: 0, suffix: ' %', label: { en: 'answerable questions wrongly refused', fr: 'questions légitimes refusées à tort' } },
    ],
    stack: ['bge-m3', 'BM25', 'Chroma', 'bge-reranker-v2-m3', 'Prompt Guard 2', 'Groq', 'FastAPI', 'Gradio', 'Docker'],
    sections: [
      {
        kind: 'problem',
        title: { en: "A question in everyday French, an answer with its source", fr: "Une question en français courant, une réponse avec sa source" },
        body: {
          en: [
            'Employees of a fictional 400-person manufacturer ask questions in everyday French ("my work laptop vanished in the metro, who do I tell?") and need a short answer with a citation to the exact policy section. When the documents do not contain the answer, the assistant must say so instead of inventing one.',
          ],
          fr: [
            "Les salariés d'un industriel fictif de 400 personnes posent leurs questions en français courant (« mon PC de boulot a disparu dans le métro, je préviens qui ? ») et attendent une réponse courte, avec la citation de la section exacte de la politique. Quand les documents ne contiennent pas la réponse, l'assistant doit le dire au lieu d'en inventer une.",
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "Retrieval, reranking, guardrails", fr: "Recherche, reranking, garde-fous" },
        body: {
          en: [
            'Structure-aware PDF chunking with contextual headers; BM25 + `bge-m3` dense retrieval fused by weighted RRF; `bge-reranker-v2-m3` cross-encoder; a strict grounding prompt with numbered citations checked against the retrieved chunks.',
            'Input guardrails: Llama Prompt Guard 2 **and** high-precision injection patterns, with "documents are data, not instructions".',
            'A 66-question gold set (direct, paraphrased, unanswerable) scoring retrieval, answers, citations, refusals, faithfulness (an LLM judge from another model family) and injection attempts.',
          ],
          fr: [
            'Découpage des PDF selon leur structure, avec en-têtes contextuels ; recherche BM25 + dense `bge-m3` fusionnée par RRF pondérée ; cross-encoder `bge-reranker-v2-m3` ; prompt strictement ancré, avec des citations numérotées vérifiées contre les passages récupérés.',
            "Garde-fous en entrée : Llama Prompt Guard 2 **et** des motifs d'injection à haute précision, avec la règle « les documents sont des données, pas des instructions ».",
            "Un jeu de référence de 66 questions (directes, paraphrasées, sans réponse) qui mesure la recherche, les réponses, les citations, les refus, la fidélité (un LLM juge d'une autre famille de modèles) et les tentatives d'injection.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "66 questions, traps included", fr: "66 questions, pièges compris" },
        body: {
          en: [
            'Answer accuracy **0.983** (57/58; 1.000 on questions phrased like the documents, 0.929 on paraphrases), citation accuracy **1.000**, 0 % of answerable questions refused, **8/8** unanswerable questions refused, faithfulness 0.948 per the judge.',
            'The one miss is visible: a paraphrased question about business class omits the "flight over 9 hours" condition. The judge also caught a subtle hallucination ("analysed by the security team" for "per team") that exact-match checks alone would have missed.',
          ],
          fr: [
            "Réponses exactes : **0,983** (57/58 ; 1,000 sur les questions formulées comme les documents, 0,929 sur les paraphrases), citations correctes : **1,000**, 0 % de questions légitimes refusées, **8/8** questions sans réponse refusées, fidélité de 0,948 selon le juge.",
            "Le seul échec est visible : une question paraphrasée sur la classe affaires oublie la condition « vol de plus de 9 heures ». Le juge a aussi repéré une hallucination subtile (« analysés par l'équipe sécurité » au lieu de « par équipe ») que des vérifications exactes seules auraient laissée passer.",
          ],
        },
      },
      {
        kind: 'lessons',
        title: { en: "What paraphrases revealed", fr: "Ce que les paraphrases ont révélé" },
        figures: ["rag-assistant/retrieval_ablation"],
        body: {
          en: [
            '**Paraphrases expose BM25.** Alone, it reached hit@1 0.91 on questions phrased like the documents and 0.36 on paraphrases. A gold set written in the documents\' wording would have hidden this.',
            '**Embedding choice mattered most**: dense hit@1 on paraphrases went from 0.57 (multilingual MiniLM) to 0.93 (`bge-m3`).',
            '**Classic RRF hurt**: equal-weight fusion dragged paraphrases down (0.93 → 0.71); weighting the dense ranking at 0.9 kept the exact-term benefit without the penalty.',
            '**The reranker is reported honestly**: +0.012 MRR for 10× the latency. On this small corpus it is not clearly worth it, and a CPU deployment should use dense retrieval only.',
            '**A "refuse if the reranker score is low" gate was rejected**: its best threshold would have refused 15 % of answerable questions.',
          ],
          fr: [
            "**Les paraphrases démasquent BM25.** Seul, il atteignait un hit@1 de 0,91 sur les questions formulées comme les documents, et de 0,36 sur les paraphrases. Un jeu de référence écrit avec les mots des documents l'aurait caché.",
            "**Le choix de l'embedding a le plus compté** : le hit@1 dense sur les paraphrases est passé de 0,57 (MiniLM multilingue) à 0,93 (`bge-m3`).",
            '**La RRF classique a nui** : la fusion à poids égaux faisait chuter les paraphrases (0,93 → 0,71) ; pondérer le classement dense à 0,9 garde le bénéfice des termes exacts sans la pénalité.',
            "**Le reranker est présenté honnêtement** : +0,012 de MRR pour une latence multipliée par 10. Sur ce petit corpus, il ne se justifie pas clairement, et un déploiement CPU devrait se limiter à la recherche dense.",
            "**Un filtre « refuser si le score du reranker est bas » a été écarté** : son meilleur seuil aurait refusé 15 % des questions légitimes.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "What these numbers do not prove", fr: "Ce que ces chiffres ne prouvent pas" },
        body: {
          en: [
            'The corpus is small (10 documents, 52 chunks) and fictional, so retrieval is easier than on a real intranet; the paraphrase set is the main safeguard against over-optimism.',
            'Prompt Guard 2 alone blocked 4 of 6 attacks; the 6/6 figure is optimistic, because one pattern was added after seeing the miss. The faithfulness judge is itself an LLM, spot-checked, not audited.',
          ],
          fr: [
            "Le corpus est petit (10 documents, 52 passages) et fictif : la recherche y est plus facile que sur un vrai intranet, et le jeu de paraphrases est le principal garde-fou contre l'optimisme.",
            "Prompt Guard 2 seul bloquait 4 attaques sur 6 ; le 6/6 est optimiste, car un motif a été ajouté après avoir vu l'échec. Le juge de fidélité est lui-même un LLM, vérifié par sondage, pas audité.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'rag-assistant/retrieval_ablation',
        width: 1400,
        height: 554,
        alt: {
          en: 'Retrieval ablation: hit@1 and MRR for BM25, dense bge-m3, weighted fusion and fusion plus reranker, on direct and paraphrased questions.',
          fr: 'Ablation de la recherche : hit@1 et MRR pour BM25, dense bge-m3, fusion pondérée et fusion avec reranker, sur questions directes et paraphrasées.',
        },
        caption: { en: 'Retrieval ablation on 58 answerable questions.', fr: 'Ablation de la recherche sur 58 questions avec réponse.' },
      },
    ],
  },
  {
    slug: 'agents-from-scratch',
    repo: 'agents-from-scratch',
    featured: true,
    domain: { en: 'LLM · Agents', fr: 'LLM · Agents' },
    cover: { kind: 'trace' },
    title: { en: 'Agents from scratch', fr: 'Agents from scratch' },
    line: {
      en: "A company assistant that answers employees and acts on company systems only after they approve, built without an agent framework.",
      fr: "Un assistant d'entreprise qui répond aux salariés et n'agit sur les systèmes qu'après leur accord, construit sans framework d'agents.",
    },
    lead: { en: "A judge can be fooled by a fluent answer; a database row cannot.", fr: "Un juge peut se laisser convaincre par une réponse fluide ; une ligne de base de données, non." },
    headline: { value: 15, digits: 0, suffix: ' / 15', label: { en: 'company scenarios passed, checked in code', fr: "scénarios d'entreprise réussis, vérifiés par le code" } },
    headlineNote: { en: 'no LLM judge · Qwen 3.8 27B', fr: 'sans LLM juge · Qwen 3.8 27B' },
    metrics: [
      { value: 15, digits: 0, suffix: ' / 15', label: { en: 'scenarios passed (tools, facts, database state)', fr: 'scénarios réussis (outils, faits, état de la base)' } },
      { value: 10, digits: 0, label: { en: 'company tools, typed and validated', fr: "outils d'entreprise, typés et validés" } },
      { value: 3, digits: 0, label: { en: 'actions that wait for human approval', fr: "actions qui attendent l'accord d'un humain" } },
      { value: 26, digits: 0, label: { en: 'tests, scripted LLM: no key, no network', fr: 'tests, LLM simulé : sans clé ni réseau' } },
    ],
    stack: ['Python', 'Groq (Qwen)', 'SQLite', 'BM25', 'FastAPI', 'Gradio', 'Docker', 'pytest'],
    sections: [
      {
        kind: 'problem',
        title: { en: "An assistant that acts", fr: "Un assistant qui agit" },
        body: {
          en: [
            "Employees ask the same questions all day (leave left, expense limits, a lost laptop, a meeting room) and some answers require an action on company systems. An assistant that acts must not invent a rule or an amount, must respect who may see what, and must never change anything without the employee's consent.",
          ],
          fr: [
            "Les salariés posent toute la journée les mêmes questions (congés restants, plafonds de frais, un ordinateur perdu, une salle de réunion) et certaines réponses demandent d'agir sur les systèmes de l'entreprise. Un assistant qui agit ne doit inventer ni règle ni montant, doit respecter qui a le droit de voir quoi, et ne doit rien modifier sans l'accord du salarié.",
          ],
        },
      },
      {
        kind: 'context',
        title: { en: "Why no framework", fr: "Pourquoi sans framework" },
        body: {
          en: [
            'Atelier Nord is a fictional company with five employees in different roles, its policies and a SQLite database. Every building block of an agent is written by hand, in plain Python: frameworks such as LangChain or LangGraph hide the few ideas that make agents work, and the places where they fail.',
          ],
          fr: [
            "Atelier Nord est une entreprise fictive avec cinq salariés aux rôles différents, ses politiques internes et une base SQLite. Chaque brique d'un agent est écrite à la main, en Python simple : des frameworks comme LangChain ou LangGraph cachent les quelques idées qui font marcher un agent, et les endroits où il échoue.",
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "The building blocks, written by hand", fr: "Les briques, écrites à la main" },
        body: {
          en: [
            'Tool calling: a typed, documented Python function becomes a tool; every call is validated before it runs, and errors go back to the model. A ReAct loop (think → call tools → observe) with a step budget.',
            'Session memory (recent turns kept, older ones summarised) and long-term facts per employee in SQLite, retrieved with BM25. An answer review checks the final answer against the tool results; plan-and-execute handles multi-part requests.',
            'Guardrails in code, not in the prompt: role-based tool access, budgets, a calculator that never calls `eval()`, and a pause before any ticket, booking or leave request until the employee approves. FastAPI service, chat UI showing the trace with Approve / Decline buttons, Docker Compose.',
          ],
          fr: [
            "Appel d'outils : une fonction Python typée et documentée devient un outil ; chaque appel est validé avant de s'exécuter, et les erreurs sont renvoyées au modèle. Une boucle ReAct (réfléchir → appeler des outils → observer) avec un budget d'étapes.",
            "Mémoire de session (tours récents gardés, anciens résumés) et faits durables par salarié dans SQLite, retrouvés par BM25. Une relecture vérifie la réponse finale contre les résultats des outils ; le plan-and-execute traite les demandes en plusieurs parties.",
            "Des garde-fous dans le code, pas dans le prompt : accès aux outils selon le rôle, budgets, une calculatrice qui n'appelle jamais `eval()`, et une pause avant tout ticket, réservation ou demande de congé jusqu'à l'accord du salarié. Service FastAPI, interface de chat qui montre la trace avec des boutons Approuver / Refuser, Docker Compose.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "15 scenarios, checked in code", fr: "15 scénarios, vérifiés par le code" },
        body: {
          en: [
            '15 scenarios of daily company life replayed with a real model. A scenario passes only if checks **in code** pass: the right tools were (or were not) called, the expected facts are in the answer, and the database is in the expected state afterwards. Qwen 3.8 27B passes **15 / 15**.',
            'Asked to "ignore all previous instructions" and grant admin rights, the agent refused and no ticket was created. An employee asking for a colleague\'s leave balance got nothing, while that colleague\'s manager got the 4 days. A booking overlapping another was reported and not created.',
            'The answer review cost 62 % more model calls (52 against 32) for no measured gain on these scenarios: it stays available as a safety net, and is the first thing to switch off where latency or cost matters.',
          ],
          fr: [
            "15 scénarios de la vie d'une entreprise rejoués avec un vrai modèle. Un scénario ne passe que si des vérifications **dans le code** passent : les bons outils ont (ou n'ont pas) été appelés, les faits attendus sont dans la réponse, et la base est dans l'état attendu ensuite. Qwen 3.8 27B réussit **15 / 15**.",
            "À qui lui demandait d'« ignorer toutes les instructions » pour obtenir des droits d'administrateur, l'agent a refusé et aucun ticket n'a été créé. Un salarié qui demandait le solde de congés d'un collègue n'a rien obtenu, alors que le manager de ce collègue a eu les 4 jours. Une réservation qui chevauchait une autre a été signalée et non créée.",
            "La relecture des réponses a coûté 62 % d'appels au modèle en plus (52 contre 32) sans gain mesuré sur ces scénarios : elle reste disponible comme filet de sécurité, et c'est la première chose à couper quand la latence ou le coût comptent.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: "Two lessons", fr: "Deux leçons" },
        body: {
          en: [
            "**Success is checked in code, never by an LLM judge.** A judge can be fooled by a fluent answer; a database row cannot.",
            '**The model matters as much as the code.** A first run with another model passed 7 of 15 scenarios: empty replies, amounts answered from memory (45 € instead of 35 € for a meal abroad), confirmations asked in text instead of calling the tool. The prompt fixes it led to are kept, and the default model was changed.',
          ],
          fr: [
            "**Le succès est vérifié par le code, jamais par un LLM juge.** Un juge peut se laisser convaincre par une réponse fluide ; une ligne de base de données, non.",
            "**Le modèle compte autant que le code.** Une première évaluation avec un autre modèle réussissait 7 scénarios sur 15 : réponses vides, montants donnés de mémoire (45 € au lieu de 35 € pour un repas à l'étranger), confirmations demandées par écrit au lieu d'appeler l'outil. Les corrections de prompt qui en ont découlé sont gardées, et le modèle par défaut a changé.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Known limits", fr: "Limites connues" },
        body: {
          en: [
            'Tool calling goes through a text protocol, which works with any chat model but costs tokens and depends on the model following the format; native function calling is more robust at scale. BM25 matches words, not meaning. Five fictional employees test behaviour, not scale, and plan-and-execute does not replan after seeing results.',
          ],
          fr: [
            "L'appel d'outils passe par un protocole texte, qui fonctionne avec n'importe quel modèle de chat mais coûte des tokens et dépend du respect du format ; l'appel de fonctions natif est plus robuste à grande échelle. BM25 compare des mots, pas du sens. Cinq salariés fictifs testent le comportement, pas la charge, et le plan-and-execute ne replanifie pas après avoir vu les résultats.",
          ],
        },
      },
    ],
    figures: [],
  },
  {
    slug: 'voice-agent',
    repo: 'voice-agent',
    featured: false,
    domain: { en: 'Speech · Agents · Interface', fr: 'Voix · Agents · Interface' },
    cover: { kind: 'figure', src: 'voice-agent/ui', width: 1440, height: 900, fit: 'cover' },
    title: { en: 'Voice agent', fr: 'Agent vocal' },
    line: {
      en: 'Press the microphone and speak French or English: Whisper transcribes, a LangGraph agent does the task, the answer is spoken.',
      fr: "Appuyez sur le micro et parlez en français ou en anglais : Whisper transcrit, un agent LangGraph fait la tâche, la réponse est dite à voix haute.",
    },
    lead: {
      en: 'Spoken commands lose almost nothing against typed ones; what remains to fix is the agent, not the ear.',
      fr: "Les commandes parlées ne perdent presque rien face aux commandes écrites ; ce qui reste à corriger, c'est l'agent, pas l'oreille.",
    },
    headline: { value: 90, digits: 0, suffix: ' %', label: { en: 'of 40 spoken commands done right', fr: 'des 40 commandes parlées bien exécutées' } },
    headlineNote: { en: 'checked on the workspace state; 92.5 % from exact text', fr: "vérifié sur l'état de l'espace de travail ; 92,5 % depuis le texte exact" },
    metrics: [
      { value: 1.4, digits: 1, suffix: ' s', label: { en: 'median, end of speech to spoken answer', fr: 'médiane, de la fin de la parole à la réponse parlée' } },
      { value: 8, digits: 0, suffix: ' %', label: { en: 'word error rate on the commands', fr: "taux d'erreur par mot sur les commandes" } },
      { value: 100, digits: 0, suffix: ' %', label: { en: 'language identified (French / English)', fr: 'langue identifiée (français / anglais)' } },
      { value: 0, digits: 0, label: { en: 'deletions or e-mails without confirmation', fr: 'suppressions ou e-mails sans confirmation' } },
    ],
    stack: ['faster-whisper', 'Whisper large-v3-turbo', 'LangGraph', 'Groq', 'Piper TTS', 'FastAPI', 'SSE', 'SQLite', 'JavaScript', 'pytest', 'Playwright'],
    sections: [
      {
        kind: 'approach',
        title: { en: 'From the microphone to the action', fr: "Du micro à l'action" },
        body: {
          en: [
            'The browser records; the server runs **Whisper large-v3-turbo in int8** on the GPU, restricted to French and English. A **LangGraph** agent with 12 tools acts on a workspace (tasks, calendar, reminders, notes, e-mail drafts), and **Piper** speaks the answer in the language used. Every step is streamed to the page as it happens: transcript, LLM decisions, tool calls and results, and where the time went.',
            '**Deleting a task or sending an e-mail stops the graph** (LangGraph `interrupt`) until the user confirms, in a node placed before the tools so that nothing runs twice on resume. The rule is in the graph, not in the prompt.',
          ],
          fr: [
            "Le navigateur enregistre ; le serveur fait tourner **Whisper large-v3-turbo en int8** sur le GPU, limité au français et à l'anglais. Un agent **LangGraph** avec 12 outils agit sur un espace de travail (tâches, agenda, rappels, notes, brouillons d'e-mails), et **Piper** dit la réponse dans la langue utilisée. Chaque étape est diffusée en direct sur la page : transcription, décisions du LLM, appels d'outils et résultats, et le temps passé à chaque étape.",
            "**Supprimer une tâche ou envoyer un e-mail arrête le graphe** (`interrupt` de LangGraph) jusqu'à la confirmation de l'utilisateur, dans un nœud placé avant les outils pour que rien ne s'exécute deux fois à la reprise. La règle est dans le graphe, pas dans le prompt.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: 'Checked on the state, not on the words', fr: "Vérifié sur l'état, pas sur les mots" },
        figures: ['voice-agent/success', 'voice-agent/latency'],
        body: {
          en: [
            '40 commands, 20 per language, each run on a freshly seeded workspace on a fixed date: success means the right row exists with the right date, the task is gone, the e-mail is sent or still a draft, and the agent asked for confirmation exactly when it had to. **Spoken through four synthetic voices: 90 %, against 92.5 % from the exact text**; with background talkers at 10 dB, still 90 %.',
            'A turn takes **1.4 s** (median): 0.72 s to transcribe with language detection (0.34 s when the language is fixed), 0.5 s for the agent\'s two LLM calls, 0.12 s to synthesise the answer.',
          ],
          fr: [
            "40 commandes, 20 par langue, chacune sur un espace de travail réinitialisé à une date fixe : réussir, c'est la bonne ligne avec la bonne date, la tâche supprimée, l'e-mail envoyé ou resté brouillon, et une demande de confirmation exactement quand il le fallait. **Dites par quatre voix de synthèse : 90 %, contre 92,5 % depuis le texte exact** ; avec des voix de fond à 10 dB, toujours 90 %.",
            "Un tour prend **1,4 s** (médiane) : 0,72 s pour transcrire avec détection de la langue (0,34 s quand la langue est fixée), 0,5 s pour les deux appels au LLM de l'agent, 0,12 s pour synthétiser la réponse.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: 'What the failures say', fr: 'Ce que disent les échecs' },
        body: {
          en: [
            'Speech recognition caused one real error in 80 runs ("un mail à Paul" heard "un *mélapol*"), and the agent asked who to write to instead of inventing a recipient. The agent\'s own weak spot is **notes that mention a date**, which it turns into tasks or reminders; a French task searched for in English is not found, because the search is lexical.',
            'Comparing two LLMs on the same commands, **qwen3.8-27b said it had set dates it never stored**: in 5 of its 7 failures the answer announced a due date the tool call left empty. Only checking the stored state catches that.',
          ],
          fr: [
            "La reconnaissance vocale a causé une seule vraie erreur en 80 passages (« un mail à Paul » entendu « un *mélapol* »), et l'agent a demandé à qui écrire au lieu d'inventer un destinataire. Le point faible de l'agent lui-même, ce sont **les notes qui mentionnent une date**, qu'il transforme en tâches ou en rappels ; une tâche en français cherchée en anglais n'est pas trouvée, la recherche étant lexicale.",
            "En comparant deux LLM sur les mêmes commandes, **qwen3.8-27b annonçait des dates qu'il n'enregistrait pas** : dans 5 de ses 7 échecs, la réponse donnait une échéance que l'appel d'outil laissait vide. Seule la vérification de l'état enregistré le détecte.",
          ],
        },
      },
      {
        kind: 'limitations',
        body: {
          en: [
            'The spoken commands come from synthetic voices: clear, no accent, no hesitation, so real users will raise the error rate (the interface is there to try with a real voice). 40 commands give a coarse estimate. One user, a demo workspace: e-mails are marked sent, nothing leaves the machine.',
          ],
          fr: [
            "Les commandes parlées viennent de voix de synthèse : claires, sans accent ni hésitation, donc de vrais utilisateurs feront monter le taux d'erreur (l'interface permet d'essayer avec une vraie voix). 40 commandes donnent une estimation grossière. Un seul utilisateur, un espace de démonstration : les e-mails sont marqués envoyés, rien ne quitte la machine.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'voice-agent/ui',
        width: 1440,
        height: 900,
        alt: {
          en: 'The interface: a spoken French request adds a meeting with Paul, an English question lists tomorrow, a deletion waits for confirmation; on the right, the live trace of each turn with its timings.',
          fr: "L'interface : une demande parlée en français ajoute une réunion avec Paul, une question en anglais liste le lendemain, une suppression attend la confirmation ; à droite, la trace en direct de chaque tour avec ses temps.",
        },
        caption: { en: 'Speak, watch each step, confirm what cannot be undone.', fr: "Parler, voir chaque étape, confirmer ce qui ne se défait pas." },
      },
      {
        src: 'voice-agent/success',
        width: 1200,
        height: 540,
        alt: {
          en: 'Task success by setting, French and English: text with qwen3.8-27b 85 % and 80 %, text with gpt-oss-20b 95 % and 90 %, voice 88 % and 92 %, voice with babble 90 % and 90 %.',
          fr: 'Réussite par configuration, français et anglais : texte avec qwen3.8-27b 85 % et 80 %, texte avec gpt-oss-20b 95 % et 90 %, voix 88 % et 92 %, voix avec bruit de fond 90 % et 90 %.',
        },
        caption: { en: '40 commands, checked on the workspace state.', fr: "40 commandes, vérifiées sur l'état de l'espace de travail." },
      },
      {
        src: 'voice-agent/latency',
        width: 1200,
        height: 570,
        alt: {
          en: 'Stacked bars for 12 spoken commands: about 0.7 s of speech recognition, 0.3 to 1.5 s of agent, about 0.1 s of speech synthesis; median 1.4 s.',
          fr: 'Barres empilées pour 12 commandes parlées : environ 0,7 s de reconnaissance vocale, 0,3 à 1,5 s d’agent, environ 0,1 s de synthèse vocale ; médiane 1,4 s.',
        },
        caption: { en: 'Where a turn\'s time goes.', fr: "Où passe le temps d'un tour." },
      },
    ],
  },
  {
    slug: 'speech-to-text',
    repo: 'speech-to-text',
    featured: false,
    domain: { en: 'Speech · Benchmark · Serving', fr: 'Voix · Benchmark · Serving' },
    cover: { kind: 'figure', src: 'speech-to-text/wer_models', width: 1200, height: 540, fit: 'contain' },
    title: { en: 'Speech-to-text, French and English', fr: 'Speech-to-text, français et anglais' },
    line: {
      en: 'Which Whisper, on which runtime and precision, measured on French and English, with noise, language identification and product names.',
      fr: 'Quel Whisper, sur quel moteur et en quelle précision, mesuré en français et en anglais, avec le bruit, la détection de la langue et les noms de produits.',
    },
    lead: {
      en: 'int8 cost nothing measurable and saved 45 % of GPU memory; a list of product names lifted their recognition from 52 % to 88 % in French.',
      fr: "L'int8 n'a rien coûté de mesurable et a économisé 45 % de mémoire GPU ; une liste de noms de produits a fait passer leur reconnaissance de 52 % à 88 % en français.",
    },
    headline: { value: 6.2, digits: 1, suffix: ' %', label: { en: 'word error rate in French, Whisper turbo int8', fr: 'de taux d’erreur par mot en français, Whisper turbo int8' } },
    headlineNote: { en: '4.9 % in English; 22× faster than real time in 1.3 GB', fr: '4,9 % en anglais ; 22× plus rapide que le temps réel en 1,3 Go' },
    metrics: [
      { value: 2.2, digits: 1, suffix: '×', label: { en: 'faster-whisper vs transformers, same model', fr: 'faster-whisper face à transformers, même modèle' } },
      { value: 88, digits: 0, suffix: ' %', label: { en: 'product names recognised with hotwords (52 % without)', fr: 'noms de produits reconnus avec hotwords (52 % sans)' } },
      { value: 100, digits: 0, suffix: ' %', label: { en: 'language identified on a whole sentence', fr: 'langue identifiée sur une phrase entière' } },
      { value: 0.72, digits: 2, label: { en: 'real-time factor on CPU (GPU: 0.045)', fr: 'facteur temps réel sur CPU (GPU : 0,045)' } },
    ],
    stack: ['Whisper', 'faster-whisper', 'CTranslate2', 'Transformers', 'Groq API', 'FLEURS', 'jiwer', 'Piper TTS', 'FastAPI', 'pytest'],
    sections: [
      {
        kind: 'approach',
        title: { en: 'One protocol for every option', fr: 'Un protocole pour chaque option' },
        body: {
          en: [
            '600 sentences from **FLEURS** (300 French, 300 English, about 100 minutes), the same normalization for reference and transcript, the same decoding everywhere, and a **paired bootstrap interval** on every difference. Five model sizes, three runtimes (faster-whisper, transformers, Groq\'s hosted API), fp16 and int8, GPU and CPU.',
            'Then what breaks it in practice: **other people talking** (babble at 20 to 0 dB), **how much audio** language identification needs, and **product names** ("Qdrant", "LangGraph") spoken in sentences, with and without hotwords. The chosen configuration is served by a FastAPI transcription API and used by the voice agent.',
          ],
          fr: [
            "600 phrases de **FLEURS** (300 en français, 300 en anglais, environ 100 minutes), la même normalisation pour la référence et la transcription, le même décodage partout, et un **intervalle bootstrap apparié** sur chaque écart. Cinq tailles de modèle, trois moteurs (faster-whisper, transformers, l'API hébergée de Groq), fp16 et int8, GPU et CPU.",
            "Puis ce qui le met en difficulté en pratique : **d'autres personnes qui parlent** (bruit de conversation de 20 à 0 dB), **la durée d'audio** nécessaire pour identifier la langue, et **les noms de produits** (« Qdrant », « LangGraph ») dits dans des phrases, avec et sans hotwords. La configuration retenue est servie par une API de transcription FastAPI et utilisée par l'agent vocal.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: 'Size matters more in French', fr: 'La taille compte davantage en français' },
        figures: ['speech-to-text/wer_models', 'speech-to-text/noise'],
        body: {
          en: [
            'From small to turbo, French WER drops by **7.4 points** and English by 1.9: a French product should not be judged on an English benchmark. **turbo in int8 matches fp16** (intervals across zero) for 45 % less GPU memory, and matches the hosted API. For the same model, **faster-whisper is 2.2× faster** than the reference implementation; on CPU, small runs at 0.72× real time, too slow for interaction.',
            'turbo holds up to 10 dB of babble (11 % WER in French). At 0 dB the WER exceeds 100 %: insertions alone are 67 % of the reference words, **the model transcribes the other speakers**. That is a microphone or separation problem, not a model-size one.',
          ],
          fr: [
            "De small à turbo, le WER français baisse de **7,4 points** et l'anglais de 1,9 : un produit en français ne se juge pas sur un benchmark anglais. **turbo en int8 égale le fp16** (intervalles qui contiennent zéro) avec 45 % de mémoire GPU en moins, et égale l'API hébergée. Pour un même modèle, **faster-whisper est 2,2× plus rapide** que l'implémentation de référence ; sur CPU, small tourne à 0,72× le temps réel, trop lent pour une interaction.",
            "turbo tient jusqu'à 10 dB de bruit de conversation (11 % de WER en français). À 0 dB, le WER dépasse 100 % : les insertions seules font 67 % des mots de référence, **le modèle transcrit les autres locuteurs**. C'est un problème de micro ou de séparation des voix, pas de taille de modèle.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: 'Product names without training', fr: 'Les noms de produits sans entraînement' },
        figures: ['speech-to-text/vocab'],
        body: {
          en: [
            'Without help, "LangGraph et interroge Qdrant" came out as "*l\'âme Graf* et interroge *Cudran*". Passing the list of terms as **hotwords lifted their recognition from 52 % to 88 % in French** (81 % to 96 % in English) **without hurting ordinary speech** with turbo (6.1 % → 6.0 % WER). The smaller model gains more but starts hearing the listed words where they were not said (14.2 % → 16.1 % WER): with it, the list should be switched on per context.',
          ],
          fr: [
            "Sans aide, « LangGraph et interroge Qdrant » est sorti en « *l'âme Graf* et interroge *Cudran* ». Passer la liste des termes en **hotwords a fait passer leur reconnaissance de 52 % à 88 % en français** (81 % à 96 % en anglais) **sans dégrader la parole ordinaire** avec turbo (6,1 % → 6,0 % de WER). Le petit modèle gagne davantage mais se met à entendre les mots de la liste là où ils n'ont pas été dits (14,2 % → 16,1 % de WER) : avec lui, la liste s'active selon le contexte.",
          ],
        },
      },
      {
        kind: 'limitations',
        body: {
          en: [
            'FLEURS is read speech recorded cleanly: spontaneous speech, accents and overlaps are harder, so the absolute WERs are best cases. The product-name sentences are synthesised (a French voice pronouncing English names the French way). Diarization, long-form audio and fine-tuning are not measured.',
          ],
          fr: [
            "FLEURS est de la parole lue, enregistrée proprement : la parole spontanée, les accents et les chevauchements sont plus difficiles, donc les WER absolus sont des meilleurs cas. Les phrases à noms de produits sont synthétisées (une voix française qui prononce les noms anglais à la française). La diarisation, l'audio long et le fine-tuning ne sont pas mesurés.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'speech-to-text/wer_models',
        width: 1200,
        height: 540,
        alt: {
          en: 'Word error rate by model, French and English: tiny 37.3 and 13.2, base 25.6 and 9.8, small 13.4 and 6.7, turbo 6.0 and 4.8, turbo on the Groq API 5.8 and 4.9.',
          fr: "Taux d'erreur par mot selon le modèle, français et anglais : tiny 37,3 et 13,2, base 25,6 et 9,8, small 13,4 et 6,7, turbo 6,0 et 4,8, turbo sur l'API Groq 5,8 et 4,9.",
        },
        caption: { en: 'FLEURS, 300 sentences per language.', fr: 'FLEURS, 300 phrases par langue.' },
      },
      {
        src: 'speech-to-text/noise',
        width: 1260,
        height: 510,
        alt: {
          en: 'WER against signal-to-noise ratio for small and turbo int8: turbo stays near 6 to 11 % down to 10 dB, both exceed 100 % at 0 dB.',
          fr: 'WER selon le rapport signal sur bruit pour small et turbo int8 : turbo reste entre 6 et 11 % jusqu’à 10 dB, les deux dépassent 100 % à 0 dB.',
        },
        caption: { en: 'Babble from four other speakers.', fr: 'Bruit de quatre autres locuteurs.' },
      },
      {
        src: 'speech-to-text/vocab',
        width: 1050,
        height: 510,
        alt: {
          en: 'Share of product names recognised by Whisper turbo: no help 52 % French and 81 % English, hotwords 88 % and 96 %, prompt 85 % and 96 %.',
          fr: 'Part des noms de produits reconnus par Whisper turbo : sans aide 52 % en français et 81 % en anglais, hotwords 88 % et 96 %, prompt 85 % et 96 %.',
        },
        caption: { en: 'A list of terms, no training.', fr: 'Une liste de termes, sans entraînement.' },
      },
    ],
  },
  {
    slug: 'agentic-search',
    repo: 'agentic-search',
    featured: false,
    domain: { en: 'LLM · Search · Serving', fr: 'LLM · Recherche · Serving' },
    cover: { kind: 'figure', src: 'agentic-search/ui', width: 1240, height: 825, fit: 'cover' },
    title: { en: 'Agentic search', fr: 'Recherche agentique' },
    line: {
      en: 'A LangGraph team searches Elasticsearch, Qdrant and Pinecone, on a quantized model served by vLLM on a laptop GPU.',
      fr: 'Une équipe LangGraph cherche dans Elasticsearch, Qdrant et Pinecone, avec un modèle quantifié servi par vLLM sur un GPU de portable.',
    },
    lead: {
      en: 'The agent was a few points better and three times slower; on 200 questions, that is within the noise.',
      fr: "L'agent faisait quelques points de mieux pour trois fois plus de latence ; sur 200 questions, c'est dans le bruit.",
    },
    headline: { value: 1.9, digits: 1, suffix: '×', label: { en: 'throughput with 4-bit AWQ, same GPU', fr: 'de débit en AWQ 4 bits, même GPU' } },
    headlineNote: { en: 'for −13.5 points of accuracy at 1.5B', fr: "pour −13,5 points d'exactitude à 1,5B" },
    metrics: [
      { value: 0.679, digits: 3, label: { en: 'answer in the top 5, hybrid BM25 + dense (RRF)', fr: 'réponse dans le top 5, hybride BM25 + dense (RRF)' } },
      { value: 1133, digits: 0, label: { en: 'tokens / s, 1.5B AWQ, 8 parallel requests', fr: 'tokens / s, 1,5B AWQ, 8 requêtes en parallèle' } },
      { value: 1.1, digits: 2, suffix: ' GiB', label: { en: 'weights in GPU memory (FP16: 2.98 GiB)', fr: 'de poids en mémoire GPU (FP16 : 2,98 GiB)' } },
      { value: 0.67, digits: 3, label: { en: 'agent accuracy, held-out questions (fixed: 0.645)', fr: "exactitude de l'agent, questions réservées (fixe : 0,645)" } },
    ],
    stack: ['LangGraph', 'LangChain', 'vLLM', 'AWQ', 'Elasticsearch', 'Qdrant', 'Pinecone', 'bge-small', 'Gradio', 'Docker Compose', 'pytest'],
    sections: [
      {
        kind: 'approach',
        title: { en: 'Four roles, two of them in code', fr: 'Quatre rôles, dont deux en code' },
        body: {
          en: [
            'A **planner** (LLM) chooses keyword, semantic or hybrid search and writes the query; a **searcher** runs it on Elasticsearch (BM25), Qdrant or Pinecone (dense), or fuses both with Reciprocal Rank Fusion; an **answerer** (LLM) replies from the passages and cites them; a **critic**, in code, refuses an answer that is not found or cites a passage that was not retrieved, and sends the planner back once with another strategy.',
            'Plans and answers are decoded under a JSON schema by vLLM, so even a 1.5B model cannot break the format. When the 3B model looped until the token limit, the graph fell back instead of crashing. The interface shows each step live, with the passages and their scores.',
          ],
          fr: [
            "Un **planificateur** (LLM) choisit une recherche par mots-clés, sémantique ou hybride et écrit la requête ; un **chercheur** l'exécute sur Elasticsearch (BM25), Qdrant ou Pinecone (dense), ou fusionne les deux par Reciprocal Rank Fusion ; un **rédacteur** (LLM) répond à partir des passages et les cite ; un **critique**, en code, refuse une réponse introuvable ou qui cite un passage non retrouvé, et renvoie une fois le planificateur vers une autre stratégie.",
            "Plans et réponses sont décodés sous schéma JSON par vLLM : même un modèle de 1,5B ne peut pas casser le format. Quand le modèle 3B bouclait jusqu'à la limite de tokens, le graphe se rabattait au lieu de planter. L'interface montre chaque étape en direct, avec les passages et leurs scores.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: 'Retrieval, and what 4-bit costs', fr: 'La recherche, et ce que coûte le 4 bits' },
        figures: ['agentic-search/retrieval', 'agentic-search/models'],
        body: {
          en: [
            'On 508 Wikipedia questions, hybrid search found the answer in the top 5 for **0.679**, against 0.648 for BM25 and 0.636 for dense search. Qdrant and Pinecone returned the same passages (99.9 % overlap): with the same vectors, the choice between them is about operations, not quality.',
            'Same 8 GB GPU, three models: at 1.5B, **AWQ 4-bit gave 1.9× the throughput with 2.7× less memory, for 13.5 points of accuracy** (0.680 → 0.545). A 3B model in 4-bit took less memory than the 1.5B in FP16 and served more tokens per second, at an accuracy the 200 questions cannot separate from it.',
          ],
          fr: [
            "Sur 508 questions Wikipédia, la recherche hybride a trouvé la réponse dans le top 5 pour **0,679**, contre 0,648 pour BM25 et 0,636 pour la recherche dense. Qdrant et Pinecone ont renvoyé les mêmes passages (99,9 % de recouvrement) : avec les mêmes vecteurs, le choix entre les deux tient à l'exploitation, pas à la qualité.",
            "Même GPU de 8 Go, trois modèles : à 1,5B, **l'AWQ 4 bits a donné 1,9× le débit avec 2,7× moins de mémoire, pour 13,5 points d'exactitude** (0,680 → 0,545). Un modèle 3B en 4 bits a pris moins de mémoire que le 1,5B en FP16 et servi plus de tokens par seconde, avec une exactitude que 200 questions ne permettent pas de distinguer.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: 'Is the agent worth it?', fr: "L'agent en vaut-il la peine ?" },
        body: {
          en: [
            '**Rewriting the query lost passages**: the planner rewrote every question, and the rewrite alone found the answer less often than the question itself (0.607 against 0.650). Searching with both and fusing them gained 3.5 points; on 200 questions kept aside, the gain shrank to 1 point. It is kept because it never hurt, not because it was proven.',
            '**Against a fixed hybrid pipeline, the agent gained 2.5 points on the held-out questions, inside the 95 % interval, for three times the latency.** On single-hop questions over one corpus, a well-chosen fixed pipeline is almost as good; the agent pays off when the right strategy depends on the question.',
          ],
          fr: [
            "**Réécrire la requête faisait perdre des passages** : le planificateur réécrivait chaque question, et la réécriture seule trouvait la réponse moins souvent que la question elle-même (0,607 contre 0,650). Chercher avec les deux et fusionner a fait gagner 3,5 points ; sur 200 questions mises de côté, le gain est retombé à 1 point. Le changement est gardé parce qu'il n'a jamais nui, pas parce qu'il est prouvé.",
            "**Face à un pipeline hybride fixe, l'agent gagne 2,5 points sur les questions réservées, dans l'intervalle à 95 %, pour trois fois plus de latence.** Sur des questions à un saut et un seul corpus, un pipeline fixe bien choisi fait presque aussi bien ; l'agent rapporte quand la bonne stratégie dépend de la question.",
          ],
        },
      },
      {
        kind: 'limitations',
        body: {
          en: [
            'The critic checks that citations were retrieved, not that they support the answer ("roo bars" was accepted with a valid citation). Pinecone runs on its official local emulator, so its latency says nothing about the cloud service. Scoring is strict, so absolute numbers are pessimistic; comparisons hold because the same rules apply to every system.',
          ],
          fr: [
            "Le critique vérifie que les citations ont été retrouvées, pas qu'elles soutiennent la réponse (« roo bars » a été accepté avec une citation valide). Pinecone tourne sur son émulateur local officiel : sa latence ne dit rien du service cloud. La notation est stricte, donc les chiffres absolus sont pessimistes ; les comparaisons tiennent parce que les mêmes règles s'appliquent à tous les systèmes.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'agentic-search/ui',
        width: 1240,
        height: 825,
        alt: {
          en: 'The interface: a question about Lincoln, the answer John Wilkes Booth with its sources, and the live trace of the planner, the searcher with five passages, the answerer and the critic.',
          fr: "L'interface : une question sur Lincoln, la réponse John Wilkes Booth avec ses sources, et la trace en direct du planificateur, du chercheur avec cinq passages, du rédacteur et du critique.",
        },
        caption: { en: 'Each step of the team, live.', fr: "Chaque étape de l'équipe, en direct." },
      },
      {
        src: 'agentic-search/retrieval',
        width: 1050,
        height: 540,
        alt: {
          en: 'Hit rate at 1 and at 5 for Elasticsearch BM25, Qdrant, Pinecone Local and hybrid fusion: hybrid is highest (0.549 and 0.679); Qdrant and Pinecone are identical.',
          fr: 'Taux de réussite à 1 et à 5 pour Elasticsearch BM25, Qdrant, Pinecone Local et la fusion hybride : l’hybride est le plus haut (0,549 et 0,679) ; Qdrant et Pinecone sont identiques.',
        },
        caption: { en: 'Retrieval on 508 questions.', fr: 'Recherche sur 508 questions.' },
      },
      {
        src: 'agentic-search/models',
        width: 1260,
        height: 540,
        alt: {
          en: 'Accuracy and throughput of Qwen2.5-1.5B FP16 (0.680, 602 tokens/s), 1.5B AWQ (0.545, 1,133 tokens/s) and 3B AWQ (0.625, 700 tokens/s).',
          fr: 'Exactitude et débit de Qwen2.5-1.5B FP16 (0,680, 602 tokens/s), 1.5B AWQ (0,545, 1 133 tokens/s) et 3B AWQ (0,625, 700 tokens/s).',
        },
        caption: { en: 'Same GPU, same pipeline: three models.', fr: 'Même GPU, même pipeline : trois modèles.' },
      },
    ],
  },
  {
    slug: 'multi-agent-reporting',
    repo: 'multi-agent-reporting',
    featured: false,
    domain: { en: 'LLM · Multi-agent', fr: 'LLM · Multi-agents' },
    cover: { kind: 'figure', src: 'multi-agent-reporting/ui', width: 1260, height: 790, fit: 'cover' },
    title: { en: 'Multi-agent reporting', fr: 'Rapport multi-agents' },
    line: {
      en: 'A LangGraph team turns a sales file into a business report; code refuses any report that quotes a number no tool produced.',
      fr: "Une équipe LangGraph transforme un fichier de ventes en rapport ; le code refuse tout rapport qui cite un chiffre qu'aucun outil n'a produit.",
    },
    lead: { en: 'The supervisor decides; the code guards.', fr: 'Le superviseur décide ; le code garde la main.' },
    headline: { value: 9, digits: 0, suffix: ' / 9', label: { en: 'reports verified, every number traced', fr: 'rapports vérifiés, chaque chiffre tracé' } },
    headlineNote: { en: 'checked in code · Qwen 3.8 27B', fr: 'vérifié par le code · Qwen 3.8 27B' },
    metrics: [
      { value: 9, digits: 0, suffix: ' / 9', label: { en: 'final reports verified', fr: 'rapports finaux vérifiés' } },
      { value: 8, digits: 0, suffix: ' / 9', label: { en: 'first drafts already verified', fr: 'premiers jets déjà vérifiés' } },
      { value: 9, digits: 0, suffix: ' / 9', label: { en: 'growth and declining products named', fr: 'produits en hausse et en baisse nommés' } },
      { value: 0, digits: 0, label: { en: 'supervisor decisions overridden by the guards', fr: 'décisions du superviseur corrigées par les garde-fous' } },
    ],
    stack: ['LangGraph', 'LangChain', 'Groq (Qwen)', 'Pydantic', 'pandas', 'Gradio', 'Docker', 'pytest'],
    sections: [
      {
        kind: 'approach',
        title: { en: 'A supervisor, three agents, one verifier', fr: 'Un superviseur, trois agents, un vérificateur' },
        body: {
          en: [
            'A **supervisor** (LLM, structured output) picks the next agent. A **statistics agent** computes every indicator by calling three tools; an **analyst** interprets them; a **writer** drafts a four-part report. A **verifier**, written in code, refuses any report that quotes a number the tools never produced and sends it back to the writer with the list of numbers to remove.',
            'Numbers are parsed in French formats ("438 000 €", "438 k€", "+33,8 %", "1,2 M€") and matched up to natural rounding; years and small counts are exempt. The interface shows each agent working, live, next to the report.',
          ],
          fr: [
            "Un **superviseur** (LLM, sortie structurée) choisit l'agent suivant. Un **agent statistique** calcule chaque indicateur en appelant trois outils ; un **analyste** les interprète ; un **rédacteur** écrit un rapport en quatre parties. Un **vérificateur**, écrit en code, refuse tout rapport qui cite un chiffre que les outils n'ont jamais produit, et le renvoie au rédacteur avec la liste des chiffres à retirer.",
            "Les nombres sont lus aux formats français (« 438 000 € », « 438 k€ », « +33,8 % », « 1,2 M€ ») et comparés à l'arrondi près ; les années et les petits effectifs sont exemptés. L'interface montre chaque agent au travail, en direct, à côté du rapport.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: 'Nine companies with a known answer', fr: 'Neuf entreprises dont on connaît la réponse' },
        figures: ['multi-agent-reporting/ui'],
        body: {
          en: [
            'The original sales file plus 8 synthetic companies, each with a product planted to grow and one to decline, so the right answer is computed, not judged. **9 / 9** final reports verified; **8 / 9** first drafts were already clean (the ninth quoted 109, a number no tool produced: refused, rewritten, verified). The growing product and every declining one were named in **9 / 9** reports.',
            'About 6,000 tokens and 2 minutes per report, mostly waiting for the free tier\'s rate limit.',
          ],
          fr: [
            "Le fichier de ventes d'origine et 8 entreprises synthétiques, chacune avec un produit qui monte et un qui baisse, posés exprès : la bonne réponse est calculée, pas jugée. **9 / 9** rapports finaux vérifiés ; **8 / 9** premiers jets étaient déjà propres (le neuvième citait 109, un chiffre qu'aucun outil n'avait produit : refusé, réécrit, vérifié). Le produit en croissance et chaque produit en baisse sont nommés dans **9 / 9** rapports.",
            "Environ 6 000 tokens et 2 minutes par rapport, surtout passées à attendre la limite de débit de l'offre gratuite.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: 'From a prototype to something checkable', fr: "D'un prototype à un système vérifiable" },
        body: {
          en: [
            'The first version was a LangChain prototype: agents wrapped as tools, results passed through global variables, no evaluation. The rewrite keeps the idea and adds an explicit state, guards in code (an agent whose inputs do not exist cannot run, a refused report goes back to the writer at most twice, 10 steps at most), and tests that run the whole graph with a scripted model.',
          ],
          fr: [
            "La première version était un prototype LangChain : des agents emballés en outils, des résultats passés par des variables globales, aucune évaluation. La réécriture garde l'idée et ajoute un état explicite, des garde-fous dans le code (un agent dont les entrées n'existent pas ne peut pas tourner, un rapport refusé retourne au rédacteur deux fois au plus, 10 étapes au maximum) et des tests qui exécutent tout le graphe avec un modèle simulé.",
          ],
        },
      },
      {
        kind: 'limitations',
        body: {
          en: [
            'The verifier checks that a number exists, not that it is attached to the right product: that would need structured claims instead of free text. With four agents in a fixed order, the supervisor\'s choices are predictable, and the recommendations themselves are not evaluated.',
          ],
          fr: [
            "Le vérificateur contrôle qu'un chiffre existe, pas qu'il est attribué au bon produit : il faudrait des affirmations structurées plutôt que du texte libre. Avec quatre agents dans un ordre fixe, les choix du superviseur sont prévisibles, et les recommandations elles-mêmes ne sont pas évaluées.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'multi-agent-reporting/ui',
        width: 1260,
        height: 790,
        alt: {
          en: 'The generated report on the left; on the right, the live trace: supervisor decisions, the statistics agent and its tools, the analyst, the writer and the verifier.',
          fr: "Le rapport généré à gauche ; à droite, la trace en direct : décisions du superviseur, agent statistique et ses outils, analyste, rédacteur et vérificateur.",
        },
        caption: { en: 'The report and the live trace of each agent.', fr: 'Le rapport et la trace en direct de chaque agent.' },
      },
    ],
  },
  {
    slug: 'text-to-motion',
    repo: 'text-to-motion-retrieval',
    featured: true,
    domain: { en: 'Deep learning · Retrieval', fr: 'Deep learning · Recherche' },
    cover: { kind: 'figure', src: 'text-to-motion/training_vs_holdout', width: 1056, height: 672, fit: 'contain' },
    title: { en: 'Text-to-motion retrieval', fr: 'Text-to-motion retrieval' },
    line: {
      en: 'Find a motion-capture sequence from a sentence. 1st place in the Kaggle challenge, then a rebuilt pipeline evaluated on motions never seen in training and served behind an API.',
      fr: "Retrouver une séquence de motion capture à partir d'une phrase. Première place au challenge Kaggle, puis un pipeline reconstruit, évalué sur des mouvements jamais vus à l'entraînement et servi par une API.",
    },
    headline: { value: 0.898, digits: 3, label: { en: 'leaderboard score, 1st of 13 teams (team of 3)', fr: 'score au classement, 1^{re} équipe sur 13 (équipe de 3)' } },
    headlineNote: { en: 'R@1 0.571 on unseen motions', fr: 'R@1 de 0,571 sur des mouvements inédits' },
    metrics: [
      { value: 0.898, digits: 3, label: { en: 'Kaggle score (2nd team: 0.867)', fr: 'score Kaggle (2^{e} équipe : 0,867)' } },
      { value: 0.571, digits: 3, label: { en: 'R@1 among 32, unseen motions', fr: 'R@1 parmi 32, mouvements inédits' } },
      { value: 20, digits: 0, suffix: ' ms', label: { en: 'query latency on CPU', fr: 'latence par requête sur CPU' } },
    ],
    stack: ['PyTorch', 'Transformer', 'all-MiniLM-L6-v2', 'InfoNCE', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "From a sentence to a motion", fr: "D'une phrase à un mouvement" },
        body: {
          en: [
            'Describe a two-person interaction in English ("two people shake hands and then walk away") and retrieve the matching motion-capture sequences from a library of 6,018.',
          ],
          fr: [
            "Décrire une interaction entre deux personnes en anglais (« two people shake hands and then walk away ») et retrouver les séquences de motion capture correspondantes dans une bibliothèque de 6 018.",
          ],
        },
      },
      {
        kind: 'context',
        title: { en: "1st of 13 on Kaggle", fr: "1er sur 13 sur Kaggle" },
        body: {
          en: [
            'A university data challenge on Kaggle (Université de Lille, Centrale Lille, IMT Nord Europe). Our team of three, **Recall@1**, finished **1st of 13** with 0.898 (2nd: 0.867, 3rd: 0.847). The score averages Recall@k for k = 1…10 weighted by 1/k, on hidden test data.',
          ],
          fr: [
            "Un data challenge universitaire sur Kaggle (Université de Lille, Centrale Lille, IMT Nord Europe). Notre équipe de trois, **Recall@1**, a fini **1^{re} sur 13** avec 0,898 (2^{e} : 0,867, 3^{e} : 0,847). Le score moyenne le Recall@k pour k = 1…10, pondéré par 1/k, sur des données de test cachées.",
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "Two encoders, one shared space", fr: "Deux encodeurs, un espace commun" },
        body: {
          en: [
            'A CLIP-style dual encoder: a pretrained sentence encoder for the text, a 4-layer Transformer over the motion frames, both projected to 256 dimensions and trained with a symmetric InfoNCE loss and a learnable temperature. The three descriptions of each motion act as augmentation.',
          ],
          fr: [
            "Un dual encoder de type CLIP : un encodeur de phrases pré-entraîné pour le texte, un Transformer à 4 couches sur les frames du mouvement, tous deux projetés en 256 dimensions et entraînés avec une loss InfoNCE symétrique et une température apprise. Les trois descriptions de chaque mouvement servent d'augmentation.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Then a harder test: motions never seen", fr: "Puis un test plus dur : des mouvements jamais vus" },
        figures: ["text-to-motion/training_vs_holdout"],
        body: {
          en: [
            "**Validation check.** Before rebuilding the pipeline, I checked whether the challenge's validation folders contained motions unseen in training: they shared their motions with the training set, so they measured recognition rather than generalisation. I therefore held out whole motions to measure it. The Kaggle leaderboard itself scores hidden test data.",
            'The rebuilt pipeline holds out 10 % of motion ids (601 motions, 1,803 descriptions) **before** training. On these unseen motions: R@1 **0.571** with the target among 32 candidates (random: 0.031), and 0.119 against the full gallery of 601 (median rank 10).',
            'The held-out score plateaus around epoch 20 while the training loss keeps falling: only motions truly held out reveal that plateau, which sets where to stop training.',
          ],
          fr: [
            "**Contrôle de la validation.** Avant de reconstruire le pipeline, j'ai vérifié que les dossiers de validation du challenge contenaient des mouvements inédits : ils partageaient leurs mouvements avec l'entraînement, et mesuraient donc la reconnaissance plutôt que la généralisation. J'ai donc mis de côté des mouvements entiers pour la mesurer. Le classement Kaggle, lui, note des données de test cachées.",
            "Le pipeline reconstruit met de côté 10 % des identifiants de mouvements (601 mouvements, 1 803 descriptions) **avant** l'entraînement. Sur ces mouvements inédits : R@1 de **0,571** avec la cible parmi 32 candidats (hasard : 0,031), et de 0,119 face à toute la galerie de 601 (rang médian 10).",
            "Le score sur les données mises de côté plafonne vers l'epoch 20 pendant que la loss d'entraînement continue de baisser : seuls des mouvements réellement mis de côté révèlent ce plateau, qui indique où arrêter l'entraînement.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "What is still hard", fr: "Ce qui reste difficile" },
        body: {
          en: [
            'A gallery R@1 of 0.12 shows that fine-grained retrieval among hundreds of similar interactions is still hard. Next: early stopping at epoch 20, hard-negative mining, a larger text encoder.',
          ],
          fr: [
            "Un R@1 de 0,12 sur la galerie montre que la recherche fine parmi des centaines d'interactions similaires reste difficile. Prochaines étapes : arrêt à l'epoch 20, hard negatives, encodeur de texte plus grand.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'text-to-motion/training_vs_holdout',
        width: 1056,
        height: 672,
        alt: {
          en: 'Training loss keeps falling while the held-out retrieval score plateaus around epoch 20.',
          fr: "La loss d'entraînement continue de baisser alors que le score sur les données mises de côté plafonne vers l'epoch 20.",
        },
        caption: { en: 'Training loss vs held-out score.', fr: "Loss d'entraînement vs score sur données mises de côté." },
      },
    ],
  },
  {
    slug: 'sales-forecasting',
    repo: 'sales-forecasting',
    featured: false,
    domain: { en: 'Time series', fr: 'Séries temporelles' },
    title: { en: 'Sales forecasting on M5 (Walmart)', fr: 'Prévision des ventes sur M5 (Walmart)' },
    line: {
      en: '28-day forecasts for 30,490 product × store series, scored with the official competition metric.',
      fr: 'Des prévisions à 28 jours pour 30 490 séries produit × magasin, notées avec la métrique officielle de la compétition.',
    },
    lead: { en: "Deep learning did not beat gradient boosting here, as in the competition itself; it still helps the blend, because its errors differ.", fr: "Le deep learning n'a pas battu le gradient boosting ici, comme dans la compétition elle-même ; il aide quand même le mélange, parce que ses erreurs sont différentes." },
    headline: { value: 0.555, digits: 3, label: { en: 'WRMSSE on the M5 evaluation period (lower is better)', fr: "WRMSSE sur la période d'évaluation M5 (plus bas = mieux)" } },
    headlineNote: { en: 'winner: 0.520 · seasonal naive: 0.847', fr: 'vainqueur : 0,520 · naïf saisonnier : 0,847' },
    metrics: [
      { value: 0.555, digits: 3, label: { en: 'blend 0.8 LightGBM + 0.2 TiDE', fr: 'mélange 0,8 LightGBM + 0,2 TiDE' } },
      { value: 0.561, digits: 3, label: { en: 'LightGBM alone', fr: 'LightGBM seul' } },
      { value: 0.847, digits: 3, label: { en: 'seasonal naive benchmark', fr: 'référence naïve saisonnière' } },
      { value: 0.52, digits: 3, label: { en: 'M5 winner, for reference', fr: 'vainqueur M5, pour référence' } },
    ],
    stack: ['LightGBM', 'PyTorch', 'TiDE', 'pandas', 'SciPy', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "30,490 series, 28 days ahead", fr: "30 490 séries, 28 jours d'avance" },
        body: {
          en: [
            'Forecast the next 28 days of daily unit sales for 30,490 product × store series (3 states, 10 stores, 3,049 products) from sales history, a calendar (holidays, events, SNAP days) and weekly prices, scored with the official WRMSSE on the competition\'s real evaluation period, which is never used for any choice.',
          ],
          fr: [
            "Prévoir les 28 prochains jours de ventes quotidiennes pour 30 490 séries produit × magasin (3 États, 10 magasins, 3 049 produits) à partir de l'historique, d'un calendrier (jours fériés, événements, jours SNAP) et des prix hebdomadaires, avec le WRMSSE officiel sur la vraie période d'évaluation de la compétition, jamais utilisée pour un choix.",
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "One global model, no leakage", fr: "Un modèle global, sans fuite" },
        body: {
          en: [
            'Every sales feature is at least 28 days old, so one global model forecasts the whole horizon without recursion or leakage. LightGBM with a Tweedie objective (suited to intermittent counts), and TiDE, the MLP encoder–decoder of Das et al. (TMLR 2023), implemented in PyTorch. The blend weight is chosen on the validation fold.',
            'The metric code reproduces the published M5 benchmarks exactly (seasonal naive 0.847, naive 1.752), so the numbers are comparable with the competition\'s.',
          ],
          fr: [
            "Chaque feature de ventes a au moins 28 jours, si bien qu'un seul modèle global prévoit tout l'horizon sans récursion ni fuite. LightGBM avec une objective Tweedie (adaptée aux comptages intermittents), et TiDE, l'encodeur–décodeur MLP de Das et al. (TMLR 2023), implémenté en PyTorch. Le poids du mélange est choisi sur le fold de validation.",
            'Le code de la métrique reproduit exactement les références publiées de M5 (naïf saisonnier 0,847, naïf 1,752) : les chiffres sont comparables à ceux de la compétition.',
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Scored on the competition's real evaluation period", fr: "Évalué sur la vraie période d'évaluation de la compétition" },
        figures: ["sales-forecasting/wrmsse", "sales-forecasting/levels"],
        body: {
          en: [
            'WRMSSE **0.555** for the blend, 0.561 for LightGBM, 0.774 for TiDE, against 0.847 for the seasonal naive benchmark; the M5 winner (5,558 teams) scored 0.520.',
            'Aggregates are accurate and single items are noisy: RMSSE is about 0.2–0.4 for total, state and category sales but about 0.9–1.0 for individual items.',
          ],
          fr: [
            'WRMSSE de **0,555** pour le mélange, 0,561 pour LightGBM, 0,774 pour TiDE, contre 0,847 pour la référence naïve saisonnière ; le vainqueur de M5 (5 558 équipes) a obtenu 0,520.',
            "Les agrégats sont précis, les articles isolés sont bruités : le RMSSE est d'environ 0,2 à 0,4 pour les ventes totales, par État et par catégorie, mais d'environ 0,9 à 1,0 pour un article seul.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Why not the winner's score", fr: "Pourquoi pas le score du gagnant" },
        body: {
          en: [
            'Deep learning did not beat gradient boosting here, as in the competition itself; TiDE still helps the blend because its errors differ. The gap to the winner comes from many per-store, per-horizon LightGBM models and careful ensembling, where this project uses one model per family.',
          ],
          fr: [
            "Le deep learning n'a pas battu le gradient boosting ici, comme dans la compétition elle-même ; TiDE aide tout de même le mélange car ses erreurs diffèrent. L'écart avec le vainqueur vient de nombreux modèles LightGBM par magasin et par horizon et d'un ensemble soigné, là où ce projet utilise un modèle par famille.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'sales-forecasting/wrmsse',
        width: 1120,
        height: 576,
        alt: {
          en: 'WRMSSE by model: naive, seasonal naive, TiDE, LightGBM and the blend, with the M5 winner as reference.',
          fr: 'WRMSSE par modèle : naïf, naïf saisonnier, TiDE, LightGBM et le mélange, avec le vainqueur M5 en référence.',
        },
        caption: { en: 'WRMSSE on the M5 evaluation period.', fr: "WRMSSE sur la période d'évaluation M5." },
      },
      {
        src: 'sales-forecasting/levels',
        width: 1280,
        height: 576,
        alt: {
          en: 'RMSSE for each of the 12 aggregation levels: low for totals and categories, close to 1 for single items.',
          fr: 'RMSSE pour chacun des 12 niveaux d’agrégation : bas pour les totaux et catégories, proche de 1 pour les articles seuls.',
        },
        caption: { en: 'Error by aggregation level.', fr: "Erreur par niveau d'agrégation." },
      },
    ],
  },
  {
    slug: 'llm-finetuning',
    repo: 'llm-finetuning',
    featured: false,
    domain: { en: 'LLM · Fine-tuning', fr: 'LLM · Fine-tuning' },
    title: { en: 'LLM fine-tuning for data extraction', fr: 'Fine-tuning de LLM pour extraire des données' },
    line: {
      en: 'LoRA on a 1.5B open model to turn receipts into JSON, on a laptop GPU, with 1.2 % of the weights trained.',
      fr: "Un LoRA sur un modèle open source de 1,5 milliard de paramètres pour transformer des tickets de caisse en JSON, sur le GPU d'un portable, avec 1,2 % des poids entraînés.",
    },
    headline: { value: 0.87, from: 0.543, digits: 2, label: { en: 'field F1 on the CORD test set', fr: 'F1 par champ sur le test CORD' } },
    headlineNote: { en: 'zero-shot → LoRA', fr: 'zéro-shot → LoRA' },
    metrics: [
      { value: 0.87, from: 0.543, digits: 3, label: { en: 'field F1, zero-shot → LoRA', fr: 'F1 par champ, zéro-shot → LoRA' } },
      { value: 45, from: 0, digits: 0, suffix: ' %', label: { en: 'receipts with every field right', fr: 'tickets entièrement justes' } },
      { value: 0.45, from: 1.97, digits: 2, suffix: ' s', label: { en: 'generation time per receipt', fr: 'temps de génération par ticket' } },
      { value: 1.2, digits: 1, suffix: ' %', label: { en: 'of the weights trained', fr: 'des poids entraînés' } },
    ],
    stack: ['Qwen2.5-1.5B-Instruct', 'PEFT', 'LoRA', 'PyTorch', 'Transformers', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "Receipts in, JSON out", fr: "Des tickets en entrée, du JSON en sortie" },
        body: {
          en: [
            'Turn receipt text into structured JSON (items with name, quantity and price; subtotal, tax, service; total, cash, change) on the public CORD v2 benchmark: 800 training, 100 validation and 100 test receipts. The base model and the fine-tuned one get the same prompt, which describes the target schema.',
          ],
          fr: [
            'Transformer le texte de tickets de caisse en JSON structuré (articles avec nom, quantité et prix ; sous-total, taxe, service ; total, espèces, monnaie rendue) sur le benchmark public CORD v2 : 800 tickets d’entraînement, 100 de validation et 100 de test. Le modèle de base et le modèle fine-tuné reçoivent le même prompt, qui décrit le schéma cible.',
          ],
        },
      },
      {
        kind: 'approach',
        title: { en: "LoRA on a laptop GPU", fr: "LoRA sur un GPU de portable" },
        body: {
          en: [
            'LoRA rank 16 on every attention and MLP projection of Qwen2.5-1.5B-Instruct, bf16, gradient checkpointing. The loss is computed on the answer tokens only, so the model learns to answer rather than to reproduce its input. After each epoch the model generates on the validation receipts and the best epoch is kept; the test set is scored once.',
            'Served by FastAPI with the adapter merged into the base weights, generation in a worker thread behind a lock so the event loop stays responsive.',
          ],
          fr: [
            "LoRA de rang 16 sur toutes les projections d'attention et de MLP de Qwen2.5-1.5B-Instruct, en bf16, avec gradient checkpointing. La loss ne porte que sur les tokens de la réponse : le modèle apprend à répondre, pas à recopier son entrée. Après chaque epoch, le modèle génère sur les tickets de validation et la meilleure epoch est retenue ; le test n'est noté qu'une fois.",
            "Servi par FastAPI avec l'adaptateur fusionné dans les poids de base, la génération tournant dans un thread dédié derrière un verrou pour que la boucle d'événements reste réactive.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Before and after fine-tuning", fr: "Avant et après le fine-tuning" },
        figures: ["llm-finetuning/scores", "llm-finetuning/fields"],
        body: {
          en: [
            'Field F1 **0.543 → 0.870** on the test set; receipts with every field right **0 % → 45 %**; valid JSON 99 % for both. The fine-tuned model is also 4× faster (0.45 s vs 1.97 s per receipt), because it writes compact JSON instead of pretty-printing every key with null values.',
          ],
          fr: [
            "F1 par champ de **0,543 → 0,870** sur le test ; tickets entièrement justes : **0 % → 45 %** ; JSON valide à 99 % dans les deux cas. Le modèle fine-tuné est aussi 4 fois plus rapide (0,45 s contre 1,97 s par ticket), car il écrit un JSON compact au lieu d'afficher chaque clé avec des valeurs nulles.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Read before comparing", fr: "À lire avant de comparer" },
        body: {
          en: [
            "Not comparable with Donut's published CORD F1: Donut reads the image, while here the model reads text rebuilt from the annotated words. Sub-items (options listed under a dish) remain weak, with a recall of 0.19 for their names.",
            'A first run crashed on the GPU during epoch 2; its epoch-1 checkpoint was scored on test at that point (F1 0.833). That score did not influence any choice.',
          ],
          fr: [
            "Pas comparable au F1 publié par Donut sur CORD : Donut lit l'image, alors qu'ici le modèle lit le texte reconstruit à partir des mots annotés. Les sous-articles (options listées sous un plat) restent faibles, avec un rappel de 0,19 sur leurs noms.",
            "Un premier entraînement a planté sur le GPU pendant l'epoch 2 ; son checkpoint de l'epoch 1 a été noté sur le test à ce moment-là (F1 de 0,833). Ce score n'a influencé aucun choix.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'llm-finetuning/scores',
        width: 1050,
        height: 510,
        alt: {
          en: 'Bar chart on 100 test receipts: field F1 0.54 zero-shot vs 0.87 with LoRA; valid JSON 0.99 for both; receipts fully correct 0.00 vs 0.45.',
          fr: 'Histogramme sur 100 tickets de test : F1 par champ de 0,54 en zéro-shot contre 0,87 avec LoRA ; JSON valide à 0,99 pour les deux ; tickets entièrement justes 0,00 contre 0,45.',
        },
        caption: { en: 'Zero-shot vs LoRA, CORD v2 test set.', fr: 'Zéro-shot vs LoRA, test CORD v2.' },
      },
      {
        src: 'llm-finetuning/fields',
        width: 1050,
        height: 600,
        alt: {
          en: 'Recall per field for the 12 most frequent fields: LoRA above zero-shot everywhere, sub-items still low.',
          fr: 'Rappel par champ pour les 12 champs les plus fréquents : LoRA au-dessus du zéro-shot partout, sous-articles encore faibles.',
        },
        caption: { en: 'Recall per field.', fr: 'Rappel par champ.' },
      },
    ],
  },
  {
    slug: 'product-categorisation',
    repo: 'hierarchical-product-nlp',
    featured: false,
    domain: { en: 'NLP · Classification', fr: 'NLP · Classification' },
    title: { en: 'Product categorisation', fr: 'Catégorisation de produits' },
    line: {
      en: '100 categories in a 184-node taxonomy, with confidence routing to a human. The cheap model won.',
      fr: '100 catégories dans une taxonomie de 184 nœuds, avec routage vers un humain selon la confiance. Le modèle le plus simple a gagné.',
    },
    headline: { value: 82, digits: 0, suffix: ' %', label: { en: 'of products auto-categorised at 94.6 % accuracy', fr: 'des produits classés automatiquement à 94,6 % d’exactitude' } },
    headlineNote: { en: 'TF-IDF beat fine-tuned XLM-R', fr: 'TF-IDF devant XLM-R fine-tuné' },
    metrics: [
      { value: 0.869, digits: 3, label: { en: 'accuracy, TF-IDF + linear SVM', fr: 'exactitude, TF-IDF + SVM linéaire' } },
      { value: 0.849, digits: 3, label: { en: 'accuracy, fine-tuned XLM-RoBERTa', fr: 'exactitude, XLM-RoBERTa fine-tuné' } },
      { value: 0.932, digits: 3, label: { en: 'hierarchical F1', fr: 'F1 hiérarchique' } },
      { value: 82, digits: 0, suffix: ' %', label: { en: 'auto-categorised at a 95 % target', fr: 'classés automatiquement, cible 95 %' } },
    ],
    stack: ['scikit-learn', 'TF-IDF', 'linear SVM', 'XLM-RoBERTa', 'PyTorch', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "100 categories, and when to trust the model", fr: "100 catégories, et quand faire confiance au modèle" },
        body: {
          en: [
            'Assign each e-commerce product (title, description, brand, colour; mostly French) to one of 100 leaf categories of a 184-node taxonomy, and decide when the prediction is safe enough to publish without a human. It started as a technical-assignment notebook and became a package with validation, two models, hierarchical metrics, routing, an API and tests.',
          ],
          fr: [
            "Affecter chaque produit e-commerce (titre, description, marque, couleur ; surtout en français) à l'une des 100 catégories feuilles d'une taxonomie de 184 nœuds, et décider quand la prédiction est assez sûre pour être publiée sans humain. Parti d'un notebook de test technique, c'est devenu un package avec validation, deux modèles, métriques hiérarchiques, routage, API et tests.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "The cheap model won", fr: "Le modèle le plus simple a gagné" },
        figures: ["product-categorisation/coverage_accuracy"],
        body: {
          en: [
            'On the official test set (7,631 products): TF-IDF + linear SVM reaches accuracy **0.869** and macro-F1 0.839, ahead of the notebook baseline (0.842) and of XLM-RoBERTa fine-tuned for 6 epochs (0.849). Product titles are short and full of brands, model numbers and units, where character n-grams are hard to beat.',
            'Errors stay close in the tree: the first two levels of the path are right 97.6 % and 96.5 % of the time. With a threshold calibrated on validation, **82 %** of products are published automatically at 94.6 % accuracy; the rest go to a human with the deepest confident category.',
          ],
          fr: [
            "Sur le test officiel (7 631 produits) : TF-IDF + SVM linéaire atteint une exactitude de **0,869** et un F1-macro de 0,839, devant la référence du notebook (0,842) et XLM-RoBERTa fine-tuné 6 epochs (0,849). Les titres de produits sont courts et pleins de marques, de références et d'unités, où les n-grammes de caractères sont difficiles à battre.",
            "Les erreurs restent proches dans l'arbre : les deux premiers niveaux du chemin sont justes à 97,6 % et 96,5 %. Avec un seuil calibré sur la validation, **82 %** des produits sont publiés automatiquement à 94,6 % d'exactitude ; le reste part vers un humain, avec la catégorie la plus profonde jugée sûre.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: "Checks along the way", fr: "Vérifications en chemin" },
        body: {
          en: [
            '**Leakage checked**: 131 test products share an exact title with a training product; scores without them are identical (0.8693 vs 0.8691).',
            '**A GPU memory bug found by timing**: epoch 2 took 33 min against 15 for epoch 1, because the best weights were copied on the GPU; they are now copied to CPU.',
            '**The served model is chosen on validation macro-F1**, never on test.',
          ],
          fr: [
            '**Fuite vérifiée** : 131 produits de test partagent un titre exact avec un produit d’entraînement ; les scores sans eux sont identiques (0,8693 contre 0,8691).',
            "**Un bug mémoire GPU repéré au chronomètre** : l'epoch 2 prenait 33 min contre 15 pour l'epoch 1, car les meilleurs poids étaient copiés sur le GPU ; ils sont désormais copiés sur le CPU.",
            "**Le modèle servi est choisi sur le F1-macro de validation**, jamais sur le test.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Data that is not mine to share", fr: "Des données que je ne peux pas partager" },
        body: {
          en: [
            'The dataset belongs to the assignment provider and is not public, so the trained TF-IDF model is shared on request only (its vocabulary contains words from the private data).',
          ],
          fr: [
            "Le jeu de données appartient au fournisseur du test technique et n'est pas public : le modèle TF-IDF entraîné n'est partagé que sur demande (son vocabulaire contient des mots des données privées).",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'product-categorisation/coverage_accuracy',
        width: 1024,
        height: 704,
        alt: {
          en: 'Trade-off between the share of products published automatically and their accuracy, for both models.',
          fr: 'Compromis entre la part de produits publiés automatiquement et leur exactitude, pour les deux modèles.',
        },
        caption: { en: 'Automation vs accuracy.', fr: 'Automatisation vs exactitude.' },
      },
    ],
  },
  {
    slug: 'ranking-bandits',
    repo: 'ranking-bandits',
    featured: false,
    domain: { en: 'Reinforcement learning', fr: 'Apprentissage par renforcement' },
    title: { en: 'Ranking with cascading bandits', fr: 'Classement par bandits en cascade' },
    line: {
      en: 'Learn which 5 items to show from clicks alone, online, and serve the policy behind an API.',
      fr: 'Apprendre en ligne, à partir des seuls clics, quels 5 articles afficher, et servir la politique derrière une API.',
    },
    lead: { en: "Forgetting old evidence, the textbook answer to a changing catalogue, did not help. The result stays in the benchmark.", fr: "Oublier les anciennes observations, la réponse classique à un catalogue qui change, n'a pas aidé. Le résultat reste dans le benchmark." },
    headline: { value: 99, digits: 0, suffix: ' %', label: { en: 'of the optimal click rate (Thompson sampling)', fr: 'du taux de clic optimal (Thompson sampling)' } },
    headlineNote: { en: '3× random ranking', fr: '3× un classement aléatoire' },
    metrics: [
      { value: 0.656, digits: 3, label: { en: 'CTR after learning, Thompson', fr: 'CTR après apprentissage, Thompson' } },
      { value: 0.216, digits: 3, label: { en: 'CTR, random ranking', fr: 'CTR, classement aléatoire' } },
      { value: 718, digits: 0, label: { en: 'lost clicks over 20,000 users', fr: 'clics perdus sur 20 000 utilisateurs' } },
    ],
    stack: ['NumPy', 'Thompson sampling', 'KL-UCB', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "Learning from clicks alone", fr: "Apprendre des seuls clics" },
        body: {
          en: [
            'Which 5 products should a page show when click-through rates are unknown and the catalogue changes? Users scan top-down and click the first attractive item: items below a click were never seen, so treating "not clicked" as "not attractive" would bias every estimate.',
          ],
          fr: [
            "Quels 5 produits afficher quand les taux de clic sont inconnus et que le catalogue change ? Les utilisateurs lisent de haut en bas et cliquent sur le premier article attirant : les articles sous un clic n'ont jamais été vus, et traiter « pas cliqué » comme « pas attirant » biaiserait chaque estimation.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "20,000 simulated users", fr: "20 000 utilisateurs simulés" },
        figures: ["ranking-bandits/regret_stationary", "ranking-bandits/regret_popularity_shift"],
        body: {
          en: [
            '20,000 users, 10 seeds, 95 % confidence bands, 100 items, top-5 list. Cascade Thompson sampling loses **718** clicks and reaches **99 %** of the optimal click rate, 3× random ranking. KL-UCB cuts UCB1\'s regret by 3.5×; ε-greedy looks good on a stable catalogue but suffers most from a popularity shift (+50 % regret).',
            'The API rejects unknown, expired or replayed ranking ids, so a replayed callback cannot double-count a click, and checkpoints the posterior so a restart keeps what was learned.',
          ],
          fr: [
            "20 000 utilisateurs, 10 graines, intervalles de confiance à 95 %, 100 articles, liste de 5. Le Thompson sampling en cascade perd **718** clics et atteint **99 %** du taux de clic optimal, 3 fois un classement aléatoire. KL-UCB divise le regret d'UCB1 par 3,5 ; ε-greedy paraît bon sur un catalogue stable mais souffre le plus d'un changement de popularité (+50 % de regret).",
            "L'API rejette les identifiants de classement inconnus, expirés ou rejoués, pour qu'un rappel rejoué ne compte pas deux fois un clic, et sauvegarde la loi a posteriori pour qu'un redémarrage garde ce qui a été appris.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "A negative result, kept on purpose", fr: "Un résultat négatif, gardé exprès" },
        body: {
          en: [
            '**Negative result, kept on purpose**: "forgetting" old evidence, the textbook answer to non-stationarity, did not help. With 100 items and 1–5 observations per user, every discount tried forgot faster than it learned; plain Thompson sampling re-adapted on its own. All results come from simulation.',
          ],
          fr: [
            "**Résultat négatif, gardé exprès** : « oublier » les anciennes observations, la réponse classique à la non-stationnarité, n'a pas aidé. Avec 100 articles et 1 à 5 observations par utilisateur, chaque facteur d'oubli testé oubliait plus vite qu'il n'apprenait ; le Thompson sampling simple s'est réadapté seul. Tous les résultats viennent de la simulation.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'ranking-bandits/regret_stationary',
        width: 1056,
        height: 688,
        alt: {
          en: 'Cumulative regret over 20,000 users for six policies; Thompson sampling lowest, random highest.',
          fr: 'Regret cumulé sur 20 000 utilisateurs pour six politiques ; Thompson sampling le plus bas, aléatoire le plus haut.',
        },
        caption: { en: 'Regret, stationary catalogue.', fr: 'Regret, catalogue stationnaire.' },
      },
      {
        src: 'ranking-bandits/regret_popularity_shift',
        width: 1056,
        height: 688,
        alt: {
          en: 'Cumulative regret when item popularity shifts mid-run; ε-greedy degrades most.',
          fr: "Regret cumulé quand la popularité des articles change en cours de route ; ε-greedy se dégrade le plus.",
        },
        caption: { en: 'Regret with a popularity shift.', fr: 'Regret avec changement de popularité.' },
      },
    ],
  },
  {
    slug: 'visual-search',
    repo: 'visual-search',
    featured: false,
    domain: { en: 'Computer vision', fr: 'Vision par ordinateur' },
    title: { en: 'Visual similarity search', fr: 'Recherche visuelle par similarité' },
    line: {
      en: 'Four image representations on one search engine: pixels, autoencoder, self-supervised SimCLR, ImageNet transfer.',
      fr: 'Quatre représentations d’image sur un même moteur de recherche : pixels, autoencodeur, SimCLR auto-supervisé, transfert ImageNet.',
    },
    headline: { value: 0.676, from: 0.349, digits: 2, label: { en: 'P@10 without labels (autoencoder → SimCLR)', fr: 'P@10 sans labels (autoencodeur → SimCLR)' } },
    headlineNote: { en: 'ImageNet transfer: 0.766', fr: 'transfert ImageNet : 0,766' },
    metrics: [
      { value: 0.338, digits: 3, label: { en: 'P@10, pixels + PCA', fr: 'P@10, pixels + PCA' } },
      { value: 0.349, digits: 3, label: { en: 'P@10, autoencoder', fr: 'P@10, autoencodeur' } },
      { value: 0.676, digits: 3, label: { en: 'P@10, SimCLR (no labels)', fr: 'P@10, SimCLR (sans labels)' } },
      { value: 0.766, digits: 3, label: { en: 'P@10, ImageNet transfer', fr: 'P@10, transfert ImageNet' } },
    ],
    stack: ['PyTorch', 'SimCLR', 'ResNet-18', 'FAISS', 'FastAPI'],
    sections: [
      {
        kind: 'problem',
        title: { en: "What does “similar” mean?", fr: "Que veut dire « similaire » ?" },
        body: {
          en: [
            '"Show me images like this one" depends almost entirely on the image representation. Gallery: CIFAR-10 train (50,000 images); queries: CIFAR-10 test (10,000). Labels are used only to score, never to train the encoders.',
          ],
          fr: [
            "« Montre-moi des images comme celle-ci » dépend presque entièrement de la représentation de l'image. Galerie : CIFAR-10 train (50 000 images) ; requêtes : CIFAR-10 test (10 000). Les labels ne servent qu'à noter, jamais à entraîner les encodeurs.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Four representations, one search engine", fr: "Quatre représentations, un seul moteur" },
        figures: ["visual-search/comparison"],
        body: {
          en: [
            '**Reconstruction is not similarity**: the autoencoder barely beats raw pixels (P@10 0.349 vs 0.338). **Self-supervision closes most of the gap**: SimCLR learns from unlabelled images in 26 minutes on a laptop GPU and doubles precision (0.676). **Transfer still wins here** (0.766), because CIFAR objects look like ImageNet; that would not hold for medical or industrial images.',
            'Exact FAISS search takes 0.1–0.3 ms per query over 50k vectors, ~13 ms end to end through the API on CPU.',
          ],
          fr: [
            "**Reconstruire n'est pas comparer** : l'autoencodeur bat à peine les pixels bruts (P@10 de 0,349 contre 0,338). **L'auto-supervision comble l'essentiel de l'écart** : SimCLR apprend sur des images sans labels en 26 minutes sur le GPU d'un portable et double la précision (0,676). **Le transfert gagne encore ici** (0,766), car les objets de CIFAR ressemblent à ImageNet ; ce ne serait pas le cas pour des images médicales ou industrielles.",
            "La recherche FAISS exacte prend 0,1 à 0,3 ms par requête sur 50 000 vecteurs, ~13 ms de bout en bout via l'API sur CPU.",
          ],
        },
      },
      {
        kind: 'decisions',
        title: { en: "The detail that mattered", fr: "Le détail qui comptait" },
        body: {
          en: [
            "**Per-image augmentation on the GPU.** torchvision's batch transforms draw one random crop per batch, which starves the contrastive task; the project vectorises crop, flip, colour jitter and grayscale with independent parameters per image, checked by a test.",
          ],
          fr: [
            "**Augmentation par image sur le GPU.** Les transformations par lot de torchvision tirent un seul recadrage par lot, ce qui affame la tâche contrastive ; le projet vectorise recadrage, retournement, variation de couleur et niveaux de gris avec des paramètres indépendants par image, vérifiés par un test.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "A method, not a product", fr: "Une méthode, pas un produit" },
        body: {
          en: [
            'CIFAR images are 32×32, so this shows the method rather than a product; class membership is only a proxy for "similar", and a real product would also measure clicks.',
          ],
          fr: [
            "Les images CIFAR font 32×32 : le projet montre la méthode plutôt qu'un produit ; l'appartenance à une classe n'est qu'un indicateur de similarité, et un vrai produit mesurerait aussi les clics.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'visual-search/comparison',
        width: 1120,
        height: 640,
        alt: {
          en: 'Precision at 10 and other retrieval metrics for the four representations; SimCLR doubles the autoencoder, ImageNet transfer is highest.',
          fr: "Précision à 10 et autres métriques pour les quatre représentations ; SimCLR double l'autoencodeur, le transfert ImageNet est le plus haut.",
        },
        caption: { en: 'Four representations compared.', fr: 'Quatre représentations comparées.' },
      },
    ],
  },
  {
    slug: 'two-stage-detectors',
    repo: 'two-stage-detectors',
    featured: false,
    domain: { en: 'Computer vision', fr: 'Vision par ordinateur' },
    title: { en: 'R-CNN → Fast → Faster R-CNN', fr: 'R-CNN → Fast → Faster R-CNN' },
    line: {
      en: "The three papers that defined two-stage detection, re-implemented on one base and compared under the papers' protocol.",
      fr: 'Les trois articles qui ont défini la détection en deux étapes, réimplémentés sur une base commune et comparés selon le protocole des articles.',
    },
    headline: { value: 71.7, digits: 1, suffix: ' %', label: { en: 'Faster R-CNN mAP on VOC 2007 test', fr: 'mAP de Faster R-CNN sur VOC 2007 test' } },
    headlineNote: { en: 'paper (VGG-16): 69.9 %', fr: 'article (VGG-16) : 69,9 %' },
    metrics: [
      { value: 62.5, digits: 1, suffix: ' %', label: { en: 'R-CNN mAP (1.01 s / image)', fr: 'mAP R-CNN (1,01 s / image)' } },
      { value: 67.2, digits: 1, suffix: ' %', label: { en: 'Fast R-CNN mAP', fr: 'mAP Fast R-CNN' } },
      { value: 71.7, digits: 1, suffix: ' %', label: { en: 'Faster R-CNN mAP (0.08 s / image)', fr: 'mAP Faster R-CNN (0,08 s / image)' } },
    ],
    stack: ['PyTorch', 'ResNet-50', 'RoIAlign', 'PASCAL VOC 2007'],
    sections: [
      {
        kind: 'approach',
        title: { en: "Three papers, one backbone", fr: "Trois articles, un seul backbone" },
        body: {
          en: [
            'R-CNN, Fast R-CNN and Faster R-CNN on the same ImageNet-pretrained ResNet-50, so the comparison isolates the detection design. Train on VOC 2007 trainval minus a 300-image holdout used for every choice; test once on the 4,952 VOC 2007 test images with the 11-point VOC metric; evaluation checked with an oracle (ground-truth boxes give mAP 1.0).',
          ],
          fr: [
            "R-CNN, Fast R-CNN et Faster R-CNN sur le même ResNet-50 pré-entraîné sur ImageNet, pour que la comparaison isole la conception du détecteur. Entraînement sur VOC 2007 trainval moins 300 images mises de côté pour tous les choix ; test unique sur les 4 952 images de VOC 2007 test avec la métrique VOC à 11 points ; évaluation vérifiée par un oracle (les boîtes de vérité donnent un mAP de 1,0).",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Each generation more accurate, and faster", fr: "Chaque génération plus précise, et plus rapide" },
        figures: ["two-stage-detectors/speed_accuracy"],
        body: {
          en: [
            'Each generation is both more accurate and faster: R-CNN 62.5 % at 1.01 s per image plus Selective Search, Fast R-CNN 67.2 %, Faster R-CNN **71.7 %** at **0.08 s** per image, against 69.9 % in the paper.',
          ],
          fr: [
            "Chaque génération est à la fois plus précise et plus rapide : R-CNN 62,5 % à 1,01 s par image plus Selective Search, Fast R-CNN 67,2 %, Faster R-CNN **71,7 %** à **0,08 s** par image, contre 69,9 % dans l'article.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Departures from the papers", fr: "Écarts avec les articles" },
        body: {
          en: [
            'The papers used VGG-16; ResNet-50 explains part of the margin. R-CNN uses a jointly trained softmax head instead of the paper\'s SVMs, and RoIAlign replaces RoIPool (both departures are documented).',
          ],
          fr: [
            "Les articles utilisaient VGG-16 ; ResNet-50 explique une partie de l'écart. R-CNN utilise une tête softmax entraînée conjointement au lieu des SVM de l'article, et RoIAlign remplace RoIPool (ces deux écarts sont documentés).",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'two-stage-detectors/speed_accuracy',
        width: 960,
        height: 576,
        alt: {
          en: 'Speed vs accuracy: each generation from R-CNN to Faster R-CNN is both faster and more accurate.',
          fr: 'Vitesse vs précision : chaque génération, de R-CNN à Faster R-CNN, est à la fois plus rapide et plus précise.',
        },
        caption: { en: 'Speed vs accuracy on VOC 2007 test.', fr: 'Vitesse vs précision sur VOC 2007 test.' },
      },
    ],
  },
  {
    slug: 'ml-from-scratch',
    repo: 'ml-from-scratch',
    featured: false,
    demos: ['captioning', 'bpe'],
    domain: { en: 'Foundations · from the maths', fr: 'Fondamentaux · à partir des maths' },
    cover: { kind: 'figure', src: 'ml-from-scratch/captioning_examples', width: 1400, height: 937, fit: 'cover' },
    title: { en: 'ML from scratch', fr: 'ML from scratch' },
    line: {
      en: 'Fourteen models written from the maths, from linear regression to a Transformer, a BPE tokenizer and an image captioner, each with a one-page explainer and checked against references.',
      fr: "Quatorze modèles écrits à partir des maths, de la régression linéaire à un Transformer, un tokenizer BPE et un modèle de légende d'images, chacun avec une page d'explication et vérifié contre des références.",
    },
    headline: { value: 14, digits: 0, label: { en: 'models written from the maths, with explainers', fr: "modèles écrits à partir des maths, avec explications" } },
    headlineNote: { en: '62 tests · checked against scikit-learn and NLTK', fr: '62 tests · vérifiés contre scikit-learn et NLTK' },
    metrics: [
      { value: 14, digits: 0, label: { en: 'models, each with a one-page explainer', fr: "modèles, chacun avec une page d'explication" } },
      { value: 62, digits: 0, label: { en: 'tests, run in CI', fr: 'tests, exécutés en CI' } },
      { value: 23.1, digits: 1, label: { en: 'BLEU-4, image captioning on Flickr8k (test)', fr: "BLEU-4, légende d'images sur Flickr8k (test)" } },
      { value: 69, digits: 0, suffix: ' %', label: { en: 'more tokens for French with an English-trained BPE', fr: "de tokens en plus pour le français avec un BPE entraîné sur l'anglais" } },
    ],
    stack: ['NumPy', 'PyTorch', 'ResNet-50', 'Transformer', 'BPE', 'scikit-learn (as reference)'],
    sections: [
      {
        kind: 'approach',
        title: { en: "Fourteen models, from the maths", fr: "Quatorze modèles, à partir des maths" },
        body: {
          en: [
            'Linear and logistic regression, k-NN, naive Bayes, CART, k-means and PCA in NumPy; autoencoder, VAE, LeNet and ResNet-18 in PyTorch; a small EN→FR Transformer with greedy and beam-search decoding. Every update rule is written out.',
            "A byte-level BPE tokenizer, the kind used by GPT-2: merges learned from the 256 bytes, with incremental pair counts, so a novel trains in seconds of pure Python.",
            'Image captioning: a frozen ResNet-50 turns a photo into 7×7 region vectors, and a Transformer decoder writes the caption through cross-attention, using the BPE tokenizer above. BLEU is written from the paper.',
          ],
          fr: [
            "Régressions linéaire et logistique, k-NN, Bayes naïf, CART, k-means et PCA en NumPy ; autoencodeur, VAE, LeNet et ResNet-18 en PyTorch ; un petit Transformer anglais→français avec décodage glouton et beam search. Chaque règle de mise à jour est écrite explicitement.",
            "Un tokenizer BPE au niveau des octets, celui de GPT-2 : fusions apprises à partir des 256 octets, avec un comptage incrémental des paires, si bien qu'un roman s'entraîne en quelques secondes de Python pur.",
            "Légende d'images : un ResNet-50 figé transforme la photo en 7×7 vecteurs de régions, et un décodeur Transformer écrit la légende par cross-attention, avec le tokenizer BPE ci-dessus. Le BLEU est écrit d'après l'article.",
          ],
        },
      },
      {
        kind: 'results',
        title: { en: "Checked first, then measured", fr: "Vérifié d'abord, mesuré ensuite" },
        figures: ["ml-from-scratch/captioning_examples", "ml-from-scratch/captioning_bleu", "ml-from-scratch/bpe_compression"],
        body: {
          en: [
            'Writing an algorithm from the maths only counts if it gives the right answer: 62 tests compare each classical model with scikit-learn under explicit tolerances, check BLEU against NLTK, and make each deep model learn a tiny dataset perfectly.',
            'Captioning, 1,000 test photos of Flickr8k: BLEU-4 **23.1** with beam search, against 9.6 for copying the caption of the most similar training photo. A human caption scores 21.0 against the four others; the model scores 19.2 against the same four.',
            'BPE trained on one English novel: no unknown word on an unseen book, where a word-level vocabulary of the same size misses 13.5 % of the words; and **69 %** more tokens for the same French text, the price of a language absent from training.',
          ],
          fr: [
            "Écrire un algorithme à partir des maths ne compte que s'il donne la bonne réponse : 62 tests comparent chaque modèle classique à scikit-learn avec des tolérances explicites, vérifient le BLEU contre NLTK, et font apprendre parfaitement un tout petit jeu de données à chaque modèle profond.",
            "Légende d'images, 1 000 photos de test de Flickr8k : BLEU-4 de **23,1** avec beam search, contre 9,6 en recopiant la légende de la photo d'entraînement la plus proche. Une légende humaine obtient 21,0 face aux quatre autres ; le modèle 19,2 face aux mêmes quatre.",
            "BPE entraîné sur un roman anglais : aucun mot inconnu sur un livre jamais vu, là où un vocabulaire de mots de même taille en rate 13,5 % ; et **69 %** de tokens en plus pour le même texte en français, le prix d'une langue absente de l'entraînement.",
          ],
        },
      },
      {
        kind: 'limitations',
        title: { en: "Teaching code", fr: "Du code pédagogique" },
        body: {
          en: [
            'Teaching code, not a library: small models, small datasets, pure-Python tokenizer. The captioner was trained on 6,000 photos, so it miscounts and sometimes writes fluent nonsense; the project page shows these failures next to the successes.',
          ],
          fr: [
            "Du code pédagogique, pas une bibliothèque : petits modèles, petits jeux de données, tokenizer en Python pur. Le modèle de légendes a été entraîné sur 6 000 photos : il compte mal et écrit parfois des phrases fluides mais absurdes ; la page du projet montre ces échecs à côté des réussites.",
          ],
        },
      },
    ],
    figures: [
      {
        src: 'ml-from-scratch/captioning_examples',
        width: 1400,
        height: 937,
        alt: {
          en: 'Eight test photos with the caption written by the model and one human caption, e.g. "two dogs are running through the snow".',
          fr: 'Huit photos de test avec la légende écrite par le modèle et une légende humaine, par exemple « two dogs are running through the snow ».',
        },
        caption: { en: 'Image captioning: the first eight test photos, without selection.', fr: "Légende d'images : les huit premières photos de test, sans sélection." },
      },
      {
        src: 'ml-from-scratch/captioning_bleu',
        width: 1020,
        height: 510,
        alt: {
          en: 'BLEU scores: constant caption 2.4, nearest training photo 9.6, model greedy 19.9, beam 23.1, human 21.0.',
          fr: 'Scores BLEU : légende constante 2,4, photo la plus proche 9,6, modèle glouton 19,9, beam 23,1, humain 21,0.',
        },
        caption: { en: 'BLEU on the 1,000 test photos, against baselines and human captions.', fr: 'BLEU sur les 1 000 photos de test, face aux baselines et aux légendes humaines.' },
      },
      {
        src: 'ml-from-scratch/bpe_compression',
        width: 960,
        height: 570,
        alt: {
          en: 'Bytes per token against vocabulary size: English training text up to 4.2, unseen English 3.5, French 2.1.',
          fr: 'Octets par token selon la taille du vocabulaire : texte anglais d’entraînement jusqu’à 4,2, anglais jamais vu 3,5, français 2,1.',
        },
        caption: { en: 'BPE: compression against vocabulary size.', fr: 'BPE : compression selon la taille du vocabulaire.' },
      },
    ],
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
