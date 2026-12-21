load('helper.js');
function execute(input) {
    var payload = null;
    try { payload = JSON.parse(String(input || "")); } catch (e) { payload = null; }
    if (!payload || !payload.page || !/^https:\\/\\/chengguodj\\.com\\/play\\/[A-Za-z0-9_-]+\\/\\d+/i.test(payload.page)) {
        return Response.error("Không xác định được trang phát ChengGuoDJ.");
    }
    // VBook hybrid resolver: attempt media extraction for native player first,
    // then embed the source page if extraction fails. Native CC is available
    // only if extraction succeeds; WebView fallback has documented limits.
    return Response.success({
        type: "webview", data: payload.page, host: CG_SITE,
        headers: { "Referer": CG_SITE + "/", "User-Agent": UserAgent.chrome() }
    });
}