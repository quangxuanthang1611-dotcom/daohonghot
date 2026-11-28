/* =====================================================================
   ĐĂNG NHẬP TRANG QUẢN TRỊ BẰNG GITHUB — bước 1
   Cloudflare Pages tự chạy file này khi mở /api/auth.
   Cần 2 biến môi trường trên Cloudflare: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET
   ===================================================================== */
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);

  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return new Response(
      "Chưa cài GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET trong Cloudflare Pages → Settings → Variables and Secrets.",
      { status: 500, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }

  const state = crypto.randomUUID();
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  authorize.searchParams.set("redirect_uri", `${url.origin}/api/callback`);
  authorize.searchParams.set("scope", url.searchParams.get("scope") || "repo,user");
  authorize.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      "Set-Cookie": `oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      "Cache-Control": "no-store",
    },
  });
}
