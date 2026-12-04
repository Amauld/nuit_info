/** Demande l'analyse Gemini au serveur Python (la clé n'est jamais dans le navigateur). */
export async function demanderAGemini(text, lang) {
  const response = await fetch("api/intox", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, lang }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}
