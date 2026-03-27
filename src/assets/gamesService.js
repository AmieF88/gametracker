const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_API_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const BASE_URL = `${SUPABASE_URL}/rest/v1/games`;

export async function getGames() {
  const response = await fetch(`${BASE_URL}?select=*&order=id.desc`, {
    headers: {
      apikey: SUPABASE_API_KEY,
      Authorization: `Bearer ${SUPABASE_API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch games");
  }

  return response.json();
}

export async function addGame(game) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_API_KEY,
      Authorization: `Bearer ${SUPABASE_API_KEY}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify(game),
  });

  if (!response.ok) {
    throw new Error("Failed to add game");
  }

  return response.json();
}

export async function deleteGame(id) {
  const response = await fetch(`${BASE_URL}?id=eq.${id}`, {
    method: "DELETE",
    headers: {
      apikey: SUPABASE_API_KEY,
      Authorization: `Bearer ${SUPABASE_API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete game");
  }
}