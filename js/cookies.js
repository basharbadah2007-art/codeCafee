// Cookie helpers shared by reserve.html and thanks.html
function setCookie(name, value, days) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = name + "=" + encodeURIComponent(value) +
    "; max-age=" + maxAge + "; path=/; SameSite=Lax";
}

function getCookie(name) {
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const index = part.indexOf("=");
    const key = part.substring(0, index);
    if (key === name) {
      return decodeURIComponent(part.substring(index + 1));
    }
  }
  return null;
}
