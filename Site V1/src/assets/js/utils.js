var ReactGA = null;

export function vh(v) {
  var h = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
  return (v * h) / 100;
}

export function vw(v) {
  var w = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
  return (v * w) / 100;
}

export function isMobile() {
  try{ document.createEvent("TouchEvent"); return true; }
  catch(e){ return false; }
}

export function initializeReactGA(gaObject, trackingId) {
  ReactGA = gaObject;
  ReactGA.initialize(trackingId);
}

export function setPageView(url) {
  ReactGA.pageview(url)
}