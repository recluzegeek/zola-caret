/* strings.js — UI strings from config.toml [extra.strings], rendered by
   base.html into <script id="ui-strings">. Falls back to the given default. */
let S = {};
try { S = JSON.parse(document.getElementById('ui-strings').textContent); } catch { /* defaults */ }

export default function str(key, fallback) { return S[key] || fallback; }
