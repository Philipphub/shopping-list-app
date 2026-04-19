import {
  Button,
  Checkbox,
  Group,
  Paper,
  Stack,
  Text,
} from "@mantine/core";
import { ShoppingItem } from "../types/shopping";
import { useShoppingListStore } from "../store/useShoppingListStore";

interface ShoppingListItemProps {
  item: ShoppingItem;
}

export function ShoppingListItem({ item }: ShoppingListItemProps) {
  const pendingIds = useShoppingListStore((state) => state.pendingIds);
  const toggleBought = useShoppingListStore((state) => state.toggleBought);
  const deleteItem = useShoppingListStore((state) => state.deleteItem);

  const isPending = pendingIds.includes(item._id);

  return (
    <Paper
      component="li"
      className={item.bought ? "shopping-item shopping-item--complete" : "shopping-item"}
      radius="xl"
      p="md"
      withBorder
    >
      <Group
        justify="space-between"
        align="flex-start"
        wrap="wrap"
      >
        <Checkbox
          className="item-checkbox"
          checked={item.bought}
          color="sprout"
          label={
            <Stack
              gap={4}
              className="item-copy"
            >
              <Text
                className="item-name"
                fw={700}
                td={item.bought ? "line-through" : undefined}
                c={item.bought ? "dimmed" : undefined}
              >
                {item.name}
              </Text>
              <Text
                className="item-note"
                size="sm"
                c="dimmed"
              >
                {item.bought ? "Gekauft und erledigt" : "Zum Markieren abhaken"}
              </Text>
            </Stack>
          }
          disabled={isPending}
          aria-label={
            item.bought
              ? `${item.name} als nicht gekauft markieren`
              : `${item.name} als gekauft markieren`
          }
          onChange={(event) =>
            void toggleBought(item._id, event.target.checked)
          }
        />

        <Group
          gap="xs"
          className="item-actions"
        >
          <Text className={item.bought ? "item-state item-state--complete" : "item-state"}>
            {item.bought ? "Gekauft" : "Offen"}
          </Text>
          <Button
            variant="subtle"
            color="gray"
            type="button"
            radius="xl"
            loading={isPending}
            className="delete-button"
            onClick={() => void deleteItem(item._id)}
          >
            Löschen
          </Button>
        </Group>
      </Group>
    </Paper>
  );
}

