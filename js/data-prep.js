// Preparation Hub Dataset: Aptitude, DSA, Technical (OS/DBMS/CN/OOP), HR — Notes + Practice Problems
window.PREP_DATA = {
  aptitude: {
    label: 'Aptitude',
    icon: 'brain',
    desc: 'Quantitative formulas, logical shortcuts, verbal rules & MCQ drills.',
    notes: [
      {
        id: 'apt-num',
        title: 'Number System & Divisibility',
        readTime: '6 min',
        sections: [
          {
            heading: 'Core Classification & Properties',
            body: 'Questions on Number System make up 15–20% of TCS NQT, Infosys, and Wipro quantitative sections. Master unit-digit cycles, divisibility rules, and LCM/HCF identities to save crucial seconds.',
            formulas: [
              { label: 'LCM × HCF Identity', expr: 'LCM(a, b) × HCF(a, b) = a × b' },
              { label: 'Sum of first n naturals', expr: 'n(n + 1) / 2' },
              { label: 'Sum of squares', expr: 'n(n + 1)(2n + 1) / 6' },
              { label: 'Sum of cubes', expr: '[n(n + 1) / 2]²' }
            ]
          },
          {
            heading: 'Quick Divisibility Rules',
            table: {
              headers: ['Divisor', 'Rule', 'Example'],
              rows: [
                ['3 / 9', 'Sum of digits divisible by 3 / 9', '729 → 7+2+9=18 (✓)'],
                ['4 / 8', 'Last 2 digits / Last 3 digits divisible by 4 / 8', '5124 → 24÷4=6 (✓)'],
                ['6', 'Divisible by both 2 and 3', '432 → even & sum 9 (✓)'],
                ['11', '|(Sum odd pos) − (Sum even pos)| is 0 or multiple of 11', '2728 → |10−10|=0 (✓)']
              ]
            }
          },
          {
            heading: 'Unit Digit Cyclicity',
            callout: {
              type: 'formula',
              title: 'Shortcut',
              text: 'Digits 0, 1, 5, 6 always end in themselves. Digits 4 & 9 repeat every 2 powers. Digits 2, 3, 7, 8 repeat every 4 powers — divide the exponent by 4 and use the remainder (if 0, use 4).'
            }
          }
        ]
      },
      {
        id: 'apt-pct',
        title: 'Percentages, Profit & Loss',
        readTime: '5 min',
        sections: [
          {
            heading: 'Fraction-to-Percentage Cheat Sheet',
            body: 'Converting percentages into fractions cuts calculation time in half during Data Interpretation and Profit/Loss.',
            formulas: [
              { label: '1/3, 2/3', expr: '33.33%, 66.67%' },
              { label: '1/6, 1/7', expr: '16.67%, 14.28%' },
              { label: '1/8, 3/8', expr: '12.5%, 37.5%' },
              { label: '1/9, 1/11', expr: '11.11%, 9.09%' }
            ]
          },
          {
            heading: 'Successive Change & Profit/Loss',
            formulas: [
              { label: 'Successive % change', expr: 'a + b + (ab / 100)' },
              { label: 'Profit %', expr: '((SP − CP) / CP) × 100' },
              { label: 'Selling Price (Discount d%)', expr: 'SP = MP × (1 − d/100)' },
              { label: 'Same SP, +x% & −x%', expr: 'Always Loss = x² / 100 %' }
            ],
            callout: {
              type: 'tip',
              title: 'Exam Trap',
              text: 'If A is 25% more than B, then B is NOT 25% less than A. Use [x / (100 + x)] × 100 → 25/125 = 20% less.'
            }
          }
        ]
      },
      {
        id: 'apt-tsw',
        title: 'Time, Work & Speed Distance',
        readTime: '6 min',
        sections: [
          {
            heading: 'LCM Method for Time & Work',
            body: 'Assume Total Work = LCM of individual days. Calculate each worker’s 1-day efficiency (Work / Days) instead of juggling messy fractions.',
            bullets: [
              'If A takes 12 days and B takes 18 days → Total Work = LCM(12, 18) = 36 units.',
              'Efficiency of A = 3 u/day, B = 2 u/day → Together = 5 u/day.',
              'Time together = 36 / 5 = 7.2 days.'
            ]
          },
          {
            heading: 'Time, Speed, Distance & Trains',
            formulas: [
              { label: 'km/h → m/s', expr: 'Speed × (5 / 18)' },
              { label: 'm/s → km/h', expr: 'Speed × (18 / 5)' },
              { label: 'Average speed (equal dist)', expr: '2ab / (a + b)' },
              { label: 'Relative speed', expr: 'Opp: a + b | Same: |a − b|' }
            ]
          }
        ]
      },
      {
        id: 'apt-lr',
        title: 'Logical Reasoning & Probability',
        readTime: '5 min',
        sections: [
          {
            heading: 'Probability & PnC Essentials',
            formulas: [
              { label: 'Permutations (Order matters)', expr: 'nPr = n! / (n − r)!' },
              { label: 'Combinations (Order ignored)', expr: 'nCr = n! / [r!(n − r)!]' },
              { label: 'Circular arrangements', expr: '(n − 1)!' },
              { label: 'Complement Probability', expr: 'P(at least 1) = 1 − P(none)' }
            ]
          },
          {
            heading: 'Syllogism Venn Rules',
            bullets: [
              'Draw the minimal overlapping Venn diagram for every "Some" and "All" statement.',
              'A conclusion follows ONLY if it holds true across ALL possible valid diagrams.',
              'Watch for "Either-Or" pairs: same subject & predicate, one positive + one negative, neither definitely true.'
            ]
          }
        ]
      },
      {
        id: 'apt-verbal',
        title: 'Verbal Ability & Grammar',
        readTime: '4 min',
        sections: [
          {
            heading: 'High-Frequency Grammar Rules',
            bullets: [
              'Subject-Verb Agreement: "Neither of the students IS present" (singular verb after each/every/neither/either).',
              'Tenses with "Since" vs "For": Use "since" for a point in time (2022, Monday); "for" for duration (3 years).',
              'Parallelism: Items in a list must share grammatical form — "coding, testing, and debugging".',
              'Conditional clauses: "If I had studied, I would have passed" (never "If I would have").'
            ],
            callout: {
              type: 'tip',
              title: 'Para Jumbles Hack',
              text: 'Spot the mandatory opening sentence (introduces full noun, no pronouns like he/this/therefore), then pair noun → pronoun links and cause → effect transitions.'
            }
          }
        ]
      }
    ],
    questions: [
      {
        id: 'aq-1', topic: 'Percentages', difficulty: 'Easy',
        q: 'If the price of a laptop increases by 20% and then decreases by 20%, what is the net percentage change?',
        options: ['No change (0%)', '4% increase', '4% decrease', '2% decrease'],
        answer: 2,
        explanation: 'Using successive change formula: a + b + (ab/100) = 20 − 20 + (20 × −20)/100 = −4%, i.e., a 4% decrease.'
      },
      {
        id: 'aq-2', topic: 'Number System', difficulty: 'Easy',
        q: 'What is the unit digit of 7²³?',
        options: ['1', '3', '7', '9'],
        answer: 1,
        explanation: 'Cycle of 7 is [7, 9, 3, 1] (length 4). 23 mod 4 = 3. The 3rd number in the cycle is 3.'
      },
      {
        id: 'aq-3', topic: 'Time & Work', difficulty: 'Medium',
        q: 'A can finish a job in 12 days and B in 18 days. They work together for 4 days, then A leaves. How many more days will B take to finish the rest?',
        options: ['6 days', '8 days', '10 days', '7.5 days'],
        answer: 1,
        explanation: 'LCM(12,18)=36 units. A=3 u/day, B=2 u/day. In 4 days together: 4×5=20 units done. Remaining = 16 units. B alone takes 16/2 = 8 days.'
      },
      {
        id: 'aq-4', topic: 'Speed & Distance', difficulty: 'Easy',
        q: 'A car travels from A to B at 40 km/h and returns at 60 km/h. What is its average speed for the entire round trip?',
        options: ['50 km/h', '48 km/h', '46 km/h', '52 km/h'],
        answer: 1,
        explanation: 'Equal distance average speed = 2ab/(a+b) = (2×40×60)/(40+60) = 4800/100 = 48 km/h.'
      },
      {
        id: 'aq-5', topic: 'Probability', difficulty: 'Medium',
        q: 'Two fair dice are thrown simultaneously. What is the probability that the sum of numbers is 9?',
        options: ['1/12', '1/9', '1/6', '5/36'],
        answer: 1,
        explanation: 'Favorable pairs: (3,6), (4,5), (5,4), (6,3) → 4 outcomes out of 36. Probability = 4/36 = 1/9.'
      },
      {
        id: 'aq-6', topic: 'Profit & Loss', difficulty: 'Medium',
        q: 'A shopkeeper sells two items for ₹1200 each, gaining 20% on one and losing 20% on the other. What is his overall result?',
        options: ['No profit, no loss', '4% loss', '4% profit', '2% loss'],
        answer: 1,
        explanation: 'When SP is the same with +x% and −x%, there is always a loss of x²/100 % = 400/100 = 4% loss.'
      },
      {
        id: 'aq-7', topic: 'PnC', difficulty: 'Medium',
        q: 'In how many ways can 5 friends be seated around a circular table?',
        options: ['120', '24', '60', '12'],
        answer: 1,
        explanation: 'Circular permutations of n distinct items = (n − 1)! = 4! = 24 ways.'
      },
      {
        id: 'aq-8', topic: 'Verbal', difficulty: 'Easy',
        q: 'Choose the grammatically correct sentence:',
        options: [
          'Neither of the candidates were selected.',
          'Neither of the candidates was selected.',
          'Neither of the candidate was selected.',
          'Neither candidates was selected.'
        ],
        answer: 1,
        explanation: '"Neither of" is followed by a plural noun ("candidates") and a singular verb ("was").'
      }
    ]
  },

  dsa: {
    label: 'DSA Concepts',
    icon: 'code',
    desc: 'Big-O complexity, algorithmic patterns, templates & quizzes.',
    notes: [
      {
        id: 'dsa-bigo',
        title: 'Big-O & Constraints Guide',
        readTime: '5 min',
        sections: [
          {
            heading: 'Picking the Right Algorithm from Input Size (n)',
            body: 'In online assessments (~10⁸ ops/sec budget), the constraint on n immediately hints at the expected time complexity.',
            table: {
              headers: ['Constraint (n)', 'Target Complexity', 'Typical Techniques'],
              rows: [
                ['n ≤ 18', 'O(2ⁿ) or O(n!)', 'Backtracking, Bitmask DP'],
                ['n ≤ 400', 'O(n³)', 'Floyd-Warshall, 3D DP'],
                ['n ≤ 5,000', 'O(n²)', '2D DP, Nested loops'],
                ['n ≤ 2 × 10⁵', 'O(n log n) or O(n)', 'Sorting, Binary Search, Heap, Sliding Window, HashMap'],
                ['n ≤ 10⁹+', 'O(log n) or O(1)', 'Binary Search on Answer, Math, Fast Exponentiation']
              ]
            }
          }
        ]
      },
      {
        id: 'dsa-patterns',
        title: 'Core Interview Patterns',
        readTime: '6 min',
        sections: [
          {
            heading: 'When to Use Which Pattern?',
            bullets: [
              'Subarray / Substring with condition → Sliding Window (if non-negative) or Prefix Sum + HashMap (if negatives allowed).',
              'Sorted array pair/triplet → Two Pointers.',
              'Monotonic feasibility ("minimize the maximum") → Binary Search on Answer.',
              'Next greater / smaller element → Monotonic Stack.',
              'K largest / smallest / merge K sorted → Heap / Priority Queue.',
              'Shortest path unweighted → BFS; weighted non-negative → Dijkstra; negative edges → Bellman-Ford.',
              'Overlapping subproblems + optimal substructure → Dynamic Programming.'
            ],
            code: {
              lang: 'python',
              label: 'Binary Search on Answer Template',
              content: `def binary_search_answer(low, high, is_valid):
    ans = high
    while low <= high:
        mid = low + (high - low) // 2
        if is_valid(mid):
            ans = mid
            high = mid - 1  # try smaller feasible answer
        else:
            low = mid + 1
    return ans`
            }
          }
        ]
      },
      {
        id: 'dsa-dp-guide',
        title: 'Dynamic Programming Blueprint',
        readTime: '5 min',
        sections: [
          {
            heading: '4-Step Framework for Any DP Problem',
            bullets: [
              '1. Define State: What uniquely describes a subproblem? (e.g., dp[i][j] = max value using first i items with capacity j).',
              '2. Write Transition: How does the current state depend on smaller states (take vs skip)?',
              '3. Set Base Cases: Empty prefix, zero capacity, single cell.',
              '4. Optimize Space: If row i only uses row i−1, collapse 2D table into a 1D array!'
            ],
            callout: {
              type: 'tip',
              title: 'Classic Families',
              text: 'Master 5 families and you cover 85% of interviews: (1) 1D Fibonacci/House Robber, (2) 0/1 & Unbounded Knapsack, (3) LCS/Edit Distance strings, (4) Grid paths, (5) LIS & Stock Buy/Sell.'
            }
          }
        ]
      }
    ],
    questions: [
      {
        id: 'dq-1', topic: 'Complexity', difficulty: 'Easy',
        q: 'What is the worst-case time complexity of looking up a key in a balanced Binary Search Tree (e.g., AVL/Red-Black) with n nodes?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 1,
        explanation: 'A balanced BST keeps height O(log n), so search, insert, and delete all run in O(log n) worst-case time.'
      },
      {
        id: 'dq-2', topic: 'Graphs', difficulty: 'Medium',
        q: 'Which algorithm finds the shortest path from a single source in a graph with NON-NEGATIVE edge weights?',
        options: ['DFS', 'Dijkstra’s Algorithm', 'Kruskal’s Algorithm', 'Topological Sort'],
        answer: 1,
        explanation: 'Dijkstra uses a min-heap to greedily settle the closest vertex and works for all non-negative edge weights in O((V+E) log V).'
      },
      {
        id: 'dq-3', topic: 'Sorting', difficulty: 'Easy',
        q: 'Which sorting algorithm has guaranteed O(n log n) time complexity even in the worst case and is stable?',
        options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
        answer: 2,
        explanation: 'Merge Sort always splits in half and merges stably in O(n log n) time (with O(n) extra space).'
      },
      {
        id: 'dq-4', topic: 'Stacks', difficulty: 'Medium',
        q: 'Which data structure is best suited for finding the "Next Greater Element" for every element in an array in O(n) time?',
        options: ['Queue', 'Monotonic Stack', 'Binary Search Tree', 'Trie'],
        answer: 1,
        explanation: 'A decreasing monotonic stack pushes/pops each index at most once, solving Next Greater Element in linear O(n) time.'
      },
      {
        id: 'dq-5', topic: 'Trees', difficulty: 'Easy',
        q: 'Which traversal of a Binary Search Tree yields its node values in strictly ascending sorted order?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
        answer: 1,
        explanation: 'Inorder traversal visits Left → Root → Right, which outputs a BST’s keys in sorted ascending order.'
      },
      {
        id: 'dq-6', topic: 'DP', difficulty: 'Medium',
        q: 'Which two properties must a problem satisfy for Dynamic Programming to apply?',
        options: [
          'Greedy choice & Cycle freedom',
          'Overlapping subproblems & Optimal substructure',
          'Divide & conquer & Sorting',
          'Uniqueness & Constant memory'
        ],
        answer: 1,
        explanation: 'DP caches repeated subproblems (overlapping subproblems) to build the global optimum from sub-optima (optimal substructure).'
      }
    ]
  },

  technical: {
    label: 'Technical (Core CS)',
    icon: 'cpu',
    desc: 'OS, DBMS/SQL, Computer Networks, OOPs — crisp notes & MCQs.',
    notes: [
      {
        id: 'tech-oop',
        title: 'OOPs & SOLID Principles',
        readTime: '5 min',
        sections: [
          {
            heading: 'The Four Pillars of OOP',
            table: {
              headers: ['Pillar', 'Meaning', 'Real-World / Interview Example'],
              rows: [
                ['Encapsulation', 'Bundle data + methods and restrict direct access', 'Private fields with getters/setters'],
                ['Abstraction', 'Expose essential behavior, hide complex internals', 'Abstract class / Interface (PaymentGateway)'],
                ['Inheritance', 'Child class reuses/extends parent class behavior', 'class Dog extends Animal'],
                ['Polymorphism', 'Same interface behaves differently (compile/runtime)', 'Method overloading vs overriding']
              ]
            }
          },
          {
            heading: 'SOLID Principles Summary',
            bullets: [
              'S — Single Responsibility: A class should have one reason to change.',
              'O — Open/Closed: Open for extension, closed for modification.',
              'L — Liskov Substitution: Subtypes must be safely replaceable for their base type.',
              'I — Interface Segregation: Prefer small, focused interfaces over fat ones.',
              'D — Dependency Inversion: Depend on abstractions, not concrete implementations.'
            ]
          }
        ]
      },
      {
        id: 'tech-dbms',
        title: 'DBMS, ACID & SQL Queries',
        readTime: '6 min',
        sections: [
          {
            heading: 'ACID Properties & Normalization',
            bullets: [
              'Atomicity: All-or-nothing transaction execution.',
              'Consistency: Database stays in a valid state respecting constraints.',
              'Isolation: Concurrent transactions do not interfere unpredictably.',
              'Durability: Committed changes survive crashes.',
              'Normalization: 1NF (atomic values) → 2NF (no partial dependency) → 3NF (no transitive dependency) → BCNF.'
            ]
          },
          {
            heading: 'Must-Know SQL Interview Queries',
            code: {
              lang: 'sql',
              label: '2nd Highest Salary & Department Aggregations',
              content: `-- 2nd highest distinct salary
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Departments with more than 5 employees earning > 60k
SELECT dept_id, COUNT(*) AS emp_cnt, AVG(salary) AS avg_sal
FROM employees
WHERE salary > 60000
GROUP BY dept_id
HAVING COUNT(*) > 5;`
            },
            callout: {
              type: 'warn',
              title: 'WHERE vs HAVING',
              text: 'WHERE filters individual rows BEFORE grouping. HAVING filters aggregated groups AFTER GROUP BY.'
            }
          }
        ]
      },
      {
        id: 'tech-os',
        title: 'Operating Systems Essentials',
        readTime: '6 min',
        sections: [
          {
            heading: 'Process vs Thread',
            table: {
              headers: ['Aspect', 'Process', 'Thread'],
              rows: [
                ['Memory Space', 'Isolated address space', 'Shares heap/code/data with siblings'],
                ['Context Switch', 'Expensive (TLB flush)', 'Light & fast'],
                ['Communication', 'IPC (pipes, sockets, shared mem)', 'Direct shared variables (needs locks)']
              ]
            }
          },
          {
            heading: '4 Coffman Conditions for Deadlock',
            bullets: [
              '1. Mutual Exclusion — resource held exclusively.',
              '2. Hold and Wait — holding one resource while waiting for another.',
              '3. No Preemption — resources cannot be forcibly taken.',
              '4. Circular Wait — cycle exists in resource allocation graph.'
            ],
            callout: {
              type: 'tip',
              title: 'Paging & Thrashing',
              text: 'Virtual memory maps pages to frames using a Page Table (cached in TLB). Thrashing occurs when a system spends more time swapping pages to disk than executing useful work.'
            }
          }
        ]
      },
      {
        id: 'tech-cn',
        title: 'Computer Networks & HTTP',
        readTime: '5 min',
        sections: [
          {
            heading: 'TCP vs UDP',
            table: {
              headers: ['Feature', 'TCP', 'UDP'],
              rows: [
                ['Connection', 'Connection-oriented (3-way handshake)', 'Connectionless'],
                ['Reliability', 'Guaranteed order, retries, flow control', 'Best-effort, no retransmission'],
                ['Use Cases', 'HTTP/HTTPS, SSH, Email, DB traffic', 'Video calls, Gaming, DNS lookups']
              ]
            }
          },
          {
            heading: 'What Happens When You Type a URL?',
            bullets: [
              '1. Browser resolves domain → IP via DNS (Cache → OS → Recursive Resolver).',
              '2. TCP 3-way handshake (SYN, SYN-ACK, ACK) + TLS handshake for HTTPS.',
              '3. HTTP GET request sent with headers/cookies.',
              '4. Server responds (200 OK, 301 Redirect, 404 Not Found, 500 Server Error).',
              '5. Browser parses HTML/CSS/JS, constructs DOM + CSSOM, and paints the page.'
            ]
          }
        ]
      }
    ],
    questions: [
      {
        id: 'tq-1', topic: 'DBMS', difficulty: 'Easy',
        q: 'Which SQL clause is used to filter groups created by GROUP BY?',
        options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
        answer: 2,
        explanation: 'WHERE filters individual rows before aggregation, whereas HAVING filters grouped rows after GROUP BY.'
      },
      {
        id: 'tq-2', topic: 'OS', difficulty: 'Medium',
        q: 'Which of the following is NOT one of Coffman’s four necessary conditions for deadlock?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
        answer: 2,
        explanation: 'The condition is NO Preemption — if resources can be preempted, deadlocks can be prevented.'
      },
      {
        id: 'tq-3', topic: 'CN', difficulty: 'Easy',
        q: 'Which HTTP status code represents "Resource Created" after a successful POST request?',
        options: ['200', '201', '204', '301'],
        answer: 1,
        explanation: '201 Created confirms that a request succeeded and resulted in one or more new resources being created.'
      },
      {
        id: 'tq-4', topic: 'OOP', difficulty: 'Easy',
        q: 'Method overriding in Java/C++ is an example of:',
        options: ['Compile-time polymorphism', 'Runtime polymorphism', 'Encapsulation', 'Multiple inheritance'],
        answer: 1,
        explanation: 'Method overriding resolves which subclass implementation runs at runtime via dynamic dispatch.'
      },
      {
        id: 'tq-5', topic: 'DBMS', difficulty: 'Medium',
        q: 'Which normal form eliminates transitive functional dependencies of non-key attributes on candidate keys?',
        options: ['1NF', '2NF', '3NF', '0NF'],
        answer: 2,
        explanation: '3NF removes transitive dependencies (A → B → C where A is a key and B, C are non-key).'
      },
      {
        id: 'tq-6', topic: 'CN', difficulty: 'Medium',
        q: 'What is the exact sequence of packets in a TCP 3-way handshake?',
        options: ['SYN → ACK → SYN-ACK', 'SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'REQ → SYN → ACK'],
        answer: 1,
        explanation: 'Client sends SYN, Server responds SYN-ACK, Client confirms ACK to establish a reliable connection.'
      },
      {
        id: 'tq-7', topic: 'OS', difficulty: 'Medium',
        q: 'What does TLB stand for in virtual memory management?',
        options: ['Thread Lock Buffer', 'Translation Lookaside Buffer', 'Table Lookup Block', 'Task Level Branch'],
        answer: 1,
        explanation: 'TLB is a high-speed hardware cache that stores recent virtual-to-physical page table translations.'
      }
    ]
  },

  hr: {
    label: 'HR & Behavioral',
    icon: 'users',
    desc: 'STAR framework, answer templates & strong vs weak comparisons.',
    notes: [
      {
        id: 'hr-star',
        title: 'The STAR Storytelling Method',
        readTime: '4 min',
        sections: [
          {
            heading: 'Structure Every Behavioral Answer with STAR',
            table: {
              headers: ['Letter', 'Part', 'Target Share', 'What to Cover'],
              rows: [
                ['S', 'Situation', '15%', 'Set brief context: team, project, and stakes.'],
                ['T', 'Task', '15%', 'Clarify YOUR specific responsibility or challenge.'],
                ['A', 'Action', '50%', 'Explain concrete steps YOU took ("I" not just "we").'],
                ['R', 'Result', '20%', 'Share measurable impact + what you learned.']
              ]
            },
            callout: {
              type: 'tip',
              title: 'Golden Rule',
              text: 'Build a bank of 6 reusable stories (Conflict, Failure/Mistake, Tight Deadline, Leadership, Learning Fast, Proudest Project). Any behavioral question maps to one of them.'
            }
          }
        ]
      },
      {
        id: 'hr-intro',
        title: 'Tell Me About Yourself Formula',
        readTime: '3 min',
        sections: [
          {
            heading: 'Present → Past → Future (60–90 Seconds)',
            bullets: [
              'Present: Current degree/role, core tech strengths, and one standout achievement.',
              'Past: 1–2 impactful projects or internships with measurable outcomes (stack + problem solved).',
              'Future: Why THIS role and company excites you right now.'
            ],
            callout: {
              type: 'warn',
              title: 'Avoid This Mistake',
              text: 'Never recite your family background, hometown history, or read your resume line-by-line from 10th grade.'
            }
          }
        ]
      },
      {
        id: 'hr-ask',
        title: 'Smart Questions to Ask Interviewer',
        readTime: '3 min',
        sections: [
          {
            heading: 'Always Have 2–3 Thoughtful Questions Ready',
            bullets: [
              '“What does a successful first 90 days look like for someone joining this role?”',
              '“What is the biggest technical or product challenge your team is tackling this quarter?”',
              '“How does the team balance shipping fast with code quality and mentorship for early-career engineers?”'
            ]
          }
        ]
      }
    ],
    scenarios: [
      {
        id: 'hr-1',
        tag: 'Opening',
        question: 'Tell me about yourself.',
        weak: '“Hi, my name is Raj, I live in Pune with my parents. I got 92% in 10th and 88% in 12th. I know C, Java, Python, HTML, and my hobbies are cricket and music.”',
        strong: '“I’m a final-year CS student focused on full-stack engineering and backend performance. Recently, I built a real-time placement prep tracker used by 180+ peers, cutting search latency by 60% using indexing and caching. Previously during my internship, I automated API regression tests that saved 5 QA hours per week. I’m excited about this role because your team works on high-scale distributed products where clean engineering matters.”',
        keyPoints: ['Keep it 60-90 seconds', 'Lead with measurable impact', 'Connect directly to the role']
      },
      {
        id: 'hr-2',
        tag: 'Self-Awareness',
        question: 'What is your biggest weakness?',
        weak: '“I’m a perfectionist and I work too hard.” (Sounds rehearsed and insincere) or “I always miss deadlines.” (Red flag)',
        strong: '“Earlier, I used to dive straight into coding complex features without writing a quick design outline, which caused rework during reviews. Now I spend 15 minutes drafting edge cases and API contracts before writing code—it noticeably reduced review cycles on my last two projects.”',
        keyPoints: ['Name a real, non-fatal skill gap', 'Show concrete corrective action', 'Prove measurable improvement']
      },
      {
        id: 'hr-3',
        tag: 'Teamwork',
        question: 'Tell me about a time you disagreed with a teammate.',
        weak: '“My teammate was stubborn and wrong, so I escalated it to our professor and did my part separately.”',
        strong: '“During our hackathon, my teammate wanted to use WebSockets for a leaderboard while I favored polling to ship faster. Instead of debating opinions, we ran a 20-minute scope check against our 24-hour deadline and demo needs. We agreed on short polling for MVP with a clean adapter layer so WebSockets could drop in later—we shipped on time and placed 2nd.”',
        keyPoints: ['Stay objective & respectful', 'Use data/constraints to align', 'Highlight shared win']
      },
      {
        id: 'hr-4',
        tag: 'Ownership',
        question: 'Describe a mistake or failure and what you learned.',
        weak: '“Honestly, I don’t recall making any major mistakes in my projects.”',
        strong: '“In my college portal project, I pushed a database query missing an index, slowing page loads to 4 seconds during a live demo with 100 users. I immediately checked the slow query log, added a composite index restoring response time to 120ms, and instituted load-testing checks before every release.”',
        keyPoints: ['Own the mistake without blaming others', 'Show calm debugging & fix', 'State the permanent safeguard added']
      },
      {
        id: 'hr-5',
        tag: 'Motivation',
        question: 'Why do you want to join our company?',
        weak: '“You are a very famous MNC with good work-life balance and a nice package.”',
        strong: '“Two things stood out: first, the engineering blog post on how your team migrated payment retries to idempotent queues aligns closely with what I explored in my projects. Second, your structured mentorship for early-career engineers makes this an ideal place to grow into a high-ownership contributor.”',
        keyPoints: ['Reference a real product/blog/initiative', 'Tie your skills to their mission', 'Avoid making it only about salary']
      }
    ]
  }
};
