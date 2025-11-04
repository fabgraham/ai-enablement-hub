/**
 * ============================================
 * AI Enablement Hub - SharePoint Integration
 * ============================================
 *
 * This file contains stub functions for SharePoint REST API operations.
 * Each function includes TODO comments with actual implementation details.
 */

// SharePoint configuration
const SP_BASE = "https://{tenant}.sharepoint.com/sites/{site}"; // TODO: Replace with actual URL
const LIBRARY_NAME = "AI-Prompt-Files";
const PROMPTS_LIST = "AI-Prompts";
const NEWS_LIST = "AI-News";

/**
 * Helper to get request digest for POST/DELETE operations
 * If running inside SharePoint page, read __REQUESTDIGEST from the DOM.
 * If not present (local dev or non-SharePoint environment), return empty string.
 *
 * NOTE: When implementing real SharePoint calls, you can also fetch a new digest:
 * POST /_api/contextinfo
 * Returns: { d: { GetContextWebInformation: { FormDigestValue: '...' } } }
 */
async function getRequestDigest() {
  return document.getElementById('__REQUESTDIGEST')?.value || '';
}

// ============================================
// CATEGORIES
// ============================================

/**
 * Create folder in AI-Prompt-Files library
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/folders
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'Content-Type': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 * Body: {
 *   __metadata: { type: 'SP.Folder' },
 *   ServerRelativeUrl: `/sites/site/${LIBRARY_NAME}/${categoryName}`
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.folders.add(`${LIBRARY_NAME}/${categoryName}`)
 */
export async function spCreateCategoryFolder(categoryName) {
  console.log(`[STUB] Create folder: ${categoryName}`);
  // TODO: Implement SharePoint REST API call
  return { success: true };
}

/**
 * Delete folder from AI-Prompt-Files library
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/GetFolderByServerRelativeUrl('/sites/site/AI-Prompt-Files/${categoryName}')/recycle
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.getFolderByServerRelativeUrl('...').recycle()
 */
export async function spDeleteCategoryFolder(categoryName) {
  console.log(`[STUB] Delete folder: ${categoryName}`);
  // TODO: Implement SharePoint REST API call
  return { success: true };
}

// ============================================
// FILES
// ============================================

/**
 * Upload file to category folder
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/GetFolderByServerRelativeUrl('/sites/site/AI-Prompt-Files/${categoryName}')/Files/add(url='${fileName}',overwrite=true)
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 * Body: file ArrayBuffer
 * Returns: { d: { ServerRelativeUrl: '...' } }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.getFolderByServerRelativeUrl('...').files.add(file.name, file, true)
 */
export async function spUploadFile(file, categoryName) {
  console.log(`[STUB] Upload file: ${file.name} to ${categoryName}`);
  // TODO: Implement SharePoint REST API call

  // Simulate upload delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    fileUrl: `/sites/site/${LIBRARY_NAME}/${categoryName}/${file.name}`,
    success: true
  };
}

/**
 * Delete file from library
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/GetFileByServerRelativeUrl('${fileUrl}')/recycle
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.getFileByServerRelativeUrl('...').recycle()
 */
export async function spDeleteFile(fileUrl) {
  console.log(`[STUB] Delete file: ${fileUrl}`);
  // TODO: Implement SharePoint REST API call
  return { success: true };
}

// ============================================
// PROMPTS
// ============================================

/**
 * Create item in AI-Prompts list
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/lists/getbytitle('AI-Prompts')/items
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'Content-Type': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 * Body: {
 *   __metadata: { type: 'SP.Data.AI-PromptsListItem' },
 *   Title: promptData.title,
 *   Category: promptData.category,
 *   PromptText: promptData.text,
 *   Status: 'approved',
 *   FileUrl: promptData.fileUrl || null
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-Prompts').items.add({
 *   Title: '...',
 *   Category: '...',
 *   ...
 * })
 */
export async function spCreatePrompt(promptData) {
  console.log(`[STUB] Create prompt: ${promptData.title}`);
  // TODO: Implement SharePoint REST API call
  return { success: true, id: Date.now() };
}

/**
 * Delete item from AI-Prompts list
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/lists/getbytitle('AI-Prompts')/items(${itemId})/recycle
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-Prompts').items.getById(itemId).recycle()
 */
export async function spDeletePrompt(itemId) {
  console.log(`[STUB] Delete prompt: ${itemId}`);
  // TODO: Implement SharePoint REST API call
  return { success: true };
}

/**
 * Load all approved prompts from AI-Prompts list
 * TODO: Implement SharePoint REST API call
 *
 * GET /_api/web/lists/getbytitle('AI-Prompts')/items?$filter=Status eq 'approved'&$select=Id,Title,Category,PromptText,Status,FileUrl,Owner,LastReviewed
 * Headers: {
 *   'Accept': 'application/json;odata=verbose'
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-Prompts').items
 *   .filter("Status eq 'approved'")
 *   .select('Id', 'Title', 'Category', 'PromptText', 'Status', 'FileUrl', 'Owner', 'LastReviewed')
 *   .get()
 */
export async function spLoadPrompts() {
  console.log(`[STUB] Load prompts from SharePoint`);
  // TODO: Implement SharePoint REST API call
  return [];
}

// ============================================
// NEWS
// ============================================

/**
 * Create item in AI-News list
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/lists/getbytitle('AI-News')/items
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'Content-Type': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 * Body: {
 *   __metadata: { type: 'SP.Data.AI-NewsListItem' },
 *   Title: newsData.title,
 *   Link: { Url: newsData.url, Description: newsData.title },
 *   Note: newsData.note,
 *   Date: newsData.date.toISOString()
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-News').items.add({
 *   Title: '...',
 *   Link: { Url: '...', Description: '...' },
 *   Note: '...',
 *   Date: '...'
 * })
 */
export async function spCreateNews(newsData) {
  console.log(`[STUB] Create news: ${newsData.title}`);
  // TODO: Implement SharePoint REST API call
  return { success: true, id: Date.now() };
}

/**
 * Delete item from AI-News list
 * TODO: Implement SharePoint REST API call
 *
 * POST /_api/web/lists/getbytitle('AI-News')/items(${itemId})/recycle
 * Headers: {
 *   'Accept': 'application/json;odata=verbose',
 *   'X-RequestDigest': digest
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-News').items.getById(itemId).recycle()
 */
export async function spDeleteNews(itemId) {
  console.log(`[STUB] Delete news: ${itemId}`);
  // TODO: Implement SharePoint REST API call
  return { success: true };
}

/**
 * Load all news items from AI-News list
 * TODO: Implement SharePoint REST API call
 *
 * GET /_api/web/lists/getbytitle('AI-News')/items?$orderby=Date desc&$select=Id,Title,Link,Note,Date
 * Headers: {
 *   'Accept': 'application/json;odata=verbose'
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.lists.getByTitle('AI-News').items
 *   .orderBy('Date', false)
 *   .select('Id', 'Title', 'Link', 'Note', 'Date')
 *   .get()
 */
export async function spLoadNews() {
  console.log(`[STUB] Load news from SharePoint`);
  // TODO: Implement SharePoint REST API call
  return [];
}

// ============================================
// USER CONTEXT
// ============================================

/**
 * Get current user from SharePoint context
 * TODO: Implement SharePoint REST API call
 *
 * GET /_api/web/currentuser
 * Headers: {
 *   'Accept': 'application/json;odata=verbose'
 * }
 *
 * Alternative (PnP JS):
 * pnp.sp.web.currentUser.get()
 */
export async function spGetCurrentUser() {
  console.log(`[STUB] Get current user`);
  // TODO: Implement SharePoint REST API call
  return { email: "test@example.com", displayName: "Test User" };
}
