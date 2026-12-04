export const demoCode = '123456';

export function validContact(value: string) {
  const contact = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^\+?\d{9,15}$/.test(contact.replace(/[\s()-]/g, ''));
}

export function passwordIssue(value: string) {
  if (!value) return 'Vui lòng nhập mật khẩu.';
  return value.trim().length < 8 ? 'Dùng ít nhất 8 ký tự.' : undefined;
}

export function confirmationIssue(secret: string, confirmation: string) {
  return secret !== confirmation ? 'Mật khẩu xác nhận chưa khớp.' : undefined;
}
