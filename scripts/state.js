/**
 * ============================================
 * AI Enablement Hub - State Management
 * ============================================
 *
 * In-memory state for local development and testing.
 * This allows the application to work without SharePoint.
 */

// Application state
const state = {
  currentUser: "test@example.com",  // Placeholder - will be replaced with SharePoint user context
  categories: [
    { id: "sales", name: "Sales Enablement", protected: true }
  ],
  selectedCategoryId: "sales",
  filesByCategory: {
    sales: []
  },
  promptsByCategory: {
    sales: []
  },
  newsItems: []
};

// Helper function to generate unique IDs
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Category operations
export function getCategories() {
  return state.categories;
}

export function getSelectedCategory() {
  return state.categories.find(cat => cat.id === state.selectedCategoryId);
}

export function setSelectedCategory(categoryId) {
  state.selectedCategoryId = categoryId;
}

export function addCategory(name) {
  const id = generateId();
  const category = { id, name, protected: false };
  state.categories.push(category);
  state.filesByCategory[id] = [];
  state.promptsByCategory[id] = [];
  return category;
}

export function deleteCategory(categoryId) {
  const category = state.categories.find(cat => cat.id === categoryId);
  if (!category || category.protected) {
    throw new Error("Cannot delete protected category");
  }

  state.categories = state.categories.filter(cat => cat.id !== categoryId);
  delete state.filesByCategory[categoryId];
  delete state.promptsByCategory[categoryId];

  // If the deleted category was selected, switch to first category
  if (state.selectedCategoryId === categoryId) {
    state.selectedCategoryId = state.categories[0]?.id;
  }
}

// File operations
export function getFiles(categoryId = state.selectedCategoryId) {
  return state.filesByCategory[categoryId] || [];
}

export function addFile(file, categoryId = state.selectedCategoryId) {
  const fileEntry = {
    id: generateId(),
    name: file.name,
    size: file.size,
    uploadedAt: new Date(),
    uploadedBy: state.currentUser,
    fileUrl: null  // Will be set after SharePoint upload
  };

  state.filesByCategory[categoryId].push(fileEntry);
  return fileEntry;
}

export function deleteFile(fileId, categoryId = state.selectedCategoryId) {
  state.filesByCategory[categoryId] = state.filesByCategory[categoryId].filter(
    file => file.id !== fileId
  );
}

// Prompt operations
export function getPrompts(categoryId = state.selectedCategoryId) {
  return state.promptsByCategory[categoryId] || [];
}

export function addPrompt(promptData, categoryId = state.selectedCategoryId) {
  const category = state.categories.find(cat => cat.id === categoryId);

  const prompt = {
    id: generateId(),
    title: promptData.title,
    text: promptData.text,
    status: 'approved',
    category: category.name,
    lastReviewed: new Date(),
    owner: state.currentUser
  };

  state.promptsByCategory[categoryId].push(prompt);
  return prompt;
}

export function deletePrompt(promptId, categoryId = state.selectedCategoryId) {
  state.promptsByCategory[categoryId] = state.promptsByCategory[categoryId].filter(
    prompt => prompt.id !== promptId
  );
}

// News operations
export function getNews() {
  return state.newsItems.sort((a, b) => b.date - a.date);
}

export function addNews(newsData) {
  const news = {
    id: generateId(),
    title: newsData.title,
    url: newsData.url,
    note: newsData.note || '',
    date: new Date(),
    addedBy: state.currentUser
  };

  state.newsItems.unshift(news);  // Add to beginning for newest first
  return news;
}

export function deleteNews(newsId) {
  state.newsItems = state.newsItems.filter(news => news.id !== newsId);
}

// Current user
export function getCurrentUser() {
  return state.currentUser;
}

export function setCurrentUser(user) {
  state.currentUser = user;
}

// Export state for debugging
export function getState() {
  return state;
}
