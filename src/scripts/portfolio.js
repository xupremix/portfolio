/* ==========================================================================
   Filippo Lollato · Portfolio Interactions
   100% grounded in real repository artifacts:
   - incin: real target-first API (Cpu.zeros / shape! / dtype) + real incin-lsp
   - ASA Autobots: real output.mp4 + verbatim toolsRegistry.js tool calls
   - MOT Benchmark: real MOT17/MOT20 footage, TrackEval HOTA CSV & plots
   - NLU: honestly marked WIP / On pause
   ========================================================================== */

const i18n = {
  skip: { en: 'Skip to content', it: 'Vai al contenuto' },
  'nav.work': { en: 'Work', it: 'Progetti' },
  'nav.focus': { en: 'Focus', it: 'Competenze' },
  'nav.background': { en: 'Background', it: 'Percorso' },
  'nav.workshop': { en: 'Workshop', it: 'Fuori dai corsi' },
  'nav.contact': { en: 'Contact', it: 'Contatti' },

  'hero.status': {
    en: "AI Systems Master's Student · CS Graduate · Trento, Italy",
    it: 'Studente magistrale in AI Systems · Laureato in Informatica · Trento, Italia',
  },
  'hero.lead': {
    en: 'Interested in <strong>production AI services</strong>, AI integration, and <strong>agent systems</strong>.',
    it: 'Mi interessano i <strong>servizi AI in produzione</strong>, l’integrazione dell’AI e i <strong>sistemi ad agenti</strong>.',
  },
  'hero.ctaWork': { en: 'Selected work', it: 'Progetti selezionati' },
  'hero.ctaCv': { en: 'Download CV', it: 'Scarica il CV' },
  'cv.euEn': { en: 'European CV · English', it: 'CV europeo · Inglese' },
  'cv.euIt': { en: 'European CV · Italian', it: 'CV europeo · Italiano' },
  'cv.itEn': { en: 'Italian CV · English', it: 'CV italiano · Inglese' },
  'cv.itIt': { en: 'Italian CV · Italian', it: 'CV italiano · Italiano' },
  'hero.fact1.label': { en: 'Studying', it: 'Studi' },
  'hero.fact1.value': { en: 'MSc AI Systems · UniTN', it: 'Magistrale AI Systems · UniTN' },
  'hero.fact2.label': { en: 'Role', it: 'Ruolo' },
  'hero.fact2.value': { en: 'Teaching Assistant', it: 'Tutor universitario' },
  'hero.fact3.label': { en: 'Location', it: 'Sede' },

  'work.title': { en: 'Selected Work', it: 'Progetti' },
  'work.note': {
    en: 'Systems programming, compile-time ML safety, and applied AI projects.',
    it: 'Programmazione di sistema, sicurezza ML in compilazione e AI applicata.',
  },
  'project.role.solo': { en: 'Solo Project', it: 'Progetto individuale' },
  'project.role.colead': { en: 'Co-lead · Team of 2', it: 'Co-responsabile · Team di 2' },
  'project.role.small': { en: 'Small Project · Open Weights', it: 'Piccolo progetto · Pesi aperti' },
  'project.status.inProgress': { en: 'In Progress', it: 'In corso' },
  'project.status.paused': { en: 'WIP · On pause', it: 'WIP · In pausa' },

  'project.incin.desc': {
    en: 'A Rust deep learning framework with compile-time verification of tensor shapes, dtypes, devices, and gradient state. Ships with cargo-incin and incin-lsp (a proxy in front of rust-analyzer) to rewrite typenum diagnostics and inlay hints into readable decimal shapes.',
    it: 'Framework di deep learning in Rust con verifica in compilazione di shape, dtype, device e stato dei gradienti. Include cargo-incin e incin-lsp (un proxy davanti a rust-analyzer) per riscrivere diagnostiche e inlay hints typenum in shape decimali leggibili.',
  },
  'incin.tab1': { en: 'MatMul mismatch', it: 'Errore MatMul' },
  'incin.tab2': { en: 'Reshape mismatch', it: 'Errore Reshape' },
  'incin.tab3': { en: 'CUDA & dtype target', it: 'Target CUDA e dtype' },

  'demo.inspect': { en: 'Inspect', it: 'Esplora' },
  'demo.mot': { en: 'Footage & results', it: 'Video e risultati' },
  'demo.dflash2': { en: 'Notes & results', it: 'Note e risultati' },

  'project.asa.desc': {
    en: 'Cooperative two-agent Deliveroo system pairing a BDI Physical Executor (Agent 1) with an LLM Cognitive Coordinator (Agent 2, llama-3.3-70b) over P2P contracts, plus a STRIPS PDDL fallback (deliveroo-crates) for pushable crate clearance.',
    it: 'Sistema cooperativo a due agenti per Deliveroo che unisce un BDI Physical Executor (Agente 1) e un LLM Cognitive Coordinator (Agente 2, llama-3.3-70b) tramite contratti P2P, più un pianificatore STRIPS PDDL (deliveroo-crates) per liberare passaggi ostruiti da casse.',
  },
  'project.asa.impact': {
    en: '91.5% test coverage · BDI + LLM Coordinator + STRIPS PDDL',
    it: '91,5% copertura test · BDI + LLM Coordinator + STRIPS PDDL',
  },
  'asa.footnote': {
    en: 'Real recording (output.mp4) and verbatim tool call schemas from ale-bena/asa-autobots (src/llm/toolsRegistry.js & system_prompt.js).',
    it: 'Registrazione reale (output.mp4) e schemi tool call verbatim da ale-bena/asa-autobots (src/llm/toolsRegistry.js e system_prompt.js).',
  },

  'project.mot.desc': {
    en: 'Empirical benchmark of Multi-Object Tracking algorithms across MOT15, MOT17, and MOT20: comparing greedy IoU, SORT, OC-SORT, ByteTrack, and time-aware SORT against MARLMOT (multi-agent PPO policy with DANN domain adaptation) on identical public detections.',
    it: 'Benchmark empirico di algoritmi di Multi-Object Tracking su MOT15, MOT17 e MOT20: confronta greedy IoU, SORT, OC-SORT, ByteTrack e time-aware SORT con MARLMOT (policy PPO multi-agente con adattamento DANN) sulle stesse detection pubbliche.',
  },
  'project.mot.impact': {
    en: 'Best HOTA on MOT15 (28.73) & MOT20 (42.98 vs ByteTrack 10.79)',
    it: 'Miglior HOTA su MOT15 (28,73) e MOT20 (42,98 vs ByteTrack 10,79)',
  },
  'project.dflash2.name': {
    en: 'DFlash2 for Looped-Qwen3.8',
    it: 'DFlash2 per Looped-Qwen3.8',
  },
  'project.dflash2.desc': {
    en: "Fine-tuned a drop-in DFlash2 speculative decoding drafter for Looped-Qwen3.8-Flash-Next (T=2). Looping the model's middle layers pushes reasoning past much larger and newer models like DeepSeek V4.1 without adding parameters, but shifts the intermediate activations the stock drafter relies on. I extracted dual-quant hidden-state taps from Strata and retrained DFlash2 with Q4_0 QAT to recover and surpass baseline speed.",
    it: 'Fine-tuning di un drafter DFlash2 per lo speculative decoding di Looped-Qwen3.8-Flash-Next (T=2). Ripetere i layer centrali spinge il ragionamento oltre modelli molto più grandi e recenti come DeepSeek V4.1 senza aggiungere parametri, ma sposta le attivazioni intermedie su cui si basa il drafter di serie. Ho estratto i tap dual-quant da Strata e riaddestrato DFlash2 con QAT Q4_0 per recuperare e superare la velocità di partenza.',
  },
  'project.dflash2.impact': {
    en: '+27.1% T=2 decode speed (131.8 → 167.5 tok/s) · 84.4% acceptance · 324 MB pack',
    it: '+27,1% velocità T=2 (131,8 → 167,5 tok/s) · 84,4% accettazione · pack da 324 MB',
  },
  'dflash2.tab1': { en: '01 Why & how', it: '01 Contesto e approccio' },
  'dflash2.tab2': { en: '02 Benchmarks & chart', it: '02 Benchmark e grafico' },
  'dflash2.n1.kicker': { en: '01 · Looped Qwen3.8', it: '01 · Looped Qwen3.8' },
  'dflash2.n1.title': { en: 'Why looping beats bigger models', it: 'Perché il looping batte modelli più grandi' },
  'dflash2.n1.body': {
    en: "Instead of adding more weights, sliderforthewin's Looped-Qwen3.8-Flash-Next runs the middle transformer layers of Qwen3.8-Flash-Next twice (T=2) with a lightweight recurrent adapter. Reusing the same parameters for an extra pass of iterative latent computation lets a relatively small MoE model outperform much larger and newer models like DeepSeek V4.1 without increasing VRAM.",
    it: 'Invece di aggiungere nuovi pesi, Looped-Qwen3.8-Flash-Next (di sliderforthewin) esegue due volte i layer centrali del transformer (T=2) con un adattatore ricorrente leggero. Riutilizzare gli stessi parametri per un passaggio extra di ragionamento latente permette a un modello MoE relativamente compatto di superare modelli molto più grandi e recenti come DeepSeek V4.1 senza aumentare la VRAM.',
  },
  'dflash2.n2.kicker': { en: '02 · The bottleneck', it: '02 · Il collo di bottiglia' },
  'dflash2.n2.title': { en: 'How looping degraded the drafter', it: 'Come il looping ha penalizzato il drafter' },
  'dflash2.n2.body': {
    en: 'DFlash2 is a parallel block-diffusion drafter that predicts upcoming tokens from intermediate hidden-state taps inside the target model. Looping the core twice shifts both those intermediate activations and the final token distribution away from standard single-pass (T=1) behavior. Since the stock drafter was only trained on T=1, acceptance dropped and rejected drafts wasted verification rounds.',
    it: 'DFlash2 è un drafter parallelo a block-diffusion che predice i token successivi leggendo gli hidden-state tap intermedi del modello target. Ripetere due volte i layer centrali sposta sia quelle attivazioni intermedie sia la distribuzione finale dei token rispetto al singolo passaggio (T=1). Essendo stato addestrato solo su T=1, il drafter originale perdeva accettazione e sprecava cicli di verifica.',
  },
  'dflash2.n3.kicker': { en: '03 · What I did', it: '03 · Cosa ho fatto' },
  'dflash2.n3.title': { en: 'Dual-quant taps & Q4_0 QAT', it: 'Tap dual-quant e QAT Q4_0' },
  'dflash2.n3.body': {
    en: 'I built a fine-tuning pipeline directly on Strata: single-pass fused extraction of hidden-state taps across 308 prompts (7 domains, 12+ languages), mixing IQ3_S and UD-IQ4_XS quantizations with 12% standard T=1 traces to prevent regression. After prototyping v1/v2 locally on my RTX 3060, I trained v3 with exact ggml Q4_0 straight-through QAT so the 324 MB quantized pack matches live runtime numerics, keeping norm_scale=1.00 after live tests showed higher accuracy beats wider speculative windows.',
    it: 'Ho costruito una pipeline completa su Strata: estrazione in singolo passaggio degli hidden-state tap su 308 prompt (7 domini, oltre 12 lingue), combinando le quantizzazioni IQ3_S e UD-IQ4_XS con il 12% di tracce T=1 standard per evitare regressioni. Dopo i test locali v1/v2 sulla mia RTX 3060, ho addestrato v3 con QAT Q4_0 compatibile con ggml così che il pack da 324 MB rispecchi la numerica reale, lasciando norm_scale=1.00 dopo aver verificato che maggiore accuratezza batte finestre speculative più ampie.',
  },
  'dflash2.n4.kicker': { en: '04 · Results', it: '04 · Risultati' },
  'dflash2.n4.title': { en: 'Faster T=2 with zero T=1 regression', it: 'T=2 più veloce senza regressioni su T=1' },
  'dflash2.n4.body': {
    en: 'On an RTX PRO 6000 96 GB (IQ3_S, --spec 4 --draft-conf 0.7, greedy), v3-uncal lifted T=2 decode speed from 131.8 to 167.5 tok/s (+27.1%) and draft acceptance from 79.8% to 84.4% (+4.6 pp), winning all 8/8 held-out categories including Python, Rust, math, Italian, Chinese, and JSON. Standard T=1 also improved (73.9% to 79.0% acceptance, 154.7 to 239.8 tok/s). On my local PCIe-offloaded RTX 3060 12 GB, v2 QAT reached +14.0% (10.70 to 12.20 tok/s) at --spec 5 --draft-conf 0.7.',
    it: 'Su RTX PRO 6000 96 GB (IQ3_S, --spec 4 --draft-conf 0.7, greedy), v3-uncal ha portato il decode T=2 da 131,8 a 167,5 tok/s (+27,1%) e l’accettazione da 79,8% a 84,4% (+4,6 pp), vincendo su tutte le 8 categorie di test (Python, Rust, matematica, italiano, cinese, JSON). Anche il T=1 standard è migliorato (accettazione 73,9% → 79,0%, 154,7 → 239,8 tok/s). Sulla mia RTX 3060 12 GB in offload PCIe, v2 QAT ha raggiunto +14,0% (10,70 → 12,20 tok/s) con --spec 5 --draft-conf 0.7.',
  },
  'dflash2.chartCap': {
    en: 'PRO 6000 96 GB · IQ3_S, T=2, --spec 4 --draft-conf 0.7, greedy. Click to expand.',
    it: 'PRO 6000 96 GB · IQ3_S, T=2, --spec 4 --draft-conf 0.7, greedy. Clicca per ingrandire.',
  },
  'dflash2.tableNote': {
    en: 'Released as drop-in 324 MB Apache-2.0 packs on Hugging Face. Greedy output parity is preserved (verified against strata-looped CUDA kernels, max_abs_diff = 8.42e-05).',
    it: 'Rilasciato come pack drop-in Apache-2.0 da 324 MB su Hugging Face. Parità greedy preservata (verificata rispetto ai kernel CUDA di strata-looped, max_abs_diff = 8,42e-05).',
  },
  'project.evolcpp.desc': {
    en: 'A C++20 port of incin implementing compile-time tensor shape and invariant checks via templates and CMake.',
    it: 'Porting in C++20 di incin che implementa controlli statici di shape e invarianti dei tensori tramite template e CMake.',
  },
  'project.evolcpp.impact': {
    en: 'Compile-time shape safety in C++20',
    it: 'Controllo statico delle dimensioni in C++20',
  },
  'project.nlu.name': { en: 'NLU: Intent & Slot Filling', it: 'NLU: Intent e Slot Filling' },
  'project.nlu.desc': {
    en: 'Work-in-progress Natural Language Understanding project on ATIS using joint BERT fine-tuning for intent classification and BIO slot filling. Currently paused.',
    it: 'Progetto work-in-progress di Natural Language Understanding su ATIS con fine-tuning congiunto di BERT per intent classification e BIO slot filling. Attualmente in pausa.',
  },

  'focus.title': { en: 'Focus & Toolkit', it: 'Temi e Competenze' },
  'focus.note': {
    en: 'Areas I’m exploring alongside tools used across coursework and projects.',
    it: 'Aree che sto esplorando e strumenti usati in corsi e progetti.',
  },
  'focus.p1.title': { en: 'AI in workflows', it: 'AI nei flussi di lavoro' },
  'focus.p1.body': {
    en: 'Integrating models and tools into existing software workflows so they handle practical tasks reliably rather than living in isolated notebooks.',
    it: 'Integrare modelli e strumenti nei flussi software esistenti perché svolgano compiti pratici in modo affidabile, oltre il singolo notebook.',
  },
  'focus.p2.title': { en: 'Agent systems', it: 'Sistemi ad agenti' },
  'focus.p2.body': {
    en: 'Exploring coordination, tool use, and symbolic planning by combining LLM reasoning with BDI execution and PDDL planners as in ASA Autobots.',
    it: 'Coordinamento multi-agente, tool use e pianificazione simbolica: unire modelli linguistici, agenti BDI e pianificatori PDDL come in ASA Autobots.',
  },
  'focus.p3.title': { en: 'Formal reliability', it: 'Affidabilità formale' },
  'focus.p3.body': {
    en: 'Catching structural bugs early through strong types, clean boundaries, and compiler diagnostics, which is the core idea behind incin.',
    it: 'Intercettare errori strutturali in anticipo con tipi forti, confini puliti e diagnostica del compilatore: l’idea alla base di incin.',
  },
  'skills.cat0': { en: 'ML Architectures', it: 'Architetture ML' },
  'skills.cat1': { en: 'AI Systems & Integration', it: 'Sistemi AI e Integrazione' },
  'skills.cat2': { en: 'Languages & Systems', it: 'Linguaggi e Sistemi' },
  'skills.cat3': { en: 'Deep Learning & Perception', it: 'Deep Learning e Percezione' },
  'skills.cat4': { en: 'Backend & Serving', it: 'Backend e Serving' },
  'skills.cat5': { en: 'Languages', it: 'Lingue' },
  'lang.it': { en: 'Italian (Native)', it: 'Italiano (Madrelingua)' },
  'lang.en': { en: 'English C1 (Cambridge B2 First, Grade A · 182)', it: 'Inglese C1 (Cambridge B2 First, Grade A · 182)' },

  'bg.title': { en: 'Background', it: 'Esperienza e Formazione' },
  'bg.note': { en: 'Where I study, teach, and build.', it: 'Dove studio, insegno e progetto.' },
  'exp.msc.period': { en: '2025–26 → present', it: '2025–26 → in corso' },
  'exp.msc.role': { en: 'MSc in Artificial Intelligence Systems', it: 'Laurea Magistrale in Artificial Intelligence Systems' },
  'exp.org.unitn': { en: 'University of Trento', it: 'Università di Trento' },
  'exp.msc.desc': {
    en: 'Focusing on AI systems, multi-agent coordination, and integrating AI models into software workflows. Co-led system architecture on the ASA Autobots capstone project.',
    it: 'Focus su sistemi AI, coordinamento multi-agente e integrazione di modelli AI nei flussi software. Co-responsabile dell’architettura di sistema per ASA Autobots.',
  },
  'exp.tutor.period': { en: '2024–25 → present', it: '2024–25 → in corso' },
  'exp.tutor.role': { en: 'Teaching Assistant / Academic Tutor', it: 'Tutor Universitario / Assistente alla Didattica' },
  'exp.tutor.desc': {
    en: 'Tutoring undergraduate students in Rust, Advanced Programming, and Compilers since the 2024/25 academic year, started during the third year of my BSc.',
    it: 'Tutoraggio a studenti universitari in Rust, Programmazione Avanzata e Compilatori dall’anno accademico 2024/25, iniziato al terzo anno di triennale.',
  },
  'exp.bsc.role': { en: 'BSc in Computer Science', it: 'Laurea Triennale in Informatica' },
  'exp.bsc.desc': {
    en: 'Thesis project: incin (formerly Kindle), a Rust machine-learning framework for compile-time tensor shape and invariant checking.',
    it: 'Progetto di tesi: incin (inizialmente Kindle), framework di machine learning in Rust per verificare tensori e invarianti in compilazione.',
  },
  'exp.hs.role': { en: 'Technical High School Diploma (IT)', it: 'Diploma Tecnico in Informatica' },
  'exp.hs.desc': {
    en: 'Completed technical secondary education in computer science before moving to Trento for university.',
    it: 'Diploma superiore tecnico in Informatica prima di iniziare il percorso universitario a Trento.',
  },

  'workshop.title': { en: 'Outside the coursework', it: 'Fuori dai corsi' },
  'workshop.note': { en: 'Side projects, hardware, and time outdoors.', it: 'Progetti personali, hardware e tempo all’aperto.' },
  'workshop.intro': {
    en: 'Between my MSc in Trento and home in Bassano del Grappa, I enjoy building things where you can see and test a real result, whether that’s software, a hand-wired split keyboard with no PCB, or a quiet home server for local models and experiments. Away from the screen, I run to clear my head and spend time outdoors.',
    it: 'Tra la magistrale a Trento e casa a Bassano del Grappa mi piace costruire cose di cui si veda un risultato concreto, che sia software, una tastiera ergonomica cablata a mano senza PCB o un home server silenzioso per modelli locali e sperimentazione. Quando stacco dallo schermo vado a correre e sto all’aperto.',
  },
  'dactyl.kicker': { en: 'Hardware · Side project', it: 'Hardware · Progetto personale' },
  'dactyl.title': { en: 'Hand-wired Dactyl Manuform', it: 'Dactyl Manuform cablata a mano' },
  'dactyl.p1': {
    en: 'I wanted a split ergonomic keyboard shaped for my hands instead of a flat slab, so I 3D-printed a Dactyl Manuform shell and built it from scratch without a PCB.',
    it: 'Volevo una tastiera ergonomica split modellata sulle mie mani invece di una lastra piatta, così ho stampato in 3D la scocca di una Dactyl Manuform e l’ho costruita da zero senza PCB.',
  },
  'dactyl.p2': {
    en: 'Every switch and diode is hand-wired into a matrix with copper-foil rows, finished with heat-set brass inserts, custom-cut metal bottom plates for weight, and dual microcontrollers running a custom QMK layout.',
    it: 'Ogni switch e diodo è cablato a mano in una matrice con file in nastro di rame, rifinita con inserti filettati in ottone, basi in metallo tagliate su misura per dare peso e due microcontrollori con layout QMK custom.',
  },
  'dactyl.spec1': { en: 'No PCB · hand-wired copper-foil diode matrix', it: 'Nessun PCB · matrice a diodi cablata a mano con rame' },
  'dactyl.spec2': { en: '3D-printed shell, brass inserts & metal baseplates', it: 'Scocca stampata 3D, inserti in ottone e basi in metallo' },
  'dactyl.spec3': { en: 'Dual split microcontrollers · custom QMK keymap', it: 'Doppio microcontrollore split · keymap QMK personalizzata' },
  'dactyl.s1.label': { en: '01 Shell', it: '01 Scocca' },
  'dactyl.s2.label': { en: '02 Split', it: '02 Split' },
  'dactyl.s3.label': { en: '03 Plates', it: '03 Basi' },
  'dactyl.s4.label': { en: '04 Wiring', it: '04 Cablaggio' },
  'dactyl.s5.label': { en: '05 Finished', it: '05 Finita' },

  'server.kicker': { en: 'Infrastructure · Home server', it: 'Infrastruttura · Home server' },
  'server.title': { en: 'Home AI server', it: 'Home server AI' },
  'server.p1': {
    en: 'Started out of curiosity to see how open-weight models behave under the hood and connect them to my home dashboard and MCP tools. It evolved into running local coding agents and testing older datacenter GPUs like a passively cooled Tesla V100 against consumer cards.',
    it: 'Nato dalla curiosità di capire come funzionano davvero i modelli open-weight e collegarli alla dashboard di casa e a strumenti MCP. Nel tempo si è evoluto per far girare agenti di coding in locale e sperimentare con vecchie GPU da datacenter come una Tesla V100 passiva.',
  },
  'server.p2': {
    en: 'Local compute also lets me work on private datasets that cannot go online. It currently runs on an ASUS Z10PA-U8 with dual RTX 3060s in a be quiet! Silent Base 802 (supported by an Italian-engineered anti-sag wine cork wedged between the two GPUs so the top fans never chew into the lower PCB), with a Supermicro X11SPi-TF upgrade up next.',
    it: 'Avere calcolo locale permette anche di lavorare su dataset privati senza caricarli online. Oggi gira su una ASUS Z10PA-U8 con doppia RTX 3060 in un be quiet! Silent Base 802 (sorretta da un tappo di sughero anti-sag di alta ingegneria italiana incastrato tra le due GPU per salvare il PCB sotto dalle ventole), con il passaggio alla Supermicro X11SPi-TF già in programma.',
  },
  'server.spec1': { en: 'ASUS Z10PA-U8 → next: Supermicro X11SPi-TF', it: 'ASUS Z10PA-U8 → prossimo step: Supermicro X11SPi-TF' },
  'server.spec2': { en: 'be quiet! Silent Base 802 · Dual RTX 3060 (24 GB VRAM)', it: 'be quiet! Silent Base 802 · Doppia RTX 3060 (24 GB VRAM)' },
  'server.spec3': { en: 'Local coding agents, MCP tools & private datasets', it: 'Agenti di coding locali, strumenti MCP e dataset privati' },
  'server.s1.label': { en: 'v1 · Tesla V100', it: 'v1 · Tesla V100' },
  'server.s2.label': { en: 'v2 · Xeon testbed', it: 'v2 · Test Xeon' },
  'server.s3.label': { en: 'v3 · Base 802', it: 'v3 · Base 802' },

  'gallery.zoom': { en: 'Expand', it: 'Ingrandisci' },
  'sheet.kicker': { en: 'Photos · 04', it: 'Foto · 04' },
  'sheet.sub': { en: 'Outdoors · BSc Graduation (Nov 2025)', it: 'All’aperto · Laurea Triennale (Nov 2025)' },
  'me.thesis.label': { en: 'BSc thesis', it: 'Tesi triennale' },
  'me.grad.label': { en: 'Graduation', it: 'Laurea' },

  'contact.label': { en: 'Contact', it: 'Contatti' },
  'contact.title': { en: 'Let’s get in contact.', it: 'Mettiamoci in contatto.' },
  'contact.lead': {
    en: 'I’m open to work contracts (including part-time), curricular or extracurricular internships, and Master’s thesis collaborations, preferably in the AI sector (production AI services, agent systems, and backend engineering).',
    it: 'Sono aperto a contratti di lavoro (anche part-time), tirocini curriculari o extracurriculari e collaborazioni per tesi magistrale, preferibilmente nel settore AI (servizi AI in produzione, sistemi ad agenti e backend).',
  },
  'contact.copy': { en: 'Copy address', it: 'Copia indirizzo' },
  'contact.copied': { en: 'Copied ✓', it: 'Copiato ✓' },
  'contact.where': { en: 'Based in', it: 'Sede' },
  'footer.note': {
    en: "Open to work contracts, internships (curricular/extracurricular) & Master's thesis · AI sector",
    it: 'Aperto a contratti di lavoro, tirocini (curriculari/extracurriculari) e tesi magistrale · AI',
  },
};

/* ── Real incin Target-First API (from incin Book target_api.html) ─────── */
const incinExamples = {
  matmul: {
    note: 'Cuda::new(0) · 8 ≠ 3',
    outTitle: { lsp: 'incin-lsp · E0277', raw: 'raw rustc · E0277' },
    ok: false,
    badge: { en: 'diagnostic + fix', it: 'diagnostica + fix' },
    codeLsp: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> x<span class="tok-inlay">: Tensor&lt;[4, 8], Cuda&gt;</span> = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">4</span>, <span class="tok-num">8</span>])?;
<span class="tok-kw">let</span> w<span class="tok-inlay">: Tensor&lt;[8, 2], Cuda&gt;</span> = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">8</span>, <span class="tok-num">2</span>])?;
<span class="tok-kw">let</span> y<span class="tok-inlay">: Tensor&lt;[4, 2], Cuda&gt;</span> = x.<span class="tok-fn">matmul</span>(&amp;w)?;

<span class="tok-kw">let</span> bad<span class="tok-inlay">: Tensor&lt;[3, 8], Cuda&gt;</span> = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">3</span>, <span class="tok-num">8</span>])?;
<span class="tok-kw">let</span> _ = x.<span class="tok-squiggle"><span class="tok-fn">matmul</span>(&amp;bad)</span>?;`,
    codeRaw: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> x = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">4</span>, <span class="tok-num">8</span>])?;
<span class="tok-kw">let</span> w = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">8</span>, <span class="tok-num">2</span>])?;
<span class="tok-kw">let</span> y = x.<span class="tok-fn">matmul</span>(&amp;w)?;

<span class="tok-kw">let</span> bad = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">3</span>, <span class="tok-num">8</span>])?;
<span class="tok-kw">let</span> _ = x.<span class="tok-squiggle"><span class="tok-fn">matmul</span>(&amp;bad)</span>?;`,
    outputLsp: `<span class="tok-err">error[E0277]</span>: Cannot matrix-multiply shape \`(4, 8)\`
              with \`(3, 8)\`

  lhs shape = (4, 8)
                  <span class="tok-err">^</span> inner dim = 8
  rhs shape = (3, 8)
               <span class="tok-err">^</span> inner dim = 3

<span class="tok-suggest">8 ≠ 3 → change the lhs inner dim from 8 to 3,</span>
<span class="tok-suggest">or the rhs inner dim from 3 to 8 (or transpose).</span>`,
    outputRaw: `<span class="tok-err">error[E0277]</span>: Cannot contract dimension
  \`UInt&lt;UInt&lt;UInt&lt;UInt&lt;UTerm, B1&gt;, B0&gt;, B0&gt;, B0&gt;\`
  with \`UInt&lt;UInt&lt;UTerm, B1&gt;, B1&gt;\`

  = note: required for \`(UInt&lt;...&gt;, UInt&lt;...&gt;)\`
          to implement \`MatMulShape&lt;...&gt;\``,
  },
  reshape: {
    note: 'Cuda::new(0) · 6 ≠ 8',
    outTitle: { lsp: 'incin-lsp · E0277', raw: 'raw rustc · E0277' },
    ok: false,
    badge: { en: 'diagnostic + fix', it: 'diagnostica + fix' },
    codeLsp: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> img<span class="tok-inlay">: Tensor&lt;[2, 3], Cuda&gt;</span> = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">3</span>])?;

<span class="tok-comment">// 2x3 = 6 elements cannot become 2x4 = 8</span>
<span class="tok-kw">let</span> _bad = img.<span class="tok-fn">reshape</span>(<span class="tok-squiggle"><span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">4</span>]</span>)?;`,
    codeRaw: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> img = gpu.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">3</span>])?;

<span class="tok-comment">// Without incin-lsp: raw UInt&lt;...&gt; counts</span>
<span class="tok-kw">let</span> _bad = img.<span class="tok-fn">reshape</span>(<span class="tok-squiggle"><span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">4</span>]</span>)?;`,
    outputLsp: `<span class="tok-err">error[E0277]</span>: Cannot reshape: source has 6 elements
              but the target shape has 8 elements

  src shape    = (2, 3)  [total elements = 6]
  target shape = (2, 4)  [total elements = 8]

<span class="tok-suggest">6 ≠ 8 → reshape requires the product of dimensions</span>
<span class="tok-suggest">(total element count) to remain identical.</span>`,
    outputRaw: `<span class="tok-err">error[E0277]</span>: Cannot reshape: source has
  UInt&lt;UInt&lt;UInt&lt;UTerm, B1&gt;, B1&gt;, B0&gt; elements
  but the target shape has
  UInt&lt;UInt&lt;UInt&lt;UInt&lt;UTerm, B1&gt;, B0&gt;, B0&gt;, B0&gt; elements`,
  },
  target: {
    note: 'docs/book/target_api',
    outTitle: { lsp: 'incin-lsp · inlay hints', raw: 'incin target proofs' },
    ok: true,
    badge: { en: 'verified at compile time', it: 'verificato in compilazione' },
    codeLsp: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>: <span class="tok-type">usize</span> = <span class="tok-num">128</span>;
<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> w<span class="tok-inlay">: Tensor&lt;[128, 128], Cuda&gt;</span> = gpu.<span class="tok-fn">randn</span>(
  <span class="tok-macro">shape!</span>[<span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>, <span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>]
)?;

<span class="tok-kw">let</span> half = gpu.<span class="tok-fn">dtype</span>::&lt;<span class="tok-type">f16</span>&gt;()?;
<span class="tok-kw">let</span> act<span class="tok-inlay">: Tensor&lt;[2, 3], f16&gt;</span> = half.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">3</span>])?;
<span class="tok-kw">let</span> y<span class="tok-inlay">: Tensor&lt;[6, usize], f16&gt;</span> = act.<span class="tok-fn">reshape_infer</span>(
  <span class="tok-macro">shape!</span>[<span class="tok-num">6</span>, <span class="tok-kw">infer</span>]
)?;`,
    codeRaw: `<span class="tok-kw">use</span> <span class="tok-type">incin</span>::prelude::*;

<span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>: <span class="tok-type">usize</span> = <span class="tok-num">128</span>;
<span class="tok-kw">let</span> gpu = <span class="tok-type">Cuda</span>::<span class="tok-fn">new</span>(<span class="tok-num">0</span>);
<span class="tok-kw">let</span> w = gpu.<span class="tok-fn">randn</span>(
  <span class="tok-macro">shape!</span>[<span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>, <span class="tok-kw">const</span> <span class="tok-const">FEATURES</span>]
)?;

<span class="tok-kw">let</span> half = gpu.<span class="tok-fn">dtype</span>::&lt;<span class="tok-type">f16</span>&gt;()?;
<span class="tok-kw">let</span> act = half.<span class="tok-fn">zeros</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">2</span>, <span class="tok-num">3</span>])?;
<span class="tok-kw">let</span> y = act.<span class="tok-fn">reshape_infer</span>(<span class="tok-macro">shape!</span>[<span class="tok-num">6</span>, <span class="tok-kw">infer</span>])?;`,
    outputLsp: `<span class="tok-ok">w</span>   : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">128</span>, <span class="tok-num">128</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f32</span>&gt;
<span class="tok-ok">act</span> : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">2</span>, <span class="tok-num">3</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f16</span>, <span class="tok-type">NoGrad</span>&gt;
<span class="tok-ok">y</span>   : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">6</span>, <span class="tok-type">usize</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f16</span>, <span class="tok-type">NoGrad</span>&gt;

Cuda::new(0) keeps the backend static without
runtime engine dispatch overhead; .dtype::&lt;f16&gt;()
rebinds the target cleanly.`,
    outputRaw: `<span class="tok-ok">w</span>   : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">128</span>, <span class="tok-num">128</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f32</span>&gt;
<span class="tok-ok">act</span> : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">2</span>, <span class="tok-num">3</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f16</span>, <span class="tok-type">NoGrad</span>&gt;
<span class="tok-ok">y</span>   : <span class="tok-type">Tensor</span>&lt;[<span class="tok-num">6</span>, <span class="tok-type">usize</span>], <span class="tok-type">Cuda</span>, <span class="tok-type">f16</span>, <span class="tok-type">NoGrad</span>&gt;

Cuda::new(0) keeps the backend static without
runtime engine dispatch overhead; .dtype::&lt;f16&gt;()
rebinds the target cleanly.`,
  },
};

/* ── Real ASA Autobots Tool Calls (verbatim from src/llm/toolsRegistry.js) */
const asaFlows = {
  relay: {
    title: 'Cooperative RELAY contract (Agent 2 → Agent 1)',
    promptLabel: 'Admin announcement (standing cooperative rule)',
    prompt: '"From now on, delivering a parcel previously picked up by another agent grants a cross-agent bonus."',
    calls: [
      {
        fn: 'cooperate_with_agent',
        args: `{
  "id": BDI_AGENT_ID,
  "contract": {
    "type": "RELAY",
    "x": null,
    "y": null,
    "radius": null,
    "holdDuration": null,
    "courierId": BDI_AGENT_ID
  }
}`,
        res: 'pickRelayDropTile() selects walkable tile adjacent to best delivery zone (non-delivery tile so courier does not void bonus). Agent 1 farms & drops; Agent 2 picks up & delivers.',
      },
    ],
  },
  reward: {
    title: 'Reward-gated movement + P2P MOVE_TO_ACK',
    promptLabel: 'Admin task with arithmetic reward expression',
    prompt: '"Move Agent 1 to (6, 4) and hold for 5 seconds for 20 * 3 - 10 points."',
    calls: [
      {
        fn: 'evaluate_math_expression',
        args: `{ "expression": "20 * 3 - 10" }`,
        res: '→ 50 (> 0: reward gate passed; negative or zero reward triggers {"type": "stop"} with no action)',
      },
      {
        fn: 'move_agent_to_coordinate',
        args: `{
  "id": BDI_AGENT_ID,
  "x": 6,
  "y": 4,
  "holdOnArrival": true,
  "holdDuration": 5,
  "dropOnArrival": null
}`,
        res: 'waitUntilReached() awaits P2P MOVE_TO_ACK from Agent 1 → { success: true, message: "Agent reached (6, 4)" }',
      },
    ],
  },
  control: {
    title: 'Control tools, context sync & STRIPS PDDL clearance',
    promptLabel: 'Control & obstacle fallback flow',
    prompt: '"Inspect state, pause/resume agents on demand, and invoke PDDL when pushable crates block a corridor."',
    calls: [
      {
        fn: 'get_local_context',
        args: `{}`,
        res: '→ returns id, position, score, carried parcels, active policy rules, peers, and map beliefs',
      },
      {
        fn: 'hold_agent / resume_agent',
        args: `{ "id": "all", "duration": null }`,
        res: '→ immediate non-reward-gated freeze/resume across both agents',
      },
      {
        fn: 'PddlServiceBridge (fallback)',
        args: `domain: deliveroo-crates (STRIPS pushable-crate clearance)`,
        res: '→ triggered by Agent 1 (BDI) when corridors are blocked, producing move-and-push sequences',
      },
    ],
  },
};

/* ── Real Photo & Plot Galleries ───────────────────────────────────────── */
const galleries = {
  dactyl: [
    {
      src: '/images/personal/dactyl-01-shell.webp',
      title: { en: '01 · 3D-printed shell', it: '01 · Scocca stampata in 3D' },
      caption: {
        en: 'Generated the curved layout to match my hand geometry and printed the first half to check thumb reach and switch fit.',
        it: 'Ho generato il layout curvo sulle misure delle mie mani e stampato la prima metà in 3D per verificare portata del pollice e incastro degli switch.',
      },
    },
    {
      src: '/images/personal/dactyl-02-controllers.webp',
      title: { en: '02 · Split firmware link', it: '02 · Link split' },
      caption: {
        en: 'Flashed the split firmware and got both microcontrollers talking cleanly over TRRS before wiring the full matrix.',
        it: 'Ho flashato il firmware split e verificato la comunicazione tra i due microcontrollori via TRRS prima di iniziare il cablaggio della matrice.',
      },
    },
    {
      src: '/images/personal/dactyl-03-plates.webp',
      title: { en: '03 · Custom metal baseplates', it: '03 · Basi in metallo' },
      caption: {
        en: 'Had custom metal bottom plates cut and countersunk so each half has real weight and stays put while typing.',
        it: 'Ho fatto tagliare e svasare su misura due basi in metallo per dare peso a ciascuna metà ed evitare che si muova scrivendo.',
      },
    },
    {
      src: '/images/personal/dactyl-04-handwired.webp',
      title: { en: '04 · Hand-wired matrix', it: '04 · Cablaggio a mano' },
      caption: {
        en: 'Skipped a custom PCB and hand-wired every switch and diode myself using copper-foil strips for the rows and heat-set brass inserts for the case screws.',
        it: 'Ho saltato il PCB custom e cablato a mano ogni switch e diodo, usando strisce in rame per le righe e inserti filettati in ottone per chiudere la scocca.',
      },
    },
    {
      src: '/images/personal/dactyl-05-finished.webp',
      title: { en: '05 · Daily driver', it: '05 · Finita' },
      caption: {
        en: 'Dialed in my QMK layers and fit both halves into a padded travel case so I can take the same ergonomic setup anywhere.',
        it: 'Ho rifinito i layer QMK e trovato una custodia imbottita su misura per portare ovunque lo stesso setup ergonomico.',
      },
    },
  ],
  server: [
    {
      src: '/images/personal/server-01-v100.webp',
      title: { en: 'v1 · Passively cooled Tesla V100', it: 'v1 · Tesla V100 passiva' },
      caption: {
        en: 'Started experimenting with a retired datacenter Tesla V100 to see how server GPUs behave compared to consumer cards, modeling a 3D-printed blower duct to keep the passive heatsink cool.',
        it: 'Ho iniziato a sperimentare con una Tesla V100 da datacenter per capire le differenze rispetto alle GPU consumer, progettando un convogliatore stampato in 3D per raffreddare il dissipatore passivo.',
      },
    },
    {
      src: '/images/personal/server-02-openframe.webp',
      title: { en: 'v2 · Open-frame Xeon testbed', it: 'v2 · Testbed Xeon' },
      caption: {
        en: 'Swapped to a Xeon server board in an open frame while testing power limits, ECC memory, and local model hooks for my home dashboard and MCP tools.',
        it: 'Passaggio a una scheda madre server Xeon su telaio aperto per testare limiti di potenza, memoria ECC e l’integrazione di modelli locali con la dashboard di casa e strumenti MCP.',
      },
    },
    {
      src: '/images/personal/server-03-dual-rtx.webp',
      title: { en: 'v3 · Silent Base 802 · Dual RTX 3060', it: 'v3 · Silent Base 802 · Doppia RTX 3060' },
      caption: {
        en: 'Moved everything into a quiet be quiet! Silent Base 802 with dual RTX 3060s for local coding agents and private datasets, kept structurally sound by an Italian-engineered anti-sag wine cork between the two cards so the top fans never chew into the lower PCB.',
        it: 'Ho spostato tutto in un silenzioso be quiet! Silent Base 802 con doppia RTX 3060 per agenti di coding e dataset privati, tenuto in bolla da un tappo di sughero anti-sag di alta ingegneria italiana tra le due schede per evitare che le ventole tocchino il PCB sotto.',
      },
    },
  ],
  me: [
    { src: '/images/personal/me-coast.webp', title: { en: '', it: '' }, caption: { en: '', it: '' } },
    { src: '/images/personal/me-sunset.webp', title: { en: '', it: '' }, caption: { en: '', it: '' } },
    {
      src: '/images/personal/me-thesis.webp',
      title: { en: 'BSc thesis', it: 'Tesi triennale' },
      caption: {
        en: 'BSc thesis defense · University of Trento (Nov 2025)',
        it: 'Discussione tesi triennale · Università di Trento (Nov 2025)',
      },
    },
    {
      src: '/images/personal/me-graduation.webp',
      title: { en: 'Graduation', it: 'Laurea' },
      caption: {
        en: 'BSc Computer Science graduation · Trento (Nov 2025)',
        it: 'Laurea triennale in Informatica · Trento (Nov 2025)',
      },
    },
  ],
  motplots: [
    {
      src: '/media/mot-mota-comparison.png',
      title: { en: 'plots/mota_comparison.png', it: 'plots/mota_comparison.png' },
      caption: {
        en: 'MOTA, MOTP (distance, lower is better), and ID switches across all trackers on MOT15, MOT17, and MOT20.',
        it: 'MOTA, MOTP (distanza, più basso è meglio) e ID switches per tutti i tracker su MOT15, MOT17 e MOT20.',
      },
    },
    {
      src: '/media/mot-first-vs-corrected.png',
      title: { en: 'plots/first_run_vs_corrected.png', it: 'plots/first_run_vs_corrected.png' },
      caption: {
        en: 'MARLMOT MOTA before vs. after fixing the phantom-track emission defect (-619% MOTA on MOT15) and the PPO critic-baseline training bug.',
        it: 'MOTA di MARLMOT prima e dopo aver risolto il bug dei phantom track (-619% MOTA su MOT15) e la critic baseline nel training PPO.',
      },
    },
  ],
  dflash2plots: [
    {
      src: '/media/dflash2-benchmark.png',
      title: { en: 'Looped-Qwen3.8-Flash-Next · DFlash2 v3 Benchmark', it: 'Looped-Qwen3.8-Flash-Next · Benchmark DFlash2 v3' },
      caption: {
        en: 'Decode speed (131.8 vs 167.5 tok/s, +27.1%) and draft acceptance (79.8% vs 84.4%) across 8 held-out categories on RTX PRO 6000 96 GB (IQ3_S, T=2, --spec 4 --draft-conf 0.7, greedy).',
        it: 'Velocità di decode (131,8 vs 167,5 tok/s, +27,1%) e accettazione draft (79,8% vs 84,4%) su 8 categorie di test su RTX PRO 6000 96 GB (IQ3_S, T=2, --spec 4 --draft-conf 0.7, greedy).',
      },
    },
  ],
};

/* ── Global State ──────────────────────────────────────────────────────── */
let currentLang = document.documentElement.lang === 'it' ? 'it' : 'en';
let currentIncin = 'matmul';
let wbMode = 'lsp';
let currentAsaFlow = 'relay';
const galleryState = { dactyl: 4, server: 2 };
let lbGroup = 'dactyl';
let lbIndex = 0;

/* ── Language & Theme ──────────────────────────────────────────────────── */
function updateThemeLabel() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const label = document.getElementById('theme-label');
  if (!label) return;
  label.textContent = currentLang === 'it' ? (isDark ? 'Chiaro' : 'Scuro') : isDark ? 'Light' : 'Dark';
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('fl-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const entry = i18n[el.dataset.i18n];
    if (entry?.[lang]) el.textContent = entry[lang];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const entry = i18n[el.dataset.i18nHtml];
    if (entry?.[lang]) el.innerHTML = entry[lang];
  });

  renderIncin(currentIncin);
  renderGallery('dactyl', galleryState.dactyl);
  renderGallery('server', galleryState.server);
  updateThemeLabel();
}

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'it' : 'en');
});

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('fl-theme', next);
  updateThemeLabel();
});

/* ── incin Workbench ───────────────────────────────────────────────────── */
function renderIncin(key) {
  currentIncin = key;
  const ex = incinExamples[key];
  if (!ex) return;

  document.querySelectorAll('[data-incin-tab]').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.incinTab === key));
  });
  document.querySelectorAll('[data-wb-mode]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.wbMode === wbMode));
  });

  const codeEl = document.getElementById('wb-code');
  const outEl = document.getElementById('wb-output');
  const noteEl = document.getElementById('wb-code-note');
  const outTitleEl = document.getElementById('wb-out-title');
  const statusEl = document.getElementById('wb-status');

  if (codeEl) codeEl.innerHTML = wbMode === 'lsp' ? ex.codeLsp : ex.codeRaw;
  if (outEl) outEl.innerHTML = wbMode === 'lsp' ? ex.outputLsp : ex.outputRaw;
  if (noteEl) noteEl.textContent = ex.note;
  if (outTitleEl) outTitleEl.textContent = ex.outTitle[wbMode];
  if (statusEl) {
    statusEl.textContent = ex.badge[currentLang];
    statusEl.classList.toggle('is-ok', ex.ok);
    statusEl.classList.toggle('is-err', !ex.ok);
  }
}

document.querySelectorAll('[data-incin-tab]').forEach((btn) => {
  btn.addEventListener('click', () => renderIncin(btn.dataset.incinTab));
});

document.querySelectorAll('[data-wb-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    wbMode = btn.dataset.wbMode;
    renderIncin(currentIncin);
  });
});

/* ── ASA Real Tool-Call Inspector ──────────────────────────────────────── */
function highlightArgs(raw) {
  const esc = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|\b(BDI_AGENT_ID|deliveroo-crates)\b|\b(\d+)\b/g,
    (match, str, colon, bool, sym, num) => {
      if (str && colon) return `<span class="tok-key">${str}</span><span class="tok-punct">${colon}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (bool) return `<span class="tok-bool">${bool}</span>`;
      if (sym) return `<span class="tok-const">${sym}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    },
  );
}

function renderAsaFlow(key) {
  currentAsaFlow = key;
  const flow = asaFlows[key];
  if (!flow) return;

  document.querySelectorAll('[data-asa-flow]').forEach((b) => {
    b.setAttribute('aria-selected', String(b.dataset.asaFlow === key));
  });
  const titleEl = document.getElementById('asa-flow-title');
  const bodyEl = document.getElementById('asa-flow-body');
  if (titleEl) titleEl.textContent = flow.title;
  if (!bodyEl) return;

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  bodyEl.innerHTML = `
    <div class="asa-prompt-box">
      <small>${esc(flow.promptLabel)}</small>
      ${esc(flow.prompt)}
    </div>
    ${flow.calls
      .map(
        (c) => `<div class="trace-card">
          <div><span class="trace-fn">${esc(c.fn)}</span></div>
          <pre class="trace-pre">${highlightArgs(c.args)}</pre>
          <div class="trace-res">${esc(c.res)}</div>
        </div>`,
      )
      .join('')}
  `;
}

document.querySelectorAll('[data-asa-flow]').forEach((btn) => {
  btn.addEventListener('click', () => renderAsaFlow(btn.dataset.asaFlow));
});

/* ── MOT Benchmark Artifact Tabs ───────────────────────────────────────── */
function selectMotTab(tab) {
  document.querySelectorAll('[data-mot-tab]').forEach((b) => {
    b.setAttribute('aria-selected', String(b.dataset.motTab === tab));
  });
  document.querySelectorAll('[data-mot-panel]').forEach((panel) => {
    const active = panel.dataset.motPanel === tab;
    panel.hidden = !active;
    const vid = panel.querySelector('video');
    if (vid) {
      if (active) vid.play().catch(() => {});
      else vid.pause();
    }
  });
}

document.querySelectorAll('[data-mot-tab]').forEach((btn) => {
  btn.addEventListener('click', () => selectMotTab(btn.dataset.motTab));
});

/* ── DFlash2 Artifact Tabs ─────────────────────────────────────────────── */
function selectDflashTab(tab) {
  document.querySelectorAll('[data-dflash-tab]').forEach((b) => {
    b.setAttribute('aria-selected', String(b.dataset.dflashTab === tab));
  });
  document.querySelectorAll('[data-dflash-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.dflashPanel !== tab;
  });
}

document.querySelectorAll('[data-dflash-tab]').forEach((btn) => {
  btn.addEventListener('click', () => selectDflashTab(btn.dataset.dflashTab));
});

/* ── Expandable Project Drawers ────────────────────────────────────────── */
document.querySelectorAll('[data-demo-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.demoToggle;
    const drawer = document.getElementById(`drawer-${id}`);
    if (!drawer) return;
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    btn.setAttribute('aria-expanded', String(willOpen));

    if (id === 'asa') {
      const vid = document.getElementById('asa-video');
      if (willOpen) {
        renderAsaFlow(currentAsaFlow);
        vid?.play().catch(() => {});
      } else {
        vid?.pause();
      }
    } else if (id === 'mot') {
      if (willOpen) {
        selectMotTab('mot17');
      } else {
        drawer.querySelectorAll('video').forEach((v) => v.pause());
      }
    } else if (id === 'dflash2') {
      if (willOpen) {
        selectDflashTab('notes');
      }
    }
  });
});

/* ── Workshop Galleries (pre-decoded stacked slides for 0ms switching) ─── */
function renderGallery(name, index) {
  const items = galleries[name];
  if (!items || !items[index]) return;
  galleryState[name] = index;

  const item = items[index];
  const caption = document.getElementById(`${name}-caption`);
  const stageBtn = document.getElementById(`${name}-stage-btn`);

  if (stageBtn) {
    stageBtn.dataset.lightboxIndex = String(index);
    stageBtn.querySelectorAll('img[data-slide]').forEach((slide) => {
      const active = Number(slide.dataset.slide) === index;
      slide.classList.toggle('is-active', active);
      if (active) slide.alt = item.title[currentLang];
    });
  }
  if (caption) caption.textContent = item.caption[currentLang];

  document.querySelectorAll(`[data-gallery="${name}"] .step-btn`).forEach((btn) => {
    btn.setAttribute('aria-selected', String(Number(btn.dataset.step) === index));
  });
}

function warmGallerySlides(container) {
  container.querySelectorAll('img[data-slide]').forEach((img) => {
    if (img.dataset.warmed) return;
    img.dataset.warmed = '1';
    if (img.decode) img.decode().catch(() => {});
  });
}

document.querySelectorAll('[data-gallery]').forEach((container) => {
  const name = container.dataset.gallery;
  container.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('pointerenter', () => warmGallerySlides(container), { passive: true });
    btn.addEventListener('click', () => renderGallery(name, Number(btn.dataset.step)));
  });
});

// Pre-decode all workshop slides as soon as the section nears the viewport
const workshopSection = document.getElementById('workshop');
if (workshopSection && 'IntersectionObserver' in window) {
  const warmObs = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        document.querySelectorAll('[data-gallery]').forEach(warmGallerySlides);
        warmObs.disconnect();
      }
    },
    { rootMargin: '900px 0px' },
  );
  warmObs.observe(workshopSection);
}

/* ── Native Accessible Lightbox (<dialog>) ─────────────────────────────── */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbTitle = document.getElementById('lightbox-title');
const lbCaption = document.getElementById('lightbox-caption');
const lbCounter = document.getElementById('lightbox-counter');

const lbPreloadCache = new Map();
function preloadLbUrl(url) {
  if (!url || lbPreloadCache.has(url)) return;
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  img.decode?.().catch(() => {});
  lbPreloadCache.set(url, img);
}

function renderLightbox() {
  const items = galleries[lbGroup] || [];
  const item = items[lbIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.title[currentLang];
  lbTitle.textContent = item.title[currentLang];
  const cap = item.caption[currentLang] || '';
  lbCaption.textContent = cap;
  lbCaption.hidden = !cap;
  lbCounter.textContent = `${lbIndex + 1} / ${items.length}`;
  // Pre-decode neighbors so next/prev feels instantaneous
  if (items.length > 1) {
    preloadLbUrl(items[(lbIndex + 1) % items.length].src);
    preloadLbUrl(items[(lbIndex - 1 + items.length) % items.length].src);
  }
}

function openLightbox(group, index) {
  lbGroup = group;
  lbIndex = index;
  renderLightbox();
  lightbox.showModal();
}

function stepLightbox(delta) {
  const items = galleries[lbGroup] || [];
  if (!items.length) return;
  lbIndex = (lbIndex + delta + items.length) % items.length;
  renderLightbox();
}

document.querySelectorAll('[data-lightbox-group]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openLightbox(trigger.dataset.lightboxGroup, Number(trigger.dataset.lightboxIndex || 0));
  });
});

document.getElementById('lb-prev')?.addEventListener('click', () => stepLightbox(-1));
document.getElementById('lb-next')?.addEventListener('click', () => stepLightbox(1));

lightbox?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    stepLightbox(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    stepLightbox(1);
  }
});

if (lightbox && !('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e) => {
    const r = lightbox.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightbox.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  lightbox.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) lightbox.close();
  });
}

/* ── Popover Fallback & Copy Email ─────────────────────────────────────── */
const cvPopover = document.getElementById('cv-popover');
const cvTrigger = document.getElementById('cv-trigger');
if (cvPopover && cvTrigger && !CSS.supports('position-area: bottom')) {
  cvPopover.addEventListener('beforetoggle', (e) => {
    if (e.newState === 'open') {
      const r = cvTrigger.getBoundingClientRect();
      cvPopover.style.position = 'fixed';
      cvPopover.style.top = `${r.bottom + 6}px`;
      cvPopover.style.left = `${r.left}px`;
    }
  });
}

const copyBtn = document.getElementById('copy-email');
const copyText = document.getElementById('copy-email-text');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email || '');
    if (copyText) {
      copyText.textContent = i18n['contact.copied'][currentLang];
      setTimeout(() => {
        copyText.textContent = i18n['contact.copy'][currentLang];
      }, 1800);
    }
  } catch {
    // Clipboard unavailable
  }
});

/* ── Scroll Reveal & Active Nav Indicator ──────────────────────────────── */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');

if (prefersReduced || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
  );
  reveals.forEach((el) => revealObs.observe(el));
}

const navLinks = [...document.querySelectorAll('.site-nav a[data-nav]')];
const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            a.setAttribute('aria-current', String(a.dataset.nav === entry.target.id));
          });
        }
      });
    },
    { rootMargin: '-32% 0px -58% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}

/* ── Initialize ────────────────────────────────────────────────────────── */
renderAsaFlow('relay');
applyLanguage(currentLang);
