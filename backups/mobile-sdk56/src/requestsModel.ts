import type { Level, SupportRequest } from './mock';
export type RequestFilter = { query: string; own?: boolean; category?: string; level?: Level; radius?: number };
export function filterRequests(requests: readonly SupportRequest[], filter: RequestFilter) {
  const query = filter.query.trim().toLocaleLowerCase('vi');
  return requests.filter(request =>
    (!filter.own || request.own) &&
    (!filter.category || request.category === filter.category) &&
    (!filter.level || request.level === filter.level) &&
    (filter.radius === undefined || request.distance <= filter.radius) &&
    (!query || [request.title, request.category, request.description].some(text => text.toLocaleLowerCase('vi').includes(query)))
  );
}
export function canSendRequest(draft: { title: string; description: string; category: string; level?: Level }) {
  return Boolean(draft.title.trim() && draft.description.trim() && draft.category && draft.level);
}
