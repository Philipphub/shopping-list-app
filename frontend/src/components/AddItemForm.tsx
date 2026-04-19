import { FormEvent, useId, useState } from "react";
import { Button, Text, TextInput } from "@mantine/core";
import { useShoppingListStore } from "../store/useShoppingListStore";

export function AddItemForm() {
  const inputId = useId();
  const [name, setName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const addItem = useShoppingListStore((state) => state.addItem);
  const isAdding = useShoppingListStore((state) => state.isAdding);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setFormError("Bitte einen Artikelnamen eingeben.");
      return;
    }

    const didAdd = await addItem(name);

    if (didAdd) {
      setName("");
      setFormError(null);
    }
  }

  return (
    <form
      className="add-form"
      onSubmit={handleSubmit}
    >
      <Text
        component="label"
        htmlFor={inputId}
        className="add-form-label"
      >
        Neuen Artikel hinzufügen
      </Text>

      <div className="add-form-row">
        <TextInput
          id={inputId}
          className="add-form-input"
          value={name}
          maxLength={80}
          placeholder="Butter, Tomaten, Hafermilch..."
          radius="xl"
          size="md"
          aria-invalid={Boolean(formError)}
          aria-describedby={formError ? `${inputId}-error` : undefined}
          onChange={(event) => {
            setName(event.target.value);

            if (formError) {
              setFormError(null);
            }
          }}
          disabled={isAdding}
          styles={{
            input: {
              minHeight: 50,
              borderColor: formError ? "#d9a3aa" : undefined,
              backgroundColor: formError ? "#fff7f8" : undefined,
              "&:focus": {
                borderColor: formError ? "#d9a3aa" : "#95bf47",
                boxShadow: formError
                  ? "0 0 0 3px rgba(178, 86, 98, 0.08)"
                  : "0 0 0 3px rgba(149, 191, 71, 0.12)",
              },
            },
          }}
        />

        <Button
          className="add-form-button"
          type="submit"
          color="sprout"
          radius="xl"
          size="md"
          loading={isAdding}
        >
          Hinzufügen
        </Button>
      </div>

      {formError ? (
        <Text
          id={`${inputId}-error`}
          className="field-error"
          size="sm"
        >
          {formError}
        </Text>
      ) : null}
    </form>
  );
}

