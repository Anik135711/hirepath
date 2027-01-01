// Companies Hiring Process Dataset — Exam Pattern, Syllabus, Eligibility & Rounds
window.COMPANIES_DATA = [
  {
    id: 'tcs',
    name: 'TCS',
    fullName: 'Tata Consultancy Services (NQT)',
    initials: 'TC',
    color: '#0f766e',
    category: 'Service',
    hiringStatus: 'Actively Hiring',
    package: '₹3.36 / 7.0 / 9.0 LPA',
    roles: ['Ninja', 'Digital', 'Prime'],
    batch: '2026 & 2027',
    websiteNote: 'TCS iON NQT Portal',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 2,
      degrees: 'B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc',
      details: [
        'Minimum 60% or 6.0 CGPA throughout 10th, 12th, Diploma, and Graduation/PG.',
        'Maximum 1 pending backlog allowed during exam, must be cleared before joining (0 active at joining).',
        'Overall academic gap must not exceed 24 months (2 years) with valid reason.',
        'Age between 18 and 28 years; full-time courses only.'
      ]
    },
    rounds: [
      { title: 'TCS NQT Integrated Online Test', duration: '190 mins', desc: 'Single proctored exam split into Part A (Foundation) and Part B (Advanced). Performance decides Ninja, Digital, or Prime interview shortlist.' },
      { title: 'Technical Interview (TR)', duration: '25 - 40 mins', desc: 'Deep dive into resume projects, OOP, DBMS/SQL queries, OS basics, and live coding (especially for Digital/Prime).' },
      { title: 'Managerial Interview (MR)', duration: '15 - 25 mins', desc: 'Scenario-based judgment questions, teamwork, willingness to learn, relocation/shift flexibility.' },
      { title: 'HR Interview', duration: '10 - 15 mins', desc: 'Academic verification, background check, salary structure briefing, and service agreement details.' }
    ],
    examPattern: [
      { section: 'Numerical Ability (Part A)', questions: '20', duration: '25 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Verbal Ability (Part A)', questions: '25', duration: '25 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Reasoning Ability (Part A)', questions: '20', duration: '25 min', level: 'Medium', negative: 'No' },
      { section: 'Advanced Quant & Reasoning (Part B)', questions: '15', duration: '25 min', level: 'Med - Hard', negative: 'No' },
      { section: 'Advanced Coding (Part B)', questions: '2', duration: '90 min', level: 'Easy + Hard', negative: 'No' }
    ],
    syllabus: {
      Quantitative: ['Number System, Divisibility & LCM/HCF', 'Percentages, Profit & Loss, SI/CI', 'Time & Work, Pipes & Cisterns', 'Time, Speed & Distance', 'Permutations, Combinations & Probability', 'Data Interpretation & Statistics'],
      Reasoning: ['Number & Letter Series', 'Blood Relations & Coding-Decoding', 'Seating Arrangement & Puzzles', 'Syllogism & Data Sufficiency'],
      Verbal: ['Reading Comprehension', 'Error Spotting & Tenses', 'Sentence Completion & Para Jumbles', 'Synonyms / Antonyms'],
      Coding: ['Arrays, Strings & Matrix Manipulation', 'Greedy & Sliding Window', 'Hashing & Basic Dynamic Programming', 'Number Theory & Bitwise Ops']
    },
    tips: [
      'No negative marking — attempt every single MCQ, but note TCS NQT often disallows revisiting skipped questions.',
      'Solving 1 easy + partial test cases on the 2nd coding question secures Digital; both full passes push you toward Prime.',
      'Keep strong SQL queries (2nd highest salary, GROUP BY/HAVING) and 2 well-explained projects ready.'
    ],
    dsaFocus: ['arrays', 'strings', 'two-pointers', 'dp']
  },
  {
    id: 'infosys',
    name: 'Infosys',
    fullName: 'Infosys (SE / DSE / SP)',
    initials: 'IN',
    color: '#0284c7',
    category: 'Service',
    hiringStatus: 'Upcoming Drive',
    package: '₹3.6 / 6.25 / 9.5 LPA',
    roles: ['System Engineer', 'DSE', 'Specialist Programmer'],
    batch: '2026 & 2027',
    websiteNote: 'InfyTQ / HackWithInfy / Campus',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 2,
      degrees: 'B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc (CS/IT)',
      details: [
        '60% or 6.0 CGPA in 10th, 12th, and graduation (65%+ recommended for SP track).',
        'No active backlogs at the time of application or onboarding.',
        'Max 2 years gap allowed in education (must be continuous during degree).'
      ]
    },
    rounds: [
      { title: 'Online Assessment (Role-specific)', duration: '100 - 180 mins', desc: 'SE includes Reasoning, Technical, Verbal, Pseudocode & Puzzle. DSE/SP consists of 3 pure DSA coding problems (Easy, Medium, Hard).' },
      { title: 'Technical Interview', duration: '30 - 45 mins', desc: 'Live problem solving for SP/DSE, plus OS, DBMS, OOP, Computer Networks, and project architecture.' },
      { title: 'HR Round', duration: '15 mins', desc: 'Behavioral fit, willingness to train at Mysuru campus, and relocation confirmation.' }
    ],
    examPattern: [
      { section: 'Reasoning Ability (SE)', questions: '15', duration: '25 min', level: 'Medium', negative: 'No' },
      { section: 'Mathematical Ability (SE)', questions: '10', duration: '35 min', level: 'Med - Hard', negative: 'No' },
      { section: 'Verbal Ability (SE)', questions: '20', duration: '20 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Pseudocode & Puzzles (SE)', questions: '9', duration: '20 min', level: 'Medium', negative: 'No' },
      { section: 'Coding Round (DSE / SP)', questions: '3', duration: '180 min', level: 'Easy / Med / Hard', negative: 'No' }
    ],
    syllabus: {
      Aptitude: ['Data Interpretation & Probability', 'Cryptarithmetic & Visual Puzzles', 'Syllogism & Logical Deduction'],
      Pseudocode: ['Bitwise Operators & Recursion Tracing', 'OOP Output Prediction', 'Loops & Array Indexing'],
      'Coding (DSE/SP)': ['Greedy Algorithms', 'Graphs (BFS/DFS/Shortest Path)', 'Dynamic Programming', 'Binary Search on Answer']
    },
    tips: [
      'Infosys Mathematical section is tougher than average — practice Probability, PnC, and Cryptarithmetic.',
      'For SP (9.5 LPA), master DP, Greedy, and Graphs; passing 2 out of 3 problems usually guarantees an interview call.'
    ],
    dsaFocus: ['greedy', 'graphs', 'dp', 'binary-search']
  },
  {
    id: 'accenture',
    name: 'Accenture',
    fullName: 'Accenture (ASE / AASE)',
    initials: 'AC',
    color: '#7c3aed',
    category: 'Consulting',
    hiringStatus: 'Actively Hiring',
    package: '₹4.5 / 6.5 LPA',
    roles: ['ASE', 'Advanced ASE'],
    batch: '2026 & 2027',
    websiteNote: 'Accenture Careers Portal',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 1,
      degrees: 'B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc',
      details: [
        'No active backlogs during application and onboarding.',
        'Maximum 1 year gap allowed between 10th and graduation.',
        'Must not have appeared for Accenture recruitment in the last 3 months.'
      ]
    },
    rounds: [
      { title: 'Cognitive & Technical Assessment', duration: '90 mins', desc: 'Eliminatory round testing English, Reasoning, Abstract logic, Pseudocode, MS Office/Common Apps, and Cloud/Networking.' },
      { title: 'Coding Assessment (Unlock after R1)', duration: '45 mins', desc: '2 coding questions (Easy + Medium) — C/C++/Java/Python/DotNet allowed. Decides ASE vs Advanced ASE.' },
      { title: 'Communication Assessment', duration: '30 mins', desc: 'AI-evaluated spoken English test: reading, repeating sentences, Q&A, story retelling, and open speaking.' },
      { title: 'Combined HR + Technical Interview', duration: '20 - 30 mins', desc: 'Project discussion, situational HR questions, teamwork, and role motivation.' }
    ],
    examPattern: [
      { section: 'English Ability', questions: '17', duration: 'Shared 90m', level: 'Easy', negative: 'No' },
      { section: 'Critical Reasoning & Problem Solving', questions: '18', duration: 'Shared 90m', level: 'Medium', negative: 'No' },
      { section: 'Abstract Reasoning', questions: '15', duration: 'Shared 90m', level: 'Easy - Med', negative: 'No' },
      { section: 'Common Apps & MS Office + Cloud/Net', questions: '22', duration: 'Shared 90m', level: 'Medium', negative: 'No' },
      { section: 'Pseudocode', questions: '18', duration: 'Shared 90m', level: 'Medium', negative: 'No' },
      { section: 'Coding Assessment', questions: '2', duration: '45 min', level: 'Easy - Med', negative: 'No' }
    ],
    syllabus: {
      Cognitive: ['Visual/Abstract Sequences', 'Grammar & Sentence Correction', 'Logical Deduction & Flowcharts'],
      Technical: ['Pseudocode (Recursion, Bitwise, Loops)', 'MS Excel/Word Shortcuts & Formulas', 'Networking, Security & Cloud Basics'],
      Coding: ['String Manipulation', 'Array Transformations & Hashing', 'Basic Math & Sorting']
    },
    tips: [
      'Use a quiet room with a good headset for the AI Communication round — fluency and pacing matter more than accent.',
      'Pseudocode + Networking/Cloud carry high weightage in Round 1.'
    ],
    dsaFocus: ['arrays', 'strings', 'stack-queue']
  },
  {
    id: 'wipro',
    name: 'Wipro',
    fullName: 'Wipro (NLTH / Elite)',
    initials: 'WP',
    color: '#9333ea',
    category: 'Service',
    hiringStatus: 'Open',
    package: '₹3.5 - 6.5 LPA',
    roles: ['Project Engineer', 'Turbo'],
    batch: '2026 & 2027',
    websiteNote: 'Wipro Superset Portal',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 3,
      degrees: 'B.E. / B.Tech / 5-yr Integrated M.Tech',
      details: [
        '60% or above in 10th, 12th, and Graduation (or equivalent CGPA).',
        'No active backlogs at onboarding; max 1 allowed during test.',
        'Maximum 3 years education gap allowed (none during graduation).'
      ]
    },
    rounds: [
      { title: 'Online Aptitude + Coding + Essay Test', duration: '128 mins', desc: 'Aptitude sections, 2 coding problems, and 1 written essay communication section.' },
      { title: 'Business Discussion / Technical Interview', duration: '25 - 35 mins', desc: 'Core CS subjects (C/Java/Python, DBMS, OS), project overview, and logical questions.' },
      { title: 'HR Discussion', duration: '10 - 15 mins', desc: 'Compensation, service agreement, and relocation verification.' }
    ],
    examPattern: [
      { section: 'Aptitude (Quant, Logical, Verbal)', questions: '50', duration: '48 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Written Communication (Essay)', questions: '1', duration: '20 min', level: 'Easy', negative: 'No' },
      { section: 'Online Coding', questions: '2', duration: '60 min', level: 'Easy - Med', negative: 'No' }
    ],
    syllabus: {
      Aptitude: ['Percentages, Profit/Loss, Averages', 'Seating Arrangement & Blood Relations', 'Reading Comprehension & Active/Passive Voice'],
      Essay: ['200-400 words clear structure: Intro, 2 Body Paragraphs, Conclusion', 'Watch spelling, grammar, and punctuation'],
      Coding: ['Arrays, Strings, Pattern Printing', 'Prime/GCD/LCM, Sorting & Searching']
    },
    tips: [
      'Avoid filler words and spelling errors in the automated Essay round — aim for ~280 crisp, well-structured words.',
      'Even 1 full pass + partial 2nd pass on coding clears the NLTH cutoff comfortably.'
    ],
    dsaFocus: ['arrays', 'strings', 'binary-search']
  },
  {
    id: 'cognizant',
    name: 'Cognizant',
    fullName: 'Cognizant (GenC / GenC Next)',
    initials: 'CG',
    color: '#0369a1',
    category: 'Service',
    hiringStatus: 'Actively Hiring',
    package: '₹4.0 / 5.4 / 6.75 LPA',
    roles: ['GenC', 'GenC Pro', 'GenC Next'],
    batch: '2026 & 2027',
    websiteNote: 'Superset / Campus Drives',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 2,
      degrees: 'B.E. / B.Tech / M.E. / M.Tech / MCA',
      details: [
        'Minimum 60% in 10th, 12th, and current graduation aggregate.',
        'No standing arrears at the time of appearing.',
        'Up to 2 years gap allowed in education.'
      ]
    },
    rounds: [
      { title: 'Communication Assessment', duration: '45 mins', desc: 'Evaluates pronunciation, reading comprehension, fluency, and listening.' },
      { title: 'Aptitude + Technical Assessment', duration: '100 - 120 mins', desc: 'Gamified aptitude/quant plus SQL queries, Web (HTML/CSS/JS), and Java/Python coding.' },
      { title: 'SME Technical Interview', duration: '30 - 40 mins', desc: 'Strong focus on SQL queries, Java OOP, Collections, and final-year project.' }
    ],
    examPattern: [
      { section: 'Quantitative & Analytical', questions: '25', duration: '35 min', level: 'Easy - Med', negative: 'No' },
      { section: 'SQL Queries', questions: '2', duration: '25 min', level: 'Medium', negative: 'No' },
      { section: 'Coding (Java / Python)', questions: '2', duration: '40 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Web / Cloud MCQs', questions: '10', duration: '20 min', level: 'Easy', negative: 'No' }
    ],
    syllabus: {
      SQL: ['JOINs, GROUP BY, HAVING, Subqueries', 'String & Date Functions, CASE WHEN'],
      Coding: ['Arrays, Strings, OOP Classes', 'HashMap/Dictionary Frequency Problems'],
      Web: ['Semantic HTML, CSS Box Model, Flexbox', 'Basic JavaScript DOM & ES6']
    },
    tips: [
      'Choose your cluster carefully (Java vs Python) — SQL is mandatory in both and carries high weightage.',
      'Practice basic SELECT/JOIN/HAVING queries without autocomplete.'
    ],
    dsaFocus: ['arrays', 'strings', 'linked-list']
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    fullName: 'Capgemini (Exceller)',
    initials: 'CP',
    color: '#0ea5e9',
    category: 'Consulting',
    hiringStatus: 'Upcoming Drive',
    package: '₹4.25 / 5.75 / 7.5 LPA',
    roles: ['Analyst', 'Senior Analyst'],
    batch: '2026 & 2027',
    websiteNote: 'Superset / Campus Drives',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 1,
      degrees: 'B.E. / B.Tech / MCA',
      details: [
        '60% aggregate in 10th, 12th, and graduation.',
        'Zero active backlogs.',
        'Maximum 1 year gap between 12th and graduation.'
      ]
    },
    rounds: [
      { title: 'Technical & Pseudocode Test', duration: '45 mins', desc: 'Eliminatory MCQs on Pseudocode, DSA basics, Networking, and Cloud.' },
      { title: 'English Communication + Game-Based Aptitude', duration: '54 mins', desc: 'Interactive cognitive games testing grid memory, motion challenge, and deductive logic.' },
      { title: 'Behavioral Competency + Coding (7.5 LPA)', duration: '45 mins', desc: 'Situational profile test; optional coding unlocks 5.75 & 7.5 LPA tracks.' },
      { title: 'Technical + HR Interview', duration: '25 - 35 mins', desc: 'Projects, CS fundamentals, and behavioral questions.' }
    ],
    examPattern: [
      { section: 'Technical & Pseudocode', questions: '40', duration: '45 min', level: 'Medium', negative: 'No' },
      { section: 'English MCQ', questions: '30', duration: '30 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Game-Based Aptitude', questions: '4 games', duration: '24 min', level: 'Medium', negative: 'No' },
      { section: 'Coding (For Higher Package)', questions: '2', duration: '45 min', level: 'Medium', negative: 'No' }
    ],
    syllabus: {
      Technical: ['Pseudocode Tracing & Complexity', 'Tree/Stack/Queue Basics', 'OSI Model & Cloud Fundamentals'],
      Games: ['Deductive Logic Grid', 'Inductive Reasoning', 'Grid Challenge & Motion Challenge']
    },
    tips: [
      'Round 1 (Pseudocode + Technical) eliminates the largest chunk — revise bitwise ops, recursion trees, and stack/queue rules.',
      'Practice game-based aptitude patterns once beforehand so instructions don’t waste time.'
    ],
    dsaFocus: ['stack-queue', 'trees', 'arrays']
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    fullName: 'Deloitte USI / India',
    initials: 'DL',
    color: '#16a34a',
    category: 'Consulting',
    hiringStatus: 'Open',
    package: '₹7.6 - 10.0 LPA',
    roles: ['Analyst', 'BTA', 'Data Analyst'],
    batch: '2026 & 2027',
    websiteNote: 'Deloitte Careers / Campus',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.0,
      maxActiveBacklogs: 0,
      maxGapYears: 1,
      degrees: 'B.E. / B.Tech / MCA / MBA',
      details: [
        'Minimum 60% or 6.0 CGPA with no active backlogs.',
        'Strong communication and presentation skills are heavily weighted.'
      ]
    },
    rounds: [
      { title: 'Online Aptitude & Tech Test', duration: '90 mins', desc: 'Quant, Logical, Verbal, plus SQL/Python/Core CS MCQs depending on track.' },
      { title: 'JAM / Group Case Discussion', duration: '20 - 30 mins', desc: 'Evaluates clarity of thought, listening, collaboration, and structured problem solving.' },
      { title: 'Technical + Partner Interview', duration: '30 - 45 mins', desc: 'Project impact, SQL/Excel/Python fundamentals, guesstimates, and cultural alignment.' }
    ],
    examPattern: [
      { section: 'Quantitative Ability', questions: '25', duration: '30 min', level: 'Medium', negative: 'No' },
      { section: 'Logical Reasoning', questions: '25', duration: '30 min', level: 'Medium', negative: 'No' },
      { section: 'Verbal Ability', questions: '25', duration: '25 min', level: 'Easy - Med', negative: 'No' },
      { section: 'Technical / SQL MCQs', questions: '15', duration: '20 min', level: 'Medium', negative: 'No' }
    ],
    syllabus: {
      Aptitude: ['Data Interpretation & Charts', 'Profit/Loss, Ratios & Probability', 'Syllogism & Critical Reasoning'],
      Consulting: ['Basic Guesstimates', 'SQL Joins & Aggregations', 'Case Structuring & SDLC']
    },
    tips: [
      'In Group Discussion, summarize key points constructively and invite quiet speakers — quality beats volume.',
      'Be ready to quantify impact on every resume project (latency reduced, accuracy improved, users served).'
    ],
    dsaFocus: ['arrays', 'strings']
  },
  {
    id: 'amazon',
    name: 'Amazon',
    fullName: 'Amazon (SDE-I / Intern)',
    initials: 'AM',
    color: '#ea580c',
    category: 'Product',
    hiringStatus: 'Actively Hiring',
    package: '₹18 - 44 LPA (TC)',
    roles: ['SDE-I', 'SDE Intern'],
    batch: '2026, 2027 & 2028',
    websiteNote: 'Amazon Jobs Portal',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.5,
      maxActiveBacklogs: 0,
      maxGapYears: 5,
      degrees: 'B.E. / B.Tech / M.Tech / MS in CS or related',
      details: [
        'No strict percentage cutoff officially, though 6.5+ CGPA and 0 active backlogs are strongly preferred.',
        'Must demonstrate strong DSA problem-solving and Amazon Leadership Principles (LPs).'
      ]
    },
    rounds: [
      { title: 'Online Assessment (OA)', duration: '105 mins', desc: '2 Medium-Hard DSA coding problems + Work Style Survey based on Leadership Principles.' },
      { title: 'Technical Round 1 (DSA)', duration: '60 mins', desc: '2 coding questions (live editor): explain brute force, optimize, trace edge cases, analyze complexity.' },
      { title: 'Technical Round 2 (DSA + CS)', duration: '60 mins', desc: 'DSA problems (Trees/Graphs/DP) + OS/DBMS/OOP fundamentals + 1-2 LP behavioral questions.' },
      { title: 'Bar Raiser / Hiring Manager', duration: '60 mins', desc: 'Deep behavioral drill using STAR format on LPs (Ownership, Dive Deep, Deliver Results) + LLD/problem solving.' }
    ],
    examPattern: [
      { section: 'Coding Problem 1', questions: '1', duration: 'Shared 70m', level: 'Medium', negative: 'No' },
      { section: 'Coding Problem 2', questions: '1', duration: 'Shared 70m', level: 'Med - Hard', negative: 'No' },
      { section: 'Work Simulation & Work Style', questions: 'Survey', duration: '35 min', level: 'Behavioral', negative: 'No' }
    ],
    syllabus: {
      'Top DSA Topics': ['Trees, BST & LCA', 'Graphs (BFS/DFS, Dijkstra, Topo Sort)', 'Dynamic Programming & Memoization', 'Sliding Window, Heaps & Greedy'],
      'Leadership Principles': ['Customer Obsession', 'Ownership', 'Dive Deep', 'Bias for Action', 'Invent & Simplify', 'Deliver Results']
    },
    tips: [
      'Prepare 6-8 genuine STAR stories mapped to Amazon Leadership Principles — interviewers probe follow-up numbers.',
      'Always write bug-free, modular code and talk through edge cases (empty input, duplicates, overflow) before finishing.'
    ],
    dsaFocus: ['trees', 'graphs', 'heaps', 'dp', 'two-pointers']
  },
  {
    id: 'google',
    name: 'Google',
    fullName: 'Google (SWE / Intern)',
    initials: 'GO',
    color: '#dc2626',
    category: 'Product',
    hiringStatus: 'Actively Hiring',
    package: '₹32 - 58 LPA (TC)',
    roles: ['SWE Early Career', 'SWE Intern'],
    batch: '2026, 2027 & 2028',
    websiteNote: 'Google Careers Portal',
    eligibility: {
      minPercent: 60,
      minCgpa: 7.0,
      maxActiveBacklogs: 0,
      maxGapYears: 5,
      degrees: 'B.Tech / B.E. / M.Tech / PhD in CS or equivalent',
      details: [
        'Degree in CS/IT or equivalent practical engineering experience.',
        'Very high bar on algorithmic problem solving, code cleanliness, and communication.'
      ]
    },
    rounds: [
      { title: 'Online Coding Challenge / Screen', duration: '90 mins', desc: '2 challenging algorithmic problems focused on Graphs, DP, Trees, or Math.' },
      { title: 'Phone Screen', duration: '45 mins', desc: '1-2 DSA problems solved in a plain document without IDE autocomplete.' },
      { title: 'Onsite Loop (3-4 Tech Rounds)', duration: '45 min each', desc: 'Medium-Hard DSA with iterative follow-ups scaling constraints or changing requirements.' },
      { title: 'Googleyness & Leadership', duration: '45 mins', desc: 'Collaboration, ambiguity handling, ethics, and inclusive teamwork.' }
    ],
    examPattern: [
      { section: 'Online Assessment (2 problems)', questions: '2', duration: '90 min', level: 'Med - Hard', negative: 'No' },
      { section: 'Technical Interviews', questions: '3-4 rounds', duration: '45 min each', level: 'Hard', negative: 'No' },
      { section: 'Googleyness & Leadership', questions: '1 round', duration: '45 min', level: 'Behavioral', negative: 'No' }
    ],
    syllabus: {
      'Core DSA': ['Graphs, Union-Find & Shortest Paths', 'Dynamic Programming (2D, Interval, Bitmask)', 'Trees, Tries & Recursion', 'Binary Search on Answer & Two Pointers']
    },
    tips: [
      'Clarify all assumptions and constraints first — Google interviewers intentionally give slightly open-ended problems.',
      'Practice coding cleanly without autocomplete and dry-run your code line-by-line.'
    ],
    dsaFocus: ['graphs', 'dp', 'trees', 'tries-bits', 'binary-search']
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    fullName: 'Microsoft (SWE / Explore)',
    initials: 'MS',
    color: '#4f46e5',
    category: 'Product',
    hiringStatus: 'Actively Hiring',
    package: '₹28 - 52 LPA (TC)',
    roles: ['SWE', 'SWE Intern'],
    batch: '2026, 2027 & 2028',
    websiteNote: 'Microsoft Careers Portal',
    eligibility: {
      minPercent: 65,
      minCgpa: 7.0,
      maxActiveBacklogs: 0,
      maxGapYears: 2,
      degrees: 'B.E. / B.Tech / M.Tech / MS in CS/IT/ECE',
      details: [
        '7.0+ CGPA typical for campus shortlists; strong GitHub/open-source helps off-campus.',
        '0 active backlogs at the time of interview.'
      ]
    },
    rounds: [
      { title: 'Codility Online Assessment', duration: '60 - 90 mins', desc: '2-3 coding problems on Codility focusing on clean edge-case handling and optimal time complexity.' },
      { title: 'Technical Round 1', duration: '45 - 60 mins', desc: 'DSA (Linked Lists, Trees, Strings, Arrays) + OOP & debugging.' },
      { title: 'Technical Round 2', duration: '45 - 60 mins', desc: 'Harder DSA + OS/DBMS concepts + deep discussion on your best project.' },
      { title: 'AA (As Appropriate) / Hiring Manager', duration: '45 - 60 mins', desc: 'System thinking, scalability, growth mindset, and behavioral alignment.' }
    ],
    examPattern: [
      { section: 'Codility Coding Round', questions: '2 - 3', duration: '90 min', level: 'Medium', negative: 'No' },
      { section: 'Tech + AA Interviews', questions: '3 rounds', duration: '45-60m each', level: 'Med - Hard', negative: 'No' }
    ],
    syllabus: {
      DSA: ['Linked Lists, Stacks & Queues', 'Binary Trees & BSTs', 'Strings, Hashing & Sliding Window', 'Graphs & Dynamic Programming'],
      'Core CS': ['OS (Threads, Deadlocks, Virtual Memory)', 'DBMS (Normalization, ACID, Indexes)', 'OOP & Design Patterns']
    },
    tips: [
      'Codility scores hidden edge cases heavily — always test empty inputs, single-element arrays, negative numbers, and duplicates.',
      'Microsoft strongly values "Growth Mindset" — reflect honestly on mistakes and what you learned.'
    ],
    dsaFocus: ['linked-list', 'trees', 'bst', 'strings', 'arrays']
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    fullName: 'Flipkart (SDE-I / GRiD)',
    initials: 'FK',
    color: '#ca8a04',
    category: 'Product',
    hiringStatus: 'Open',
    package: '₹20 - 32 LPA (TC)',
    roles: ['SDE-I', 'Backend Intern'],
    batch: '2026 & 2027',
    websiteNote: 'Flipkart Careers / GRiD',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.5,
      maxActiveBacklogs: 0,
      maxGapYears: 3,
      degrees: 'B.E. / B.Tech / M.Tech',
      details: [
        'No strict cutoff for GRiD/off-campus; strong DSA and Low-Level Design (Machine Coding) are decisive.'
      ]
    },
    rounds: [
      { title: 'Online Coding Assessment', duration: '90 mins', desc: '3 DSA problems ranging from Medium to Hard.' },
      { title: 'Machine Coding Round (Signature)', duration: '90 mins', desc: 'Build a working, clean, modular in-memory OOP app (e.g., Splitwise, Parking Lot, Cab Booking) with demo.' },
      { title: 'Problem Solving & Data Structures', duration: '60 mins', desc: '2 live DSA coding problems focused on optimal solutions.' },
      { title: 'Hiring Manager Round', duration: '45 mins', desc: 'Past projects, architecture tradeoffs, ownership, and team fit.' }
    ],
    examPattern: [
      { section: 'Online Assessment', questions: '3', duration: '90 min', level: 'Med - Hard', negative: 'No' },
      { section: 'Machine Coding (LLD)', questions: '1 app', duration: '90 min', level: 'Practical', negative: 'No' },
      { section: 'PS/DS + HM Interviews', questions: '2 rounds', duration: '45-60m each', level: 'Med - Hard', negative: 'No' }
    ],
    syllabus: {
      DSA: ['Binary Search on Answer', 'Graphs & Greedy', 'DP & Heaps'],
      'Machine Coding': ['SOLID Principles', 'Strategy / Factory / Observer Patterns', 'Clean separation: Models, Services, Repositories', 'Executable driver class with test cases']
    },
    tips: [
      'Prioritize working, clean code over over-engineering during the 90-min Machine Coding round.',
      'Handle invalid inputs gracefully and leave 10 minutes at the end to run demo scenarios.'
    ],
    dsaFocus: ['binary-search', 'heaps', 'greedy', 'graphs']
  },
  {
    id: 'atlassian',
    name: 'Atlassian',
    fullName: 'Atlassian (SWE)',
    initials: 'AT',
    color: '#2563eb',
    category: 'Product',
    hiringStatus: 'Actively Hiring',
    package: '₹24 - 50 LPA (TC)',
    roles: ['SWE', 'Frontend Engineer'],
    batch: '2026 & 2027',
    websiteNote: 'Atlassian Careers',
    eligibility: {
      minPercent: 60,
      minCgpa: 6.5,
      maxActiveBacklogs: 0,
      maxGapYears: 5,
      degrees: 'B.E. / B.Tech / M.Tech / Equivalent',
      details: [
        'Strong focus on practical coding, clean design, and Atlassian Values.'
      ]
    },
    rounds: [
      { title: 'HackerRank Online Assessment', duration: '90 mins', desc: '3 practical algorithmic & data processing problems.' },
      { title: 'Coding & Data Structures', duration: '60 mins', desc: 'Practical problem solving (e.g., Rate Limiter, File Size Tracker, Voting System) with clean unit-testable code.' },
      { title: 'Code Design / Low-Level Design', duration: '60 mins', desc: 'Iterative feature extension and maintainability tradeoffs.' },
      { title: 'Values Interview', duration: '45 mins', desc: 'Real stories aligned to Atlassian’s 5 values (Open company, Build with heart, Play as a team, etc.).' }
    ],
    examPattern: [
      { section: 'Online Assessment', questions: '3', duration: '90 min', level: 'Medium', negative: 'No' },
      { section: 'Practical Coding + Design', questions: '2 rounds', duration: '60m each', level: 'Med - Hard', negative: 'No' },
      { section: 'Values & Management', questions: '2 rounds', duration: '45m each', level: 'Behavioral', negative: 'No' }
    ],
    syllabus: {
      'Practical Coding': ['HashMaps, Heaps & Sorting', 'Sliding Window / Rate Limiting', 'Modular OOP & Unit Testing'],
      Values: ['Open company, no bullshit', 'Build with heart and balance', 'Don’t overlook the customer', 'Play, as a team', 'Be the change you seek']
    },
    tips: [
      'Write clean interfaces and unit tests proactively — Atlassian evaluates readability and extensibility just as much as Big-O.'
    ],
    dsaFocus: ['arrays', 'heaps', 'tries-bits', 'two-pointers']
  }
];
