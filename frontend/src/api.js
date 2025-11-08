import axios from "axios";

const USER_API_URL = "http://localhost:9096/api/users";
const QUIZ_API_URL = "http://localhost:9096/api/quizzes";

/* ---------------- MOCK USERS (for local testing) ---------------- */
const mockUsers = [
  {
    id: "1",
    fullName: "Creator User",
    email: "creator@example.com",
    password: "creator123",
    role: "creator",
  },
  {
    id: "2",
    fullName: "Participant User",
    email: "participant@example.com",
    password: "participant123",
    role: "participant",
  },
];

/* ---------------- USER APIs ---------------- */

// Signup
export async function signup(data) {
  try {
    const res = await axios.post(`${USER_API_URL}/signup`, data);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend signup unavailable, using mock data.");
    // mock behavior: add to mockUsers
    const newUser = {
      id: String(mockUsers.length + 1),
      ...data,
      role: "participant",
    };
    mockUsers.push(newUser);
    return newUser;
  }
}

// Login
export async function login(data) {
  try {
    const res = await axios.post(`${USER_API_URL}/login`, data);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend login unavailable, using mock users.");
    const found = mockUsers.find(
      (u) => u.email === data.email && u.password === data.password
    );
    return found || {};
  }
}

// Get all users
export async function getAllUsers() {
  try {
    const res = await axios.get(`${USER_API_URL}/all`);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock users.");
    return mockUsers.map(({ password, ...safe }) => safe);
  }
}

/* ---------------- QUIZ APIs ---------------- */

// Create Quiz
export async function createQuiz(data) {
  try {
    const res = await axios.post(QUIZ_API_URL, data);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock quiz.");
    return { id: Date.now(), ...data };
  }
}

// Get all quizzes
export async function getAllQuizzes() {
  try {
    const res = await axios.get(QUIZ_API_URL);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock quizzes.");
    return [
      {
        id: 1,
        title: "Sample Quiz 1",
        domain: "General",
        creator: "creator@example.com",
      },
    ];
  }
}

// Get quizzes created by current user
export async function getMyQuizzes(username) {
  try {
    const res = await axios.get(`${QUIZ_API_URL}/myquizzes/${username}`);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock data.");
    return [
      {
        id: 1,
        title: "My Local Quiz",
        domain: "Testing",
        creator: username,
      },
    ];
  }
}

// Delete quiz
export async function deleteQuiz(quizId) {
  try {
    await axios.delete(`${QUIZ_API_URL}/${quizId}`);
  } catch (err) {
    console.warn("⚠️ Mock delete:", quizId);
  }
}

// Get one quiz (with questions)
export async function getQuizById(id) {
  try {
    const res = await axios.get(`${QUIZ_API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock quiz data.");
    return {
      id,
      title: "Mock Quiz",
      questions: [
        { q: "2 + 2 = ?", options: ["3", "4", "5"], answer: "4" },
      ],
    };
  }
}

// Get quizzes by domain
export async function getQuizzesByDomain(domain) {
  try {
    const res = await axios.get(`${QUIZ_API_URL}/domain/${domain}`);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock domain quizzes.");
    return [
      {
        id: 1,
        title: `${domain} Basics`,
        domain,
        creator: "creator@example.com",
      },
    ];
  }
}

// Submit quiz answers
export async function submitQuiz(id, submission) {
  try {
    const res = await axios.post(`${QUIZ_API_URL}/${id}/submit`, submission);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, mocking submission result.");
    return { score: 1, total: 1 };
  }
}

// Get results of logged-in user
export async function getMyResults(username) {
  try {
    const res = await axios.get(`${QUIZ_API_URL}/results/user/${username}`);
    return res.data;
  } catch (err) {
    console.warn("⚠️ Backend unavailable, returning mock results.");
    return [
      {
        quizTitle: "Sample Quiz 1",
        score: 8,
        total: 10,
        user: username,
      },
    ];
  }
}
