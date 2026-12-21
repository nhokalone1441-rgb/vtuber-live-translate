load('helper.js');
function execute(url) {
    var slug = cgSlugFromUrl(url);
    if (!slug) return Response.error("Không xác định được mã phim ChengguoDJ.");
    try {
        var data = cgDetail(slug);
        var item = cgItem({
            slug: data.slug || slug, title: data.title, cover: data.cover,
            cover_fallback_url: data.cover_fallback_url, intro: data.intro,
            channel: data.channel, total_episode_count: data.total_episode_count,
            published_episode_count: data.published_episode_count, tags: data.tags
        });
        var eps = cgEpisodes(data), tags = [];
        if (data.channel && data.channel.name) tags.push(cgTranslate(data.channel.name));
        if (data.tags instanceof Array) {
            for (var i = 0; i < data.tags.length; i++) {
                var t = cgTranslate(typeof data.tags[i] === "string" ? data.tags[i] : data.tags[i].name);
                if (t && tags.indexOf(t) < 0) tags.push(t);
            }
        }
        var completed = data.serial_status === "completed" || data.status === "completed";
        var desc = cgTranslate(data.intro), detailText = "";
        if (data.published_episode_count) detailText += "Đã phát hành: " + data.published_episode_count + " tập";
        if (data.total_episode_count) detailText += (detailText ? " · " : "") + "Tổng: " + data.total_episode_count + " tập";
        if (eps.length) detailText += (detailText ? " · " : "") + "Có thể xem: " + eps.length + " tập";
        return Response.success({
            name: item ? item.name : cgTranslate(data.title),
            author: cgTranslate("橙果短剧"),
            cover: item ? item.cover : cgPlainCover(data),
            referrerpolicy: "no-referrer",
            description: desc, detail: detailText,
            url: CG_SITE + "/drama/" + encodeURIComponent(slug),
            type: "video", format: "series", ongoing: !completed, nsfw: false,
            locale: "vi_VN",
            genres: tags.map(function (tag) { return { title: tag, input: "/api/v1/dramas", script: "search.js" }; })
        });
    } catch (e) { return Response.error("Không tải được chi tiết phim: " + String(e.message || e)); }
}