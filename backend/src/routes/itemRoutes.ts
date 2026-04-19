import { Router } from "express";
import { z } from "zod";
import { ShoppingItemModel } from "../models/shoppingItem.js";
import { AppError } from "../utils/appError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const createItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Item name is required.")
    .max(80, "Item name must be 80 characters or fewer."),
});

const updateItemSchema = z.object({
  bought: z.boolean(),
});

const routeParamsSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid item id."),
});

export const itemRoutes = Router();

itemRoutes.get(
  "/",
  asyncHandler(async (_request, response) => {
    const items = await ShoppingItemModel.find().sort({ createdAt: -1 }).lean();
    response.status(200).json(items);
  }),
);

itemRoutes.post(
  "/",
  asyncHandler(async (request, response) => {
    const { name } = createItemSchema.parse(request.body);
    const item = await ShoppingItemModel.create({ name, bought: false });
    response.status(201).json(item);
  }),
);

itemRoutes.put(
  "/:id",
  asyncHandler(async (request, response) => {
    const { id } = routeParamsSchema.parse(request.params);
    const { bought } = updateItemSchema.parse(request.body);

    const item = await ShoppingItemModel.findByIdAndUpdate(
      id,
      { bought },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!item) {
      throw new AppError(404, "Item not found.");
    }

    response.status(200).json(item);
  }),
);

itemRoutes.delete(
  "/:id",
  asyncHandler(async (request, response) => {
    const { id } = routeParamsSchema.parse(request.params);
    const item = await ShoppingItemModel.findByIdAndDelete(id);

    if (!item) {
      throw new AppError(404, "Item not found.");
    }

    response.status(204).send();
  }),
);

