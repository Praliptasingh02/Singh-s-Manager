/* ==========================================================================
   PLACEMENT MY WAY - APPLICATION LOGIC
   ========================================================================== */

// 1. CONSTANTS & DATA STRUCTURES REFERENCE
const DSA_STRUCTURES = {
    "Arrays": ["1D Array", "2D Array (Matrix)", "Dynamic Array", "Prefix Sum Array", "Difference Array", "Sparse Matrix", "Circular Array"],
    "Strings": ["Character Array", "String Manipulation", "String Matching", "String Hashing", "Trie-based Strings", "Suffix Array", "Suffix Tree", "String Builder / Mutable String"],
    "Linked Lists": ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Circular Doubly Linked List", "Skip List"],
    "Stack": ["Stack", "Monotonic Stack", "Min Stack", "Multiple Stacks", "Stack using Queue"],
    "Queue": ["Simple Queue", "Circular Queue", "Deque", "Priority Queue", "Monotonic Queue", "Queue using Stack"],
    "Hashing": ["HashMap", "HashSet", "Hash Table", "Ordered Map", "Ordered Set", "Multiset"],
    "Trees": ["Binary Tree", "Binary Search Tree (BST)", "AVL Tree", "Red Black Tree", "Splay Tree", "B Tree", "B+ Tree", "Segment Tree", "Fenwick Tree (BIT)", "Trie", "N-ary Tree", "Threaded Binary Tree", "Cartesian Tree"],
    "Heap": ["Min Heap", "Max Heap", "Binary Heap", "Fibonacci Heap", "Binomial Heap", "Pairing Heap"],
    "Graphs": ["Directed Graph", "Undirected Graph", "Weighted Graph", "Unweighted Graph", "DAG", "Tree Graph", "Bipartite Graph", "Complete Graph", "Multigraph", "Connected Graph", "Disconnected Graph"],
    "Disjoint Set": ["Union Find", "DSU with Path Compression", "Union by Rank", "Union by Size"],
    "Advanced Structures": ["Segment Tree", "Lazy Propagation", "Fenwick Tree", "Sparse Table", "Trie", "Suffix Array", "Suffix Tree", "Ordered Set", "Ordered Map", "Bloom Filter", "LRU Cache", "LFU Cache", "Treap", "Rope", "KD Tree", "Interval Tree", "Binary Indexed Tree", "Persistent Segment Tree"]
};

const DSA_PATTERNS = {
    "Array Patterns": ["Two Pointers", "Sliding Window", "Prefix Sum", "Difference Array", "Kadane's Algorithm", "Dutch National Flag", "Cyclic Sort", "Merge Intervals", "Meet in the Middle", "Mo's Algorithm"],
    "String Patterns": ["Anagram Pattern", "KMP Pattern", "Rabin Karp", "Z Algorithm", "Rolling Hash", "Palindrome Expansion", "Manacher's Algorithm", "Trie Search", "Suffix Array Pattern"],
    "Binary Search Patterns": ["Classic Binary Search", "Lower Bound", "Upper Bound", "Binary Search on Answer", "Search in Rotated Array", "Peak Element", "First/Last Occurrence", "Ternary Search"],
    "Linked List Patterns": ["Fast & Slow Pointer", "Floyd Cycle Detection", "Reverse Linked List", "Merge Lists", "K Group Reversal", "Clone Linked List"],
    "Stack Patterns": ["Monotonic Stack", "Next Greater Element", "Previous Greater Element", "Histogram Area", "Expression Evaluation", "Balanced Parentheses"],
    "Queue Patterns": ["Monotonic Queue", "BFS Traversal", "Level Order Traversal", "Multi-source BFS"],
    "Tree Patterns": ["DFS", "BFS", "Tree Traversals", "Diameter of Tree", "Lowest Common Ancestor", "Subtree Problems", "Binary Lifting", "Tree DP", "Euler Tour", "Morris Traversal"],
    "Heap Patterns": ["Top K Elements", "K Closest Elements", "Merge K Sorted Lists", "Running Median", "Priority Scheduling", "K-Way Merge"],
    "Graph Patterns": ["BFS", "DFS", "Topological Sort", "Shortest Path", "Dijkstra", "Bellman Ford", "Floyd Warshall", "MST (Kruskal)", "MST (Prim)", "Union Find", "Cycle Detection", "Strongly Connected Components", "Bipartite Check", "Network Flow", "Tarjan's Algorithm", "Kosaraju Algorithm", "Bridges and Articulation Points", "A* Search"],
    "Dynamic Programming Patterns": ["0/1 Knapsack", "Unbounded Knapsack", "Subset Sum", "LIS", "LCS", "DP on Strings", "DP on Trees", "DP on Graphs", "Bitmask DP", "Digit DP", "State Machine DP", "Interval DP", "Matrix Chain Multiplication", "DP with Memoization", "DP with Tabulation"],
    "Backtracking Patterns": ["Permutations", "Combinations", "N Queens", "Sudoku Solver", "Subsets", "Partition Problems", "Word Search", "Rat in a Maze"],
    "Greedy Patterns": ["Activity Selection", "Interval Scheduling", "Huffman Coding", "Fractional Knapsack", "Job Sequencing", "Gas Station", "Minimum Platforms"],
    "Recursion Patterns": ["Divide and Conquer", "Merge Sort", "Quick Sort", "Binary Recursion", "Tree Recursion", "Tail Recursion"],
    "Bit Manipulation Patterns": ["XOR Pattern", "Bit Masking", "Subset Generation", "Single Number", "Power of Two", "Brian Kernighan Algorithm", "Bit DP"],
    "Mathematical Patterns": ["GCD/LCM", "Sieve of Eratosthenes", "Modular Arithmetic", "Fast Exponentiation", "Combinatorics", "Matrix Exponentiation", "Chinese Remainder Theorem", "Inclusion Exclusion", "Catalan Numbers"]
};

const PRELOADED_QUOTES = [
    // ── MILITARY & DEFENCE ──
    { text: "The only easy day was yesterday.", author: "US Navy SEALs Motto", tag: "military" },
    { text: "Under pressure, you don't rise to the occasion — you sink to the level of your training. That is why we train so hard.", author: "US Navy SEAL" , tag: "military" },
    { text: "You don't have to like it. You just have to do it.", author: "David Goggins, Navy SEAL & Ultra-Athlete", tag: "military" },
    { text: "Can't hurt me. The mind is the most powerful weapon.", author: "David Goggins", tag: "military" },
    { text: "Pain is temporary. It may last a minute, or an hour, or a day, or a year, but eventually it will subside and something else will take its place. If I quit, however, it lasts forever.", author: "Lance Armstrong", tag: "military" },
    { text: "I hated every minute of training, but I said: don't quit. Suffer now and live the rest of your life as a champion.", author: "Muhammad Ali", tag: "military" },
    { text: "In preparing for battle I have always found that plans are useless, but planning is indispensable.", author: "Dwight D. Eisenhower", tag: "military" },
    { text: "Attack, attack, and when in doubt — attack.", author: "General George S. Patton", tag: "military" },
    { text: "No plan survives contact with the enemy. But the plan matters.", author: "Helmuth von Moltke", tag: "military" },
    { text: "Discipline equals freedom.", author: "Jocko Willink, Navy SEAL Commander", tag: "military" },
    { text: "Get comfortable being uncomfortable. That is how you grow.", author: "Jocko Willink", tag: "military" },
    { text: "Embrace the suck.", author: "US Special Forces", tag: "military" },
    { text: "The most dangerous leadership myth is that leaders are born — that there is a genetic factor to leadership. This is nonsense; in fact, the opposite is true. Leaders are made rather than born.", author: "Vince Lombardi", tag: "military" },
    { text: "It is fatal to enter a war without the will to win it.", author: "General Douglas MacArthur", tag: "military" },

    // ── ELITE ATHLETES ──
    { text: "You can't put a limit on anything. The more you dream, the farther you get.", author: "Michael Phelps — 23 Olympic Gold Medals", tag: "athlete" },
    { text: "I am the greatest. I said that even before I knew I was.", author: "Muhammad Ali", tag: "athlete" },
    { text: "I didn't come this far to only come this far.", author: "Tom Brady — 7x Super Bowl Champion", tag: "athlete" },
    { text: "Limits, like fears, are often just an illusion.", author: "Michael Jordan", tag: "athlete" },
    { text: "I've missed more than 9,000 shots in my career. I've lost almost 300 games. 26 times I've been trusted to take the game-winning shot and missed. I've failed over and over and over again — and that is why I succeed.", author: "Michael Jordan", tag: "athlete" },
    { text: "The day I stop being hungry is the day I retire.", author: "Kobe Bryant", tag: "athlete" },
    { text: "Everything negative — pressure, challenges — is all an opportunity for me to rise.", author: "Kobe Bryant", tag: "athlete" },
    { text: "I run to win. If I can't win, I make the person that beats me set a world record.", author: "Usain Bolt", tag: "athlete" },
    { text: "There are no shortcuts. The secret is to work harder than everyone else.", author: "Roger Federer", tag: "athlete" },
    { text: "Champions keep playing until they get it right.", author: "Billie Jean King", tag: "athlete" },
    { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke — Coach", tag: "athlete" },
    { text: "Today I will do what others won't, so tomorrow I can accomplish what others can't.", author: "Jerry Rice — NFL Wide Receiver", tag: "athlete" },
    { text: "Somewhere in the world, someone is training when you are not. When you race him, he will win.", author: "Tom Fleming — Marathon Champion", tag: "athlete" },
    { text: "Gold medals aren't really made of gold. They're made of sweat, determination, and a hard-to-find alloy called guts.", author: "Dan Gable — Olympic Wrestler", tag: "athlete" },

    // ── TECH TITANS ──
    { text: "Your time is limited. Don't waste it living someone else's life.", author: "Steve Jobs", tag: "tech" },
    { text: "The people who are crazy enough to think they can change the world are the ones who do.", author: "Steve Jobs", tag: "tech" },
    { text: "When something is important enough, you do it even if the odds are not in your favour.", author: "Elon Musk", tag: "tech" },
    { text: "I think it's possible for ordinary people to choose to be extraordinary.", author: "Elon Musk", tag: "tech" },
    { text: "Success is a lousy teacher. It seduces smart people into thinking they can't lose.", author: "Bill Gates", tag: "tech" },
    { text: "Move fast and break things. Unless you are breaking stuff, you are not moving fast enough.", author: "Mark Zuckerberg", tag: "tech" },
    { text: "The greatest risk is not taking any risk. In a world that is changing really quickly, the only strategy that is guaranteed to fail is not taking risks.", author: "Mark Zuckerberg", tag: "tech" },
    { text: "If you are not embarrassed by the first version of your product, you've launched too late.", author: "Reid Hoffman — LinkedIn Founder", tag: "tech" },

    // ── INTELLECTUALS & PHILOSOPHERS ──
    { text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", author: "Johann Wolfgang von Goethe", tag: "mind" },
    { text: "The measure of intelligence is the ability to change.", author: "Albert Einstein", tag: "mind" },
    { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius", tag: "mind" },
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle", tag: "mind" },
    { text: "You have power over your mind — not outside events. Realize this, and you will find strength.", author: "Marcus Aurelius", tag: "mind" },
    { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius", tag: "mind" },
    { text: "Do not pray for an easy life. Pray for the strength to endure a difficult one.", author: "Bruce Lee", tag: "mind" },
    { text: "Absorb what is useful, discard what is not, add what is uniquely your own.", author: "Bruce Lee", tag: "mind" },
    { text: "The quality of a person's life is in direct proportion to their commitment to excellence, regardless of their chosen field.", author: "Vince Lombardi", tag: "mind" }
];

// Offline fallback mock AI content
const MOCK_QUESTIONS = {
    "Operating Systems": [
        { question: "Explain the difference between a process and a thread.", answer: "A process is an executing instance of an application with its own isolated address space, file handles, and security context. A thread is the smallest unit of execution within a process. Multiple threads share the process's resources (like memory, open files, global variables) but have their own registers, program counter, and stack." },
        { question: "What is a deadlock? What are the four necessary conditions for deadlock to occur?", answer: "A deadlock is a state where a set of processes are blocked because each process is holding a resource and waiting for another resource held by some other process. The four conditions (Coffman conditions) are:\n1. Mutual Exclusion: At least one resource must be held in a non-shareable mode.\n2. Hold and Wait: A process must be holding at least one resource and waiting to acquire additional resources held by other processes.\n3. No Preemption: Resources cannot be preempted; they can only be released voluntarily by the process holding them.\n4. Circular Wait: A closed chain of processes exists such that each process holds one or more resources needed by the next process in the chain." },
        { question: "Describe Virtual Memory and Paging.", answer: "Virtual Memory is a memory management technique that allows the execution of processes that are not completely in physical memory. It maps virtual addresses used by an application to physical addresses in computer memory. Paging is a physical memory management scheme where physical memory is broken into fixed-sized blocks called frames, and logical memory is divided into blocks of the same size called pages. When a process is to be executed, its pages are loaded into any available frames." }
    ],
    "Database Management Systems": [
        { question: "What are ACID properties in database transactions?", answer: "ACID stands for:\n1. Atomicity: Ensures that all operations within a transaction are completed successfully; otherwise, the entire transaction is aborted and rolled back (all or nothing).\n2. Consistency: Ensures that a database transaction transition from one valid state to another, maintaining all schema constraints and rules.\n3. Isolation: Ensures that concurrent execution of transactions leaves the database in the same state as if they were executed sequentially.\n4. Durability: Guarantees that once a transaction has been committed, its effects are permanent and will survive database crashes or power losses." },
        { question: "Explain the difference between SQL and NoSQL databases.", answer: "SQL databases are relational (RDBMS), table-based, have a predefined schema, use Structured Query Language (SQL) for data manipulation, and scale vertically (adding more CPU/RAM). They are great for complex query transactions. NoSQL databases are non-relational, have dynamic schemas for unstructured data (document, key-value, graph, column-oriented), and scale horizontally (adding more servers). They are optimal for massive datasets and rapid real-time applications." }
    ],
    "Computer Networks": [
        { question: "What happens when you enter 'www.google.com' in your browser address bar?", answer: "1. DNS Resolution: The browser checks caches (browser, OS, router, ISP) to resolve the domain to an IP address. If not found, it queries DNS servers recursively.\n2. TCP Connection: The browser initiates a TCP 3-Way Handshake (SYN, SYN-ACK, ACK) to establish a connection with the server IP.\n3. TLS Handshake: Secure negotiation occurs to establish HTTPS encryption.\n4. HTTP Request: The browser sends an HTTP GET request for the homepage.\n5. Server Handles Request: The server processes the request and sends back an HTTP Response (with status 200 OK and HTML content).\n6. Browser Rendering: The browser parses HTML, CSS, JS, constructs the DOM tree, and renders the visual interface." },
        { question: "Describe TCP vs UDP.", answer: "TCP (Transmission Control Protocol) is connection-oriented, reliable (guarantees packet delivery and order using ACKs and retransmissions), performs flow/congestion control, and has higher overhead. It is used for HTTP, Email, and File Transfers. UDP (User Datagram Protocol) is connectionless, unreliable (fire-and-forget, packets can be lost or arrive out of order), has very low latency, and low overhead. It is used for Streaming, Video Calling, and Gaming." }
    ],
    "React": [
        { question: "What is the Virtual DOM and how does React reconciliation work?", answer: "The Virtual DOM is a lightweight, in-memory representation of the real DOM. When a component's state or props change, React creates a new Virtual DOM tree. React then runs a 'diffing' algorithm to compare the new Virtual DOM with the previous one. It calculates the minimum set of changes required and batches updates to the real DOM (Reconciliation). This minimizes expensive layout recalculations and repaints in the browser." },
        { question: "Explain the difference between useEffect and useLayoutEffect.", answer: "Both hooks run side effects in React. The key difference is the timing: `useEffect` runs asynchronously *after* the render is painted to the screen, which avoids blocking visual updates. `useLayoutEffect` runs synchronously *before* the browser repaints the screen, immediately after DOM mutations. Use `useLayoutEffect` when you need to read DOM measurements and mutate the DOM visually to prevent screen flickering." }
    ],
    "JavaScript": [
        { question: "What is a closure in JavaScript?", answer: "A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). In other words, a closure gives an inner function access to the outer function's scope even after the outer function has returned. This is used for data privacy, currying, and memoization." },
        { question: "Explain Event Loop, Call Stack, and Task Queue.", answer: "JavaScript is single-threaded. The Call Stack keeps track of executing functions (LIFO). Synchronous code runs here. Web APIs handle asynchronous tasks (timers, fetch). When completed, their callbacks enter the Task Queue (FIFO) or Microtask Queue (Promises). The Event Loop continuously monitors: if the Call Stack is empty, it pushes the first task from the queues onto the Call Stack to be executed." }
    ]
};

// 2. STATE MANAGEMENT & STORAGE INITIALIZATION
if (!localStorage.getItem('pmw_api_key') || localStorage.getItem('pmw_api_key').startsWith('AQ.') || localStorage.getItem('pmw_api_key') === '') {
    localStorage.setItem('pmw_api_key', '');
}

let state = {
    apiKey: localStorage.getItem('pmw_api_key') || '',
    simulateLockout: localStorage.getItem('pmw_simulate_lockout') === 'true',
    targetRole: localStorage.getItem('pmw_target_role') || 'Software Engineer',
    targetWeeklyGoal: parseInt(localStorage.getItem('pmw_weekly_goal')) || 5,
    customQuote: JSON.parse(localStorage.getItem('pmw_custom_quote')) || null,
    quoteIndex: parseInt(localStorage.getItem('pmw_quote_index')) || 0,
    wallpaperOpacity: localStorage.getItem('pmw_wallpaper_opacity') !== null ? parseInt(localStorage.getItem('pmw_wallpaper_opacity')) : 38,
    dsaLanguage: localStorage.getItem('pmw_dsa_language') || 'C++',
    
    // Core Collections
    goals: JSON.parse(localStorage.getItem('pmw_goals')) || [],
    dsaQuestions: JSON.parse(localStorage.getItem('pmw_dsa_questions')) || [],
    notesFolders: JSON.parse(localStorage.getItem('pmw_notes_folders')) || [
        { id: "1", name: "Operating Systems" },
        { id: "2", name: "Database Systems" },
        { id: "3", name: "DSA Cheatsheets" }
    ],
    notesLinks: JSON.parse(localStorage.getItem('pmw_notes_links')) || [],
    lectures: JSON.parse(localStorage.getItem('pmw_lectures')) || [],
    applications: JSON.parse(localStorage.getItem('pmw_applications')) || [],
    objHistory: JSON.parse(localStorage.getItem('pmw_obj_history')) || [],
    wakeupHistory: JSON.parse(localStorage.getItem('pmw_wakeup_history')) || [],
    
    // Status Tracker
    lockoutAnsweredDates: JSON.parse(localStorage.getItem('pmw_lockout_answered_dates')) || {}
};

function saveState() {
    localStorage.setItem('pmw_goals', JSON.stringify(state.goals));
    localStorage.setItem('pmw_dsa_questions', JSON.stringify(state.dsaQuestions));
    localStorage.setItem('pmw_notes_folders', JSON.stringify(state.notesFolders));
    localStorage.setItem('pmw_notes_links', JSON.stringify(state.notesLinks));
    localStorage.setItem('pmw_lectures', JSON.stringify(state.lectures));
    localStorage.setItem('pmw_applications', JSON.stringify(state.applications));
    localStorage.setItem('pmw_obj_history', JSON.stringify(state.objHistory));
    localStorage.setItem('pmw_wakeup_history', JSON.stringify(state.wakeupHistory));
    localStorage.setItem('pmw_lockout_answered_dates', JSON.stringify(state.lockoutAnsweredDates));
    localStorage.setItem('pmw_custom_quote', JSON.stringify(state.customQuote));
    localStorage.setItem('pmw_quote_index', state.quoteIndex);
    localStorage.setItem('pmw_wallpaper_opacity', state.wallpaperOpacity);
    localStorage.setItem('pmw_dsa_language', state.dsaLanguage);
}

// 3. BOOTSTRAPPING & GLOBAL EVENT BINDINGS
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupGlobalControls();
    setupHeaderTime();
    initHomeTab();
    initDsaTab();
    initQuestionnaireTab();
    initNotesTab();
    initPlacementTab();
    initObjectivityTab();
    initWakeUpTab();
    checkLockoutInterception();
    setInterval(checkLockoutInterception, 10000); // Check lockout every 10 seconds
});

function initApp() {
    // Lucide Icons initialization
    lucide.createIcons();

    // Check Theme
    const savedTheme = localStorage.getItem('pmw_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Load settings values into modal inputs
    document.getElementById('geminiApiKeyInput').value = state.apiKey;
    document.getElementById('simulateLockoutToggle').checked = state.simulateLockout;
    document.getElementById('targetRoleInput').value = state.targetRole;
    document.getElementById('targetWeeklyGoalInput').value = state.targetWeeklyGoal;
    
    // Initialize wallpaper opacity settings
    document.getElementById('wallpaperOpacityInput').value = state.wallpaperOpacity;
    document.getElementById('wallpaperOpacityVal').textContent = state.wallpaperOpacity + '%';
    updateWallpaperOpacity(state.wallpaperOpacity);
    
    // Initialize DSA language preference selection
    const dsaLangSelect = document.getElementById('dsaLangSelect');
    if (dsaLangSelect) {
        dsaLangSelect.value = state.dsaLanguage;
    }
    
    updateApiKeyStatusText();
}

function updateWallpaperOpacity(val) {
    const opacity = val / 100;
    document.documentElement.style.setProperty('--wallpaper-opacity', opacity);
}

function setupGlobalControls() {
    // Tab switching with transitions
    const tabs = document.querySelectorAll('.nav-tabs .tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            // Update active state in nav
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Switch tabs
            const panels = document.querySelectorAll('.main-content .tab-content');
            panels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            const targetPanel = document.getElementById(`tab-${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
            
            // Re-render corresponding tab data if necessary
            if (targetTab === 'home') renderGoalsStack();
            if (targetTab === 'notes') renderNotesFolders();
            if (targetTab === 'placement') renderPlacementTracker();
            
            // Auto re-scan icons
            lucide.createIcons();
        });
    });

    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('pmw_theme', nextTheme);
    });

    // Settings Modal toggles
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const closeSettingsBtn = document.getElementById('closeSettingsModalBtn');
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const resetDataBtn = document.getElementById('resetAllDataBtn');

    // Dynamic live preview of wallpaper opacity
    const opacityInput = document.getElementById('wallpaperOpacityInput');
    const opacityVal = document.getElementById('wallpaperOpacityVal');
    opacityInput.addEventListener('input', (e) => {
        const val = e.target.value;
        opacityVal.textContent = val + '%';
        updateWallpaperOpacity(val);
    });

    settingsBtn.addEventListener('click', () => {
        // Reset inputs to match current state on open
        document.getElementById('wallpaperOpacityInput').value = state.wallpaperOpacity;
        document.getElementById('wallpaperOpacityVal').textContent = state.wallpaperOpacity + '%';
        updateWallpaperOpacity(state.wallpaperOpacity);
        settingsModal.classList.remove('hidden');
    });
    closeSettingsBtn.addEventListener('click', () => {
        // Revert style to saved state if modal closed without saving
        updateWallpaperOpacity(state.wallpaperOpacity);
        settingsModal.classList.add('hidden');
    });
    
    saveSettingsBtn.addEventListener('click', () => {
        state.apiKey = document.getElementById('geminiApiKeyInput').value.trim();
        state.simulateLockout = document.getElementById('simulateLockoutToggle').checked;
        state.targetRole = document.getElementById('targetRoleInput').value.trim() || 'Software Engineer';
        state.targetWeeklyGoal = parseInt(document.getElementById('targetWeeklyGoalInput').value) || 5;
        state.wallpaperOpacity = parseInt(document.getElementById('wallpaperOpacityInput').value) || 38;

        localStorage.setItem('pmw_api_key', state.apiKey);
        localStorage.setItem('pmw_simulate_lockout', state.simulateLockout);
        localStorage.setItem('pmw_target_role', state.targetRole);
        localStorage.setItem('pmw_weekly_goal', state.targetWeeklyGoal);
        localStorage.setItem('pmw_wallpaper_opacity', state.wallpaperOpacity);

        updateApiKeyStatusText();
        settingsModal.classList.add('hidden');
        checkLockoutInterception();
        
        // Refresh dashboards
        renderPlacementTracker();
    });

    resetDataBtn.addEventListener('click', () => {
        if (confirm("WARNING: Are you sure you want to delete all placement data, goals, questions, notes, and scores? This cannot be undone.")) {
            localStorage.clear();
            location.reload();
        }
    });

    // Close modals on clicking overlay background
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
            }
        });
    });
}

function updateApiKeyStatusText() {
    const statusLabel = document.getElementById('apiKeyStatus');
    if (state.apiKey) {
        statusLabel.textContent = "Configured (AI generation active)";
        statusLabel.className = "api-key-status status-configured";
    } else {
        statusLabel.textContent = "Unconfigured (Using Offline Mock Data Mode)";
        statusLabel.className = "api-key-status status-unconfigured";
    }
}

function setupHeaderTime() {
    const timeWidget = document.getElementById('headerTime');
    const updateTime = () => {
        const now = new Date();
        timeWidget.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    updateTime();
    setInterval(updateTime, 1000);
}

// 4. LOCKOUT INTERCEPTION LOGIC (10 PM LOCK SCREEN)
function checkLockoutInterception() {
    const lockoutOverlay = document.getElementById('lockoutOverlay');
    const now = new Date();
    const currentHour = now.getHours();
    const todayStr = now.toDateString(); // E.g. "Thu Jun 04 2026"

    const is10PMWindow = (currentHour >= 22 || currentHour < 6); // Lock from 10 PM to 6 AM if unanswered
    const alreadyAnsweredToday = state.lockoutAnsweredDates[todayStr] !== undefined;

    if ((is10PMWindow && !alreadyAnsweredToday) || state.simulateLockout) {
        lockoutOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Disable page scrolling
    } else {
        lockoutOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Bind YES/NO buttons inside Lockout Modal
document.getElementById('lockoutYesBtn').addEventListener('click', () => submitLockoutAnswer("YES"));
document.getElementById('lockoutNoBtn').addEventListener('click', () => submitLockoutAnswer("NO"));

function submitLockoutAnswer(answer) {
    const now = new Date();
    const todayStr = now.toDateString();
    
    // Save daily selection
    state.lockoutAnsweredDates[todayStr] = answer;
    saveState();
    
    // Reset lockout simulation toggle if active
    if (state.simulateLockout) {
        state.simulateLockout = false;
        localStorage.setItem('pmw_simulate_lockout', false);
        document.getElementById('simulateLockoutToggle').checked = false;
    }

    // Hide lockout screen
    document.getElementById('lockoutOverlay').classList.add('hidden');
    document.body.style.overflow = '';
    
    // Increment a notification/alert response message
    alert(`Thank you for your honesty! You answered "${answer}". Returning to normal workspace.`);
}

// 5. TAB 1: HOME PANEL LOGIC (STATS, QUOTES, GOALS)
function initHomeTab() {
    // Quote of the day setup
    renderDailyQuote();
    
    const editQuoteBtn = document.getElementById('editQuoteBtn');
    const shuffleQuoteBtn = document.getElementById('shuffleQuoteBtn');
    const quoteEditForm = document.getElementById('quoteEditForm');
    const cancelQuoteEdit = document.getElementById('cancelQuoteEdit');
    const saveQuoteBtn = document.getElementById('saveQuoteBtn');
    const resetQuoteBtn = document.getElementById('resetQuoteBtn');

    // Shuffle: pick a random quote from the library, clear custom
    shuffleQuoteBtn.addEventListener('click', () => {
        let next;
        do { next = Math.floor(Math.random() * PRELOADED_QUOTES.length); }
        while (next === state.quoteIndex && PRELOADED_QUOTES.length > 1);
        state.quoteIndex = next;
        state.customQuote = null;
        saveState();
        renderDailyQuote();
        // micro-animation
        const banner = document.querySelector('.home-quote-banner');
        banner.style.opacity = '0';
        setTimeout(() => { banner.style.opacity = ''; }, 200);
    });

    editQuoteBtn.addEventListener('click', () => {
        quoteEditForm.classList.remove('hidden');
        const currentText = document.getElementById('dailyQuoteText').textContent.replace(/^"|"$/g, '');
        const currentAuthor = document.getElementById('dailyQuoteAuthor').textContent.replace(/^\u2014\s*/, '');
        document.getElementById('editQuoteInput').value = currentText;
        document.getElementById('editQuoteAuthorInput').value = currentAuthor;
    });

    cancelQuoteEdit.addEventListener('click', () => {
        quoteEditForm.classList.add('hidden');
    });

    // Reset to library: clears custom, stays at current quoteIndex
    resetQuoteBtn.addEventListener('click', () => {
        state.customQuote = null;
        saveState();
        renderDailyQuote();
        quoteEditForm.classList.add('hidden');
    });

    saveQuoteBtn.addEventListener('click', () => {
        const text = document.getElementById('editQuoteInput').value.trim();
        const author = document.getElementById('editQuoteAuthorInput').value.trim() || 'Anonymous';
        
        if (text) {
            state.customQuote = { text: `"${text}"`, author: `\u2014 ${author}` };
            saveState();
            renderDailyQuote();
            quoteEditForm.classList.add('hidden');
        }
    });

    // Goals interaction
    const addGoalBtn = document.getElementById('addGoalBtn');
    const addGoalModal = document.getElementById('addGoalModal');
    const closeGoalModalBtn = document.getElementById('closeGoalModalBtn');
    const cancelGoalBtn = document.getElementById('cancelGoalBtn');
    const saveGoalBtn = document.getElementById('saveGoalBtn');

    addGoalBtn.addEventListener('click', () => {
        addGoalModal.classList.remove('hidden');
        document.getElementById('goalTitle').value = '';
        document.getElementById('goalDeadline').value = '';
        document.getElementById('goalImportance').value = 'medium';
    });

    closeGoalModalBtn.addEventListener('click', () => addGoalModal.classList.add('hidden'));
    cancelGoalBtn.addEventListener('click', () => addGoalModal.classList.add('hidden'));
    
    saveGoalBtn.addEventListener('click', () => {
        const title = document.getElementById('goalTitle').value.trim();
        const deadline = document.getElementById('goalDeadline').value;
        const importance = document.getElementById('goalImportance').value;
        const type = document.querySelector('.goal-tab.active').getAttribute('data-goal-type'); // active tab type

        if (!title) {
            alert('Goal description is required.');
            return;
        }

        const newGoal = {
            id: Date.now().toString(),
            title,
            deadline,
            importance,
            type, // 'short' or 'long'
            completed: false
        };

        state.goals.push(newGoal);
        saveState();
        renderGoalsStack();
        addGoalModal.classList.add('hidden');
    });

    // Goal Sub-Tabs
    const goalTabs = document.querySelectorAll('.goals-tabs .goal-tab');
    goalTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            goalTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderGoalsStack();
        });
    });

    renderGoalsStack();
    updateHomeStatistics();
}

function renderDailyQuote() {
    const quoteText = document.getElementById('dailyQuoteText');
    const quoteAuthor = document.getElementById('dailyQuoteAuthor');
    const quoteTag = document.getElementById('quoteTagBadge');

    if (state.customQuote) {
        quoteText.textContent = state.customQuote.text;
        quoteAuthor.textContent = state.customQuote.author;
        if (quoteTag) { quoteTag.textContent = 'Custom'; quoteTag.className = 'quote-tag-badge tag-custom'; }
    } else {
        // Use stored quoteIndex (shuffled or daily)
        const idx = (state.quoteIndex !== undefined ? state.quoteIndex : new Date().getDate()) % PRELOADED_QUOTES.length;
        const quote = PRELOADED_QUOTES[idx];
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `\u2014 ${quote.author}`;
        if (quoteTag) {
            const tagLabels = { military: '\u{1F6E1} Defence', athlete: '\u{1F3C6} Athlete', tech: '\u26A1 Tech', mind: '\u{1F9E0} Mindset' };
            const tagClasses = { military: 'tag-military', athlete: 'tag-athlete', tech: 'tag-tech', mind: 'tag-mind' };
            quoteTag.textContent = tagLabels[quote.tag] || quote.tag;
            quoteTag.className = 'quote-tag-badge ' + (tagClasses[quote.tag] || '');
        }
    }
}

function renderGoalsStack() {
    const goalsContainer = document.getElementById('goalsStack');
    const activeType = document.querySelector('.goal-tab.active').getAttribute('data-goal-type');
    
    const filteredGoals = state.goals.filter(g => g.type === activeType && !g.completed);
    
    // Sort goals by importance (high first) and deadline
    const priorityWeight = { high: 3, medium: 2, low: 1 };
    filteredGoals.sort((a, b) => {
        if (priorityWeight[a.importance] !== priorityWeight[b.importance]) {
            return priorityWeight[b.importance] - priorityWeight[a.importance];
        }
        return new Date(a.deadline) - new Date(b.deadline);
    });

    if (filteredGoals.length === 0) {
        goalsContainer.innerHTML = '<div class="no-goals">No pending goals in this category. Stay ahead!</div>';
        return;
    }

    goalsContainer.innerHTML = '';
    filteredGoals.forEach((goal) => {
        const card = document.createElement('div');
        card.className = `goal-item-card`;
        
        let deadlineDisplay = 'No Deadline';
        if (goal.deadline) {
            const dateObj = new Date(goal.deadline);
            deadlineDisplay = dateObj.toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
        }

        card.innerHTML = `
            <div class="goal-info">
                <span class="goal-name">${escapeHTML(goal.title)}</span>
                <div class="goal-meta">
                    <span class="priority-badge priority-${goal.importance}">${goal.importance}</span>
                    <span><i data-lucide="clock" class="inline-icon" style="width:12px;height:12px;"></i> ${deadlineDisplay}</span>
                </div>
            </div>
            <div class="goal-actions">
                <button class="icon-action-btn complete-goal-btn" data-id="${goal.id}" title="Mark Complete">
                    <i data-lucide="check"></i>
                </button>
                <button class="icon-action-btn delete-goal-btn" data-id="${goal.id}" title="Delete Goal">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        goalsContainer.appendChild(card);
    });

    lucide.createIcons();

    // Bind actions
    document.querySelectorAll('.complete-goal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            const goalObj = state.goals.find(g => g.id === id);
            if (goalObj) {
                goalObj.completed = true;
                saveState();
                renderGoalsStack();
                updateHomeStatistics();
            }
        });
    });

    document.querySelectorAll('.delete-goal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            state.goals = state.goals.filter(g => g.id !== id);
            saveState();
            renderGoalsStack();
            updateHomeStatistics();
        });
    });
}

function updateHomeStatistics() {
    // Solved count (from active questions list)
    document.getElementById('solvedQuestionsCount').textContent = state.dsaQuestions.length;
    // Companies count
    const appliedCount = state.applications.filter(a => a.status === 'Applied').length;
    document.getElementById('appliedCompaniesCount').textContent = appliedCount;
}

// 6. TAB 2: DSA LOGIC (TOPIC NAVIGATOR, EXPANDABLE QUESTIONS, THEORY EDITOR)
let activeDsaTopic = null; // Stores sub-item name like "1D Array"
let activeDsaTab = 'structures'; // 'structures' or 'patterns'

function initDsaTab() {
    const toggleStruct = document.getElementById('toggleDsaStructure');
    const togglePat = document.getElementById('toggleDsaPattern');
    const dsaLangSelect = document.getElementById('dsaLangSelect');
    
    if (dsaLangSelect) {
        dsaLangSelect.addEventListener('change', (e) => {
            state.dsaLanguage = e.target.value;
            saveState();
        });
    }
    
    toggleStruct.addEventListener('click', () => {
        toggleStruct.classList.add('active');
        togglePat.classList.remove('active');
        activeDsaTab = 'structures';
        renderDsaTopicsList();
    });

    togglePat.addEventListener('click', () => {
        togglePat.classList.add('active');
        toggleStruct.classList.remove('active');
        activeDsaTab = 'patterns';
        renderDsaTopicsList();
    });

    // Search bar filter
    document.getElementById('dsaSearchInput').addEventListener('input', renderDsaTopicsList);

    const aiSearchBtn = document.getElementById('aiSearchQBtn');
    if (aiSearchBtn) {
        aiSearchBtn.addEventListener('click', aiSearchDsaQuestion);
    }

    // Add question form actions
    const addQBtn = document.getElementById('addNewQuestionBtn');
    const dsaModal = document.getElementById('addDsaQuestionModal');
    const closeDsaQModalBtn = document.getElementById('closeDsaQuestionModalBtn');
    const cancelDsaQBtn = document.getElementById('cancelDsaQuestionBtn');
    const saveDsaQBtn = document.getElementById('saveDsaQuestionBtn');
    const addSolutionOptBtn = document.getElementById('addNewSolutionOptionBtn');

    addQBtn.addEventListener('click', () => {
        document.getElementById('dsaModalTitle').textContent = `Add Question to ${activeDsaTopic}`;
        dsaModal.classList.remove('hidden');
        
        // Reset form
        document.getElementById('dsaQTitle').value = '';
        document.getElementById('dsaQDifficulty').value = 'Medium';
        document.getElementById('dsaQAttemptUrl').value = '';
        document.getElementById('dsaQTheory').value = '';
        
        const solutionsContainer = document.getElementById('solutionsInputsContainer');
        solutionsContainer.innerHTML = '';
        // Add one default solution block
        addSolutionInputBlock('optimized', '', '');
    });

    closeDsaQModalBtn.addEventListener('click', () => dsaModal.classList.add('hidden'));
    cancelDsaQBtn.addEventListener('click', () => dsaModal.classList.add('hidden'));

    addSolutionOptBtn.addEventListener('click', () => {
        addSolutionInputBlock('brute', '', '');
    });

    saveDsaQBtn.addEventListener('click', () => {
        const title = document.getElementById('dsaQTitle').value.trim();
        const difficulty = document.getElementById('dsaQDifficulty').value;
        const attemptUrl = document.getElementById('dsaQAttemptUrl').value.trim();
        const theory = document.getElementById('dsaQTheory').value.trim();

        if (!title) {
            alert("Question title is required.");
            return;
        }

        // Gather solutions
        const solBlocks = document.querySelectorAll('.solution-form-block');
        const solutionsList = [];
        let hasValidSolution = false;

        solBlocks.forEach(block => {
            const type = block.querySelector('.sol-type-select').value;
            const code = block.querySelector('.sol-code-text').value.trim();
            const expl = block.querySelector('.sol-expl-text').value.trim();
            
            if (code || expl) {
                hasValidSolution = true;
                solutionsList.push({ type, code, explanation: expl });
            }
        });

        if (!hasValidSolution) {
            alert("Please add at least one solution with code or explanation.");
            return;
        }

        const newQuestionObj = {
            id: Date.now().toString(),
            topic: activeDsaTopic,
            category: activeDsaTab, // 'structures' or 'patterns'
            title,
            difficulty,
            theory,
            attemptUrl,
            solutions: solutionsList
        };

        state.dsaQuestions.push(newQuestionObj);
        saveState();
        renderTopicQuestions();
        renderDsaTopicsList();
        updateHomeStatistics();
        dsaModal.classList.add('hidden');
    });

    document.getElementById('aiSuggestQuestionsBtn').addEventListener('click', aiSuggestDsaQuestions);

    renderDsaTopicsList();
}

async function aiSearchDsaQuestion() {
    const searchInput = document.getElementById('dsaSearchInput');
    const searchVal = searchInput ? searchInput.value.trim() : '';

    if (!searchVal) {
        alert("Please enter a question title, description, or concept in the search bar first to find it using AI.");
        return;
    }

    if (!state.apiKey) {
        alert("Please set a valid Groq API Key in settings first.");
        return;
    }

    const btn = document.getElementById('aiSearchQBtn');
    const oldHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<div class="spinner" style="width:12px;height:12px;border-width:2px;display:inline-block;"></div>`;

    try {
        const prompt = `You are a DSA expert interviewer. The user wants to learn about or solve a specific coding question/concept: "${searchVal}". 
Generate a comprehensive, highly accurate coding interview question that matches this search.
Determine the correct standard topic/structure/pattern it belongs to (e.g. "Arrays", "Strings", "Linked Lists", "Stack", "Queue", "Trees", "Heap", "Graphs", etc. from standard DSA topics).
Also determine a realistic difficulty level ("Easy", "Medium", or "Hard").
For this question, provide a clear title, a direct practice URL on LeetCode/GeeksforGeeks/similar platform, a brief conceptual analysis (with time/space complexity), and an optimized code implementation.
The solution code MUST be strictly written in ${state.dsaLanguage}.
Return the output strictly in a JSON object with this structure:
{
  "title": "Exact Question Title",
  "topic": "The standard DSA topic name",
  "difficulty": "Easy" | "Medium" | "Hard",
  "theory": "Explanation of the approach, constraints, time/space complexity.",
  "attemptUrl": "Genuine practice URL to solve this question on LeetCode, GeeksforGeeks, or similar.",
  "solutions": [
    {
      "type": "optimized",
      "code": "Optimized programming solution code strictly written in ${state.dsaLanguage}",
      "explanation": "Brief step-by-step logic of the optimized code."
    }
  ]
}`;

        const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Authorization": `Bearer ${state.apiKey}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [{ role: "user", content: prompt }],
                response_format: { type: "json_object" }
            })
        });

        if (response.ok) {
            const data = await response.json();
            const text = data.choices[0].message.content;
            const parsedObj = JSON.parse(text);

            if (parsedObj.title) {
                // Normalize topic
                let foundTopic = null;
                const cleanTopic = (parsedObj.topic || '').toLowerCase().trim();
                for (const group in DSA_STRUCTURES) {
                    for (const t of DSA_STRUCTURES[group]) {
                        if (t.toLowerCase() === cleanTopic || cleanTopic.includes(t.toLowerCase())) {
                            foundTopic = t;
                            break;
                        }
                    }
                    if (foundTopic) break;
                }
                if (!foundTopic) {
                    for (const group in DSA_PATTERNS) {
                        for (const t of DSA_PATTERNS[group]) {
                            if (t.toLowerCase() === cleanTopic || cleanTopic.includes(t.toLowerCase())) {
                                foundTopic = t;
                                break;
                            }
                        }
                        if (foundTopic) break;
                    }
                }
                if (!foundTopic) {
                    foundTopic = activeDsaTopic || "1D Array";
                }

                const isPattern = Object.values(DSA_PATTERNS).some(arr => arr.includes(foundTopic));
                const category = isPattern ? 'patterns' : 'structures';

                const newQ = {
                    id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
                    topic: foundTopic,
                    category: category,
                    title: parsedObj.title,
                    difficulty: parsedObj.difficulty || 'Medium',
                    theory: parsedObj.theory || '',
                    attemptUrl: parsedObj.attemptUrl || '',
                    solutions: parsedObj.solutions || [{ type: 'optimized', code: '// Code placeholder', explanation: 'No details.' }]
                };

                state.dsaQuestions.push(newQ);
                saveState();

                // Clear search input
                searchInput.value = '';

                // Navigate and highlight
                activeDsaTab = category;
                activeDsaTopic = foundTopic;

                if (activeDsaTab === 'patterns') {
                    document.getElementById('toggleDsaStructure').classList.remove('active');
                    document.getElementById('toggleDsaPattern').classList.add('active');
                } else {
                    document.getElementById('toggleDsaStructure').classList.add('active');
                    document.getElementById('toggleDsaPattern').classList.remove('active');
                }

                renderDsaTopicsList();
                renderTopicQuestions();
                updateHomeStatistics();

                // Open and scroll to the new question
                setTimeout(() => {
                    const qItem = document.getElementById(`q-item-${newQ.id}`);
                    if (qItem) {
                        document.querySelectorAll('.q-accordion-item').forEach(el => el.classList.remove('open'));
                        qItem.classList.add('open');
                        qItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 150);

                alert(`Successfully generated and added "${newQ.title}" under "${newQ.topic}"!`);
            } else {
                alert("Failed to extract a valid question structure from AI. Please try a different query.");
            }
        } else {
            const errText = await response.text();
            let errorDetails = errText;
            try {
                const errObj = JSON.parse(errText);
                errorDetails = errObj.error?.message || errText;
            } catch(e) {}
            alert(`Failed to fetch suggestion from Groq API.\nStatus: ${response.status}\nDetails: ${errorDetails}`);
        }
    } catch (err) {
        console.error("DSA AI Search error: ", err);
        alert("Error generating search results: " + err.message);
    }

    btn.disabled = false;
    btn.innerHTML = oldHtml;
    lucide.createIcons();
}

async function aiSuggestDsaQuestions() {
    if (!activeDsaTopic) {
        alert("Please select a DSA topic from the sidebar first.");
        return;
    }
    const btn = document.getElementById('aiSuggestQuestionsBtn');
    const oldHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<div class="spinner" style="width:12px;height:12px;border-width:2px;display:inline-block;margin-right:5px;"></div> Suggesting...`;

    if (state.apiKey) {
        try {
            const prompt = `You are a DSA expert interviewer. Generate exactly 3 highly relevant and frequently asked coding interview questions on the topic: "${activeDsaTopic}". 
Include different difficulty levels (one Easy, one Medium, one Hard). For each question, provide a clear title, a brief conceptual analysis (with time/space complexity), an optimized code implementation, and a link to attempt the question.
The solution code MUST be strictly written in ${state.dsaLanguage}.
Return the output strictly in a JSON object with a "questions" key containing the array:
{
  "questions": [
    {
      "title": "Question Title",
      "difficulty": "Easy" | "Medium" | "Hard",
      "theory": "Explanation of the approach, constraints, time/space complexity.",
      "attemptUrl": "Direct genuine practice URL for this question on LeetCode, GeeksforGeeks, or a similar platform.",
      "solutions": [
        {
          "type": "optimized",
          "code": "Optimized programming solution code strictly written in ${state.dsaLanguage}",
          "explanation": "Brief step-by-step logic of the optimized code."
        }
      ]
    }
  ]
}`;
            const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${state.apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" }
                })
            });

            if (response.ok) {
                const data = await response.json();
                const text = data.choices[0].message.content;
                const parsedObj = JSON.parse(text);
                const suggested = parsedObj.questions || [];

                renderAiSuggestionPanel(suggested);
            } else {
                const errText = await response.text();
                let errorDetails = errText;
                try {
                    const errObj = JSON.parse(errText);
                    errorDetails = errObj.error?.message || errText;
                } catch(e) {}
                alert(`Failed to fetch suggestions from Groq API.\nStatus: ${response.status}\nDetails: ${errorDetails}`);
            }
        } catch (err) {
            console.error("DSA AI Suggestion error: ", err);
            alert("Error generating suggestions: " + err.message);
        }
    } else {
        alert("Please set a valid Groq API Key in the settings first.");
    }

    btn.disabled = false;
    btn.innerHTML = oldHtml;
    lucide.createIcons();
}

/**
 * Renders AI Suggestion preview panel inside DSA topic view.
 * Each card has an individual Add button so user can pick which to keep.
 */
function renderAiSuggestionPanel(suggested) {
    var existingPanel = document.getElementById('aiSuggestionPreviewPanel');
    if (existingPanel) existingPanel.remove();

    if (!suggested || suggested.length === 0) {
        alert('No suggestions returned. Try again.');
        return;
    }

    var topicView = document.getElementById('dsaTopicView');
    var addedSet = new Set();

    var panel = document.createElement('div');
    panel.className = 'ai-suggestions-panel';
    panel.id = 'aiSuggestionPreviewPanel';

    var headerHtml = '<div class="ai-suggestions-panel-header">';
    headerHtml += '<h3><i data-lucide="sparkles"></i> AI Suggestions &mdash; <span style="color:var(--text-primary)">' + escapeHTML(activeDsaTopic) + '</span></h3>';
    headerHtml += '<div style="display:flex;gap:8px;align-items:center;">';
    headerHtml += '<button class="ai-add-all-btn" id="aiAddAllBtn"><i data-lucide="plus-circle"></i> Add All (' + suggested.length + ')</button>';
    headerHtml += '<button class="ai-suggestions-dismiss-btn" id="aiDismissBtn" title="Dismiss"><i data-lucide="x"></i></button>';
    headerHtml += '</div></div>';
    headerHtml += '<div class="ai-suggestion-cards" id="aiSuggestionCardsList"></div>';
    panel.innerHTML = headerHtml;

    topicView.appendChild(panel);

    var cardsList = panel.querySelector('#aiSuggestionCardsList');
    var diffClassMap = { easy: 'diff-easy', medium: 'diff-medium', hard: 'diff-hard' };

    function updateAddAllBtn() {
        var addAllBtn = document.getElementById('aiAddAllBtn');
        if (!addAllBtn) return;
        var remaining = suggested.filter(function(_, i) { return !addedSet.has(i); }).length;
        if (remaining === 0) {
            addAllBtn.disabled = true;
            addAllBtn.innerHTML = '<i data-lucide="check"></i> All Added';
        } else {
            addAllBtn.innerHTML = '<i data-lucide="plus-circle"></i> Add All (' + remaining + ')';
        }
        lucide.createIcons();
    }

    function addSingleSuggestion(q, idx) {
        if (addedSet.has(idx)) return;
        addedSet.add(idx);
        var newQ = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            topic: activeDsaTopic,
            category: activeDsaTab,
            title: q.title || 'Suggested Question',
            difficulty: q.difficulty || 'Medium',
            theory: q.theory || '',
            attemptUrl: q.attemptUrl || '',
            solutions: q.solutions || [{ type: 'optimized', code: '// Code placeholder', explanation: 'No details.' }]
        };
        state.dsaQuestions.push(newQ);
        saveState();
        renderTopicQuestions();
        renderDsaTopicsList();
        updateHomeStatistics();

        var footer = document.getElementById('ai-card-footer-' + idx);
        if (footer) {
            footer.innerHTML = '<span class="ai-suggestion-added-badge"><i data-lucide="check-circle-2"></i> Added to DSA</span>';
            lucide.createIcons();
        }
        updateAddAllBtn();
    }

    // Build cards
    suggested.forEach(function(q, idx) {
        var diffKey = (q.difficulty || 'medium').toLowerCase();
        var dotClass = diffClassMap[diffKey] || 'diff-medium';
        var theoryText = (q.theory || '').substring(0, 300) + ((q.theory || '').length > 300 ? '\u2026' : '');

        var card = document.createElement('div');
        card.className = 'ai-suggestion-card';
        card.id = 'ai-sug-card-' + idx;

        var attemptLinkHtml = q.attemptUrl ? 
            '<a href="' + escapeHTML(q.attemptUrl) + '" target="_blank" class="ai-attempt-btn" style="margin-right:8px; text-decoration:none;">' +
                '<i data-lucide="external-link"></i> Practice' +
            '</a>' : '';

        card.innerHTML =
            '<div class="ai-suggestion-card-top">' +
                '<div class="ai-suggestion-card-title">' + escapeHTML(q.title || 'Suggested Question') + '</div>' +
                '<div class="ai-suggestion-card-meta">' +
                    '<span class="diff-dot ' + dotClass + '" style="width:10px;height:10px;border-radius:50%;display:inline-block;"></span>' +
                    '<span style="font-size:0.74rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;">' + escapeHTML(q.difficulty || 'Medium') + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="ai-suggestion-card-theory">' + escapeHTML(theoryText) + '</div>' +
            '<div class="ai-suggestion-card-footer" id="ai-card-footer-' + idx + '">' +
                attemptLinkHtml +
                '<button class="ai-add-btn" id="ai-add-btn-' + idx + '">' +
                    '<i data-lucide="plus"></i> Add to DSA' +
                '</button>' +
            '</div>';

        (function(qq, ii) {
            var addBtn = card.querySelector('#ai-add-btn-' + ii);
            addBtn.addEventListener('click', function() { addSingleSuggestion(qq, ii); });
        }(q, idx));

        cardsList.appendChild(card);
    });

    panel.querySelector('#aiAddAllBtn').addEventListener('click', function() {
        suggested.forEach(function(q, idx) {
            if (!addedSet.has(idx)) addSingleSuggestion(q, idx);
        });
    });

    panel.querySelector('#aiDismissBtn').addEventListener('click', function() {
        panel.style.opacity = '0';
        panel.style.transition = 'opacity 0.3s ease';
        setTimeout(function() { panel.remove(); }, 300);
    });

    lucide.createIcons();
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function addSolutionInputBlock(selectedType, defaultCode, defaultExpl) {
    const container = document.getElementById('solutionsInputsContainer');
    const blockId = Date.now() + Math.random().toString(36).substr(2, 9);
    
    const block = document.createElement('div');
    block.className = 'solution-form-block';
    block.id = `sol-block-${blockId}`;
    
    block.innerHTML = `
        <button type="button" class="delete-solution-btn icon-action-btn" onclick="document.getElementById('sol-block-${blockId}').remove()" title="Remove Solution">
            <i data-lucide="trash-2"></i>
        </button>
        <div class="form-group" style="max-width: 250px;">
            <label>Solution Complexity Category</label>
            <select class="sol-type-select">
                <option value="brute" ${selectedType === 'brute' ? 'selected' : ''}>Brute Force</option>
                <option value="better" ${selectedType === 'better' ? 'selected' : ''}>Better</option>
                <option value="optimized" ${selectedType === 'optimized' ? 'selected' : ''}>Optimized</option>
            </select>
        </div>
        <div class="form-group">
            <label>Solution Explanation / Approach Details</label>
            <textarea class="sol-expl-text" placeholder="Explain the algorithm, space complexity, time complexity...">${escapeHTML(defaultExpl)}</textarea>
        </div>
        <div class="form-group">
            <label>Solution Code</label>
            <textarea class="sol-code-text tall-textarea" style="font-family: var(--font-mono); font-size: 0.85rem;" placeholder="${state.dsaLanguage === 'C++' ? 'Write or paste C++ solution code here...' : 'Write or paste Python solution code here...'}">${escapeHTML(defaultCode)}</textarea>
        </div>
    `;
    
    container.appendChild(block);
    lucide.createIcons();
}

function renderDsaTopicsList() {
    const listContainer = document.getElementById('dsaTopicsList');
    const searchInput = document.getElementById('dsaSearchInput');
    const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const sourceData = activeDsaTab === 'structures' ? DSA_STRUCTURES : DSA_PATTERNS;

    listContainer.innerHTML = '';
    
    if (searchVal === '') {
        Object.keys(sourceData).forEach(groupTitle => {
            const subItems = sourceData[groupTitle];
            const filteredItems = subItems;

            if (filteredItems.length > 0) {
                const groupHeader = document.createElement('div');
                groupHeader.className = 'topic-list-group-title';
                groupHeader.textContent = groupTitle;
                listContainer.appendChild(groupHeader);

                filteredItems.forEach(item => {
                    const qCount = state.dsaQuestions.filter(q => q.topic === item).length;
                    
                    const itemDiv = document.createElement('div');
                    itemDiv.className = `dsa-topic-item ${activeDsaTopic === item ? 'active' : ''}`;
                    itemDiv.innerHTML = `
                        <span>${item}</span>
                        <span class="topic-count-pill">${qCount}</span>
                    `;
                    
                    itemDiv.addEventListener('click', () => {
                        activeDsaTopic = item;
                        document.querySelectorAll('.dsa-topic-item').forEach(el => el.classList.remove('active'));
                        itemDiv.classList.add('active');
                        renderTopicQuestions();
                    });

                    listContainer.appendChild(itemDiv);
                });
            }
        });
    } else {
        // Show matching topics
        let matchedTopics = [];
        Object.keys(sourceData).forEach(groupTitle => {
            sourceData[groupTitle].forEach(item => {
                if (item.toLowerCase().includes(searchVal)) {
                    matchedTopics.push(item);
                }
            });
        });

        if (matchedTopics.length > 0) {
            const groupHeader = document.createElement('div');
            groupHeader.className = 'topic-list-group-title';
            groupHeader.textContent = "Matching Topics";
            listContainer.appendChild(groupHeader);

            matchedTopics.forEach(item => {
                const qCount = state.dsaQuestions.filter(q => q.topic === item).length;
                const itemDiv = document.createElement('div');
                itemDiv.className = `dsa-topic-item ${activeDsaTopic === item ? 'active' : ''}`;
                itemDiv.innerHTML = `
                    <span>${item}</span>
                    <span class="topic-count-pill">${qCount}</span>
                `;
                itemDiv.addEventListener('click', () => {
                    activeDsaTopic = item;
                    searchInput.value = '';
                    renderDsaTopicsList();
                    renderTopicQuestions();
                });
                listContainer.appendChild(itemDiv);
            });
        }

        // Show matching questions globally
        const matchedQs = state.dsaQuestions.filter(q => 
            (q.title && q.title.toLowerCase().includes(searchVal)) ||
            (q.theory && q.theory.toLowerCase().includes(searchVal)) ||
            (q.topic && q.topic.toLowerCase().includes(searchVal))
        );

        if (matchedQs.length > 0) {
            const groupHeader = document.createElement('div');
            groupHeader.className = 'topic-list-group-title';
            groupHeader.textContent = "Matching Questions";
            listContainer.appendChild(groupHeader);

            matchedQs.forEach(q => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'dsa-topic-item';
                itemDiv.style.padding = '8px 12px';
                itemDiv.innerHTML = `
                    <div style="display:flex; flex-direction:column; gap:3px; width:100%;">
                        <span style="font-weight:600; font-size:0.82rem; line-height:1.2; word-break:break-word;">${escapeHTML(q.title)}</span>
                        <span style="font-size:0.68rem; color:var(--text-muted); display:flex; align-items:center; gap:4px;">
                            <span class="diff-dot diff-${q.difficulty.toLowerCase()}" style="width:6px; height:6px; border-radius:50%; display:inline-block; flex-shrink:0;"></span>
                            ${escapeHTML(q.difficulty)} | ${escapeHTML(q.topic)}
                        </span>
                    </div>
                `;
                itemDiv.addEventListener('click', () => {
                    const isPattern = Object.values(DSA_PATTERNS).some(arr => arr.includes(q.topic));
                    activeDsaTab = isPattern ? 'patterns' : 'structures';
                    activeDsaTopic = q.topic;

                    if (activeDsaTab === 'patterns') {
                        document.getElementById('toggleDsaStructure').classList.remove('active');
                        document.getElementById('toggleDsaPattern').classList.add('active');
                    } else {
                        document.getElementById('toggleDsaStructure').classList.add('active');
                        document.getElementById('toggleDsaPattern').classList.remove('active');
                    }

                    searchInput.value = '';
                    renderDsaTopicsList();
                    renderTopicQuestions();
                    
                    setTimeout(() => {
                        const qItem = document.getElementById(`q-item-${q.id}`);
                        if (qItem) {
                            document.querySelectorAll('.q-accordion-item').forEach(el => el.classList.remove('open'));
                            qItem.classList.add('open');
                            qItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                    }, 150);
                });
                listContainer.appendChild(itemDiv);
            });
        }

        if (matchedTopics.length === 0 && matchedQs.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'no-goals';
            noResults.style.padding = '20px 10px';
            noResults.style.textAlign = 'center';
            noResults.style.fontSize = '0.85rem';
            noResults.textContent = 'No matching topics or questions found.';
            listContainer.appendChild(noResults);
        }
    }
}

function renderTopicQuestions() {
    document.getElementById('dsaWelcomeScreen').classList.add('hidden');
    const topicView = document.getElementById('dsaTopicView');
    topicView.classList.remove('hidden');

    document.getElementById('currentTopicName').textContent = activeDsaTopic;
    document.getElementById('currentTopicCategory').textContent = activeDsaTab === 'structures' ? "Data Structure Type" : "Problem-Solving Pattern";

    const accordion = document.getElementById('questionsAccordion');
    const filteredQs = state.dsaQuestions.filter(q => q.topic === activeDsaTopic);

    if (filteredQs.length === 0) {
        accordion.innerHTML = `<div class="no-goals">No questions logged under ${activeDsaTopic} yet. Click 'Add Question' to add one.</div>`;
        return;
    }

    accordion.innerHTML = '';
    filteredQs.forEach((q, qIndex) => {
        const qItem = document.createElement('div');
        qItem.className = 'q-accordion-item';
        qItem.id = `q-item-${q.id}`;
        
        qItem.innerHTML = `
            <div class="q-accordion-header" onclick="toggleDsaQuestionAccordion('${q.id}')">
                <div class="q-title-section">
                    <span class="diff-dot diff-${q.difficulty.toLowerCase()}" title="${q.difficulty} difficulty"></span>
                    <span class="q-title-text">${escapeHTML(q.title)}</span>
                </div>
                <div class="q-actions-section">
                    <button class="icon-action-btn delete-q-btn" data-id="${q.id}" onclick="event.stopPropagation(); deleteDsaQuestion('${q.id}')" title="Delete Question">
                        <i data-lucide="trash-2"></i>
                    </button>
                    <i data-lucide="chevron-down" class="accordion-chevron"></i>
                </div>
            </div>
            
            <div class="q-accordion-body">
                ${q.attemptUrl ? `
                <div style="margin-bottom: 12px;">
                    <a href="${escapeHTML(q.attemptUrl)}" target="_blank" class="ai-attempt-btn" style="text-decoration:none;">
                        <i data-lucide="external-link"></i> Practice on Platform
                    </a>
                </div>
                ` : ''}
                <div class="q-body-theory">
                    <h4>Concept & Complexity Analysis</h4>
                    <p>${q.theory ? escapeHTML(q.theory).replace(/\n/g, '<br>') : "No concept breakdown provided yet."}</p>
                </div>
                
                <div class="q-body-solutions">
                    <h4>Implementations</h4>
                    <div class="sol-tabs" id="sol-tabs-${q.id}">
                        <!-- Tab buttons populated here -->
                    </div>
                    <div class="sol-panels-container" id="sol-panels-${q.id}">
                        <!-- Tab content panels loaded here -->
                    </div>
                </div>
            </div>
        `;
        
        accordion.appendChild(qItem);

        // Load implementations tabs & panels
        const tabsContainer = document.getElementById(`sol-tabs-${q.id}`);
        const panelsContainer = document.getElementById(`sol-panels-${q.id}`);

        q.solutions.forEach((sol, sIdx) => {
            // Tab button
            const tBtn = document.createElement('button');
            tBtn.className = `sol-tab-btn ${sIdx === 0 ? 'active' : ''}`;
            tBtn.textContent = sol.type;
            tBtn.addEventListener('click', () => {
                // Remove active classes
                tabsContainer.querySelectorAll('.sol-tab-btn').forEach(btn => btn.classList.remove('active'));
                panelsContainer.querySelectorAll('.sol-content-panel').forEach(pnl => pnl.classList.remove('active'));
                
                tBtn.classList.add('active');
                document.getElementById(`sol-pnl-${q.id}-${sIdx}`).classList.add('active');
            });
            tabsContainer.appendChild(tBtn);

            // Code panel
            const panel = document.createElement('div');
            panel.className = `sol-content-panel ${sIdx === 0 ? 'active' : ''}`;
            panel.id = `sol-pnl-${q.id}-${sIdx}`;
            
            panel.innerHTML = `
                <p class="sol-theory-text">${sol.explanation ? escapeHTML(sol.explanation).replace(/\n/g, '<br>') : 'No specific solution theory documented.'}</p>
                <div class="code-block-wrapper">
                    <div class="code-header-bar">
                        <span class="code-lang-label">code implementation</span>
                        <button class="code-copy-btn" onclick="copyCodeSnippet('code-${q.id}-${sIdx}')">
                            <i data-lucide="copy" style="width:12px;height:12px;"></i> Copy Code
                        </button>
                    </div>
                    <pre><code id="code-${q.id}-${sIdx}">${escapeHTML(sol.code)}</code></pre>
                </div>
            `;
            panelsContainer.appendChild(panel);
        });
    });

    lucide.createIcons();
}

function toggleDsaQuestionAccordion(qId) {
    const item = document.getElementById(`q-item-${qId}`);
    if (item.classList.contains('open')) {
        item.classList.remove('open');
    } else {
        // Close others in accordion
        document.querySelectorAll('.q-accordion-item').forEach(el => el.classList.remove('open'));
        item.classList.add('open');
    }
}

function deleteDsaQuestion(qId) {
    if (confirm("Delete this DSA problem record?")) {
        state.dsaQuestions = state.dsaQuestions.filter(q => q.id !== qId);
        saveState();
        renderTopicQuestions();
        renderDsaTopicsList();
        updateHomeStatistics();
    }
}

function copyCodeSnippet(elementId) {
    const textStr = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(textStr).then(() => {
        alert("Code copied to clipboard!");
    }).catch(err => {
        alert("Failed to copy code: " + err);
    });
}

// 7. TAB 3: QUESTIONNAIRE (REAL GEMINI CALL & OFFLINE GENERATOR)
let generatedQuestionsCache = []; // Caches current generation session questions

function initQuestionnaireTab() {
    // Left sub-tab controls
    const qNavItems = document.querySelectorAll('.q-nav-list .q-nav-item');
    qNavItems.forEach(item => {
        item.addEventListener('click', () => {
            qNavItems.forEach(t => t.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-q-tab');
            document.querySelectorAll('.q-main .q-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`q-panel-${target}`).classList.add('active');
        });
    });

    // Sub-select combobox listener (shows input if Custom is selected)
    const setupCombobox = (selectId, inputId) => {
        const select = document.getElementById(selectId);
        const input = document.getElementById(inputId);
        select.addEventListener('change', () => {
            if (select.value === 'custom') {
                input.classList.remove('hidden');
            } else {
                input.classList.add('hidden');
            }
        });
    };
    setupCombobox('coreSubjectSelect', 'coreSubjectCustomInput');
    setupCombobox('webtechSelect', 'webtechCustomInput');

    // Button Triggers
    document.getElementById('generateCoreQuestionsBtn').addEventListener('click', () => {
        const selectVal = document.getElementById('coreSubjectSelect').value;
        const subject = selectVal === 'custom' ? document.getElementById('coreSubjectCustomInput').value.trim() : selectVal;
        const count = parseInt(document.getElementById('coreQuestionCount').value) || 10;
        
        if (!subject) return alert("Please specify the core subject name.");
        triggerQuestionGeneration(`CS Subject: ${subject}`, count);
    });

    document.getElementById('generateWebtechQuestionsBtn').addEventListener('click', () => {
        const selectVal = document.getElementById('webtechSelect').value;
        const tech = selectVal === 'custom' ? document.getElementById('webtechCustomInput').value.trim() : selectVal;
        const count = parseInt(document.getElementById('webtechQuestionCount').value) || 10;
        
        if (!tech) return alert("Please specify the technology stack.");
        triggerQuestionGeneration(`Web Technology: ${tech}`, count);
    });

    document.getElementById('generateJdQuestionsBtn').addEventListener('click', () => {
        const comp = document.getElementById('jdCompanyName').value.trim() || 'target role';
        const jd = document.getElementById('jdTextInput').value.trim();
        const count = parseInt(document.getElementById('jdQuestionCount').value) || 10;
        
        if (!jd) return alert("Please paste the job description text.");
        triggerQuestionGeneration(`Job Description for ${comp}. Context: ${jd}`, count);
    });

    // Save to Notes
    document.getElementById('saveAllToNotesBtn').addEventListener('click', saveGeneratedQuestionsToNotes);
}

// Triggers AI API request or Fallback offline mock generator
async function triggerQuestionGeneration(topicText, count) {
    const container = document.getElementById('qOutputContainer');
    const warning = document.getElementById('apiKeyWarning');
    const loader = document.getElementById('qLoader');
    const list = document.getElementById('qAnswersList');

    container.classList.remove('hidden');
    list.innerHTML = '';
    
    if (state.apiKey) {
        warning.classList.add('hidden');
        loader.classList.remove('hidden');
        
        try {
            const prompt = `You are a professional software engineering recruiter. Generate exactly ${count} comprehensive technical placement interview questions and their answers for the topic: "${topicText}". 
Return the output strictly in a JSON object with a "questions" key containing the array of questions:
{
  "questions": [
    {
      "question": "Question text here?",
      "answer": "Detailed answer explaining the solution concept, code examples if applicable, and technical details."
    }
  ]
}`;

            // Direct Fetch to Groq Cloud endpoint
            const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${state.apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" }
                })
            });

            if (!response.ok) {
                const errText = await response.text();
                let errorDetails = errText;
                try {
                    const errObj = JSON.parse(errText);
                    errorDetails = errObj.error?.message || errText;
                } catch(e) {}
                throw new Error(`API Error: Status ${response.status} - ${errorDetails}`);
            }
            
            const data = await response.json();
            const textResponse = data.choices[0].message.content;
            const parsedObj = JSON.parse(textResponse);
            
            // Parse response
            generatedQuestionsCache = parsedObj.questions || [];
            renderGeneratedQuestionsList();
        } catch (err) {
            console.error(err);
            alert("Groq AI API call failed. Falling back to Mock Questions generator.\nError details: " + err.message);
            generateMockQuestions(topicText, count);
        } finally {
            loader.classList.add('hidden');
        }
    } else {
        warning.classList.remove('hidden');
        loader.classList.remove('hidden');
        setTimeout(() => {
            generateMockQuestions(topicText, count);
            loader.classList.add('hidden');
        }, 1200);
    }
}

function generateMockQuestions(topicText, count) {
    // Match a pre-configured mock category
    let mockCategory = "Operating Systems";
    if (topicText.includes("Database") || topicText.includes("DBMS")) mockCategory = "Database Management Systems";
    else if (topicText.includes("Network")) mockCategory = "Computer Networks";
    else if (topicText.includes("React")) mockCategory = "React";
    else if (topicText.includes("Java") || topicText.includes("JS")) mockCategory = "JavaScript";

    const baseQuestions = MOCK_QUESTIONS[mockCategory];
    const results = [];
    
    // Repeat/populate questions to match count
    for (let i = 0; i < count; i++) {
        const qTemplate = baseQuestions[i % baseQuestions.length];
        results.push({
            question: `[Q${i + 1}] (Mock) ${qTemplate.question}`,
            answer: qTemplate.answer
        });
    }

    generatedQuestionsCache = results;
    renderGeneratedQuestionsList();
}

function renderGeneratedQuestionsList() {
    const list = document.getElementById('qAnswersList');
    list.innerHTML = '';

    generatedQuestionsCache.forEach((qa, idx) => {
        const qaItem = document.createElement('div');
        qaItem.className = 'qa-item';
        qaItem.id = `qa-item-${idx}`;

        qaItem.innerHTML = `
            <div class="qa-question-row" onclick="toggleQaItemAccordion('${idx}')">
                <span>${idx + 1}. ${escapeHTML(qa.question)}</span>
                <i data-lucide="chevron-down" class="accordion-chevron"></i>
            </div>
            <div class="qa-answer-panel">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; width:100%;">
                    <div style="flex:1; min-width:200px;">
                        ${escapeHTML(qa.answer).replace(/\n/g, '<br>')}
                    </div>
                    <button class="btn btn-sm btn-outline add-to-dsa-btn" onclick="event.stopPropagation(); addGeneratedQuestionToDsa(${idx})" style="flex-shrink:0; display:inline-flex; align-items:center; gap:5px; font-size:0.75rem; padding:4px 8px; border-radius:6px; cursor:pointer;">
                        <i data-lucide="plus-circle" style="width:12px;height:12px;"></i> Add to DSA
                    </button>
                </div>
            </div>
        `;
        list.appendChild(qaItem);
    });

    lucide.createIcons();
}

function addGeneratedQuestionToDsa(idx) {
    const q = generatedQuestionsCache[idx];
    if (!q) return;

    // Build a quick suggestion prompt with top topics
    const defaultTopic = "Arrays";
    const topic = prompt(`Enter the DSA topic/pattern to add this question to:\n(e.g., Arrays, Strings, Two Pointers, Sliding Window, Trees, Graphs)`, defaultTopic);
    
    if (topic === null) return; // User cancelled
    const finalTopic = topic.trim() || defaultTopic;

    // Check if the topic matches any of our patterns to decide category
    let category = "structures";
    if (typeof DSA_PATTERNS === 'object') {
        for (const group in DSA_PATTERNS) {
            const list = DSA_PATTERNS[group] || [];
            const found = list.some(item => item.toLowerCase() === finalTopic.toLowerCase());
            if (found) {
                category = "patterns";
                break;
            }
        }
    }

    const newQ = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        topic: finalTopic,
        category: category,
        title: q.question,
        difficulty: "Medium",
        theory: q.answer,
        solutions: [{
            type: 'optimized',
            code: state.dsaLanguage === 'C++' 
                ? '// C++ Solution implementation\n#include <iostream>\nusing namespace std;\n\n// Refer to conceptual answer above.'
                : '# Python Solution implementation\n\n# Refer to conceptual answer above.',
            explanation: 'Refer to conceptual answer.'
        }]
    };

    if (!state.dsaQuestions) {
        state.dsaQuestions = [];
    }
    state.dsaQuestions.push(newQ);
    saveState();
    
    // Refresh lists and stats
    if (typeof renderDsaTopicsList === 'function') {
        renderDsaTopicsList();
    }
    updateHomeStatistics();

    alert(`Successfully added "${q.question.substring(0, 30)}..." to DSA topic: "${finalTopic}"!`);
}

function toggleQaItemAccordion(idx) {
    const item = document.getElementById(`qa-item-${idx}`);
    item.classList.toggle('open');
}

function saveGeneratedQuestionsToNotes() {
    if (generatedQuestionsCache.length === 0) return;

    const folderName = prompt("Enter the name of the Study Notes Folder to save these questions in:", "AI Generated Questions");
    if (!folderName) return;

    // 1. Create or Find folder
    let folder = state.notesFolders.find(f => f.name.toLowerCase() === folderName.toLowerCase());
    if (!folder) {
        folder = { id: Date.now().toString(), name: folderName };
        state.notesFolders.push(folder);
    }

    // 2. Format notes links content as a Data URL or just link a mock document
    // We will save it in the links list as a special Google Doc style or mock note text
    const qaContentText = generatedQuestionsCache.map((qa, i) => `${i+1}. Q: ${qa.question}\nA: ${qa.answer}\n\n`).join('');
    const dataUri = "data:text/plain;charset=utf-8," + encodeURIComponent(qaContentText);

    const newNote = {
        id: Date.now().toString(),
        folderId: folder.id,
        title: `Interview Prep: ${generatedQuestionsCache.length} Questions`,
        link: dataUri,
        thumbnail: '' // placeholder trigger
    };

    state.notesLinks.push(newNote);
    saveState();
    alert(`Successfully saved questions to Notes Folder: "${folder.name}"! You can download or view it in the Notes tab.`);
    
    // Refresh folders state
    renderNotesFolders();
}

// 8. TAB 4: NOTES LOGIC (FOLDER CREATION, THUMBNAILS, YouTube WATCHLIST)
let activeNotesFolderId = null;

function initNotesTab() {
    const createFolderBtn = document.getElementById('createFolderBtn');
    
    createFolderBtn.addEventListener('click', () => {
        const name = prompt("Enter new folder name:");
        if (name && name.trim()) {
            const newFolder = {
                id: Date.now().toString(),
                name: name.trim()
            };
            state.notesFolders.push(newFolder);
            saveState();
            renderNotesFolders();
        }
    });

    // Upload note link
    const uploadNoteBtn = document.getElementById('uploadNoteBtn');
    const noteModal = document.getElementById('addNoteModal');
    const closeNoteModal = document.getElementById('closeNoteModalBtn');
    const cancelNoteBtn = document.getElementById('cancelNoteBtn');
    const saveNoteBtn = document.getElementById('saveNoteBtn');

    uploadNoteBtn.addEventListener('click', () => {
        noteModal.classList.remove('hidden');
        document.getElementById('noteTitle').value = '';
        document.getElementById('noteDriveLink').value = '';
        document.getElementById('noteThumbnailUrl').value = '';
    });

    closeNoteModal.addEventListener('click', () => noteModal.classList.add('hidden'));
    cancelNoteBtn.addEventListener('click', () => noteModal.classList.add('hidden'));
    
    saveNoteBtn.addEventListener('click', () => {
        const title = document.getElementById('noteTitle').value.trim();
        const link = document.getElementById('noteDriveLink').value.trim();
        const thumbnail = document.getElementById('noteThumbnailUrl').value.trim();

        if (!title || !link) {
            alert("Title and Google Drive Link are required.");
            return;
        }

        const newNote = {
            id: Date.now().toString(),
            folderId: activeNotesFolderId,
            title,
            link,
            thumbnail
        };

        state.notesLinks.push(newNote);
        saveState();
        renderFolderNotes();
        noteModal.classList.add('hidden');
    });

    // Add Lecture watcher
    const addLectureBtn = document.getElementById('addLectureBtn');
    const lectureModal = document.getElementById('addLectureModal');
    const closeLectureModal = document.getElementById('closeLectureModalBtn');
    const cancelLectureBtn = document.getElementById('cancelLectureBtn');
    const saveLectureBtn = document.getElementById('saveLectureBtn');

    addLectureBtn.addEventListener('click', () => {
        lectureModal.classList.remove('hidden');
        document.getElementById('lectureTitle').value = '';
        document.getElementById('lectureLink').value = '';
    });

    closeLectureModal.addEventListener('click', () => lectureModal.classList.add('hidden'));
    cancelLectureBtn.addEventListener('click', () => lectureModal.classList.add('hidden'));

    saveLectureBtn.addEventListener('click', () => {
        const title = document.getElementById('lectureTitle').value.trim();
        const link = document.getElementById('lectureLink').value.trim();

        if (!title) {
            alert("Lecture Title is required.");
            return;
        }

        const newLecture = {
            id: Date.now().toString(),
            folderId: activeNotesFolderId,
            title,
            link,
            completed: false
        };

        state.lectures.push(newLecture);
        saveState();
        renderFolderLectures();
        lectureModal.classList.add('hidden');
    });

    renderNotesFolders();
}

function renderNotesFolders() {
    const list = document.getElementById('notesFoldersList');
    list.innerHTML = '';

    state.notesFolders.forEach(folder => {
        const folderDiv = document.createElement('div');
        folderDiv.className = `folder-item ${activeNotesFolderId === folder.id ? 'active' : ''}`;
        
        folderDiv.innerHTML = `
            <div class="folder-info-left">
                <i data-lucide="folder"></i>
                <span>${escapeHTML(folder.name)}</span>
            </div>
            <div class="folder-item-actions" onclick="event.stopPropagation()">
                <button class="delete-note-btn" onclick="deleteNotesFolder('${folder.id}')" title="Delete Folder">
                    <i data-lucide="trash-2" style="width:12px;height:12px;"></i>
                </button>
            </div>
        `;

        folderDiv.addEventListener('click', () => {
            activeNotesFolderId = folder.id;
            document.querySelectorAll('.folder-item').forEach(el => el.classList.remove('active'));
            folderDiv.classList.add('active');
            
            document.getElementById('notesWelcomeScreen').classList.add('hidden');
            document.getElementById('folderViewPane').classList.remove('hidden');
            document.getElementById('currentFolderName').textContent = folder.name;
            
            renderFolderNotes();
            renderFolderLectures();
        });

        list.appendChild(folderDiv);
    });

    lucide.createIcons();
}

function deleteNotesFolder(folderId) {
    if (confirm("WARNING: Deleting this folder will remove all notes links and lecture checklists inside it. Proceed?")) {
        state.notesFolders = state.notesFolders.filter(f => f.id !== folderId);
        state.notesLinks = state.notesLinks.filter(n => n.folderId !== folderId);
        state.lectures = state.lectures.filter(l => l.folderId !== folderId);
        
        if (activeNotesFolderId === folderId) {
            activeNotesFolderId = null;
            document.getElementById('folderViewPane').classList.add('hidden');
            document.getElementById('notesWelcomeScreen').classList.remove('hidden');
        }

        saveState();
        renderNotesFolders();
    }
}

function renderFolderNotes() {
    const grid = document.getElementById('notesGrid');
    const filteredNotes = state.notesLinks.filter(n => n.folderId === activeNotesFolderId);
    
    document.getElementById('notesCountBadge').textContent = `${filteredNotes.length} resources`;

    if (filteredNotes.length === 0) {
        grid.innerHTML = '<div class="no-goals" style="grid-column: 1/-1;">No note links uploaded.</div>';
        return;
    }

    grid.innerHTML = '';
    filteredNotes.forEach(note => {
        const card = document.createElement('div');
        card.className = 'note-card';

        // Choose thumbnail
        let thumbHtml = '';
        if (note.thumbnail) {
            thumbHtml = `<div class="note-thumbnail" style="background-image: url('${escapeHTML(note.thumbnail)}')"></div>`;
        } else {
            thumbHtml = `
                <div class="note-thumbnail">
                    <div class="note-thumbnail-placeholder">
                        <i data-lucide="file-text"></i>
                    </div>
                </div>
            `;
        }

        card.innerHTML = `
            ${thumbHtml}
            <div class="note-info">
                <span class="note-title-text">${escapeHTML(note.title)}</span>
                <div class="note-card-actions">
                    <a href="${escapeHTML(note.link)}" target="_blank" class="note-link-btn">
                        <i data-lucide="external-link" style="width:12px;height:12px;"></i> OPEN NOTE
                    </a>
                    <button class="delete-note-btn" onclick="deleteNoteLink('${note.id}')" title="Delete Link">
                        <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    lucide.createIcons();
}

function deleteNoteLink(noteId) {
    if (confirm("Delete this notes link?")) {
        state.notesLinks = state.notesLinks.filter(n => n.id !== noteId);
        saveState();
        renderFolderNotes();
    }
}

function renderFolderLectures() {
    const list = document.getElementById('lecturesList');
    const filteredLectures = state.lectures.filter(l => l.folderId === activeNotesFolderId);

    if (filteredLectures.length === 0) {
        list.innerHTML = '<div class="no-goals">No lectures queued in watchlist.</div>';
        return;
    }

    list.innerHTML = '';
    filteredLectures.forEach(lec => {
        const item = document.createElement('div');
        item.className = `lecture-item ${lec.completed ? 'completed' : ''}`;
        
        let linkHtml = '';
        if (lec.link) {
            linkHtml = `
                <a href="${escapeHTML(lec.link)}" target="_blank" class="lecture-link-anchor">
                    <i data-lucide="link" style="width:10px;height:10px;"></i> Watch lecture
                </a>
            `;
        }

        item.innerHTML = `
            <div class="lecture-left">
                <div class="lecture-checkbox ${lec.completed ? 'checked' : ''}" onclick="toggleLectureCompletion('${lec.id}')">
                    <i data-lucide="check"></i>
                </div>
                <div class="lecture-details">
                    <span class="lecture-title-lbl">${escapeHTML(lec.title)}</span>
                    ${linkHtml}
                </div>
            </div>
            <div class="lecture-right-actions">
                <button class="delete-note-btn" onclick="deleteLecture('${lec.id}')" title="Delete Lecture">
                    <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                </button>
            </div>
        `;
        list.appendChild(item);
    });

    lucide.createIcons();
}

function toggleLectureCompletion(lecId) {
    const lec = state.lectures.find(l => l.id === lecId);
    if (lec) {
        lec.completed = !lec.completed;
        saveState();
        renderFolderLectures();
    }
}

function deleteLecture(lecId) {
    if (confirm("Delete this lecture checklist item?")) {
        state.lectures = state.lectures.filter(l => l.id !== lecId);
        saveState();
        renderFolderLectures();
    }
}

// 9. TAB 5: PLACEMENT TRACKER (APPLIED, PENDING, RECOMMENDATIONS)
function initPlacementTab() {
    const addCompBtn = document.getElementById('addCompanyBtn');
    const compModal = document.getElementById('addCompanyModal');
    const closeCompModal = document.getElementById('closeCompanyModalBtn');
    const cancelCompBtn = document.getElementById('cancelCompanyBtn');
    const saveCompBtn = document.getElementById('saveCompanyBtn');
    
    addCompBtn.addEventListener('click', () => {
        compModal.classList.remove('hidden');
        document.getElementById('compName').value = '';
        document.getElementById('compRole').value = '';
        document.getElementById('compCtc').value = '';
        document.getElementById('compLocation').value = '';
        document.getElementById('compDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('compPlatform').value = 'LinkedIn';
        document.getElementById('compStatus').value = 'Pending';
        document.getElementById('compJd').value = '';
    });

    closeCompModal.addEventListener('click', () => compModal.classList.add('hidden'));
    cancelCompBtn.addEventListener('click', () => compModal.classList.add('hidden'));

    saveCompBtn.addEventListener('click', () => {
        const name = document.getElementById('compName').value.trim();
        const role = document.getElementById('compRole').value.trim();
        const ctc = document.getElementById('compCtc').value.trim() || 'N/A';
        const location = document.getElementById('compLocation').value.trim() || 'Remote';
        const date = document.getElementById('compDate').value;
        const platform = document.getElementById('compPlatform').value;
        const status = document.getElementById('compStatus').value;
        const jd = document.getElementById('compJd').value.trim();

        if (!name || !role) {
            alert("Company Name and Job Role are required.");
            return;
        }

        const newApp = {
            id: Date.now().toString(),
            name,
            role,
            ctc,
            location,
            date,
            platform,
            status, // 'Applied' or 'Pending'
            jd,
            replied: false // tracks if recruiter answered
        };

        state.applications.push(newApp);
        saveState();
        renderPlacementTracker();
        updateHomeStatistics();
        compModal.classList.add('hidden');
    });

    // Recommended jobs trigger
    document.getElementById('fetchRecommendedJobsBtn').addEventListener('click', fetchRecommendedJobs);

    renderPlacementTracker();
}

function renderPlacementTracker() {
    const colApplied = document.getElementById('colAppliedCompanies');
    const colPending = document.getElementById('colPendingCompanies');

    colApplied.innerHTML = '';
    colPending.innerHTML = '';

    const listApplied = state.applications.filter(a => a.status === 'Applied');
    const listPending = state.applications.filter(a => a.status === 'Pending');

    // Dashboards
    document.getElementById('placementTotalApplied').textContent = state.applications.filter(a => a.status === 'Applied').length;
    document.getElementById('placementPendingReplies').textContent = state.applications.filter(a => a.status === 'Pending').length;
    document.getElementById('placementReplied').textContent = state.applications.filter(a => a.status === 'Applied' && a.replied).length;

    // Target applications progress
    const weeklyTarget = state.targetWeeklyGoal;
    
    // Compute current week count (applications within past 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const countThisWeek = state.applications.filter(a => a.status === 'Applied' && new Date(a.date) >= sevenDaysAgo).length;

    document.getElementById('weeklyProgressText').textContent = `${countThisWeek} / ${weeklyTarget}`;
    const percent = Math.min((countThisWeek / weeklyTarget) * 100, 100);
    document.getElementById('weeklyProgressBar').style.width = `${percent}%`;

    const renderCard = (app, parentEl) => {
        const card = document.createElement('div');
        card.className = 'company-card';
        
        card.innerHTML = `
            <div class="company-card-header">
                <div class="company-title-area">
                    <span class="company-name-lbl">${escapeHTML(app.name)}</span>
                    <span class="company-role-lbl">${escapeHTML(app.role)}</span>
                </div>
                <button class="delete-note-btn" id="delete-app-btn-${app.id}" title="Delete Log">
                    <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                </button>
            </div>
            <div class="company-meta-grid">
                <div class="meta-item"><i data-lucide="calendar"></i> ${app.date}</div>
                <div class="meta-item"><i data-lucide="map-pin"></i> ${escapeHTML(app.location)}</div>
                <div class="meta-item" style="grid-column: span 2;"><i data-lucide="globe"></i> Platform: ${escapeHTML(app.platform || 'Direct')}</div>
            </div>
            <div class="company-card-footer">
                <span class="ctc-badge">${escapeHTML(app.ctc)}</span>
                <div class="company-card-actions">
                    ${app.status === 'Pending' ? `
                        <button class="rec-apply-btn" id="apply-app-btn-${app.id}">MARK APPLIED</button>
                    ` : `
                        <button class="rec-apply-btn" id="reply-app-btn-${app.id}" style="background:${app.replied ? 'rgba(16,185,129,0.15)' : ''}; color:${app.replied ? 'var(--success)' : ''};">
                            ${app.replied ? 'REPLIED' : 'MARK REPLIED'}
                        </button>
                    `}
                </div>
            </div>
        `;
        parentEl.appendChild(card);

        const deleteBtn = card.querySelector(`#delete-app-btn-${app.id}`);
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteApplication(app.id);
            });
        }

        const applyBtn = card.querySelector(`#apply-app-btn-${app.id}`);
        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                movePendingToApplied(app.id);
            });
        }

        const replyBtn = card.querySelector(`#reply-app-btn-${app.id}`);
        if (replyBtn) {
            replyBtn.addEventListener('click', () => {
                toggleRepliedStatus(app.id);
            });
        }
    };

    if (listApplied.length === 0) {
        colApplied.innerHTML = '<div class="no-goals">No active job applications.</div>';
    } else {
        listApplied.forEach(app => renderCard(app, colApplied));
    }

    if (listPending.length === 0) {
        colPending.innerHTML = '<div class="no-goals">No pending companies.</div>';
    } else {
        listPending.forEach(app => renderCard(app, colPending));
    }

    lucide.createIcons();
    renderRecommendedJobs();
}

function deleteApplication(id) {
    if (confirm("Delete this company application log?")) {
        state.applications = state.applications.filter(a => a.id !== id);
        saveState();
        renderPlacementTracker();
        updateHomeStatistics();
    }
}

function movePendingToApplied(id) {
    const app = state.applications.find(a => a.id === id);
    if (app) {
        app.status = 'Applied';
        app.date = new Date().toISOString().split('T')[0]; // Reset date to today
        saveState();
        renderPlacementTracker();
        updateHomeStatistics();
    }
}

function toggleRepliedStatus(id) {
    const app = state.applications.find(a => a.id === id);
    if (app) {
        app.replied = !app.replied;
        saveState();
        renderPlacementTracker();
    }
}

// Fetch recommended jobs using Gemini API or Offline simulation
let recommendedJobsCache = [
    { name: "Google", role: "Software Engineer - Frontend", ctc: "35 - 55 LPA", location: "Bangalore, India", jd: "Focuses on UI infrastructure, high performance rendering, and web performance. Experience in React/Angular and data structures.", applyUrl: "https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer" },
    { name: "Stripe", role: "Frontend Development Intern", ctc: "25 - 40 LPA equivalent", location: "Remote, Global", jd: "Build beautiful and accessible checkout forms, dashboard interfaces, and developer documentation. Expertise in React and TypeScript.", applyUrl: "https://stripe.com/jobs" },
    { name: "Microsoft", role: "Software Engineer (SDE-1)", ctc: "26 - 32 LPA", location: "Hyderabad, India", jd: "Design, code, and test cloud computing applications. Proficiency in C++, Java, or C# with knowledge of web stacks.", applyUrl: "https://careers.microsoft.com/us/en/search-results" },
    { name: "Meta", role: "Frontend Engineer (UI)", ctc: "40 - 60 LPA", location: "Bangalore, India", jd: "Optimize the user experience for Instagram and Facebook web portals. Strong command of JS frameworks and CSS compilers.", applyUrl: "https://www.metacareers.com/jobs" },
    { name: "Amazon", role: "Software Development Engineer I", ctc: "22 - 30 LPA", location: "Pune, India", jd: "Write robust, maintainable backend and frontend services. Experience with AWS databases, Java, Python, or TypeScript.", applyUrl: "https://www.amazon.jobs" },
    { name: "Netflix", role: "UI Engineer", ctc: "50 - 75 LPA", location: "Remote, US/India", jd: "Develop responsive streaming experiences across browsers and smart TVs. Deep familiarity with raw browser rendering.", applyUrl: "https://jobs.netflix.com" },
    { name: "Uber", role: "Software Engineer 1 - Web", ctc: "24 - 32 LPA", location: "Bangalore, India", jd: "Create seamless mapping interfaces and ride tracking web modules. Proficient in Node.js, React, and maps APIs.", applyUrl: "https://www.uber.com/global/en/careers" },
    { name: "Apple", role: "Front-End Developer - Apple Store", ctc: "30 - 45 LPA", location: "Hyderabad, India", jd: "Craft UI flows for the Apple Online Store. Exceptional attention to detail, visual layout aesthetics, and smooth animations.", applyUrl: "https://jobs.apple.com" }
];

async function fetchRecommendedJobs() {
    const userPromptInput = prompt("Enter a custom prompt/role keywords to fetch job recommendations (e.g. SDE python remote, React Intern Bangalore):", state.targetRole);
    if (userPromptInput === null) return; // User cancelled
    const finalPromptKeywords = userPromptInput.trim() || state.targetRole;

    const btn = document.getElementById('fetchRecommendedJobsBtn');
    btn.innerHTML = `<div class="spinner" style="width:12px;height:12px;border-width:2px;display:inline-block;margin-right:5px;"></div> Fetching...`;
    
    if (state.apiKey) {
        try {
            const prompt = `Based on the candidate's custom search request: "${finalPromptKeywords}", fetch/generate 8 real or highly realistic job openings at leading tech companies. 
Return the output strictly in a JSON object with a "jobs" key containing the array:
{
  "jobs": [
    {
      "name": "Company Name",
      "role": "Job Role title",
      "ctc": "Estimated Salary / package",
      "location": "Job Location",
      "jd": "Brief job requirement summary.",
      "applyUrl": "Genuine careers page URL or official application URL of the company"
    }
  ]
}`;
            const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${state.apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" }
                })
            });

            if (response.ok) {
                const data = await response.json();
                const text = data.choices[0].message.content;
                const parsedObj = JSON.parse(text);
                recommendedJobsCache = parsedObj.jobs || [];
            } else {
                const errText = await response.text();
                let errorDetails = errText;
                try {
                    const errObj = JSON.parse(errText);
                    errorDetails = errObj.error?.message || errText;
                } catch(e) {}
                alert(`Failed to fetch job recommendations from Groq API.\nStatus: ${response.status}\nDetails: ${errorDetails}`);
            }
        } catch (err) {
            console.error("AI Jobs recommendation error: ", err);
            alert("Error fetching job recommendations: " + err.message);
        }
    } else {
        // Just delay 1 second to simulate api fetch
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    btn.innerHTML = `<i data-lucide="wand-2"></i> AI Job Recommendations`;
    lucide.createIcons();
    renderRecommendedJobs();
    alert("AI Recommended jobs refreshed successfully!");
}

function renderRecommendedJobs() {
    const colRecommended = document.getElementById('colRecommendedCompanies');
    colRecommended.innerHTML = '';

    recommendedJobsCache.forEach((job, idx) => {
        const card = document.createElement('div');
        card.className = 'company-card';
        
        // Generate fallback search URL if not provided
        const applyLink = job.applyUrl || `https://www.google.com/search?q=${encodeURIComponent(job.name + ' ' + job.role + ' careers')}`;
        
        card.innerHTML = `
            <div class="company-card-header">
                <div class="company-title-area">
                    <span class="company-name-lbl">${escapeHTML(job.name)}</span>
                    <span class="company-role-lbl">${escapeHTML(job.role)}</span>
                </div>
            </div>
            <p class="sol-theory-text" style="font-size:0.75rem; margin-top:2px;">${escapeHTML(job.jd)}</p>
            <div class="company-meta-grid" style="margin-top:5px;">
                <div class="meta-item"><i data-lucide="map-pin"></i> ${escapeHTML(job.location)}</div>
            </div>
            <div class="company-card-footer" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <span class="ctc-badge">${escapeHTML(job.ctc)}</span>
                <div style="display:flex; gap:6px;">
                    <a href="${escapeHTML(applyLink)}" target="_blank" class="rec-apply-link" style="text-decoration:none;">
                        <i data-lucide="external-link"></i> Apply
                    </a>
                    <button class="rec-apply-btn" id="rec-track-btn-${idx}">Track</button>
                </div>
            </div>
        `;
        colRecommended.appendChild(card);

        const trackBtn = card.querySelector(`#rec-track-btn-${idx}`);
        if (trackBtn) {
            trackBtn.addEventListener('click', () => {
                addRecommendedToTracker(idx);
            });
        }
    });

    lucide.createIcons();
}

function addRecommendedToTracker(index) {
    const job = recommendedJobsCache[index];
    if (job) {
        const platform = prompt("Which platform are you applying through? (e.g. LinkedIn, Indeed, Internshala, Company Website, Referral):", "LinkedIn");
        if (platform === null) return; // User cancelled
        const finalPlatform = platform.trim() || "LinkedIn";

        const newApp = {
            id: Date.now().toString(),
            name: job.name,
            role: job.role,
            ctc: job.ctc,
            location: job.location,
            date: new Date().toISOString().split('T')[0],
            platform: finalPlatform,
            status: 'Pending', // Defaults to Pending
            jd: job.jd,
            replied: false
        };
        state.applications.push(newApp);
        saveState();
        renderPlacementTracker();
        updateHomeStatistics();
        alert(`Added ${job.name} application log as Pending to tracking board.`);
    }
}

// 10. TAB 6: OBJECTIVITY PRACTICE (MCQ, MSQ, TRUE/FALSE RUNNER)
let activeObjSession = null; // Session details

function initObjectivityTab() {
    document.getElementById('startObjSessionBtn').addEventListener('click', startObjectiveSession);
    document.getElementById('pauseSessionBtn').addEventListener('click', pauseObjectiveSession);
    document.getElementById('endSessionBtn').addEventListener('click', endObjectiveSession);
    document.getElementById('submitAnswerBtn').addEventListener('click', submitObjectiveAnswer);
    document.getElementById('nextQuestionBtn').addEventListener('click', loadNextObjectiveQuestion);

    const topicSelect = document.getElementById('objTopicSelect');
    const customGroup = document.getElementById('objCustomTopicGroup');
    topicSelect.addEventListener('change', () => {
        if (topicSelect.value === 'custom') {
            customGroup.classList.remove('hidden');
        } else {
            customGroup.classList.add('hidden');
        }
    });
    
    renderObjectiveHistory();
}

const MOCK_OBJ_QUESTIONS = [
    { type: "mcq", question: "Which of the following scheduling algorithms can lead to starvation?", options: ["First-Come First-Served", "Round Robin", "Shortest Job First (SJF)", "None of the above"], correctOptions: [2], explanation: "Shortest Job First (SJF) scheduling can cause starvation. If a continuous stream of short processes arrives in the queue, longer processes may wait indefinitely." },
    { type: "tf", question: "In a paging memory system, internal fragmentation can occur.", options: ["True", "False"], correctOptions: [0], explanation: "True. Internal fragmentation occurs when the memory allocated to a process is slightly larger than the requested memory. In paging, the last page of a process might not fill the entire frame, leading to fragmentation inside that frame." },
    { type: "msq", question: "Which of the following are ACID properties in Database transactions?", options: ["Durability", "Consistency", "Concurrency", "Isolation"], correctOptions: [0, 1, 3], explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability. Concurrency is not an ACID property (it is handled by Isolation)." }
];

async function startObjectiveSession() {
    let topic = document.getElementById('objTopicSelect').value;
    if (topic === 'custom') {
        const customVal = document.getElementById('objCustomTopicInput').value.trim();
        if (!customVal) {
            alert("Please enter a custom topic.");
            return;
        }
        topic = customVal;
    }
    const count = parseInt(document.getElementById('objQuestionCount').value) || 10;

    let questions = [];

    // Loading indicator
    const btn = document.getElementById('startObjSessionBtn');
    btn.innerHTML = `<div class="spinner" style="width:12px;height:12px;border-width:2px;display:inline-block;margin-right:5px;"></div> Initiating...`;

    if (state.apiKey) {
        try {
            const prompt = `Generate exactly ${count} multiple choice (MCQ), multiple select (MSQ), or True/False (TF) placement interview questions on the topic: "${topic}". 
Return the output strictly in a JSON object with a "questions" key containing the array:
{
  "questions": [
    {
      "type": "mcq" | "msq" | "tf",
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"], // TF should just have ["True", "False"]
      "correctOptions": [index of correct option, e.g. [0] or [1, 2] for MSQ],
      "explanation": "Detailed explanation of why it is correct."
    }
  ]
}`;
            const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${state.apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }],
                    response_format: { type: "json_object" }
                })
            });

            if (response.ok) {
                const data = await response.json();
                const text = data.choices[0].message.content;
                const parsedObj = JSON.parse(text);
                questions = parsedObj.questions || [];
            } else {
                const errText = await response.text();
                let errorDetails = errText;
                try {
                    const errObj = JSON.parse(errText);
                    errorDetails = errObj.error?.message || errText;
                } catch(e) {}
                alert(`Failed to fetch objectivity questions from Groq API.\nStatus: ${response.status}\nDetails: ${errorDetails}`);
            }
        } catch (err) {
            console.error("Objective Session API error: ", err);
            alert("Error initiating objective questions: " + err.message);
        }
    }

    if (questions.length === 0) {
        // Fallback to repeating mock questions
        for (let i = 0; i < count; i++) {
            questions.push(MOCK_OBJ_QUESTIONS[i % MOCK_OBJ_QUESTIONS.length]);
        }
    }

    btn.innerHTML = `<i data-lucide="play"></i> Start Practice Session`;
    lucide.createIcons();

    // Set active session
    activeObjSession = {
        topic,
        questions,
        currentIndex: 0,
        scores: Array(questions.length).fill(null), // null = uncompleted, true = correct, false = incorrect
        secondsElapsed: 0,
        paused: false,
        timerInterval: setInterval(() => {
            if (activeObjSession && !activeObjSession.paused) {
                activeObjSession.secondsElapsed++;
                const mins = Math.floor(activeObjSession.secondsElapsed / 60).toString().padStart(2, '0');
                const secs = (activeObjSession.secondsElapsed % 60).toString().padStart(2, '0');
                document.getElementById('sessionTimerText').textContent = `Time: ${mins}:${secs}`;
            }
        }, 1000)
    };

    // Swap Views
    document.getElementById('objConfigView').classList.add('hidden');
    document.getElementById('objActiveSessionView').classList.remove('hidden');

    document.getElementById('activeSessionTopic').textContent = topic;
    
    // Draw indicators
    const indicators = document.getElementById('quizIndicators');
    indicators.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const block = document.createElement('div');
        block.className = 'indicator-block';
        block.id = `obj-ind-${i}`;
        indicators.appendChild(block);
    }

    loadObjectiveQuestion();
}

function loadObjectiveQuestion() {
    const q = activeObjSession.questions[activeObjSession.currentIndex];
    
    // Update progress indicator
    document.querySelectorAll('.indicator-block').forEach((el, idx) => {
        el.classList.remove('active');
        if (idx === activeObjSession.currentIndex) el.classList.add('active');
    });

    document.getElementById('questionTypeBadge').textContent = q.type.toUpperCase();
    document.getElementById('questionTextDisplay').textContent = q.question;
    document.getElementById('questionCounterText').textContent = `Question ${activeObjSession.currentIndex + 1} of ${activeObjSession.questions.length}`;

    // Options list
    const optionsContainer = document.getElementById('optionsDisplayContainer');
    optionsContainer.innerHTML = '';

    q.options.forEach((opt, idx) => {
        const item = document.createElement('div');
        item.className = 'option-item';
        item.id = `opt-item-${idx}`;
        item.innerHTML = `
            <div class="option-checkbox-indicator">
                <i data-lucide="check"></i>
            </div>
            <span>${escapeHTML(opt)}</span>
        `;
        
        item.addEventListener('click', () => {
            if (item.classList.contains('correct') || item.classList.contains('incorrect-selected')) return; // locked after submit

            if (q.type === 'mcq' || q.type === 'tf') {
                optionsContainer.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
                item.classList.add('selected');
            } else { // MSQ
                item.classList.toggle('selected');
            }
        });
        optionsContainer.appendChild(item);
    });

    // Reset controls & feedback panels
    document.getElementById('explanationBox').classList.add('hidden');
    document.getElementById('submitAnswerBtn').classList.remove('hidden');
    document.getElementById('nextQuestionBtn').classList.add('hidden');

    lucide.createIcons();
}

function submitObjectiveAnswer() {
    const q = activeObjSession.questions[activeObjSession.currentIndex];
    const optionsContainer = document.getElementById('optionsDisplayContainer');
    const selected = [];

    optionsContainer.querySelectorAll('.option-item').forEach((item, idx) => {
        if (item.classList.contains('selected')) {
            selected.push(idx);
        }
    });

    if (selected.length === 0) {
        alert("Please select at least one option.");
        return;
    }

    // Evaluate
    const correctOpts = q.correctOptions;
    
    // Sort array elements to compare equality
    const sortedSelected = [...selected].sort();
    const sortedCorrect = [...correctOpts].sort();
    const isCorrect = JSON.stringify(sortedSelected) === JSON.stringify(sortedCorrect);

    activeObjSession.scores[activeObjSession.currentIndex] = isCorrect;

    // Show visual feedback classes on options
    optionsContainer.querySelectorAll('.option-item').forEach((item, idx) => {
        item.classList.remove('selected');
        
        if (correctOpts.includes(idx)) {
            item.classList.add('correct');
        } else if (selected.includes(idx)) {
            item.classList.add('incorrect-selected');
        }
    });

    // Update indicator block color
    const block = document.getElementById(`obj-ind-${activeObjSession.currentIndex}`);
    if (block) {
        block.className = `indicator-block ${isCorrect ? 'correct' : 'incorrect'}`;
    }

    // Display Explanation
    const explanationBox = document.getElementById('explanationBox');
    document.getElementById('explanationText').textContent = q.explanation;
    explanationBox.classList.remove('hidden');

    // Toggle footer actions
    document.getElementById('submitAnswerBtn').classList.add('hidden');
    document.getElementById('nextQuestionBtn').classList.remove('hidden');
}

function loadNextObjectiveQuestion() {
    activeObjSession.currentIndex++;

    if (activeObjSession.currentIndex < activeObjSession.questions.length) {
        loadObjectiveQuestion();
    } else {
        // Finished entire quiz session
        clearInterval(activeObjSession.timerInterval);
        
        const correctCount = activeObjSession.scores.filter(s => s === true).length;
        const accuracy = Math.round((correctCount / activeObjSession.questions.length) * 100);
        const scoreStr = `${correctCount} / ${activeObjSession.questions.length}`;

        // Save session log
        const log = {
            date: new Date().toLocaleDateString([], { dateStyle: 'short' }),
            topic: activeObjSession.topic,
            score: scoreStr,
            accuracy: `${accuracy}%`
        };

        state.objHistory.unshift(log);
        saveState();

        alert(`Session Completed!\nScore: ${scoreStr}\nAccuracy: ${accuracy}%`);
        endObjectiveSession();
    }
}

function pauseObjectiveSession() {
    if (!activeObjSession) return;
    activeObjSession.paused = !activeObjSession.paused;
    
    const btn = document.getElementById('pauseSessionBtn');
    btn.textContent = activeObjSession.paused ? "Resume" : "Pause";
}

function endObjectiveSession() {
    if (activeObjSession) {
        clearInterval(activeObjSession.timerInterval);
        activeObjSession = null;
    }

    document.getElementById('objActiveSessionView').classList.add('hidden');
    document.getElementById('objConfigView').classList.remove('hidden');
    renderObjectiveHistory();
}

function renderObjectiveHistory() {
    const tbody = document.getElementById('objSessionHistoryBody');
    
    if (state.objHistory.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="no-history-placeholder">No test sessions completed yet.</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    state.objHistory.forEach(log => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${log.date}</td>
            <td>${escapeHTML(log.topic)}</td>
            <td style="color:var(--accent); font-weight:700;">${log.score}</td>
            <td>${log.accuracy}</td>
        `;
        tbody.appendChild(row);
    });
}

// 11. TAB 7: WAKE UP (ARITHMETIC Timer, Math GENERATOR)
let activeMathSession = null;

function initWakeUpTab() {
    // Session duration option buttons
    const durBtns = document.querySelectorAll('.duration-buttons button');
    const customDur = document.getElementById('customDurationInput');

    durBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            durBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (btn.getAttribute('data-duration') === 'custom') {
                customDur.classList.remove('hidden');
            } else {
                customDur.classList.add('hidden');
            }
        });
    });

    document.getElementById('startWakeupSessionBtn').addEventListener('click', startMathSession);
    document.getElementById('submitMathBtn').addEventListener('click', submitMathAnswer);
    document.getElementById('mathAnswerInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') submitMathAnswer();
    });
    
    document.getElementById('pauseMathBtn').addEventListener('click', pauseMathSession);
    document.getElementById('resumeMathBtn').addEventListener('click', resumeMathSession);
    document.getElementById('endMathBtn').addEventListener('click', endMathSession);

    renderWakeupHistory();
}

function startMathSession() {
    // Resolve Session Time duration
    const activeBtn = document.querySelector('.duration-buttons button.active');
    const type = activeBtn.getAttribute('data-duration');
    let seconds = 60;
    
    if (type === 'custom') {
        seconds = parseInt(document.getElementById('customDurationInput').value) || 60;
    } else {
        seconds = parseInt(type) || 60;
    }

    // Resolve Operations checklists
    const includeAdd = document.getElementById('opAdd').checked;
    const includeSub = document.getElementById('opSub').checked;
    const includeMul = document.getElementById('opMul').checked;
    const includeDiv = document.getElementById('opDiv').checked;

    const activeOps = [];
    if (includeAdd) activeOps.push('add');
    if (includeSub) activeOps.push('sub');
    if (includeMul) activeOps.push('mul');
    if (includeDiv) activeOps.push('div');

    if (activeOps.length === 0) {
        alert("Please select at least one arithmetic operation to run the session.");
        return;
    }

    activeMathSession = {
        secondsLeft: seconds,
        initialSeconds: seconds,
        operations: activeOps,
        correctCount: 0,
        incorrectCount: 0,
        currentAnswer: 0,
        paused: false,
        timerInterval: setInterval(() => {
            if (activeMathSession && !activeMathSession.paused) {
                activeMathSession.secondsLeft--;
                
                // Redraw Timer widget
                const mins = Math.floor(activeMathSession.secondsLeft / 60).toString().padStart(2, '0');
                const secs = (activeMathSession.secondsLeft % 60).toString().padStart(2, '0');
                document.getElementById('mathTimerDisplay').textContent = `${mins}:${secs}`;

                if (activeMathSession.secondsLeft <= 0) {
                    completeMathSession();
                }
            }
        }, 1000)
    };

    // UI swap
    document.getElementById('mathCorrectVal').textContent = '0';
    document.getElementById('mathIncorrectVal').textContent = '0';
    
    document.getElementById('wakeupConfigView').classList.add('hidden');
    document.getElementById('wakeupActiveSessionView').classList.remove('hidden');
    document.getElementById('gamePausedOverlay').classList.add('hidden');

    generateMathProblem();
}

function generateMathProblem() {
    const session = activeMathSession;
    const op = session.operations[Math.floor(Math.random() * session.operations.length)];
    
    let a, b, answer, expressionText;

    if (op === 'add') {
        a = Math.floor(Math.random() * 800) + 100; // 3-digit sum
        b = Math.floor(Math.random() * 800) + 100;
        answer = a + b;
        expressionText = `${a} + ${b}`;
    } else if (op === 'sub') {
        a = Math.floor(Math.random() * 800) + 100; // 3-digit sub
        b = Math.floor(Math.random() * (a - 100)) + 100; // ensures a > b and answer is positive
        answer = a - b;
        expressionText = `${a} - ${b}`;
    } else if (op === 'mul') {
        a = Math.floor(Math.random() * 90) + 10; // 2-digit multiply
        b = Math.floor(Math.random() * 90) + 10;
        answer = a * b;
        expressionText = `${a} × ${b}`;
    } else if (op === 'div') {
        b = Math.floor(Math.random() * 12) + 2; // division
        answer = Math.floor(Math.random() * 15) + 3;
        a = b * answer; // ensures clean division
        expressionText = `${a} ÷ ${b}`;
    }

    session.currentAnswer = answer;
    
    const display = document.getElementById('mathExpressionDisplay');
    display.textContent = expressionText;

    const input = document.getElementById('mathAnswerInput');
    input.value = '';
    input.focus();
}

function submitMathAnswer() {
    if (!activeMathSession || activeMathSession.paused) return;

    const input = document.getElementById('mathAnswerInput');
    const userVal = parseInt(input.value);

    if (isNaN(userVal)) return;

    const activeView = document.getElementById('wakeupActiveSessionView');
    const problemBox = document.getElementById('mathProblemBox');

    if (userVal === activeMathSession.currentAnswer) {
        // Correct
        activeMathSession.correctCount++;
        document.getElementById('mathCorrectVal').textContent = activeMathSession.correctCount;
        
        // Flash correct animation green
        activeView.classList.remove('flash-correct');
        void activeView.offsetWidth; // trigger reflow
        activeView.classList.add('flash-correct');
        
        generateMathProblem();
    } else {
        // Incorrect
        activeMathSession.incorrectCount++;
        document.getElementById('mathIncorrectVal').textContent = activeMathSession.incorrectCount;
        
        // Shake animation
        problemBox.classList.remove('shake');
        void problemBox.offsetWidth; // trigger reflow
        problemBox.classList.add('shake');
        
        input.value = '';
        input.focus();
    }
}

function pauseMathSession() {
    if (!activeMathSession) return;
    activeMathSession.paused = true;
    document.getElementById('gamePausedOverlay').classList.remove('hidden');
}

function resumeMathSession() {
    if (!activeMathSession) return;
    activeMathSession.paused = false;
    document.getElementById('gamePausedOverlay').classList.add('hidden');
    document.getElementById('mathAnswerInput').focus();
}

function completeMathSession() {
    clearInterval(activeMathSession.timerInterval);

    const total = activeMathSession.correctCount + activeMathSession.incorrectCount;
    const finalScore = activeMathSession.correctCount * 10 - activeMathSession.incorrectCount * 2;
    
    // Log Row
    const durationMinStr = `${Math.floor(activeMathSession.initialSeconds / 60)}m ${activeMathSession.initialSeconds % 60}s`;
    
    const log = {
        date: new Date().toLocaleDateString([], { dateStyle: 'short' }),
        duration: durationMinStr,
        correct: activeMathSession.correctCount,
        score: finalScore
    };

    state.wakeupHistory.unshift(log);
    saveState();

    alert(`Session Time Up!\nCorrect Answers: ${activeMathSession.correctCount}\nScore: ${finalScore}`);
    endMathSession();
}

function endMathSession() {
    if (activeMathSession) {
        clearInterval(activeMathSession.timerInterval);
        activeMathSession = null;
    }

    document.getElementById('wakeupActiveSessionView').classList.add('hidden');
    document.getElementById('wakeupConfigView').classList.remove('hidden');
    renderWakeupHistory();
}

function renderWakeupHistory() {
    const tbody = document.getElementById('wakeupScoreboardBody');
    
    if (state.wakeupHistory.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="no-history-placeholder">No wake-up sessions completed yet.</td></tr>';
        return;
    }

    tbody.innerHTML = '';
    state.wakeupHistory.forEach(log => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${log.date}</td>
            <td>${log.duration}</td>
            <td>${log.correct}</td>
            <td style="color:var(--accent); font-weight:700;">${log.score}</td>
        `;
        tbody.appendChild(row);
    });
}

// 12. UTILITY HELPER FUNCTIONS
function escapeHTML(str) {
    if (!str) return '';
    return str.toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
