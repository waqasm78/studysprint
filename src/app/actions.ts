"use server";

import { revalidatePath } from "next/cache";
import * as db from "@/lib/db";
import { validateDeckInput, type DeckInput } from "@/lib/domain/deck";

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
