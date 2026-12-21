function execute() {
    return Response.success([
        { title: "Phim hot · 热播榜", input: "/api/v1/dramas", script: "search.js" },
        { title: "Phim gốc ChengGuo · 橙果原创", input: "/api/v1/channels/yuanchuang", script: "search.js" },
        { title: "Phim ngắn AI · AI短剧", input: "/api/v1/channels/aiduanju", script: "search.js" },
        { title: "Phim người thật · 真人短剧", input: "/api/v1/channels/zhenren", script: "search.js" },
        { title: "AI cải biên · AI魔改", input: "/api/v1/channels/mogai", script: "search.js" },
        { title: "Hoạt hình AI · AI漫剧", input: "/api/v1/channels/manju", script: "search.js" }
    ]);
}