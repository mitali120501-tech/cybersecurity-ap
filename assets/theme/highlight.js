/* Tiny self-contained keyword highlighter (no network, no deps). See THEME.md.
   Usage: <pre class="code" data-lang="py">...</pre> then hl.all();
   Palette comes from CSS (.tok-* + theme class). Highlighter only tags tokens. */
(function (g) {
  var KW = {
    py: "def class return if elif else for while in is not and or import from as with try except finally raise lambda None True False yield global nonlocal pass break continue assert del",
    js: "function return if else for while var let const new class extends super import export from default null true false undefined typeof instanceof try catch finally throw await async yield break continue switch case",
    sh: "if then else elif fi for in do done while case esac function return export local echo read exit sudo cd ls grep awk sed cat curl wget"
  };
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function hl(src, lang){
    var kw = (KW[lang]||KW.py).split(" ");
    var kwRe = new RegExp("\\b(" + kw.join("|") + ")\\b","g");
    // order matters: comments, strings, numbers, keywords, functions
    var out = esc(src);
    out = out.replace(/(#[^\n]*|\/\/[^\n]*)/g, '<span class="tok-com">$1</span>');
    out = out.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-str">$1</span>');
    out = out.replace(/\b(\d+\.?\d*)\b/g, '<span class="tok-num">$1</span>');
    out = out.replace(kwRe, '<span class="tok-kw">$1</span>');
    out = out.replace(/\b([A-Za-z_]\w*)(\s*\()/g, '<span class="tok-fn">$1</span>$2');
    return out;
  }
  g.hl = {
    code: hl,
    all: function (root) {
      (root||document).querySelectorAll("pre.code,code.code").forEach(function (el) {
        el.innerHTML = hl(el.textContent, el.getAttribute("data-lang") || "py");
      });
    }
  };
})(this);
