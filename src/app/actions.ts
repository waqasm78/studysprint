"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as db from "@/lib/db";
import { validateDeckInput, type DeckInput } from "@/lib/domain/deck";
import { validateCardInput, type CardInput } from "@/lib/domain/card";
import { nextBox } from "@/lib/domain/study";

export type CreateDeckState = {
  errors: Partial<Record<keyof DeckInput, string>>;
  values: DeckInput;
};

export async function createDeck(
  _prevState: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw : "";

  const result = validateDeckInput(name);
  if (!result.ok) {
    return { errors: result.errors, values: { name } };
  }

  await db.createDeck(result.value.name);
  revalidatePath("/");
  return { errors: {}, values: { name: "" } };
}

export type CreateCardState = {
  errors: Partial<Record<keyof CardInput, string>>;
  values: CardInput;
};

function readField(formData: FormData, name: string): string {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw : "";
}

export async function createCard(
  deckId: string,
  _prevState: CreateCardState,
  formData: FormData,
): Promise<CreateCardState> {
  const front = readField(formData, "front");
  const back = readField(formData, "back");

  const result = validateCardInput(front, back);
  if (!result.ok) {
    return { errors: result.errors, values: { front, back } };
  }

  await db.createCard(deckId, result.value.front, result.value.back);
  revalidatePath(`/decks/${deckId}`);
  return { errors: {}, values: { front: "", back: "" } };
}

// The client only says which card and whether it was right. The new box is
// always computed here from the box stored in the database.
export async function recordAnswer(
  cardId: string,
  correct: boolean,
): Promise<void> {
  if (typeof cardId !== "string" || typeof correct !== "boolean") {
    throw new Error("Invalid answer");
  }

  const card = await db.getCard(cardId);
  if (!card) throw new Error("Card not found");

  await db.updateCardBox(card.id, nextBox(card.box, correct));
  revalidatePath(`/decks/${card.deck_id}`);
}

// Deleting a deck that is already gone is fine: either way we go home.
export async function deleteDeck(deckId: string): Promise<void> {
  if (typeof deckId !== "string") throw new Error("Invalid deck id");

  await db.deleteDeck(deckId);
  revalidatePath("/");
  redirect("/");
}
