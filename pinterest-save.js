/*
 * Fills each Save to Pinterest link from this page's canonical URL,
 * og:image, and title + short description.
 * A portrait pin image (pin-*.jpg, about 2:3) wins over og:image when one exists.
 * The href is also a plain new-tab fallback if pinit.js does not run.
 */
(function () {
  /* slug -> absolute image URL. Empty until a pin-*.jpg is added under /images. */
  var PIN_BY_SLUG = {};

  function meta(key) {
    var nodes = document.querySelectorAll("meta[property='" + key + "'], meta[name='" + key + "']");
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute("content");
      if (value && value.trim()) return value.trim();
    }
    return "";
  }

  function canonicalUrl() {
    var link = document.querySelector('link[rel="canonical"]');
    var href = link && link.getAttribute("href");
    return (href || meta("og:url") || window.location.href).trim();
  }

  function absoluteUrl(url, base) {
    try {
      return new URL(url, base).href;
    } catch (err) {
      return url;
    }
  }

  function pageTitle() {
    var title = meta("og:title") || document.title || "";
    return title.replace(/\s+[|—–-]\s+From Bed to Bar\s*$/i, "").trim();
  }

  function pageDescription() {
    return (meta("description") || meta("og:description") || "").replace(/\s+/g, " ").trim();
  }

  function slugFrom(url) {
    var path = url;
    try {
      path = new URL(url).pathname;
    } catch (err) {
      path = url;
    }
    path = path.replace(/\/+$/, "");
    var parts = path.split("/");
    var slug = parts[parts.length - 1] || "home";
    try {
      return decodeURIComponent(slug);
    } catch (err) {
      return slug;
    }
  }

  function pinRatioOk(img) {
    var w = parseInt(img.getAttribute("width"), 10);
    var h = parseInt(img.getAttribute("height"), 10);
    if (!w || !h) return true;
    var ratio = h / w;
    return ratio >= 1.4 && ratio <= 1.7;
  }

  function pinFromDom(base) {
    var imgs = document.querySelectorAll("img[src]");
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute("src") || "";
      var file = src.split("?")[0].split("/").pop();
      if (!/^pin-.*\.jpe?g$/i.test(file)) continue;
      if (!pinRatioOk(imgs[i])) continue;
      return absoluteUrl(src, base);
    }
    return "";
  }

  function pinText(title, description) {
    var text = title;
    if (description) {
      var same = title && description.toLowerCase().indexOf(title.toLowerCase()) === 0;
      text = same ? description : (title ? title + ". " + description : description);
    }
    text = (text || "").replace(/\s+/g, " ").trim();
    if (text.length > 500) {
      text = text.slice(0, 497).replace(/\s+\S*$/, "").trim() + "...";
    }
    return text;
  }

  function apply() {
    var page = canonicalUrl();
    var slug = slugFrom(page);
    var og = meta("og:image");
    var pin = PIN_BY_SLUG[slug] || pinFromDom(page);
    var media = absoluteUrl(pin || og, page);
    var description = pinText(pageTitle(), pageDescription());
    var href = "https://www.pinterest.com/pin/create/button/"
      + "?url=" + encodeURIComponent(page)
      + "&media=" + encodeURIComponent(media)
      + "&description=" + encodeURIComponent(description);
    var links = document.querySelectorAll("a.pin-save");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", href);
      links[i].setAttribute("data-pin-url", page);
      links[i].setAttribute("data-pin-media", media);
      links[i].setAttribute("data-pin-description", description);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
})();
