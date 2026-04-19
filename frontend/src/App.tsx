import { useEffect } from "react";
import {
  Alert,
  Button,
  Container,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { AddItemForm } from "./components/AddItemForm";
import { ShoppingList } from "./components/ShoppingList";
import { useShoppingListStore } from "./store/useShoppingListStore";

export default function App() {
  const items = useShoppingListStore((state) => state.items);
  const error = useShoppingListStore((state) => state.error);
  const isLoading = useShoppingListStore((state) => state.isLoading);
  const clearError = useShoppingListStore((state) => state.clearError);
  const fetchItems = useShoppingListStore((state) => state.fetchItems);

  useEffect(() => {
    void fetchItems();
  }, [fetchItems]);

  const boughtCount = items.filter((item) => item.bought).length;
  const remainingCount = items.length - boughtCount;

  return (
    <Container
      size="lg"
      py={{ base: 32, sm: 48 }}
      className="page-shell"
    >
      <Stack gap="xl">
        <section className="hero">
          <Stack
            className="hero-copy"
            gap="md"
          >
            <Text className="eyebrow">
              React, Zustand, Express und MongoDB
            </Text>
            <Title
              order={1}
              className="hero-title"
            >
              Einkaufsliste mit sauberem Full-Stack-Finish.
            </Title>
            <Text
              c="dimmed"
              fz="lg"
              maw={620}
            >
              Eine fokussierte CRUD-Anwendung mit typisierten API-Aufrufen,
              persistenter Speicherung und einer UI, die näher an einem echten
              Kunden-Setup als an einem Tutorial liegt.
            </Text>
          </Stack>

          <SimpleGrid
            className="stats-grid"
            cols={{ base: 1, sm: 3 }}
            spacing="md"
          >
            <Paper
              className="stat-card stat-card--accent"
              radius="xl"
              p="lg"
              withBorder
            >
              <Text className="stat-label">Gesamt</Text>
              <Text className="stat-value">{items.length}</Text>
            </Paper>

            <Paper
              className="stat-card"
              radius="xl"
              p="lg"
              withBorder
            >
              <Text className="stat-label">Gekauft</Text>
              <Text className="stat-value">{boughtCount}</Text>
            </Paper>

            <Paper
              className="stat-card"
              radius="xl"
              p="lg"
              withBorder
            >
              <Text className="stat-label">Offen</Text>
              <Text className="stat-value">{remainingCount}</Text>
            </Paper>
          </SimpleGrid>
        </section>

        <Paper
          className="main-panel"
          radius="24px"
          p="lg"
          withBorder
        >
          <Stack gap="lg">
            <div className="panel-header">
              <div>
                <Text className="panel-eyebrow">Arbeitsbereich</Text>
                <Title
                  order={2}
                  className="panel-title"
                >
                  Einkaufsliste aktuell halten
                </Title>
              </div>
              <Text
                c="dimmed"
                size="sm"
                className="panel-copy"
              >
                Neue Produkte hinzufügen, bereits gekaufte Artikel abhaken und
                alles entfernen, was nicht mehr gebraucht wird.
              </Text>
            </div>

            {error ? (
              <Alert
                color="red"
                variant="light"
                title="Anfrage fehlgeschlagen"
              >
                <div className="alert-body">
                  <Text size="sm">{error}</Text>
                  <Button
                    variant="subtle"
                    color="red"
                    size="compact-sm"
                    onClick={clearError}
                  >
                    Schließen
                  </Button>
                </div>
              </Alert>
            ) : null}

            <AddItemForm />
            <ShoppingList isLoading={isLoading} />
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
