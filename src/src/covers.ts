export const ISBNS: Record<number, string> = {
  1: "9780156012195", 2: "9780451524935", 3: "9780141439518",
  4: "9780547928227", 5: "9780143058144", 6: "9780553380163",
  7: "9780061120084", 8: "9780743273565", 9: "9780060850524",
  10: "9780590353427", 11: "9780316769488", 12: "9780141441146",
  13: "9780062316110", 14: "9780441172719", 15: "9780062315007",
  16: "9780062693662", 17: "9780143108276", 18: "9781400079988",
  19: "9781451673319", 20: "9780345539434",
};

export const GENRE_COLORS: Record<string, string> = {
  "Fantasy": "#7048e8",
  "Dystopia": "#c92a2a",
  "Romance": "#d6336c",
  "Drama": "#9c2a1e",
  "Fiction": "#2f9e44",
  "Non-fiction": "#1971c2",
  "Science Fiction": "#0b7285",
  "Science": "#e8590c",
};

const DEFAULT_COLOR = "#495057";

export function getCoverUrl(id: number): string | undefined {
  const isbn = ISBNS[id];
  return isbn
    ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`
    : undefined;
}

export function getGenreColor(genre: string): string {
  return GENRE_COLORS[genre] ?? DEFAULT_COLOR;
}