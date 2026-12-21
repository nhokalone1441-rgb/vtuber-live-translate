load('helper.js');
function execute(query, page) {
    query = cgText(query);
    var p = cgQueryPage(query, page || "1");
    try {
        var path;
        if (query.indexOf("/api/v1/") === 0) path = query + (query.indexOf("?") >= 0 ? "&" : "?") + "page=" + p;
        else if (/^https?:\\/\\//i.test(query)) {
            var m = query.match(/\\/api\\/v1\\/([^?#]+)/);
            if (!m) return Response.error("Đường dẫn danh mục không hợp lệ.");
            path = "/api/v1/" + m[1] + "?page=" + p;
        } else {
            if (!query) return Response.error("Nhập tên phim cần tìm.");
            path = "/api/v1/search?q=" + encodeURIComponent(query) + "&page=" + p;
        }
        var data = cgApiList(path), items = cgItems(data), pagination = data.pagination || {};
        var next = "", totalPages = Number(pagination.total_pages);
        if (items.length && isFinite(totalPages) && totalPages > p) next = String(p + 1);
        else if (items.length && pagination.dramas_has_more) next = String(p + 1);
        return Response.success(items, next);
    } catch (e) { return Response.error("ChengguoDJ: " + String(e.message || e)); }
}