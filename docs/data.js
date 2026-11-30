// Bilingual verified dataset (EN / ES) sourced from README.md, WORKFLOWS.md, PHILOSOPHY.md, and principles/REGISTRY.md

window.PSS_INSTALL = {
  antigravity: 'git clone https://github.com/manuothatceguy/problem-solver-skills.git\ncd problem-solver-skills\n./scripts/install.sh --target antigravity',
  claude: 'git clone https://github.com/manuothatceguy/problem-solver-skills.git\ncd problem-solver-skills\n./scripts/install.sh --target claude',
  codex: 'git clone https://github.com/manuothatceguy/problem-solver-skills.git\ncd problem-solver-skills\n./scripts/install.sh --target codex',
  cursor: 'git clone https://github.com/manuothatceguy/problem-solver-skills.git\ncd problem-solver-skills\n./scripts/install.sh --target cursor'
};

window.PSS_I18N = {
  en: {
    pdfFile: './problem-solver-skills-guide.pdf',
    printFile: './guide-print.html?lang=en',
    ui: {
      pageTitle: 'Problem-Solver Skills',
      nav: { triage: 'Triage', cases: 'Cases', catalog: 'Catalog', principles: 'Principles', install: 'Install' },
      downloadPdf: 'Download PDF',
      downloadPdfFull: 'Download A4 PDF Field Manual',
      inspectPrint: 'Inspect print edition ↗',
      heroTitle: 'What is stuck right now?',
      heroLead: 'A 26-skill, 13-principle cognitive exoskeleton for human and LLM symbiosis. Choose the situation closest to yours to see the exact command, a ready prompt, and what comes back.',
      facts: ['Total skills', 'User invoked', 'Model invoked', 'Principles'],
      invokedSuffix: 'invoked',
      whenLabel: 'When to run it',
      promptLabel: 'Example prompt',
      outputLabel: 'What you get back',
      copyPrompt: 'Copy prompt',
      copied: 'Copied',
      casesTitle: 'How the skills work on concrete tasks',
      stepPrefix: 'Step',
      withoutSkill: 'Without the skill',
      runLabel: 'Run',
      whatChanges: 'What changes',
      catalogTitle: 'Complete 26-skill catalog',
      catalogLead: '18 user-invoked orchestrators cost zero idle context until typed; 8 model-invoked modules trigger when workflows need them.',
      searchPlaceholder: 'Filter by command or task...',
      filterAll: 'All 26',
      filterUser: 'User 18',
      filterModel: 'Model 8',
      details: 'Details',
      close: 'Close',
      concreteOutput: 'Concrete output',
      notForLabel: 'Do not confuse with',
      copyPrefix: 'Copy',
      emptyPrefix: 'No skills match',
      emptyHint: 'Clear the search field or switch back to All 26.',
      resetFilters: 'Reset filters',
      principlesTitle: '13 configurable principles',
      principlesLead: 'Atomic lenses loaded only when their trigger fires or when elevated in your local TASTE.md.',
      installTitle: 'Install in 30 seconds',
      installLead: 'Standalone repository. Links cleanly into your agent harness without overwriting existing skills.',
      firstThree: 'First three commands',
      quickstart: [
        { cmd: '/calibrate', desc: 'Set candor, autonomy boundaries, and active principles in TASTE.md.' },
        { cmd: '/compass', desc: 'Locate coordinates via the W questions before launching execution.' },
        { cmd: '/frame', desc: 'Split Immutable Givens from Solvable Blockers and lock the plan.' }
      ],
      targetPrefix: 'Target:',
      copySetup: 'Copy setup',
      footer: {
        philosophy: 'Philosophy ↗',
        architecture: 'Architecture ↗',
        workflows: 'Workflows ↗',
        pdf: 'A4 Field Manual (PDF)',
        license: 'MIT License ↗'
      },
      print: {
        coverEdition: 'FIELD MANUAL / A4 EDITION',
        coverThesis: 'A 26-skill, 13-principle cognitive exoskeleton engineered for human and LLM symbiosis. You keep the steering wheel, judgment, and final calls; the model shoulders primary-source research, adversarial stress-testing, opportunity-cost mapping, and zero-slop materialization.',
        contents: 'CONTENTS',
        pageCol: 'PAGE',
        toc: [
          ['Diagnostic Triage: What is stuck right now?', '02'],
          ['Concrete Cases: UI craft, Startup, Debugging, Essay', '03'],
          ['Complete Skill Catalog: Layers 0 to 2', '04'],
          ['Complete Skill Catalog: Layers 3 to 5', '05'],
          ['13 Configurable Principles and 30-Second Setup', '06']
        ],
        p2HeadL: 'DIAGNOSTIC TRIAGE',
        p2HeadR: 'WHAT TO RUN RIGHT NOW',
        p2Sub: 'Match your current friction to the exact command and expected output.',
        p2When: 'When:',
        p2Out: 'Output:',
        p3HeadL: 'CONCRETE CASES',
        p3HeadR: 'WITHOUT SKILL / COMMAND / WHAT CHANGES',
        p4HeadL: 'SKILL CATALOG',
        p4HeadR: 'LAYERS 0 TO 2 (14 SKILLS)',
        p4Title: 'Orientation, framing, and adversarial pressure',
        p5HeadL: 'SKILL CATALOG',
        p5HeadR: 'LAYERS 3 TO 5 (12 SKILLS)',
        p5Title: 'Execution, craft, audit, and memory',
        p6HeadL: 'PRINCIPLES AND SETUP',
        p6HeadR: 'TASTE.MD + INSTALLATION',
        p6Install: '30-second installation',
        footBrand: 'PROBLEM-SOLVER SKILLS FIELD MANUAL',
        pageWord: 'PAGE'
      }
    },

    triage: [
      {
        id: 'messy',
        label: 'I have a messy problem and do not know where to start',
        summary: 'Pin the coordinates before proposing solutions, then split constraints you cannot move from blockers you can solve.',
        picks: [
          {
            cmd: '/compass',
            invoke: 'User',
            when: 'Context is scattered across goals, stakeholders, and deadlines, and you need coordinates before acting.',
            prompt: '/compass I have 8 weeks and $0 ad budget to validate a B2B product. Map the W coordinates and pick the first move.',
            output: 'A W-coordinate map (What, Who, Whose, Where, When, Why, Which) and one concrete next command.'
          },
          {
            cmd: '/frame',
            invoke: 'User',
            when: 'You already have a draft plan, but suspect a hidden assumption is steering you into the wrong problem.',
            prompt: '/frame Challenge my assumption that we need a full mobile app before validating demand.',
            output: 'Two explicit lists: Immutable Givens (design around them) vs Solvable Blockers (attack them), plus a locked attack plan.'
          },
          {
            cmd: '/double-click',
            invoke: 'User',
            when: 'Your initial prompt feels timid and settles for a 10% tweak instead of an order-of-magnitude leap.',
            prompt: '/double-click Zoom 100x deeper into this onboarding flow and demand an external proof bar.',
            output: 'An upgraded mission, implicit invariants exposed, and a falsifiable proof bar.'
          }
        ]
      },
      {
        id: 'sycophancy',
        label: 'My idea feels safe and the AI keeps agreeing with me',
        summary: 'Break tunnel vision by forcing non-interchangeable alternatives and rehearsing against an opponent who will not fold.',
        picks: [
          {
            cmd: '/diverge',
            invoke: 'User',
            when: 'Draft 1 looks reasonable, so you risk converging early without feeling what other paths you foreclose.',
            prompt: '/diverge Compare 3 non-interchangeable business models for this tool, sweep adjacent failures, and map opportunity costs.',
            output: 'Three structurally distinct paths that fail Swap-the-Headline, plus an Adjacent Failure Graveyard sweep.'
          },
          {
            cmd: '/debate-me',
            invoke: 'Model',
            when: 'You need to rehearse a high-stakes sales call, design review, or philosophical argument before stakes are live.',
            prompt: '/debate-me Act as a skeptical enterprise buyer who already runs this workflow in Excel and distrusts new tools.',
            output: 'Uncompromising stakeholder pushback followed by a surgical /debrief naming the exact phrasing that broke.'
          },
          {
            cmd: '/stress-test',
            invoke: 'User',
            when: 'You want to filter speculative noise and verify THE ONE load-bearing safety fact before committing.',
            prompt: '/stress-test Identify the single load-bearing safety fact in this launch plan and test its blast radius.',
            output: 'Blast-radius analysis and a verified Failure Modes Registry.'
          }
        ]
      },
      {
        id: 'slop',
        label: 'My UI or writing looks generic and AI-generated',
        summary: 'Lock surface intent, burn category clichés, delete decorative noise first, and verify every live state.',
        picks: [
          {
            cmd: '/craft-ui',
            invoke: 'User',
            when: 'You are designing a new interface or replacing a generic template with a product-specific visual system.',
            prompt: '/craft-ui Design a documentation site and PDF guide. Lock Operate + Read modes and ban dark neon, cream grounds, and 3 icon cards.',
            output: 'Locked surface intent modes, burned category defaults, 19 tactile engineering rules, and a DESIGN.md contract.'
          },
          {
            cmd: '/unslop',
            invoke: 'Model',
            when: 'The page, dashboard, or essay is already drafted, but carries AI visual tells or synthetic prose.',
            prompt: '/unslop Scan docs/index.html against the 20-item ban list and run the Real-State Test on every badge and metric.',
            output: 'Delete-first cleanup with zero invented facts, marking unverified claims as [Needs proof].'
          },
          {
            cmd: '/sculpt',
            invoke: 'User',
            when: 'You want one surgical pass using 7 verbs: distill, bolder, quieter, clarify, delight, harden, or polish.',
            prompt: '/sculpt distill and harden this checkout screen for mobile widths and empty states.',
            output: 'Targeted UI or prose refinement without throwing away the underlying identity.'
          }
        ]
      },
      {
        id: 'debug',
        label: 'A technical bug or metric makes no sense',
        summary: 'Ban speculative patches. Build a deterministic reproduction first and audit every number from raw records.',
        picks: [
          {
            cmd: '/diagnose',
            invoke: 'Model',
            when: 'Intermittent latency spikes, flaky bugs, or suspicious KPIs keep surviving quick fixes.',
            prompt: '/diagnose Production p99 latency doubles every Tuesday morning. Enforce Hard Gate P1 reproduction before proposing fixes.',
            output: 'Deterministic reproduction, 3 to 5 falsifiable hypotheses tested one variable at a time, and NUMBER-AUDIT.md.'
          },
          {
            cmd: '/granulate',
            invoke: 'User',
            when: 'You know the root cause, but the repair touches live systems and needs safe, reversible slices.',
            prompt: '/granulate Break this database migration into vertical test-verified slices with explicit Do Not Touch boundaries.',
            output: 'Ordered vertical milestones, protected invariants, Out-of-Scope walls, and rollback per risky step.'
          }
        ]
      },
      {
        id: 'drift',
        label: 'A long project is drifting or verification looks too clean',
        summary: 'Regain steering control with transparent triads, check what passing tests missed, and freeze only what matters.',
        picks: [
          {
            cmd: '/execute',
            invoke: 'User',
            when: 'Execution is moving quickly and you want full visibility into silent AI decisions and plan drift.',
            prompt: '/execute Run Milestone 2 with the Did / Will Do / Can Do triad and list every silent decision made.',
            output: 'Live triad report, independent proof, silent-decision disclosure, and formal Workflow Regret alerts.'
          },
          {
            cmd: '/audit',
            invoke: 'Model',
            when: 'Checks are green and the output looks polished, so you need an independent check against cognitive surrender.',
            prompt: '/audit Score Goal Fidelity and Craft independently (overall = min) and state what our verification missed.',
            output: 'Dual-axis isolated scores, Gate Integrity check, Sideways Sweep, and an Ownership Quiz.'
          },
          {
            cmd: '/checkpoint',
            invoke: 'User',
            when: 'A session is getting long or you are pausing work and want zero context rot tomorrow.',
            prompt: '/checkpoint Freeze current progress before we start the PDF layout.',
            output: 'Abstract + Top 5 Most Important facts + Bottom 3 Least Important items with Drift Guard.'
          }
        ]
      }
    ],

    cases: [
      {
        id: 'ui',
        name: 'UI craft',
        title: 'Designing and shipping a non-slop web interface',
        context: 'Building a documentation site and PDF guide that must hold up to a design jury without defaulting to generic AI patterns.',
        steps: [
          {
            moment: 'Starting from a blank page',
            without: 'The model outputs a dark-mode hero with ambient purple glow, three icon cards, and invented performance numbers.',
            cmd: '/craft-ui',
            after: 'Locks Operate and Read surface modes per region, burns three category defaults, and defines a Swiss token contract in DESIGN.md.'
          },
          {
            moment: 'Checking live references without copying brands',
            without: 'You rely on vague memory of popular SaaS landing pages.',
            cmd: '/investigate',
            after: 'Inspects 2 to 3 live references by job and separates structural lessons borrowed from brand flourishes not to copy.'
          },
          {
            moment: 'First layout feels predictable',
            without: 'You swap accent colors on the same two-column template.',
            cmd: '/diverge',
            after: 'Forces three structurally different interaction models passing Swap-the-Headline so you choose by utility, not paint.'
          },
          {
            moment: 'Build works, but subtle AI tells crept in',
            without: 'Eyebrows, decorative 01/02 numbers, arrows on buttons, and filler subtitles ship unnoticed.',
            cmd: '/unslop',
            after: 'Applies the 20-item ban list and Real-State Test, cutting decorative noise without inventing copy.'
          },
          {
            moment: 'Final check before publishing to GitHub Pages',
            without: 'You ship because the page compiles and looks tidy at one desktop width.',
            cmd: '/audit',
            after: 'Scores Goal Fidelity and Craft separately (overall = min), inspects mobile overflow and keyboard nav, and names what checks missed.'
          }
        ]
      },
      {
        id: 'startup',
        name: 'Startup validation',
        title: 'Testing a B2B product idea before writing production code',
        context: 'Solo founder, 8-week time horizon, $0 paid ad budget, and 10 hours per week available.',
        steps: [
          {
            moment: 'Setting candor and operating rules',
            without: 'The assistant stays polite and softens uncomfortable market objections.',
            cmd: '/calibrate',
            after: 'Locks Blunt candor in TASTE.md and activates attack-the-premise and break-one-rule.'
          },
          {
            moment: 'Tempted to build a full platform immediately',
            without: 'You spend six weeks coding features nobody committed to buy.',
            cmd: '/frame',
            after: 'Locks solo capacity and $0 ad budget as Immutable Givens and designs a narrow manual concierge wedge around them.'
          },
          {
            moment: 'Stuck on one obvious SaaS pricing model',
            without: 'You repeat the exact positioning that killed three earlier tools against WhatsApp and Excel.',
            cmd: '/diverge',
            after: 'Sweeps the Adjacent Failure Graveyard and compares SaaS, embedded workflow tool, and paid onboarding agency by opportunity cost.'
          },
          {
            moment: 'Rehearsing the first cold sales call',
            without: 'The model praises your slide deck and suggests minor wording tweaks.',
            cmd: '/debate-me',
            after: 'Simulates a skeptical buyer who refuses to fold, then runs /debrief to pinpoint the exact objection that broke your pitch.'
          },
          {
            moment: 'Deciding whether to continue after the pilot',
            without: 'Sunk-cost bias moves the goalposts after two weeks.',
            cmd: '/bet',
            after: 'Holds the pilot to a dated KILL / CONTINUE bar frozen before spending time or money.'
          }
        ]
      },
      {
        id: 'debug',
        name: 'Technical debugging',
        title: 'Resolving intermittent latency spikes and fragile state bugs',
        context: 'Production shows sporadic p99 latency spikes and race conditions that do not appear in basic local runs.',
        steps: [
          {
            moment: 'Tempted to ship speculative patches',
            without: 'Guesswork edits mask symptoms and create new regressions.',
            cmd: '/diagnose',
            after: 'Enforces Hard Gate P1: builds a deterministic reproduction signal, minimizes variables, and probes one hypothesis at a time.'
          },
          {
            moment: 'Fix passes unit tests, but concurrency is risky',
            without: 'Edge-case lock contention stays hidden until peak traffic.',
            cmd: '/stress-test',
            after: 'Identifies THE ONE load-bearing safety fact holding under concurrent state transitions and verifies it directly.'
          },
          {
            moment: 'Rolling out the repair safely',
            without: 'One large refactor touches healthy modules with no rollback path.',
            cmd: '/granulate',
            after: 'Marks healthy modules Do Not Touch and sequences vertical, test-verified repair slices with rollback per risky change.'
          },
          {
            moment: 'Preventing the same class of bug next month',
            without: 'The lesson stays buried in a closed pull request.',
            cmd: '/calibrate',
            after: 'Runs post-cycle /retro to convert the recurring root cause into a permanent structural check.'
          }
        ]
      },
      {
        id: 'essay',
        name: 'Essay and strategy',
        title: 'Writing an original argument without synthetic prose',
        context: 'Drafting a technical or philosophical essay that challenges conventional wisdom and must withstand expert scrutiny.',
        steps: [
          {
            moment: 'Opening with a broad, unfalsifiable claim',
            without: 'The draft reads like a smooth summary of common blog posts.',
            cmd: '/frame',
            after: 'Locks one falsifiable central thesis and exposes the hidden assumptions carrying it.'
          },
          {
            moment: 'Slippery terms blur the core argument',
            without: 'Words like "autonomy" or "alignment" shift meaning between paragraphs.',
            cmd: '/lexicon',
            after: 'Pins exact definitions in GLOSSARY.md and lists vague buzzwords under Avoid.'
          },
          {
            moment: 'Checking the strongest opposing view',
            without: 'The essay argues against a weak strawman.',
            cmd: '/investigate',
            after: 'Pulls primary texts (S1) and constructs a Mandatory Steelman Counter-Argument from the sharpest opposing tradition.'
          },
          {
            moment: 'Tightening structure and cutting AI cadence',
            without: 'Filler transitions, em-dash crutches, and "not just X, but Y" phrasing dilute the point.',
            cmd: '/sculpt',
            after: 'Runs the Skeleton Test with bolder + distill, then /unslop cuts 30%+ bloat and synthetic vocabulary.'
          }
        ]
      }
    ],

    layers: [
      { id: 0, name: 'Layer 0: Orientation, calibration and depth' },
      { id: 1, name: 'Layer 1: Framing, fog and ground truth' },
      { id: 2, name: 'Layer 2: Divergence, adversarial pressure and bets' },
      { id: 3, name: 'Layer 3: Granular attack, execution and reality grounding' },
      { id: 4, name: 'Layer 4: Craft, sculpting, anti-slop and materialization' },
      { id: 5, name: 'Layer 5: Independent audit, clarity, memory and meta' }
    ],

    skills: [
      { cmd: '/compass', layer: 0, invoke: 'User', job: 'Always the first step on a cold start: locate yourself via the W coordinates (What/Who/Whose/Where/When/Why/Which) and pick a route', notFor: 'Mid-journey skill selection once already underway (use /guide).', out: 'W-coordinate map and recommended next step.' },
      { cmd: '/guide', layer: 0, invoke: 'User', job: 'Mid-journey suite map: ask which skill, flow, or phase-boundary move (Continue/Clear/Checkpoint/Subagent/Compact) comes next', notFor: 'Cold-start orientation on a new foggy problem (use /compass first).', out: 'Verified next command, minimal chain, and phase-boundary call.' },
      { cmd: '/calibrate', layer: 0, invoke: 'User', job: 'Define the operating rules of your mind (TASTE.md), toggle principles, or run post-cycle /retro', notFor: 'Planning a single task or feature.', out: 'Local TASTE.md Mind Operating Contract.' },
      { cmd: '/double-click', layer: 0, invoke: 'User', job: 'Zoom 100x deeper into a prompt or sub-problem before committing effort', notFor: 'Routine mechanical edits.', out: 'Upgraded scope, exposed invariants, external proof bar.' },
      { cmd: '/frame', layer: 1, invoke: 'User', job: 'Challenge premises by posture, split Immutable Givens vs Solvable Blockers, and lock an attack plan', notFor: 'Generating 3 orthogonal concepts (use /diverge).', out: 'Immutable Givens, Solvable Blockers, locked plan.' },
      { cmd: '/wayfind', layer: 1, invoke: 'User', job: 'Chart multi-session fog, break deadlocks with Oblique Strategies, and log steps in STATE.md', notFor: 'Quick single-turn lookups.', out: 'Updated STATE.md and lateral unblock move.' },
      { cmd: '/lexicon', layer: 1, invoke: 'Model', job: 'Kill equivocation in GLOSSARY.md (Avoid aliases), log hard-to-reverse ADRs, and trace record history', notFor: 'Marketing copywriting.', out: 'GLOSSARY.md entries and ADR log.' },
      { cmd: '/investigate', layer: 1, invoke: 'Model', job: 'Primary-source research (Quick Recon / Deep Dossier), bias scan, counter-argument, freshness stamp', notFor: 'Truth that lives only inside another person (use /ask-others).', out: 'Cited dossier with Mandatory Steelman counter-view.' },
      { cmd: '/ask-others', layer: 1, invoke: 'Model', job: 'When facts exceed AI visibility, draft crisp async inquiries or field verification steps', notFor: 'Facts verifiable from primary docs or code.', out: 'Non-leading outreach draft or field check.' },
      { cmd: '/diverge', layer: 2, invoke: 'User', job: 'Compare 3 to 4 non-interchangeable paths, sweep adjacent failures, feel opportunity costs, and graft wins', notFor: 'Polishing one already-chosen draft (use /sculpt).', out: 'Orthogonal options + Adjacent Failure sweep.' },
      { cmd: '/stress-test', layer: 2, invoke: 'User', job: 'Scope-dial review with proven adversaries, THE ONE Blast Radius check, and Failure Modes Registry', notFor: 'Live conversational roleplay (use /debate-me).', out: 'Verified safety fact + Failure Modes Registry.' },
      { cmd: '/debate-me', layer: 2, invoke: 'Model', job: 'Uncompromising stakeholder roleplay or philosophical debate plus surgical /debrief', notFor: 'Collaborative brainstorming.', out: 'Live pushback + /debrief of exact weak points.' },
      { cmd: '/diagnose', layer: 2, invoke: 'Model', job: 'Six-phase scientific root-cause loop plus 7-question audit for numbers, metrics, and projections', notFor: 'Speculative patching without a reproduction.', out: 'Deterministic repro, verified root cause, NUMBER-AUDIT.md.' },
      { cmd: '/bet', layer: 2, invoke: 'User', job: 'Freeze Decisions-Before-Spend and dated KILL / CONTINUE bars plus cheap HTML or script prototypes', notFor: 'Full production engineering.', out: 'Signed bet contract + throwaway prototype.' },
      { cmd: '/granulate', layer: 3, invoke: 'User', job: 'Turn a big goal into vertical verifiable milestones, protected invariants, and Out-of-Scope walls', notFor: 'Executing code directly (use /execute).', out: 'Ordered vertical slices with objective proof.' },
      { cmd: '/execute', layer: 3, invoke: 'User', job: 'Run the Did / Will Do / Can Do triad, verify independent proof, and debate Workflow Regrets', notFor: 'Open-ended ideation.', out: 'Triad report, silent-decision log, verified delivery.' },
      { cmd: '/guard', layer: 3, invoke: 'Model', job: 'Enforce governing laws of the active universe across 3 irreversibility tiers plus optional Scope Freeze', notFor: 'Aesthetic preferences.', out: 'Hard-stop check before irreversible commitments.' },
      { cmd: '/craft-ui', layer: 4, invoke: 'User', job: 'Standalone UI studio: surface intent modes, anti-convergence, 19 tactile rules, DESIGN.md, 1:1 mode', notFor: 'Copy-only cleanup on finished pages (use /unslop).', out: 'Implemented UI + living DESIGN.md contract.' },
      { cmd: '/sculpt', layer: 4, invoke: 'User', job: 'Apply 7 dialectical verbs (distill, bolder, quieter, clarify, delight, harden, polish)', notFor: 'Greenfield identity creation.', out: 'Surgical refinement across UI or prose.' },
      { cmd: '/unslop', layer: 4, invoke: 'Model', job: 'Delete-first anti-slop scalpel: 20-item ban list, Real-State Test, and Zero-Invention Rewrite', notFor: 'Adding new features or redesigning layouts.', out: 'Cleaned artifact or CLEAN verdict.' },
      { cmd: '/materialize', layer: 4, invoke: 'User', job: 'Turn ideas into concrete tools, diagrams, docs, or reactive Decision Surfaces', notFor: 'Staying in abstract discussion.', out: 'Working artifact or interactive Decision Surface.' },
      { cmd: '/audit', layer: 5, invoke: 'Model', job: 'Dual-axis isolated evaluation (Fidelity vs Craft, overall = min), Gate Integrity, Sideways Sweep', notFor: 'Silently editing files during an audit.', out: 'Dual-axis score, missed-check report, Ownership Quiz.' },
      { cmd: '/human', layer: 5, invoke: 'User', job: 'Hit the emergency brake and re-explain plainly with zero jargon or defensive filler', notFor: 'Writing formal specifications.', out: 'Plain-language reset.' },
      { cmd: '/checkpoint', layer: 5, invoke: 'User', job: 'Save or restore Abstract, Top 5 Most Important, and Bottom 3 Least Important with Drift Guard', notFor: 'Git commit messages.', out: 'Compact cross-session memory handoff.' },
      { cmd: '/teach', layer: 5, invoke: 'User', job: 'Primary-source deliberate tutoring balancing Knowledge clarity with active-retrieval Skill difficulty', notFor: 'Passive executive summaries.', out: 'Active-retrieval exercises grounded in primary sources.' },
      { cmd: '/to-skill', layer: 5, invoke: 'User', job: 'Author new skills, distill live workflows, or trim bloat under the 6-section 100x contract', notFor: 'One-off prompts.', out: 'Validated SKILL.md passing repo checks.' }
    ],

    principles: [
      { id: 'break-one-rule', fires: 'Rules, norms, or constraints seem to create the deadlock' },
      { id: 'oblique-strategies', fires: 'Linear reasoning loops or stalls in the same local optimum' },
      { id: 'attack-the-premise', fires: 'Two attempts sharing premise X fail, or user premise has a hidden flaw' },
      { id: 'subtract-before-you-add', fires: 'Expanding a cluttered plan, interface, argument, or scope' },
      { id: 'redesign-from-first-principles', fires: 'Grafting new ideas onto an existing structure or integrating changes' },
      { id: 'laziness-protocol', fires: 'Adding layers, bureaucracy, or unnecessary surface area' },
      { id: 'build-the-lever', fires: 'Work is non-trivial, repeated, or needs rerunnable verification' },
      { id: 'explain-the-number', fires: 'Any quantitative claim, KPI, projection, or benchmark appears' },
      { id: 'minimize-reader-load', fires: 'A decision brief, diagram, doc, or UI asks for human attention' },
      { id: 'experience-first', fires: 'Internal neatness or abstract elegance competes with human outcome' },
      { id: 'exhaust-the-design-space', fires: 'A high-stakes or novel choice risks premature convergence on draft 1' },
      { id: 'prove-it-works', fires: 'Verification relies on self-reports, vibes, or plausible prose' },
      { id: 'no-cognitive-surrender', fires: 'High-stakes work risks rubber-stamping polish, silent defaults, or comprehension debt' }
    ]
  },

  es: {
    pdfFile: './problem-solver-skills-guide-es.pdf',
    printFile: './guide-print.html?lang=es',
    ui: {
      pageTitle: 'Problem-Solver Skills',
      nav: { triage: 'Diagnóstico', cases: 'Casos', catalog: 'Catálogo', principles: 'Principios', install: 'Instalar' },
      downloadPdf: 'Descargar PDF',
      downloadPdfFull: 'Descargar Manual A4 (PDF)',
      inspectPrint: 'Ver edición impresa ↗',
      heroTitle: '¿Qué tenés trabado ahora?',
      heroLead: 'Un exoesqueleto cognitivo de 26 skills y 13 principios para simbiosis humano-LLM. Elegí la situación más cercana a la tuya para ver el comando exacto, un prompt listo y qué te devuelve.',
      facts: ['Skills totales', 'Invocados por usuario', 'Invocados por modelo', 'Principios'],
      invokedSuffix: 'invocado',
      whenLabel: 'Cuándo correrlo',
      promptLabel: 'Prompt de ejemplo',
      outputLabel: 'Qué te devuelve',
      copyPrompt: 'Copiar prompt',
      copied: 'Copiado',
      casesTitle: 'Cómo funcionan en tareas concretas',
      stepPrefix: 'Paso',
      withoutSkill: 'Sin el skill',
      runLabel: 'Ejecutá',
      whatChanges: 'Qué cambia',
      catalogTitle: 'Catálogo completo de 26 skills',
      catalogLead: '18 orquestadores invocados por vos consumen cero contexto hasta que los escribís; 8 módulos de modelo se activan cuando el flujo los necesita.',
      searchPlaceholder: 'Filtrar por comando o tarea...',
      filterAll: 'Todos 26',
      filterUser: 'Usuario 18',
      filterModel: 'Modelo 8',
      details: 'Detalles',
      close: 'Cerrar',
      concreteOutput: 'Salida concreta',
      notForLabel: 'No confundir con',
      copyPrefix: 'Copiar',
      emptyPrefix: 'Ningún skill coincide con',
      emptyHint: 'Borrá la búsqueda o volvé a Todos 26.',
      resetFilters: 'Restablecer filtros',
      principlesTitle: '13 principios configurables',
      principlesLead: 'Lentes atómicos que se cargan solo cuando salta su disparador o cuando los priorizás en tu TASTE.md local.',
      installTitle: 'Instalación en 30 segundos',
      installLead: 'Repositorio standalone. Se vincula en tu agente sin pisar skills existentes.',
      firstThree: 'Primeros tres comandos',
      quickstart: [
        { cmd: '/calibrate', desc: 'Definí franqueza, límites de autonomía y principios activos en TASTE.md.' },
        { cmd: '/compass', desc: 'Fijá coordenadas con las preguntas W antes de ejecutar nada.' },
        { cmd: '/frame', desc: 'Separá Immutable Givens de Solvable Blockers y cerrá el plan.' }
      ],
      targetPrefix: 'Destino:',
      copySetup: 'Copiar instalación',
      footer: {
        philosophy: 'Filosofía ↗',
        architecture: 'Arquitectura ↗',
        workflows: 'Workflows ↗',
        pdf: 'Manual A4 (PDF)',
        license: 'Licencia MIT ↗'
      },
      print: {
        coverEdition: 'MANUAL DE CAMPO / EDICIÓN A4',
        coverThesis: 'Un exoesqueleto cognitivo de 26 skills y 13 principios diseñado para simbiosis humano-LLM. Vos mantenés el volante, el criterio y las decisiones finales; el modelo absorbe la investigación en fuentes primarias, el stress-test adversarial y el diseño sin slop.',
        contents: 'CONTENIDO',
        pageCol: 'PÁG.',
        toc: [
          ['Diagnóstico rápido: ¿Qué tenés trabado ahora?', '02'],
          ['Casos concretos: UI craft, Startup, Debugging, Ensayo', '03'],
          ['Catálogo completo: Capas 0 a 2', '04'],
          ['Catálogo completo: Capas 3 a 5', '05'],
          ['13 principios configurables e instalación en 30 segundos', '06']
        ],
        p2HeadL: 'DIAGNÓSTICO RÁPIDO',
        p2HeadR: 'QUÉ EJECUTAR AHORA',
        p2Sub: 'Emparejá tu fricción actual con el comando exacto y su salida esperada.',
        p2When: 'Cuándo:',
        p2Out: 'Salida:',
        p3HeadL: 'CASOS CONCRETOS',
        p3HeadR: 'SIN SKILL / COMANDO / QUÉ CAMBIA',
        p4HeadL: 'CATÁLOGO DE SKILLS',
        p4HeadR: 'CAPAS 0 A 2 (14 SKILLS)',
        p4Title: 'Orientación, encuadre y presión adversarial',
        p5HeadL: 'CATÁLOGO DE SKILLS',
        p5HeadR: 'CAPAS 3 A 5 (12 SKILLS)',
        p5Title: 'Ejecución, craft, auditoría y memoria',
        p6HeadL: 'PRINCIPIOS E INSTALACIÓN',
        p6HeadR: 'TASTE.MD + SETUP',
        p6Install: 'Instalación en 30 segundos',
        footBrand: 'PROBLEM-SOLVER SKILLS MANUAL DE CAMPO',
        pageWord: 'PÁG.'
      }
    },

    triage: [
      {
        id: 'messy',
        label: 'Tengo un problema confuso y no sé por dónde empezar',
        summary: 'Fijá coordenadas antes de proponer soluciones y separá las restricciones inamovibles de los bloqueos resolubles.',
        picks: [
          {
            cmd: '/compass',
            invoke: 'User',
            when: 'El contexto está disperso entre objetivos, personas y plazos, y necesitás ubicarte antes de actuar.',
            prompt: '/compass Tengo 8 semanas y $0 de pauta para validar un producto B2B. Mapeá las coordenadas W y definí el primer paso.',
            output: 'Mapa de coordenadas W (Qué, Quién, De quién, Dónde, Cuándo, Por qué, Cuál) y un próximo comando concreto.'
          },
          {
            cmd: '/frame',
            invoke: 'User',
            when: 'Ya tenés un borrador de plan, pero sospechás que un supuesto oculto te está llevando al problema equivocado.',
            prompt: '/frame Cuestioná mi supuesto de que necesitamos una app móvil completa antes de validar demanda.',
            output: 'Dos listas explícitas: Immutable Givens (diseñar alrededor) vs Solvable Blockers (atacar) y un plan cerrado.'
          },
          {
            cmd: '/double-click',
            invoke: 'User',
            when: 'Tu prompt inicial quedó tímido y se conforma con un ajuste del 10% en vez de un salto de orden de magnitud.',
            prompt: '/double-click Profundizá 100x en este flujo de onboarding y exigí una barra de prueba externa.',
            output: 'Misión elevada, invariantes implícitos expuestos y una barra de verificación falsable.'
          }
        ]
      },
      {
        id: 'sycophancy',
        label: 'Mi idea se siente segura y la IA me da la razón en todo',
        summary: 'Rompé la visión de túnel forzando alternativas no intercambiables y ensayando contra un oponente que no cede.',
        picks: [
          {
            cmd: '/diverge',
            invoke: 'User',
            when: 'El primer borrador parece razonable y corrés el riesgo de converger temprano sin ver qué caminos descartás.',
            prompt: '/diverge Compará 3 modelos de negocio no intercambiables para esta herramienta, revisá fracasos adyacentes y mapeá costos de oportunidad.',
            output: 'Tres caminos estructuralmente distintos que fallan Swap-the-Headline y un barrido de fracasos previos.'
          },
          {
            cmd: '/debate-me',
            invoke: 'Model',
            when: 'Necesitás ensayar una llamada de venta, revisión de diseño o argumento filosófico antes de salir a escena.',
            prompt: '/debate-me Actuá como un comprador enterprise escéptico que ya resuelve esto en Excel y desconfía de herramientas nuevas.',
            output: 'Objeciones firmes en vivo seguidas de un /debrief quirúrgico indicando dónde se rompió tu argumento.'
          },
          {
            cmd: '/stress-test',
            invoke: 'User',
            when: 'Querés filtrar ruido especulativo y verificar EL dato de seguridad crítico antes de comprometer recursos.',
            prompt: '/stress-test Identificá el único supuesto crítico de seguridad en este lanzamiento y medí su radio de impacto.',
            output: 'Análisis de blast radius y un registro verificado de modos de fallo.'
          }
        ]
      },
      {
        id: 'slop',
        label: 'Mi UI o texto se ven genéricos y hechos por IA',
        summary: 'Definí la intención de cada superficie, quemá clichés de categoría, borrá ruido decorativo primero y verificá cada estado.',
        picks: [
          {
            cmd: '/craft-ui',
            invoke: 'User',
            when: 'Estás diseñando una interfaz nueva o reemplazando una plantilla genérica por un sistema visual propio.',
            prompt: '/craft-ui Diseñá una web de documentación y guía PDF. Fijá modos Operate + Read y prohibí neón oscuro, fondos crema y 3 cards con íconos.',
            output: 'Modos de superficie cerrados, clichés descartados, 19 reglas táctiles aplicadas y contrato DESIGN.md.'
          },
          {
            cmd: '/unslop',
            invoke: 'Model',
            when: 'La página, dashboard o ensayo ya está armado, pero arrastra tics visuales de IA o prosa sintética.',
            prompt: '/unslop Auditá docs/index.html contra la banlist de 20 ítems y corré el Real-State Test en cada badge y métrica.',
            output: 'Limpieza por eliminación sin inventar datos, marcando afirmaciones sin respaldo como [Needs proof].'
          },
          {
            cmd: '/sculpt',
            invoke: 'User',
            when: 'Querés una pasada quirúrgica usando 7 verbos: distill, bolder, quieter, clarify, delight, harden o polish.',
            prompt: '/sculpt Aplicá distill y harden a esta pantalla de checkout para ancho móvil y estados vacíos.',
            output: 'Refinamiento puntual en UI o texto sin destruir la identidad base.'
          }
        ]
      },
      {
        id: 'debug',
        label: 'Un bug técnico o una métrica no tienen sentido',
        summary: 'Prohibí parches a ciegas. Construí una reproducción determinística primero y auditá cada número desde datos crudos.',
        picks: [
          {
            cmd: '/diagnose',
            invoke: 'Model',
            when: 'Picos intermitentes de latencia, bugs esquivos o KPIs dudosos sobreviven a arreglos rápidos.',
            prompt: '/diagnose La latencia p99 en producción se duplica cada martes a la mañana. Exigí reproducción Hard Gate P1 antes de proponer arreglos.',
            output: 'Reproducción determinística, 3 a 5 hipótesis falsables probadas de a una y NUMBER-AUDIT.md.'
          },
          {
            cmd: '/granulate',
            invoke: 'User',
            when: 'Ya sabés la causa raíz, pero el arreglo toca sistemas vivos y necesita cortes seguros y reversibles.',
            prompt: '/granulate Dividí esta migración de base de datos en slices verticales verificables con límites claros de Do Not Touch.',
            output: 'Hitos verticales ordenados, invariantes protegidos, muros Out-of-Scope y rollback por cambio riesgoso.'
          }
        ]
      },
      {
        id: 'drift',
        label: 'Un proyecto largo se está desviando o todo parece demasiado verde',
        summary: 'Recuperá el volante con tríadas transparentes, revisá qué omitieron los tests y congelá solo lo esencial.',
        picks: [
          {
            cmd: '/execute',
            invoke: 'User',
            when: 'La ejecución avanza rápido y necesitás visibilidad total de decisiones silenciosas y desvíos del plan.',
            prompt: '/execute Ejecutá el Hito 2 con la tríada Did / Will Do / Can Do y listá cada decisión silenciosa tomada.',
            output: 'Reporte en vivo de la tríada, prueba independiente, registro de decisiones silenciosas y alertas Workflow Regret.'
          },
          {
            cmd: '/audit',
            invoke: 'Model',
            when: 'Los chequeos dan verde y la salida se ve prolija, pero necesitás una verificación independiente contra la rendición cognitiva.',
            prompt: '/audit Puntuá Goal Fidelity y Craft por separado (overall = min) y decime qué omitió nuestra verificación.',
            output: 'Puntajes aislados por eje, chequeo Gate Integrity, Sideways Sweep y un Ownership Quiz.'
          },
          {
            cmd: '/checkpoint',
            invoke: 'User',
            when: 'La sesión se alargó o frenás por hoy y querés retomar mañana sin pérdida de contexto.',
            prompt: '/checkpoint Congelá el progreso actual antes de pasar al diseño del PDF.',
            output: 'Abstract + Top 5 hechos críticos + Bottom 3 temas cerrados con Drift Guard.'
          }
        ]
      }
    ],

    cases: [
      {
        id: 'ui',
        name: 'UI craft',
        title: 'Diseñar y publicar una interfaz web sin AI slop',
        context: 'Construir una web de documentación y una guía PDF que resistan un jurado de diseño sin caer en plantillas genéricas de IA.',
        steps: [
          {
            moment: 'Arrancar desde una página en blanco',
            without: 'El modelo entrega un hero oscuro con brillo violeta, tres cards con íconos y métricas inventadas.',
            cmd: '/craft-ui',
            after: 'Fija modos Operate y Read por región, quema tres clichés de categoría y define un contrato suizo en DESIGN.md.'
          },
          {
            moment: 'Revisar referencias reales sin copiar marcas',
            without: 'Dependés de recuerdos vagos de landings SaaS populares.',
            cmd: '/investigate',
            after: 'Inspecciona 2 a 3 referencias reales por tarea y separa patrones estructurales de adornos de marca que no se copian.'
          },
          {
            moment: 'El primer layout se siente predecible',
            without: 'Solo cambiás colores sobre la misma plantilla de dos columnas.',
            cmd: '/diverge',
            after: 'Fuerza tres modelos de interacción distintos que pasan Swap-the-Headline para elegir por utilidad, no por pintura.'
          },
          {
            moment: 'Funciona, pero se colaron tics de IA',
            without: 'Eyebrows, numeraciones 01/02, flechas en botones y subtítulos de relleno pasan desapercibidos.',
            cmd: '/unslop',
            after: 'Aplica la banlist de 20 ítems y el Real-State Test, recortando ruido decorativo sin inventar texto.'
          },
          {
            moment: 'Chequeo final antes de publicar en GitHub Pages',
            without: 'Publicás porque compila y se ve ordenado en un solo ancho de escritorio.',
            cmd: '/audit',
            after: 'Puntúa Fidelidad y Craft por separado (overall = min), revisa overflow móvil y teclado, y nombra qué faltó verificar.'
          }
        ]
      },
      {
        id: 'startup',
        name: 'Validación startup',
        title: 'Probar una idea B2B antes de escribir código de producción',
        context: 'Fundador solo, horizonte de 8 semanas, $0 en pauta paga y 10 horas semanales disponibles.',
        steps: [
          {
            moment: 'Definir franqueza y reglas de juego',
            without: 'El asistente se mantiene cortés y suaviza objeciones incómodas del mercado.',
            cmd: '/calibrate',
            after: 'Bloquea franqueza Blunt en TASTE.md y activa attack-the-premise y break-one-rule.'
          },
          {
            moment: 'Tentación de programar una plataforma completa',
            without: 'Pasás seis semanas codeando features que nadie se comprometió a pagar.',
            cmd: '/frame',
            after: 'Fija tu capacidad individual y $0 de pauta como Immutable Givens y diseña una cuña concierge manual.'
          },
          {
            moment: 'Atrapado en un solo modelo SaaS obvio',
            without: 'Repetís el posicionamiento con el que murieron tres herramientas previas contra WhatsApp y Excel.',
            cmd: '/diverge',
            after: 'Revisa fracasos previos y compara SaaS, herramienta embebida y onboarding pago por costo de oportunidad.'
          },
          {
            moment: 'Ensayar la primera llamada de venta en frío',
            without: 'El modelo elogia tu deck y sugiere retoques menores de redacción.',
            cmd: '/debate-me',
            after: 'Simula un comprador escéptico que no cede y corre /debrief para marcar la objeción exacta que rompió tu pitch.'
          },
          {
            moment: 'Decidir si seguir después del piloto',
            without: 'El sesgo de costo hundido corre el arco a las dos semanas.',
            cmd: '/bet',
            after: 'Te sostiene frente a la barra fechada de KILL / CONTINUE congelada antes de gastar tiempo o dinero.'
          }
        ]
      },
      {
        id: 'debug',
        name: 'Debugging técnico',
        title: 'Resolver picos intermitentes de latencia y bugs de estado',
        context: 'Producción muestra picos esporádicos de p99 y condiciones de carrera que no aparecen en pruebas locales simples.',
        steps: [
          {
            moment: 'Tentación de probar parches especulativos',
            without: 'Los cambios a ciegas tapan síntomas e introducen regresiones nuevas.',
            cmd: '/diagnose',
            after: 'Aplica Hard Gate P1: construye una reproducción determinística, minimiza variables y prueba una hipótesis por vez.'
          },
          {
            moment: 'El arreglo pasa tests unitarios, pero hay concurrencia',
            without: 'La contención de locks queda oculta hasta el pico de tráfico.',
            cmd: '/stress-test',
            after: 'Aísla EL dato crítico de seguridad bajo transiciones concurrentes y lo verifica directamente.'
          },
          {
            moment: 'Desplegar la corrección sin romper módulos sanos',
            without: 'Un refactor gigante toca módulos estables sin plan de rollback.',
            cmd: '/granulate',
            after: 'Marca módulos sanos como Do Not Touch y ordena slices verticales verificados con rollback por cambio.'
          },
          {
            moment: 'Evitar que vuelva el mismo tipo de bug',
            without: 'La lección queda enterrada en un pull request cerrado.',
            cmd: '/calibrate',
            after: 'Corre /retro al cerrar el ciclo para convertir la causa raíz en un chequeo estructural permanente.'
          }
        ]
      },
      {
        id: 'essay',
        name: 'Ensayo y estrategia',
        title: 'Escribir un argumento original sin prosa sintética',
        context: 'Redactar un ensayo técnico o filosófico que desafíe el consenso y soporte revisión de expertos.',
        steps: [
          {
            moment: 'Arrancar con una tesis amplia e infalsable',
            without: 'El borrador suena como un resumen prolijo de blogs comunes.',
            cmd: '/frame',
            after: 'Cierra una única tesis central falsable y expone los supuestos ocultos que la sostienen.'
          },
          {
            moment: 'Términos ambiguos diluyen el argumento',
            without: 'Palabras como "autonomía" o "alineación" cambian de sentido entre párrafos.',
            cmd: '/lexicon',
            after: 'Fija definiciones exactas en GLOSSARY.md y lista términos vagos bajo Avoid.'
          },
          {
            moment: 'Contrastar contra la mejor postura rival',
            without: 'El texto discute contra un hombre de paja débil.',
            cmd: '/investigate',
            after: 'Trae textos primarios (S1) y construye el contraargumento steelman más fuerte de la tradición opuesta.'
          },
          {
            moment: 'Apretar estructura y limpiar cadencia de IA',
            without: 'Transiciones de relleno, guiones largos y frases "no solo X, sino Y" debilitan la lectura.',
            cmd: '/sculpt',
            after: 'Aplica Skeleton Test con bolder + distill, y luego /unslop recorta 30%+ de peso muerto y léxico sintético.'
          }
        ]
      }
    ],

    layers: [
      { id: 0, name: 'Capa 0: Orientación, calibración y profundidad' },
      { id: 1, name: 'Capa 1: Encuadre, niebla y fuentes primarias' },
      { id: 2, name: 'Capa 2: Divergencia, presión adversarial y apuestas' },
      { id: 3, name: 'Capa 3: Ataque granular, ejecución y límites reales' },
      { id: 4, name: 'Capa 4: Craft, escultura, anti-slop y materialización' },
      { id: 5, name: 'Capa 5: Auditoría independiente, claridad, memoria y meta' }
    ],

    skills: [
      { cmd: '/compass', layer: 0, invoke: 'User', job: 'Siempre el primer paso al arrancar en frío: ubicarte con las coordenadas W (Qué/Quién/De quién/Dónde/Cuándo/Por qué/Cuál) y elegir ruta', notFor: 'Elegir el próximo skill cuando ya estás arrancado (usá /guide).', out: 'Mapa W y próximo paso recomendado.' },
      { cmd: '/guide', layer: 0, invoke: 'User', job: 'Mapa de la suite cuando ya estás arrancado: preguntá qué skill, flujo o corte de fase (Continue/Clear/Checkpoint/Subagent/Compact) sigue', notFor: 'Arranque en frío sobre un problema confuso (usá /compass primero).', out: 'Próximo comando verificado, cadena mínima y decisión de corte de fase.' },
      { cmd: '/calibrate', layer: 0, invoke: 'User', job: 'Definir tu contrato operativo mental (TASTE.md), activar principios o correr /retro', notFor: 'Planificar una tarea o feature puntual.', out: 'Contrato local TASTE.md.' },
      { cmd: '/double-click', layer: 0, invoke: 'User', job: 'Profundizar 100x un prompt o subproblema antes de comprometer esfuerzo', notFor: 'Ediciones mecánicas de rutina.', out: 'Alcance elevado, invariantes y barra de prueba.' },
      { cmd: '/frame', layer: 1, invoke: 'User', job: 'Desafiar premisas, separar Immutable Givens de Solvable Blockers y cerrar plan de ataque', notFor: 'Generar 3 caminos divergentes (usá /diverge).', out: 'Givens, Blockers y plan de ataque cerrado.' },
      { cmd: '/wayfind', layer: 1, invoke: 'User', job: 'Mapear niebla en proyectos largos, destrabar loops con Oblique Strategies y registrar STATE.md', notFor: 'Consultas rápidas de un turno.', out: 'STATE.md actualizado y desbloqueo lateral.' },
      { cmd: '/lexicon', layer: 1, invoke: 'Model', job: 'Eliminar ambigüedad en GLOSSARY.md (alias Avoid), registrar ADRs y trazar historial', notFor: 'Redacción publicitaria.', out: 'Entradas en GLOSSARY.md y registro ADR.' },
      { cmd: '/investigate', layer: 1, invoke: 'Model', job: 'Investigación en fuentes primarias (Quick Recon / Deep Dossier), sesgos y contraargumento steelman', notFor: 'Hechos que solo sabe otra persona (usá /ask-others).', out: 'Dossier citado con contraargumento steelman.' },
      { cmd: '/ask-others', layer: 1, invoke: 'Model', job: 'Cuando la verdad excede a la IA, redactar consultas claras o pasos de verificación en campo', notFor: 'Datos verificables en docs o código.', out: 'Mensaje no tendencioso o chequeo de campo.' },
      { cmd: '/diverge', layer: 2, invoke: 'User', job: 'Comparar 3 a 4 caminos no intercambiables, barrer fracasos adyacentes y medir costo de oportunidad', notFor: 'Pulir una dirección ya elegida (usá /sculpt).', out: 'Opciones ortogonales y barrido de fracasos.' },
      { cmd: '/stress-test', layer: 2, invoke: 'User', job: 'Revisión adversarial con dial de alcance, chequeo Blast Radius y Failure Modes Registry', notFor: 'Roleplay conversacional en vivo (usá /debate-me).', out: 'Dato crítico verificado y registro de fallos.' },
      { cmd: '/debate-me', layer: 2, invoke: 'Model', job: 'Roleplay exigente con stakeholders o debate filosófico más /debrief quirúrgico', notFor: 'Lluvia de ideas colaborativa.', out: 'Debate en vivo y /debrief de puntos débiles.' },
      { cmd: '/diagnose', layer: 2, invoke: 'Model', job: 'Loop científico de causa raíz en 6 fases y auditoría de 7 preguntas para números y métricas', notFor: 'Parchear sin reproducción determinística.', out: 'Repro determinística, causa raíz y NUMBER-AUDIT.md.' },
      { cmd: '/bet', layer: 2, invoke: 'User', job: 'Congelar Decisions-Before-Spend, barras fechadas KILL / CONTINUE y prototipos baratos', notFor: 'Ingeniería completa de producción.', out: 'Contrato de apuesta y prototipo descartable.' },
      { cmd: '/granulate', layer: 3, invoke: 'User', job: 'Convertir una meta grande en hitos verticales verificables, invariantes y muros Out-of-Scope', notFor: 'Ejecutar código directamente (usá /execute).', out: 'Slices verticales ordenados con prueba objetiva.' },
      { cmd: '/execute', layer: 3, invoke: 'User', job: 'Correr la tríada Did / Will Do / Can Do, verificar pruebas independientes y debatir Workflow Regrets', notFor: 'Ideación abierta.', out: 'Reporte de tríada, decisiones silenciosas y entrega.' },
      { cmd: '/guard', layer: 3, invoke: 'Model', job: 'Aplicar leyes reales de caja, tiempo, normativa y confianza en 3 niveles de irreversibilidad', notFor: 'Preferencias estéticas.', out: 'Freno obligatorio ante puertas de un solo sentido.' },
      { cmd: '/craft-ui', layer: 4, invoke: 'User', job: 'Estudio UI standalone: modos de superficie, anti-convergencia, 19 reglas táctiles y DESIGN.md', notFor: 'Solo limpiar texto en pantallas terminadas (usá /unslop).', out: 'UI implementada y contrato DESIGN.md.' },
      { cmd: '/sculpt', layer: 4, invoke: 'User', job: 'Aplicar 7 verbos dialécticos (distill, bolder, quieter, clarify, delight, harden, polish)', notFor: 'Crear identidad desde cero.', out: 'Refinamiento puntual en UI o texto.' },
      { cmd: '/unslop', layer: 4, invoke: 'Model', job: 'Bisturí anti-slop por eliminación: banlist de 20 ítems, Real-State Test y reescritura sin inventar', notFor: 'Agregar features o rediseñar layouts.', out: 'Artefacto limpio o veredicto CLEAN.' },
      { cmd: '/materialize', layer: 4, invoke: 'User', job: 'Convertir ideas en herramientas concretas, diagramas, documentos o Decision Surfaces reactivas', notFor: 'Quedarse en discusión abstracta.', out: 'Entregable funcional o Decision Surface.' },
      { cmd: '/audit', layer: 5, invoke: 'Model', job: 'Evaluación aislada en dos ejes (Fidelidad vs Craft, overall = min), Gate Integrity y Sideways Sweep', notFor: 'Editar archivos en silencio durante la auditoría.', out: 'Puntaje por eje, omisiones y Ownership Quiz.' },
      { cmd: '/human', layer: 5, invoke: 'User', job: 'Tirar del freno de mano y volver a explicar en lenguaje llano sin jerga ni relleno', notFor: 'Escribir especificaciones técnicas formales.', out: 'Explicación llana inmediata.' },
      { cmd: '/checkpoint', layer: 5, invoke: 'User', job: 'Guardar o restaurar Abstract, Top 5 críticos y Bottom 3 cerrados con Drift Guard', notFor: 'Mensajes de commit en Git.', out: 'Handoff compacto entre sesiones.' },
      { cmd: '/teach', layer: 5, invoke: 'User', job: 'Tutoría deliberada con fuentes primarias combinando claridad con recuperación activa', notFor: 'Resúmenes ejecutivos pasivos.', out: 'Ejercicios de comprensión activa con fuentes.' },
      { cmd: '/to-skill', layer: 5, invoke: 'User', job: 'Crear nuevos skills, destilar workflows reales o recortar peso bajo el contrato de 6 secciones', notFor: 'Prompts descartables de una sola vez.', out: 'SKILL.md validado contra los tests del repo.' }
    ],

    principles: [
      { id: 'break-one-rule', fires: 'Las reglas, normas o restricciones parecen causar el bloqueo' },
      { id: 'oblique-strategies', fires: 'El razonamiento lineal entra en loop o queda en el mismo óptimo local' },
      { id: 'attack-the-premise', fires: 'Dos intentos con la misma premisa fallan o el planteo tiene un fallo oculto' },
      { id: 'subtract-before-you-add', fires: 'Un plan, interfaz, argumento o alcance está creciendo con ruido' },
      { id: 'redesign-from-first-principles', fires: 'Se injertan ideas nuevas sobre una estructura previa' },
      { id: 'laziness-protocol', fires: 'Se agregan capas, burocracia o superficie innecesaria' },
      { id: 'build-the-lever', fires: 'El trabajo es repetitivo o exige verificación re-ejecutable' },
      { id: 'explain-the-number', fires: 'Aparece cualquier dato cuantitativo, KPI, proyección o benchmark' },
      { id: 'minimize-reader-load', fires: 'Un brief, diagrama, documento o UI pide atención humana' },
      { id: 'experience-first', fires: 'La prolijidad interna compite contra el resultado real para el usuario' },
      { id: 'exhaust-the-design-space', fires: 'Una decisión importante corre riesgo de converger en el primer borrador' },
      { id: 'prove-it-works', fires: 'La verificación depende de auto-reportes, intuición o prosa convincente' },
      { id: 'no-cognitive-surrender', fires: 'Un trabajo crítico corre riesgo de aprobarse por prolijidad sin comprensión real' }
    ]
  }
};
