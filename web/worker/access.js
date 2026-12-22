import { createRemoteJWKSet, jwtVerify } from 'jose'

let keys

// Cloudflare Access signs a pass for everyone it lets in. Without a valid one, or before Access is set up, nobody gets in.
// ctx.access can't be used here: Cloudflare doesn't hand it to Workers that also serve static files.
export async function signedIn(request, env) {
  const pass = request.headers.get('cf-access-jwt-assertion')
  if (!pass || !env.ACCESS_TEAM || !env.ACCESS_AUD) return false
  try {
    keys ??= createRemoteJWKSet(new URL('/cdn-cgi/access/certs', env.ACCESS_TEAM))
    const { payload } = await jwtVerify(pass, keys, {
      issuer: env.ACCESS_TEAM,
      audience: env.ACCESS_AUD,
      algorithms: ['RS256'],
      requiredClaims: ['exp', 'email'],
    })
    return Boolean(payload.email)
  } catch {
    return false
  }
}
