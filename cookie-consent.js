!function() {
  var CONSENT_KEY = "cookie_consent";
  var analyticsLoaded = false;

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch(e) { return null; }
  }

  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch(e) {}
    document.cookie = CONSENT_KEY + "=" + value + ";path=/;max-age=15552000;SameSite=Lax";
  }

  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    // Google Tag Manager
    (function(w,d,s,l,i) {
      w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});
      var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";
      j.async=!0;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;
      f.parentNode.insertBefore(j,f);
    })(window,document,"script","dataLayer","GTM-KN5S7L9T");

    // Google Analytics
    var ga = document.createElement("script");
    ga.async = !0;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=G-9799VQEN18";
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", "G-9799VQEN18");

    // PostHog
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey identify setPersonProperties".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init("phc_mLcIEFW8RjtCARafw8Mv1qsCVsu9C18nIsdNWvGGCKi", {api_host: "https://eu.i.posthog.com"});
  }

  function hideBanner() {
    var b = document.getElementById("cookie-banner");
    if (b) {
      b.style.opacity = "0";
      b.style.transform = "translateY(20px)";
      setTimeout(function() { b.style.display = "none"; }, 300);
    }
  }

  function showBanner() {
    if (document.getElementById("cookie-banner")) return;

    // Inject CSS
    var style = document.createElement("style");
    style.textContent = [
      "@keyframes ccSlideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}",
      "#cookie-banner{position:fixed;bottom:16px;left:16px;right:16px;z-index:999999;display:flex;justify-content:center;pointer-events:none;transition:opacity 0.3s,transform 0.3s;}",
      "#cookie-banner *{pointer-events:auto;}",
      "#cb-card{max-width:520px;width:100%;background:#ffffff;border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,0.12);padding:28px 32px;font-family:Inter,system-ui,-apple-system,sans-serif;animation:ccSlideIn 0.4s ease;}",
      "#cb-card h3{margin:0 0 6px;font-size:18px;font-weight:700;color:#111;display:flex;align-items:center;gap:10px;}",
      "#cb-card .cb-subtitle{font-size:13px;color:#005db1;font-weight:600;margin:0 0 14px;letter-spacing:0.3px;}",
      "#cb-card p{margin:0 0 12px;font-size:14px;line-height:1.65;color:#444;}",
      "#cb-card .cb-services{margin:0 0 20px;padding:14px 16px;background:#f0f6ff;border-radius:10px;font-size:13px;line-height:1.7;color:#333;}",
      "#cb-card .cb-services strong{color:#005db1;}",
      "#cb-card .cb-buttons{display:flex;gap:10px;flex-wrap:wrap;}",
      "#cb-card .cb-btn{flex:1;min-width:140px;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;transition:all 0.2s;border:none;text-align:center;}",
      "#cb-card .cb-accept{background:#005db1;color:#fff;}",
      "#cb-card .cb-accept:hover{background:#004a8f;transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,93,177,0.3);}",
      "#cb-card .cb-reject{background:#fff;color:#333;border:1.5px solid #ddd;}",
      "#cb-card .cb-reject:hover{background:#f5f5f5;border-color:#bbb;}",
      "@media(max-width:560px){#cb-card{padding:22px 20px;margin:0 4px;}#cb-card h3{font-size:16px;}#cb-card p{font-size:13px;}}"
    ].join("");
    document.head.appendChild(style);

    // Build banner
    var banner = document.createElement("div");
    banner.id = "cookie-banner";

    var card = document.createElement("div");
    card.id = "cb-card";

    // Title with cookie emoji
    var title = document.createElement("h3");
    title.innerHTML = "\uD83C\uDF6A Cookies auf unserer Seite";

    var subtitle = document.createElement("div");
    subtitle.className = "cb-subtitle";
    subtitle.textContent = "Kurz erklaert \u2013 einfach und verstaendlich";

    var text = document.createElement("p");
    text.textContent = "Cookies sind kleine Dateien, die auf deinem Geraet gespeichert werden. Sie helfen uns zu verstehen, wie unsere Website genutzt wird, damit wir sie fuer dich verbessern koennen. Deine persoenlichen Daten werden dabei nicht weitergegeben.";

    var services = document.createElement("div");
    services.className = "cb-services";
    services.innerHTML = "<strong>Diese Dienste nutzen wir:</strong><br>\u2022 Google Analytics \u2013 zeigt uns, welche Seiten beliebt sind<br>\u2022 Google Tag Manager \u2013 hilft uns, die Website zu optimieren<br>\u2022 PostHog \u2013 hilft uns, Probleme zu finden und zu beheben";

    var buttons = document.createElement("div");
    buttons.className = "cb-buttons";

    var acceptBtn = document.createElement("button");
    acceptBtn.className = "cb-btn cb-accept";
    acceptBtn.textContent = "Ja, einverstanden";

    var rejectBtn = document.createElement("button");
    rejectBtn.className = "cb-btn cb-reject";
    rejectBtn.textContent = "Nur das Noetigste";

    buttons.appendChild(acceptBtn);
    buttons.appendChild(rejectBtn);
    card.appendChild(title);
    card.appendChild(subtitle);
    card.appendChild(text);
    card.appendChild(services);
    card.appendChild(buttons);
    banner.appendChild(card);
    document.body.appendChild(banner);

    acceptBtn.addEventListener("click", function() {
      setConsent("all");
      hideBanner();
      loadAnalytics();
    });

    rejectBtn.addEventListener("click", function() {
      setConsent("necessary");
      hideBanner();
    });
  }

  // Main
  var consent = getConsent();
  if (consent === "all") {
    loadAnalytics();
  } else if (!consent) {
    if (document.body) { showBanner(); }
    else { document.addEventListener("DOMContentLoaded", showBanner); }
    setTimeout(showBanner, 500);
    setTimeout(showBanner, 1500);
  }
}();
