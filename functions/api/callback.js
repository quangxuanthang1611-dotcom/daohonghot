/* =====================================================================
   ĐĂNG NHẬP TRANG QUẢN TRỊ BẰNG GITHUB — bước 2
   GitHub chuyển về đây sau khi bạn bấm "Authorize". File này đổi mã
   tạm thành token rồi gửi về cửa sổ trang quản trị.
   ===================================================================== */
const PROVIDER = "github";

function reply(status, content) {
  // Chỉ gửi token cho trang quản trị CÙNG tên miền với web
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Đang đăng nhập…</title></head>
<body style="font-family:sans-serif;padding:24px">Đang đăng nhập… cửa sổ này sẽ tự đóng.
<script>
(function () {
  var msg = ${JSON.stringify(`authorization:${PROVIDER}:${status}:${JSON.stringify(content)}`)};
  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin) return;
    if (e.data === "authorizing:${PROVIDER}") {
      window.opener && window.opener.postMessage(msg, e.origin);
      setTimeout(function () { window.close(); }, 300);
    }
  });
  window.opener && window.opener.postMessage("authorizing:${PROVIDER}", location.origin);
})();
</script></body></html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Set-Cookie": "oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0",
    },
  });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("Cookie") || "";
  const saved = (cookie.match(/(?:^|;\s*)oauth_state=([^;]+)/) || [])[1];

  if (url.searchParams.get("error")) {
    return reply("error", { provider: PROVIDER, error: url.searchParams.get("error_description") || "Bạn đã hủy đăng nhập." });
  }
  if (!code || !state || !saved || state !== saved) {
    return reply("error", { provider: PROVIDER, error: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Hãy thử lại." });
  }

  try {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", "User-Agent": "daohonghot-cms" },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    const data = await res.json();
    if (!data.access_token) {
      return reply("error", { provider: PROVIDER, error: data.error_description || "GitHub không trả về token." });
    }
    return reply("success", { provider: PROVIDER, token: data.access_token });
  } catch (e) {
    return reply("error", { provider: PROVIDER, error: "Không kết nối được tới GitHub: " + e.message });
  }
}
