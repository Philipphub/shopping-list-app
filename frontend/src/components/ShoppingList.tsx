import {
  Center,
  Loader,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { ShoppingListItem } from "./ShoppingListItem";
import { useShoppingListStore } from "../store/useShoppingListStore";

interface ShoppingListProps {
  isLoading: boolean;
}

export function ShoppingList({ isLoading }: ShoppingListProps) {
  const items = useShoppingListStore((state) => state.items);

  if (isLoading && items.length === 0) {
    return (
      <Paper
        className="empty-state"
        radius="xl"
        p="xl"
        withBorder
      >
        <Center>
          <Stack
            align="center"
            gap="sm"
          >
            <Loader
              color="sprout"
              size="sm"
            />
            <Title order={3}>Liste wird geladen</Title>
            <Text
              c="dimmed"
              ta="center"
            >
              Die API lädt die aktuellen Einträge aus MongoDB.
            </Text>
          </Stack>
        </Center>
      </Paper>
    );
  }

  if (items.length === 0) {
    return (
      <Paper
        className="empty-state"
        radius="xl"
        p="xl"
        withBorder
      >
        <Stack
          align="center"
          gap="xs"
        >
          <Title order={3}>Noch keine Einträge</Title>
          <Text
            c="dimmed"
            ta="center"
          >
            Füge das erste Produkt hinzu, um die Einkaufsliste zu starten.
          </Text>
        </Stack>
      </Paper>
    );
  }

  return (
    <section>
      <div className="shopping-list-header">
        <div>
          <Title
            order={2}
            className="shopping-list-title"
          >
            Einkaufsliste
          </Title>
          <Text
            c="dimmed"
            size="sm"
            mt={4}
            className="shopping-list-note"
          >
            Mit der Checkbox als gekauft markieren und alles entfernen, was du
            nicht mehr brauchst.
          </Text>
        </div>
      </div>

      <Stack
        component="ul"
        className="shopping-list"
        gap="sm"
      >
        {items.map((item) => (
          <ShoppingListItem
            key={item._id}
            item={item}
          />
        ))}
      </Stack>
    </section>
  );
}

