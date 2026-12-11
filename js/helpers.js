export function validateContact({name,email,message}) {
  const errors = {};
  if (!name.trim()) errors.name = '이름을 입력해주세요.';
  else if (name.length > 80) errors.name = '이름은 80자 이내로 입력해주세요.';
  if (!email.trim()) errors.email = '이메일을 입력해주세요.';
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'name@example.com 형식의 이메일을 입력해주세요.';
  if (!message.trim()) errors.message = '이야기를 입력해주세요.';
  else if (message.length > 3000) errors.message = '이야기는 3,000자 이내로 입력해주세요.';
  return errors;
}
export function repoAddress(repo) {
  try {
    const url = new URL(repo.html_url);
    return url.protocol === 'https:' && url.hostname === 'github.com' ? url.href : null;
  } catch { return null; }
}
export function apiError(status) {
  return status === 403 || status === 429
    ? 'GitHub 요청 한도에 도달했습니다. 잠시 후 새로 불러오기를 눌러주세요.'
    : status === 404 ? 'GitHub 계정을 찾을 수 없습니다. 설정된 사용자 이름을 확인해주세요.'
    : '저장소를 불러오지 못했습니다. 연결을 확인하고 다시 시도해주세요.';
}
