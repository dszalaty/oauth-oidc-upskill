export function checkAuthSession(request) {
  const sessionId = request.cookies.get("id_token")

  return Boolean(sessionId)
}