export type Book = {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  genre2?: string;
  rating: number;
  totalCopies: number;
  availableCopies: number;
  shelfLocation: string;
  section: string;
  description: string;
  coverColor: string;
  coverText: string;
  published: number;
  pages: number;
  tags: string[];
};

export const BOOKS: Book[] = [
  {
    id: 1,
    title: "Introduction to Programming",
    author: "John Doe",
    isbn: "978-1234567890",
    genre: "Computer Science",
    rating: 4,
    totalCopies: 5,
    availableCopies: 3,
    shelfLocation: "B3",
    section: "Science & Technology",
    description: "A comprehensive guide to programming fundamentals covering variables, loops, functions, and object-oriented concepts. Perfect for beginners starting their coding journey.",
    coverColor: "#3b82f6",
    coverText: "IP",
    published: 2022,
    pages: 450,
    tags: ["programming", "beginner", "python", "coding"],
  },
  {
    id: 2,
    title: "World History Essentials",
    author: "Jane Smith",
    isbn: "978-0987654321",
    genre: "History",
    rating: 5,
    totalCopies: 3,
    availableCopies: 1,
    shelfLocation: "A1",
    section: "Humanities",
    description: "An essential overview of world history from ancient civilizations to modern times, exploring the key events, figures, and movements that shaped our world.",
    coverColor: "#dc2626",
    coverText: "WH",
    published: 2020,
    pages: 620,
    tags: ["history", "world", "civilization", "social studies"],
  },
  {
    id: 3,
    title: "Advanced Mathematics",
    author: "Dr. Alan Turing",
    isbn: "978-1122334455",
    genre: "Mathematics",
    rating: 4,
    totalCopies: 4,
    availableCopies: 0,
    shelfLocation: "C2",
    section: "Science & Technology",
    description: "Covers advanced topics in calculus, linear algebra, and differential equations with practical applications in engineering and physics.",
    coverColor: "#7c3aed",
    coverText: "AM",
    published: 2021,
    pages: 580,
    tags: ["mathematics", "calculus", "algebra", "advanced"],
  },
  {
    id: 4,
    title: "The Art of Literature",
    author: "Maria Gonzalez",
    isbn: "978-2233445566",
    genre: "Literature",
    rating: 5,
    totalCopies: 6,
    availableCopies: 4,
    shelfLocation: "A3",
    section: "Arts & Literature",
    description: "A deep exploration of literary analysis, covering major works from Shakespeare to modern authors, with techniques for critical reading and writing.",
    coverColor: "#059669",
    coverText: "AL",
    published: 2019,
    pages: 390,
    tags: ["literature", "english", "analysis", "writing"],
  },
  {
    id: 5,
    title: "Physics: The Universe Explained",
    author: "Prof. Neil Chang",
    isbn: "978-3344556677",
    genre: "Physics",
    genre2: "Science",
    rating: 5,
    totalCopies: 3,
    availableCopies: 2,
    shelfLocation: "C1",
    section: "Science & Technology",
    description: "From quantum mechanics to relativity, this book covers the fundamental laws of the universe in an accessible and engaging way.",
    coverColor: "#0891b2",
    coverText: "PH",
    published: 2023,
    pages: 510,
    tags: ["physics", "science", "quantum", "relativity", "universe"],
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    author: "Thomas Lee",
    isbn: "978-4455667788",
    genre: "Computer Science",
    rating: 5,
    totalCopies: 7,
    availableCopies: 2,
    shelfLocation: "B4",
    section: "Science & Technology",
    description: "Complete guide to data structures including arrays, trees, graphs, and algorithms covering sorting, searching, and dynamic programming.",
    coverColor: "#1d4ed8",
    coverText: "DS",
    published: 2021,
    pages: 670,
    tags: ["programming", "algorithms", "data structures", "coding", "computer science"],
  },
  {
    id: 7,
    title: "Chemistry: Molecular World",
    author: "Dr. Sarah Kim",
    isbn: "978-5566778899",
    genre: "Chemistry",
    genre2: "Science",
    rating: 4,
    totalCopies: 4,
    availableCopies: 3,
    shelfLocation: "C3",
    section: "Science & Technology",
    description: "Explores the molecular world from atomic structure and chemical bonding to organic chemistry and biochemistry fundamentals.",
    coverColor: "#d97706",
    coverText: "CH",
    published: 2020,
    pages: 480,
    tags: ["chemistry", "science", "molecules", "periodic table"],
  },
  {
    id: 8,
    title: "Philosophy for the Modern Mind",
    author: "Dr. Plato Jr.",
    isbn: "978-6677889900",
    genre: "Philosophy",
    rating: 4,
    totalCopies: 3,
    availableCopies: 3,
    shelfLocation: "D1",
    section: "Humanities",
    description: "An introduction to the great philosophical traditions — Socratic method, existentialism, ethics, and logic — tailored for modern readers.",
    coverColor: "#4f46e5",
    coverText: "PH",
    published: 2018,
    pages: 360,
    tags: ["philosophy", "ethics", "logic", "socrates"],
  },
  {
    id: 9,
    title: "Ecology & Environmental Science",
    author: "Maya Green",
    isbn: "978-7788990011",
    genre: "Science",
    rating: 4,
    totalCopies: 5,
    availableCopies: 4,
    shelfLocation: "C4",
    section: "Science & Technology",
    description: "Covers ecosystems, biodiversity, climate change, and sustainable environmental practices with field study examples.",
    coverColor: "#16a34a",
    coverText: "EC",
    published: 2022,
    pages: 420,
    tags: ["ecology", "environment", "biology", "climate", "science"],
  },
  {
    id: 10,
    title: "Economics 101",
    author: "Prof. Adam Wells",
    isbn: "978-8899001122",
    genre: "Economics",
    rating: 3,
    totalCopies: 4,
    availableCopies: 1,
    shelfLocation: "E2",
    section: "Social Sciences",
    description: "A complete introduction to microeconomics and macroeconomics, market forces, fiscal policy, and global trade.",
    coverColor: "#ca8a04",
    coverText: "EC",
    published: 2021,
    pages: 530,
    tags: ["economics", "business", "market", "finance"],
  },
  {
    id: 11,
    title: "Human Biology",
    author: "Dr. Claire Bones",
    isbn: "978-9900112233",
    genre: "Biology",
    genre2: "Science",
    rating: 5,
    totalCopies: 6,
    availableCopies: 5,
    shelfLocation: "C5",
    section: "Science & Technology",
    description: "Comprehensive study of human anatomy, physiology, genetics, and the body's major organ systems with detailed diagrams.",
    coverColor: "#e11d48",
    coverText: "HB",
    published: 2023,
    pages: 700,
    tags: ["biology", "anatomy", "science", "health", "physiology"],
  },
  {
    id: 12,
    title: "Creative Writing Masterclass",
    author: "Emily Parks",
    isbn: "978-0011223344",
    genre: "Literature",
    rating: 4,
    totalCopies: 3,
    availableCopies: 2,
    shelfLocation: "A4",
    section: "Arts & Literature",
    description: "Learn the craft of storytelling, character development, dialogue, and narrative structure from an award-winning author.",
    coverColor: "#db2777",
    coverText: "CW",
    published: 2020,
    pages: 310,
    tags: ["writing", "creative", "fiction", "literature", "storytelling"],
  },
  {
    id: 13,
    title: "Geography of Our World",
    author: "Prof. James Atlas",
    isbn: "978-1122000033",
    genre: "Geography",
    rating: 3,
    totalCopies: 4,
    availableCopies: 2,
    shelfLocation: "A2",
    section: "Humanities",
    description: "Explores physical and human geography including landforms, climate zones, populations, and geopolitical regions across all continents.",
    coverColor: "#0369a1",
    coverText: "GG",
    published: 2019,
    pages: 490,
    tags: ["geography", "maps", "earth", "countries", "social studies"],
  },
  {
    id: 14,
    title: "Artificial Intelligence Basics",
    author: "Dr. Ava Robotica",
    isbn: "978-2233000044",
    genre: "Computer Science",
    rating: 5,
    totalCopies: 5,
    availableCopies: 0,
    shelfLocation: "B5",
    section: "Science & Technology",
    description: "Entry-level introduction to AI concepts including machine learning, neural networks, natural language processing, and ethical AI.",
    coverColor: "#6d28d9",
    coverText: "AI",
    published: 2024,
    pages: 420,
    tags: ["artificial intelligence", "AI", "machine learning", "neural networks", "programming"],
  },
  {
    id: 15,
    title: "Psychology and Human Behavior",
    author: "Dr. Sigmund Park",
    isbn: "978-3344000055",
    genre: "Psychology",
    rating: 4,
    totalCopies: 5,
    availableCopies: 3,
    shelfLocation: "D2",
    section: "Social Sciences",
    description: "Foundational psychology covering perception, cognition, emotion, development, and social behavior with real-world case studies.",
    coverColor: "#0f766e",
    coverText: "PS",
    published: 2022,
    pages: 560,
    tags: ["psychology", "behavior", "mental health", "social sciences", "mind"],
  },
  {
    id: 16,
    title: "Music Theory & Composition",
    author: "Mozart Jr.",
    isbn: "978-4455000066",
    genre: "Arts",
    rating: 4,
    totalCopies: 2,
    availableCopies: 2,
    shelfLocation: "F1",
    section: "Arts & Literature",
    description: "A guide to understanding music theory, composition techniques, harmony, and arranging for both classical and contemporary music.",
    coverColor: "#b45309",
    coverText: "MT",
    published: 2021,
    pages: 340,
    tags: ["music", "arts", "theory", "composition", "harmony"],
  },
  {
    id: 17,
    title: "Political Science Today",
    author: "Prof. Elaine Voter",
    isbn: "978-5566000077",
    genre: "Political Science",
    rating: 3,
    totalCopies: 3,
    availableCopies: 2,
    shelfLocation: "E1",
    section: "Social Sciences",
    description: "Examines political systems, theories of governance, international relations, and the role of citizens in modern democracies.",
    coverColor: "#1e3a8a",
    coverText: "PS",
    published: 2023,
    pages: 520,
    tags: ["politics", "government", "democracy", "social sciences"],
  },
  {
    id: 18,
    title: "Statistics & Probability",
    author: "Dr. Random Chance",
    isbn: "978-6677000088",
    genre: "Mathematics",
    rating: 4,
    totalCopies: 4,
    availableCopies: 1,
    shelfLocation: "C6",
    section: "Science & Technology",
    description: "Covers descriptive and inferential statistics, probability theory, distributions, hypothesis testing, and data analysis methods.",
    coverColor: "#9333ea",
    coverText: "SP",
    published: 2020,
    pages: 470,
    tags: ["statistics", "mathematics", "probability", "data", "analysis"],
  },
];

export const GENRES = [...new Set(BOOKS.map((b) => b.genre))].sort();
export const SECTIONS = [...new Set(BOOKS.map((b) => b.section))].sort();

export function searchBooks(query: string): Book[] {
  const q = query.toLowerCase();
  return BOOKS.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q) ||
      b.tags.some((t) => t.includes(q)) ||
      b.shelfLocation.toLowerCase().includes(q) ||
      b.section.toLowerCase().includes(q)
  );
}

export type User = {
  id: number;
  name: string;
  email: string;
  role: "student" | "admin" | "staff";
  studentId?: string;
  joinDate: string;
  borrowedCount: number;
  status: "active" | "suspended";
};

export const USERS: User[] = [
  { id: 1, name: "Maria Santos", email: "maria@school.edu", role: "student", studentId: "STU-2024-001", joinDate: "2024-08-15", borrowedCount: 5, status: "active" },
  { id: 2, name: "Juan Cruz", email: "juan@school.edu", role: "student", studentId: "STU-2024-002", joinDate: "2024-08-15", borrowedCount: 2, status: "active" },
  { id: 3, name: "Lena Reyes", email: "lena@school.edu", role: "student", studentId: "STU-2024-003", joinDate: "2024-09-01", borrowedCount: 8, status: "active" },
  { id: 4, name: "Admin User", email: "admin@library.edu", role: "admin", joinDate: "2023-01-01", borrowedCount: 0, status: "active" },
  { id: 5, name: "Carlo Librarian", email: "carlo@library.edu", role: "staff", joinDate: "2023-06-01", borrowedCount: 0, status: "active" },
  { id: 6, name: "Ana Torres", email: "ana@school.edu", role: "student", studentId: "STU-2024-004", joinDate: "2024-08-20", borrowedCount: 3, status: "active" },
  { id: 7, name: "Ben Garcia", email: "ben@school.edu", role: "student", studentId: "STU-2024-005", joinDate: "2024-09-05", borrowedCount: 1, status: "suspended" },
];

export type BorrowRecord = {
  id: number;
  bookId: number;
  bookTitle: string;
  userId: number;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: "active" | "returned" | "overdue";
  fine?: number;
};

export const BORROW_RECORDS: BorrowRecord[] = [
  { id: 1, bookId: 1, bookTitle: "Introduction to Programming", userId: 1, borrowDate: "2026-02-20", dueDate: "2026-03-06", status: "overdue", fine: 40 },
  { id: 2, bookId: 6, bookTitle: "Data Structures & Algorithms", userId: 1, borrowDate: "2026-03-01", dueDate: "2026-03-15", status: "active" },
  { id: 3, bookId: 14, bookTitle: "Artificial Intelligence Basics", userId: 1, borrowDate: "2026-02-10", dueDate: "2026-02-24", returnDate: "2026-02-22", status: "returned" },
  { id: 4, bookId: 3, bookTitle: "Advanced Mathematics", userId: 2, borrowDate: "2026-02-28", dueDate: "2026-03-13", status: "active" },
  { id: 5, bookId: 10, bookTitle: "Economics 101", userId: 3, borrowDate: "2026-03-05", dueDate: "2026-03-19", status: "active" },
  { id: 6, bookId: 2, bookTitle: "World History Essentials", userId: 3, borrowDate: "2026-01-15", dueDate: "2026-01-29", returnDate: "2026-01-27", status: "returned" },
];

export type Reservation = {
  id: number;
  bookId: number;
  bookTitle: string;
  userId: number;
  reservedDate: string;
  expiryDate: string;
  queuePosition: number;
  status: "pending" | "ready" | "expired" | "cancelled";
};

export const RESERVATIONS: Reservation[] = [
  { id: 1, bookId: 3, bookTitle: "Advanced Mathematics", userId: 1, reservedDate: "2026-03-08", expiryDate: "2026-03-22", queuePosition: 1, status: "ready" },
  { id: 2, bookId: 14, bookTitle: "Artificial Intelligence Basics", userId: 1, reservedDate: "2026-03-09", expiryDate: "2026-03-23", queuePosition: 2, status: "pending" },
  { id: 3, bookId: 18, bookTitle: "Statistics & Probability", userId: 1, reservedDate: "2026-03-10", expiryDate: "2026-03-24", queuePosition: 1, status: "pending" },
];

export const FAVORITE_BOOK_IDS = [5, 9, 11, 14, 16];
