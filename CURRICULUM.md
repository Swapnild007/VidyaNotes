# VidyaNotes — Independent Academic Curriculum Blueprint
Version 1.0 | 5 December 2026 | Proposed specification, not a completed curriculum manuscript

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
