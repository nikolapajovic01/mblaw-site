// Renders /sitemap.xml as a readable, clickable page when a person opens it in a
// browser. Chrome removed XSLT, so the old sitemap.xsl stylesheet no longer works.
// Crawlers never run this: they read the XML, which stays unchanged.
(function () {
  var SM = "http://www.sitemaps.org/schemas/sitemap/0.9";
  var XHTML = "http://www.w3.org/1999/xhtml";

  var SECTIONS = [
    { key: "main", title: "Glavne stranice" },
    { key: "practice", title: "Oblasti rada" },
    { key: "team", title: "Tim" },
    { key: "blog", title: "Blog" },
    { key: "legal", title: "Pravne informacije" },
  ];

  var MAIN_LABELS = {
    "": "Početna",
    "/o-nama": "O nama",
    "/oblasti-rada": "Oblasti rada",
    "/tim": "Tim",
    "/blog": "Blog",
    "/kontakt": "Kontakt",
    "/politika-privatnosti": "Politika privatnosti",
    "/uslovi-koriscenja": "Uslovi korišćenja",
  };

  var LANG_LABELS = { "sr-Latn": "SR", en: "EN", ru: "RU" };

  var CSS =
    ":root{color-scheme:light}" +
    "body{margin:0;background:#EDE9E1;color:#171512;font-family:Helvetica,Arial,sans-serif}" +
    "main{max-width:1080px;margin:0 auto;padding:48px 24px 80px}" +
    ".kicker{margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#C78B3E}" +
    "h1{margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:36px;letter-spacing:-.02em}" +
    ".lead{margin:0 0 36px;max-width:44em;font-size:15px;line-height:1.6;color:#5C574E}" +
    ".lead a{color:#171512}" +
    "nav.toc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 40px}" +
    "nav.toc a{padding:7px 12px;border:1px solid #C9C0AF;font-size:12px;letter-spacing:.06em;color:#171512;text-decoration:none;background:#F6F2EA}" +
    "nav.toc a:hover{border-color:#C78B3E;color:#C78B3E}" +
    "section{margin:0 0 44px}" +
    "h2{display:flex;align-items:baseline;gap:10px;margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid #171512;font-family:Georgia,serif;font-size:22px}" +
    "h2 span{font-family:Helvetica,Arial,sans-serif;font-size:12px;font-weight:600;color:#8C877D}" +
    "ul{list-style:none;margin:0;padding:0}" +
    "li{display:grid;grid-template-columns:1fr auto;gap:6px 20px;align-items:center;padding:14px 4px;border-bottom:1px solid #D5CDC0}" +
    "li:hover{background:#F6F2EA}" +
    ".title{font-family:Georgia,serif;font-size:17px;color:#171512;text-decoration:none}" +
    ".title:hover{color:#C78B3E}" +
    ".sub{grid-column:1;font-size:12.5px;color:#8C877D;word-break:break-all}" +
    ".langs{grid-row:1 / span 2;grid-column:2;display:flex;gap:6px}" +
    ".langs a{min-width:30px;padding:5px 0;text-align:center;border:1px solid #C9C0AF;font-size:11px;font-weight:600;letter-spacing:.08em;color:#5C574E;text-decoration:none}" +
    ".langs a:hover{border-color:#C78B3E;background:#C78B3E;color:#fff}" +
    "@media (max-width:600px){h1{font-size:28px}li{grid-template-columns:1fr}.langs{grid-row:auto;grid-column:1}}";

  function el(name, attrs, children) {
    var node = document.createElementNS(XHTML, name);
    for (var key in attrs || {}) node.setAttribute(key, attrs[key]);
    (children || []).forEach(function (child) {
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function pathOf(href) {
    try {
      return new URL(href).pathname.replace(/\/+$/, "");
    } catch (e) {
      return href;
    }
  }

  // "/sr/oblasti-rada/radno-pravo" -> "/oblasti-rada/radno-pravo"
  function withoutLocale(path) {
    return path.replace(/^\/(sr|en|ru)(?=\/|$)/, "");
  }

  function sectionOf(path) {
    if (path === "/politika-privatnosti" || path === "/uslovi-koriscenja") return "legal";
    if (path.indexOf("/oblasti-rada/") === 0) return "practice";
    if (path.indexOf("/tim/") === 0) return "team";
    if (path.indexOf("/blog/") === 0) return "blog";
    return "main";
  }

  // "poreska-kontrola-firme" -> "Poreska kontrola firme"
  function slugTitle(path) {
    var slug = path.split("/").pop() || "";
    var text = decodeURIComponent(slug).replace(/-/g, " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function formatDate(value) {
    var date = new Date(value);
    if (isNaN(date)) return "";
    return date.toLocaleDateString("sr-Latn-RS", { day: "numeric", month: "long", year: "numeric" });
  }

  function render(titles) {
    var root = document.documentElement;
    if (!root || root.localName !== "urlset") return;

    var urls = Array.prototype.slice.call(root.getElementsByTagNameNS(SM, "url"));
    var groups = {};
    var seen = {};

    urls.forEach(function (url) {
      var locNode = url.getElementsByTagNameNS(SM, "loc")[0];
      if (!locNode) return;
      var loc = locNode.textContent.trim();
      var links = Array.prototype.slice
        .call(url.getElementsByTagNameNS(XHTML, "link"))
        .filter(function (link) {
          return link.getAttribute("rel") === "alternate";
        });

      // One row per page: its language versions share the same x-default link.
      var fallback = links.filter(function (link) {
        return link.getAttribute("hreflang") === "x-default";
      })[0];
      var key = fallback ? fallback.getAttribute("href") : loc;
      if (seen[key]) return;
      seen[key] = true;

      var primary = fallback ? fallback.getAttribute("href") : loc;
      var path = withoutLocale(pathOf(primary));
      var section = sectionOf(path);
      var versions = links
        .filter(function (link) {
          return link.getAttribute("hreflang") !== "x-default";
        })
        .map(function (link) {
          return { lang: link.getAttribute("hreflang"), href: link.getAttribute("href") };
        });
      if (versions.length === 0) {
        var code = (pathOf(loc).match(/^\/(sr|en|ru)/) || [])[1] || "sr";
        versions = [{ lang: code === "sr" ? "sr-Latn" : code, href: loc }];
      }
      var lastmodNode = url.getElementsByTagNameNS(SM, "lastmod")[0];

      (groups[section] = groups[section] || []).push({
        title: MAIN_LABELS.hasOwnProperty(path)
          ? MAIN_LABELS[path]
          : titles[pathOf(primary)] || slugTitle(path),
        href: primary,
        sub: section === "blog" && lastmodNode ? formatDate(lastmodNode.textContent) : pathOf(primary),
        versions: versions,
      });
    });

    var toc = el("nav", { class: "toc" });
    var sections = [];
    SECTIONS.forEach(function (meta) {
      var rows = groups[meta.key];
      if (!rows || rows.length === 0) return;
      toc.appendChild(el("a", { href: "#" + meta.key }, [meta.title + " (" + rows.length + ")"]));
      sections.push(
        el("section", { id: meta.key }, [
          el("h2", {}, [meta.title, el("span", {}, [String(rows.length)])]),
          el(
            "ul",
            {},
            rows.map(function (row) {
              return el("li", {}, [
                el("a", { class: "title", href: row.href }, [row.title]),
                el("span", { class: "sub" }, [row.sub]),
                el(
                  "span",
                  { class: "langs" },
                  row.versions.map(function (version) {
                    return el("a", { href: version.href, hreflang: version.lang, title: version.href }, [
                      LANG_LABELS[version.lang] || version.lang,
                    ]);
                  })
                ),
              ]);
            })
          ),
        ])
      );
    });

    var html = el("html", { lang: "sr" }, [
      el("head", {}, [
        el("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
        el("title", {}, ["Sitemap - MB Law"]),
        el("style", {}, [CSS]),
      ]),
      el("body", {}, [
        el(
          "main",
          {},
          [
            el("p", { class: "kicker" }, ["MB Law"]),
            el("h1", {}, ["Mapa sajta"]),
            el("p", { class: "lead" }, [
              "Sve stranice sajta, grupisane po celinama. Kliknite naslov za stranicu ili oznaku jezika za tu verziju. Ovo je XML sitemap koji čitaju Google i AI pretraživači (ukupno " +
                urls.length +
                " adresa).",
            ]),
            toc,
          ].concat(sections)
        ),
      ]),
    ]);

    document.replaceChild(html, root);
  }

  // Real titles (with č, ć, š, ž, đ) come from /sitemap-titles.json; if that fails,
  // titles are made from the URL slug instead.
  function start() {
    fetch("/sitemap-titles.json")
      .then(function (response) {
        return response.ok ? response.json() : {};
      })
      .catch(function () {
        return {};
      })
      .then(render);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
