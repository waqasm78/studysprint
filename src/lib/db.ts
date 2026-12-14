import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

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
