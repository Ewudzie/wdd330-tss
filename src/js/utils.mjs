// utils.mjs - small helper functions shared by every page

// Fetch a JSON file or API and return the parsed data
export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

// Turn each item into HTML with templateFn and insert the result into parentElement
export function renderListWithTemplate(templateFn, parentElement, list) {
  parentElement.innerHTML = list.map(templateFn).join("");
}
