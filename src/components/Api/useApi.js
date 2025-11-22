// src/components/Api/useApi.js
const API_URL = "https://6915287784e8bd126af8d6f6.mockapi.io/user";

// 모든 아이템 조회
export async function getItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }
  return response.json();
}

// 새 아이템 생성
export async function createItem(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to create item");
  }
  return response.json();
}

// 아이템 수정
export async function updateItem(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to update item");
  }
  return response.json();
}

// 아이템 삭제
export async function deleteItem(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete item");
  }
  return response.json();
}
