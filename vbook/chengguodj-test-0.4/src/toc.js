load('helper.js');
function execute(url) {
    var slug = cgSlugFromUrl(url);
    if (!slug) return Response.error("Không xác định được mã phim.");
    try {
        var data = cgDetail(slug), eps = cgEpisodes(data);
        if (!eps.length) return Response.error("Phim chưa có tập công khai để xem.");
        var out = [];
        for (var i = 0; i < eps.length; i++) {
            out.push({
                name: eps[i].title,
                url: CG_SITE + "/play/" + encodeURIComponent(slug) + "/" + eps[i].number,
                description: eps[i].duration ? (Math.floor(eps[i].duration / 60) + ":" + ("0" + (eps[i].duration % 60)).slice(-2)) : "",
                lock: false, pay: false
            });
        }
        return Response.success(out);
    } catch (e) { return Response.error("Không tải được danh sách tập: " + String(e.message || e)); }
}