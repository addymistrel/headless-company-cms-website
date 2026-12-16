const MAX_SEARCH_TERMS = 8;
const NON_WORD_CHARACTERS = /[^\p{L}\p{N}]+/gu;

export function toSearchTerms(search: string): string[] {
  return search
    .toLowerCase()
    .replace(NON_WORD_CHARACTERS, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, MAX_SEARCH_TERMS)
    .map((term) => `${term}*`);
}
