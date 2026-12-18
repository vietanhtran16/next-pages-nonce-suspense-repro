import { NextResponse } from "next/server"
export function middleware(request) {
  const nonce = btoa(crypto.randomUUID())
  const csp = `script-src 'nonce-${nonce}' 'strict-dynamic'`
  const headers = new Headers(request.headers)
  headers.set("content-security-policy", csp)
  const res = NextResponse.next({ request: { headers } })
  res.headers.set("content-security-policy", csp)
  return res
}
