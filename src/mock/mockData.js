export const CATEGORIES = [
  "News",
  "Education",
  "Gaming",
  "Life",
  "Wellness",
  "Others"
];

// Placeholder image (small base64 gray square)
const PLACEHOLDER_IMG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIABAMAAAAt7197AAAAGFBMVEUAAADAwMDAwMDAwMDAwMDAwMDAwMDAwMDA9K69AAAAB3RSTlMAAAAAAAAAY7m97wAAAIlJREFUeJztwQEBAAAAgiD/r25IQAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIcBBSA`AQSJAAAAAElFTkSuQmCC";

export const INITIAL_POSTS = [
  {
    id: 1,
    author: "PostPal Admin",
    content: "Welcome to PostPal! This is the upgraded 16-bit realm of bulletins. Use news, education, and gaming categories to sort your thoughts.",
    topic: "News",
    isAnonymous: false,
    isAdmin: true,
    tags: ["welcome", "admin"],
    likes: 150,
    status: "APPROVED",
    imageDataUrl: null,
    createdAt: "2024-02-25T10:00:00Z"
  },
  {
    id: 2,
    author: "ProGamer99",
    content: "Just finished the final boss in Pixel Quest. What an adventure!",
    topic: "Gaming",
    isAnonymous: false,
    isAdmin: false,
    tags: ["gaming", "win"],
    likes: 42,
    status: "APPROVED",
    imageDataUrl: null,
    createdAt: "2024-02-25T11:30:00Z"
  },
  {
    id: 3,
    author: "Anonymous",
    content: "Does anyone know a good yoga routine for 8-bit characters?",
    topic: "Wellness",
    isAnonymous: true,
    isAdmin: false,
    tags: ["yoga", "health"],
    likes: 12,
    status: "APPROVED",
    imageDataUrl: null,
    createdAt: "2024-02-25T12:00:00Z"
  },
  {
    id: 4,
    author: "Scholar",
    content: "Learning React is like learning a new magic system. The documentation is the spellbook.",
    topic: "Education",
    isAnonymous: false,
    isAdmin: false,
    tags: ["coding", "react"],
    likes: 85,
    status: "APPROVED",
    imageDataUrl: null,
    createdAt: "2024-02-25T09:00:00Z"
  }
];

export const INITIAL_REPORTS = [];
