/**
 * ============================================
 * AI Enablement Hub - Main Application
 * ============================================
 */

import * as State from './state.js';
import * as SP from './sharepoint.js';
import * as Permissions from './permissions.js';
import * as Utils from './utils.js';

// ============================================
// INITIALIZATION
// ============================================

// Search state
let promptSearchQuery = '';
let newsSearchQuery = '';

// Pagination state
let filesDisplayLimit = 5;
let promptsDisplayLimit = 5;
let newsDisplayLimit = 5;

// Sorting state
let filesSortBy = 'date'; // 'date' or 'name'
let promptsSortBy = 'date'; // 'date' or 'name'
let newsSortBy = 'date'; // 'date' or 'name'

// Grouping state for news
let newsGroupBy = 'month'; // 'month' or 'week' or 'none'

document.addEventListener('DOMContentLoaded', async () => {
  console.log('AI Enablement Hub initializing...');

  // Load current user from SharePoint (or use default for local dev)
  const user = await SP.spGetCurrentUser();
  State.setCurrentUser(user.email);

  // Initialize UI
  renderCategories();
  renderFiles();
  renderPrompts();
  renderNews();

  // Attach event listeners
  attachEventListeners();

  console.log('AI Enablement Hub initialized successfully');
});

// ============================================
// CATEGORY MANAGEMENT
// ============================================

function renderCategories() {
  const container = document.getElementById('categoryChips');
  const categories = State.getCategories();
  const selectedCategory = State.getSelectedCategory();
  const currentUser = State.getCurrentUser();
  const canDeleteCat = Permissions.canDeleteCategory(currentUser);

  container.innerHTML = '';

  categories.forEach(category => {
    const chip = document.createElement('div');
    chip.className = 'category-chip';
    if (category.id === selectedCategory.id) {
      chip.classList.add('category-chip--active');
    }

    chip.innerHTML = `
      <span>${Utils.escapeHtml(category.name)}</span>
      ${!category.protected && canDeleteCat ? `<span class="category-chip__delete" data-category-id="${category.id}">×</span>` : ''}
    `;

    // Click to select category
    chip.addEventListener('click', (e) => {
      if (!e.target.classList.contains('category-chip__delete')) {
        State.setSelectedCategory(category.id);
        renderCategories();
        renderFiles();
        renderPrompts();
      }
    });

    // Delete icon click
    if (!category.protected && canDeleteCat) {
      const deleteIcon = chip.querySelector('.category-chip__delete');
      deleteIcon?.addEventListener('click', (e) => {
        e.stopPropagation();
        handleDeleteCategory(category.id, category.name);
      });
    }

    container.appendChild(chip);
  });
}

function handleAddCategory() {
  const modal = document.getElementById('addCategoryModal');
  const form = document.getElementById('addCategoryForm');
  const input = document.getElementById('categoryName');

  input.value = '';
  showModal(modal);
}

async function handleCategoryFormSubmit(e) {
  e.preventDefault();

  const input = document.getElementById('categoryName');
  const categoryName = input.value.trim();

  if (!categoryName) {
    Utils.showToast('Category name is required');
    return;
  }

  // Check for duplicates
  const categories = State.getCategories();
  if (categories.some(cat => cat.name.toLowerCase() === categoryName.toLowerCase())) {
    Utils.showToast('Category already exists');
    return;
  }

  try {
    // Create category in state
    const category = State.addCategory(categoryName);

    // Create folder in SharePoint
    await SP.spCreateCategoryFolder(categoryName);

    // Update UI
    renderCategories();
    hideModal('addCategoryModal');
    Utils.showToast('Category created successfully');

  } catch (error) {
    console.error('Error creating category:', error);
    Utils.showToast(Permissions.handlePermissionError(error));
  }
}

function handleDeleteCategory(categoryId, categoryName) {
  showConfirmDialog(
    `Are you sure you want to delete "${categoryName}"? This will remove all associated files and prompts.`,
    async () => {
      try {
        // Delete from state
        State.deleteCategory(categoryId);

        // Delete from SharePoint
        await SP.spDeleteCategoryFolder(categoryName);

        // Update UI
        renderCategories();
        renderFiles();
        renderPrompts();
        Utils.showToast('Category deleted successfully');

      } catch (error) {
        console.error('Error deleting category:', error);
        Utils.showToast(Permissions.handlePermissionError(error));
      }
    }
  );
}

// ============================================
// FILE MANAGEMENT
// ============================================

function renderFiles() {
  const container = document.getElementById('fileList');
  let files = State.getFiles();
  const currentUser = State.getCurrentUser();
  const canDel = Permissions.canDelete(currentUser);

  // Filter by search query
  if (promptSearchQuery) {
    files = files.filter(file =>
      file.name.toLowerCase().includes(promptSearchQuery.toLowerCase())
    );
  }

  // Sort files
  files = sortItems(files, filesSortBy);

  const totalFiles = files.length;
  const displayedFiles = files.slice(0, filesDisplayLimit);
  const hasMore = totalFiles > filesDisplayLimit;

  container.innerHTML = '';

  if (totalFiles === 0) {
    const emptyMessage = promptSearchQuery
      ? `No files matching "${promptSearchQuery}"`
      : 'No files in this category yet. Upload a document to store the approved version.';
    container.innerHTML = `
      <div class="empty-state">
        ${emptyMessage}
      </div>
    `;
    return;
  }

  displayedFiles.forEach(file => {
    const item = document.createElement('div');
    item.className = 'file-item';

    item.innerHTML = `
      <div class="file-item__info">
        <svg class="file-item__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
        <div class="file-item__details">
          <div class="file-item__name" title="${Utils.escapeHtml(file.name)}">${Utils.escapeHtml(file.name)}</div>
          <div class="file-item__date">${Utils.formatDateUK(file.uploadedAt)}</div>
        </div>
      </div>
      ${canDel ? `
        <button class="icon-button delete" aria-label="Delete file" data-file-id="${file.id}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      ` : ''}
    `;

    // Delete button
    if (canDel) {
      const deleteBtn = item.querySelector('.icon-button');
      deleteBtn?.addEventListener('click', () => handleDeleteFile(file.id, file.name));
    }

    container.appendChild(item);
  });

  // Add "Load More" button if needed
  if (hasMore) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'button button--ghost load-more-btn';
    loadMoreBtn.textContent = `Load More (${totalFiles - filesDisplayLimit} remaining)`;
    loadMoreBtn.addEventListener('click', () => {
      filesDisplayLimit += 10;
      renderFiles();
    });
    container.appendChild(loadMoreBtn);
  }
}

function attachFileUploadListeners() {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');

  // Click to open file picker
  dropZone.addEventListener('click', () => {
    fileInput.click();
  });

  // File input change
  fileInput.addEventListener('change', (e) => {
    handleFileUpload(Array.from(e.target.files));
    e.target.value = ''; // Reset input
  });

  // Drag and drop
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    handleFileUpload(Array.from(e.dataTransfer.files));
  });
}

async function handleFileUpload(files) {
  const dropZone = document.getElementById('dropZone');
  const errorAlert = document.getElementById('uploadError');

  Utils.hideInlineAlert('uploadError');

  for (const file of files) {
    // Validate file type
    if (!Utils.isValidFileType(file)) {
      Utils.showInlineAlert('uploadError', 'Only Word/PDF files are allowed.', 'error');
      continue;
    }

    // Validate file size
    if (!Utils.isValidFileSize(file)) {
      Utils.showInlineAlert('uploadError', 'File too large to store here. Upload to the SharePoint library directly.', 'error');
      continue;
    }

    try {
      // Show uploading state
      dropZone.classList.add('uploading');
      dropZone.innerHTML = `
        <div class="spinner"></div>
        <p class="drop-zone__text">Uploading...</p>
      `;

      // Add to state
      const fileEntry = State.addFile(file);

      // Upload to SharePoint
      const category = State.getSelectedCategory();
      const result = await SP.spUploadFile(file, category.name);

      // Update file URL in state (would be done after successful upload)
      fileEntry.fileUrl = result.fileUrl;

      // Restore drop zone
      restoreDropZone();

      // Update UI
      renderFiles();
      Utils.showToast('File uploaded successfully');

    } catch (error) {
      console.error('Error uploading file:', error);
      restoreDropZone();
      Utils.showInlineAlert('uploadError', Permissions.handlePermissionError(error), 'error');
    }
  }
}

function restoreDropZone() {
  const dropZone = document.getElementById('dropZone');
  dropZone.classList.remove('uploading');
  dropZone.innerHTML = `
    <svg class="drop-zone__icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="17 8 12 3 7 8"></polyline>
      <line x1="12" y1="3" x2="12" y2="15"></line>
    </svg>
    <p class="drop-zone__text">Drop .doc, .docx or .pdf here</p>
    <p class="drop-zone__subtext">or click to browse</p>
    <input type="file" id="fileInput" accept=".doc,.docx,.pdf" multiple style="display: none;">
  `;

  // Reattach listeners
  attachFileUploadListeners();
}

function handleDeleteFile(fileId, fileName) {
  showConfirmDialog(
    `Delete "${fileName}"?`,
    async () => {
      try {
        // Get file before deleting
        const files = State.getFiles();
        const file = files.find(f => f.id === fileId);

        // Delete from state
        State.deleteFile(fileId);

        // Delete from SharePoint
        if (file?.fileUrl) {
          await SP.spDeleteFile(file.fileUrl);
        }

        // Update UI
        renderFiles();
        Utils.showToast('File deleted successfully');

      } catch (error) {
        console.error('Error deleting file:', error);
        Utils.showToast(Permissions.handlePermissionError(error));
      }
    }
  );
}

// ============================================
// PROMPT MANAGEMENT
// ============================================

function renderPrompts() {
  const container = document.getElementById('promptList');
  let prompts = State.getPrompts();
  const currentUser = State.getCurrentUser();
  const canDel = Permissions.canDelete(currentUser);

  // Filter by search query (using promptSearchQuery which is already used for files)
  if (promptSearchQuery) {
    prompts = prompts.filter(prompt =>
      prompt.title.toLowerCase().includes(promptSearchQuery.toLowerCase()) ||
      prompt.text.toLowerCase().includes(promptSearchQuery.toLowerCase())
    );
  }

  // Sort prompts
  prompts = sortItems(prompts, promptsSortBy);

  const totalPrompts = prompts.length;
  const displayedPrompts = prompts.slice(0, promptsDisplayLimit);
  const hasMore = totalPrompts > promptsDisplayLimit;

  container.innerHTML = '';

  if (totalPrompts === 0) {
    const emptyMessage = promptSearchQuery
      ? `No prompts matching "${promptSearchQuery}"`
      : 'No text prompts yet. Add one or upload a doc.';
    container.innerHTML = `
      <div class="empty-state">
        ${emptyMessage}
      </div>
    `;
    return;
  }

  displayedPrompts.forEach(prompt => {
    const item = document.createElement('div');
    item.className = 'prompt-item';

    item.innerHTML = `
      <span class="prompt-item__title" title="${Utils.escapeHtml(prompt.title)}">${Utils.escapeHtml(prompt.title)}</span>
      <div class="prompt-item__actions">
        <span class="badge--status badge--success">Approved</span>
        <button class="icon-button" aria-label="View prompt" data-prompt-id="${prompt.id}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
        ${canDel ? `
          <button class="icon-button delete" aria-label="Delete prompt" data-prompt-id="${prompt.id}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        ` : ''}
      </div>
    `;

    // View button
    const viewBtn = item.querySelector('.icon-button[aria-label="View prompt"]');
    viewBtn?.addEventListener('click', () => handleViewPrompt(prompt.id));

    // Delete button
    if (canDel) {
      const deleteBtn = item.querySelector('.icon-button.delete');
      deleteBtn?.addEventListener('click', () => handleDeletePrompt(prompt.id, prompt.title));
    }

    container.appendChild(item);
  });

  // Add "Load More" button if needed
  if (hasMore) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'button button--ghost load-more-btn';
    loadMoreBtn.textContent = `Load More (${totalPrompts - promptsDisplayLimit} remaining)`;
    loadMoreBtn.addEventListener('click', () => {
      promptsDisplayLimit += 5;
      renderPrompts();
    });
    container.appendChild(loadMoreBtn);
  }
}

function handleAddPrompt() {
  const modal = document.getElementById('addPromptModal');
  const form = document.getElementById('addPromptForm');
  const titleInput = document.getElementById('promptTitle');
  const textInput = document.getElementById('promptText');

  titleInput.value = '';
  textInput.value = '';
  showModal(modal);
}

async function handlePromptFormSubmit(e) {
  e.preventDefault();

  const titleInput = document.getElementById('promptTitle');
  const textInput = document.getElementById('promptText');

  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if (!title || !text) {
    Utils.showToast('Title and prompt text are required');
    return;
  }

  try {
    // Add to state
    const prompt = State.addPrompt({ title, text });

    // Create in SharePoint
    const category = State.getSelectedCategory();
    await SP.spCreatePrompt({
      title: prompt.title,
      text: prompt.text,
      category: category.name,
      status: 'approved'
    });

    // Update UI
    renderPrompts();
    hideModal('addPromptModal');
    Utils.showToast('Prompt added successfully');

  } catch (error) {
    console.error('Error adding prompt:', error);
    Utils.showToast(Permissions.handlePermissionError(error));
  }
}

function handleViewPrompt(promptId) {
  const prompts = State.getPrompts();
  const prompt = prompts.find(p => p.id === promptId);

  if (!prompt) return;

  const modal = document.getElementById('viewPromptModal');
  const titleEl = document.getElementById('viewPromptModalTitle');
  const textEl = document.getElementById('viewPromptText');

  titleEl.textContent = prompt.title;
  textEl.textContent = prompt.text;

  showModal(modal);
}

async function handleCopyPrompt() {
  const textEl = document.getElementById('viewPromptText');
  const success = await Utils.copyToClipboard(textEl.textContent);

  if (success) {
    Utils.showToast('Copied to clipboard');
  } else {
    Utils.showToast('Failed to copy');
  }
}

function handleDeletePrompt(promptId, promptTitle) {
  showConfirmDialog(
    `Delete prompt "${promptTitle}"?`,
    async () => {
      try {
        // Delete from state
        State.deletePrompt(promptId);

        // Delete from SharePoint (would use SharePoint item ID in real implementation)
        await SP.spDeletePrompt(promptId);

        // Update UI
        renderPrompts();
        Utils.showToast('Prompt deleted successfully');

      } catch (error) {
        console.error('Error deleting prompt:', error);
        Utils.showToast(Permissions.handlePermissionError(error));
      }
    }
  );
}

// ============================================
// NEWS MANAGEMENT
// ============================================

function renderNews() {
  const container = document.getElementById('newsList');
  let newsItems = State.getNews();
  const currentUser = State.getCurrentUser();
  const canDel = Permissions.canDelete(currentUser);

  // Filter by search query
  if (newsSearchQuery) {
    newsItems = newsItems.filter(news =>
      news.title.toLowerCase().includes(newsSearchQuery.toLowerCase()) ||
      (news.note && news.note.toLowerCase().includes(newsSearchQuery.toLowerCase()))
    );
  }

  // Sort news
  newsItems = sortItems(newsItems, newsSortBy);

  container.innerHTML = '';

  if (newsItems.length === 0) {
    const emptyMessage = newsSearchQuery
      ? `No news matching "${newsSearchQuery}"`
      : 'No AI news yet. Add the latest OpenAI/Microsoft/Qlik items.';
    container.innerHTML = `
      <div class="empty-state">
        ${emptyMessage}
      </div>
    `;
    return;
  }

  // Group news if needed
  if (newsGroupBy !== 'none') {
    renderGroupedNews(newsItems, canDel, container);
  } else {
    renderFlatNews(newsItems, canDel, container);
  }
}

function renderFlatNews(newsItems, canDel, container) {
  const totalNews = newsItems.length;
  const displayedNews = newsItems.slice(0, newsDisplayLimit);
  const hasMore = totalNews > newsDisplayLimit;

  displayedNews.forEach(news => {
    const item = document.createElement('div');
    item.className = 'news-item';

    const notePreview = news.note ? Utils.truncateText(news.note, 100) : '';

    item.innerHTML = `
      <a href="${Utils.escapeHtml(news.url)}" class="news-item__title" target="_blank" rel="noopener noreferrer">
        ${Utils.escapeHtml(news.title)}
      </a>
      <div class="news-item__meta">
        <span class="news-item__date">${Utils.formatDateUK(news.date)}</span>
        ${notePreview ? `
          <span class="news-item__separator">·</span>
          <span class="news-item__note">${Utils.escapeHtml(notePreview)}</span>
        ` : ''}
      </div>
      ${canDel ? `
        <button class="icon-button delete news-item__delete" aria-label="Delete news item" data-news-id="${news.id}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      ` : ''}
    `;

    // Delete button
    if (canDel) {
      const deleteBtn = item.querySelector('.news-item__delete');
      deleteBtn?.addEventListener('click', () => handleDeleteNews(news.id, news.title));
    }

    container.appendChild(item);
  });

  // Add "Load More" button if needed
  if (hasMore) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'button button--ghost load-more-btn';
    loadMoreBtn.textContent = `Load More (${totalNews - newsDisplayLimit} remaining)`;
    loadMoreBtn.addEventListener('click', () => {
      newsDisplayLimit += 5;
      renderNews();
    });
    container.appendChild(loadMoreBtn);
  }
}

function renderGroupedNews(newsItems, canDel, container) {
  // Group news by month or week
  const groups = {};
  let totalItems = 0;

  newsItems.forEach(news => {
    const date = new Date(news.date);
    let groupKey;

    if (newsGroupBy === 'month') {
      groupKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    } else { // week
      const weekNum = Utils.getWeekNumber(date);
      groupKey = `${date.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
    }

    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(news);
    totalItems++;
  });

  // Sort group keys (most recent first)
  const sortedGroupKeys = Object.keys(groups).sort().reverse();
  let itemsRendered = 0;
  const hasMore = totalItems > newsDisplayLimit;

  // Render each group
  sortedGroupKeys.forEach(groupKey => {
    const groupNews = groups[groupKey];
    const groupDate = groupNews[0].date;

    // Create group header
    const groupHeader = document.createElement('div');
    groupHeader.className = 'news-group-header';
    groupHeader.textContent = formatGroupHeader(groupKey, newsGroupBy);
    container.appendChild(groupHeader);

    // Render news items in this group (respecting limit)
    groupNews.forEach(news => {
      if (itemsRendered >= newsDisplayLimit) return;

      const item = document.createElement('div');
      item.className = 'news-item';

      const notePreview = news.note ? Utils.truncateText(news.note, 100) : '';

      item.innerHTML = `
        <a href="${Utils.escapeHtml(news.url)}" class="news-item__title" target="_blank" rel="noopener noreferrer">
          ${Utils.escapeHtml(news.title)}
        </a>
        <div class="news-item__meta">
          <span class="news-item__date">${Utils.formatDateUK(news.date)}</span>
          ${notePreview ? `
            <span class="news-item__separator">·</span>
            <span class="news-item__note">${Utils.escapeHtml(notePreview)}</span>
          ` : ''}
        </div>
        ${canDel ? `
          <button class="icon-button delete news-item__delete" aria-label="Delete news item" data-news-id="${news.id}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        ` : ''}
      `;

      // Delete button
      if (canDel) {
        const deleteBtn = item.querySelector('.news-item__delete');
        deleteBtn?.addEventListener('click', () => handleDeleteNews(news.id, news.title));
      }

      container.appendChild(item);
      itemsRendered++;
    });
  });

  // Add "Load More" button if needed
  if (hasMore) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'button button--ghost load-more-btn';
    loadMoreBtn.textContent = `Load More (${totalItems - newsDisplayLimit} remaining)`;
    loadMoreBtn.addEventListener('click', () => {
      newsDisplayLimit += 5;
      renderNews();
    });
    container.appendChild(loadMoreBtn);
  }
}

function handleAddNews() {
  const modal = document.getElementById('addNewsModal');
  const form = document.getElementById('addNewsForm');
  const titleInput = document.getElementById('newsTitle');
  const urlInput = document.getElementById('newsUrl');
  const noteInput = document.getElementById('newsNote');

  titleInput.value = '';
  urlInput.value = '';
  noteInput.value = '';
  showModal(modal);
}

async function handleNewsFormSubmit(e) {
  e.preventDefault();

  const titleInput = document.getElementById('newsTitle');
  const urlInput = document.getElementById('newsUrl');
  const noteInput = document.getElementById('newsNote');

  const title = titleInput.value.trim();
  const url = urlInput.value.trim();
  const note = noteInput.value.trim();

  if (!title || !url) {
    Utils.showToast('Title and URL are required');
    return;
  }

  if (!Utils.isValidUrl(url)) {
    Utils.showToast('Please enter a valid URL');
    return;
  }

  try {
    // Add to state
    const news = State.addNews({ title, url, note });

    // Create in SharePoint
    await SP.spCreateNews({
      title: news.title,
      url: news.url,
      note: news.note,
      date: news.date
    });

    // Update UI
    renderNews();
    hideModal('addNewsModal');
    Utils.showToast('News added successfully');

  } catch (error) {
    console.error('Error adding news:', error);
    Utils.showToast(Permissions.handlePermissionError(error));
  }
}

function handleDeleteNews(newsId, newsTitle) {
  showConfirmDialog(
    `Delete news item "${newsTitle}"?`,
    async () => {
      try {
        // Delete from state
        State.deleteNews(newsId);

        // Delete from SharePoint
        await SP.spDeleteNews(newsId);

        // Update UI
        renderNews();
        Utils.showToast('News deleted successfully');

      } catch (error) {
        console.error('Error deleting news:', error);
        Utils.showToast(Permissions.handlePermissionError(error));
      }
    }
  );
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function sortItems(items, sortBy) {
  const sorted = [...items];

  if (sortBy === 'name') {
    sorted.sort((a, b) => {
      const nameA = (a.name || a.title || '').toLowerCase();
      const nameB = (b.name || b.title || '').toLowerCase();
      return nameA.localeCompare(nameB);
    });
  } else { // date
    sorted.sort((a, b) => {
      const dateA = new Date(a.uploadedAt || a.date);
      const dateB = new Date(b.uploadedAt || b.date);
      return dateB - dateA; // Most recent first
    });
  }

  return sorted;
}

function formatGroupHeader(groupKey, groupBy) {
  if (groupBy === 'month') {
    const [year, month] = groupKey.split('-');
    const date = new Date(year, parseInt(month) - 1, 1);
    return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'long' });
  } else { // week
    const [yearString, weekString] = groupKey.split('-W');
    const year = parseInt(yearString, 10);
    const week = parseInt(weekString, 10);
    const weekStart = Utils.getStartOfISOWeek(year, week);
    const day = String(weekStart.getUTCDate()).padStart(2, '0');
    const month = weekStart.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' });
    return `Week of ${day} ${month}, ${weekStart.getUTCFullYear()}`;
  }
}

function handleSortChange(section, sortBy) {
  if (section === 'files') {
    filesSortBy = sortBy;
    filesDisplayLimit = 10; // Reset pagination
    renderFiles();
  } else if (section === 'prompts') {
    promptsSortBy = sortBy;
    promptsDisplayLimit = 5; // Reset pagination
    renderPrompts();
  } else if (section === 'news') {
    newsSortBy = sortBy;
    newsDisplayLimit = 5; // Reset pagination
    renderNews();
  }
}

function handleGroupChange(groupBy) {
  newsGroupBy = groupBy;
  newsDisplayLimit = 5; // Reset pagination
  renderNews();
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function showModal(modal) {
  modal.style.display = 'flex';
  // Set focus to first input
  const firstInput = modal.querySelector('input, textarea');
  setTimeout(() => firstInput?.focus(), 100);
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

function showConfirmDialog(message, onConfirm) {
  const modal = document.getElementById('confirmModal');
  const messageEl = document.getElementById('confirmMessage');
  const confirmBtn = document.getElementById('confirmAction');

  messageEl.textContent = message;

  // Remove previous listeners
  const newConfirmBtn = confirmBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

  // Add new listener
  newConfirmBtn.addEventListener('click', () => {
    onConfirm();
    hideModal('confirmModal');
  });

  showModal(modal);
}

// ============================================
// EVENT LISTENERS
// ============================================

function attachEventListeners() {
  // Add category button
  document.getElementById('addCategoryBtn')?.addEventListener('click', handleAddCategory);

  // Add prompt button
  document.getElementById('addPromptBtn')?.addEventListener('click', handleAddPrompt);

  // Add news button
  document.getElementById('addNewsBtn')?.addEventListener('click', handleAddNews);

  // Copy prompt button
  document.getElementById('copyPromptBtn')?.addEventListener('click', handleCopyPrompt);

  // Search inputs
  const promptSearchInput = document.getElementById('promptSearchInput');
  if (promptSearchInput) {
    promptSearchInput.addEventListener('input', (e) => {
      promptSearchQuery = e.target.value.trim();
      filesDisplayLimit = 10; // Reset pagination
      promptsDisplayLimit = 5; // Reset pagination
      renderFiles();
      renderPrompts();
    });
  }

  const newsSearchInput = document.getElementById('newsSearchInput');
  if (newsSearchInput) {
    newsSearchInput.addEventListener('input', (e) => {
      newsSearchQuery = e.target.value.trim();
      newsDisplayLimit = 5; // Reset pagination
      renderNews();
    });
  }

  // Sort dropdowns
  const promptsSortSelect = document.getElementById('promptsSortSelect');
  if (promptsSortSelect) {
    promptsSortSelect.addEventListener('change', (e) => {
      handleSortChange('prompts', e.target.value);
    });
  }

  const newsSortSelect = document.getElementById('newsSortSelect');
  if (newsSortSelect) {
    newsSortSelect.addEventListener('change', (e) => {
      handleSortChange('news', e.target.value);
    });
  }

  // Group dropdown for news
  const newsGroupSelect = document.getElementById('newsGroupSelect');
  if (newsGroupSelect) {
    newsGroupSelect.addEventListener('change', (e) => {
      handleGroupChange(e.target.value);
    });
  }

  // Form submissions
  document.getElementById('addCategoryForm')?.addEventListener('submit', handleCategoryFormSubmit);
  document.getElementById('addPromptForm')?.addEventListener('submit', handlePromptFormSubmit);
  document.getElementById('addNewsForm')?.addEventListener('submit', handleNewsFormSubmit);

  // Close modal buttons
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modalId = e.currentTarget.getAttribute('data-close-modal');
      hideModal(modalId);
    });
  });

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(modal => {
        if (modal.style.display === 'flex') {
          modal.style.display = 'none';
        }
      });
    }
  });

  // File upload
  attachFileUploadListeners();
}

// ============================================
// TESTING CHECKLIST
// ============================================

/*
 * TESTING CHECKLIST:
 *
 * 1. No categories except Sales:
 *    - Should show only "Sales Enablement" chip
 *    - Delete button should NOT appear (protected)
 *    - File/prompt lists should work normally
 *
 * 2. Many categories (10+):
 *    - Category chips should scroll horizontally
 *    - No layout breaking or overflow issues
 *    - Active chip highlights correctly
 *
 * 3. No files in category:
 *    - Should display empty state message
 *    - Message: "No files in this category yet. Upload a document to store the approved version."
 *    - Drop zone still functional
 *
 * 4. No prompts in category:
 *    - Should display empty state message
 *    - Message: "No text prompts yet. Add one or upload a doc."
 *    - Add prompt button still functional
 *
 * 5. No news items:
 *    - Should display empty state message
 *    - Message: "No AI news yet. Add the latest OpenAI/Microsoft/Qlik items."
 *    - Add link button still functional
 *
 * 6. Current user not in HUB_OWNERS:
 *    - Delete buttons for categories should be hidden (except Sales Enablement, which is always hidden)
 *    - Delete buttons for files/prompts/news should be hidden
 *    - View buttons still visible
 *
 * 7. Current user in HUB_OWNERS:
 *    - All delete buttons visible (except for protected category)
 *    - Confirmation dialogs appear before delete
 *
 * 8. Simulate 403 error:
 *    - Modify stub to throw { status: 403 }
 *    - Should display inline error: "You don't have permission to perform this action."
 *    - Page should not crash
 *
 * 9. Simulate 401 error:
 *    - Modify stub to throw { status: 401 }
 *    - Should display inline error: "Your session has expired. Please refresh the page."
 *
 * 10. Mobile view (<768px):
 *     - Cards stack vertically
 *     - Panels stack within Prompt Space card
 *     - Chips scroll horizontally with visible scrollbar
 *     - All buttons remain clickable
 *
 * 11. Long file names / prompt titles:
 *     - Should truncate with ellipsis (...)
 *     - No layout breaking
 *
 * 12. Copy to clipboard:
 *     - View prompt modal > Copy prompt button
 *     - Should copy full prompt text to clipboard
 *     - Show brief confirmation (e.g., "Copied!")
 */
