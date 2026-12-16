/**
 * Blocking theme bootstrap — must stay in sync with {@link @/features/theme/theme} and `/public/theme-init.js`.
 */
export const themeInitInlineScript = `(function(){try{var k="ai-warss-theme",t=localStorage.getItem(k),pref=t==="light"||t==="dark"||t==="system"?t:"dark",theme=pref==="system"?window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark":pref,bg=theme==="dark"?"#070e1e":"#f4f4f2",r=document.documentElement;r.setAttribute("data-theme",theme);r.classList.toggle("dark",theme==="dark");r.style.colorScheme=theme;r.style.backgroundColor=bg;document.body&&(document.body.style.backgroundColor=bg);document.cookie=k+"="+encodeURIComponent(pref)+";path=/;max-age=31536000;samesite=lax"}catch(e){}})();`;

/** @deprecated Prefer inline script in root layout; kept for static hosting fallbacks */
export const themeInitPublicPath = "/theme-init.js";