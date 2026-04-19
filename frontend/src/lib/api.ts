import {
  ShoppingItem,
  UpdateShoppingItemInput,
} from "../types/shopping";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function request<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
      ...init,
    });
  } catch {
    throw new Error("Die API ist nicht erreichbar. Bitte versuche es erneut.");
  }

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    throw new Error(errorPayload?.message ?? "Anfrage fehlgeschlagen");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const shoppingApi = {
  getItems() {
    return request<ShoppingItem[]>("/items");
  },

  addItem(name: string) {
    return request<ShoppingItem>("/items", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
  },

  updateItem(id: string, payload: UpdateShoppingItemInput) {
    return request<ShoppingItem>(`/items/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  deleteItem(id: string) {
    return request<void>(`/items/${id}`, {
      method: "DELETE",
    });
  },
};

