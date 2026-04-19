export interface ShoppingItem {
  _id: string;
  name: string;
  bought: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateShoppingItemInput {
  bought: boolean;
}
