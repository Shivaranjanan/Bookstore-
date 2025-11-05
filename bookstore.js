// bookstore.js
const axios = require("axios");

// Base URL (example placeholder API — replace with your actual API)
const BASE_URL = "https://example.com/api/books";

// ---------------------------------------------
// Task 1: Get the book list available in the shop
// ---------------------------------------------
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}`);
    console.log("📚 Book List:");
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching all books:", error.message);
  }
}

// ---------------------------------------------
// Task 2: Get the books based on ISBN
// ---------------------------------------------
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    console.log(`🔍 Book Details for ISBN ${isbn}:`);
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching book by ISBN:", error.message);
  }
}

// ---------------------------------------------
// Task 3: Get all books by Author
// ---------------------------------------------
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    console.log(`📖 Books by Author: ${author}`);
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching books by author:", error.message);
  }
}

// ---------------------------------------------
// Task 4: Get all books based on Title
// ---------------------------------------------
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${title}`);
    console.log(`📘 Books with Title: ${title}`);
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching books by title:", error.message);
  }
}

// ---------------------------------------------
// Task 5: Get book Review
// ---------------------------------------------
async function getBookReview(isbn) {
  try {
    const response = await axios.get(`${BASE_URL}/reviews/${isbn}`);
    console.log(`⭐ Reviews for ISBN ${isbn}:`);
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching book review:", error.message);
  }
}

// ---------------------------------------------
// Task 6: Register New user
// ---------------------------------------------
async function registerUser(username, password) {
  try {
    const response = await axios.post(`https://example.com/api/register`, {
      username,
      password,
    });
    console.log("✅ User Registered:", response.data);
  } catch (error) {
    console.error("Error registering user:", error.message);
  }
}

// ---------------------------------------------
// Task 7: Login as a Registered user
// ---------------------------------------------
async function loginUser(username, password) {
  try {
    const response = await axios.post(`https://example.com/api/login`, {
      username,
      password,
    });
    console.log("🔑 Login Successful:", response.data);
  } catch (error) {
    console.error("Error logging in:", error.message);
  }
}

// ---------------------------------------------
// Task 8: Add/Modify a book review
// ---------------------------------------------
async function addOrModifyReview(isbn, review, username) {
  try {
    const response = await axios.put(`${BASE_URL}/review/${isbn}`, {
      username,
      review,
    });
    console.log("📝 Review added/updated successfully:", response.data);
  } catch (error) {
    console.error("Error adding/modifying review:", error.message);
  }
}

// ---------------------------------------------
// Task 9: Delete book review added by that user
// ---------------------------------------------
async function deleteReview(isbn, username) {
  try {
    const response = await axios.delete(`${BASE_URL}/review/${isbn}`, {
      data: { username },
    });
    console.log("🗑️ Review deleted successfully:", response.data);
  } catch (error) {
    console.error("Error deleting review:", error.message);
  }
}

// ===================================================
// 4 Methods with async/await or Promises (Tasks 10–13)
// ===================================================

// Task 10: Get all books – Using async callback function
function getAllBooksAsync(callback) {
  axios
    .get(`${BASE_URL}`)
    .then((res) => callback(null, res.data))
    .catch((err) => callback(err));
}

// Task 11: Search by ISBN – Using Promises
function searchByISBN(isbn) {
  return axios
    .get(`${BASE_URL}/isbn/${isbn}`)
    .then((res) => res.data)
    .catch((err) => {
      throw new Error("Error fetching by ISBN: " + err.message);
    });
}

// Task 12: Search by Author – Using async/await
async function searchByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching by author: " + error.message);
  }
}

// Task 13: Search by Title – Using async/await
async function searchByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${title}`);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching by title: " + error.message);
  }
}

// ---------------------------------------------
// Example usage (You can comment/uncomment)
// ---------------------------------------------
async function main() {
  await getAllBooks();
  await getBookByISBN("9781234567890");
  await getBooksByAuthor("John Doe");
  await getBooksByTitle("Node.js Basics");
  await getBookReview("9781234567890");

  await registerUser("newUser", "password123");
  await loginUser("newUser", "password123");

  await addOrModifyReview("9781234567890", "Great book!", "newUser");
  await deleteReview("9781234567890", "newUser");

  // Using the 4 methods:
  getAllBooksAsync((err, data) => {
    if (err) console.error(err);
    else console.log("Callback Book List:", data);
  });

  searchByISBN("9781234567890")
    .then((data) => console.log("Promise Result (ISBN):", data))
    .catch(console.error);

  const authorBooks = await searchByAuthor("John Doe");
  console.log("Async/Await Result (Author):", authorBooks);

  const titleBooks = await searchByTitle("Node.js Basics");
  console.log("Async/Await Result (Title):", titleBooks);
}

main();
