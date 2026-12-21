// ChengguoDJ API bridge. Rhino-compatible ES5; shared by all scripts via load().
var CG_SITE = "https://chengguodj.com";
var CG_API = "https://api2.chengguodj.com";
var CG_PIC_HOST = "https://imgpublic.ycomesc.live";
var CG_CRYPT_KEY = "2acf7e91e9864673";
var CG_CRYPT_IV = "1c29882d3ddfcfd6";
var CG_SIGN_KEY = "5589d41f92a597d016b037ac37db243d";
var CG_CHANNELS = [
    { code: "yuanchuang", name: "橙果原创" },
    { code: "aiduanju", name: "AI短剧" },
    { code: "zhenren", name: "真人短剧" },
    { code: "mogai", name: "AI魔改" },
    { code: "manju", name: "AI漫剧" }
];

function cgText(value) {
    if (value === null || value === undefined) return "";
    return String(value).replace(/\\s+/g, " ").replace(/^\\s+|\\s+$/g, "");
}
// VBook Quick Translator: translates extension-rendered strings only.
// It is not a documented hook for injecting translation into the live website DOM.
function cgTranslate(value, options) {
    var text = cgText(value);
    if (!text) return "";
    try {
        if (typeof Qt !== "undefined" && Qt.translate) {
            var result = Qt.translate(text, "vp", options || {});
            if (result && result.translateText) return cgText(result.translateText);
        }
    } catch (e) {}
    return text;
}
function cgHexDigest(wordArray) { return wordArray.toString(CryptoJS.enc.Hex); }
function cgAesEncode(obj) {
    var key = CryptoJS.enc.Utf8.parse(CG_CRYPT_KEY);
    var iv = CryptoJS.enc.Utf8.parse(CG_CRYPT_IV);
    return CryptoJS.AES.encrypt(JSON.stringify(obj || {}), key, { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }).ciphertext.toString(CryptoJS.enc.Base64);
}
function cgAesDecode(cipherText) {
    var key = CryptoJS.enc.Utf8.parse(CG_CRYPT_KEY);
    var iv = CryptoJS.enc.Utf8.parse(CG_CRYPT_IV);
    var cipher = CryptoJS.enc.Base64.parse(String(cipherText || "").replace(/ /g, "+"));
    var decrypted = CryptoJS.AES.decrypt({ ciphertext: cipher }, key, { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 });
    return decrypted.toString(CryptoJS.enc.Utf8);
}
function cgSignature(fields) {
    var keys = [], k;
    for (k in fields) if (fields.hasOwnProperty(k) && k !== "sign" && k !== "_ver" && fields[k] !== null && fields[k] !== undefined) keys.push(k);
    keys.sort();
    var parts = [], i;
    for (i = 0; i < keys.length; i++) {
        k = keys[i];
        var val = String(fields[k]);
        if (k === "data") val = val.replace(/ /g, "+");
        parts.push(k + "=" + val);
    }
    return cgHexDigest(CryptoJS.MD5(cgHexDigest(CryptoJS.SHA256(parts.join("&") + CG_SIGN_KEY))));
}
function cgApi(path, body, jsonBody) {
    var headers = { "Accept": "application/json", "Origin": CG_SITE }, payload;
    if (jsonBody) {
        headers["Content-Type"] = "application/json";
        payload = JSON.stringify(body || {});
    } else {
        var fields = { "_ver": "v0", "data": cgAesEncode(body || {}), "timestamp": String(Math.floor(new Date().getTime() / 1000)), "client": "ios" };
        fields.sign = cgSignature(fields);
        headers["Content-Type"] = "application/x-www-form-urlencoded";
        payload = "_ver=" + encodeURIComponent(fields._ver) + "&client=" + encodeURIComponent(fields.client) + "&data=" + encodeURIComponent(fields.data) + "&sign=" + encodeURIComponent(fields.sign) + "&timestamp=" + encodeURIComponent(fields.timestamp);
    }
    var response = fetch(CG_API + path, { method: "POST", headers: headers, body: payload, timeout: 30000 });
    if (!response || !response.ok) throw new Error("ChengguoDJ API trả lỗi " + (response ? response.status : "network"));
    var envelope;
    try { envelope = response.json(); } catch (e) { throw new Error("API trả dữ liệu không phải JSON"); }
    if (!envelope || typeof envelope.data !== "string") throw new Error("API envelope không đúng cấu trúc");
    var decoded;
    try { decoded = JSON.parse(cgAesDecode(envelope.data)); } catch (e2) { throw new Error("Không giải mã được dữ liệu API"); }
    if (!decoded || decoded.success === false) throw new Error((decoded && decoded.error && decoded.error.message) || "API báo yêu cầu thất bại");
    return decoded.data || {};
}
function cgApiList(path) { return cgApi(path, {}, false); }
function cgNormalizeImageUrl(url) {
    url = cgText(url);
    if (!url) return "";
    if (url.indexOf("//") === 0) return "https:" + url;
    if (/^https?:\\/\\//i.test(url)) {
        if (/(gyezbp\\.cn|mmgbaa\\.cn|chengguopic\\.|cglive\\.)/i.test(url)) return url.replace(/^https?:\\/\\/[^/]+/i, CG_PIC_HOST);
        return url;
    }
    return CG_SITE + (url.charAt(0) === "/" ? "" : "/") + url;
}
function cgPlainCover(row) {
    if (!row) return "";
    var cover = row.cover;
    var primary = typeof cover === "string" ? cover : (cover && (cover.url || cover.src)) || "";
    var nestedFallback = cover && typeof cover === "object" ? (cover.fallback_url || cover.fallback || "") : "";
    var fallback = nestedFallback || row.cover_fallback_url || row.coverFallbackUrl || "";
    return cgNormalizeImageUrl(primary) || cgNormalizeImageUrl(fallback);
}
function cgItem(row) {
    if (!row || !row.slug) return null;
    var title = cgTranslate(row.title);
    if (!title) return null;
    // Deliberately omit type:"short": that flag sends VBook to short-feed mode
    // and can bypass the normal detail/episode navigation.
    var item = { name: title, link: CG_SITE + "/drama/" + encodeURIComponent(String(row.slug)) };
    var cover = cgPlainCover(row);
    if (cover) { item.cover = cover; item.referrerpolicy = "no-referrer"; }
    var intro = cgTranslate(row.intro);
    if (intro) item.description = intro.substring(0, 1200);
    var channel = row.channel || row.line;
    if (channel && channel.name) item.tag = cgTranslate(channel.name);
    else if (row.published_episode_count) item.tag = String(row.published_episode_count) + " tập";
    return item;
}
function cgItems(data) {
    var rows = data && data.items instanceof Array ? data.items : (data && data.dramas instanceof Array ? data.dramas : []);
    var out = [], seen = {}, i;
    for (i = 0; i < rows.length; i++) {
        var item = cgItem(rows[i]);
        if (item && !seen[item.link]) { seen[item.link] = true; out.push(item); }
    }
    return out;
}
function cgSlugFromUrl(url) {
    var m = String(url || "").match(/\\/(?:drama|play)\\/([A-Za-z0-9_-]+)/i);
    return m ? m[1] : "";
}
function cgDetail(slug) {
    if (!/^[A-Za-z0-9_-]+$/.test(String(slug || ""))) throw new Error("Mã phim không hợp lệ");
    var data = cgApiList("/api/v1/dramas/" + encodeURIComponent(slug));
    if (!data || (!data.slug && !data.title)) throw new Error("Không đọc được chi tiết phim");
    return data;
}
function cgEpisodes(detail) {
    var rows = detail && detail.episodes instanceof Array ? detail.episodes : [];
    var eps = [], seen = {}, i;
    for (i = 0; i < rows.length; i++) {
        var n = Number(rows[i].number);
        if (!isFinite(n) || n < 0 || Math.floor(n) !== n || seen[String(n)]) continue;
        seen[String(n)] = true;
        var epTitle = cgTranslate(rows[i].title, { chapter_name: true, first_capitalize: true });
        eps.push({ number: n, title: epTitle || ("Tập " + n), duration: Number(rows[i].duration_seconds) || 0 });
    }
    eps.sort(function (a, b) { return a.number - b.number; });
    return eps;
}
function cgQueryPage(query, page) {
    var p = parseInt(page, 10);
    return isNaN(p) || p < 1 ? 1 : p;
}