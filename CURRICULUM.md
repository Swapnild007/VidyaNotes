# VidyaNotes — Independent Academic Curriculum Blueprint
Version 1.1 | 5 December 2026 | Academic specification, not a completed curriculum manuscript

## 1. Product mission and fixed requirements
VidyaNotes is a self-contained, note-first education platform for an absolute beginner. It has six primary subject families: AI, full-stack web development, Excel, Power BI, Tableau, and Python & related programming languages. Do not personalize the syllabus around occupation or work experience. Every prerequisite must be explained within the platform and directly linked to its own local lesson. Prerequisite recommendations never restrict access.

No quizzes, question banks, exams, scores, labs, assignments, challenges, mandatory projects, enrollment gates, mandatory login, paid subscriptions, deadlines, streak pressure, locked content or required external courses. Fully solved demonstrations and annotated case studies are welcome: they teach, never assess. Every lesson must be selectable in any order. No fabricated course counts or inflated completion claims.

Use AllCSNotes as a reference for course categorization, nested menus and note-based reading; create an original visual identity and use licensed icons, not copied proprietary UI assets. Provide mobile-first navigation, search, local bookmarks, notes, reading position, copy entire notes and code, paper/light/dark themes, and offline-ready content. Target GitHub Pages with no mandatory paid service. Paid desktop products and commercial cloud services may be explained without requiring their purchase.

## 2. Academic benchmarks and source registry
These are public syllabus and official documentation benchmarks, not institutional partnerships, degrees or accreditation. Write original explanations, independently generated diagrams and original example datasets; check licenses before adapting material. University sources set breadth and intellectual rigor; vendor documentation verifies changing product behavior. Store source title, institution, URL, consulted date, relevant topic and version in chapter metadata. References are for attribution and optional verification; no external visit is required to understand a lesson.

| ID | Institution / reference | URL | Curriculum scope |
|---|---|---|---|
| MIT-PY | MIT 6.0001: Introduction to CS and Programming in Python | https://www.ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/syllabus/ | Beginner programming and computational thinking |
| MIT-ALG | MIT 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/syllabus/ | Algorithm analysis and mathematical foundations |
| MIT-LANG | MIT OCW introductory programming collection | https://ocw.mit.edu/collections/introductory-programming/ | Python, Java, C/C++, R and software construction |
| IITM-PY | IIT Madras BSCS1002: Programming in Python | https://study.iitm.ac.in/ds/course_pages/BSCS1002.html | Algorithms, Python foundations, files, modules, NumPy and Pandas |
| IITM-DS | IIT Madras BS Data Science programme | https://study.iitm.ac.in/ds/assets/pdf/Brochure.pdf | Statistics, mathematics, programming and data science progression |
| IITK-ALG | IIT Kanpur NPTEL: Data Structures and Algorithms Design | https://onlinecourses.nptel.ac.in/e-learning/preview/noc25_cs81 | Algorithmic thinking and data structures |
| CMI-PY | Chennai Mathematical Institute via NPTEL: Programming, Data Structures and Algorithms Using Python | https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs79 | Python, algorithms and objects |
| NPTEL | NPTEL — IITs and IISc | https://nptel.ac.in/ | Technical curriculum discovery; select specific course references before chapter publication |
| IIMB-EXCEL | IIM Bangalore executive education: Data Analytics | https://eep.iimb.ac.in/topic/data-analytics/ | Spreadsheet-based statistical analysis and decision-making |
| IIMB-AI | IIM Bangalore: Business Analytics and AI | https://dcal.iimb.ac.in/long-duration-programmes.php | Statistics, forecasting, optimization, predictive analytics, AI |
| HARVARD-WEB | Harvard CS50 Web Programming | https://cs50.harvard.edu/web/ | Web, databases, Python, JavaScript, interfaces, security, delivery |
| HARVARD-WEEKS | Harvard CS50 Web syllabus | https://cs50.harvard.edu/web/weeks/ | Sequential web engineering topics |
| STANFORD-ML | Stanford CS229 course information | https://cs229.stanford.edu/info.html-bold | Supervised learning, unsupervised learning, theory, RL |
| STANFORD-NLP | Stanford CS224N course | https://web.stanford.edu/class/cs224n/ | NLP and neural language models |
| BERKELEY-DS | UC Berkeley Data 100 | https://cdss.berkeley.edu/education/courses/data-100 | Data lifecycle, modelling, statistical inference and visualization |
| MS-EXCEL | Microsoft Power Query and Power Pivot guidance | https://support.microsoft.com/en-us/excel/how-power-query-and-power-pivot-work-together | Excel data transformation and modelling |
| MS-PBI | Microsoft data analyst training | https://learn.microsoft.com/en-us/training/career-paths/data-analyst | Power BI lifecycle |
| MS-DAX | Microsoft DAX semantic model learning path | https://learn.microsoft.com/en-in/training/paths/dax-power-bi/ | Calculations, context, iterators, time intelligence |
| TABLEAU | Tableau Designer learning path | https://www.tableau.com/learn/learning-paths/designer | Visual analysis, calculations and dashboard design |

## 3. Curriculum map
The following inventory is the baseline scope, not finished lesson text. Each bullet is a module with multiple independently authored lessons, according to conceptual depth. Further divide topics where necessary, never pad counts. Every module must have beginner bridge material where required. Track dependencies are informational and cross-linked, not gates. Sources listed against tracks are starting benchmarks; specific claims and version-sensitive behavior require chapter-level verification.

### 01 — Artificial Intelligence
Benchmarks: IITM-DS, IIMB-AI, STANFORD-ML, STANFORD-NLP, BERKELEY-DS, NPTEL.
#### Foundations
- AI terminology, history, tasks, rule-based vs learned systems, limitations and ethics.
- Mathematics from zero: arithmetic, algebra, functions, exponents, logarithms and graphs.
- Linear algebra: vectors, matrices, dot products, norms, transformations, eigenvalues and SVD intuition.
- Calculus and optimization: slopes, derivatives, gradients, chain rule, partial derivatives and gradient descent.
- Probability and statistics: random variables, distributions, conditional probability, Bayes, sampling, expectation, variance, confidence intervals.
- Python for AI: use the shared Python modules; NumPy arrays, Pandas pipelines, visualization and reproducibility.
#### Classical AI and machine learning
- Search, heuristics, graph traversal, constraint satisfaction, planning and knowledge representation.
- Dataset types, data collection, cleaning, labels, split design, leakage and feature engineering.
- Linear regression, logistic regression, regularization and loss functions.
- k-nearest neighbors, naive Bayes, decision trees, random forests, boosting and SVM.
- Clustering, dimensionality reduction, PCA, embeddings and anomaly detection.
- Evaluation: confusion matrix, precision, recall, F1, ROC, calibration, regression metrics, cross-validation and uncertainty.
- Model selection, bias-variance, imbalanced data, interpretability and fairness.
- Reinforcement learning: states, actions, rewards, policies, value functions, exploration and limitations.
#### Deep learning
- Perceptrons, neurons, activation functions, forward passes, loss and backpropagation.
- Optimization: SGD, Adam, initialization, batch normalization, dropout and learning curves.
- Neural networks in frameworks: tensors, automatic differentiation, training loops, checkpoints, GPU concepts.
- Computer vision: convolution, pooling, image preprocessing, classification and detection foundations.
- Sequential modelling: RNN, LSTM, GRU and attention motivation.
- NLP: text cleaning, tokenization, vocabulary, word embeddings, sequence tasks and evaluation.
#### Generative AI and large language models
- Generative modelling: autoregressive generation, VAEs, GANs and diffusion intuition.
- Transformers from first principles: token embeddings, positional encoding, queries/keys/values, attention, multi-head attention, residuals and normalization.
- Encoder, decoder and encoder-decoder architectures; pretraining, objectives, inference and sampling.
- LLM context windows, token budgets, temperature, sampling and hallucinations.
- Prompt design: instructions, examples, structured output, context and grounding; limitations not magic tricks.
- LLM APIs and local inference concepts: request lifecycle, streaming, errors, quotas, security and privacy.
- Retrieval-augmented generation: ingestion, parsing, chunking, embeddings, vector search, hybrid search, reranking, citation grounding, retrieval evaluation.
- Fine-tuning: data quality, supervised fine-tuning, LoRA/PEFT, preference learning concepts, quantization, evaluation and deployment tradeoffs.
- Multimodal AI: images, text, audio, speech, video foundations, modalities and safety.
#### Agentic AI and AI engineering
- Agents vs deterministic workflows, planning, tools, observations, state and termination.
- Function calling, schema validation, permissions, human approval and tool errors.
- MCP architecture, transport concepts, resources, tools, prompts, authorization and trust boundaries.
- n8n concepts: triggers, workflow data, transformations, branching, retries, credentials and AI integration.
- Memory, retrieval, multi-agent orchestration, bounded retries, self-repair and validation.
- AI evaluation: datasets, retrieval quality, grounding, regressions, red teaming, latency and cost.
- LLM security: prompt injection, secret handling, least privilege, data exfiltration, model output validation.
- MLOps/LLMOps: packaging, serving, monitoring, drift, version control, rollbacks, model governance.
- Fully explained end-to-end demonstrations: classifier, retrieval assistant, bounded tool-using assistant, evaluated deployment. No learner tasks.

### 02 — Full Stack Web Development
Benchmarks: HARVARD-WEB, HARVARD-WEEKS, MIT-LANG, IITK-ALG. Add official specification and framework docs per lesson.
#### Internet and frontend foundations
- How computers, files, text editors, browsers, the internet, DNS, HTTP, HTTPS and servers work.
- HTML document structure, semantic elements, text, links, tables, multimedia, forms, validation, metadata and accessibility.
- CSS cascade, selectors, specificity, box model, units, typography, color, positioning, Flexbox, Grid, responsive design and motion.
- Accessible UI patterns, keyboard navigation, touch targets, design tokens and responsive layouts.
- JavaScript syntax, types, expressions, functions, arrays, objects, control flow, scope and closures.
- DOM, events, forms, browser APIs, storage, promises, asynchronous functions, fetch, errors, modules and debugging.
- TypeScript types, unions, interfaces, generics, narrowing, strict mode and project configuration.
- Tailwind utilities, layout, responsive variants, component composition and maintainability.
#### Frontend application development
- Component architecture: React JSX, props, state, events, effects, refs and rendering.
- Routing, forms, validation, data fetching, loading/error states and accessible components.
- State management, caching, performance, lazy loading, optimization and testing.
- Next.js routing, rendering strategies, server/client components, data fetching, metadata, deployment and caching.
#### Backend and data
- Node.js runtime, modules, asynchronous I/O, package management and environment configuration.
- Express routing, middleware, requests and responses, validation, error handling and structured logging.
- Python alternatives: Flask, Django and FastAPI; link to shared Python foundations.
- SQL from zero: tables, keys, CRUD, filtering, aggregation, joins, subqueries, CTEs and window functions.
- Relational database design: normalization, transactions, constraints, indexes, query plans, migrations and backups.
- PostgreSQL: schema, query optimization, transactions, connection pooling and security.
- MongoDB: documents, modelling, aggregation, indexes, schema validation and transactions.
- API design: REST, JSON, status codes, pagination, contracts, OpenAPI, versioning, timeouts and idempotency.
- Authentication and authorization: passwords, sessions, tokens, OAuth/OIDC concepts, cookies, CSRF, XSS and injection defenses.
#### Production engineering
- Git: commits, branches, merging, conflict resolution, remote repositories and pull requests.
- Testing: unit, integration, end-to-end, accessibility, API contracts and regression tests as engineering concepts; no platform learner tests.
- CI/CD, environment separation, build tooling, deployment, static hosting, server hosting and rollback.
- Docker concepts, infrastructure, observability, rate limiting, caching, queues and reliability.
- System design: scaling, load balancing, database tradeoffs, concurrency, consistency and resilience.
- Fully worked end-to-end web applications with architecture, source, outputs, security review and deployment explanation.

### 03 — Microsoft Excel
Benchmarks: IIMB-EXCEL, IIMB-AI, BERKELEY-DS, MS-EXCEL.
- Workbooks, worksheets, cells, ranges, data types, navigation, formatting and keyboard shortcuts.
- Arithmetic, relative/absolute/mixed references, calculation order, formula errors and auditing.
- Core functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, ROUND and error handling.
- Logical functions: IF, nested IF, IFS, AND, OR, NOT, SWITCH, IFERROR and IFNA.
- Conditional aggregation: SUMIF/SUMIFS, COUNTIF/COUNTIFS, AVERAGEIF/AVERAGEIFS.
- Text processing: LEFT, RIGHT, MID, LEN, FIND, SEARCH, SUBSTITUTE, TRIM, TEXT, parsing and joins.
- Dates and times: date serials, DATE, TODAY, NOW, EDATE, EOMONTH, NETWORKDAYS, WORKDAY and elapsed time.
- Lookup functions: VLOOKUP, HLOOKUP, XLOOKUP, INDEX/MATCH, XMATCH, exact/approximate matches and error cases.
- Dynamic arrays: FILTER, SORT, SORTBY, UNIQUE, SEQUENCE, TAKE, DROP, CHOOSECOLS, spill ranges and compatibility.
- Advanced formulas: LET, LAMBDA, named ranges, array logic, SUMPRODUCT and reusable formula design.
- Excel tables, structured references, data validation, sorting, filtering and conditional formatting.
- PivotTables, grouping, calculated fields, slicers, timelines and PivotCharts.
- Data cleaning and validation: missing values, duplicate keys, numeric text, reconciliation and imports.
- Charts and dashboards: visual choice, responsive layout, formatting, KPI design and avoiding misleading charts.
- Statistics: distributions, descriptive statistics, correlation, regression, sampling and uncertainty.
- Financial and analytical models: time value of money, scenario analysis, Goal Seek, Solver, sensitivity analysis, forecasting.
- Power Query: connectors, steps, types, filtering, joins, append, pivot/unpivot, parameters, M language and refresh.
- Power Pivot/Data Model: relationships, cardinality, star schema, DAX introduction and measures.
- Macros, VBA: recording, editor concepts, variables, conditions, loops, objects, ranges, events, error handling and macro security.
- Office Scripts and automation concepts; identify version and license differences.
- Advanced workbook architecture: performance, documentation, data integrity, protection, accessibility and maintainability.
- Fully worked spreadsheet examples with sample data, formulas, intermediate calculation and expected outputs. All examples use neutral realistic datasets, no occupation-specific requirement.

### 04 — Power BI
Benchmarks: MS-PBI, MS-DAX, BERKELEY-DS, IIMB-AI.
- BI concepts, report vs dashboard, Desktop vs Service, semantic models and free/paid feature boundaries.
- Interface, datasets, data types, import, DirectQuery and connection choices.
- Power Query: cleaning, shaping, merges, append, pivot/unpivot, parameters, query folding and M.
- Data preparation: granularity, quality, nulls, duplicates, transformations and reconciliation.
- Dimensional modelling: facts, dimensions, primary/foreign keys, relationships, cardinality and star schema.
- Model design: date tables, hierarchies, sort columns, active/inactive relationships and filter direction.
- DAX foundations: syntax, types, operators, calculated columns, calculated tables and measures.
- DAX context: row context, filter context, CALCULATE, context transition, ALL, REMOVEFILTERS, KEEPFILTERS.
- Iterators and virtual tables: SUMX, AVERAGEX, FILTER, VALUES, DISTINCT, SELECTEDVALUE and variables.
- Time intelligence: date modelling, period comparisons, running totals and rolling measures.
- Advanced DAX: ranking, segmentation, cohort analysis, weighted ratios, relationship activation and debugging.
- Visual design: charts, tables, matrix, cards, conditional formatting, accessibility and narrative.
- Interactivity: slicers, drilldown, drillthrough, bookmarks, tooltips, buttons, field parameters and cross-filtering.
- Report design: layout, themes, mobile layout, consistent semantic definitions and validation.
- Analytics: forecasting concepts, trends, decomposition and limitations.
- Service and deployment: workspaces, publishing, sharing, scheduled refresh, gateways and distribution.
- Security and governance: row-level security, permissions, sensitive data, model ownership and licensing.
- Optimization: storage modes, cardinality, model size, DAX performance and query diagnostics.
- End-to-end annotated analytics reports with original diagrams, sample datasets, formula outputs and result validation; no Service subscription required to learn.

### 05 — Tableau
Benchmarks: TABLEAU, BERKELEY-DS, IIMB-EXCEL.
- Data literacy, Tableau Desktop/Public/Cloud/Server roles, interface and edition limitations.
- Data connections, field types, file sources, live connections and extracts.
- Data preparation: relationships, joins, unions, pivots, data interpreter, missing data and quality.
- Dimensions, measures, discrete vs continuous fields, aggregation and granularity.
- Visual encoding: marks, shelves, color, tooltip, shape, size and axes.
- Basic charts: bars, lines, scatter, histograms, box plots, maps and tables.
- Calculations: operators, numeric/text/date functions, logical expressions and nulls.
- Aggregation and order of operations: row-level calculations, aggregate expressions and filter order.
- Table calculations: running totals, rank, percent of total, moving average, addressing and partitioning.
- LOD expressions: FIXED, INCLUDE and EXCLUDE, context filters and aggregation interactions.
- Parameters, sets, groups, bins, hierarchies and dynamic calculations.
- Advanced analytics: trend lines, forecasting, clustering concepts and interpretation limits.
- Dashboard design: containers, actions, filters, layout, device-specific designs and accessibility.
- Storytelling: visual hierarchy, annotations, tooltips, avoiding misleading encodings and chart selection.
- Performance: extract strategy, query reduction, calculation optimization and dashboard diagnostics.
- Publication and governance: permissions, refresh, data privacy, Tableau Public exposure and product licensing.
- Complete illustrated case studies with original sample datasets, visual outputs, calculations and explanation; external paid tools are not required to follow notes.

### 06 — Python & Related Programming Languages
Benchmarks: MIT-PY, MIT-ALG, MIT-LANG, IITM-PY, IITK-ALG, CMI-PY.
#### Fundamentals and Python
- Computer basics, bits/bytes, files, terminal, editors, interpreters, compilers, input/output and program execution.
- Computational thinking: decomposition, abstraction, algorithm, pseudocode and flowcharts.
- Python installation concepts and environments; read and understand without installing anything.
- Values, variables, types, objects, expressions, operators, input/output and type conversion.
- Conditions, loops, nested loops, iteration control, scope and debugging.
- Strings, formatting, lists, tuples, dictionaries, sets, slicing, mutability and comprehensions.
- Functions, arguments, return values, recursion, closures, decorators and higher-order functions.
- Files, paths, CSV, JSON, exceptions, context managers and defensive programming.
- Modules, packages, dependency management, virtual environments, packaging and standards.
- OOP: classes, instances, methods, inheritance, composition, properties, dataclasses and protocols.
- Iterators, generators, regex, typing, standard library, logging, configuration and testing.
- Concurrency, threading, processes, async/await, performance profiling and memory tradeoffs.
#### Algorithmic knowledge
- Complexity: Big-O, time and space, recursion trees and amortized intuition.
- Arrays, linked lists, stacks, queues, hashing, trees, heaps and graphs.
- Searching, sorting, divide-and-conquer, greedy algorithms, dynamic programming and backtracking.
- Graph traversal, shortest paths, connected components, topological ordering and basic correctness reasoning.
#### Python for data and software
- NumPy arrays, indexing, broadcasting, vectorization and numerical computation.
- Pandas data structures, indexing, cleaning, joins, grouping, dates, reshaping and file I/O.
- Matplotlib and visualization; descriptive statistics and exploratory analysis.
- SciPy and scikit-learn foundations; link advanced AI topics to AI track rather than duplicate.
- HTTP, REST, JSON, databases and SQL using shared web-track lessons.
- Flask, Django, FastAPI, CLI applications, desktop concepts, automation, security and deployment.
#### Additional programming languages
- C: compilation, types, control flow, arrays, pointers, memory allocation, structs, files and safe memory handling.
- C++: references, classes, RAII, templates, STL containers/algorithms, smart pointers and modern conventions.
- Java: JVM, types, objects, interfaces, collections, generics, exceptions, streams, concurrency and packaging.
- R: vectors, data frames, functions, tidy data, statistical models, visualization and reproducibility.
- JavaScript/TypeScript and SQL: reference the complete canonical web-track courses, with a short comparison guide rather than duplicate lessons.
- Language selection, paradigms, common conceptual differences, portability and maintainability.
- Fully explained software examples: text processing, structured data pipeline, API-backed application and algorithm traces.

## 4. Content contract for each published lesson
1. Stable course/module/lesson IDs, descriptive title, difficulty level, metadata and local prerequisite links.
2. Introduce every unfamiliar term and explain why the concept exists. Include prerequisite bridge where needed.
3. Complete conceptual explanation, not just a definition. Cover how and why it works, assumptions and limitations.
4. Original labeled diagrams, comparison tables, and formulas whenever they improve understanding. Provide text equivalents and legible mobile rendering.
5. Syntax and notation with explanations for each new element.
6. At least one fully worked example when applicable, including realistic sample input, incremental reasoning or calculation, verified output and interpretation.
7. Common mistakes, how to recognize them, corrections, and relevant edge cases.
8. Relevant advanced implications and industry best practices; distinguish general principles from software versions.
9. Notebook view: clean numbered headings, definitions, concise but sufficiently complete explanation, copyable code/formulas, output, summary and glossary. Copy action must include all relevant content (including diagram text equivalents) without UI clutter.
10. Optional full-detail reading view, showing deeper explanations and examples inside the same platform.
11. References with actual lesson-level topic mapping and attribution. A link alone does not satisfy an educational requirement.
12. Local next/previous and related lesson navigation; no required completion state.
13. Proofread for accuracy, clarity and repetition. Review notation, code, formula outputs, factual claims, references and mobile rendering.

No generic "understand the concept" placeholders, repeated introductory paragraph used as fabricated depth, empty modules, dead links, fake certifications, auto-generated chapter counts without verified content, or references substituting for actual lessons.

## 5. Self-contained delivery architecture
- Keep lessons under versioned content files separate from presentation; use validated typed blocks for explanation, definitions, code, formula, table, diagram, worked example, case study, callout, glossary and references.
- Ensure all core text, original diagrams, sample tables/datasets and expected outputs are packaged with the application. No required video, iframe, external CDN, external API key, vendor application or AI assistant.
- Provide a local search index and link every foundational dependency to an internal article. Use one canonical article per shared concept; cross-link across course families.
- Download/cache lessons and assets for offline access after first visit, where browser support and storage allow it. Test offline reopening of cached pages.
- Reading controls: two reading modes (complete and notebook), copy notes, copy code, persistent position, optional bookmarks and notes, text resize, responsive layout.
- A static frontend may use local browser storage; provide optional export/import of bookmarks and preferences. Do not claim automatic cross-device sync without implementing it.
- Vendor product screenshots must be original/authorized, version-labelled and supported by readable text descriptions. Include notes for differing editions/versions, without requiring purchases.
- Content is independently authored; use cited public knowledge and official documentation, respect intellectual-property rights and source licenses.

## 6. Release acceptance: no prototype claim
Track planned, drafted, reviewed and published separately in the authoring manifest. Do not count outlines as lessons. At release:
- Six primary subject families present, every baseline module expanded into complete lessons, no missing dependencies or unfinished pages.
- Every published chapter has meaningful content, references, worked examples when applicable and notebook-ready text.
- Automated checks validate stable IDs, internal links, reference metadata, duplicate content, accessibility of visuals and absence of prohibited assessment/gate routes.
- Verify example code with appropriate runtimes; validate Excel, DAX, Tableau calculations using actual or independently checked example outputs; document where product-specific verification was not possible.
- Manually review representative and advanced topics; full coverage review against the manifest and versioned source references.
- Mobile 320 px upward, tablet, desktop; keyboard accessibility; search; copy; reader navigation; first load; cached offline reading; note persistence; no horizontal page overflow.
- Build/test/security audit; no secrets, mandatory paid integrations or unlicensed assets.
- Publish only after verified content and engineering acceptance. Clearly identify unverified items. A successful build is not proof of academic completeness.
- Independent education only: no claim of affiliation, university credit, degree equivalence, accreditation or guaranteed mastery. The goal is complete instruction for the defined scope, not an impossible guarantee that knowledge never changes or further specialized reading is never useful.

## 7. Implementation handover
Create a new repository named VidyaNotes (subject to availability). Do not restore legacy learning code. Build the reader/authoring schema and source registry before generating lesson inventories. Author full content systematically by track and verify it before release. No placeholders disguised as finished lessons. The product should be usable exclusively as a self-paced notes library, with optional sources for credibility rather than compulsory study.

## 8. Programme-style detailed syllabus (version 1.1)

This annexure defines the academic progression and chapter coverage for the existing module inventory in Section 3. The module identifiers match content/catalog.json; the planned chapter topics below are content obligations, not published lessons, not new module counts and not assessments. Split or combine chapter topics into substantive lesson manuscripts where appropriate. Every chapter topic must be explicitly covered before its module can be marked complete. Preserve existing lesson IDs and manuscripts. No prerequisites are gates.

**Academic reference:** User-supplied *Post Graduate Certificate Program in Artificial Intelligence & Machine Learning*, I-DAPT-HUB Foundation, IIT (BHU), Varanasi, in collaboration with Simplilearn; pages 3–4 (progression), 17–24 (module scope and electives). Consulted 5 December 2026. VidyaNotes adapts the pedagogical progression, not the original course text, institutional identity, branded certificates or assessment requirements. The other subject paths are independently organized using the pre-existing university and official product benchmarks in Section 2. Check primary sources and software versions during lesson authoring.

**Curriculum design:** Each subject has five recommended learning phases with explicit learning outcomes. Each numbered module retains its baseline ID and has a chapter-level scope. Shared Python, statistics, SQL, web and DAX concepts are taught canonically once and linked from dependent chapters; tool-specific behavior is demonstrated only where it differs. Worked end-to-end examples replace mandatory capstones or labs. Users must be able to follow every example without paying for or installing a tool.

### Artificial Intelligence — 38 core modules

#### Phase 1: Foundations: from zero to model-ready data

**Learning outcome:** Explain the mathematics, Python and data preparation behind learning systems; follow a dataset from collection to usable features.

**AI-01 — Understanding artificial intelligence**
- Chapter coverage: What intelligence means in computing; Rules, search and learned decisions; AI capabilities, failures and ethical tradeoffs.

**AI-02 — Mathematics from zero: arithmetic, algebra, functions, exponents, logarithms and graphs**
- Chapter coverage: Numbers, ratios and notation; Equations and functions; Exponents and logarithms; Coordinates, slope and distance.

**AI-03 — Linear algebra: vectors, matrices, dot products, norms, transformations, eigenvalues and SVD intuition**
- Chapter coverage: Vectors, dot products and norms; Matrix operations and linear transformations; Eigenvalues, eigenvectors and SVD.

**AI-04 — Calculus and optimization: slopes, derivatives, gradients, chain rule, partial derivatives and gradient descent**
- Chapter coverage: Rates of change and derivatives; Integrals and area intuition; Chain rule and partial derivatives; Gradients and optimization.

**AI-05 — Probability and statistics: random variables, distributions, conditional probability, Bayes, sampling, expectation, variance, confidence intervals**
- Chapter coverage: Data types and descriptive statistics; Probability and Bayes' rule; Distributions and sampling; Confidence intervals and p-values; t, z, chi-square, F tests and ANOVA.

**AI-06 — Python for AI: use the shared Python modules; NumPy arrays, Pandas pipelines, visualization and reproducibility**
- Chapter coverage: Canonical Python foundations; Scientific arrays and data frames; Exploratory visualization; Reproducible analysis pipelines.

**AI-08 — Dataset types, data collection, cleaning, labels, split design, leakage and feature engineering**
- Chapter coverage: Data collection and labels; Cleaning, splitting and leakage; Missing values and outliers; Scaling, categorical encoding and feature transformations.


#### Phase 2: Classical AI and predictive modelling

**Learning outcome:** Compare algorithms, validate predictions, diagnose errors and explain when a model is unsuitable.

**AI-07 — Search, heuristics, graph traversal, constraint satisfaction, planning and knowledge representation**
- Chapter coverage: State spaces and graph search; Heuristics and A-star; Constraint satisfaction; Planning and knowledge representation.

**AI-09 — Linear regression, logistic regression, regularization and loss functions**
- Chapter coverage: Simple and multiple regression; Polynomial regression; Logistic classification; Loss and regularization.

**AI-10 — k-nearest neighbors, naive Bayes, decision trees, random forests, boosting and SVM**
- Chapter coverage: Nearest neighbors and naive Bayes; Decision trees and random forests; Support vector machines; Voting, bagging, boosting and stacking.

**AI-11 — Clustering, dimensionality reduction, PCA, embeddings and anomaly detection**
- Chapter coverage: K-means, hierarchical and DBSCAN clustering; PCA, LDA and t-SNE; Outlier detection; Association rules; Content-based, collaborative and hybrid recommendations.

**AI-12 — Evaluation: confusion matrix, precision, recall, F1, ROC, calibration, regression metrics, cross-validation and uncertainty**
- Chapter coverage: Regression errors and classification metrics; Confusion matrices, ROC and calibration; Validation and cross-validation; Baselines, test isolation and uncertainty.

**AI-13 — Model selection, bias-variance, imbalanced data, interpretability and fairness**
- Chapter coverage: Bias and variance; Grid and random search; Imbalanced data and resampling; Explainability, fairness and model selection.

**AI-14 — Reinforcement learning: states, actions, rewards, policies, value functions, exploration and limitations**
- Chapter coverage: Markov decision processes; Rewards, policies and values; Exploration and exploitation; Q-learning intuition and safety limits.


#### Phase 3: Deep learning, language, vision and speech

**Learning outcome:** Trace neural network training and interpret model architectures used for text, images and audio.

**AI-15 — Perceptrons, neurons, activation functions, forward passes, loss and backpropagation**
- Chapter coverage: Artificial neurons and activations; Forward computation and loss; Backpropagation by worked arithmetic; Multilayer networks.

**AI-16 — Optimization: SGD, Adam, initialization, batch normalization, dropout and learning curves**
- Chapter coverage: Gradient descent, momentum and adaptive optimizers; Initialization and gradient stability; Normalization and dropout; Early stopping and learning curves.

**AI-17 — Neural networks in frameworks: tensors, automatic differentiation, training loops, checkpoints, GPU concepts**
- Chapter coverage: Tensor shapes and automatic differentiation; Keras and TensorFlow model APIs; PyTorch modules and training loops; Checkpoints, compute devices and reproducibility.

**AI-18 — Computer vision: convolution, pooling, image preprocessing, classification and detection foundations**
- Chapter coverage: Image representation and convolutions; CNNs, pooling and residual networks; Transfer learning and detection; Segmentation, OCR and model interpretation.

**AI-19 — Sequential modelling: RNN, LSTM, GRU and attention motivation**
- Chapter coverage: Sequences and temporal dependencies; RNN, LSTM and GRU; Vanishing gradients and sequence forecasts; Attention as a solution.

**AI-20 — NLP: text cleaning, tokenization, vocabulary, word embeddings, sequence tasks and evaluation**
- Chapter coverage: Tokenization, stemming and lemmatization; Bag-of-words and TF-IDF; Word2Vec and GloVe; Sentiment, machine translation and NLP metrics.

**AI-29 — Multimodal AI: images, text, audio, speech, video foundations, modalities and safety**
- Chapter coverage: Audio signals, sampling and Fourier intuition; MFCCs and speech recognition; Vision-language models; Speech and image generation; Multimodal evaluation and safety.


#### Phase 4: Generative AI and production applications

**Learning outcome:** Explain transformer inference, prompting, retrieval, model adaptation and reliable serving.

**AI-21 — Generative modelling: autoregressive generation, VAEs, GANs and diffusion intuition**
- Chapter coverage: Autoregressive probability; Autoencoders and VAEs; GANs and their instability; Diffusion and generative evaluation.

**AI-22 — Transformers from first principles: token embeddings, positional encoding, queries/keys/values, attention, multi-head attention, residuals and normalization**
- Chapter coverage: Tokens and positional information; Query-key-value arithmetic; Self-attention and masking; Multi-head attention, residuals and normalization.

**AI-23 — Encoder, decoder and encoder-decoder architectures; pretraining, objectives, inference and sampling**
- Chapter coverage: Encoder versus decoder architectures; BERT and GPT-style model families; Language-model objectives and pretraining; Decoding and inference.

**AI-24 — LLM context windows, token budgets, temperature, sampling and hallucinations**
- Chapter coverage: Context limits and token accounting; Temperature, top-k and top-p sampling; Hallucinations and uncertainty; Grounding and context budgeting.

**AI-25 — Prompt design: instructions, examples, structured output, context and grounding; limitations not magic tricks**
- Chapter coverage: Task, constraints and structured outputs; Zero-shot and few-shot examples; Prompt templates and evidence-based verification; Adversarial or ambiguous prompts.

**AI-26 — LLM APIs and local inference concepts: request lifecycle, streaming, errors, quotas, security and privacy**
- Chapter coverage: Model APIs and local inference; Streaming and response parsing; Rate limits, quotas and retries; Credential protection and privacy.

**AI-27 — Retrieval-augmented generation: ingestion, parsing, chunking, embeddings, vector search, hybrid search, reranking, citation grounding, retrieval evaluation**
- Chapter coverage: Document loading and chunking; Embeddings, similarity and vector indexes; Hybrid retrieval and reranking; Retrieval chains and cited answers; Retrieval and grounding evaluation.

**AI-28 — Fine-tuning: data quality, supervised fine-tuning, LoRA/PEFT, preference learning concepts, quantization, evaluation and deployment tradeoffs**
- Chapter coverage: Training data and supervised adaptation; LoRA and PEFT; Preference learning, RLHF and quantization; Hugging Face training concepts and tradeoffs; Post-adaptation evaluation.

**AI-37 — MLOps/LLMOps: packaging, serving, monitoring, drift, version control, rollbacks, model governance**
- Chapter coverage: Experiment tracking and MLflow concepts; Model packaging, containers and serving; Versioning, CI/CD and orchestration; Drift, feedback and monitoring; Rollback, registry and governance.


#### Phase 5: Secure agents and intelligent automation

**Learning outcome:** Describe and inspect an end-to-end tool-using AI system with permission boundaries, evaluation and controlled failures.

**AI-30 — Agents vs deterministic workflows, planning, tools, observations, state and termination**
- Chapter coverage: Deterministic workflows versus agents; Planning, observations and state; Knowledge-enabled agents; Bounded control loops and termination.

**AI-31 — Function calling, schema validation, permissions, human approval and tool errors**
- Chapter coverage: Tool schemas and structured arguments; Validation and permission checks; Approval boundaries and tool errors; Idempotency and audit events.

**AI-32 — MCP architecture, transport concepts, resources, tools, prompts, authorization and trust boundaries**
- Chapter coverage: MCP hosts, clients and servers; Tools, resources and prompts; Transport, registration and discovery; FastMCP server walkthrough; Authorization, context poisoning and data-leak risks.

**AI-33 — n8n concepts: triggers, workflow data, transformations, branching, retries, credentials and AI integration**
- Chapter coverage: n8n triggers and nodes; Data transformations and branches; Credential handling and rate limits; Retry policies and AI-connected workflows.

**AI-34 — Memory, retrieval, multi-agent orchestration, bounded retries, self-repair and validation**
- Chapter coverage: Short-term state and durable memory; Retrieval-based shared knowledge; Expiry and context selection; Multi-agent coordination; Bounded self-repair and validation.

**AI-35 — AI evaluation: datasets, retrieval quality, grounding, regressions, red teaming, latency and cost**
- Chapter coverage: Evaluation datasets and metrics; Retrieval and citation accuracy; Task-specific benchmarks and limitations; Regression tests and adversarial evaluation; Latency and cost budgets.

**AI-36 — LLM security: prompt injection, secret handling, least privilege, data exfiltration, model output validation**
- Chapter coverage: Direct and indirect prompt injection; Untrusted documents and tool outputs; Least privilege and secret isolation; Exfiltration safeguards and output validation.

**AI-38 — Fully explained end-to-end demonstrations: classifier, retrieval assistant, bounded tool-using assistant, evaluated deployment. No learner tasks**
- Chapter coverage: Solved classifier with leakage checks; Solved document-grounded assistant; Solved bounded MCP agent; Deployment, monitoring and failure analysis.


### Full Stack Web Development — 27 core modules

#### Phase 1: Web foundations

**Learning outcome:** Read and understand responsive, accessible pages and the underlying Internet protocols.

**WEB-01 — How the web works**
- Chapter coverage: Files, browsers and servers; DNS and Internet addressing; HTTP request-response lifecycle; HTTPS and certificates.

**WEB-02 — HTML document structure, semantic elements, text, links, tables, multimedia, forms, validation, metadata and accessibility**
- Chapter coverage: Document tree and semantic HTML; Links, images and media; Tables and forms; Labels, validation and accessibility.

**WEB-03 — CSS cascade, selectors, specificity, box model, units, typography, color, positioning, Flexbox, Grid, responsive design and motion**
- Chapter coverage: Cascade, inheritance and specificity; Box model and units; Positioning, Flexbox and Grid; Responsive layout and reduced motion.

**WEB-04 — Accessible UI patterns, keyboard navigation, touch targets, design tokens and responsive layouts**
- Chapter coverage: Keyboard and focus order; Accessible naming and contrast; Touch targets and layouts; Design tokens and component states.

**WEB-22 — Git: commits, branches, merging, conflict resolution, remote repositories and pull requests**
- Chapter coverage: Repository, commit and diff; Branching and merging; Conflicts and remote workflows; Pull requests and review.


#### Phase 2: Interactive frontend engineering

**Learning outcome:** Explain browser events, typed JavaScript and reusable application components.

**WEB-05 — JavaScript syntax, types, expressions, functions, arrays, objects, control flow, scope and closures**
- Chapter coverage: Variables, expressions and types; Control flow and arrays; Objects, functions and scope; Closures and errors.

**WEB-06 — DOM, events, forms, browser APIs, storage, promises, asynchronous functions, fetch, errors, modules and debugging**
- Chapter coverage: DOM selection and events; Forms and browser storage; Promises and async/await; Fetch, modules and debugging.

**WEB-07 — TypeScript types, unions, interfaces, generics, narrowing, strict mode and project configuration**
- Chapter coverage: Primitive and structural types; Unions and narrowing; Interfaces and generics; Strict project configuration.

**WEB-08 — Tailwind utilities, layout, responsive variants, component composition and maintainability**
- Chapter coverage: Utility-first styling; Responsive variants; Component extraction; Accessible theming and maintenance.

**WEB-09 — Component architecture: React JSX, props, state, events, effects, refs and rendering**
- Chapter coverage: JSX and component boundaries; Props and state; Events and effects; Refs and render behavior.

**WEB-10 — Routing, forms, validation, data fetching, loading/error states and accessible components**
- Chapter coverage: Navigation and route parameters; Controlled forms and validation; Loading, error and empty states; Accessible reusable controls.

**WEB-11 — State management, caching, performance, lazy loading, optimization and testing**
- Chapter coverage: Local and shared state; Server-state caching; Bundles and lazy loading; Profiling and component testing.

**WEB-12 — Next.js routing, rendering strategies, server/client components, data fetching, metadata, deployment and caching**
- Chapter coverage: Routing conventions; Static, server and client rendering; Data fetching and caching; Deployment constraints and metadata.


#### Phase 3: Backend, APIs and databases

**Learning outcome:** Trace a request through an API, server, database and response; explain data integrity.

**WEB-13 — Node.js runtime, modules, asynchronous I/O, package management and environment configuration**
- Chapter coverage: Node.js execution model; Modules and dependencies; Async I/O and configuration; Environment variables and errors.

**WEB-14 — Express routing, middleware, requests and responses, validation, error handling and structured logging**
- Chapter coverage: Express request lifecycle; Routes and middleware; Request validation; Error responses and structured logs.

**WEB-15 — Python alternatives: Flask, Django and FastAPI; link to shared Python foundations**
- Chapter coverage: Flask request handling; Django models and routing; FastAPI type-driven contracts; Python framework comparison with canonical Python lessons.

**WEB-16 — SQL from zero: tables, keys, CRUD, filtering, aggregation, joins, subqueries, CTEs and window functions**
- Chapter coverage: Tables and relational keys; SELECT, filters and aggregates; CRUD and joins; Subqueries, CTEs and window functions.

**WEB-17 — Relational database design: normalization, transactions, constraints, indexes, query plans, migrations and backups**
- Chapter coverage: Normalization and schema constraints; Transactions and isolation; Indexes and execution plans; Migrations and backups.

**WEB-18 — PostgreSQL: schema, query optimization, transactions, connection pooling and security**
- Chapter coverage: PostgreSQL data types and schema; Query planning and optimization; Transactions and pooling; Roles and database security.

**WEB-19 — MongoDB: documents, modelling, aggregation, indexes, schema validation and transactions**
- Chapter coverage: Documents and schema design; Aggregation pipelines; Indexes and validation; Consistency and transactions.

**WEB-20 — API design: REST, JSON, status codes, pagination, contracts, OpenAPI, versioning, timeouts and idempotency**
- Chapter coverage: REST resources and JSON; Status codes and contracts; Pagination and OpenAPI; Timeouts, versions and idempotency.


#### Phase 4: Secure and reliable production engineering

**Learning outcome:** Understand authentication, testing, deployment, monitoring and failure prevention.

**WEB-21 — Authentication and authorization: passwords, sessions, tokens, OAuth/OIDC concepts, cookies, CSRF, XSS and injection defenses**
- Chapter coverage: Password hashing and sessions; Tokens and OAuth/OIDC; Authorization and access control; CSRF, XSS and injection prevention.

**WEB-23 — Testing: unit, integration, end-to-end, accessibility, API contracts and regression tests as engineering concepts; no platform learner tests**
- Chapter coverage: Unit and integration testing; End-to-end and contracts; Accessibility and regression checks; Test fixtures and failure diagnosis.

**WEB-24 — CI/CD, environment separation, build tooling, deployment, static hosting, server hosting and rollback**
- Chapter coverage: Build artifacts and environments; Continuous integration and deployment; Static versus server hosting; Release checks and rollback.

**WEB-25 — Docker concepts, infrastructure, observability, rate limiting, caching, queues and reliability**
- Chapter coverage: Container images and runtimes; Infrastructure and configuration; Logs, metrics and traces; Queues, caching and rate limits.


#### Phase 5: Systems architecture and complete applications

**Learning outcome:** Explain architectural tradeoffs and trace complete working examples from browser to backend.

**WEB-26 — System design: scaling, load balancing, database tradeoffs, concurrency, consistency and resilience**
- Chapter coverage: Scaling and load balancing; Concurrency and consistency; Data partitioning and reliability; Architectural tradeoffs and failure modes.

**WEB-27 — Fully worked end-to-end web applications with architecture, source, outputs, security review and deployment explanation**
- Chapter coverage: Solved responsive application; Solved database-backed API; Integrated authentication walkthrough; Deployment and security review.


### Microsoft Excel — 22 core modules

#### Phase 1: Spreadsheet foundations

**Learning outcome:** Read workbooks, write dependable basic formulas and identify incorrect references.

**EXCEL-01 — Spreadsheets from first principles**
- Chapter coverage: Workbook and worksheet anatomy; Cells, ranges and values; Formatting and navigation; Efficient keyboard operations.

**EXCEL-02 — Formula foundations**
- Chapter coverage: Arithmetic and precedence; Relative, absolute and mixed references; Copying formulas; Error diagnosis and auditing.

**EXCEL-03 — Core functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, ROUND and error handling**
- Chapter coverage: SUM and AVERAGE; MIN and MAX; COUNT and COUNTA; ROUND and blank/error behavior.

**EXCEL-11 — Excel tables, structured references, data validation, sorting, filtering and conditional formatting**
- Chapter coverage: Excel tables and structured references; Sort and filter; Data validation rules; Conditional formatting.


#### Phase 2: Analytical functions

**Learning outcome:** Follow conditional, text, date, lookup and array calculations using worked examples.

**EXCEL-04 — Logical functions: IF, nested IF, IFS, AND, OR, NOT, SWITCH, IFERROR and IFNA**
- Chapter coverage: Truth values and comparisons; IF, IFS and SWITCH; AND, OR and NOT; IFERROR and IFNA.

**EXCEL-05 — Conditional aggregation: SUMIF/SUMIFS, COUNTIF/COUNTIFS, AVERAGEIF/AVERAGEIFS**
- Chapter coverage: Conditional SUM and COUNT; Multiple criteria and dates; Conditional averages; Criteria edge cases.

**EXCEL-06 — Text processing: LEFT, RIGHT, MID, LEN, FIND, SEARCH, SUBSTITUTE, TRIM, TEXT, parsing and joins**
- Chapter coverage: Extracting characters; Finding and replacing text; Cleaning whitespace; Joining and formatting values.

**EXCEL-07 — Dates and times: date serials, DATE, TODAY, NOW, EDATE, EOMONTH, NETWORKDAYS, WORKDAY and elapsed time**
- Chapter coverage: Serial dates and time values; Date construction and month boundaries; Working days; Duration and elapsed-time errors.

**EXCEL-08 — Lookup functions: VLOOKUP, HLOOKUP, XLOOKUP, INDEX/MATCH, XMATCH, exact/approximate matches and error cases**
- Chapter coverage: VLOOKUP and HLOOKUP; XLOOKUP and XMATCH; INDEX/MATCH; Exact and approximate matches.

**EXCEL-09 — Dynamic arrays: FILTER, SORT, SORTBY, UNIQUE, SEQUENCE, TAKE, DROP, CHOOSECOLS, spill ranges and compatibility**
- Chapter coverage: Dynamic spill ranges; FILTER and UNIQUE; SORT, SORTBY and SEQUENCE; TAKE, DROP and CHOOSECOLS; Compatibility.

**EXCEL-10 — Advanced formulas: LET, LAMBDA, named ranges, array logic, SUMPRODUCT and reusable formula design**
- Chapter coverage: Named ranges and LET; LAMBDA design; Array expressions and SUMPRODUCT; Reusable formula auditing.


#### Phase 3: Data analysis and reporting

**Learning outcome:** Reconcile source data and read pivot reports, dashboards and statistical summaries.

**EXCEL-12 — PivotTables, grouping, calculated fields, slicers, timelines and PivotCharts**
- Chapter coverage: PivotTable source and aggregation; Grouping and calculated fields; Slicers and timelines; PivotCharts and totals.

**EXCEL-13 — Data cleaning and validation: missing values, duplicate keys, numeric text, reconciliation and imports**
- Chapter coverage: Data types and missing values; Duplicate keys; Cleaning imports; Reconciliation and validation checks.

**EXCEL-14 — Charts and dashboards: visual choice, responsive layout, formatting, KPI design and avoiding misleading charts**
- Chapter coverage: Chart choice and encodings; KPI definitions; Dashboard layout; Uncertainty and misleading visuals.

**EXCEL-15 — Statistics: distributions, descriptive statistics, correlation, regression, sampling and uncertainty**
- Chapter coverage: Descriptive statistics; Distributions and variability; Correlation versus causation; Regression, sampling and uncertainty.


#### Phase 4: Advanced modelling and automation

**Learning outcome:** Explain forecasts, optimization, transformation pipelines, data models and script behavior.

**EXCEL-16 — Financial and analytical models: time value of money, scenario analysis, Goal Seek, Solver, sensitivity analysis, forecasting**
- Chapter coverage: Time value of money; Goal Seek and Solver; Scenario and sensitivity analysis; Forecasting assumptions.

**EXCEL-17 — Power Query: connectors, steps, types, filtering, joins, append, pivot/unpivot, parameters, M language and refresh**
- Chapter coverage: Query connectors and applied steps; Data types and filtering; Merge and append; Pivot, unpivot and M expressions; Refresh and errors.

**EXCEL-18 — Power Pivot/Data Model: relationships, cardinality, star schema, DAX introduction and measures**
- Chapter coverage: Data model grain and relationships; Star schema; Measures versus columns; Read and verify introductory DAX.

**EXCEL-19 — Macros, VBA: recording, editor concepts, variables, conditions, loops, objects, ranges, events, error handling and macro security**
- Chapter coverage: Macro recording and VBA editor; Variables and procedure control; Workbook objects and events; Error handling and macro safety.

**EXCEL-20 — Office Scripts and automation concepts; identify version and license differences**
- Chapter coverage: Office Scripts execution model; Workbook objects and automation; Error handling; Platform availability and license constraints.


#### Phase 5: Reliable workbook engineering

**Learning outcome:** Inspect maintainable reports and follow complete, reconciled spreadsheet examples.

**EXCEL-21 — Advanced workbook architecture: performance, documentation, data integrity, protection, accessibility and maintainability**
- Chapter coverage: Workbook architecture; Calculation cost and performance; Integrity and documentation; Protection and accessible design.

**EXCEL-22 — Fully worked spreadsheet examples with sample data, formulas, intermediate calculation and expected outputs. All examples use neutral realistic datasets, no occupation-specific requirement**
- Chapter coverage: Solved cleaned sales report; Solved financial scenario model; Solved refreshable data model; Reconciliation of every displayed output.


### Power BI — 19 core modules

#### Phase 1: BI foundations and data preparation

**Learning outcome:** Explain the flow from source tables to a clean, validated semantic model.

**POWERBI-01 — Introduction to business intelligence**
- Chapter coverage: Business intelligence workflow; Desktop, Service and reports; Semantic models and dashboards; Edition and license boundaries.

**POWERBI-02 — Interface, datasets, data types, import, DirectQuery and connection choices**
- Chapter coverage: Interface and field types; Import mode and DirectQuery; Connections and credentials; Source-selection tradeoffs.

**POWERBI-03 — Power Query: cleaning, shaping, merges, append, pivot/unpivot, parameters, query folding and M**
- Chapter coverage: Applied query steps; Merge, append and reshape; Parameters and M expressions; Query folding.

**POWERBI-04 — Data preparation: granularity, quality, nulls, duplicates, transformations and reconciliation**
- Chapter coverage: Grain and missing values; Duplicate and key checks; Transformation reliability; Source-to-model reconciliation.


#### Phase 2: Dimensional models and core DAX

**Learning outcome:** Trace relationships and understand how measures change with filter context.

**POWERBI-05 — Dimensional modelling: facts, dimensions, primary/foreign keys, relationships, cardinality and star schema**
- Chapter coverage: Facts and dimensions; Primary and foreign keys; Cardinality and star schemas; Relationship mistakes.

**POWERBI-06 — Model design: date tables, hierarchies, sort columns, active/inactive relationships and filter direction**
- Chapter coverage: Calendar tables and hierarchies; Sorting and relationship direction; Active and inactive relationships; Ambiguous filter paths.

**POWERBI-07 — DAX foundations: syntax, types, operators, calculated columns, calculated tables and measures**
- Chapter coverage: DAX syntax and types; Calculated columns and tables; Measures and aggregation; Verify sample calculations.

**POWERBI-08 — DAX context: row context, filter context, CALCULATE, context transition, ALL, REMOVEFILTERS, KEEPFILTERS**
- Chapter coverage: Row and filter context; CALCULATE and context transition; ALL and REMOVEFILTERS; KEEPFILTERS and context tracing.


#### Phase 3: Advanced analytical calculations

**Learning outcome:** Interpret iterators, time comparisons, segmentation and forecasting with reconciled outputs.

**POWERBI-09 — Iterators and virtual tables: SUMX, AVERAGEX, FILTER, VALUES, DISTINCT, SELECTEDVALUE and variables**
- Chapter coverage: SUMX and AVERAGEX; FILTER and virtual tables; VALUES, DISTINCT and SELECTEDVALUE; Variables and intermediate results.

**POWERBI-10 — Time intelligence: date modelling, period comparisons, running totals and rolling measures**
- Chapter coverage: Calendar prerequisites; Previous-period comparisons; Running totals; Rolling measures and incomplete periods.

**POWERBI-11 — Advanced DAX: ranking, segmentation, cohort analysis, weighted ratios, relationship activation and debugging**
- Chapter coverage: Ranking and tie behavior; Segmentation and cohorts; Weighted ratios and relationship activation; Measure diagnostics.

**POWERBI-15 — Analytics: forecasting concepts, trends, decomposition and limitations**
- Chapter coverage: Trend and forecast foundations; Decomposition; Uncertainty and false inference; Validate analytical statements.


#### Phase 4: Interactive reports and storytelling

**Learning outcome:** Follow visual design, navigation, interaction and mobile report behavior.

**POWERBI-12 — Visual design: charts, tables, matrix, cards, conditional formatting, accessibility and narrative**
- Chapter coverage: Visual encoding and chart selection; Tables, matrices and cards; Conditional formatting; Accessible visual narratives.

**POWERBI-13 — Interactivity: slicers, drilldown, drillthrough, bookmarks, tooltips, buttons, field parameters and cross-filtering**
- Chapter coverage: Slicers and cross-filtering; Drilldown and drillthrough; Bookmarks and buttons; Tooltips and field parameters.

**POWERBI-14 — Report design: layout, themes, mobile layout, consistent semantic definitions and validation**
- Chapter coverage: Report grid and theme; Mobile layouts; Consistent KPI definitions; Layout and value validation.


#### Phase 5: Deployment, governance and complete reports

**Learning outcome:** Explain refresh, access controls, performance and a complete validated report.

**POWERBI-16 — Service and deployment: workspaces, publishing, sharing, scheduled refresh, gateways and distribution**
- Chapter coverage: Workspace and publication flow; Sharing and licensing; Scheduled refresh and gateways; Deployment and refresh failures.

**POWERBI-17 — Security and governance: row-level security, permissions, sensitive data, model ownership and licensing**
- Chapter coverage: Row-level security and roles; Permissions and ownership; Sensitive fields and sharing; Governance and credential handling.

**POWERBI-18 — Optimization: storage modes, cardinality, model size, DAX performance and query diagnostics**
- Chapter coverage: Import and storage modes; Cardinality and model size; Measure performance; Query diagnostics and optimization.

**POWERBI-19 — End-to-end annotated analytics reports with original diagrams, sample datasets, formula outputs and result validation; no Service subscription required to learn**
- Chapter coverage: Solved star schema; Verified measures and time trends; Interactive report walkthrough; Refresh and security review.


### Tableau — 17 core modules

#### Phase 1: Data and visual foundations

**Learning outcome:** Explain source connections, grain, field roles and marks.

**TABLEAU-01 — Introduction to visual analytics**
- Chapter coverage: Data literacy and questions; Tableau product roles; Interface and field pane; Public sharing limitations.

**TABLEAU-02 — Data connections, field types, file sources, live connections and extracts**
- Chapter coverage: Connectable sources; Data types and fields; Live versus extracted data; Connection choices.

**TABLEAU-03 — Data preparation: relationships, joins, unions, pivots, data interpreter, missing data and quality**
- Chapter coverage: Logical relationships; Physical joins and unions; Pivot and data interpreter; Missing data and reconciliation.

**TABLEAU-04 — Dimensions, measures, discrete vs continuous fields, aggregation and granularity**
- Chapter coverage: Dimensions and measures; Discrete and continuous; Granularity and aggregation; Duplicate-row diagnosis.

**TABLEAU-05 — Visual encoding: marks, shelves, color, tooltip, shape, size and axes**
- Chapter coverage: Marks and shelves; Color, size and shape; Axes and labels; Tooltip design.


#### Phase 2: Visual analytics and calculations

**Learning outcome:** Read charts and distinguish row-level, aggregate and filter-dependent calculations.

**TABLEAU-06 — Basic charts: bars, lines, scatter, histograms, box plots, maps and tables**
- Chapter coverage: Bar and line charts; Scatter and distributions; Maps and tables; Chart choice and accessible encodings.

**TABLEAU-07 — Calculations: operators, numeric/text/date functions, logical expressions and nulls**
- Chapter coverage: Calculation syntax; Numeric and text functions; Dates and logic; Null handling and error diagnosis.

**TABLEAU-08 — Aggregation and order of operations: row-level calculations, aggregate expressions and filter order**
- Chapter coverage: Row-level versus aggregate expressions; Aggregate/nonaggregate errors; Filter order; Context filtering.


#### Phase 3: Advanced calculations and analytical methods

**Learning outcome:** Interpret table calculations, LODs, parameters and statistical features.

**TABLEAU-09 — Table calculations: running totals, rank, percent of total, moving average, addressing and partitioning**
- Chapter coverage: Running totals and ranks; Percent of total and moving averages; Addressing and partitioning; Worked result checks.

**TABLEAU-10 — LOD expressions: FIXED, INCLUDE and EXCLUDE, context filters and aggregation interactions**
- Chapter coverage: FIXED LOD; INCLUDE and EXCLUDE; Context filter interaction; Compare levels of aggregation.

**TABLEAU-11 — Parameters, sets, groups, bins, hierarchies and dynamic calculations**
- Chapter coverage: Parameters and sets; Groups and bins; Hierarchies; Dynamic calculations.

**TABLEAU-12 — Advanced analytics: trend lines, forecasting, clustering concepts and interpretation limits**
- Chapter coverage: Trend lines and regression intuition; Forecasting; Clustering; Uncertainty and assumptions.


#### Phase 4: Dashboard communication

**Learning outcome:** Understand interactive layouts and communicate findings with clear visual evidence.

**TABLEAU-13 — Dashboard design: containers, actions, filters, layout, device-specific designs and accessibility**
- Chapter coverage: Containers and device layouts; Filters and dashboard actions; Interactive navigation; Accessibility.

**TABLEAU-14 — Storytelling: visual hierarchy, annotations, tooltips, avoiding misleading encodings and chart selection**
- Chapter coverage: Visual hierarchy and annotations; Narrative and evidence; Tooltip storytelling; Misleading charts and validation.


#### Phase 5: Enterprise delivery and complete examples

**Learning outcome:** Explain performance, privacy, publication and a complete validated dashboard.

**TABLEAU-15 — Performance: extract strategy, query reduction, calculation optimization and dashboard diagnostics**
- Chapter coverage: Extract strategies; Reduce queries and marks; Optimize calculations; Dashboard recording and diagnostics.

**TABLEAU-16 — Publication and governance: permissions, refresh, data privacy, Tableau Public exposure and product licensing**
- Chapter coverage: Publication options and permissions; Refresh and access; Public data exposure; Licensing and governance.

**TABLEAU-17 — Complete illustrated case studies with original sample datasets, visual outputs, calculations and explanation; external paid tools are not required to follow notes**
- Chapter coverage: Solved visual analysis; Solved LOD dashboard; Reconciled interactive case study; Publication and privacy walkthrough.


### Python & Programming — 29 core modules

#### Phase 1: Computational thinking and Python from zero

**Learning outcome:** Trace programs, variables, branches, loops and data structures without assumed coding experience.

**PYTHON-01 — Computers and programming**
- Chapter coverage: Bits, bytes and files; Editors and terminals; Compilers and interpreters; Program input, execution and output.

**PYTHON-02 — Computational thinking**
- Chapter coverage: Problem decomposition; Abstraction and algorithm traces; Pseudocode; Flowcharts and correctness.

**PYTHON-03 — Python installation concepts and environments; read and understand without installing anything**
- Chapter coverage: Python execution modes; Environments and interpreter selection; Source files and commands; Read results without installing software.

**PYTHON-04 — Values, variables, types, objects, expressions, operators, input/output and type conversion**
- Chapter coverage: Values, variables and types; Objects and assignment; Operators and expressions; Input, output and conversion.

**PYTHON-05 — Conditions, loops, nested loops, iteration control, scope and debugging**
- Chapter coverage: Boolean conditions; For and while loops; Nested loops and control statements; Scope and debugging.

**PYTHON-06 — Strings, formatting, lists, tuples, dictionaries, sets, slicing, mutability and comprehensions**
- Chapter coverage: Strings and formatting; Lists and tuples; Dictionaries and sets; Slices, mutability and comprehensions.


#### Phase 2: Software construction

**Learning outcome:** Understand reusable functions, files, packages, objects, testing and concurrency.

**PYTHON-07 — Functions, arguments, return values, recursion, closures, decorators and higher-order functions**
- Chapter coverage: Parameters and return values; Scope and recursion; Higher-order functions and closures; Decorators and call tracing.

**PYTHON-08 — Files, paths, CSV, JSON, exceptions, context managers and defensive programming**
- Chapter coverage: Files, paths and encodings; CSV and JSON; Exceptions; Context managers and defensive input.

**PYTHON-09 — Modules, packages, dependency management, virtual environments, packaging and standards**
- Chapter coverage: Imports and modules; Virtual environments; Dependency versions; Packaging and reproducibility.

**PYTHON-10 — OOP: classes, instances, methods, inheritance, composition, properties, dataclasses and protocols**
- Chapter coverage: Classes and instances; Methods and properties; Composition and inheritance; Dataclasses and protocols.

**PYTHON-11 — Iterators, generators, regex, typing, standard library, logging, configuration and testing**
- Chapter coverage: Iterators and generators; Regular expressions; Type annotations; Standard library, configuration and logs; Software test design.

**PYTHON-12 — Concurrency, threading, processes, async/await, performance profiling and memory tradeoffs**
- Chapter coverage: Threads and processes; Async I/O; Race conditions and synchronization; Profiling and memory costs.


#### Phase 3: Data structures and algorithms

**Learning outcome:** Explain algorithm correctness, search, optimization and resource tradeoffs.

**PYTHON-13 — Complexity: Big-O, time and space, recursion trees and amortized intuition**
- Chapter coverage: Counting operations; Big-O and growth; Recursion trees; Time, space and amortized intuition.

**PYTHON-14 — Arrays, linked lists, stacks, queues, hashing, trees, heaps and graphs**
- Chapter coverage: Arrays and linked lists; Stacks and queues; Hash tables; Trees, heaps and graphs.

**PYTHON-15 — Searching, sorting, divide-and-conquer, greedy algorithms, dynamic programming and backtracking**
- Chapter coverage: Linear and binary search; Sorting; Divide and conquer and greedy methods; Dynamic programming and backtracking.

**PYTHON-16 — Graph traversal, shortest paths, connected components, topological ordering and basic correctness reasoning**
- Chapter coverage: BFS and DFS; Shortest paths; Components and topological ordering; Correctness invariants.


#### Phase 4: Data science and software integration

**Learning outcome:** Follow numerical analysis, data processing, visualization, APIs and complete Python software flows.

**PYTHON-17 — NumPy arrays, indexing, broadcasting, vectorization and numerical computation**
- Chapter coverage: Array shape and dtype; Indexing and slicing; Broadcasting and vectorization; Numerical accuracy.

**PYTHON-18 — Pandas data structures, indexing, cleaning, joins, grouping, dates, reshaping and file I/O**
- Chapter coverage: Series and DataFrame; Filtering and cleaning; Joins, grouping and aggregation; Reshaping, dates and file I/O.

**PYTHON-19 — Matplotlib and visualization; descriptive statistics and exploratory analysis**
- Chapter coverage: Descriptive statistics; Exploratory workflows; Matplotlib and Seaborn; Interactive Plotly and visual integrity.

**PYTHON-20 — SciPy and scikit-learn foundations; link advanced AI topics to AI track rather than duplicate**
- Chapter coverage: SciPy scientific routines; Statistical calculation basics; Scikit-learn estimators and pipelines; Link to canonical AI algorithm lessons.

**PYTHON-21 — HTTP, REST, JSON, databases and SQL using shared web-track lessons**
- Chapter coverage: HTTP and JSON in Python; Request lifecycle and error handling; Database connections; Canonical SQL and API concepts.

**PYTHON-22 — Flask, Django, FastAPI, CLI applications, desktop concepts, automation, security and deployment**
- Chapter coverage: Flask, Django and FastAPI; CLI and scripting; Automation and desktop interfaces; Security, testing and deployment.


#### Phase 5: Programming languages and applied engineering

**Learning outcome:** Compare programming paradigms, understand C/C++, Java and R, and trace complete examples.

**PYTHON-23 — C: compilation, types, control flow, arrays, pointers, memory allocation, structs, files and safe memory handling**
- Chapter coverage: C compilation and types; Control flow and arrays; Pointers and allocation; Structs, files and memory safety.

**PYTHON-24 — C++: references, classes, RAII, templates, STL containers/algorithms, smart pointers and modern conventions**
- Chapter coverage: References and classes; RAII and resource ownership; Templates and STL; Modern smart pointers and conventions.

**PYTHON-25 — Java: JVM, types, objects, interfaces, collections, generics, exceptions, streams, concurrency and packaging**
- Chapter coverage: Java JVM and types; Objects, interfaces and exceptions; Collections and generics; Streams, concurrency and packaging.

**PYTHON-26 — R: vectors, data frames, functions, tidy data, statistical models, visualization and reproducibility**
- Chapter coverage: R vectors and data frames; Functions and tidy data; Statistical modelling; Visualization and reproducibility.

**PYTHON-27 — JavaScript/TypeScript and SQL: reference the complete canonical web-track courses, with a short comparison guide rather than duplicate lessons**
- Chapter coverage: JavaScript and TypeScript comparison; SQL as a declarative language; Cross-links to canonical full-stack lessons.

**PYTHON-28 — Language selection, paradigms, common conceptual differences, portability and maintainability**
- Chapter coverage: Imperative and functional styles; Object-oriented and declarative paradigms; Language and ecosystem selection; Portability and maintainability.

**PYTHON-29 — Fully explained software examples: text processing, structured data pipeline, API-backed application and algorithm traces**
- Chapter coverage: Solved text-processing program; Solved data pipeline; Solved API client; Worked algorithm traces and software review.

### Recommended advanced reading extensions

These are optional, in-platform explanatory extensions of the canonical modules, not separate required courses or inflated core counts. Explain concepts generically first; vendor-specific implementations must be clearly labelled and version-checked. AI: enterprise knowledge retrieval (including Foundry IQ as a vendor example), agent software delivery governance, advanced computer vision and speech, AI-assisted development with verification. Web: distributed architecture and production reliability. Excel: version-aware advanced automation. Power BI: semantic-model governance and optimization. Tableau: enterprise analytics and privacy. Python: numerical performance and language interoperability. Do not represent any extension as already authored, reviewed or institution-certified.

### Editorial and release evidence

For each canonical module, record the chapter topics covered by specific lesson IDs in its scope review and identify any gaps. AI topic additions in this annexure (e.g. formal hypothesis tests, recommendation systems, speech/DSP, named learning frameworks, MCP tool discovery and production monitoring) are explicit obligations of the existing modules, not new, duplicate modules. No change to the existing publication gate: the reader remains unreleased until all required modules and manuscripts meet Sections 4–6. The planned phases and chapter topics do not imply that the lessons or application are complete.


## 9. Course cheat sheets and evidence standard

Every subject course must provide a local, copyable quick-reference cheat sheet derived from its authored chapters, with links back to full explanations and worked examples. It must grow with the actual content, distinguish current draft coverage from the full planned syllabus, and include syntax, formulas or other reusable patterns where appropriate. A cheat sheet supplements rather than replaces the textbook readings.

Factual claims must be checked against primary academic or vendor sources at the relevant version. Each lesson must explain the prerequisite concepts internally. References are optional verification, not required reading. Numerical and executable examples must be independently checked; proprietary runtime behavior that has not actually been tested must be identified as such. No guarantee of infallibility or unlimited topical coverage is made; record uncertainty, exceptions, compatibility limits and corrections. A course is complete only against its defined scope after substantive editorial and technical review, not merely because every module has text.


## 10. Textbook-depth editorial baseline

For Excel, every authored reading must now contain at least seven substantive sections and 500 original explanatory paragraph words, in addition to worked examples, formula syntax, diagrams or tables, limitations and notebook summaries. This is a minimum regression guard, not a definition of academic completeness; complex subjects need further separate chapters where the concept requires it. Preserve existing lesson IDs when expanding manuscripts. For all courses, structure lessons around conceptual explanation, step-by-step application, interpretation, independent checks and explicit compatibility or uncertainty. Do not inflate counts by splitting superficial paragraphs into fake chapters.
