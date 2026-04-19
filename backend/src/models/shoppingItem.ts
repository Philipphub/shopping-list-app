import { Schema, model } from "mongoose";

const shoppingItemSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    bought: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const ShoppingItemModel = model("ShoppingItem", shoppingItemSchema);

