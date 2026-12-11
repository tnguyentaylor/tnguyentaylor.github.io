// MYbloXX Community Refresh — 2026-12-10
// Standalone, conservative PAC rules. Not an official MYXXdev release.
// Returns DIRECT for all non-blocked hosts; blackholes listed ad/tracker domains.
// HTTPS interception is NOT performed; browser/app behavior may vary.
// Hosts may bypass PAC settings. PAC is not a universal ad blocker.
// Compatibility edition: block selected advertising networks; allow analytics, error reporting and app-link services.


var MYBLOXX_ALLOW = 'tiktok.com|tiktokcdn.com|tiktokv.com|byteoversea.com|bytedance.com|temu.com|temu.to|kwcdn.com|pinduoduo.com|paypal.com|paypalobjects.com|stripe.com|stripe.network|shopify.com|shopifycdn.com|shop.app|amazon.com|amazonaws.com|amazonpay.com|cloudfront.net|akamaihd.net|akamaized.net|cloudflare.com|hcaptcha.com|recaptcha.net|google.com|gstatic.com|apple.com|icloud.com'.split('|');
var MYBLOXX_BLOCK = '3lift.com|adcolony.com|adform.net|adnxs.com|adroll.com|adsrvr.org|bidswitch.net|casalemedia.com|chartboost.com|criteo.com|criteo.net|doubleclick.net|fyber.com|googleadservices.com|googlesyndication.com|inmobi.com|openx.net|outbrain.com|popads.net|popcash.net|propellerads.net|pubmatic.com|rubiconproject.com|smartadserver.com|taboola.com|tapjoy.com|teads.tv|triplelift.com|unityads.unity3d.com|vungle.com|yieldmo.com'.split('|');
function domainMatch(host, domain) {
  return host === domain || (host.length > domain.length && host.slice(-(domain.length + 1)) === '.' + domain);
}
function FindProxyForURL(url, host) {
  host = (host || '').toLowerCase().replace(/\.$/, '');
  if (!host || isPlainHostName(host) || shExpMatch(host, '*.local')) return 'DIRECT';
  for (var i = 0; i < MYBLOXX_ALLOW.length; i++) {
    if (domainMatch(host, MYBLOXX_ALLOW[i])) return 'DIRECT';
  }
  for (var j = 0; j < MYBLOXX_BLOCK.length; j++) {
    if (domainMatch(host, MYBLOXX_BLOCK[j])) return 'PROXY 127.0.0.1:9';
  }
  return 'DIRECT';
}
