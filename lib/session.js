import { cookies, headers } from 'next/headers'

export function getSessionUserId() {
  try {
    const cookieUserId = cookies().get('userId')?.value
    if (cookieUserId) return cookieUserId

    const headerUserId = headers().get('x-user-id') ?? headers().get('x-userid')
    if (headerUserId) return headerUserId
  } catch {
    return undefined
  }

  return undefined
}

export function requireUserId({ userId } = {}) {
  const sessionUserId = getSessionUserId()
  const effectiveUserId = userId ?? sessionUserId

  if (!effectiveUserId) {
    const err = new Error('Unauthorized')
    err.status = 401
    throw err
  }

  if (userId && sessionUserId && userId !== sessionUserId) {
    const err = new Error('Forbidden')
    err.status = 403
    throw err
  }

  return effectiveUserId
}
