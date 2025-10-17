export async function autocompleteAdresse(query) {
  const res = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=5`);
  const data = await res.json();
  return data.features.map(f => f.properties.label);
}