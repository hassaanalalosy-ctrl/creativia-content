"""Download images for a post into posts/<id>/img/ (runs in GitHub Actions, which has open internet).
Reads posts/<id>/images.json: a list of entries, each with "name" and one of
  {"wiki": "Page_title"}                      -> the page's main image on English Wikipedia
  {"file": "File:Name.jpg", "site": "en.wikipedia.org"} -> one file page (any MediaWiki site)
  {"search": "query", "site": "gta.fandom.com", "n": 4}   -> top n File: search hits, saved as name-1..n
  {"page": "Page_title", "site": "...", "match": "regex", "n": 5}  -> images used on a wiki page (file name filtered by regex)
  {"cat": "Category:Name", "site": "commons.wikimedia.org", "match": "regex", "n": 5} -> files of a category
  {"url": "https://..."}                     -> direct download
Writes posts/<id>/img/index.json with what was saved and where it came from.
Usage: python3 scripts/fetch_images.py <post-id>
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

LAST_META = {}
MAX_WIDTH = 2400  # ask MediaWiki for a resized copy, not the original
MAX_BYTES = 25 * 1024 * 1024

UA = {"User-Agent": "CreativiaBot/1.0 (https://instagram.com/creativia.mag)"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    for i in range(5):  # Wikimedia answers 429 when asked too fast: wait as told, then try again
        try:
            time.sleep(0.4)
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(), r.headers.get("content-type", "")
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or i == 4:
                raise
            ra = e.headers.get("Retry-After", "")
            time.sleep(min(60, int(ra) if ra.isdigit() else 5 * (i + 1)))


def api(site, **params):
    params.update(format="json", formatversion="2")
    path = "/w/api.php" if "wikipedia" in site or "wikimedia" in site else "/api.php"
    data, _ = get("https://" + site + path + "?" + urllib.parse.urlencode(params))
    return json.loads(data)


def file_url(site, title):
    q = api(site, action="query", titles=title, prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=MAX_WIDTH)
    pages = q.get("query", {}).get("pages", [])
    if pages and pages[0].get("imageinfo"):
        info = pages[0]["imageinfo"][0]
        meta = info.get("extmetadata") or {}
        LAST_META.clear()
        for k in ("Artist", "LicenseShortName", "DateTimeOriginal", "ImageDescription"):
            if k in meta:
                LAST_META[k] = re.sub(r"<[^>]+>", "", str(meta[k].get("value", ""))).strip()[:300]
        return info.get("thumburl") or info["url"]
    return None


def save(out, name, url, index, src):
    data, ctype = get(url)
    if len(data) > MAX_BYTES:  # GitHub rejects files over 100 MB; stay well under
        print("skipped (too big)", name, len(data), url)
        LAST_META.clear()
        return
    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or ".jpg"
    if ext not in (".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"):
        ext = ".png" if "png" in ctype else ".jpg"
    fn = name + ext
    with open(os.path.join(out, fn), "wb") as f:
        f.write(data)
    entry = {"name": name, "file": fn, "url": url, "source": src, "bytes": len(data)}
    if LAST_META and "url" not in src[:0]:
        entry["meta"] = dict(LAST_META)
    LAST_META.clear()
    index.append(entry)
    print("saved", fn, len(data), url)


def main():
    pid = sys.argv[1]
    root = os.path.join(os.path.dirname(__file__), "..", "posts", pid)
    entries = json.load(open(os.path.join(root, "images.json"), encoding="utf-8"))
    out = os.path.join(root, "img")
    os.makedirs(out, exist_ok=True)
    index = []
    for e in entries:
        name = e["name"]
        try:
            if "url" in e:
                save(out, name, e["url"], index, e["url"])
            elif "wiki" in e:
                site = e.get("site", "en.wikipedia.org")
                q = api(site, action="query", titles=e["wiki"], prop="pageimages", piprop="thumbnail|original", pithumbsize=MAX_WIDTH, redirects=1)
                pg = q["query"]["pages"][0]
                url = (pg.get("thumbnail") or pg.get("original") or {}).get("source")
                if url:
                    save(out, name, url, index, "https://%s/wiki/%s" % (site, e["wiki"]))
                else:
                    print("no page image for", e["wiki"])
            elif "file" in e:
                site = e.get("site", "en.wikipedia.org")
                url = file_url(site, e["file"])
                if url:
                    save(out, name, url, index, "https://%s/wiki/%s" % (site, e["file"]))
                else:
                    print("file not found", e["file"])
            elif "page" in e or "cat" in e:
                site = e.get("site", "en.wikipedia.org" if "page" in e else "commons.wikimedia.org")
                if "page" in e:
                    q = api(site, action="query", titles=e["page"], prop="images", imlimit=500, redirects=1)
                    files = [x["title"] for x in (q.get("query", {}).get("pages") or [{}])[0].get("images", [])]
                else:
                    q = api(site, action="query", list="categorymembers", cmtitle=e["cat"], cmtype="file", cmlimit=500)
                    files = [x["title"] for x in q.get("query", {}).get("categorymembers", [])]
                files = [t for t in files if re.search(e.get("match", r"\.(jpe?g|png|webp|svg)$"), t, re.I)]
                print(name, len(files), "files", files[:30], q.get("error", ""))
                for i, t in enumerate(files[:e.get("n", 4)], 1):
                    url = file_url(site, t)
                    if url:
                        save(out, "%s-%d" % (name, i), url, index, "https://%s/wiki/%s" % (site, t))
            elif "search" in e:
                site = e.get("site", "en.wikipedia.org")
                q = api(site, action="query", list="search", srsearch=e["search"], srnamespace=6, srlimit=e.get("n", 4))
                print(name, "hits", len(q.get("query", {}).get("search", [])), q.get("error", ""))
                for i, hit in enumerate(q.get("query", {}).get("search", []), 1):
                    url = file_url(site, hit["title"])
                    if url:
                        save(out, "%s-%d" % (name, i), url, index, "https://%s/wiki/%s" % (site, hit["title"]))
        except Exception as ex:  # keep going; the index shows what is missing
            print("failed", name, ex)
    json.dump(index, open(os.path.join(out, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
