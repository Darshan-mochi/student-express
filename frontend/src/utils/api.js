const API_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const getItems = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${API_URL}/items?${query}` : `${API_URL}/items`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
};

export const getItemById = async (id) => {
  const res = await fetch(`${API_URL}/items/${id}`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch item');
  return res.json();
};

export const createItem = async (itemData) => {
  const res = await fetch(`${API_URL}/items`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(itemData)
  });
  if (!res.ok) throw new Error('Failed to create item');
  return res.json();
};

export const markItemSold = async (id) => {
  const res = await fetch(`${API_URL}/items/${id}/sold`, {
    method: 'PUT',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to update item');
  return res.json();
};

export const deleteItem = async (id) => {
  const res = await fetch(`${API_URL}/items/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to delete item');
  return res.json();
};

export const getMessages = async (itemId, otherUserId) => {
  const res = await fetch(`${API_URL}/chat/${itemId}/${otherUserId}`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch messages');
  return res.json();
};

export const sendMessage = async (itemId, receiverId, text) => {
  const res = await fetch(`${API_URL}/chat/${itemId}/${receiverId}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ text })
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
};

export const getInbox = async () => {
  const res = await fetch(`${API_URL}/chat/inbox`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch inbox');
  return res.json();
};

export const getAnalytics = async () => {
  const res = await fetch(`${API_URL}/analytics`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return res.json();
};

export const saveItem = async (itemId) => {
  const res = await fetch(`${API_URL}/items/${itemId}/save`, {
    method: 'POST',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to save item');
  return res.json();
};

export const unsaveItem = async (itemId) => {
  const res = await fetch(`${API_URL}/items/${itemId}/save`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to unsave item');
  return res.json();
};

export const getSavedItems = async () => {
  const res = await fetch(`${API_URL}/users/saved`, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error('Failed to fetch saved items');
  return res.json();
};
