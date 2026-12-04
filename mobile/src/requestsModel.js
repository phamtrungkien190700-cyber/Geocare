export function filterRequests(requests, filter) {
  const query = filter.query.trim().toLocaleLowerCase('vi');
  return requests.filter(request => (!filter.own || request.own) && (!filter.category || request.category === filter.category) && (!filter.level || request.level === filter.level) && (filter.radius === undefined || request.distance <= filter.radius) && (!query || [request.title, request.category, request.description].some(text => text.toLocaleLowerCase('vi').includes(query))));
}
export function canSendRequest(draft) {
  return Boolean(draft.title.trim() && draft.description.trim() && draft.category && draft.level);
}
