import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { DeckCardBox } from "@/lib/domain/study";

export type Deck = { id: string; name: string; created_at: string };

const DECK_COLUMNS = "id, name, created_at";

let client: SupabaseClient | undefined;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

function db(): SupabaseClient {
  client ??= createClient(
    requireEnv("SUPABASE_URL"),
    requireEnv("SUPABASE_SECRET_KEY"),
    { auth: { persistSession: false } },
  );
  return client;
}

export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await db()
    .from("decks")
    .select(DECK_COLUMNS)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Failed to list decks: ${error.message}`);
  return data;
}

export async function createDeck(name: string): Promise<Deck> {
  const { data, error } = await db()
    .from("decks")
    .insert({ name })
    .select(DECK_COLUMNS)
    .single();
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
  return data;
}

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

// Postgres "invalid_text_representation": the id is not a valid uuid.
const INVALID_UUID = "22P02";

export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await db()
    .from("decks")
    .select(DECK_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error?.code === INVALID_UUID) return null;
  if (error) throw new Error(`Failed to get deck: ${error.message}`);
  return data;
}

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await db()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Failed to list cards: ${error.message}`);
  return data;
}

// New cards start in box 1 via the column default.
export async function createCard(
  deckId: string,
  front: string,
  back: string,
): Promise<Card> {
  const { data, error } = await db()
    .from("cards")
    .insert({ deck_id: deckId, front, back })
    .select(CARD_COLUMNS)
    .single();
  if (error) throw new Error(`Failed to create card: ${error.message}`);
  return data;
}

export async function getCard(id: string): Promise<Card | null> {
  const { data, error } = await db()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error?.code === INVALID_UUID) return null;
  if (error) throw new Error(`Failed to get card: ${error.message}`);
  return data;
}

export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await db().from("cards").update({ box }).eq("id", id);
  if (error) throw new Error(`Failed to update card box: ${error.message}`);
}

// Supabase caps each response at 1000 rows by default, so read in pages.
const PAGE_SIZE = 1000;

// One query for the whole home page, instead of one per deck.
export async function listCardBoxes(): Promise<DeckCardBox[]> {
  const rows: DeckCardBox[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await db()
      .from("cards")
      .select("deck_id, box")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(`Failed to list card boxes: ${error.message}`);
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

// Cards go too, via "on delete cascade". An invalid uuid deletes nothing.
export async function deleteDeck(id: string): Promise<void> {
  const { error } = await db().from("decks").delete().eq("id", id);
  if (error?.code === INVALID_UUID) return;
  if (error) throw new Error(`Failed to delete deck: ${error.message}`);
}
