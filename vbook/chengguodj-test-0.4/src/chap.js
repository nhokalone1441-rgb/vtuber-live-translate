function execute(url) {
    var m = String(url || "").match(/\\/play\\/([A-Za-z0-9_-]+)\\/(\\d+)/i);
    if (!m) return Response.error("Không đọc được mã phim và số tập từ đường dẫn.");
    return Response.success([{
        title: "Phát tập · ChengGuoDJ",
        data: JSON.stringify({ slug: m[1], episode: m[2], page: url, fallback: true })
    }]);
}