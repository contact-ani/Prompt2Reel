// Finds one Unsplash image URL for a keyword
export async function findImage(keyword) {
  const url =
    "https://api.unsplash.com/search/photos?per_page=1&orientation=portrait&query=" +
    encodeURIComponent(keyword);

  const res = await fetch(url, {
    headers: { Authorization: "Client-ID " + process.env.UNSPLASH_ACCESS_KEY },
  });
  if (!res.ok) {
    throw new Error("Unsplash failed: " + res.status);
  }

  const data = await res.json();
  if (data.results.length === 0) {
    return null;
  }
  return data.results[0].urls.regular;
}
