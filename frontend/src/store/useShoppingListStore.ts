import { create } from "zustand";
import { shoppingApi } from "../lib/api";
import { ShoppingItem } from "../types/shopping";

interface ShoppingListState {
  items: ShoppingItem[];
  isLoading: boolean;
  isAdding: boolean;
  pendingIds: string[];
  error: string | null;
  fetchItems: () => Promise<void>;
  addItem: (name: string) => Promise<boolean>;
  toggleBought: (itemId: string, bought: boolean) => Promise<void>;
  deleteItem: (itemId: string) => Promise<void>;
  clearError: () => void;
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Etwas ist schiefgelaufen. Bitte versuche es erneut.";
}

function getActionErrorMessage(action: string, error: unknown) {
  const message = getErrorMessage(error);
  return `${action} fehlgeschlagen. ${message}`;
}

export const useShoppingListStore = create<ShoppingListState>((set) => ({
  items: [],
  isLoading: false,
  isAdding: false,
  pendingIds: [],
  error: null,

  clearError() {
    set({ error: null });
  },

  async fetchItems() {
    set({ isLoading: true, error: null });

    try {
      const items = await shoppingApi.getItems();
      set({ items });
    } catch (error) {
      set({ error: getActionErrorMessage("Einkaufsliste konnte nicht geladen werden", error) });
    } finally {
      set({ isLoading: false });
    }
  },

  async addItem(name) {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return false;
    }

    set({ isAdding: true, error: null });

    try {
      const item = await shoppingApi.addItem(trimmedName);
      set((state) => ({
        items: [item, ...state.items],
        isAdding: false,
      }));
      return true;
    } catch (error) {
      set({
        error: getActionErrorMessage("Artikel konnte nicht hinzugefügt werden", error),
        isAdding: false,
      });
      return false;
    }
  },

  async toggleBought(itemId, bought) {
    set((state) => ({
      pendingIds: state.pendingIds.includes(itemId)
        ? state.pendingIds
        : [...state.pendingIds, itemId],
      error: null,
    }));

    try {
      const updatedItem = await shoppingApi.updateItem(itemId, { bought });

      set((state) => ({
        items: state.items.map((item) =>
          item._id === itemId ? updatedItem : item,
        ),
        pendingIds: state.pendingIds.filter((id) => id !== itemId),
      }));
    } catch (error) {
      set((state) => ({
        error: getActionErrorMessage("Artikel konnte nicht aktualisiert werden", error),
        pendingIds: state.pendingIds.filter((id) => id !== itemId),
      }));
    }
  },

  async deleteItem(itemId) {
    set((state) => ({
      pendingIds: state.pendingIds.includes(itemId)
        ? state.pendingIds
        : [...state.pendingIds, itemId],
      error: null,
    }));

    try {
      await shoppingApi.deleteItem(itemId);

      set((state) => ({
        items: state.items.filter((item) => item._id !== itemId),
        pendingIds: state.pendingIds.filter((id) => id !== itemId),
      }));
    } catch (error) {
      set((state) => ({
        error: getActionErrorMessage("Artikel konnte nicht gelöscht werden", error),
        pendingIds: state.pendingIds.filter((id) => id !== itemId),
      }));
    }
  },
}));

