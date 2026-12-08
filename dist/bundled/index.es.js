var qc = Object.defineProperty;
var Yc = (e, t, n) => t in e ? qc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ye = (e, t, n) => Yc(e, typeof t != "symbol" ? t + "" : t, n);
var Mn, de, Bs, Mt, $i, js, to, Us, No, no, ro, Ws, xn = {}, Gs = [], Kc = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, ur = Array.isArray;
function dt(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function Lo(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function B(e, t, n) {
  var r, o, i, s = {};
  for (i in t) i == "key" ? r = t[i] : i == "ref" ? o = t[i] : s[i] = t[i];
  if (arguments.length > 2 && (s.children = arguments.length > 3 ? Mn.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (i in e.defaultProps) s[i] === void 0 && (s[i] = e.defaultProps[i]);
  return pn(e, s, r, o, null);
}
function pn(e, t, n, r, o) {
  var i = { type: e, props: t, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: o ?? ++Bs, __i: -1, __u: 0 };
  return o == null && de.vnode != null && de.vnode(i), i;
}
function dr() {
  return { current: null };
}
function pe(e) {
  return e.children;
}
function je(e, t) {
  this.props = e, this.context = t;
}
function Yt(e, t) {
  if (t == null) return e.__ ? Yt(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == "function" ? Yt(e) : null;
}
function qs(e) {
  var t, n;
  if ((e = e.__) != null && e.__c != null) {
    for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) {
      e.__e = e.__c.base = n.__e;
      break;
    }
    return qs(e);
  }
}
function oo(e) {
  (!e.__d && (e.__d = !0) && Mt.push(e) && !er.__r++ || $i !== de.debounceRendering) && (($i = de.debounceRendering) || js)(er);
}
function er() {
  var e, t, n, r, o, i, s, l;
  for (Mt.sort(to); e = Mt.shift(); ) e.__d && (t = Mt.length, r = void 0, i = (o = (n = e).__v).__e, s = [], l = [], n.__P && ((r = dt({}, o)).__v = o.__v + 1, de.vnode && de.vnode(r), Vo(n.__P, r, o, n.__n, n.__P.namespaceURI, 32 & o.__u ? [i] : null, s, i ?? Yt(o), !!(32 & o.__u), l), r.__v = o.__v, r.__.__k[r.__i] = r, Zs(s, r, l), r.__e != i && qs(r)), Mt.length > t && Mt.sort(to));
  er.__r = 0;
}
function Ys(e, t, n, r, o, i, s, l, a, c, u) {
  var d, p, f, v, w, m, _ = r && r.__k || Gs, b = t.length;
  for (a = Zc(n, t, _, a, b), d = 0; d < b; d++) (f = n.__k[d]) != null && (p = f.__i === -1 ? xn : _[f.__i] || xn, f.__i = d, m = Vo(e, f, p, o, i, s, l, a, c, u), v = f.__e, f.ref && p.ref != f.ref && (p.ref && Ho(p.ref, null, f), u.push(f.ref, f.__c || v, f)), w == null && v != null && (w = v), 4 & f.__u || p.__k === f.__k ? a = Ks(f, a, e) : typeof f.type == "function" && m !== void 0 ? a = m : v && (a = v.nextSibling), f.__u &= -7);
  return n.__e = w, a;
}
function Zc(e, t, n, r, o) {
  var i, s, l, a, c, u = n.length, d = u, p = 0;
  for (e.__k = new Array(o), i = 0; i < o; i++) (s = t[i]) != null && typeof s != "boolean" && typeof s != "function" ? (a = i + p, (s = e.__k[i] = typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? pn(null, s, null, null, null) : ur(s) ? pn(pe, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? pn(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : s).__ = e, s.__b = e.__b + 1, l = null, (c = s.__i = Xc(s, n, a, d)) !== -1 && (d--, (l = n[c]) && (l.__u |= 2)), l == null || l.__v === null ? (c == -1 && p--, typeof s.type != "function" && (s.__u |= 4)) : c != a && (c == a - 1 ? p-- : c == a + 1 ? p++ : (c > a ? p-- : p++, s.__u |= 4))) : e.__k[i] = null;
  if (d) for (i = 0; i < u; i++) (l = n[i]) != null && (2 & l.__u) == 0 && (l.__e == r && (r = Yt(l)), Xs(l, l));
  return r;
}
function Ks(e, t, n) {
  var r, o;
  if (typeof e.type == "function") {
    for (r = e.__k, o = 0; r && o < r.length; o++) r[o] && (r[o].__ = e, t = Ks(r[o], t, n));
    return t;
  }
  e.__e != t && (t && e.type && !n.contains(t) && (t = Yt(e)), n.insertBefore(e.__e, t || null), t = e.__e);
  do
    t = t && t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function ft(e, t) {
  return t = t || [], e == null || typeof e == "boolean" || (ur(e) ? e.some(function(n) {
    ft(n, t);
  }) : t.push(e)), t;
}
function Xc(e, t, n, r) {
  var o, i, s = e.key, l = e.type, a = t[n];
  if (a === null || a && s == a.key && l === a.type && (2 & a.__u) == 0) return n;
  if (r > (a != null && (2 & a.__u) == 0 ? 1 : 0)) for (o = n - 1, i = n + 1; o >= 0 || i < t.length; ) {
    if (o >= 0) {
      if ((a = t[o]) && (2 & a.__u) == 0 && s == a.key && l === a.type) return o;
      o--;
    }
    if (i < t.length) {
      if ((a = t[i]) && (2 & a.__u) == 0 && s == a.key && l === a.type) return i;
      i++;
    }
  }
  return -1;
}
function Ti(e, t, n) {
  t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || Kc.test(t) ? n : n + "px";
}
function Vn(e, t, n, r, o) {
  var i;
  e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
  else {
    if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || Ti(e.style, t, "");
    if (n) for (t in n) r && n[t] === r[t] || Ti(e.style, t, n[t]);
  }
  else if (t[0] == "o" && t[1] == "n") i = t != (t = t.replace(Us, "$1")), t = t.toLowerCase() in e || t == "onFocusOut" || t == "onFocusIn" ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + i] = n, n ? r ? n.u = r.u : (n.u = No, e.addEventListener(t, i ? ro : no, i)) : e.removeEventListener(t, i ? ro : no, i);
  else {
    if (o == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
      e[t] = n ?? "";
      break e;
    } catch {
    }
    typeof n == "function" || (n == null || n === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
  }
}
function Mi(e) {
  return function(t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t.t == null) t.t = No++;
      else if (t.t < n.u) return;
      return n(de.event ? de.event(t) : t);
    }
  };
}
function Vo(e, t, n, r, o, i, s, l, a, c) {
  var u, d, p, f, v, w, m, _, b, S, E, M, I, O, x, g, y, C = t.type;
  if (t.constructor !== void 0) return null;
  128 & n.__u && (a = !!(32 & n.__u), i = [l = t.__e = n.__e]), (u = de.__b) && u(t);
  e: if (typeof C == "function") try {
    if (_ = t.props, b = "prototype" in C && C.prototype.render, S = (u = C.contextType) && r[u.__c], E = u ? S ? S.props.value : u.__ : r, n.__c ? m = (d = t.__c = n.__c).__ = d.__E : (b ? t.__c = d = new C(_, E) : (t.__c = d = new je(_, E), d.constructor = C, d.render = Qc), S && S.sub(d), d.props = _, d.state || (d.state = {}), d.context = E, d.__n = r, p = d.__d = !0, d.__h = [], d._sb = []), b && d.__s == null && (d.__s = d.state), b && C.getDerivedStateFromProps != null && (d.__s == d.state && (d.__s = dt({}, d.__s)), dt(d.__s, C.getDerivedStateFromProps(_, d.__s))), f = d.props, v = d.state, d.__v = t, p) b && C.getDerivedStateFromProps == null && d.componentWillMount != null && d.componentWillMount(), b && d.componentDidMount != null && d.__h.push(d.componentDidMount);
    else {
      if (b && C.getDerivedStateFromProps == null && _ !== f && d.componentWillReceiveProps != null && d.componentWillReceiveProps(_, E), !d.__e && (d.shouldComponentUpdate != null && d.shouldComponentUpdate(_, d.__s, E) === !1 || t.__v == n.__v)) {
        for (t.__v != n.__v && (d.props = _, d.state = d.__s, d.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(R) {
          R && (R.__ = t);
        }), M = 0; M < d._sb.length; M++) d.__h.push(d._sb[M]);
        d._sb = [], d.__h.length && s.push(d);
        break e;
      }
      d.componentWillUpdate != null && d.componentWillUpdate(_, d.__s, E), b && d.componentDidUpdate != null && d.__h.push(function() {
        d.componentDidUpdate(f, v, w);
      });
    }
    if (d.context = E, d.props = _, d.__P = e, d.__e = !1, I = de.__r, O = 0, b) {
      for (d.state = d.__s, d.__d = !1, I && I(t), u = d.render(d.props, d.state, d.context), x = 0; x < d._sb.length; x++) d.__h.push(d._sb[x]);
      d._sb = [];
    } else do
      d.__d = !1, I && I(t), u = d.render(d.props, d.state, d.context), d.state = d.__s;
    while (d.__d && ++O < 25);
    d.state = d.__s, d.getChildContext != null && (r = dt(dt({}, r), d.getChildContext())), b && !p && d.getSnapshotBeforeUpdate != null && (w = d.getSnapshotBeforeUpdate(f, v)), l = Ys(e, ur(g = u != null && u.type === pe && u.key == null ? u.props.children : u) ? g : [g], t, n, r, o, i, s, l, a, c), d.base = t.__e, t.__u &= -161, d.__h.length && s.push(d), m && (d.__E = d.__ = null);
  } catch (R) {
    if (t.__v = null, a || i != null) if (R.then) {
      for (t.__u |= a ? 160 : 128; l && l.nodeType == 8 && l.nextSibling; ) l = l.nextSibling;
      i[i.indexOf(l)] = null, t.__e = l;
    } else for (y = i.length; y--; ) Lo(i[y]);
    else t.__e = n.__e, t.__k = n.__k;
    de.__e(R, t, n);
  }
  else i == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : l = t.__e = Jc(n.__e, t, n, r, o, i, s, a, c);
  return (u = de.diffed) && u(t), 128 & t.__u ? void 0 : l;
}
function Zs(e, t, n) {
  for (var r = 0; r < n.length; r++) Ho(n[r], n[++r], n[++r]);
  de.__c && de.__c(t, e), e.some(function(o) {
    try {
      e = o.__h, o.__h = [], e.some(function(i) {
        i.call(o);
      });
    } catch (i) {
      de.__e(i, o.__v);
    }
  });
}
function Jc(e, t, n, r, o, i, s, l, a) {
  var c, u, d, p, f, v, w, m = n.props, _ = t.props, b = t.type;
  if (b == "svg" ? o = "http://www.w3.org/2000/svg" : b == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), i != null) {
    for (c = 0; c < i.length; c++) if ((f = i[c]) && "setAttribute" in f == !!b && (b ? f.localName == b : f.nodeType == 3)) {
      e = f, i[c] = null;
      break;
    }
  }
  if (e == null) {
    if (b == null) return document.createTextNode(_);
    e = document.createElementNS(o, b, _.is && _), l && (de.__m && de.__m(t, i), l = !1), i = null;
  }
  if (b === null) m === _ || l && e.data === _ || (e.data = _);
  else {
    if (i = i && Mn.call(e.childNodes), m = n.props || xn, !l && i != null) for (m = {}, c = 0; c < e.attributes.length; c++) m[(f = e.attributes[c]).name] = f.value;
    for (c in m) if (f = m[c], c != "children") {
      if (c == "dangerouslySetInnerHTML") d = f;
      else if (!(c in _)) {
        if (c == "value" && "defaultValue" in _ || c == "checked" && "defaultChecked" in _) continue;
        Vn(e, c, null, f, o);
      }
    }
    for (c in _) f = _[c], c == "children" ? p = f : c == "dangerouslySetInnerHTML" ? u = f : c == "value" ? v = f : c == "checked" ? w = f : l && typeof f != "function" || m[c] === f || Vn(e, c, f, m[c], o);
    if (u) l || d && (u.__html === d.__html || u.__html === e.innerHTML) || (e.innerHTML = u.__html), t.__k = [];
    else if (d && (e.innerHTML = ""), Ys(e, ur(p) ? p : [p], t, n, r, b == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o, i, s, i ? i[0] : n.__k && Yt(n, 0), l, a), i != null) for (c = i.length; c--; ) Lo(i[c]);
    l || (c = "value", b == "progress" && v == null ? e.removeAttribute("value") : v !== void 0 && (v !== e[c] || b == "progress" && !v || b == "option" && v !== m[c]) && Vn(e, c, v, m[c], o), c = "checked", w !== void 0 && w !== e[c] && Vn(e, c, w, m[c], o));
  }
  return e;
}
function Ho(e, t, n) {
  try {
    if (typeof e == "function") {
      var r = typeof e.__u == "function";
      r && e.__u(), r && t == null || (e.__u = e(t));
    } else e.current = t;
  } catch (o) {
    de.__e(o, n);
  }
}
function Xs(e, t, n) {
  var r, o;
  if (de.unmount && de.unmount(e), (r = e.ref) && (r.current && r.current !== e.__e || Ho(r, null, t)), (r = e.__c) != null) {
    if (r.componentWillUnmount) try {
      r.componentWillUnmount();
    } catch (i) {
      de.__e(i, t);
    }
    r.base = r.__P = null;
  }
  if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && Xs(r[o], t, n || typeof e.type != "function");
  n || Lo(e.__e), e.__c = e.__ = e.__e = void 0;
}
function Qc(e, t, n) {
  return this.constructor(e, n);
}
function Sn(e, t, n) {
  var r, o, i, s;
  t == document && (t = document.documentElement), de.__ && de.__(e, t), o = (r = typeof n == "function") ? null : n && n.__k || t.__k, i = [], s = [], Vo(t, e = (!r && n || t).__k = B(pe, null, [e]), o || xn, xn, t.namespaceURI, !r && n ? [n] : o ? null : t.firstChild ? Mn.call(t.childNodes) : null, i, !r && n ? n : o ? o.__e : t.firstChild, r, s), Zs(i, e, s);
}
function Js(e, t) {
  Sn(e, t, Js);
}
function eu(e, t, n) {
  var r, o, i, s, l = dt({}, e.props);
  for (i in e.type && e.type.defaultProps && (s = e.type.defaultProps), t) i == "key" ? r = t[i] : i == "ref" ? o = t[i] : l[i] = t[i] === void 0 && s !== void 0 ? s[i] : t[i];
  return arguments.length > 2 && (l.children = arguments.length > 3 ? Mn.call(arguments, 2) : n), pn(e.type, l, r || e.key, o || e.ref, null);
}
function ge(e, t) {
  var n = { __c: t = "__cC" + Ws++, __: e, Consumer: function(r, o) {
    return r.children(o);
  }, Provider: function(r) {
    var o, i;
    return this.getChildContext || (o = /* @__PURE__ */ new Set(), (i = {})[t] = this, this.getChildContext = function() {
      return i;
    }, this.componentWillUnmount = function() {
      o = null;
    }, this.shouldComponentUpdate = function(s) {
      this.props.value !== s.value && o.forEach(function(l) {
        l.__e = !0, oo(l);
      });
    }, this.sub = function(s) {
      o.add(s);
      var l = s.componentWillUnmount;
      s.componentWillUnmount = function() {
        o && o.delete(s), l && l.call(s);
      };
    }), r.children;
  } };
  return n.Provider.__ = n.Consumer.contextType = n;
}
Mn = Gs.slice, de = { __e: function(e, t, n, r) {
  for (var o, i, s; t = t.__; ) if ((o = t.__c) && !o.__) try {
    if ((i = o.constructor) && i.getDerivedStateFromError != null && (o.setState(i.getDerivedStateFromError(e)), s = o.__d), o.componentDidCatch != null && (o.componentDidCatch(e, r || {}), s = o.__d), s) return o.__E = o;
  } catch (l) {
    e = l;
  }
  throw e;
} }, Bs = 0, je.prototype.setState = function(e, t) {
  var n;
  n = this.__s != null && this.__s !== this.state ? this.__s : this.__s = dt({}, this.state), typeof e == "function" && (e = e(dt({}, n), this.props)), e && dt(n, e), e != null && this.__v && (t && this._sb.push(t), oo(this));
}, je.prototype.forceUpdate = function(e) {
  this.__v && (this.__e = !0, e && this.__h.push(e), oo(this));
}, je.prototype.render = pe, Mt = [], js = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, to = function(e, t) {
  return e.__v.__b - t.__v.__b;
}, er.__r = 0, Us = /(PointerCapture)$|Capture$/i, No = 0, no = Mi(!1), ro = Mi(!0), Ws = 0;
var pt, we, Ar, Oi, Kt = 0, Qs = [], xe = de, Ii = xe.__b, Di = xe.__r, Ai = xe.diffed, Fi = xe.__c, Pi = xe.unmount, ki = xe.__;
function Lt(e, t) {
  xe.__h && xe.__h(we, e, Kt || t), Kt = 0;
  var n = we.__H || (we.__H = { __: [], __h: [] });
  return e >= n.__.length && n.__.push({}), n.__[e];
}
function K(e) {
  return Kt = 1, nt(el, e);
}
function nt(e, t, n) {
  var r = Lt(pt++, 2);
  if (r.t = e, !r.__c && (r.__ = [n ? n(t) : el(void 0, t), function(l) {
    var a = r.__N ? r.__N[0] : r.__[0], c = r.t(a, l);
    a !== c && (r.__N = [c, r.__[1]], r.__c.setState({}));
  }], r.__c = we, !we.u)) {
    var o = function(l, a, c) {
      if (!r.__c.__H) return !0;
      var u = r.__c.__H.__.filter(function(p) {
        return !!p.__c;
      });
      if (u.every(function(p) {
        return !p.__N;
      })) return !i || i.call(this, l, a, c);
      var d = r.__c.props !== l;
      return u.forEach(function(p) {
        if (p.__N) {
          var f = p.__[0];
          p.__ = p.__N, p.__N = void 0, f !== p.__[0] && (d = !0);
        }
      }), i && i.call(this, l, a, c) || d;
    };
    we.u = !0;
    var i = we.shouldComponentUpdate, s = we.componentWillUpdate;
    we.componentWillUpdate = function(l, a, c) {
      if (this.__e) {
        var u = i;
        i = void 0, o(l, a, c), i = u;
      }
      s && s.call(this, l, a, c);
    }, we.shouldComponentUpdate = o;
  }
  return r.__N || r.__;
}
function se(e, t) {
  var n = Lt(pt++, 3);
  !xe.__s && jo(n.__H, t) && (n.__ = e, n.i = t, we.__H.__h.push(n));
}
function Ge(e, t) {
  var n = Lt(pt++, 4);
  !xe.__s && jo(n.__H, t) && (n.__ = e, n.i = t, we.__h.push(n));
}
function U(e) {
  return Kt = 5, ne(function() {
    return { current: e };
  }, []);
}
function zo(e, t, n) {
  Kt = 6, Ge(function() {
    return typeof e == "function" ? (e(t()), function() {
      return e(null);
    }) : e ? (e.current = t(), function() {
      return e.current = null;
    }) : void 0;
  }, n == null ? n : n.concat(e));
}
function ne(e, t) {
  var n = Lt(pt++, 7);
  return jo(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function te(e, t) {
  return Kt = 8, ne(function() {
    return e;
  }, t);
}
function he(e) {
  var t = we.context[e.__c], n = Lt(pt++, 9);
  return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(we)), t.props.value) : e.__;
}
function Bo(e, t) {
  xe.useDebugValue && xe.useDebugValue(t ? t(e) : e);
}
function tu(e) {
  var t = Lt(pt++, 10), n = K();
  return t.__ = e, we.componentDidCatch || (we.componentDidCatch = function(r, o) {
    t.__ && t.__(r, o), n[1](r);
  }), [n[0], function() {
    n[1](void 0);
  }];
}
function Ie() {
  var e = Lt(pt++, 11);
  if (!e.__) {
    for (var t = we.__v; t !== null && !t.__m && t.__ !== null; ) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = "P" + n[0] + "-" + n[1]++;
  }
  return e.__;
}
function nu() {
  for (var e; e = Qs.shift(); ) if (e.__P && e.__H) try {
    e.__H.__h.forEach(Yn), e.__H.__h.forEach(io), e.__H.__h = [];
  } catch (t) {
    e.__H.__h = [], xe.__e(t, e.__v);
  }
}
xe.__b = function(e) {
  we = null, Ii && Ii(e);
}, xe.__ = function(e, t) {
  e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ki && ki(e, t);
}, xe.__r = function(e) {
  Di && Di(e), pt = 0;
  var t = (we = e.__c).__H;
  t && (Ar === we ? (t.__h = [], we.__h = [], t.__.forEach(function(n) {
    n.__N && (n.__ = n.__N), n.i = n.__N = void 0;
  })) : (t.__h.forEach(Yn), t.__h.forEach(io), t.__h = [], pt = 0)), Ar = we;
}, xe.diffed = function(e) {
  Ai && Ai(e);
  var t = e.__c;
  t && t.__H && (t.__H.__h.length && (Qs.push(t) !== 1 && Oi === xe.requestAnimationFrame || ((Oi = xe.requestAnimationFrame) || ru)(nu)), t.__H.__.forEach(function(n) {
    n.i && (n.__H = n.i), n.i = void 0;
  })), Ar = we = null;
}, xe.__c = function(e, t) {
  t.some(function(n) {
    try {
      n.__h.forEach(Yn), n.__h = n.__h.filter(function(r) {
        return !r.__ || io(r);
      });
    } catch (r) {
      t.some(function(o) {
        o.__h && (o.__h = []);
      }), t = [], xe.__e(r, n.__v);
    }
  }), Fi && Fi(e, t);
}, xe.unmount = function(e) {
  Pi && Pi(e);
  var t, n = e.__c;
  n && n.__H && (n.__H.__.forEach(function(r) {
    try {
      Yn(r);
    } catch (o) {
      t = o;
    }
  }), n.__H = void 0, t && xe.__e(t, n.__v));
};
var Ni = typeof requestAnimationFrame == "function";
function ru(e) {
  var t, n = function() {
    clearTimeout(r), Ni && cancelAnimationFrame(t), setTimeout(e);
  }, r = setTimeout(n, 100);
  Ni && (t = requestAnimationFrame(n));
}
function Yn(e) {
  var t = we, n = e.__c;
  typeof n == "function" && (e.__c = void 0, n()), we = t;
}
function io(e) {
  var t = we;
  e.__c = e.__(), we = t;
}
function jo(e, t) {
  return !e || e.length !== t.length || t.some(function(n, r) {
    return n !== e[r];
  });
}
function el(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function tl(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function so(e, t) {
  for (var n in e) if (n !== "__source" && !(n in t)) return !0;
  for (var r in t) if (r !== "__source" && e[r] !== t[r]) return !0;
  return !1;
}
function fr(e, t) {
  var n = t(), r = K({ t: { __: n, u: t } }), o = r[0].t, i = r[1];
  return Ge(function() {
    o.__ = n, o.u = t, Fr(o) && i({ t: o });
  }, [e, n, t]), se(function() {
    return Fr(o) && i({ t: o }), e(function() {
      Fr(o) && i({ t: o });
    });
  }, [e]), n;
}
function Fr(e) {
  var t, n, r = e.u, o = e.__;
  try {
    var i = r();
    return !((t = o) === (n = i) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
  } catch {
    return !0;
  }
}
function Uo(e) {
  e();
}
function Wo(e) {
  return e;
}
function Go() {
  return [!1, Uo];
}
var qo = Ge;
function tr(e, t) {
  this.props = e, this.context = t;
}
function nl(e, t) {
  function n(o) {
    var i = this.props.ref, s = i == o.ref;
    return !s && i && (i.call ? i(null) : i.current = null), t ? !t(this.props, o) || !s : so(this.props, o);
  }
  function r(o) {
    return this.shouldComponentUpdate = n, B(e, o);
  }
  return r.displayName = "Memo(" + (e.displayName || e.name) + ")", r.prototype.isReactComponent = !0, r.__f = !0, r;
}
(tr.prototype = new je()).isPureReactComponent = !0, tr.prototype.shouldComponentUpdate = function(e, t) {
  return so(this.props, e) || so(this.state, t);
};
var Li = de.__b;
de.__b = function(e) {
  e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Li && Li(e);
};
var ou = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function fe(e) {
  function t(n) {
    var r = tl({}, n);
    return delete r.ref, e(r, n.ref || null);
  }
  return t.$$typeof = ou, t.render = t, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var Vi = function(e, t) {
  return e == null ? null : ft(ft(e).map(t));
}, rl = { map: Vi, forEach: Vi, count: function(e) {
  return e ? ft(e).length : 0;
}, only: function(e) {
  var t = ft(e);
  if (t.length !== 1) throw "Children.only";
  return t[0];
}, toArray: ft }, iu = de.__e;
de.__e = function(e, t, n, r) {
  if (e.then) {
    for (var o, i = t; i = i.__; ) if ((o = i.__c) && o.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k), o.__c(e, t);
  }
  iu(e, t, n, r);
};
var Hi = de.unmount;
function ol(e, t, n) {
  return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(r) {
    typeof r.__c == "function" && r.__c();
  }), e.__c.__H = null), (e = tl({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c = null), e.__k = e.__k && e.__k.map(function(r) {
    return ol(r, t, n);
  })), e;
}
function il(e, t, n) {
  return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(r) {
    return il(r, t, n);
  }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function mn() {
  this.__u = 0, this.o = null, this.__b = null;
}
function sl(e) {
  var t = e.__.__c;
  return t && t.__a && t.__a(e);
}
function ll(e) {
  var t, n, r;
  function o(i) {
    if (t || (t = e()).then(function(s) {
      n = s.default || s;
    }, function(s) {
      r = s;
    }), r) throw r;
    if (!n) throw t;
    return B(n, i);
  }
  return o.displayName = "Lazy", o.__f = !0, o;
}
function Ut() {
  this.i = null, this.l = null;
}
de.unmount = function(e) {
  var t = e.__c;
  t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Hi && Hi(e);
}, (mn.prototype = new je()).__c = function(e, t) {
  var n = t.__c, r = this;
  r.o == null && (r.o = []), r.o.push(n);
  var o = sl(r.__v), i = !1, s = function() {
    i || (i = !0, n.__R = null, o ? o(l) : l());
  };
  n.__R = s;
  var l = function() {
    if (!--r.__u) {
      if (r.state.__a) {
        var a = r.state.__a;
        r.__v.__k[0] = il(a, a.__c.__P, a.__c.__O);
      }
      var c;
      for (r.setState({ __a: r.__b = null }); c = r.o.pop(); ) c.forceUpdate();
    }
  };
  r.__u++ || 32 & t.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), e.then(s, s);
}, mn.prototype.componentWillUnmount = function() {
  this.o = [];
}, mn.prototype.render = function(e, t) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), r = this.__v.__k[0].__c;
      this.__v.__k[0] = ol(this.__b, n, r.__O = r.__P);
    }
    this.__b = null;
  }
  var o = t.__a && B(pe, null, e.fallback);
  return o && (o.__u &= -33), [B(pe, null, t.__a ? null : e.children), o];
};
var zi = function(e, t, n) {
  if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    e.i = n = n[2];
  }
};
function su(e) {
  return this.getChildContext = function() {
    return e.context;
  }, e.children;
}
function lu(e) {
  var t = this, n = e.h;
  t.componentWillUnmount = function() {
    Sn(null, t.v), t.v = null, t.h = null;
  }, t.h && t.h !== n && t.componentWillUnmount(), t.v || (t.h = n, t.v = { nodeType: 1, parentNode: n, childNodes: [], contains: function() {
    return !0;
  }, appendChild: function(r) {
    this.childNodes.push(r), t.h.appendChild(r);
  }, insertBefore: function(r, o) {
    this.childNodes.push(r), t.h.insertBefore(r, o);
  }, removeChild: function(r) {
    this.childNodes.splice(this.childNodes.indexOf(r) >>> 1, 1), t.h.removeChild(r);
  } }), Sn(B(su, { context: t.context }, e.__v), t.v);
}
function Qt(e, t) {
  var n = B(lu, { __v: e, h: t });
  return n.containerInfo = t, n;
}
(Ut.prototype = new je()).__a = function(e) {
  var t = this, n = sl(t.__v), r = t.l.get(e);
  return r[0]++, function(o) {
    var i = function() {
      t.props.revealOrder ? (r.push(o), zi(t, e, r)) : o();
    };
    n ? n(i) : i();
  };
}, Ut.prototype.render = function(e) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t = ft(e.children);
  e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
  for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
  return e.children;
}, Ut.prototype.componentDidUpdate = Ut.prototype.componentDidMount = function() {
  var e = this;
  this.l.forEach(function(t, n) {
    zi(e, n, t);
  });
};
var al = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, au = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, cu = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, uu = /[A-Z0-9]/g, du = typeof document < "u", fu = function(e) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Yo(e, t, n) {
  return t.__k == null && (t.textContent = ""), Sn(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function cl(e, t, n) {
  return Js(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
je.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
  Object.defineProperty(je.prototype, e, { configurable: !0, get: function() {
    return this["UNSAFE_" + e];
  }, set: function(t) {
    Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
  } });
});
var Bi = de.event;
function hu() {
}
function pu() {
  return this.cancelBubble;
}
function mu() {
  return this.defaultPrevented;
}
de.event = function(e) {
  return Bi && (e = Bi(e)), e.persist = hu, e.isPropagationStopped = pu, e.isDefaultPrevented = mu, e.nativeEvent = e;
};
var Ko, gu = { enumerable: !1, configurable: !0, get: function() {
  return this.class;
} }, ji = de.vnode;
de.vnode = function(e) {
  typeof e.type == "string" && function(t) {
    var n = t.props, r = t.type, o = {}, i = r.indexOf("-") === -1;
    for (var s in n) {
      var l = n[s];
      if (!(s === "value" && "defaultValue" in n && l == null || du && s === "children" && r === "noscript" || s === "class" || s === "className")) {
        var a = s.toLowerCase();
        s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && l === !0 ? l = "" : a === "translate" && l === "no" ? l = !1 : a[0] === "o" && a[1] === "n" ? a === "ondoubleclick" ? s = "ondblclick" : a !== "onchange" || r !== "input" && r !== "textarea" || fu(n.type) ? a === "onfocus" ? s = "onfocusin" : a === "onblur" ? s = "onfocusout" : cu.test(s) && (s = a) : a = s = "oninput" : i && au.test(s) ? s = s.replace(uu, "-$&").toLowerCase() : l === null && (l = void 0), a === "oninput" && o[s = a] && (s = "oninputCapture"), o[s] = l;
      }
    }
    r == "select" && o.multiple && Array.isArray(o.value) && (o.value = ft(n.children).forEach(function(c) {
      c.props.selected = o.value.indexOf(c.props.value) != -1;
    })), r == "select" && o.defaultValue != null && (o.value = ft(n.children).forEach(function(c) {
      c.props.selected = o.multiple ? o.defaultValue.indexOf(c.props.value) != -1 : o.defaultValue == c.props.value;
    })), n.class && !n.className ? (o.class = n.class, Object.defineProperty(o, "className", gu)) : (n.className && !n.class || n.class && n.className) && (o.class = o.className = n.className), t.props = o;
  }(e), e.$$typeof = al, ji && ji(e);
};
var Ui = de.__r;
de.__r = function(e) {
  Ui && Ui(e), Ko = e.__c;
};
var Wi = de.diffed;
de.diffed = function(e) {
  Wi && Wi(e);
  var t = e.props, n = e.__e;
  n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Ko = null;
};
var ul = { ReactCurrentDispatcher: { current: { readContext: function(e) {
  return Ko.__n[e.__c].props.value;
}, useCallback: te, useContext: he, useDebugValue: Bo, useDeferredValue: Wo, useEffect: se, useId: Ie, useImperativeHandle: zo, useInsertionEffect: qo, useLayoutEffect: Ge, useMemo: ne, useReducer: nt, useRef: U, useState: K, useSyncExternalStore: fr, useTransition: Go } } }, vu = "18.3.1";
function dl(e) {
  return B.bind(null, e);
}
function en(e) {
  return !!e && e.$$typeof === al;
}
function fl(e) {
  return en(e) && e.type === pe;
}
function hl(e) {
  return !!e && !!e.displayName && (typeof e.displayName == "string" || e.displayName instanceof String) && e.displayName.startsWith("Memo(");
}
function Zo(e) {
  return en(e) ? eu.apply(null, arguments) : e;
}
function Xo(e) {
  return !!e.__k && (Sn(null, e), !0);
}
function pl(e) {
  return e && (e.base || e.nodeType === 1 && e) || null;
}
var ml = function(e, t) {
  return e(t);
}, Ne = function(e, t) {
  return e(t);
}, gl = pe, vl = en, Z = { useState: K, useId: Ie, useReducer: nt, useEffect: se, useLayoutEffect: Ge, useInsertionEffect: qo, useTransition: Go, useDeferredValue: Wo, useSyncExternalStore: fr, startTransition: Uo, useRef: U, useImperativeHandle: zo, useMemo: ne, useCallback: te, useContext: he, useDebugValue: Bo, version: "18.3.1", Children: rl, render: Yo, hydrate: cl, unmountComponentAtNode: Xo, createPortal: Qt, createElement: B, createContext: ge, createFactory: dl, cloneElement: Zo, createRef: dr, Fragment: pe, isValidElement: en, isElement: vl, isFragment: fl, isMemo: hl, findDOMNode: pl, Component: je, PureComponent: tr, memo: nl, forwardRef: fe, flushSync: Ne, unstable_batchedUpdates: ml, StrictMode: gl, Suspense: mn, SuspenseList: Ut, lazy: ll, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ul };
const lo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Children: rl,
  Component: je,
  Fragment: pe,
  PureComponent: tr,
  StrictMode: gl,
  Suspense: mn,
  SuspenseList: Ut,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: ul,
  cloneElement: Zo,
  createContext: ge,
  createElement: B,
  createFactory: dl,
  createPortal: Qt,
  createRef: dr,
  default: Z,
  findDOMNode: pl,
  flushSync: Ne,
  forwardRef: fe,
  hydrate: cl,
  isElement: vl,
  isFragment: fl,
  isMemo: hl,
  isValidElement: en,
  lazy: ll,
  memo: nl,
  render: Yo,
  startTransition: Uo,
  unmountComponentAtNode: Xo,
  unstable_batchedUpdates: ml,
  useCallback: te,
  useContext: he,
  useDebugValue: Bo,
  useDeferredValue: Wo,
  useEffect: se,
  useErrorBoundary: tu,
  useId: Ie,
  useImperativeHandle: zo,
  useInsertionEffect: qo,
  useLayoutEffect: Ge,
  useMemo: ne,
  useReducer: nt,
  useRef: U,
  useState: K,
  useSyncExternalStore: fr,
  useTransition: Go,
  version: vu
}, Symbol.toStringTag, { value: "Module" }));
function wu(e) {
  return {
    // eslint-disable-next-line
    render: function(t) {
      Yo(t, e);
    },
    // eslint-disable-next-line
    unmount: function() {
      Xo(e);
    }
  };
}
var yu = 0;
function h(e, t, n, r, o, i) {
  t || (t = {});
  var s, l, a = t;
  if ("ref" in a) for (l in a = {}, t) l == "ref" ? s = t[l] : a[l] = t[l];
  var c = { type: e, props: a, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --yu, __i: -1, __u: 0, __source: o, __self: i };
  if (typeof e == "function" && (s = e.defaultProps)) for (l in s) a[l] === void 0 && (a[l] = s[l]);
  return de.vnode && de.vnode(c), c;
}
function wl(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = wl(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function bu() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = wl(e)) && (r && (r += " "), r += t);
  return r;
}
const Gi = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, qi = bu, Ct = (e, t) => (n) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null) return qi(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
  const { variants: o, defaultVariants: i } = t, s = Object.keys(o).map((c) => {
    const u = n == null ? void 0 : n[c], d = i == null ? void 0 : i[c];
    if (u === null) return null;
    const p = Gi(u) || Gi(d);
    return o[c][p];
  }), l = n && Object.entries(n).reduce((c, u) => {
    let [d, p] = u;
    return p === void 0 || (c[d] = p), c;
  }, {}), a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((c, u) => {
    let { class: d, className: p, ...f } = u;
    return Object.entries(f).every((v) => {
      let [w, m] = v;
      return Array.isArray(m) ? m.includes({
        ...i,
        ...l
      }[w]) : {
        ...i,
        ...l
      }[w] === m;
    }) ? [
      ...c,
      d,
      p
    ] : c;
  }, []);
  return qi(e, s, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
}, _u = Ct(
  "hc:text-center hc:inline-block hc:font-semibold hc:px-3 hc:py-2 hc:rounded-md hc:text-sm",
  {
    variants: {
      variant: {
        primary: "hc:shadow-xs hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast",
        secondary: "hc:bg-hello-csv-surface hc:text-hello-csv-primary hc:ring-1 hc:shadow-xs hc:ring-hello-csv-primary hc:ring-inset",
        tertiary: "hc:bg-hello-csv-surface hc:text-hello-csv-text hc:ring-1 hc:shadow-xs hc:ring-hello-csv-tertiary hc:ring-inset",
        success: "hc:shadow-xs hc:bg-hello-csv-success hc:text-hello-csv-success-contrast",
        danger: "hc:shadow-xs hc:bg-hello-csv-danger hc:text-hello-csv-danger-contrast"
      },
      withFullWidth: {
        true: "hc:w-full",
        false: ""
      },
      disabled: {
        true: "hc:opacity-50 hc:cursor-not-allowed hc:pointer-events-none",
        false: "hc:cursor-pointer"
      }
    },
    compoundVariants: [
      {
        variant: "primary",
        disabled: !1,
        className: "hc:hover:bg-hello-csv-primary-light hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:focus-visible:outline-hello-csv-primary"
      },
      {
        variant: "secondary",
        disabled: !1,
        className: "hc:hover:opacity-80 hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:focus-visible:outline-hello-csv-secondary"
      },
      {
        variant: "tertiary",
        disabled: !1,
        className: "hc:hover:bg-hello-csv-tertiary-light"
      },
      {
        variant: "success",
        disabled: !1,
        className: "hc:hover:opacity-80 hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:focus-visible:outline-hello-csv-success"
      },
      {
        variant: "danger",
        disabled: !1,
        className: "hc:hover:bg-hello-csv-danger-light hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:focus-visible:outline-hello-csv-danger"
      }
    ],
    defaultVariants: {
      withFullWidth: !1,
      variant: "primary",
      disabled: !1
    }
  }
);
function Ve({
  children: e,
  variant: t,
  disabled: n,
  onClick: r,
  withFullWidth: o
}) {
  const i = `hello-csv-button hello-csv-button-${t ?? "primary"} ${_u({ variant: t, disabled: n, withFullWidth: o })}`;
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      className: i,
      onClick: r,
      disabled: n,
      children: e
    }
  );
}
const xu = Ct(
  "hc:overflow-hidden hc:rounded-md hc:border hc:border-hello-csv-border",
  {
    variants: {
      variant: {
        default: "hc:bg-hello-csv-surface",
        muted: "hc:bg-hello-csv-muted"
      },
      withPadding: {
        true: "hc:px-4 hc:py-5 hc:sm:p-6",
        false: ""
      }
    },
    defaultVariants: {
      variant: "default",
      withPadding: !0
    }
  }
), yl = fe(
  ({ children: e, className: t, variant: n, withPadding: r = !0 }, o) => {
    const i = xu({ variant: n, withPadding: r });
    return /* @__PURE__ */ h(
      "div",
      {
        ref: o,
        className: `hello-csv-card ${i} ${t ?? ""}`,
        children: e
      }
    );
  }
);
function bl({ checked: e, setChecked: t, label: n }) {
  const r = Ie();
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:gap-3", children: [
    /* @__PURE__ */ h("div", { className: "hc:flex hc:h-6 hc:shrink-0 hc:items-center", children: /* @__PURE__ */ h("div", { className: "hc:group hc:grid hc:size-4 hc:grid-cols-1", children: [
      /* @__PURE__ */ h(
        "input",
        {
          checked: e,
          onChange: (o) => t(o.target.checked),
          id: r,
          type: "checkbox",
          className: "hc:checked:border-hello-csv-primary hc:checked:bg-hello-csv-primary hc:indeterminate:border-hello-csv-primary hc:indeterminate:bg-hello-csv-primary hc:focus-visible:outline-hello-csv-primary hc:border-hello-csv-border-strong hc:bg-hello-csv-surface hc:disabled:border-hello-csv-border-strong hc:disabled:bg-hello-csv-surface-sunken hc:disabled:checked:bg-hello-csv-surface-sunken hc:col-start-1 hc:row-start-1 hc:appearance-none hc:rounded-sm hc:border hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:forced-colors:appearance-auto"
        }
      ),
      /* @__PURE__ */ h(
        "svg",
        {
          fill: "none",
          viewBox: "0 0 14 14",
          className: "hc:stroke-hello-csv-primary-contrast hc:group-has-disabled:stroke-hello-csv-text-subtle hc:pointer-events-none hc:col-start-1 hc:row-start-1 hc:size-3.5 hc:self-center hc:justify-self-center",
          children: [
            /* @__PURE__ */ h(
              "path",
              {
                d: "M3 8L6 11L11 3.5",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "hc:opacity-0 hc:group-has-checked:opacity-100"
              }
            ),
            /* @__PURE__ */ h(
              "path",
              {
                d: "M3 7H11",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "hc:opacity-0 hc:group-has-indeterminate:opacity-100"
              }
            )
          ]
        }
      )
    ] }) }),
    n && /* @__PURE__ */ h("div", { className: "hc:text-sm/6", children: /* @__PURE__ */ h("label", { htmlFor: r, className: "hc:text-hello-csv-text hc:font-medium", children: n }) })
  ] });
}
let Su = !1;
function Jo() {
  return Su;
}
const _l = typeof document < "u" ? Z.useLayoutEffect : () => {
};
function Cu(e) {
  const t = U(null);
  return _l(() => {
    t.current = e;
  }, [
    e
  ]), te((...n) => {
    const r = t.current;
    return r == null ? void 0 : r(...n);
  }, []);
}
const Et = (e) => {
  var t;
  return (t = e == null ? void 0 : e.ownerDocument) !== null && t !== void 0 ? t : document;
}, It = (e) => e && "window" in e && e.window === e ? e : Et(e).defaultView || window;
function Eu(e) {
  return e !== null && typeof e == "object" && "nodeType" in e && typeof e.nodeType == "number";
}
function Ru(e) {
  return Eu(e) && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
function xl(e, t) {
  if (!Jo()) return t && e ? e.contains(t) : !1;
  if (!e || !t) return !1;
  let n = t;
  for (; n !== null; ) {
    if (n === e) return !0;
    n.tagName === "SLOT" && n.assignedSlot ? n = n.assignedSlot.parentNode : Ru(n) ? n = n.host : n = n.parentNode;
  }
  return !1;
}
const ao = (e = document) => {
  var t;
  if (!Jo()) return e.activeElement;
  let n = e.activeElement;
  for (; n && "shadowRoot" in n && (!((t = n.shadowRoot) === null || t === void 0) && t.activeElement); ) n = n.shadowRoot.activeElement;
  return n;
};
function Sl(e) {
  return Jo() && e.target.shadowRoot && e.composedPath ? e.composedPath()[0] : e.target;
}
function $u(e) {
  var t;
  return typeof window > "u" || window.navigator == null ? !1 : ((t = window.navigator.userAgentData) === null || t === void 0 ? void 0 : t.brands.some((n) => e.test(n.brand))) || e.test(window.navigator.userAgent);
}
function Tu(e) {
  var t;
  return typeof window < "u" && window.navigator != null ? e.test(((t = window.navigator.userAgentData) === null || t === void 0 ? void 0 : t.platform) || window.navigator.platform) : !1;
}
function Cl(e) {
  let t = null;
  return () => (t == null && (t = e()), t);
}
const Mu = Cl(function() {
  return Tu(/^Mac/i);
}), Ou = Cl(function() {
  return $u(/Android/i);
});
function El() {
  let e = U(/* @__PURE__ */ new Map()), t = te((o, i, s, l) => {
    let a = l != null && l.once ? (...c) => {
      e.current.delete(s), s(...c);
    } : s;
    e.current.set(s, {
      type: i,
      eventTarget: o,
      fn: a,
      options: l
    }), o.addEventListener(i, a, l);
  }, []), n = te((o, i, s, l) => {
    var a;
    let c = ((a = e.current.get(s)) === null || a === void 0 ? void 0 : a.fn) || s;
    o.removeEventListener(i, c, l), e.current.delete(s);
  }, []), r = te(() => {
    e.current.forEach((o, i) => {
      n(o.eventTarget, o.type, i, o.options);
    });
  }, [
    n
  ]);
  return se(() => r, [
    r
  ]), {
    addGlobalListener: t,
    removeGlobalListener: n,
    removeAllGlobalListeners: r
  };
}
function Iu(e) {
  return e.mozInputSource === 0 && e.isTrusted ? !0 : Ou() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Rl(e) {
  let t = e;
  return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {
  }, t;
}
function Du(e, t) {
  Object.defineProperty(e, "target", {
    value: t
  }), Object.defineProperty(e, "currentTarget", {
    value: t
  });
}
function $l(e) {
  let t = U({
    isFocused: !1,
    observer: null
  });
  _l(() => {
    const r = t.current;
    return () => {
      r.observer && (r.observer.disconnect(), r.observer = null);
    };
  }, []);
  let n = Cu((r) => {
    e == null || e(r);
  });
  return te((r) => {
    if (r.target instanceof HTMLButtonElement || r.target instanceof HTMLInputElement || r.target instanceof HTMLTextAreaElement || r.target instanceof HTMLSelectElement) {
      t.current.isFocused = !0;
      let o = r.target, i = (s) => {
        if (t.current.isFocused = !1, o.disabled) {
          let l = Rl(s);
          n(l);
        }
        t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
      };
      o.addEventListener("focusout", i, {
        once: !0
      }), t.current.observer = new MutationObserver(() => {
        if (t.current.isFocused && o.disabled) {
          var s;
          (s = t.current.observer) === null || s === void 0 || s.disconnect();
          let l = o === document.activeElement ? null : document.activeElement;
          o.dispatchEvent(new FocusEvent("blur", {
            relatedTarget: l
          })), o.dispatchEvent(new FocusEvent("focusout", {
            bubbles: !0,
            relatedTarget: l
          }));
        }
      }), t.current.observer.observe(o, {
        attributes: !0,
        attributeFilter: [
          "disabled"
        ]
      });
    }
  }, [
    n
  ]);
}
let Au = !1, On = null, co = /* @__PURE__ */ new Set(), gn = /* @__PURE__ */ new Map(), Pt = !1, uo = !1;
const Fu = {
  Tab: !0,
  Escape: !0
};
function Qo(e, t) {
  for (let n of co) n(e, t);
}
function Pu(e) {
  return !(e.metaKey || !Mu() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function nr(e) {
  Pt = !0, Pu(e) && (On = "keyboard", Qo("keyboard", e));
}
function Gt(e) {
  On = "pointer", (e.type === "mousedown" || e.type === "pointerdown") && (Pt = !0, Qo("pointer", e));
}
function Tl(e) {
  Iu(e) && (Pt = !0, On = "virtual");
}
function Ml(e) {
  e.target === window || e.target === document || Au || !e.isTrusted || (!Pt && !uo && (On = "virtual", Qo("virtual", e)), Pt = !1, uo = !1);
}
function Ol() {
  Pt = !1, uo = !0;
}
function fo(e) {
  if (typeof window > "u" || gn.get(It(e))) return;
  const t = It(e), n = Et(e);
  let r = t.HTMLElement.prototype.focus;
  t.HTMLElement.prototype.focus = function() {
    Pt = !0, r.apply(this, arguments);
  }, n.addEventListener("keydown", nr, !0), n.addEventListener("keyup", nr, !0), n.addEventListener("click", Tl, !0), t.addEventListener("focus", Ml, !0), t.addEventListener("blur", Ol, !1), typeof PointerEvent < "u" && (n.addEventListener("pointerdown", Gt, !0), n.addEventListener("pointermove", Gt, !0), n.addEventListener("pointerup", Gt, !0)), t.addEventListener("beforeunload", () => {
    Il(e);
  }, {
    once: !0
  }), gn.set(t, {
    focus: r
  });
}
const Il = (e, t) => {
  const n = It(e), r = Et(e);
  t && r.removeEventListener("DOMContentLoaded", t), gn.has(n) && (n.HTMLElement.prototype.focus = gn.get(n).focus, r.removeEventListener("keydown", nr, !0), r.removeEventListener("keyup", nr, !0), r.removeEventListener("click", Tl, !0), n.removeEventListener("focus", Ml, !0), n.removeEventListener("blur", Ol, !1), typeof PointerEvent < "u" && (r.removeEventListener("pointerdown", Gt, !0), r.removeEventListener("pointermove", Gt, !0), r.removeEventListener("pointerup", Gt, !0)), gn.delete(n));
};
function ku(e) {
  const t = Et(e);
  let n;
  return t.readyState !== "loading" ? fo(e) : (n = () => {
    fo(e);
  }, t.addEventListener("DOMContentLoaded", n)), () => Il(e, n);
}
typeof document < "u" && ku();
function Dl() {
  return On !== "pointer";
}
const Nu = /* @__PURE__ */ new Set([
  "checkbox",
  "radio",
  "range",
  "color",
  "file",
  "image",
  "button",
  "submit",
  "reset"
]);
function Lu(e, t, n) {
  let r = Et(n == null ? void 0 : n.target);
  const o = typeof window < "u" ? It(n == null ? void 0 : n.target).HTMLInputElement : HTMLInputElement, i = typeof window < "u" ? It(n == null ? void 0 : n.target).HTMLTextAreaElement : HTMLTextAreaElement, s = typeof window < "u" ? It(n == null ? void 0 : n.target).HTMLElement : HTMLElement, l = typeof window < "u" ? It(n == null ? void 0 : n.target).KeyboardEvent : KeyboardEvent;
  return e = e || r.activeElement instanceof o && !Nu.has(r.activeElement.type) || r.activeElement instanceof i || r.activeElement instanceof s && r.activeElement.isContentEditable, !(e && t === "keyboard" && n instanceof l && !Fu[n.key]);
}
function Vu(e, t, n) {
  fo(), se(() => {
    let r = (o, i) => {
      Lu(!!(n != null && n.isTextInput), o, i) && e(Dl());
    };
    return co.add(r), () => {
      co.delete(r);
    };
  }, t);
}
function Hu(e) {
  let { isDisabled: t, onFocus: n, onBlur: r, onFocusChange: o } = e;
  const i = te((a) => {
    if (a.target === a.currentTarget)
      return r && r(a), o && o(!1), !0;
  }, [
    r,
    o
  ]), s = $l(i), l = te((a) => {
    const c = Et(a.target), u = c ? ao(c) : ao();
    a.target === a.currentTarget && u === Sl(a.nativeEvent) && (n && n(a), o && o(!0), s(a));
  }, [
    o,
    n,
    s
  ]);
  return {
    focusProps: {
      onFocus: !t && (n || o || r) ? l : void 0,
      onBlur: !t && (r || o) ? i : void 0
    }
  };
}
function zu(e) {
  let { isDisabled: t, onBlurWithin: n, onFocusWithin: r, onFocusWithinChange: o } = e, i = U({
    isFocusWithin: !1
  }), { addGlobalListener: s, removeAllGlobalListeners: l } = El(), a = te((d) => {
    d.currentTarget.contains(d.target) && i.current.isFocusWithin && !d.currentTarget.contains(d.relatedTarget) && (i.current.isFocusWithin = !1, l(), n && n(d), o && o(!1));
  }, [
    n,
    o,
    i,
    l
  ]), c = $l(a), u = te((d) => {
    if (!d.currentTarget.contains(d.target)) return;
    const p = Et(d.target), f = ao(p);
    if (!i.current.isFocusWithin && f === Sl(d.nativeEvent)) {
      r && r(d), o && o(!0), i.current.isFocusWithin = !0, c(d);
      let v = d.currentTarget;
      s(p, "focus", (w) => {
        if (i.current.isFocusWithin && !xl(v, w.target)) {
          let m = new p.defaultView.FocusEvent("blur", {
            relatedTarget: w.target
          });
          Du(m, v);
          let _ = Rl(m);
          a(_);
        }
      }, {
        capture: !0
      });
    }
  }, [
    r,
    o,
    c,
    s,
    a
  ]);
  return t ? {
    focusWithinProps: {
      // These cannot be null, that would conflict in mergeProps
      onFocus: void 0,
      onBlur: void 0
    }
  } : {
    focusWithinProps: {
      onFocus: u,
      onBlur: a
    }
  };
}
let ho = !1, Pr = 0;
function Bu() {
  ho = !0, setTimeout(() => {
    ho = !1;
  }, 50);
}
function Yi(e) {
  e.pointerType === "touch" && Bu();
}
function ju() {
  if (!(typeof document > "u"))
    return typeof PointerEvent < "u" && document.addEventListener("pointerup", Yi), Pr++, () => {
      Pr--, !(Pr > 0) && typeof PointerEvent < "u" && document.removeEventListener("pointerup", Yi);
    };
}
function Al(e) {
  let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: o } = e, [i, s] = K(!1), l = U({
    isHovered: !1,
    ignoreEmulatedMouseEvents: !1,
    pointerType: "",
    target: null
  }).current;
  se(ju, []);
  let { addGlobalListener: a, removeAllGlobalListeners: c } = El(), { hoverProps: u, triggerHoverEnd: d } = ne(() => {
    let p = (w, m) => {
      if (l.pointerType = m, o || m === "touch" || l.isHovered || !w.currentTarget.contains(w.target)) return;
      l.isHovered = !0;
      let _ = w.currentTarget;
      l.target = _, a(Et(w.target), "pointerover", (b) => {
        l.isHovered && l.target && !xl(l.target, b.target) && f(b, b.pointerType);
      }, {
        capture: !0
      }), t && t({
        type: "hoverstart",
        target: _,
        pointerType: m
      }), n && n(!0), s(!0);
    }, f = (w, m) => {
      let _ = l.target;
      l.pointerType = "", l.target = null, !(m === "touch" || !l.isHovered || !_) && (l.isHovered = !1, c(), r && r({
        type: "hoverend",
        target: _,
        pointerType: m
      }), n && n(!1), s(!1));
    }, v = {};
    return typeof PointerEvent < "u" && (v.onPointerEnter = (w) => {
      ho && w.pointerType === "mouse" || p(w, w.pointerType);
    }, v.onPointerLeave = (w) => {
      !o && w.currentTarget.contains(w.target) && f(w, w.pointerType);
    }), {
      hoverProps: v,
      triggerHoverEnd: f
    };
  }, [
    t,
    n,
    r,
    o,
    l,
    a,
    c
  ]);
  return se(() => {
    o && d({
      currentTarget: l.target
    }, l.pointerType);
  }, [
    o
  ]), {
    hoverProps: u,
    isHovered: i
  };
}
function Fl(e = {}) {
  let { autoFocus: t = !1, isTextInput: n, within: r } = e, o = U({
    isFocused: !1,
    isFocusVisible: t || Dl()
  }), [i, s] = K(!1), [l, a] = K(() => o.current.isFocused && o.current.isFocusVisible), c = te(() => a(o.current.isFocused && o.current.isFocusVisible), []), u = te((f) => {
    o.current.isFocused = f, s(f), c();
  }, [
    c
  ]);
  Vu((f) => {
    o.current.isFocusVisible = f, c();
  }, [], {
    isTextInput: n
  });
  let { focusProps: d } = Hu({
    isDisabled: r,
    onFocusChange: u
  }), { focusWithinProps: p } = zu({
    isDisabled: !r,
    onFocusWithinChange: u
  });
  return {
    isFocused: i,
    isFocusVisible: l,
    focusProps: r ? p : d
  };
}
var Uu = Object.defineProperty, Wu = (e, t, n) => t in e ? Uu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, kr = (e, t, n) => (Wu(e, typeof t != "symbol" ? t + "" : t, n), n);
let Gu = class {
  constructor() {
    kr(this, "current", this.detect()), kr(this, "handoffState", "pending"), kr(this, "currentId", 0);
  }
  set(t) {
    this.current !== t && (this.handoffState = "pending", this.currentId = 0, this.current = t);
  }
  reset() {
    this.set(this.detect());
  }
  nextId() {
    return ++this.currentId;
  }
  get isServer() {
    return this.current === "server";
  }
  get isClient() {
    return this.current === "client";
  }
  detect() {
    return typeof window > "u" || typeof document > "u" ? "server" : "client";
  }
  handoff() {
    this.handoffState === "pending" && (this.handoffState = "complete");
  }
  get isHandoffComplete() {
    return this.handoffState === "complete";
  }
}, Ft = new Gu();
function tn(e) {
  return Ft.isServer ? null : e instanceof Node ? e.ownerDocument : e != null && e.hasOwnProperty("current") && e.current instanceof Node ? e.current.ownerDocument : document;
}
function hr(e) {
  typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((t) => setTimeout(() => {
    throw t;
  }));
}
function et() {
  let e = [], t = { addEventListener(n, r, o, i) {
    return n.addEventListener(r, o, i), t.add(() => n.removeEventListener(r, o, i));
  }, requestAnimationFrame(...n) {
    let r = requestAnimationFrame(...n);
    return t.add(() => cancelAnimationFrame(r));
  }, nextFrame(...n) {
    return t.requestAnimationFrame(() => t.requestAnimationFrame(...n));
  }, setTimeout(...n) {
    let r = setTimeout(...n);
    return t.add(() => clearTimeout(r));
  }, microTask(...n) {
    let r = { current: !0 };
    return hr(() => {
      r.current && n[0]();
    }), t.add(() => {
      r.current = !1;
    });
  }, style(n, r, o) {
    let i = n.style.getPropertyValue(r);
    return Object.assign(n.style, { [r]: o }), this.add(() => {
      Object.assign(n.style, { [r]: i });
    });
  }, group(n) {
    let r = et();
    return n(r), this.add(() => r.dispose());
  }, add(n) {
    return e.includes(n) || e.push(n), () => {
      let r = e.indexOf(n);
      if (r >= 0) for (let o of e.splice(r, 1)) o();
    };
  }, dispose() {
    for (let n of e.splice(0)) n();
  } };
  return t;
}
function Vt() {
  let [e] = K(et);
  return se(() => () => e.dispose(), [e]), e;
}
let me = (e, t) => {
  Ft.isServer ? se(e, t) : Ge(e, t);
};
function Rt(e) {
  let t = U(e);
  return me(() => {
    t.current = e;
  }, [e]), t;
}
let ee = function(e) {
  let t = Rt(e);
  return Z.useCallback((...n) => t.current(...n), [t]);
};
function qu(e) {
  let t = e.width / 2, n = e.height / 2;
  return { top: e.clientY - n, right: e.clientX + t, bottom: e.clientY + n, left: e.clientX - t };
}
function Yu(e, t) {
  return !(!e || !t || e.right < t.left || e.left > t.right || e.bottom < t.top || e.top > t.bottom);
}
function Ku({ disabled: e = !1 } = {}) {
  let t = U(null), [n, r] = K(!1), o = Vt(), i = ee(() => {
    t.current = null, r(!1), o.dispose();
  }), s = ee((l) => {
    if (o.dispose(), t.current === null) {
      t.current = l.currentTarget, r(!0);
      {
        let a = tn(l.currentTarget);
        o.addEventListener(a, "pointerup", i, !1), o.addEventListener(a, "pointermove", (c) => {
          if (t.current) {
            let u = qu(c);
            r(Yu(u, t.current.getBoundingClientRect()));
          }
        }, !1), o.addEventListener(a, "pointercancel", i, !1);
      }
    }
  });
  return { pressed: n, pressProps: e ? {} : { onPointerDown: s, onPointerUp: i, onClick: i } };
}
let Zu = ge(void 0);
function ei() {
  return he(Zu);
}
function po(...e) {
  return Array.from(new Set(e.flatMap((t) => typeof t == "string" ? t.split(" ") : []))).filter(Boolean).join(" ");
}
function ke(e, t, ...n) {
  if (e in t) {
    let o = t[e];
    return typeof o == "function" ? o(...n) : o;
  }
  let r = new Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((o) => `"${o}"`).join(", ")}.`);
  throw Error.captureStackTrace && Error.captureStackTrace(r, ke), r;
}
var Zt = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(Zt || {}), wt = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(wt || {});
function Re() {
  let e = Ju();
  return te((t) => Xu({ mergeRefs: e, ...t }), [e]);
}
function Xu({ ourProps: e, theirProps: t, slot: n, defaultTag: r, features: o, visible: i = !0, name: s, mergeRefs: l }) {
  l = l ?? Qu;
  let a = Pl(t, e);
  if (i) return Hn(a, n, r, s, l);
  let c = o ?? 0;
  if (c & 2) {
    let { static: u = !1, ...d } = a;
    if (u) return Hn(d, n, r, s, l);
  }
  if (c & 1) {
    let { unmount: u = !0, ...d } = a;
    return ke(u ? 0 : 1, { 0() {
      return null;
    }, 1() {
      return Hn({ ...d, hidden: !0, style: { display: "none" } }, n, r, s, l);
    } });
  }
  return Hn(a, n, r, s, l);
}
function Hn(e, t = {}, n, r, o) {
  let { as: i = n, children: s, refName: l = "ref", ...a } = Nr(e, ["unmount", "static"]), c = e.ref !== void 0 ? { [l]: e.ref } : {}, u = typeof s == "function" ? s(t) : s;
  "className" in a && a.className && typeof a.className == "function" && (a.className = a.className(t)), a["aria-labelledby"] && a["aria-labelledby"] === a.id && (a["aria-labelledby"] = void 0);
  let d = {};
  if (t) {
    let p = !1, f = [];
    for (let [v, w] of Object.entries(t)) typeof w == "boolean" && (p = !0), w === !0 && f.push(v.replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`));
    if (p) {
      d["data-headlessui-state"] = f.join(" ");
      for (let v of f) d[`data-${v}`] = "";
    }
  }
  if (i === pe && (Object.keys(vt(a)).length > 0 || Object.keys(vt(d)).length > 0)) if (!en(u) || Array.isArray(u) && u.length > 1) {
    if (Object.keys(vt(a)).length > 0) throw new Error(['Passing props on "Fragment"!', "", `The current component <${r} /> is rendering a "Fragment".`, "However we need to passthrough the following props:", Object.keys(vt(a)).concat(Object.keys(vt(d))).map((p) => `  - ${p}`).join(`
`), "", "You can apply a few solutions:", ['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".', "Render a single element as the child so that we can forward the props onto that element."].map((p) => `  - ${p}`).join(`
`)].join(`
`));
  } else {
    let p = u.props, f = p == null ? void 0 : p.className, v = typeof f == "function" ? (..._) => po(f(..._), a.className) : po(f, a.className), w = v ? { className: v } : {}, m = Pl(u.props, vt(Nr(a, ["ref"])));
    for (let _ in d) _ in m && delete d[_];
    return Zo(u, Object.assign({}, m, d, c, { ref: o(ed(u), c.ref) }, w));
  }
  return B(i, Object.assign({}, Nr(a, ["ref"]), i !== pe && c, i !== pe && d), u);
}
function Ju() {
  let e = U([]), t = te((n) => {
    for (let r of e.current) r != null && (typeof r == "function" ? r(n) : r.current = n);
  }, []);
  return (...n) => {
    if (!n.every((r) => r == null)) return e.current = n, t;
  };
}
function Qu(...e) {
  return e.every((t) => t == null) ? void 0 : (t) => {
    for (let n of e) n != null && (typeof n == "function" ? n(t) : n.current = t);
  };
}
function Pl(...e) {
  if (e.length === 0) return {};
  if (e.length === 1) return e[0];
  let t = {}, n = {};
  for (let r of e) for (let o in r) o.startsWith("on") && typeof r[o] == "function" ? (n[o] != null || (n[o] = []), n[o].push(r[o])) : t[o] = r[o];
  if (t.disabled || t["aria-disabled"]) for (let r in n) /^(on(?:Click|Pointer|Mouse|Key)(?:Down|Up|Press)?)$/.test(r) && (n[r] = [(o) => {
    var i;
    return (i = o == null ? void 0 : o.preventDefault) == null ? void 0 : i.call(o);
  }]);
  for (let r in n) Object.assign(t, { [r](o, ...i) {
    let s = n[r];
    for (let l of s) {
      if ((o instanceof Event || (o == null ? void 0 : o.nativeEvent) instanceof Event) && o.defaultPrevented) return;
      l(o, ...i);
    }
  } });
  return t;
}
function ti(...e) {
  if (e.length === 0) return {};
  if (e.length === 1) return e[0];
  let t = {}, n = {};
  for (let r of e) for (let o in r) o.startsWith("on") && typeof r[o] == "function" ? (n[o] != null || (n[o] = []), n[o].push(r[o])) : t[o] = r[o];
  for (let r in n) Object.assign(t, { [r](...o) {
    let i = n[r];
    for (let s of i) s == null || s(...o);
  } });
  return t;
}
function Ce(e) {
  var t;
  return Object.assign(fe(e), { displayName: (t = e.displayName) != null ? t : e.name });
}
function vt(e) {
  let t = Object.assign({}, e);
  for (let n in t) t[n] === void 0 && delete t[n];
  return t;
}
function Nr(e, t = []) {
  let n = Object.assign({}, e);
  for (let r of t) r in n && delete n[r];
  return n;
}
function ed(e) {
  return Z.version.split(".")[0] >= "19" ? e.props.ref : e.ref;
}
function td(e, t, n) {
  let [r, o] = K(n), i = e !== void 0, s = U(i), l = U(!1), a = U(!1);
  return i && !s.current && !l.current ? (l.current = !0, s.current = i, console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")) : !i && s.current && !a.current && (a.current = !0, s.current = i, console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")), [i ? e : r, ee((c) => (i || o(c), t == null ? void 0 : t(c)))];
}
function nd(e) {
  let [t] = K(e);
  return t;
}
function kl(e = {}, t = null, n = []) {
  for (let [r, o] of Object.entries(e)) Ll(n, Nl(t, r), o);
  return n;
}
function Nl(e, t) {
  return e ? e + "[" + t + "]" : t;
}
function Ll(e, t, n) {
  if (Array.isArray(n)) for (let [r, o] of n.entries()) Ll(e, Nl(t, r.toString()), o);
  else n instanceof Date ? e.push([t, n.toISOString()]) : typeof n == "boolean" ? e.push([t, n ? "1" : "0"]) : typeof n == "string" ? e.push([t, n]) : typeof n == "number" ? e.push([t, `${n}`]) : n == null ? e.push([t, ""]) : kl(n, t, e);
}
let rd = "span";
var Xt = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(Xt || {});
function od(e, t) {
  var n;
  let { features: r = 1, ...o } = e, i = { ref: t, "aria-hidden": (r & 2) === 2 ? !0 : (n = o["aria-hidden"]) != null ? n : void 0, hidden: (r & 4) === 4 ? !0 : void 0, style: { position: "fixed", top: 1, left: 1, width: 1, height: 0, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0", ...(r & 4) === 4 && (r & 2) !== 2 && { display: "none" } } };
  return Re()({ ourProps: i, theirProps: o, slot: {}, defaultTag: rd, name: "Hidden" });
}
let Cn = Ce(od), id = ge(null);
function sd({ children: e }) {
  let t = he(id);
  if (!t) return Z.createElement(Z.Fragment, null, e);
  let { target: n } = t;
  return n ? Qt(Z.createElement(Z.Fragment, null, e), n) : null;
}
function ld({ data: e, form: t, disabled: n, onReset: r, overrides: o }) {
  let [i, s] = K(null), l = Vt();
  return se(() => {
    if (r && i) return l.addEventListener(i, "reset", r);
  }, [i, t, r]), Z.createElement(sd, null, Z.createElement(ad, { setForm: s, formId: t }), kl(e).map(([a, c]) => Z.createElement(Cn, { features: Xt.Hidden, ...vt({ key: a, as: "input", type: "hidden", hidden: !0, readOnly: !0, form: t, disabled: n, name: a, value: c, ...o }) })));
}
function ad({ setForm: e, formId: t }) {
  return se(() => {
    if (t) {
      let n = document.getElementById(t);
      n && e(n);
    }
  }, [e, t]), t ? null : Z.createElement(Cn, { features: Xt.Hidden, as: "input", type: "hidden", hidden: !0, readOnly: !0, ref: (n) => {
    if (!n) return;
    let r = n.closest("form");
    r && e(r);
  } });
}
let cd = ge(void 0);
function Vl() {
  return he(cd);
}
function ud(e) {
  let t = e.parentElement, n = null;
  for (; t && !(t instanceof HTMLFieldSetElement); ) t instanceof HTMLLegendElement && (n = t), t = t.parentElement;
  let r = (t == null ? void 0 : t.getAttribute("disabled")) === "";
  return r && dd(n) ? !1 : r;
}
function dd(e) {
  if (!e) return !1;
  let t = e.previousElementSibling;
  for (; t !== null; ) {
    if (t instanceof HTMLLegendElement) return !1;
    t = t.previousElementSibling;
  }
  return !0;
}
let Hl = Symbol();
function fd(e, t = !0) {
  return Object.assign(e, { [Hl]: t });
}
function Fe(...e) {
  let t = U(e);
  se(() => {
    t.current = e;
  }, [e]);
  let n = ee((r) => {
    for (let o of t.current) o != null && (typeof o == "function" ? o(r) : o.current = r);
  });
  return e.every((r) => r == null || (r == null ? void 0 : r[Hl])) ? void 0 : n;
}
let pr = ge(null);
pr.displayName = "DescriptionContext";
function zl() {
  let e = he(pr);
  if (e === null) {
    let t = new Error("You used a <Description /> component, but it is not inside a relevant parent.");
    throw Error.captureStackTrace && Error.captureStackTrace(t, zl), t;
  }
  return e;
}
function hd() {
  var e, t;
  return (t = (e = he(pr)) == null ? void 0 : e.value) != null ? t : void 0;
}
function pd() {
  let [e, t] = K([]);
  return [e.length > 0 ? e.join(" ") : void 0, ne(() => function(n) {
    let r = ee((i) => (t((s) => [...s, i]), () => t((s) => {
      let l = s.slice(), a = l.indexOf(i);
      return a !== -1 && l.splice(a, 1), l;
    }))), o = ne(() => ({ register: r, slot: n.slot, name: n.name, props: n.props, value: n.value }), [r, n.slot, n.name, n.props, n.value]);
    return Z.createElement(pr.Provider, { value: o }, n.children);
  }, [t])];
}
let md = "p";
function gd(e, t) {
  let n = Ie(), r = ei(), { id: o = `headlessui-description-${n}`, ...i } = e, s = zl(), l = Fe(t);
  me(() => s.register(o), [o, s.register]);
  let a = r || !1, c = ne(() => ({ ...s.slot, disabled: a }), [s.slot, a]), u = { ref: l, ...s.props, id: o };
  return Re()({ ourProps: u, theirProps: i, slot: c, defaultTag: md, name: s.name || "Description" });
}
let vd = Ce(gd), wd = Object.assign(vd, {});
var Me = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(Me || {});
let mr = ge(null);
mr.displayName = "LabelContext";
function Bl() {
  let e = he(mr);
  if (e === null) {
    let t = new Error("You used a <Label /> component, but it is not inside a relevant parent.");
    throw Error.captureStackTrace && Error.captureStackTrace(t, Bl), t;
  }
  return e;
}
function gr(e) {
  var t, n, r;
  let o = (n = (t = he(mr)) == null ? void 0 : t.value) != null ? n : void 0;
  return ((r = e == null ? void 0 : e.length) != null ? r : 0) > 0 ? [o, ...e].filter(Boolean).join(" ") : o;
}
function yd({ inherit: e = !1 } = {}) {
  let t = gr(), [n, r] = K([]), o = e ? [t, ...n].filter(Boolean) : n;
  return [o.length > 0 ? o.join(" ") : void 0, ne(() => function(i) {
    let s = ee((a) => (r((c) => [...c, a]), () => r((c) => {
      let u = c.slice(), d = u.indexOf(a);
      return d !== -1 && u.splice(d, 1), u;
    }))), l = ne(() => ({ register: s, slot: i.slot, name: i.name, props: i.props, value: i.value }), [s, i.slot, i.name, i.props, i.value]);
    return Z.createElement(mr.Provider, { value: l }, i.children);
  }, [r])];
}
let bd = "label";
function _d(e, t) {
  var n;
  let r = Ie(), o = Bl(), i = Vl(), s = ei(), { id: l = `headlessui-label-${r}`, htmlFor: a = i ?? ((n = o.props) == null ? void 0 : n.htmlFor), passive: c = !1, ...u } = e, d = Fe(t);
  me(() => o.register(l), [l, o.register]);
  let p = ee((m) => {
    let _ = m.currentTarget;
    if (_ instanceof HTMLLabelElement && m.preventDefault(), o.props && "onClick" in o.props && typeof o.props.onClick == "function" && o.props.onClick(m), _ instanceof HTMLLabelElement) {
      let b = document.getElementById(_.htmlFor);
      if (b) {
        let S = b.getAttribute("disabled");
        if (S === "true" || S === "") return;
        let E = b.getAttribute("aria-disabled");
        if (E === "true" || E === "") return;
        (b instanceof HTMLInputElement && (b.type === "radio" || b.type === "checkbox") || b.role === "radio" || b.role === "checkbox" || b.role === "switch") && b.click(), b.focus({ preventScroll: !0 });
      }
    }
  }), f = s || !1, v = ne(() => ({ ...o.slot, disabled: f }), [o.slot, f]), w = { ref: d, ...o.props, id: l, htmlFor: a, onClick: p };
  return c && ("onClick" in w && (delete w.htmlFor, delete w.onClick), "onClick" in u && delete u.onClick), Re()({ ourProps: w, theirProps: u, slot: v, defaultTag: a ? bd : "div", name: o.name || "Label" });
}
let xd = Ce(_d), Sd = Object.assign(xd, {}), Cd = ge(() => {
});
function Ed({ value: e, children: t }) {
  return Z.createElement(Cd.Provider, { value: e }, t);
}
function jt(e, t, n) {
  let r = n.initialDeps ?? [], o;
  function i() {
    var s, l, a, c;
    let u;
    n.key && ((s = n.debug) != null && s.call(n)) && (u = Date.now());
    const d = e();
    if (!(d.length !== r.length || d.some((v, w) => r[w] !== v)))
      return o;
    r = d;
    let f;
    if (n.key && ((l = n.debug) != null && l.call(n)) && (f = Date.now()), o = t(...d), n.key && ((a = n.debug) != null && a.call(n))) {
      const v = Math.round((Date.now() - u) * 100) / 100, w = Math.round((Date.now() - f) * 100) / 100, m = w / 16, _ = (b, S) => {
        for (b = String(b); b.length < S; )
          b = " " + b;
        return b;
      };
      console.info(
        `%c⏱ ${_(w, 5)} /${_(v, 5)} ms`,
        `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(
          0,
          Math.min(120 - 120 * m, 120)
        )}deg 100% 31%);`,
        n == null ? void 0 : n.key
      );
    }
    return (c = n == null ? void 0 : n.onChange) == null || c.call(n, o), o;
  }
  return i.updateDeps = (s) => {
    r = s;
  }, i;
}
function Ki(e, t) {
  if (e === void 0)
    throw new Error("Unexpected undefined");
  return e;
}
const Rd = (e, t) => Math.abs(e - t) <= 1, $d = (e, t, n) => {
  let r;
  return function(...o) {
    e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, o), n);
  };
};
var cn = { NODE_ENV: "production" };
const Zi = (e) => {
  const { offsetWidth: t, offsetHeight: n } = e;
  return { width: t, height: n };
}, Td = (e) => e, Md = (e) => {
  const t = Math.max(e.startIndex - e.overscan, 0), n = Math.min(e.endIndex + e.overscan, e.count - 1), r = [];
  for (let o = t; o <= n; o++)
    r.push(o);
  return r;
}, Od = (e, t) => {
  const n = e.scrollElement;
  if (!n)
    return;
  const r = e.targetWindow;
  if (!r)
    return;
  const o = (s) => {
    const { width: l, height: a } = s;
    t({ width: Math.round(l), height: Math.round(a) });
  };
  if (o(Zi(n)), !r.ResizeObserver)
    return () => {
    };
  const i = new r.ResizeObserver((s) => {
    const l = () => {
      const a = s[0];
      if (a != null && a.borderBoxSize) {
        const c = a.borderBoxSize[0];
        if (c) {
          o({ width: c.inlineSize, height: c.blockSize });
          return;
        }
      }
      o(Zi(n));
    };
    e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(l) : l();
  });
  return i.observe(n, { box: "border-box" }), () => {
    i.unobserve(n);
  };
}, Xi = {
  passive: !0
}, Ji = typeof window > "u" ? !0 : "onscrollend" in window, Id = (e, t) => {
  const n = e.scrollElement;
  if (!n)
    return;
  const r = e.targetWindow;
  if (!r)
    return;
  let o = 0;
  const i = e.options.useScrollendEvent && Ji ? () => {
  } : $d(
    r,
    () => {
      t(o, !1);
    },
    e.options.isScrollingResetDelay
  ), s = (u) => () => {
    const { horizontal: d, isRtl: p } = e.options;
    o = d ? n.scrollLeft * (p && -1 || 1) : n.scrollTop, i(), t(o, u);
  }, l = s(!0), a = s(!1);
  a(), n.addEventListener("scroll", l, Xi);
  const c = e.options.useScrollendEvent && Ji;
  return c && n.addEventListener("scrollend", a, Xi), () => {
    n.removeEventListener("scroll", l), c && n.removeEventListener("scrollend", a);
  };
}, Dd = (e, t, n) => {
  if (t != null && t.borderBoxSize) {
    const r = t.borderBoxSize[0];
    if (r)
      return Math.round(
        r[n.options.horizontal ? "inlineSize" : "blockSize"]
      );
  }
  return e[n.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, Ad = (e, {
  adjustments: t = 0,
  behavior: n
}, r) => {
  var o, i;
  const s = e + t;
  (i = (o = r.scrollElement) == null ? void 0 : o.scrollTo) == null || i.call(o, {
    [r.options.horizontal ? "left" : "top"]: s,
    behavior: n
  });
};
class Fd {
  constructor(t) {
    this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollToIndexTimeoutId = null, this.measurementsCache = [], this.itemSizeCache = /* @__PURE__ */ new Map(), this.pendingMeasuredCacheIndexes = [], this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = /* @__PURE__ */ new Map(), this.observer = /* @__PURE__ */ (() => {
      let n = null;
      const r = () => n || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : n = new this.targetWindow.ResizeObserver((o) => {
        o.forEach((i) => {
          const s = () => {
            this._measureElement(i.target, i);
          };
          this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
        });
      }));
      return {
        disconnect: () => {
          var o;
          (o = r()) == null || o.disconnect(), n = null;
        },
        observe: (o) => {
          var i;
          return (i = r()) == null ? void 0 : i.observe(o, { box: "border-box" });
        },
        unobserve: (o) => {
          var i;
          return (i = r()) == null ? void 0 : i.unobserve(o);
        }
      };
    })(), this.range = null, this.setOptions = (n) => {
      Object.entries(n).forEach(([r, o]) => {
        typeof o > "u" && delete n[r];
      }), this.options = {
        debug: !1,
        initialOffset: 0,
        overscan: 1,
        paddingStart: 0,
        paddingEnd: 0,
        scrollPaddingStart: 0,
        scrollPaddingEnd: 0,
        horizontal: !1,
        getItemKey: Td,
        rangeExtractor: Md,
        onChange: () => {
        },
        measureElement: Dd,
        initialRect: { width: 0, height: 0 },
        scrollMargin: 0,
        gap: 0,
        indexAttribute: "data-index",
        initialMeasurementsCache: [],
        lanes: 1,
        isScrollingResetDelay: 150,
        enabled: !0,
        isRtl: !1,
        useScrollendEvent: !1,
        useAnimationFrameWithResizeObserver: !1,
        ...n
      };
    }, this.notify = (n) => {
      var r, o;
      (o = (r = this.options).onChange) == null || o.call(r, this, n);
    }, this.maybeNotify = jt(
      () => (this.calculateRange(), [
        this.isScrolling,
        this.range ? this.range.startIndex : null,
        this.range ? this.range.endIndex : null
      ]),
      (n) => {
        this.notify(n);
      },
      {
        key: cn.NODE_ENV !== "production",
        debug: () => this.options.debug,
        initialDeps: [
          this.isScrolling,
          this.range ? this.range.startIndex : null,
          this.range ? this.range.endIndex : null
        ]
      }
    ), this.cleanup = () => {
      this.unsubs.filter(Boolean).forEach((n) => n()), this.unsubs = [], this.observer.disconnect(), this.scrollElement = null, this.targetWindow = null;
    }, this._didMount = () => () => {
      this.cleanup();
    }, this._willUpdate = () => {
      var n;
      const r = this.options.enabled ? this.options.getScrollElement() : null;
      if (this.scrollElement !== r) {
        if (this.cleanup(), !r) {
          this.maybeNotify();
          return;
        }
        this.scrollElement = r, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((n = this.scrollElement) == null ? void 0 : n.window) ?? null, this.elementsCache.forEach((o) => {
          this.observer.observe(o);
        }), this._scrollToOffset(this.getScrollOffset(), {
          adjustments: void 0,
          behavior: void 0
        }), this.unsubs.push(
          this.options.observeElementRect(this, (o) => {
            this.scrollRect = o, this.maybeNotify();
          })
        ), this.unsubs.push(
          this.options.observeElementOffset(this, (o, i) => {
            this.scrollAdjustments = 0, this.scrollDirection = i ? this.getScrollOffset() < o ? "forward" : "backward" : null, this.scrollOffset = o, this.isScrolling = i, this.maybeNotify();
          })
        );
      }
    }, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (n, r) => {
      const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
      for (let s = r - 1; s >= 0; s--) {
        const l = n[s];
        if (o.has(l.lane))
          continue;
        const a = i.get(
          l.lane
        );
        if (a == null || l.end > a.end ? i.set(l.lane, l) : l.end < a.end && o.set(l.lane, !0), o.size === this.options.lanes)
          break;
      }
      return i.size === this.options.lanes ? Array.from(i.values()).sort((s, l) => s.end === l.end ? s.index - l.index : s.end - l.end)[0] : void 0;
    }, this.getMeasurementOptions = jt(
      () => [
        this.options.count,
        this.options.paddingStart,
        this.options.scrollMargin,
        this.options.getItemKey,
        this.options.enabled
      ],
      (n, r, o, i, s) => (this.pendingMeasuredCacheIndexes = [], {
        count: n,
        paddingStart: r,
        scrollMargin: o,
        getItemKey: i,
        enabled: s
      }),
      {
        key: !1
      }
    ), this.getMeasurements = jt(
      () => [this.getMeasurementOptions(), this.itemSizeCache],
      ({ count: n, paddingStart: r, scrollMargin: o, getItemKey: i, enabled: s }, l) => {
        if (!s)
          return this.measurementsCache = [], this.itemSizeCache.clear(), [];
        this.measurementsCache.length === 0 && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((u) => {
          this.itemSizeCache.set(u.key, u.size);
        }));
        const a = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
        this.pendingMeasuredCacheIndexes = [];
        const c = this.measurementsCache.slice(0, a);
        for (let u = a; u < n; u++) {
          const d = i(u), p = this.options.lanes === 1 ? c[u - 1] : this.getFurthestMeasurement(c, u), f = p ? p.end + this.options.gap : r + o, v = l.get(d), w = typeof v == "number" ? v : this.options.estimateSize(u), m = f + w, _ = p ? p.lane : u % this.options.lanes;
          c[u] = {
            index: u,
            start: f,
            size: w,
            end: m,
            key: d,
            lane: _
          };
        }
        return this.measurementsCache = c, c;
      },
      {
        key: cn.NODE_ENV !== "production",
        debug: () => this.options.debug
      }
    ), this.calculateRange = jt(
      () => [
        this.getMeasurements(),
        this.getSize(),
        this.getScrollOffset(),
        this.options.lanes
      ],
      (n, r, o, i) => this.range = n.length > 0 && r > 0 ? Pd({
        measurements: n,
        outerSize: r,
        scrollOffset: o,
        lanes: i
      }) : null,
      {
        key: cn.NODE_ENV !== "production",
        debug: () => this.options.debug
      }
    ), this.getVirtualIndexes = jt(
      () => {
        let n = null, r = null;
        const o = this.calculateRange();
        return o && (n = o.startIndex, r = o.endIndex), this.maybeNotify.updateDeps([this.isScrolling, n, r]), [
          this.options.rangeExtractor,
          this.options.overscan,
          this.options.count,
          n,
          r
        ];
      },
      (n, r, o, i, s) => i === null || s === null ? [] : n({
        startIndex: i,
        endIndex: s,
        overscan: r,
        count: o
      }),
      {
        key: cn.NODE_ENV !== "production",
        debug: () => this.options.debug
      }
    ), this.indexFromElement = (n) => {
      const r = this.options.indexAttribute, o = n.getAttribute(r);
      return o ? parseInt(o, 10) : (console.warn(
        `Missing attribute name '${r}={index}' on measured element.`
      ), -1);
    }, this._measureElement = (n, r) => {
      const o = this.indexFromElement(n), i = this.measurementsCache[o];
      if (!i)
        return;
      const s = i.key, l = this.elementsCache.get(s);
      l !== n && (l && this.observer.unobserve(l), this.observer.observe(n), this.elementsCache.set(s, n)), n.isConnected && this.resizeItem(o, this.options.measureElement(n, r, this));
    }, this.resizeItem = (n, r) => {
      const o = this.measurementsCache[n];
      if (!o)
        return;
      const i = this.itemSizeCache.get(o.key) ?? o.size, s = r - i;
      s !== 0 && ((this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(o, s, this) : o.start < this.getScrollOffset() + this.scrollAdjustments) && this._scrollToOffset(this.getScrollOffset(), {
        adjustments: this.scrollAdjustments += s,
        behavior: void 0
      }), this.pendingMeasuredCacheIndexes.push(o.index), this.itemSizeCache = new Map(this.itemSizeCache.set(o.key, r)), this.notify(!1));
    }, this.measureElement = (n) => {
      if (!n) {
        this.elementsCache.forEach((r, o) => {
          r.isConnected || (this.observer.unobserve(r), this.elementsCache.delete(o));
        });
        return;
      }
      this._measureElement(n, void 0);
    }, this.getVirtualItems = jt(
      () => [this.getVirtualIndexes(), this.getMeasurements()],
      (n, r) => {
        const o = [];
        for (let i = 0, s = n.length; i < s; i++) {
          const l = n[i], a = r[l];
          o.push(a);
        }
        return o;
      },
      {
        key: cn.NODE_ENV !== "production",
        debug: () => this.options.debug
      }
    ), this.getVirtualItemForOffset = (n) => {
      const r = this.getMeasurements();
      if (r.length !== 0)
        return Ki(
          r[jl(
            0,
            r.length - 1,
            (o) => Ki(r[o]).start,
            n
          )]
        );
    }, this.getOffsetForAlignment = (n, r, o = 0) => {
      const i = this.getSize(), s = this.getScrollOffset();
      r === "auto" && (r = n >= s + i ? "end" : "start"), r === "center" ? n += (o - i) / 2 : r === "end" && (n -= i);
      const l = this.getTotalSize() - i;
      return Math.max(Math.min(l, n), 0);
    }, this.getOffsetForIndex = (n, r = "auto") => {
      n = Math.max(0, Math.min(n, this.options.count - 1));
      const o = this.measurementsCache[n];
      if (!o)
        return;
      const i = this.getSize(), s = this.getScrollOffset();
      if (r === "auto")
        if (o.end >= s + i - this.options.scrollPaddingEnd)
          r = "end";
        else if (o.start <= s + this.options.scrollPaddingStart)
          r = "start";
        else
          return [s, r];
      const l = r === "end" ? o.end + this.options.scrollPaddingEnd : o.start - this.options.scrollPaddingStart;
      return [
        this.getOffsetForAlignment(l, r, o.size),
        r
      ];
    }, this.isDynamicMode = () => this.elementsCache.size > 0, this.cancelScrollToIndex = () => {
      this.scrollToIndexTimeoutId !== null && this.targetWindow && (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), this.scrollToIndexTimeoutId = null);
    }, this.scrollToOffset = (n, { align: r = "start", behavior: o } = {}) => {
      this.cancelScrollToIndex(), o === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      ), this._scrollToOffset(this.getOffsetForAlignment(n, r), {
        adjustments: void 0,
        behavior: o
      });
    }, this.scrollToIndex = (n, { align: r = "auto", behavior: o } = {}) => {
      n = Math.max(0, Math.min(n, this.options.count - 1)), this.cancelScrollToIndex(), o === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      );
      const i = this.getOffsetForIndex(n, r);
      if (!i) return;
      const [s, l] = i;
      this._scrollToOffset(s, { adjustments: void 0, behavior: o }), o !== "smooth" && this.isDynamicMode() && this.targetWindow && (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
        if (this.scrollToIndexTimeoutId = null, this.elementsCache.has(
          this.options.getItemKey(n)
        )) {
          const c = this.getOffsetForIndex(n, l);
          if (!c) return;
          const [u] = c, d = this.getScrollOffset();
          Rd(u, d) || this.scrollToIndex(n, { align: l, behavior: o });
        } else
          this.scrollToIndex(n, { align: l, behavior: o });
      }));
    }, this.scrollBy = (n, { behavior: r } = {}) => {
      this.cancelScrollToIndex(), r === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      ), this._scrollToOffset(this.getScrollOffset() + n, {
        adjustments: void 0,
        behavior: r
      });
    }, this.getTotalSize = () => {
      var n;
      const r = this.getMeasurements();
      let o;
      if (r.length === 0)
        o = this.options.paddingStart;
      else if (this.options.lanes === 1)
        o = ((n = r[r.length - 1]) == null ? void 0 : n.end) ?? 0;
      else {
        const i = Array(this.options.lanes).fill(null);
        let s = r.length - 1;
        for (; s >= 0 && i.some((l) => l === null); ) {
          const l = r[s];
          i[l.lane] === null && (i[l.lane] = l.end), s--;
        }
        o = Math.max(...i.filter((l) => l !== null));
      }
      return Math.max(
        o - this.options.scrollMargin + this.options.paddingEnd,
        0
      );
    }, this._scrollToOffset = (n, {
      adjustments: r,
      behavior: o
    }) => {
      this.options.scrollToFn(n, { behavior: o, adjustments: r }, this);
    }, this.measure = () => {
      this.itemSizeCache = /* @__PURE__ */ new Map(), this.notify(!1);
    }, this.setOptions(t);
  }
}
const jl = (e, t, n, r) => {
  for (; e <= t; ) {
    const o = (e + t) / 2 | 0, i = n(o);
    if (i < r)
      e = o + 1;
    else if (i > r)
      t = o - 1;
    else
      return o;
  }
  return e > 0 ? e - 1 : 0;
};
function Pd({
  measurements: e,
  outerSize: t,
  scrollOffset: n,
  lanes: r
}) {
  const o = e.length - 1, i = (a) => e[a].start;
  if (e.length <= r)
    return {
      startIndex: 0,
      endIndex: o
    };
  let s = jl(
    0,
    o,
    i,
    n
  ), l = s;
  if (r === 1)
    for (; l < o && e[l].end < n + t; )
      l++;
  else if (r > 1) {
    const a = Array(r).fill(0);
    for (; l < o && a.some((u) => u < n + t); ) {
      const u = e[l];
      a[u.lane] = u.end, l++;
    }
    const c = Array(r).fill(n + t);
    for (; s >= 0 && c.some((u) => u >= n); ) {
      const u = e[s];
      c[u.lane] = u.start, s--;
    }
    s = Math.max(0, s - s % r), l = Math.min(o, l + (r - 1 - l % r));
  }
  return { startIndex: s, endIndex: l };
}
const Qi = typeof document < "u" ? Ge : se;
function kd(e) {
  const t = nt(() => ({}), {})[1], n = {
    ...e,
    onChange: (o, i) => {
      var s;
      i ? Ne(t) : t(), (s = e.onChange) == null || s.call(e, o, i);
    }
  }, [r] = K(
    () => new Fd(n)
  );
  return r.setOptions(n), Qi(() => r._didMount(), []), Qi(() => r._willUpdate()), r;
}
function Ul(e) {
  return kd({
    observeElementRect: Od,
    observeElementOffset: Id,
    scrollToFn: Ad,
    ...e
  });
}
function Nd(e, t) {
  return e !== null && t !== null && typeof e == "object" && typeof t == "object" && "id" in e && "id" in t ? e.id === t.id : e === t;
}
function Ld(e = Nd) {
  return te((t, n) => {
    if (typeof e == "string") {
      let r = e;
      return (t == null ? void 0 : t[r]) === (n == null ? void 0 : n[r]);
    }
    return e(t, n);
  }, [e]);
}
function Vd(e) {
  if (e === null) return { width: 0, height: 0 };
  let { width: t, height: n } = e.getBoundingClientRect();
  return { width: t, height: n };
}
function es(e, t = !1) {
  let [n, r] = nt(() => ({}), {}), o = ne(() => Vd(e), [e, n]);
  return me(() => {
    if (!e) return;
    let i = new ResizeObserver(r);
    return i.observe(e), () => {
      i.disconnect();
    };
  }, [e]), t ? { width: `${o.width}px`, height: `${o.height}px` } : o;
}
let Hd = class extends Map {
  constructor(t) {
    super(), this.factory = t;
  }
  get(t) {
    let n = super.get(t);
    return n === void 0 && (n = this.factory(t), this.set(t, n)), n;
  }
};
function Wl(e, t) {
  let n = e(), r = /* @__PURE__ */ new Set();
  return { getSnapshot() {
    return n;
  }, subscribe(o) {
    return r.add(o), () => r.delete(o);
  }, dispatch(o, ...i) {
    let s = t[o].call(n, ...i);
    s && (n = s, r.forEach((l) => l()));
  } };
}
function Gl(e) {
  return fr(e.subscribe, e.getSnapshot, e.getSnapshot);
}
let zd = new Hd(() => Wl(() => [], { ADD(e) {
  return this.includes(e) ? this : [...this, e];
}, REMOVE(e) {
  let t = this.indexOf(e);
  if (t === -1) return this;
  let n = this.slice();
  return n.splice(t, 1), n;
} }));
function nn(e, t) {
  let n = zd.get(t), r = Ie(), o = Gl(n);
  if (me(() => {
    if (e) return n.dispatch("ADD", r), () => n.dispatch("REMOVE", r);
  }, [n, e]), !e) return !1;
  let i = o.indexOf(r), s = o.length;
  return i === -1 && (i = s, s += 1), i === s - 1;
}
let mo = /* @__PURE__ */ new Map(), vn = /* @__PURE__ */ new Map();
function ts(e) {
  var t;
  let n = (t = vn.get(e)) != null ? t : 0;
  return vn.set(e, n + 1), n !== 0 ? () => ns(e) : (mo.set(e, { "aria-hidden": e.getAttribute("aria-hidden"), inert: e.inert }), e.setAttribute("aria-hidden", "true"), e.inert = !0, () => ns(e));
}
function ns(e) {
  var t;
  let n = (t = vn.get(e)) != null ? t : 1;
  if (n === 1 ? vn.delete(e) : vn.set(e, n - 1), n !== 1) return;
  let r = mo.get(e);
  r && (r["aria-hidden"] === null ? e.removeAttribute("aria-hidden") : e.setAttribute("aria-hidden", r["aria-hidden"]), e.inert = r.inert, mo.delete(e));
}
function ql(e, { allowed: t, disallowed: n } = {}) {
  let r = nn(e, "inert-others");
  me(() => {
    var o, i;
    if (!r) return;
    let s = et();
    for (let a of (o = n == null ? void 0 : n()) != null ? o : []) a && s.add(ts(a));
    let l = (i = t == null ? void 0 : t()) != null ? i : [];
    for (let a of l) {
      if (!a) continue;
      let c = tn(a);
      if (!c) continue;
      let u = a.parentElement;
      for (; u && u !== c.body; ) {
        for (let d of u.children) l.some((p) => d.contains(p)) || s.add(ts(d));
        u = u.parentElement;
      }
    }
    return s.dispose;
  }, [r, t, n]);
}
function Yl(e, t, n) {
  let r = Rt((o) => {
    let i = o.getBoundingClientRect();
    i.x === 0 && i.y === 0 && i.width === 0 && i.height === 0 && n();
  });
  se(() => {
    if (!e) return;
    let o = t === null ? null : t instanceof HTMLElement ? t : t.current;
    if (!o) return;
    let i = et();
    if (typeof ResizeObserver < "u") {
      let s = new ResizeObserver(() => r.current(o));
      s.observe(o), i.add(() => s.disconnect());
    }
    if (typeof IntersectionObserver < "u") {
      let s = new IntersectionObserver(() => r.current(o));
      s.observe(o), i.add(() => s.disconnect());
    }
    return () => i.dispose();
  }, [t, r, e]);
}
let rr = ["[contentEditable=true]", "[tabindex]", "a[href]", "area[href]", "button:not([disabled])", "iframe", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])"].map((e) => `${e}:not([tabindex='-1'])`).join(","), Bd = ["[data-autofocus]"].map((e) => `${e}:not([tabindex='-1'])`).join(",");
var ct = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e[e.AutoFocus = 64] = "AutoFocus", e))(ct || {}), go = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(go || {}), jd = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(jd || {});
function Ud(e = document.body) {
  return e == null ? [] : Array.from(e.querySelectorAll(rr)).sort((t, n) => Math.sign((t.tabIndex || Number.MAX_SAFE_INTEGER) - (n.tabIndex || Number.MAX_SAFE_INTEGER)));
}
function Wd(e = document.body) {
  return e == null ? [] : Array.from(e.querySelectorAll(Bd)).sort((t, n) => Math.sign((t.tabIndex || Number.MAX_SAFE_INTEGER) - (n.tabIndex || Number.MAX_SAFE_INTEGER)));
}
var Kl = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(Kl || {});
function Gd(e, t = 0) {
  var n;
  return e === ((n = tn(e)) == null ? void 0 : n.body) ? !1 : ke(t, { 0() {
    return e.matches(rr);
  }, 1() {
    let r = e;
    for (; r !== null; ) {
      if (r.matches(rr)) return !0;
      r = r.parentElement;
    }
    return !1;
  } });
}
var qd = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(qd || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
  e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
  e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function ht(e) {
  e == null || e.focus({ preventScroll: !0 });
}
let Yd = ["textarea", "input"].join(",");
function Kd(e) {
  var t, n;
  return (n = (t = e == null ? void 0 : e.matches) == null ? void 0 : t.call(e, Yd)) != null ? n : !1;
}
function Zl(e, t = (n) => n) {
  return e.slice().sort((n, r) => {
    let o = t(n), i = t(r);
    if (o === null || i === null) return 0;
    let s = o.compareDocumentPosition(i);
    return s & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : s & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
  });
}
function wn(e, t, { sorted: n = !0, relativeTo: r = null, skipElements: o = [] } = {}) {
  let i = Array.isArray(e) ? e.length > 0 ? e[0].ownerDocument : document : e.ownerDocument, s = Array.isArray(e) ? n ? Zl(e) : e : t & 64 ? Wd(e) : Ud(e);
  o.length > 0 && s.length > 1 && (s = s.filter((f) => !o.some((v) => v != null && "current" in v ? (v == null ? void 0 : v.current) === f : v === f))), r = r ?? i.activeElement;
  let l = (() => {
    if (t & 5) return 1;
    if (t & 10) return -1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), a = (() => {
    if (t & 1) return 0;
    if (t & 2) return Math.max(0, s.indexOf(r)) - 1;
    if (t & 4) return Math.max(0, s.indexOf(r)) + 1;
    if (t & 8) return s.length - 1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), c = t & 32 ? { preventScroll: !0 } : {}, u = 0, d = s.length, p;
  do {
    if (u >= d || u + d <= 0) return 0;
    let f = a + u;
    if (t & 16) f = (f + d) % d;
    else {
      if (f < 0) return 3;
      if (f >= d) return 1;
    }
    p = s[f], p == null || p.focus(c), u += l;
  } while (p !== i.activeElement);
  return t & 6 && Kd(p) && p.select(), 2;
}
function Xl() {
  return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function Zd() {
  return /Android/gi.test(window.navigator.userAgent);
}
function Jl() {
  return Xl() || Zd();
}
function un(e, t, n, r) {
  let o = Rt(n);
  se(() => {
    if (!e) return;
    function i(s) {
      o.current(s);
    }
    return document.addEventListener(t, i, r), () => document.removeEventListener(t, i, r);
  }, [e, t, r]);
}
function Ql(e, t, n, r) {
  let o = Rt(n);
  se(() => {
    if (!e) return;
    function i(s) {
      o.current(s);
    }
    return window.addEventListener(t, i, r), () => window.removeEventListener(t, i, r);
  }, [e, t, r]);
}
const rs = 30;
function ea(e, t, n) {
  let r = nn(e, "outside-click"), o = Rt(n), i = te(function(a, c) {
    if (a.defaultPrevented) return;
    let u = c(a);
    if (u === null || !u.getRootNode().contains(u) || !u.isConnected) return;
    let d = function p(f) {
      return typeof f == "function" ? p(f()) : Array.isArray(f) || f instanceof Set ? f : [f];
    }(t);
    for (let p of d) if (p !== null && (p.contains(u) || a.composed && a.composedPath().includes(p))) return;
    return !Gd(u, Kl.Loose) && u.tabIndex !== -1 && a.preventDefault(), o.current(a, u);
  }, [o, t]), s = U(null);
  un(r, "pointerdown", (a) => {
    var c, u;
    s.current = ((u = (c = a.composedPath) == null ? void 0 : c.call(a)) == null ? void 0 : u[0]) || a.target;
  }, !0), un(r, "mousedown", (a) => {
    var c, u;
    s.current = ((u = (c = a.composedPath) == null ? void 0 : c.call(a)) == null ? void 0 : u[0]) || a.target;
  }, !0), un(r, "click", (a) => {
    Jl() || s.current && (i(a, () => s.current), s.current = null);
  }, !0);
  let l = U({ x: 0, y: 0 });
  un(r, "touchstart", (a) => {
    l.current.x = a.touches[0].clientX, l.current.y = a.touches[0].clientY;
  }, !0), un(r, "touchend", (a) => {
    let c = { x: a.changedTouches[0].clientX, y: a.changedTouches[0].clientY };
    if (!(Math.abs(c.x - l.current.x) >= rs || Math.abs(c.y - l.current.y) >= rs)) return i(a, () => a.target instanceof HTMLElement ? a.target : null);
  }, !0), Ql(r, "blur", (a) => i(a, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
function Ht(...e) {
  return ne(() => tn(...e), [...e]);
}
function ni(e, t, n, r) {
  let o = Rt(n);
  se(() => {
    e = e ?? window;
    function i(s) {
      o.current(s);
    }
    return e.addEventListener(t, i, r), () => e.removeEventListener(t, i, r);
  }, [e, t, r]);
}
function ta(e) {
  let t = U({ value: "", selectionStart: null, selectionEnd: null });
  return ni(e, "blur", (n) => {
    let r = n.target;
    r instanceof HTMLInputElement && (t.current = { value: r.value, selectionStart: r.selectionStart, selectionEnd: r.selectionEnd });
  }), ee(() => {
    if (document.activeElement !== e && e instanceof HTMLInputElement && e.isConnected) {
      if (e.focus({ preventScroll: !0 }), e.value !== t.current.value) e.setSelectionRange(e.value.length, e.value.length);
      else {
        let { selectionStart: n, selectionEnd: r } = t.current;
        n !== null && r !== null && e.setSelectionRange(n, r);
      }
      t.current = { value: "", selectionStart: null, selectionEnd: null };
    }
  });
}
function Xd(e, t) {
  return ne(() => {
    var n;
    if (e.type) return e.type;
    let r = (n = e.as) != null ? n : "button";
    if (typeof r == "string" && r.toLowerCase() === "button" || (t == null ? void 0 : t.tagName) === "BUTTON" && !t.hasAttribute("type")) return "button";
  }, [e.type, e.as, t]);
}
function Jd() {
  let e;
  return { before({ doc: t }) {
    var n;
    let r = t.documentElement, o = (n = t.defaultView) != null ? n : window;
    e = Math.max(0, o.innerWidth - r.clientWidth);
  }, after({ doc: t, d: n }) {
    let r = t.documentElement, o = Math.max(0, r.clientWidth - r.offsetWidth), i = Math.max(0, e - o);
    n.style(r, "paddingRight", `${i}px`);
  } };
}
function Qd() {
  return Xl() ? { before({ doc: e, d: t, meta: n }) {
    function r(o) {
      return n.containers.flatMap((i) => i()).some((i) => i.contains(o));
    }
    t.microTask(() => {
      var o;
      if (window.getComputedStyle(e.documentElement).scrollBehavior !== "auto") {
        let l = et();
        l.style(e.documentElement, "scrollBehavior", "auto"), t.add(() => t.microTask(() => l.dispose()));
      }
      let i = (o = window.scrollY) != null ? o : window.pageYOffset, s = null;
      t.addEventListener(e, "click", (l) => {
        if (l.target instanceof HTMLElement) try {
          let a = l.target.closest("a");
          if (!a) return;
          let { hash: c } = new URL(a.href), u = e.querySelector(c);
          u && !r(u) && (s = u);
        } catch {
        }
      }, !0), t.addEventListener(e, "touchstart", (l) => {
        if (l.target instanceof HTMLElement) if (r(l.target)) {
          let a = l.target;
          for (; a.parentElement && r(a.parentElement); ) a = a.parentElement;
          t.style(a, "overscrollBehavior", "contain");
        } else t.style(l.target, "touchAction", "none");
      }), t.addEventListener(e, "touchmove", (l) => {
        if (l.target instanceof HTMLElement) {
          if (l.target.tagName === "INPUT") return;
          if (r(l.target)) {
            let a = l.target;
            for (; a.parentElement && a.dataset.headlessuiPortal !== "" && !(a.scrollHeight > a.clientHeight || a.scrollWidth > a.clientWidth); ) a = a.parentElement;
            a.dataset.headlessuiPortal === "" && l.preventDefault();
          } else l.preventDefault();
        }
      }, { passive: !1 }), t.add(() => {
        var l;
        let a = (l = window.scrollY) != null ? l : window.pageYOffset;
        i !== a && window.scrollTo(0, i), s && s.isConnected && (s.scrollIntoView({ block: "nearest" }), s = null);
      });
    });
  } } : {};
}
function ef() {
  return { before({ doc: e, d: t }) {
    t.style(e.documentElement, "overflow", "hidden");
  } };
}
function tf(e) {
  let t = {};
  for (let n of e) Object.assign(t, n(t));
  return t;
}
let Dt = Wl(() => /* @__PURE__ */ new Map(), { PUSH(e, t) {
  var n;
  let r = (n = this.get(e)) != null ? n : { doc: e, count: 0, d: et(), meta: /* @__PURE__ */ new Set() };
  return r.count++, r.meta.add(t), this.set(e, r), this;
}, POP(e, t) {
  let n = this.get(e);
  return n && (n.count--, n.meta.delete(t)), this;
}, SCROLL_PREVENT({ doc: e, d: t, meta: n }) {
  let r = { doc: e, d: t, meta: tf(n) }, o = [Qd(), Jd(), ef()];
  o.forEach(({ before: i }) => i == null ? void 0 : i(r)), o.forEach(({ after: i }) => i == null ? void 0 : i(r));
}, SCROLL_ALLOW({ d: e }) {
  e.dispose();
}, TEARDOWN({ doc: e }) {
  this.delete(e);
} });
Dt.subscribe(() => {
  let e = Dt.getSnapshot(), t = /* @__PURE__ */ new Map();
  for (let [n] of e) t.set(n, n.documentElement.style.overflow);
  for (let n of e.values()) {
    let r = t.get(n.doc) === "hidden", o = n.count !== 0;
    (o && !r || !o && r) && Dt.dispatch(n.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", n), n.count === 0 && Dt.dispatch("TEARDOWN", n);
  }
});
function nf(e, t, n = () => ({ containers: [] })) {
  let r = Gl(Dt), o = t ? r.get(t) : void 0, i = o ? o.count > 0 : !1;
  return me(() => {
    if (!(!t || !e)) return Dt.dispatch("PUSH", t, n), () => Dt.dispatch("POP", t, n);
  }, [e, t]), i;
}
function na(e, t, n = () => [document.body]) {
  let r = nn(e, "scroll-lock");
  nf(r, t, (o) => {
    var i;
    return { containers: [...(i = o.containers) != null ? i : [], n] };
  });
}
function os(e) {
  return [e.screenX, e.screenY];
}
function rf() {
  let e = U([-1, -1]);
  return { wasMoved(t) {
    let n = os(t);
    return e.current[0] === n[0] && e.current[1] === n[1] ? !1 : (e.current = n, !0);
  }, update(t) {
    e.current = os(t);
  } };
}
function of(e = 0) {
  let [t, n] = K(e), r = te((a) => n(a), [t]), o = te((a) => n((c) => c | a), [t]), i = te((a) => (t & a) === a, [t]), s = te((a) => n((c) => c & ~a), [n]), l = te((a) => n((c) => c ^ a), [n]);
  return { flags: t, setFlag: r, addFlag: o, hasFlag: i, removeFlag: s, toggleFlag: l };
}
var sf = { NODE_ENV: "production" }, is, ss;
typeof process < "u" && typeof globalThis < "u" && typeof Element < "u" && ((is = process == null ? void 0 : sf) == null ? void 0 : is.NODE_ENV) === "test" && typeof ((ss = Element == null ? void 0 : Element.prototype) == null ? void 0 : ss.getAnimations) > "u" && (Element.prototype.getAnimations = function() {
  return console.warn(["Headless UI has polyfilled `Element.prototype.getAnimations` for your tests.", "Please install a proper polyfill e.g. `jsdom-testing-mocks`, to silence these warnings.", "", "Example usage:", "```js", "import { mockAnimationsApi } from 'jsdom-testing-mocks'", "mockAnimationsApi()", "```"].join(`
`)), [];
});
var lf = ((e) => (e[e.None = 0] = "None", e[e.Closed = 1] = "Closed", e[e.Enter = 2] = "Enter", e[e.Leave = 4] = "Leave", e))(lf || {});
function ra(e) {
  let t = {};
  for (let n in e) e[n] === !0 && (t[`data-${n}`] = "");
  return t;
}
function oa(e, t, n, r) {
  let [o, i] = K(n), { hasFlag: s, addFlag: l, removeFlag: a } = of(e && o ? 3 : 0), c = U(!1), u = U(!1), d = Vt();
  return me(() => {
    var p;
    if (e) {
      if (n && i(!0), !t) {
        n && l(3);
        return;
      }
      return (p = r == null ? void 0 : r.start) == null || p.call(r, n), af(t, { inFlight: c, prepare() {
        u.current ? u.current = !1 : u.current = c.current, c.current = !0, !u.current && (n ? (l(3), a(4)) : (l(4), a(2)));
      }, run() {
        u.current ? n ? (a(3), l(4)) : (a(4), l(3)) : n ? a(1) : l(1);
      }, done() {
        var f;
        u.current && typeof t.getAnimations == "function" && t.getAnimations().length > 0 || (c.current = !1, a(7), n || i(!1), (f = r == null ? void 0 : r.end) == null || f.call(r, n));
      } });
    }
  }, [e, n, t, d]), e ? [o, { closed: s(1), enter: s(2), leave: s(4), transition: s(2) || s(4) }] : [n, { closed: void 0, enter: void 0, leave: void 0, transition: void 0 }];
}
function af(e, { prepare: t, run: n, done: r, inFlight: o }) {
  let i = et();
  return uf(e, { prepare: t, inFlight: o }), i.nextFrame(() => {
    n(), i.requestAnimationFrame(() => {
      i.add(cf(e, r));
    });
  }), i.dispose;
}
function cf(e, t) {
  var n, r;
  let o = et();
  if (!e) return o.dispose;
  let i = !1;
  o.add(() => {
    i = !0;
  });
  let s = (r = (n = e.getAnimations) == null ? void 0 : n.call(e).filter((l) => l instanceof CSSTransition)) != null ? r : [];
  return s.length === 0 ? (t(), o.dispose) : (Promise.allSettled(s.map((l) => l.finished)).then(() => {
    i || t();
  }), o.dispose);
}
function uf(e, { inFlight: t, prepare: n }) {
  if (t != null && t.current) {
    n();
    return;
  }
  let r = e.style.transition;
  e.style.transition = "none", n(), e.offsetHeight, e.style.transition = r;
}
function df(e, { container: t, accept: n, walk: r }) {
  let o = U(n), i = U(r);
  se(() => {
    o.current = n, i.current = r;
  }, [n, r]), me(() => {
    if (!t || !e) return;
    let s = tn(t);
    if (!s) return;
    let l = o.current, a = i.current, c = Object.assign((d) => l(d), { acceptNode: l }), u = s.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, c, !1);
    for (; u.nextNode(); ) a(u.currentNode);
  }, [t, e, o, i]);
}
function En(e, t) {
  let n = U([]), r = ee(e);
  se(() => {
    let o = [...n.current];
    for (let [i, s] of t.entries()) if (n.current[i] !== s) {
      let l = r(t, o);
      return n.current = t, l;
    }
  }, [r, ...t]);
}
function vr() {
  return typeof window < "u";
}
function rn(e) {
  return ia(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Le(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function rt(e) {
  var t;
  return (t = (ia(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ia(e) {
  return vr() ? e instanceof Node || e instanceof Le(e).Node : !1;
}
function De(e) {
  return vr() ? e instanceof Element || e instanceof Le(e).Element : !1;
}
function tt(e) {
  return vr() ? e instanceof HTMLElement || e instanceof Le(e).HTMLElement : !1;
}
function ls(e) {
  return !vr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Le(e).ShadowRoot;
}
function In(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = We(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o);
}
function ff(e) {
  return ["table", "td", "th"].includes(rn(e));
}
function wr(e) {
  return [":popover-open", ":modal"].some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function ri(e) {
  const t = oi(), n = De(e) ? We(e) : e;
  return ["transform", "translate", "scale", "rotate", "perspective"].some((r) => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "translate", "scale", "rotate", "perspective", "filter"].some((r) => (n.willChange || "").includes(r)) || ["paint", "layout", "strict", "content"].some((r) => (n.contain || "").includes(r));
}
function hf(e) {
  let t = _t(e);
  for (; tt(t) && !Jt(t); ) {
    if (ri(t))
      return t;
    if (wr(t))
      return null;
    t = _t(t);
  }
  return null;
}
function oi() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
function Jt(e) {
  return ["html", "body", "#document"].includes(rn(e));
}
function We(e) {
  return Le(e).getComputedStyle(e);
}
function yr(e) {
  return De(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function _t(e) {
  if (rn(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    ls(e) && e.host || // Fallback.
    rt(e)
  );
  return ls(t) ? t.host : t;
}
function sa(e) {
  const t = _t(e);
  return Jt(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : tt(t) && In(t) ? t : sa(t);
}
function Rn(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = sa(e), i = o === ((r = e.ownerDocument) == null ? void 0 : r.body), s = Le(o);
  if (i) {
    const l = vo(s);
    return t.concat(s, s.visualViewport || [], In(o) ? o : [], l && n ? Rn(l) : []);
  }
  return t.concat(o, Rn(o, [], n));
}
function vo(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function pf() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: r
    } = t;
    return n + "/" + r;
  }).join(" ") : navigator.userAgent;
}
const kt = Math.min, Oe = Math.max, $n = Math.round, zn = Math.floor, Qe = (e) => ({
  x: e,
  y: e
}), mf = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, gf = {
  start: "end",
  end: "start"
};
function as(e, t, n) {
  return Oe(e, kt(t, n));
}
function on(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function xt(e) {
  return e.split("-")[0];
}
function Dn(e) {
  return e.split("-")[1];
}
function la(e) {
  return e === "x" ? "y" : "x";
}
function aa(e) {
  return e === "y" ? "height" : "width";
}
function bt(e) {
  return ["top", "bottom"].includes(xt(e)) ? "y" : "x";
}
function ca(e) {
  return la(bt(e));
}
function vf(e, t, n) {
  n === void 0 && (n = !1);
  const r = Dn(e), o = ca(e), i = aa(o);
  let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (s = or(s)), [s, or(s)];
}
function wf(e) {
  const t = or(e);
  return [wo(e), t, wo(t)];
}
function wo(e) {
  return e.replace(/start|end/g, (t) => gf[t]);
}
function yf(e, t, n) {
  const r = ["left", "right"], o = ["right", "left"], i = ["top", "bottom"], s = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? o : r : t ? r : o;
    case "left":
    case "right":
      return t ? i : s;
    default:
      return [];
  }
}
function bf(e, t, n, r) {
  const o = Dn(e);
  let i = yf(xt(e), n === "start", r);
  return o && (i = i.map((s) => s + "-" + o), t && (i = i.concat(i.map(wo)))), i;
}
function or(e) {
  return e.replace(/left|right|bottom|top/g, (t) => mf[t]);
}
function _f(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function xf(e) {
  return typeof e != "number" ? _f(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ir(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function cs(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const i = bt(t), s = ca(t), l = aa(s), a = xt(t), c = i === "y", u = r.x + r.width / 2 - o.width / 2, d = r.y + r.height / 2 - o.height / 2, p = r[l] / 2 - o[l] / 2;
  let f;
  switch (a) {
    case "top":
      f = {
        x: u,
        y: r.y - o.height
      };
      break;
    case "bottom":
      f = {
        x: u,
        y: r.y + r.height
      };
      break;
    case "right":
      f = {
        x: r.x + r.width,
        y: d
      };
      break;
    case "left":
      f = {
        x: r.x - o.width,
        y: d
      };
      break;
    default:
      f = {
        x: r.x,
        y: r.y
      };
  }
  switch (Dn(t)) {
    case "start":
      f[s] -= p * (n && c ? -1 : 1);
      break;
    case "end":
      f[s] += p * (n && c ? -1 : 1);
      break;
  }
  return f;
}
const Sf = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: i = [],
    platform: s
  } = n, l = i.filter(Boolean), a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let c = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: d
  } = cs(c, r, a), p = r, f = {}, v = 0;
  for (let w = 0; w < l.length; w++) {
    const {
      name: m,
      fn: _
    } = l[w], {
      x: b,
      y: S,
      data: E,
      reset: M
    } = await _({
      x: u,
      y: d,
      initialPlacement: r,
      placement: p,
      strategy: o,
      middlewareData: f,
      rects: c,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = b ?? u, d = S ?? d, f = {
      ...f,
      [m]: {
        ...f[m],
        ...E
      }
    }, M && v <= 50 && (v++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (c = M.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : M.rects), {
      x: u,
      y: d
    } = cs(c, p, a)), w = -1);
  }
  return {
    x: u,
    y: d,
    placement: p,
    strategy: o,
    middlewareData: f
  };
};
async function br(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: i,
    rects: s,
    elements: l,
    strategy: a
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = on(t, e), v = xf(f), m = l[p ? d === "floating" ? "reference" : "floating" : d], _ = ir(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(m))) == null || n ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(l.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: a
  })), b = d === "floating" ? {
    x: r,
    y: o,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l.floating)), E = await (i.isElement == null ? void 0 : i.isElement(S)) ? await (i.getScale == null ? void 0 : i.getScale(S)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, M = ir(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: l,
    rect: b,
    offsetParent: S,
    strategy: a
  }) : b);
  return {
    top: (_.top - M.top + v.top) / E.y,
    bottom: (M.bottom - _.bottom + v.bottom) / E.y,
    left: (_.left - M.left + v.left) / E.x,
    right: (M.right - _.right + v.right) / E.x
  };
}
const Cf = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: i,
        rects: s,
        initialPlacement: l,
        platform: a,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: w = !0,
        ...m
      } = on(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const _ = xt(o), b = bt(l), S = xt(l) === l, E = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)), M = p || (S || !w ? [or(l)] : wf(l)), I = v !== "none";
      !p && I && M.push(...bf(l, w, v, E));
      const O = [l, ...M], x = await br(t, m), g = [];
      let y = ((r = i.flip) == null ? void 0 : r.overflows) || [];
      if (u && g.push(x[_]), d) {
        const k = vf(o, s, E);
        g.push(x[k[0]], x[k[1]]);
      }
      if (y = [...y, {
        placement: o,
        overflows: g
      }], !g.every((k) => k <= 0)) {
        var C, R;
        const k = (((C = i.flip) == null ? void 0 : C.index) || 0) + 1, F = O[k];
        if (F) {
          var L;
          const P = d === "alignment" ? b !== bt(F) : !1, A = ((L = y[0]) == null ? void 0 : L.overflows[0]) > 0;
          if (!P || A)
            return {
              data: {
                index: k,
                overflows: y
              },
              reset: {
                placement: F
              }
            };
        }
        let N = (R = y.filter((P) => P.overflows[0] <= 0).sort((P, A) => P.overflows[1] - A.overflows[1])[0]) == null ? void 0 : R.placement;
        if (!N)
          switch (f) {
            case "bestFit": {
              var D;
              const P = (D = y.filter((A) => {
                if (I) {
                  const H = bt(A.placement);
                  return H === b || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  H === "y";
                }
                return !0;
              }).map((A) => [A.placement, A.overflows.filter((H) => H > 0).reduce((H, V) => H + V, 0)]).sort((A, H) => A[1] - H[1])[0]) == null ? void 0 : D[0];
              P && (N = P);
              break;
            }
            case "initialPlacement":
              N = l;
              break;
          }
        if (o !== N)
          return {
            reset: {
              placement: N
            }
          };
      }
      return {};
    }
  };
};
async function Ef(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), s = xt(n), l = Dn(n), a = bt(n) === "y", c = ["left", "top"].includes(s) ? -1 : 1, u = i && a ? -1 : 1, d = on(t, e);
  let {
    mainAxis: p,
    crossAxis: f,
    alignmentAxis: v
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return l && typeof v == "number" && (f = l === "end" ? v * -1 : v), a ? {
    x: f * u,
    y: p * c
  } : {
    x: p * c,
    y: f * u
  };
}
const Rf = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: i,
        placement: s,
        middlewareData: l
      } = t, a = await Ef(t, e);
      return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
        x: o + a.x,
        y: i + a.y,
        data: {
          ...a,
          placement: s
        }
      };
    }
  };
}, $f = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o
      } = t, {
        mainAxis: i = !0,
        crossAxis: s = !1,
        limiter: l = {
          fn: (m) => {
            let {
              x: _,
              y: b
            } = m;
            return {
              x: _,
              y: b
            };
          }
        },
        ...a
      } = on(e, t), c = {
        x: n,
        y: r
      }, u = await br(t, a), d = bt(xt(o)), p = la(d);
      let f = c[p], v = c[d];
      if (i) {
        const m = p === "y" ? "top" : "left", _ = p === "y" ? "bottom" : "right", b = f + u[m], S = f - u[_];
        f = as(b, f, S);
      }
      if (s) {
        const m = d === "y" ? "top" : "left", _ = d === "y" ? "bottom" : "right", b = v + u[m], S = v - u[_];
        v = as(b, v, S);
      }
      const w = l.fn({
        ...t,
        [p]: f,
        [d]: v
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - r,
          enabled: {
            [p]: i,
            [d]: s
          }
        }
      };
    }
  };
}, Tf = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        rects: i,
        platform: s,
        elements: l
      } = t, {
        apply: a = () => {
        },
        ...c
      } = on(e, t), u = await br(t, c), d = xt(o), p = Dn(o), f = bt(o) === "y", {
        width: v,
        height: w
      } = i.floating;
      let m, _;
      d === "top" || d === "bottom" ? (m = d, _ = p === (await (s.isRTL == null ? void 0 : s.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, m = p === "end" ? "top" : "bottom");
      const b = w - u.top - u.bottom, S = v - u.left - u.right, E = kt(w - u[m], b), M = kt(v - u[_], S), I = !t.middlewareData.shift;
      let O = E, x = M;
      if ((n = t.middlewareData.shift) != null && n.enabled.x && (x = S), (r = t.middlewareData.shift) != null && r.enabled.y && (O = b), I && !p) {
        const y = Oe(u.left, 0), C = Oe(u.right, 0), R = Oe(u.top, 0), L = Oe(u.bottom, 0);
        f ? x = v - 2 * (y !== 0 || C !== 0 ? y + C : Oe(u.left, u.right)) : O = w - 2 * (R !== 0 || L !== 0 ? R + L : Oe(u.top, u.bottom));
      }
      await a({
        ...t,
        availableWidth: x,
        availableHeight: O
      });
      const g = await s.getDimensions(l.floating);
      return v !== g.width || w !== g.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ua(e) {
  const t = We(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = tt(e), i = o ? e.offsetWidth : n, s = o ? e.offsetHeight : r, l = $n(n) !== i || $n(r) !== s;
  return l && (n = i, r = s), {
    width: n,
    height: r,
    $: l
  };
}
function ii(e) {
  return De(e) ? e : e.contextElement;
}
function qt(e) {
  const t = ii(e);
  if (!tt(t))
    return Qe(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: i
  } = ua(t);
  let s = (i ? $n(n.width) : n.width) / r, l = (i ? $n(n.height) : n.height) / o;
  return (!s || !Number.isFinite(s)) && (s = 1), (!l || !Number.isFinite(l)) && (l = 1), {
    x: s,
    y: l
  };
}
const Mf = /* @__PURE__ */ Qe(0);
function da(e) {
  const t = Le(e);
  return !oi() || !t.visualViewport ? Mf : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Of(e, t, n) {
  return t === void 0 && (t = !1), !n || t && n !== Le(e) ? !1 : t;
}
function Nt(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), i = ii(e);
  let s = Qe(1);
  t && (r ? De(r) && (s = qt(r)) : s = qt(e));
  const l = Of(i, n, r) ? da(i) : Qe(0);
  let a = (o.left + l.x) / s.x, c = (o.top + l.y) / s.y, u = o.width / s.x, d = o.height / s.y;
  if (i) {
    const p = Le(i), f = r && De(r) ? Le(r) : r;
    let v = p, w = vo(v);
    for (; w && r && f !== v; ) {
      const m = qt(w), _ = w.getBoundingClientRect(), b = We(w), S = _.left + (w.clientLeft + parseFloat(b.paddingLeft)) * m.x, E = _.top + (w.clientTop + parseFloat(b.paddingTop)) * m.y;
      a *= m.x, c *= m.y, u *= m.x, d *= m.y, a += S, c += E, v = Le(w), w = vo(v);
    }
  }
  return ir({
    width: u,
    height: d,
    x: a,
    y: c
  });
}
function si(e, t) {
  const n = yr(e).scrollLeft;
  return t ? t.left + n : Nt(rt(e)).left + n;
}
function fa(e, t, n) {
  n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), o = r.left + t.scrollLeft - (n ? 0 : (
    // RTL <body> scrollbar.
    si(e, r)
  )), i = r.top + t.scrollTop;
  return {
    x: o,
    y: i
  };
}
function If(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const i = o === "fixed", s = rt(r), l = t ? wr(t.floating) : !1;
  if (r === s || l && i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = Qe(1);
  const u = Qe(0), d = tt(r);
  if ((d || !d && !i) && ((rn(r) !== "body" || In(s)) && (a = yr(r)), tt(r))) {
    const f = Nt(r);
    c = qt(r), u.x = f.x + r.clientLeft, u.y = f.y + r.clientTop;
  }
  const p = s && !d && !i ? fa(s, a, !0) : Qe(0);
  return {
    width: n.width * c.x,
    height: n.height * c.y,
    x: n.x * c.x - a.scrollLeft * c.x + u.x + p.x,
    y: n.y * c.y - a.scrollTop * c.y + u.y + p.y
  };
}
function Df(e) {
  return Array.from(e.getClientRects());
}
function Af(e) {
  const t = rt(e), n = yr(e), r = e.ownerDocument.body, o = Oe(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), i = Oe(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + si(e);
  const l = -n.scrollTop;
  return We(r).direction === "rtl" && (s += Oe(t.clientWidth, r.clientWidth) - o), {
    width: o,
    height: i,
    x: s,
    y: l
  };
}
function Ff(e, t) {
  const n = Le(e), r = rt(e), o = n.visualViewport;
  let i = r.clientWidth, s = r.clientHeight, l = 0, a = 0;
  if (o) {
    i = o.width, s = o.height;
    const c = oi();
    (!c || c && t === "fixed") && (l = o.offsetLeft, a = o.offsetTop);
  }
  return {
    width: i,
    height: s,
    x: l,
    y: a
  };
}
function Pf(e, t) {
  const n = Nt(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, i = tt(e) ? qt(e) : Qe(1), s = e.clientWidth * i.x, l = e.clientHeight * i.y, a = o * i.x, c = r * i.y;
  return {
    width: s,
    height: l,
    x: a,
    y: c
  };
}
function us(e, t, n) {
  let r;
  if (t === "viewport")
    r = Ff(e, n);
  else if (t === "document")
    r = Af(rt(e));
  else if (De(t))
    r = Pf(t, n);
  else {
    const o = da(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return ir(r);
}
function ha(e, t) {
  const n = _t(e);
  return n === t || !De(n) || Jt(n) ? !1 : We(n).position === "fixed" || ha(n, t);
}
function kf(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = Rn(e, [], !1).filter((l) => De(l) && rn(l) !== "body"), o = null;
  const i = We(e).position === "fixed";
  let s = i ? _t(e) : e;
  for (; De(s) && !Jt(s); ) {
    const l = We(s), a = ri(s);
    !a && l.position === "fixed" && (o = null), (i ? !a && !o : !a && l.position === "static" && !!o && ["absolute", "fixed"].includes(o.position) || In(s) && !a && ha(e, s)) ? r = r.filter((u) => u !== s) : o = l, s = _t(s);
  }
  return t.set(e, r), r;
}
function Nf(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const s = [...n === "clippingAncestors" ? wr(t) ? [] : kf(t, this._c) : [].concat(n), r], l = s[0], a = s.reduce((c, u) => {
    const d = us(t, u, o);
    return c.top = Oe(d.top, c.top), c.right = kt(d.right, c.right), c.bottom = kt(d.bottom, c.bottom), c.left = Oe(d.left, c.left), c;
  }, us(t, l, o));
  return {
    width: a.right - a.left,
    height: a.bottom - a.top,
    x: a.left,
    y: a.top
  };
}
function Lf(e) {
  const {
    width: t,
    height: n
  } = ua(e);
  return {
    width: t,
    height: n
  };
}
function Vf(e, t, n) {
  const r = tt(t), o = rt(t), i = n === "fixed", s = Nt(e, !0, i, t);
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const a = Qe(0);
  function c() {
    a.x = si(o);
  }
  if (r || !r && !i)
    if ((rn(t) !== "body" || In(o)) && (l = yr(t)), r) {
      const f = Nt(t, !0, i, t);
      a.x = f.x + t.clientLeft, a.y = f.y + t.clientTop;
    } else o && c();
  i && !r && o && c();
  const u = o && !r && !i ? fa(o, l) : Qe(0), d = s.left + l.scrollLeft - a.x - u.x, p = s.top + l.scrollTop - a.y - u.y;
  return {
    x: d,
    y: p,
    width: s.width,
    height: s.height
  };
}
function Lr(e) {
  return We(e).position === "static";
}
function ds(e, t) {
  if (!tt(e) || We(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return rt(e) === n && (n = n.ownerDocument.body), n;
}
function pa(e, t) {
  const n = Le(e);
  if (wr(e))
    return n;
  if (!tt(e)) {
    let o = _t(e);
    for (; o && !Jt(o); ) {
      if (De(o) && !Lr(o))
        return o;
      o = _t(o);
    }
    return n;
  }
  let r = ds(e, t);
  for (; r && ff(r) && Lr(r); )
    r = ds(r, t);
  return r && Jt(r) && Lr(r) && !ri(r) ? n : r || hf(e) || n;
}
const Hf = async function(e) {
  const t = this.getOffsetParent || pa, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: Vf(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function zf(e) {
  return We(e).direction === "rtl";
}
const Bf = {
  convertOffsetParentRelativeRectToViewportRelativeRect: If,
  getDocumentElement: rt,
  getClippingRect: Nf,
  getOffsetParent: pa,
  getElementRects: Hf,
  getClientRects: Df,
  getDimensions: Lf,
  getScale: qt,
  isElement: De,
  isRTL: zf
};
function ma(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function jf(e, t) {
  let n = null, r;
  const o = rt(e);
  function i() {
    var l;
    clearTimeout(r), (l = n) == null || l.disconnect(), n = null;
  }
  function s(l, a) {
    l === void 0 && (l = !1), a === void 0 && (a = 1), i();
    const c = e.getBoundingClientRect(), {
      left: u,
      top: d,
      width: p,
      height: f
    } = c;
    if (l || t(), !p || !f)
      return;
    const v = zn(d), w = zn(o.clientWidth - (u + p)), m = zn(o.clientHeight - (d + f)), _ = zn(u), S = {
      rootMargin: -v + "px " + -w + "px " + -m + "px " + -_ + "px",
      threshold: Oe(0, kt(1, a)) || 1
    };
    let E = !0;
    function M(I) {
      const O = I[0].intersectionRatio;
      if (O !== a) {
        if (!E)
          return s();
        O ? s(!1, O) : r = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      O === 1 && !ma(c, e.getBoundingClientRect()) && s(), E = !1;
    }
    try {
      n = new IntersectionObserver(M, {
        ...S,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      n = new IntersectionObserver(M, S);
    }
    n.observe(e);
  }
  return s(!0), i;
}
function Uf(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: i = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: l = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = r, c = ii(e), u = o || i ? [...c ? Rn(c) : [], ...Rn(t)] : [];
  u.forEach((_) => {
    o && _.addEventListener("scroll", n, {
      passive: !0
    }), i && _.addEventListener("resize", n);
  });
  const d = c && l ? jf(c, n) : null;
  let p = -1, f = null;
  s && (f = new ResizeObserver((_) => {
    let [b] = _;
    b && b.target === c && f && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var S;
      (S = f) == null || S.observe(t);
    })), n();
  }), c && !a && f.observe(c), f.observe(t));
  let v, w = a ? Nt(e) : null;
  a && m();
  function m() {
    const _ = Nt(e);
    w && !ma(w, _) && n(), w = _, v = requestAnimationFrame(m);
  }
  return n(), () => {
    var _;
    u.forEach((b) => {
      o && b.removeEventListener("scroll", n), i && b.removeEventListener("resize", n);
    }), d == null || d(), (_ = f) == null || _.disconnect(), f = null, a && cancelAnimationFrame(v);
  };
}
const Vr = br, Wf = Rf, Gf = $f, qf = Cf, Yf = Tf, Kf = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = {
    platform: Bf,
    ...n
  }, i = {
    ...o.platform,
    _c: r
  };
  return Sf(e, t, {
    ...o,
    platform: i
  });
};
var Kn = typeof document < "u" ? Ge : se;
function sr(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (r = n; r-- !== 0; )
        if (!sr(e[r], t[r]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), n = o.length, n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[r]))
        return !1;
    for (r = n; r-- !== 0; ) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !sr(e[i], t[i]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function ga(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function fs(e, t) {
  const n = ga(e);
  return Math.round(t * n) / n;
}
function Hr(e) {
  const t = U(e);
  return Kn(() => {
    t.current = e;
  }), t;
}
function Zf(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: r = [],
    platform: o,
    elements: {
      reference: i,
      floating: s
    } = {},
    transform: l = !0,
    whileElementsMounted: a,
    open: c
  } = e, [u, d] = K({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [p, f] = K(r);
  sr(p, r) || f(r);
  const [v, w] = K(null), [m, _] = K(null), b = te((P) => {
    P !== I.current && (I.current = P, w(P));
  }, []), S = te((P) => {
    P !== O.current && (O.current = P, _(P));
  }, []), E = i || v, M = s || m, I = U(null), O = U(null), x = U(u), g = a != null, y = Hr(a), C = Hr(o), R = Hr(c), L = te(() => {
    if (!I.current || !O.current)
      return;
    const P = {
      placement: t,
      strategy: n,
      middleware: p
    };
    C.current && (P.platform = C.current), Kf(I.current, O.current, P).then((A) => {
      const H = {
        ...A,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: R.current !== !1
      };
      D.current && !sr(x.current, H) && (x.current = H, Ne(() => {
        d(H);
      }));
    });
  }, [p, t, n, C, R]);
  Kn(() => {
    c === !1 && x.current.isPositioned && (x.current.isPositioned = !1, d((P) => ({
      ...P,
      isPositioned: !1
    })));
  }, [c]);
  const D = U(!1);
  Kn(() => (D.current = !0, () => {
    D.current = !1;
  }), []), Kn(() => {
    if (E && (I.current = E), M && (O.current = M), E && M) {
      if (y.current)
        return y.current(E, M, L);
      L();
    }
  }, [E, M, L, y, g]);
  const k = ne(() => ({
    reference: I,
    floating: O,
    setReference: b,
    setFloating: S
  }), [b, S]), F = ne(() => ({
    reference: E,
    floating: M
  }), [E, M]), N = ne(() => {
    const P = {
      position: n,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return P;
    const A = fs(F.floating, u.x), H = fs(F.floating, u.y);
    return l ? {
      ...P,
      transform: "translate(" + A + "px, " + H + "px)",
      ...ga(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: A,
      top: H
    };
  }, [n, l, F.floating, u.x, u.y]);
  return ne(() => ({
    ...u,
    update: L,
    refs: k,
    elements: F,
    floatingStyles: N
  }), [u, L, k, F, N]);
}
const va = (e, t) => ({
  ...Wf(e),
  options: [e, t]
}), Xf = (e, t) => ({
  ...Gf(e),
  options: [e, t]
}), Jf = (e, t) => ({
  ...qf(e),
  options: [e, t]
}), Qf = (e, t) => ({
  ...Yf(e),
  options: [e, t]
}), wa = {
  ...lo
}, eh = wa.useInsertionEffect, th = eh || ((e) => e());
function ya(e) {
  const t = U(() => {
  });
  return th(() => {
    t.current = e;
  }), te(function() {
    for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++)
      r[o] = arguments[o];
    return t.current == null ? void 0 : t.current(...r);
  }, []);
}
var yo = typeof document < "u" ? Ge : se;
let hs = !1, nh = 0;
const ps = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + nh++
);
function rh() {
  const [e, t] = K(() => hs ? ps() : void 0);
  return yo(() => {
    e == null && t(ps());
  }, []), se(() => {
    hs = !0;
  }, []), e;
}
const oh = wa.useId, ih = oh || rh;
function sh() {
  const e = /* @__PURE__ */ new Map();
  return {
    emit(t, n) {
      var r;
      (r = e.get(t)) == null || r.forEach((o) => o(n));
    },
    on(t, n) {
      e.set(t, [...e.get(t) || [], n]);
    },
    off(t, n) {
      var r;
      e.set(t, ((r = e.get(t)) == null ? void 0 : r.filter((o) => o !== n)) || []);
    }
  };
}
const lh = /* @__PURE__ */ ge(null), ah = /* @__PURE__ */ ge(null), ch = () => {
  var e;
  return ((e = he(lh)) == null ? void 0 : e.id) || null;
}, uh = () => he(ah), dh = "data-floating-ui-focusable";
function fh(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: r
  } = e, o = ih(), i = U({}), [s] = K(() => sh()), l = ch() != null, [a, c] = K(r.reference), u = ya((f, v, w) => {
    i.current.openEvent = f ? v : void 0, s.emit("openchange", {
      open: f,
      event: v,
      reason: w,
      nested: l
    }), n == null || n(f, v, w);
  }), d = ne(() => ({
    setPositionReference: c
  }), []), p = ne(() => ({
    reference: a || r.reference || null,
    floating: r.floating || null,
    domReference: r.reference
  }), [a, r.reference, r.floating]);
  return ne(() => ({
    dataRef: i,
    open: t,
    onOpenChange: u,
    elements: p,
    events: s,
    floatingId: o,
    refs: d
  }), [t, u, p, s, o, d]);
}
function hh(e) {
  e === void 0 && (e = {});
  const {
    nodeId: t
  } = e, n = fh({
    ...e,
    elements: {
      reference: null,
      floating: null,
      ...e.elements
    }
  }), r = e.rootContext || n, o = r.elements, [i, s] = K(null), [l, a] = K(null), u = (o == null ? void 0 : o.domReference) || i, d = U(null), p = uh();
  yo(() => {
    u && (d.current = u);
  }, [u]);
  const f = Zf({
    ...e,
    elements: {
      ...o,
      ...l && {
        reference: l
      }
    }
  }), v = te((S) => {
    const E = De(S) ? {
      getBoundingClientRect: () => S.getBoundingClientRect(),
      contextElement: S
    } : S;
    a(E), f.refs.setReference(E);
  }, [f.refs]), w = te((S) => {
    (De(S) || S === null) && (d.current = S, s(S)), (De(f.refs.reference.current) || f.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    S !== null && !De(S)) && f.refs.setReference(S);
  }, [f.refs]), m = ne(() => ({
    ...f.refs,
    setReference: w,
    setPositionReference: v,
    domReference: d
  }), [f.refs, w, v]), _ = ne(() => ({
    ...f.elements,
    domReference: u
  }), [f.elements, u]), b = ne(() => ({
    ...f,
    ...r,
    refs: m,
    elements: _,
    nodeId: t
  }), [f, m, _, t, r]);
  return yo(() => {
    r.dataRef.current.floatingContext = b;
    const S = p == null ? void 0 : p.nodesRef.current.find((E) => E.id === t);
    S && (S.context = b);
  }), ne(() => ({
    ...f,
    context: b,
    refs: m,
    elements: _
  }), [f, m, _, b]);
}
const ms = "active", gs = "selected";
function zr(e, t, n) {
  const r = /* @__PURE__ */ new Map(), o = n === "item";
  let i = e;
  if (o && e) {
    const {
      [ms]: s,
      [gs]: l,
      ...a
    } = e;
    i = a;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [dh]: ""
    },
    ...i,
    ...t.map((s) => {
      const l = s ? s[n] : null;
      return typeof l == "function" ? e ? l(e) : null : l;
    }).concat(e).reduce((s, l) => (l && Object.entries(l).forEach((a) => {
      let [c, u] = a;
      if (!(o && [ms, gs].includes(c)))
        if (c.indexOf("on") === 0) {
          if (r.has(c) || r.set(c, []), typeof u == "function") {
            var d;
            (d = r.get(c)) == null || d.push(u), s[c] = function() {
              for (var p, f = arguments.length, v = new Array(f), w = 0; w < f; w++)
                v[w] = arguments[w];
              return (p = r.get(c)) == null ? void 0 : p.map((m) => m(...v)).find((m) => m !== void 0);
            };
          }
        } else
          s[c] = u;
    }), s), {})
  };
}
function ph(e) {
  e === void 0 && (e = []);
  const t = e.map((l) => l == null ? void 0 : l.reference), n = e.map((l) => l == null ? void 0 : l.floating), r = e.map((l) => l == null ? void 0 : l.item), o = te(
    (l) => zr(l, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), i = te(
    (l) => zr(l, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), s = te(
    (l) => zr(l, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    r
  );
  return ne(() => ({
    getReferenceProps: o,
    getFloatingProps: i,
    getItemProps: s
  }), [o, i, s]);
}
function vs(e, t) {
  return {
    ...e,
    rects: {
      ...e.rects,
      floating: {
        ...e.rects.floating,
        height: t
      }
    }
  };
}
const mh = (e) => ({
  name: "inner",
  options: e,
  async fn(t) {
    const {
      listRef: n,
      overflowRef: r,
      onFallbackChange: o,
      offset: i = 0,
      index: s = 0,
      minItemsVisible: l = 4,
      referenceOverflowThreshold: a = 0,
      scrollRef: c,
      ...u
    } = on(e, t), {
      rects: d,
      elements: {
        floating: p
      }
    } = t, f = n.current[s], v = (c == null ? void 0 : c.current) || p, w = p.clientTop || v.clientTop, m = p.clientTop !== 0, _ = v.clientTop !== 0, b = p === v;
    if (!f)
      return {};
    const S = {
      ...t,
      ...await va(-f.offsetTop - p.clientTop - d.reference.height / 2 - f.offsetHeight / 2 - i).fn(t)
    }, E = await Vr(vs(S, v.scrollHeight + w + p.clientTop), u), M = await Vr(S, {
      ...u,
      elementContext: "reference"
    }), I = Oe(0, E.top), O = S.y + I, y = (v.scrollHeight > v.clientHeight ? (C) => C : $n)(Oe(0, v.scrollHeight + (m && b || _ ? w * 2 : 0) - I - Oe(0, E.bottom)));
    if (v.style.maxHeight = y + "px", v.scrollTop = I, o) {
      const C = v.offsetHeight < f.offsetHeight * kt(l, n.current.length) - 1 || M.top >= -a || M.bottom >= -a;
      Ne(() => o(C));
    }
    return r && (r.current = await Vr(vs({
      ...S,
      y: O
    }, v.offsetHeight + w + p.clientTop), u)), {
      y: O
    };
  }
});
function gh(e, t) {
  const {
    open: n,
    elements: r
  } = e, {
    enabled: o = !0,
    overflowRef: i,
    scrollRef: s,
    onChange: l
  } = t, a = ya(l), c = U(!1), u = U(null), d = U(null);
  se(() => {
    if (!o) return;
    function f(w) {
      if (w.ctrlKey || !v || i.current == null)
        return;
      const m = w.deltaY, _ = i.current.top >= -0.5, b = i.current.bottom >= -0.5, S = v.scrollHeight - v.clientHeight, E = m < 0 ? -1 : 1, M = m < 0 ? "max" : "min";
      v.scrollHeight <= v.clientHeight || (!_ && m > 0 || !b && m < 0 ? (w.preventDefault(), Ne(() => {
        a((I) => I + Math[M](m, S * E));
      })) : /firefox/i.test(pf()) && (v.scrollTop += m));
    }
    const v = (s == null ? void 0 : s.current) || r.floating;
    if (n && v)
      return v.addEventListener("wheel", f), requestAnimationFrame(() => {
        u.current = v.scrollTop, i.current != null && (d.current = {
          ...i.current
        });
      }), () => {
        u.current = null, d.current = null, v.removeEventListener("wheel", f);
      };
  }, [o, n, r.floating, i, s, a]);
  const p = ne(() => ({
    onKeyDown() {
      c.current = !0;
    },
    onWheel() {
      c.current = !1;
    },
    onPointerMove() {
      c.current = !1;
    },
    onScroll() {
      const f = (s == null ? void 0 : s.current) || r.floating;
      if (!(!i.current || !f || !c.current)) {
        if (u.current !== null) {
          const v = f.scrollTop - u.current;
          (i.current.bottom < -0.5 && v < -1 || i.current.top < -0.5 && v > 1) && Ne(() => a((w) => w + v));
        }
        requestAnimationFrame(() => {
          u.current = f.scrollTop;
        });
      }
    }
  }), [r.floating, a, i, s]);
  return ne(() => o ? {
    floating: p
  } : {}, [o, p]);
}
let An = ge({ styles: void 0, setReference: () => {
}, setFloating: () => {
}, getReferenceProps: () => ({}), getFloatingProps: () => ({}), slot: {} });
An.displayName = "FloatingContext";
let li = ge(null);
li.displayName = "PlacementContext";
function vh(e) {
  return ne(() => e ? typeof e == "string" ? { to: e } : e : null, [e]);
}
function wh() {
  return he(An).setReference;
}
function yh() {
  let { getFloatingProps: e, slot: t } = he(An);
  return te((...n) => Object.assign({}, e(...n), { "data-anchor": t.anchor }), [e, t]);
}
function bh(e = null) {
  e === !1 && (e = null), typeof e == "string" && (e = { to: e });
  let t = he(li), n = ne(() => e, [JSON.stringify(e, (o, i) => {
    var s;
    return (s = i == null ? void 0 : i.outerHTML) != null ? s : i;
  })]);
  me(() => {
    t == null || t(n ?? null);
  }, [t, n]);
  let r = he(An);
  return ne(() => [r.setFloating, e ? r.styles : {}], [r.setFloating, e, r.styles]);
}
let ws = 4;
function _h({ children: e, enabled: t = !0 }) {
  let [n, r] = K(null), [o, i] = K(0), s = U(null), [l, a] = K(null);
  xh(l);
  let c = t && n !== null && l !== null, { to: u = "bottom", gap: d = 0, offset: p = 0, padding: f = 0, inner: v } = Sh(n, l), [w, m = "center"] = u.split(" ");
  me(() => {
    c && i(0);
  }, [c]);
  let { refs: _, floatingStyles: b, context: S } = hh({ open: c, placement: w === "selection" ? m === "center" ? "bottom" : `bottom-${m}` : m === "center" ? `${w}` : `${w}-${m}`, strategy: "absolute", transform: !1, middleware: [va({ mainAxis: w === "selection" ? 0 : d, crossAxis: p }), Xf({ padding: f }), w !== "selection" && Jf({ padding: f }), w === "selection" && v ? mh({ ...v, padding: f, overflowRef: s, offset: o, minItemsVisible: ws, referenceOverflowThreshold: f, onFallbackChange(C) {
    var R, L;
    if (!C) return;
    let D = S.elements.floating;
    if (!D) return;
    let k = parseFloat(getComputedStyle(D).scrollPaddingBottom) || 0, F = Math.min(ws, D.childElementCount), N = 0, P = 0;
    for (let A of (L = (R = S.elements.floating) == null ? void 0 : R.childNodes) != null ? L : []) if (A instanceof HTMLElement) {
      let H = A.offsetTop, V = H + A.clientHeight + k, $ = D.scrollTop, T = $ + D.clientHeight;
      if (H >= $ && V <= T) F--;
      else {
        P = Math.max(0, Math.min(V, T) - Math.max(H, $)), N = A.clientHeight;
        break;
      }
    }
    F >= 1 && i((A) => {
      let H = N * F - P + k;
      return A >= H ? A : H;
    });
  } }) : null, Qf({ padding: f, apply({ availableWidth: C, availableHeight: R, elements: L }) {
    Object.assign(L.floating.style, { overflow: "auto", maxWidth: `${C}px`, maxHeight: `min(var(--anchor-max-height, 100vh), ${R}px)` });
  } })].filter(Boolean), whileElementsMounted: Uf }), [E = w, M = m] = S.placement.split("-");
  w === "selection" && (E = "selection");
  let I = ne(() => ({ anchor: [E, M].filter(Boolean).join(" ") }), [E, M]), O = gh(S, { overflowRef: s, onChange: i }), { getReferenceProps: x, getFloatingProps: g } = ph([O]), y = ee((C) => {
    a(C), _.setFloating(C);
  });
  return B(li.Provider, { value: r }, B(An.Provider, { value: { setFloating: y, setReference: _.setReference, styles: b, getReferenceProps: x, getFloatingProps: g, slot: I } }, e));
}
function xh(e) {
  me(() => {
    if (!e) return;
    let t = new MutationObserver(() => {
      let n = window.getComputedStyle(e).maxHeight, r = parseFloat(n);
      if (isNaN(r)) return;
      let o = parseInt(n);
      isNaN(o) || r !== o && (e.style.maxHeight = `${Math.ceil(r)}px`);
    });
    return t.observe(e, { attributes: !0, attributeFilter: ["style"] }), () => {
      t.disconnect();
    };
  }, [e]);
}
function Sh(e, t) {
  var n, r, o;
  let i = Br((n = e == null ? void 0 : e.gap) != null ? n : "var(--anchor-gap, 0)", t), s = Br((r = e == null ? void 0 : e.offset) != null ? r : "var(--anchor-offset, 0)", t), l = Br((o = e == null ? void 0 : e.padding) != null ? o : "var(--anchor-padding, 0)", t);
  return { ...e, gap: i, offset: s, padding: l };
}
function Br(e, t, n = void 0) {
  let r = Vt(), o = ee((a, c) => {
    if (a == null) return [n, null];
    if (typeof a == "number") return [a, null];
    if (typeof a == "string") {
      if (!c) return [n, null];
      let u = ys(a, c);
      return [u, (d) => {
        let p = ba(a);
        {
          let f = p.map((v) => window.getComputedStyle(c).getPropertyValue(v));
          r.requestAnimationFrame(function v() {
            r.nextFrame(v);
            let w = !1;
            for (let [_, b] of p.entries()) {
              let S = window.getComputedStyle(c).getPropertyValue(b);
              if (f[_] !== S) {
                f[_] = S, w = !0;
                break;
              }
            }
            if (!w) return;
            let m = ys(a, c);
            u !== m && (d(m), u = m);
          });
        }
        return r.dispose;
      }];
    }
    return [n, null];
  }), i = ne(() => o(e, t)[0], [e, t]), [s = i, l] = K();
  return me(() => {
    let [a, c] = o(e, t);
    if (l(a), !!c) return c(l);
  }, [e, t]), s;
}
function ba(e) {
  let t = /var\((.*)\)/.exec(e);
  if (t) {
    let n = t[1].indexOf(",");
    if (n === -1) return [t[1]];
    let r = t[1].slice(0, n).trim(), o = t[1].slice(n + 1).trim();
    return o ? [r, ...ba(o)] : [r];
  }
  return [];
}
function ys(e, t) {
  let n = document.createElement("div");
  t.appendChild(n), n.style.setProperty("margin-top", "0px", "important"), n.style.setProperty("margin-top", e, "important");
  let r = parseFloat(window.getComputedStyle(n).marginTop) || 0;
  return t.removeChild(n), r;
}
function Ch({ children: e, freeze: t }) {
  let n = bo(t, e);
  return Z.createElement(Z.Fragment, null, n);
}
function bo(e, t) {
  let [n, r] = K(t);
  return !e && n !== t && r(t), e ? n : t;
}
let _r = ge(null);
_r.displayName = "OpenClosedContext";
var Ae = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(Ae || {});
function Fn() {
  return he(_r);
}
function _a({ value: e, children: t }) {
  return Z.createElement(_r.Provider, { value: e }, t);
}
function Eh({ children: e }) {
  return Z.createElement(_r.Provider, { value: null }, e);
}
function Rh(e) {
  function t() {
    document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
  }
  typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
let Xe = [];
Rh(() => {
  function e(t) {
    if (!(t.target instanceof HTMLElement) || t.target === document.body || Xe[0] === t.target) return;
    let n = t.target;
    n = n.closest(rr), Xe.unshift(n ?? t.target), Xe = Xe.filter((r) => r != null && r.isConnected), Xe.splice(10);
  }
  window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
function $h(e) {
  throw new Error("Unexpected object: " + e);
}
var Se = ((e) => (e[e.First = 0] = "First", e[e.Previous = 1] = "Previous", e[e.Next = 2] = "Next", e[e.Last = 3] = "Last", e[e.Specific = 4] = "Specific", e[e.Nothing = 5] = "Nothing", e))(Se || {});
function bs(e, t) {
  let n = t.resolveItems();
  if (n.length <= 0) return null;
  let r = t.resolveActiveIndex(), o = r ?? -1;
  switch (e.focus) {
    case 0: {
      for (let i = 0; i < n.length; ++i) if (!t.resolveDisabled(n[i], i, n)) return i;
      return r;
    }
    case 1: {
      o === -1 && (o = n.length);
      for (let i = o - 1; i >= 0; --i) if (!t.resolveDisabled(n[i], i, n)) return i;
      return r;
    }
    case 2: {
      for (let i = o + 1; i < n.length; ++i) if (!t.resolveDisabled(n[i], i, n)) return i;
      return r;
    }
    case 3: {
      for (let i = n.length - 1; i >= 0; --i) if (!t.resolveDisabled(n[i], i, n)) return i;
      return r;
    }
    case 4: {
      for (let i = 0; i < n.length; ++i) if (t.resolveId(n[i], i, n) === e.id) return i;
      return r;
    }
    case 5:
      return null;
    default:
      $h(e);
  }
}
var ai = ((e) => (e[e.Left = 0] = "Left", e[e.Right = 2] = "Right", e))(ai || {});
function xa(e) {
  let t = ee(e), n = U(!1);
  se(() => (n.current = !1, () => {
    n.current = !0, hr(() => {
      n.current && t();
    });
  }), [t]);
}
function Th() {
  let e = typeof document > "u";
  return "useSyncExternalStore" in lo ? ((t) => t.useSyncExternalStore)(lo)(() => () => {
  }, () => !1, () => !e) : !1;
}
function Pn() {
  let e = Th(), [t, n] = K(Ft.isHandoffComplete);
  return t && Ft.isHandoffComplete === !1 && n(!1), se(() => {
    t !== !0 && n(!0);
  }, [t]), se(() => Ft.handoff(), []), e ? !1 : t;
}
let Sa = ge(!1);
function Mh() {
  return he(Sa);
}
function _s(e) {
  return Z.createElement(Sa.Provider, { value: e.force }, e.children);
}
function Oh(e) {
  let t = Mh(), n = he(Ea), r = Ht(e), [o, i] = K(() => {
    var s;
    if (!t && n !== null) return (s = n.current) != null ? s : null;
    if (Ft.isServer) return null;
    let l = r == null ? void 0 : r.getElementById("headlessui-portal-root");
    if (l) return l;
    if (r === null) return null;
    let a = r.createElement("div");
    return a.setAttribute("id", "headlessui-portal-root"), r.body.appendChild(a);
  });
  return se(() => {
    o !== null && (r != null && r.body.contains(o) || r == null || r.body.appendChild(o));
  }, [o, r]), se(() => {
    t || n !== null && i(n.current);
  }, [n, i, t]), o;
}
let Ca = pe, Ih = Ce(function(e, t) {
  let n = e, r = U(null), o = Fe(fd((d) => {
    r.current = d;
  }), t), i = Ht(r), s = Oh(r), [l] = K(() => {
    var d;
    return Ft.isServer ? null : (d = i == null ? void 0 : i.createElement("div")) != null ? d : null;
  }), a = he(_o), c = Pn();
  me(() => {
    !s || !l || s.contains(l) || (l.setAttribute("data-headlessui-portal", ""), s.appendChild(l));
  }, [s, l]), me(() => {
    if (l && a) return a.register(l);
  }, [a, l]), xa(() => {
    var d;
    !s || !l || (l instanceof Node && s.contains(l) && s.removeChild(l), s.childNodes.length <= 0 && ((d = s.parentElement) == null || d.removeChild(s)));
  });
  let u = Re();
  return c ? !s || !l ? null : Qt(u({ ourProps: { ref: o }, theirProps: n, slot: {}, defaultTag: Ca, name: "Portal" }), l) : null;
});
function Dh(e, t) {
  let n = Fe(t), { enabled: r = !0, ...o } = e, i = Re();
  return r ? Z.createElement(Ih, { ...o, ref: n }) : i({ ourProps: { ref: n }, theirProps: o, slot: {}, defaultTag: Ca, name: "Portal" });
}
let Ah = pe, Ea = ge(null);
function Fh(e, t) {
  let { target: n, ...r } = e, o = { ref: Fe(t) }, i = Re();
  return Z.createElement(Ea.Provider, { value: n }, i({ ourProps: o, theirProps: r, defaultTag: Ah, name: "Popover.Group" }));
}
let _o = ge(null);
function Ph() {
  let e = he(_o), t = U([]), n = ee((i) => (t.current.push(i), e && e.register(i), () => r(i))), r = ee((i) => {
    let s = t.current.indexOf(i);
    s !== -1 && t.current.splice(s, 1), e && e.unregister(i);
  }), o = ne(() => ({ register: n, unregister: r, portals: t }), [n, r, t]);
  return [t, ne(() => function({ children: i }) {
    return Z.createElement(_o.Provider, { value: o }, i);
  }, [o])];
}
let kh = Ce(Dh), Ra = Ce(Fh), $a = Object.assign(kh, { Group: Ra });
var Nh = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Nh || {}), Lh = ((e) => (e[e.Single = 0] = "Single", e[e.Multi = 1] = "Multi", e))(Lh || {}), Vh = ((e) => (e[e.Pointer = 0] = "Pointer", e[e.Focus = 1] = "Focus", e[e.Other = 2] = "Other", e))(Vh || {}), Hh = ((e) => (e[e.OpenCombobox = 0] = "OpenCombobox", e[e.CloseCombobox = 1] = "CloseCombobox", e[e.GoToOption = 2] = "GoToOption", e[e.SetTyping = 3] = "SetTyping", e[e.RegisterOption = 4] = "RegisterOption", e[e.UnregisterOption = 5] = "UnregisterOption", e[e.SetActivationTrigger = 6] = "SetActivationTrigger", e[e.UpdateVirtualConfiguration = 7] = "UpdateVirtualConfiguration", e[e.SetInputElement = 8] = "SetInputElement", e[e.SetButtonElement = 9] = "SetButtonElement", e[e.SetOptionsElement = 10] = "SetOptionsElement", e))(Hh || {});
function jr(e, t = (n) => n) {
  let n = e.activeOptionIndex !== null ? e.options[e.activeOptionIndex] : null, r = t(e.options.slice()), o = r.length > 0 && r[0].dataRef.current.order !== null ? r.sort((s, l) => s.dataRef.current.order - l.dataRef.current.order) : Zl(r, (s) => s.dataRef.current.domRef.current), i = n ? o.indexOf(n) : null;
  return i === -1 && (i = null), { options: o, activeOptionIndex: i };
}
let zh = { 1(e) {
  var t;
  return (t = e.dataRef.current) != null && t.disabled || e.comboboxState === 1 ? e : { ...e, activeOptionIndex: null, comboboxState: 1, isTyping: !1, activationTrigger: 2, __demoMode: !1 };
}, 0(e) {
  var t, n;
  if ((t = e.dataRef.current) != null && t.disabled || e.comboboxState === 0) return e;
  if ((n = e.dataRef.current) != null && n.value) {
    let r = e.dataRef.current.calculateIndex(e.dataRef.current.value);
    if (r !== -1) return { ...e, activeOptionIndex: r, comboboxState: 0, __demoMode: !1 };
  }
  return { ...e, comboboxState: 0, __demoMode: !1 };
}, 3(e, t) {
  return e.isTyping === t.isTyping ? e : { ...e, isTyping: t.isTyping };
}, 2(e, t) {
  var n, r, o, i;
  if ((n = e.dataRef.current) != null && n.disabled || e.optionsElement && !((r = e.dataRef.current) != null && r.optionsPropsRef.current.static) && e.comboboxState === 1) return e;
  if (e.virtual) {
    let { options: c, disabled: u } = e.virtual, d = t.focus === Se.Specific ? t.idx : bs(t, { resolveItems: () => c, resolveActiveIndex: () => {
      var f, v;
      return (v = (f = e.activeOptionIndex) != null ? f : c.findIndex((w) => !u(w))) != null ? v : null;
    }, resolveDisabled: u, resolveId() {
      throw new Error("Function not implemented.");
    } }), p = (o = t.trigger) != null ? o : 2;
    return e.activeOptionIndex === d && e.activationTrigger === p ? e : { ...e, activeOptionIndex: d, activationTrigger: p, isTyping: !1, __demoMode: !1 };
  }
  let s = jr(e);
  if (s.activeOptionIndex === null) {
    let c = s.options.findIndex((u) => !u.dataRef.current.disabled);
    c !== -1 && (s.activeOptionIndex = c);
  }
  let l = t.focus === Se.Specific ? t.idx : bs(t, { resolveItems: () => s.options, resolveActiveIndex: () => s.activeOptionIndex, resolveId: (c) => c.id, resolveDisabled: (c) => c.dataRef.current.disabled }), a = (i = t.trigger) != null ? i : 2;
  return e.activeOptionIndex === l && e.activationTrigger === a ? e : { ...e, ...s, isTyping: !1, activeOptionIndex: l, activationTrigger: a, __demoMode: !1 };
}, 4: (e, t) => {
  var n, r, o;
  if ((n = e.dataRef.current) != null && n.virtual) return { ...e, options: [...e.options, t.payload] };
  let i = t.payload, s = jr(e, (a) => (a.push(i), a));
  e.activeOptionIndex === null && (r = e.dataRef.current) != null && r.isSelected(t.payload.dataRef.current.value) && (s.activeOptionIndex = s.options.indexOf(i));
  let l = { ...e, ...s, activationTrigger: 2 };
  return (o = e.dataRef.current) != null && o.__demoMode && e.dataRef.current.value === void 0 && (l.activeOptionIndex = 0), l;
}, 5: (e, t) => {
  var n;
  if ((n = e.dataRef.current) != null && n.virtual) return { ...e, options: e.options.filter((o) => o.id !== t.id) };
  let r = jr(e, (o) => {
    let i = o.findIndex((s) => s.id === t.id);
    return i !== -1 && o.splice(i, 1), o;
  });
  return { ...e, ...r, activationTrigger: 2 };
}, 6: (e, t) => e.activationTrigger === t.trigger ? e : { ...e, activationTrigger: t.trigger }, 7: (e, t) => {
  var n, r;
  if (e.virtual === null) return { ...e, virtual: { options: t.options, disabled: (n = t.disabled) != null ? n : () => !1 } };
  if (e.virtual.options === t.options && e.virtual.disabled === t.disabled) return e;
  let o = e.activeOptionIndex;
  if (e.activeOptionIndex !== null) {
    let i = t.options.indexOf(e.virtual.options[e.activeOptionIndex]);
    i !== -1 ? o = i : o = null;
  }
  return { ...e, activeOptionIndex: o, virtual: { options: t.options, disabled: (r = t.disabled) != null ? r : () => !1 } };
}, 8: (e, t) => e.inputElement === t.element ? e : { ...e, inputElement: t.element }, 9: (e, t) => e.buttonElement === t.element ? e : { ...e, buttonElement: t.element }, 10: (e, t) => e.optionsElement === t.element ? e : { ...e, optionsElement: t.element } }, ci = ge(null);
ci.displayName = "ComboboxActionsContext";
function kn(e) {
  let t = he(ci);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <Combobox /> component.`);
    throw Error.captureStackTrace && Error.captureStackTrace(n, kn), n;
  }
  return t;
}
let Ta = ge(null);
function Bh(e) {
  let t = sn("VirtualProvider"), { options: n } = t.virtual, [r, o] = ne(() => {
    let c = t.optionsElement;
    if (!c) return [0, 0];
    let u = window.getComputedStyle(c);
    return [parseFloat(u.paddingBlockStart || u.paddingTop), parseFloat(u.paddingBlockEnd || u.paddingBottom)];
  }, [t.optionsElement]), i = Ul({ enabled: n.length !== 0, scrollPaddingStart: r, scrollPaddingEnd: o, count: n.length, estimateSize() {
    return 40;
  }, getScrollElement() {
    return t.optionsElement;
  }, overscan: 12 }), [s, l] = K(0);
  me(() => {
    l((c) => c + 1);
  }, [n]);
  let a = i.getVirtualItems();
  return a.length === 0 ? null : Z.createElement(Ta.Provider, { value: i }, Z.createElement("div", { style: { position: "relative", width: "100%", height: `${i.getTotalSize()}px` }, ref: (c) => {
    c && t.activationTrigger !== 0 && t.activeOptionIndex !== null && n.length > t.activeOptionIndex && i.scrollToIndex(t.activeOptionIndex);
  } }, a.map((c) => {
    var u;
    return Z.createElement(pe, { key: c.key }, Z.cloneElement((u = e.children) == null ? void 0 : u.call(e, { ...e.slot, option: n[c.index] }), { key: `${s}-${c.key}`, "data-index": c.index, "aria-setsize": n.length, "aria-posinset": c.index + 1, style: { position: "absolute", top: 0, left: 0, transform: `translateY(${c.start}px)`, overflowAnchor: "none" } }));
  })));
}
let Tn = ge(null);
Tn.displayName = "ComboboxDataContext";
function sn(e) {
  let t = he(Tn);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <Combobox /> component.`);
    throw Error.captureStackTrace && Error.captureStackTrace(n, sn), n;
  }
  return t;
}
function jh(e, t) {
  return ke(t.type, zh, e, t);
}
let Uh = pe;
function Wh(e, t) {
  var n, r;
  let o = ei(), { value: i, defaultValue: s, onChange: l, form: a, name: c, by: u, disabled: d = o || !1, onClose: p, __demoMode: f = !1, multiple: v = !1, immediate: w = !1, virtual: m = null, nullable: _, ...b } = e, S = nd(s), [E = v ? [] : void 0, M] = td(i, l, S), [I, O] = nt(jh, { dataRef: dr(), comboboxState: f ? 0 : 1, isTyping: !1, options: [], virtual: m ? { options: m.options, disabled: (n = m.disabled) != null ? n : () => !1 } : null, activeOptionIndex: null, activationTrigger: 2, inputElement: null, buttonElement: null, optionsElement: null, __demoMode: f }), x = U(!1), g = U({ static: !1, hold: !1 }), y = Ld(u), C = ee((j) => m ? u === null ? m.options.indexOf(j) : m.options.findIndex((J) => y(J, j)) : I.options.findIndex((J) => y(J.dataRef.current.value, j))), R = te((j) => ke(D.mode, { 1: () => E.some((J) => y(J, j)), 0: () => y(E, j) }), [E]), L = ee((j) => I.activeOptionIndex === C(j)), D = ne(() => ({ ...I, immediate: w, optionsPropsRef: g, value: E, defaultValue: S, disabled: d, mode: v ? 1 : 0, virtual: m ? I.virtual : null, get activeOptionIndex() {
    if (x.current && I.activeOptionIndex === null && (m ? m.options.length > 0 : I.options.length > 0)) {
      if (m) {
        let J = m.options.findIndex((oe) => {
          var _e, ue;
          return !((ue = (_e = m.disabled) == null ? void 0 : _e.call(m, oe)) != null && ue);
        });
        if (J !== -1) return J;
      }
      let j = I.options.findIndex((J) => !J.dataRef.current.disabled);
      if (j !== -1) return j;
    }
    return I.activeOptionIndex;
  }, calculateIndex: C, compare: y, isSelected: R, isActive: L }), [E, S, d, v, f, I, m]);
  me(() => {
    var j;
    m && O({ type: 7, options: m.options, disabled: (j = m.disabled) != null ? j : null });
  }, [m, m == null ? void 0 : m.options, m == null ? void 0 : m.disabled]), me(() => {
    I.dataRef.current = D;
  }, [D]);
  let k = D.comboboxState === 0;
  ea(k, [D.buttonElement, D.inputElement, D.optionsElement], () => z.closeCombobox());
  let F = ne(() => {
    var j, J, oe;
    return { open: D.comboboxState === 0, disabled: d, activeIndex: D.activeOptionIndex, activeOption: D.activeOptionIndex === null ? null : D.virtual ? D.virtual.options[(j = D.activeOptionIndex) != null ? j : 0] : (oe = (J = D.options[D.activeOptionIndex]) == null ? void 0 : J.dataRef.current.value) != null ? oe : null, value: E };
  }, [D, d, E]), N = ee(() => {
    if (D.activeOptionIndex !== null) {
      if (z.setIsTyping(!1), D.virtual) T(D.virtual.options[D.activeOptionIndex]);
      else {
        let { dataRef: j } = D.options[D.activeOptionIndex];
        T(j.current.value);
      }
      z.goToOption(Se.Specific, D.activeOptionIndex);
    }
  }), P = ee(() => {
    O({ type: 0 }), x.current = !0;
  }), A = ee(() => {
    O({ type: 1 }), x.current = !1, p == null || p();
  }), H = ee((j) => {
    O({ type: 3, isTyping: j });
  }), V = ee((j, J, oe) => (x.current = !1, j === Se.Specific ? O({ type: 2, focus: Se.Specific, idx: J, trigger: oe }) : O({ type: 2, focus: j, trigger: oe }))), $ = ee((j, J) => (O({ type: 4, payload: { id: j, dataRef: J } }), () => {
    D.isActive(J.current.value) && (x.current = !0), O({ type: 5, id: j });
  })), T = ee((j) => ke(D.mode, { 0() {
    return M == null ? void 0 : M(j);
  }, 1() {
    let J = D.value.slice(), oe = J.findIndex((_e) => y(_e, j));
    return oe === -1 ? J.push(j) : J.splice(oe, 1), M == null ? void 0 : M(J);
  } })), q = ee((j) => {
    O({ type: 6, trigger: j });
  }), X = ee((j) => {
    O({ type: 8, element: j });
  }), ce = ee((j) => {
    O({ type: 9, element: j });
  }), ie = ee((j) => {
    O({ type: 10, element: j });
  }), z = ne(() => ({ onChange: T, registerOption: $, goToOption: V, setIsTyping: H, closeCombobox: A, openCombobox: P, setActivationTrigger: q, selectActiveOption: N, setInputElement: X, setButtonElement: ce, setOptionsElement: ie }), []), [G, re] = yd(), Y = t === null ? {} : { ref: t }, W = te(() => {
    if (S !== void 0) return M == null ? void 0 : M(S);
  }, [M, S]), Q = Re();
  return Z.createElement(re, { value: G, props: { htmlFor: (r = D.inputElement) == null ? void 0 : r.id }, slot: { open: D.comboboxState === 0, disabled: d } }, Z.createElement(_h, null, Z.createElement(ci.Provider, { value: z }, Z.createElement(Tn.Provider, { value: D }, Z.createElement(_a, { value: ke(D.comboboxState, { 0: Ae.Open, 1: Ae.Closed }) }, c != null && Z.createElement(ld, { disabled: d, data: E != null ? { [c]: E } : {}, form: a, onReset: W }), Q({ ourProps: Y, theirProps: b, slot: F, defaultTag: Uh, name: "Combobox" }))))));
}
let Gh = "input";
function qh(e, t) {
  var n, r, o, i, s;
  let l = sn("Combobox.Input"), a = kn("Combobox.Input"), c = Ie(), u = Vl(), { id: d = u || `headlessui-combobox-input-${c}`, onChange: p, displayValue: f, disabled: v = l.disabled || !1, autoFocus: w = !1, type: m = "text", ..._ } = e, b = U(null), S = Fe(b, t, wh(), a.setInputElement), E = Ht(l.inputElement), M = Vt(), I = ee(() => {
    a.onChange(null), l.optionsElement && (l.optionsElement.scrollTop = 0), a.goToOption(Se.Nothing);
  }), O = ne(() => {
    var T;
    return typeof f == "function" && l.value !== void 0 ? (T = f(l.value)) != null ? T : "" : typeof l.value == "string" ? l.value : "";
  }, [l.value, f]);
  En(([T, q], [X, ce]) => {
    if (l.isTyping) return;
    let ie = b.current;
    ie && ((ce === 0 && q === 1 || T !== X) && (ie.value = T), requestAnimationFrame(() => {
      if (l.isTyping || !ie || (E == null ? void 0 : E.activeElement) !== ie) return;
      let { selectionStart: z, selectionEnd: G } = ie;
      Math.abs((G ?? 0) - (z ?? 0)) === 0 && z === 0 && ie.setSelectionRange(ie.value.length, ie.value.length);
    }));
  }, [O, l.comboboxState, E, l.isTyping]), En(([T], [q]) => {
    if (T === 0 && q === 1) {
      if (l.isTyping) return;
      let X = b.current;
      if (!X) return;
      let ce = X.value, { selectionStart: ie, selectionEnd: z, selectionDirection: G } = X;
      X.value = "", X.value = ce, G !== null ? X.setSelectionRange(ie, z, G) : X.setSelectionRange(ie, z);
    }
  }, [l.comboboxState]);
  let x = U(!1), g = ee(() => {
    x.current = !0;
  }), y = ee(() => {
    M.nextFrame(() => {
      x.current = !1;
    });
  }), C = ee((T) => {
    switch (a.setIsTyping(!0), T.key) {
      case Me.Enter:
        if (l.comboboxState !== 0 || x.current) return;
        if (T.preventDefault(), T.stopPropagation(), l.activeOptionIndex === null) {
          a.closeCombobox();
          return;
        }
        a.selectActiveOption(), l.mode === 0 && a.closeCombobox();
        break;
      case Me.ArrowDown:
        return T.preventDefault(), T.stopPropagation(), ke(l.comboboxState, { 0: () => a.goToOption(Se.Next), 1: () => a.openCombobox() });
      case Me.ArrowUp:
        return T.preventDefault(), T.stopPropagation(), ke(l.comboboxState, { 0: () => a.goToOption(Se.Previous), 1: () => {
          Ne(() => a.openCombobox()), l.value || a.goToOption(Se.Last);
        } });
      case Me.Home:
        if (T.shiftKey) break;
        return T.preventDefault(), T.stopPropagation(), a.goToOption(Se.First);
      case Me.PageUp:
        return T.preventDefault(), T.stopPropagation(), a.goToOption(Se.First);
      case Me.End:
        if (T.shiftKey) break;
        return T.preventDefault(), T.stopPropagation(), a.goToOption(Se.Last);
      case Me.PageDown:
        return T.preventDefault(), T.stopPropagation(), a.goToOption(Se.Last);
      case Me.Escape:
        return l.comboboxState !== 0 ? void 0 : (T.preventDefault(), l.optionsElement && !l.optionsPropsRef.current.static && T.stopPropagation(), l.mode === 0 && l.value === null && I(), a.closeCombobox());
      case Me.Tab:
        if (l.comboboxState !== 0) return;
        l.mode === 0 && l.activationTrigger !== 1 && a.selectActiveOption(), a.closeCombobox();
        break;
    }
  }), R = ee((T) => {
    p == null || p(T), l.mode === 0 && T.target.value === "" && I(), a.openCombobox();
  }), L = ee((T) => {
    var q, X, ce;
    let ie = (q = T.relatedTarget) != null ? q : Xe.find((z) => z !== T.currentTarget);
    if (!((X = l.optionsElement) != null && X.contains(ie)) && !((ce = l.buttonElement) != null && ce.contains(ie)) && l.comboboxState === 0) return T.preventDefault(), l.mode === 0 && l.value === null && I(), a.closeCombobox();
  }), D = ee((T) => {
    var q, X, ce;
    let ie = (q = T.relatedTarget) != null ? q : Xe.find((z) => z !== T.currentTarget);
    (X = l.buttonElement) != null && X.contains(ie) || (ce = l.optionsElement) != null && ce.contains(ie) || l.disabled || l.immediate && l.comboboxState !== 0 && M.microTask(() => {
      Ne(() => a.openCombobox()), a.setActivationTrigger(1);
    });
  }), k = gr(), F = hd(), { isFocused: N, focusProps: P } = Fl({ autoFocus: w }), { isHovered: A, hoverProps: H } = Al({ isDisabled: v }), V = ne(() => ({ open: l.comboboxState === 0, disabled: v, hover: A, focus: N, autofocus: w }), [l, A, N, w, v]), $ = ti({ ref: S, id: d, role: "combobox", type: m, "aria-controls": (n = l.optionsElement) == null ? void 0 : n.id, "aria-expanded": l.comboboxState === 0, "aria-activedescendant": l.activeOptionIndex === null ? void 0 : l.virtual ? (r = l.options.find((T) => !T.dataRef.current.disabled && l.compare(T.dataRef.current.value, l.virtual.options[l.activeOptionIndex]))) == null ? void 0 : r.id : (o = l.options[l.activeOptionIndex]) == null ? void 0 : o.id, "aria-labelledby": k, "aria-describedby": F, "aria-autocomplete": "list", defaultValue: (s = (i = e.defaultValue) != null ? i : l.defaultValue !== void 0 ? f == null ? void 0 : f(l.defaultValue) : null) != null ? s : l.defaultValue, disabled: v || void 0, autoFocus: w, onCompositionStart: g, onCompositionEnd: y, onKeyDown: C, onChange: R, onFocus: D, onBlur: L }, P, H);
  return Re()({ ourProps: $, theirProps: _, slot: V, defaultTag: Gh, name: "Combobox.Input" });
}
let Yh = "button";
function Kh(e, t) {
  var n;
  let r = sn("Combobox.Button"), o = kn("Combobox.Button"), i = Fe(t, o.setButtonElement), s = Ie(), { id: l = `headlessui-combobox-button-${s}`, disabled: a = r.disabled || !1, autoFocus: c = !1, ...u } = e, d = ta(r.inputElement), p = ee((O) => {
    switch (O.key) {
      case Me.Space:
      case Me.Enter:
        O.preventDefault(), O.stopPropagation(), r.comboboxState === 1 && Ne(() => o.openCombobox()), d();
        return;
      case Me.ArrowDown:
        O.preventDefault(), O.stopPropagation(), r.comboboxState === 1 && (Ne(() => o.openCombobox()), r.value || o.goToOption(Se.First)), d();
        return;
      case Me.ArrowUp:
        O.preventDefault(), O.stopPropagation(), r.comboboxState === 1 && (Ne(() => o.openCombobox()), r.value || o.goToOption(Se.Last)), d();
        return;
      case Me.Escape:
        if (r.comboboxState !== 0) return;
        O.preventDefault(), r.optionsElement && !r.optionsPropsRef.current.static && O.stopPropagation(), Ne(() => o.closeCombobox()), d();
        return;
      default:
        return;
    }
  }), f = ee((O) => {
    O.preventDefault(), !ud(O.currentTarget) && (O.button === ai.Left && (r.comboboxState === 0 ? o.closeCombobox() : o.openCombobox()), d());
  }), v = gr([l]), { isFocusVisible: w, focusProps: m } = Fl({ autoFocus: c }), { isHovered: _, hoverProps: b } = Al({ isDisabled: a }), { pressed: S, pressProps: E } = Ku({ disabled: a }), M = ne(() => ({ open: r.comboboxState === 0, active: S || r.comboboxState === 0, disabled: a, value: r.value, hover: _, focus: w }), [r, _, w, S, a]), I = ti({ ref: i, id: l, type: Xd(e, r.buttonElement), tabIndex: -1, "aria-haspopup": "listbox", "aria-controls": (n = r.optionsElement) == null ? void 0 : n.id, "aria-expanded": r.comboboxState === 0, "aria-labelledby": v, disabled: a || void 0, autoFocus: c, onMouseDown: f, onKeyDown: p }, m, b, E);
  return Re()({ ourProps: I, theirProps: u, slot: M, defaultTag: Yh, name: "Combobox.Button" });
}
let Zh = "div", Xh = Zt.RenderStrategy | Zt.Static;
function Jh(e, t) {
  var n, r, o;
  let i = Ie(), { id: s = `headlessui-combobox-options-${i}`, hold: l = !1, anchor: a, portal: c = !1, modal: u = !0, transition: d = !1, ...p } = e, f = sn("Combobox.Options"), v = kn("Combobox.Options"), w = vh(a);
  w && (c = !0);
  let [m, _] = bh(w), [b, S] = K(null), E = yh(), M = Fe(t, w ? m : null, v.setOptionsElement, S), I = Ht(f.optionsElement), O = Fn(), [x, g] = oa(d, b, O !== null ? (O & Ae.Open) === Ae.Open : f.comboboxState === 0);
  Yl(x, f.inputElement, v.closeCombobox);
  let y = f.__demoMode ? !1 : u && f.comboboxState === 0;
  na(y, I);
  let C = f.__demoMode ? !1 : u && f.comboboxState === 0;
  ql(C, { allowed: te(() => [f.inputElement, f.buttonElement, f.optionsElement], [f.inputElement, f.buttonElement, f.optionsElement]) }), me(() => {
    var $;
    f.optionsPropsRef.current.static = ($ = e.static) != null ? $ : !1;
  }, [f.optionsPropsRef, e.static]), me(() => {
    f.optionsPropsRef.current.hold = l;
  }, [f.optionsPropsRef, l]), df(f.comboboxState === 0, { container: f.optionsElement, accept($) {
    return $.getAttribute("role") === "option" ? NodeFilter.FILTER_REJECT : $.hasAttribute("role") ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT;
  }, walk($) {
    $.setAttribute("role", "none");
  } });
  let R = gr([(n = f.buttonElement) == null ? void 0 : n.id]), L = ne(() => ({ open: f.comboboxState === 0, option: void 0 }), [f.comboboxState]), D = ee(() => {
    v.setActivationTrigger(0);
  }), k = ee(($) => {
    $.preventDefault(), v.setActivationTrigger(0);
  }), F = ti(w ? E() : {}, { "aria-labelledby": R, role: "listbox", "aria-multiselectable": f.mode === 1 ? !0 : void 0, id: s, ref: M, style: { ...p.style, ..._, "--input-width": es(f.inputElement, !0).width, "--button-width": es(f.buttonElement, !0).width }, onWheel: f.activationTrigger === 0 ? void 0 : D, onMouseDown: k, ...ra(g) }), N = x && f.comboboxState === 1, P = bo(N, (r = f.virtual) == null ? void 0 : r.options), A = bo(N, f.value), H = ee(($) => f.compare(A, $));
  if (f.virtual) {
    if (P === void 0) throw new Error("Missing `options` in virtual mode");
    Object.assign(p, { children: Z.createElement(Tn.Provider, { value: P !== f.virtual.options ? { ...f, virtual: { ...f.virtual, options: P } } : f }, Z.createElement(Bh, { slot: L }, p.children)) });
  }
  let V = Re();
  return Z.createElement($a, { enabled: c ? e.static || x : !1 }, Z.createElement(Tn.Provider, { value: f.mode === 1 ? f : { ...f, isSelected: H } }, V({ ourProps: F, theirProps: { ...p, children: Z.createElement(Ch, { freeze: N }, typeof p.children == "function" ? (o = p.children) == null ? void 0 : o.call(p, L) : p.children) }, slot: L, defaultTag: Zh, features: Xh, visible: x, name: "Combobox.Options" })));
}
let Qh = "div";
function ep(e, t) {
  var n, r, o, i;
  let s = sn("Combobox.Option"), l = kn("Combobox.Option"), a = Ie(), { id: c = `headlessui-combobox-option-${a}`, value: u, disabled: d = (o = (r = (n = s.virtual) == null ? void 0 : n.disabled) == null ? void 0 : r.call(n, u)) != null ? o : !1, order: p = null, ...f } = e, v = ta(s.inputElement), w = s.virtual ? s.activeOptionIndex === s.calculateIndex(u) : s.activeOptionIndex === null ? !1 : ((i = s.options[s.activeOptionIndex]) == null ? void 0 : i.id) === c, m = s.isSelected(u), _ = U(null), b = Rt({ disabled: d, value: u, domRef: _, order: p }), S = he(Ta), E = Fe(t, _, S ? S.measureElement : null), M = ee(() => {
    l.setIsTyping(!1), l.onChange(u);
  });
  me(() => l.registerOption(c, b), [b, c]);
  let I = U(!(s.virtual || s.__demoMode));
  me(() => {
    if (!s.virtual && !s.__demoMode) return et().requestAnimationFrame(() => {
      I.current = !0;
    });
  }, [s.virtual, s.__demoMode]), me(() => {
    if (I.current && s.comboboxState === 0 && w && s.activationTrigger !== 0) return et().requestAnimationFrame(() => {
      var k, F;
      (F = (k = _.current) == null ? void 0 : k.scrollIntoView) == null || F.call(k, { block: "nearest" });
    });
  }, [_, w, s.comboboxState, s.activationTrigger, s.activeOptionIndex]);
  let O = ee((k) => {
    k.preventDefault(), k.button === ai.Left && (d || (M(), Jl() || requestAnimationFrame(() => v()), s.mode === 0 && l.closeCombobox()));
  }), x = ee(() => {
    if (d) return l.goToOption(Se.Nothing);
    let k = s.calculateIndex(u);
    l.goToOption(Se.Specific, k);
  }), g = rf(), y = ee((k) => g.update(k)), C = ee((k) => {
    if (!g.wasMoved(k) || d || w) return;
    let F = s.calculateIndex(u);
    l.goToOption(Se.Specific, F, 0);
  }), R = ee((k) => {
    g.wasMoved(k) && (d || w && (s.optionsPropsRef.current.hold || l.goToOption(Se.Nothing)));
  }), L = ne(() => ({ active: w, focus: w, selected: m, disabled: d }), [w, m, d]), D = { id: c, ref: E, role: "option", tabIndex: d === !0 ? void 0 : -1, "aria-disabled": d === !0 ? !0 : void 0, "aria-selected": m, disabled: void 0, onMouseDown: O, onFocus: x, onPointerEnter: y, onMouseEnter: y, onPointerMove: C, onMouseMove: C, onPointerLeave: R, onMouseLeave: R };
  return Re()({ ourProps: D, theirProps: f, slot: L, defaultTag: Qh, name: "Combobox.Option" });
}
let tp = Ce(Wh), xo = Ce(Kh), Ma = Ce(qh), np = Sd, Oa = Ce(Jh), So = Ce(ep), rp = Object.assign(tp, { Input: Ma, Button: xo, Label: np, Options: Oa, Option: So });
function op(e, t = typeof document < "u" ? document.defaultView : null, n) {
  let r = nn(e, "escape");
  ni(t, "keydown", (o) => {
    r && (o.defaultPrevented || o.key === Me.Escape && n(o));
  });
}
function ip() {
  var e;
  let [t] = K(() => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(pointer: coarse)") : null), [n, r] = K((e = t == null ? void 0 : t.matches) != null ? e : !1);
  return me(() => {
    if (!t) return;
    function o(i) {
      r(i.matches);
    }
    return t.addEventListener("change", o), () => t.removeEventListener("change", o);
  }, [t]), n;
}
function sp({ defaultContainers: e = [], portals: t, mainTreeNode: n } = {}) {
  let r = Ht(n), o = ee(() => {
    var i, s;
    let l = [];
    for (let a of e) a !== null && (a instanceof HTMLElement ? l.push(a) : "current" in a && a.current instanceof HTMLElement && l.push(a.current));
    if (t != null && t.current) for (let a of t.current) l.push(a);
    for (let a of (i = r == null ? void 0 : r.querySelectorAll("html > *, body > *")) != null ? i : []) a !== document.body && a !== document.head && a instanceof HTMLElement && a.id !== "headlessui-portal-root" && (n && (a.contains(n) || a.contains((s = n == null ? void 0 : n.getRootNode()) == null ? void 0 : s.host)) || l.some((c) => a.contains(c)) || l.push(a));
    return l;
  });
  return { resolveContainers: o, contains: ee((i) => o().some((s) => s.contains(i))) };
}
let Ia = ge(null);
function xs({ children: e, node: t }) {
  let [n, r] = K(null), o = Da(t ?? n);
  return Z.createElement(Ia.Provider, { value: o }, e, o === null && Z.createElement(Cn, { features: Xt.Hidden, ref: (i) => {
    var s, l;
    if (i) {
      for (let a of (l = (s = tn(i)) == null ? void 0 : s.querySelectorAll("html > *, body > *")) != null ? l : []) if (a !== document.body && a !== document.head && a instanceof HTMLElement && a != null && a.contains(i)) {
        r(a);
        break;
      }
    }
  } }));
}
function Da(e = null) {
  var t;
  return (t = he(Ia)) != null ? t : e;
}
function ui() {
  let e = U(!1);
  return me(() => (e.current = !0, () => {
    e.current = !1;
  }), []), e;
}
var hn = ((e) => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(hn || {});
function lp() {
  let e = U(0);
  return Ql(!0, "keydown", (t) => {
    t.key === "Tab" && (e.current = t.shiftKey ? 1 : 0);
  }, !0), e;
}
function Aa(e) {
  if (!e) return /* @__PURE__ */ new Set();
  if (typeof e == "function") return new Set(e());
  let t = /* @__PURE__ */ new Set();
  for (let n of e.current) n.current instanceof HTMLElement && t.add(n.current);
  return t;
}
let ap = "div";
var Ot = ((e) => (e[e.None = 0] = "None", e[e.InitialFocus = 1] = "InitialFocus", e[e.TabLock = 2] = "TabLock", e[e.FocusLock = 4] = "FocusLock", e[e.RestoreFocus = 8] = "RestoreFocus", e[e.AutoFocus = 16] = "AutoFocus", e))(Ot || {});
function cp(e, t) {
  let n = U(null), r = Fe(n, t), { initialFocus: o, initialFocusFallback: i, containers: s, features: l = 15, ...a } = e;
  Pn() || (l = 0);
  let c = Ht(n);
  hp(l, { ownerDocument: c });
  let u = pp(l, { ownerDocument: c, container: n, initialFocus: o, initialFocusFallback: i });
  mp(l, { ownerDocument: c, container: n, containers: s, previousActiveElement: u });
  let d = lp(), p = ee((b) => {
    let S = n.current;
    S && ((E) => E())(() => {
      ke(d.current, { [hn.Forwards]: () => {
        wn(S, ct.First, { skipElements: [b.relatedTarget, i] });
      }, [hn.Backwards]: () => {
        wn(S, ct.Last, { skipElements: [b.relatedTarget, i] });
      } });
    });
  }), f = nn(!!(l & 2), "focus-trap#tab-lock"), v = Vt(), w = U(!1), m = { ref: r, onKeyDown(b) {
    b.key == "Tab" && (w.current = !0, v.requestAnimationFrame(() => {
      w.current = !1;
    }));
  }, onBlur(b) {
    if (!(l & 4)) return;
    let S = Aa(s);
    n.current instanceof HTMLElement && S.add(n.current);
    let E = b.relatedTarget;
    E instanceof HTMLElement && E.dataset.headlessuiFocusGuard !== "true" && (Fa(S, E) || (w.current ? wn(n.current, ke(d.current, { [hn.Forwards]: () => ct.Next, [hn.Backwards]: () => ct.Previous }) | ct.WrapAround, { relativeTo: b.target }) : b.target instanceof HTMLElement && ht(b.target)));
  } }, _ = Re();
  return Z.createElement(Z.Fragment, null, f && Z.createElement(Cn, { as: "button", type: "button", "data-headlessui-focus-guard": !0, onFocus: p, features: Xt.Focusable }), _({ ourProps: m, theirProps: a, defaultTag: ap, name: "FocusTrap" }), f && Z.createElement(Cn, { as: "button", type: "button", "data-headlessui-focus-guard": !0, onFocus: p, features: Xt.Focusable }));
}
let up = Ce(cp), dp = Object.assign(up, { features: Ot });
function fp(e = !0) {
  let t = U(Xe.slice());
  return En(([n], [r]) => {
    r === !0 && n === !1 && hr(() => {
      t.current.splice(0);
    }), r === !1 && n === !0 && (t.current = Xe.slice());
  }, [e, Xe, t]), ee(() => {
    var n;
    return (n = t.current.find((r) => r != null && r.isConnected)) != null ? n : null;
  });
}
function hp(e, { ownerDocument: t }) {
  let n = !!(e & 8), r = fp(n);
  En(() => {
    n || (t == null ? void 0 : t.activeElement) === (t == null ? void 0 : t.body) && ht(r());
  }, [n]), xa(() => {
    n && ht(r());
  });
}
function pp(e, { ownerDocument: t, container: n, initialFocus: r, initialFocusFallback: o }) {
  let i = U(null), s = nn(!!(e & 1), "focus-trap#initial-focus"), l = ui();
  return En(() => {
    if (e === 0) return;
    if (!s) {
      o != null && o.current && ht(o.current);
      return;
    }
    let a = n.current;
    a && hr(() => {
      if (!l.current) return;
      let c = t == null ? void 0 : t.activeElement;
      if (r != null && r.current) {
        if ((r == null ? void 0 : r.current) === c) {
          i.current = c;
          return;
        }
      } else if (a.contains(c)) {
        i.current = c;
        return;
      }
      if (r != null && r.current) ht(r.current);
      else {
        if (e & 16) {
          if (wn(a, ct.First | ct.AutoFocus) !== go.Error) return;
        } else if (wn(a, ct.First) !== go.Error) return;
        if (o != null && o.current && (ht(o.current), (t == null ? void 0 : t.activeElement) === o.current)) return;
        console.warn("There are no focusable elements inside the <FocusTrap />");
      }
      i.current = t == null ? void 0 : t.activeElement;
    });
  }, [o, s, e]), i;
}
function mp(e, { ownerDocument: t, container: n, containers: r, previousActiveElement: o }) {
  let i = ui(), s = !!(e & 4);
  ni(t == null ? void 0 : t.defaultView, "focus", (l) => {
    if (!s || !i.current) return;
    let a = Aa(r);
    n.current instanceof HTMLElement && a.add(n.current);
    let c = o.current;
    if (!c) return;
    let u = l.target;
    u && u instanceof HTMLElement ? Fa(a, u) ? (o.current = u, ht(u)) : (l.preventDefault(), l.stopPropagation(), ht(c)) : ht(o.current);
  }, !0);
}
function Fa(e, t) {
  for (let n of e) if (n.contains(t)) return !0;
  return !1;
}
function Pa(e) {
  var t;
  return !!(e.enter || e.enterFrom || e.enterTo || e.leave || e.leaveFrom || e.leaveTo) || ((t = e.as) != null ? t : Na) !== pe || Z.Children.count(e.children) === 1;
}
let xr = ge(null);
xr.displayName = "TransitionContext";
var gp = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(gp || {});
function vp() {
  let e = he(xr);
  if (e === null) throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return e;
}
function wp() {
  let e = he(Sr);
  if (e === null) throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");
  return e;
}
let Sr = ge(null);
Sr.displayName = "NestingContext";
function Cr(e) {
  return "children" in e ? Cr(e.children) : e.current.filter(({ el: t }) => t.current !== null).filter(({ state: t }) => t === "visible").length > 0;
}
function ka(e, t) {
  let n = Rt(e), r = U([]), o = ui(), i = Vt(), s = ee((f, v = wt.Hidden) => {
    let w = r.current.findIndex(({ el: m }) => m === f);
    w !== -1 && (ke(v, { [wt.Unmount]() {
      r.current.splice(w, 1);
    }, [wt.Hidden]() {
      r.current[w].state = "hidden";
    } }), i.microTask(() => {
      var m;
      !Cr(r) && o.current && ((m = n.current) == null || m.call(n));
    }));
  }), l = ee((f) => {
    let v = r.current.find(({ el: w }) => w === f);
    return v ? v.state !== "visible" && (v.state = "visible") : r.current.push({ el: f, state: "visible" }), () => s(f, wt.Unmount);
  }), a = U([]), c = U(Promise.resolve()), u = U({ enter: [], leave: [] }), d = ee((f, v, w) => {
    a.current.splice(0), t && (t.chains.current[v] = t.chains.current[v].filter(([m]) => m !== f)), t == null || t.chains.current[v].push([f, new Promise((m) => {
      a.current.push(m);
    })]), t == null || t.chains.current[v].push([f, new Promise((m) => {
      Promise.all(u.current[v].map(([_, b]) => b)).then(() => m());
    })]), v === "enter" ? c.current = c.current.then(() => t == null ? void 0 : t.wait.current).then(() => w(v)) : w(v);
  }), p = ee((f, v, w) => {
    Promise.all(u.current[v].splice(0).map(([m, _]) => _)).then(() => {
      var m;
      (m = a.current.shift()) == null || m();
    }).then(() => w(v));
  });
  return ne(() => ({ children: r, register: l, unregister: s, onStart: d, onStop: p, wait: c, chains: u }), [l, s, r, d, p, u, c]);
}
let Na = pe, La = Zt.RenderStrategy;
function yp(e, t) {
  var n, r;
  let { transition: o = !0, beforeEnter: i, afterEnter: s, beforeLeave: l, afterLeave: a, enter: c, enterFrom: u, enterTo: d, entered: p, leave: f, leaveFrom: v, leaveTo: w, ...m } = e, [_, b] = K(null), S = U(null), E = Pa(e), M = Fe(...E ? [S, t, b] : t === null ? [] : [t]), I = (n = m.unmount) == null || n ? wt.Unmount : wt.Hidden, { show: O, appear: x, initial: g } = vp(), [y, C] = K(O ? "visible" : "hidden"), R = wp(), { register: L, unregister: D } = R;
  me(() => L(S), [L, S]), me(() => {
    if (I === wt.Hidden && S.current) {
      if (O && y !== "visible") {
        C("visible");
        return;
      }
      return ke(y, { hidden: () => D(S), visible: () => L(S) });
    }
  }, [y, S, L, D, O, I]);
  let k = Pn();
  me(() => {
    if (E && k && y === "visible" && S.current === null) throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?");
  }, [S, y, k, E]);
  let F = g && !x, N = x && O && g, P = U(!1), A = ka(() => {
    P.current || (C("hidden"), D(S));
  }, R), H = ee((ie) => {
    P.current = !0;
    let z = ie ? "enter" : "leave";
    A.onStart(S, z, (G) => {
      G === "enter" ? i == null || i() : G === "leave" && (l == null || l());
    });
  }), V = ee((ie) => {
    let z = ie ? "enter" : "leave";
    P.current = !1, A.onStop(S, z, (G) => {
      G === "enter" ? s == null || s() : G === "leave" && (a == null || a());
    }), z === "leave" && !Cr(A) && (C("hidden"), D(S));
  });
  se(() => {
    E && o || (H(O), V(O));
  }, [O, E, o]);
  let $ = !(!o || !E || !k || F), [, T] = oa($, _, O, { start: H, end: V }), q = vt({ ref: M, className: ((r = po(m.className, N && c, N && u, T.enter && c, T.enter && T.closed && u, T.enter && !T.closed && d, T.leave && f, T.leave && !T.closed && v, T.leave && T.closed && w, !T.transition && O && p)) == null ? void 0 : r.trim()) || void 0, ...ra(T) }), X = 0;
  y === "visible" && (X |= Ae.Open), y === "hidden" && (X |= Ae.Closed), T.enter && (X |= Ae.Opening), T.leave && (X |= Ae.Closing);
  let ce = Re();
  return Z.createElement(Sr.Provider, { value: A }, Z.createElement(_a, { value: X }, ce({ ourProps: q, theirProps: m, defaultTag: Na, features: La, visible: y === "visible", name: "Transition.Child" })));
}
function bp(e, t) {
  let { show: n, appear: r = !1, unmount: o = !0, ...i } = e, s = U(null), l = Pa(e), a = Fe(...l ? [s, t] : t === null ? [] : [t]);
  Pn();
  let c = Fn();
  if (n === void 0 && c !== null && (n = (c & Ae.Open) === Ae.Open), n === void 0) throw new Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");
  let [u, d] = K(n ? "visible" : "hidden"), p = ka(() => {
    n || d("hidden");
  }), [f, v] = K(!0), w = U([n]);
  me(() => {
    f !== !1 && w.current[w.current.length - 1] !== n && (w.current.push(n), v(!1));
  }, [w, n]);
  let m = ne(() => ({ show: n, appear: r, initial: f }), [n, r, f]);
  me(() => {
    n ? d("visible") : !Cr(p) && s.current !== null && d("hidden");
  }, [n, p]);
  let _ = { unmount: o }, b = ee(() => {
    var M;
    f && v(!1), (M = e.beforeEnter) == null || M.call(e);
  }), S = ee(() => {
    var M;
    f && v(!1), (M = e.beforeLeave) == null || M.call(e);
  }), E = Re();
  return Z.createElement(Sr.Provider, { value: p }, Z.createElement(xr.Provider, { value: m }, E({ ourProps: { ..._, as: pe, children: Z.createElement(Va, { ref: a, ..._, ...i, beforeEnter: b, beforeLeave: S }) }, theirProps: {}, defaultTag: pe, features: La, visible: u === "visible", name: "Transition" })));
}
function _p(e, t) {
  let n = he(xr) !== null, r = Fn() !== null;
  return Z.createElement(Z.Fragment, null, !n && r ? Z.createElement(Co, { ref: t, ...e }) : Z.createElement(Va, { ref: t, ...e }));
}
let Co = Ce(bp), Va = Ce(yp), di = Ce(_p), xp = Object.assign(Co, { Child: di, Root: Co });
var Sp = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Sp || {}), Cp = ((e) => (e[e.SetTitleId = 0] = "SetTitleId", e))(Cp || {});
let Ep = { 0(e, t) {
  return e.titleId === t.id ? e : { ...e, titleId: t.id };
} }, fi = ge(null);
fi.displayName = "DialogContext";
function Er(e) {
  let t = he(fi);
  if (t === null) {
    let n = new Error(`<${e} /> is missing a parent <Dialog /> component.`);
    throw Error.captureStackTrace && Error.captureStackTrace(n, Er), n;
  }
  return t;
}
function Rp(e, t) {
  return ke(t.type, Ep, e, t);
}
let Ss = Ce(function(e, t) {
  let n = Ie(), { id: r = `headlessui-dialog-${n}`, open: o, onClose: i, initialFocus: s, role: l = "dialog", autoFocus: a = !0, __demoMode: c = !1, unmount: u = !1, ...d } = e, p = U(!1);
  l = function() {
    return l === "dialog" || l === "alertdialog" ? l : (p.current || (p.current = !0, console.warn(`Invalid role [${l}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)), "dialog");
  }();
  let f = Fn();
  o === void 0 && f !== null && (o = (f & Ae.Open) === Ae.Open);
  let v = U(null), w = Fe(v, t), m = Ht(v), _ = o ? 0 : 1, [b, S] = nt(Rp, { titleId: null, descriptionId: null, panelRef: dr() }), E = ee(() => i(!1)), M = ee((V) => S({ type: 0, id: V })), I = Pn() ? _ === 0 : !1, [O, x] = Ph(), g = { get current() {
    var V;
    return (V = b.panelRef.current) != null ? V : v.current;
  } }, y = Da(), { resolveContainers: C } = sp({ mainTreeNode: y, portals: O, defaultContainers: [g] }), R = f !== null ? (f & Ae.Closing) === Ae.Closing : !1;
  ql(c || R ? !1 : I, { allowed: ee(() => {
    var V, $;
    return [($ = (V = v.current) == null ? void 0 : V.closest("[data-headlessui-portal]")) != null ? $ : null];
  }), disallowed: ee(() => {
    var V;
    return [(V = y == null ? void 0 : y.closest("body > *:not(#headlessui-portal-root)")) != null ? V : null];
  }) }), ea(I, C, (V) => {
    V.preventDefault(), E();
  }), op(I, m == null ? void 0 : m.defaultView, (V) => {
    V.preventDefault(), V.stopPropagation(), document.activeElement && "blur" in document.activeElement && typeof document.activeElement.blur == "function" && document.activeElement.blur(), E();
  }), na(c || R ? !1 : I, m, C), Yl(I, v, E);
  let [L, D] = pd(), k = ne(() => [{ dialogState: _, close: E, setTitleId: M, unmount: u }, b], [_, b, E, M, u]), F = ne(() => ({ open: _ === 0 }), [_]), N = { ref: w, id: r, role: l, tabIndex: -1, "aria-modal": c ? void 0 : _ === 0 ? !0 : void 0, "aria-labelledby": b.titleId, "aria-describedby": L, unmount: u }, P = !ip(), A = Ot.None;
  I && !c && (A |= Ot.RestoreFocus, A |= Ot.TabLock, a && (A |= Ot.AutoFocus), P && (A |= Ot.InitialFocus));
  let H = Re();
  return Z.createElement(Eh, null, Z.createElement(_s, { force: !0 }, Z.createElement($a, null, Z.createElement(fi.Provider, { value: k }, Z.createElement(Ra, { target: v }, Z.createElement(_s, { force: !1 }, Z.createElement(D, { slot: F }, Z.createElement(x, null, Z.createElement(dp, { initialFocus: s, initialFocusFallback: v, containers: C, features: A }, Z.createElement(Ed, { value: E }, H({ ourProps: N, theirProps: d, slot: F, defaultTag: $p, features: Tp, visible: _ === 0, name: "Dialog" })))))))))));
}), $p = "div", Tp = Zt.RenderStrategy | Zt.Static;
function Mp(e, t) {
  let { transition: n = !1, open: r, ...o } = e, i = Fn(), s = e.hasOwnProperty("open") || i !== null, l = e.hasOwnProperty("onClose");
  if (!s && !l) throw new Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");
  if (!s) throw new Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");
  if (!l) throw new Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");
  if (!i && typeof e.open != "boolean") throw new Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`);
  if (typeof e.onClose != "function") throw new Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`);
  return (r !== void 0 || n) && !o.static ? Z.createElement(xs, null, Z.createElement(xp, { show: r, transition: n, unmount: o.unmount }, Z.createElement(Ss, { ref: t, ...o }))) : Z.createElement(xs, null, Z.createElement(Ss, { ref: t, open: r, ...o }));
}
let Op = "div";
function Ip(e, t) {
  let n = Ie(), { id: r = `headlessui-dialog-panel-${n}`, transition: o = !1, ...i } = e, [{ dialogState: s, unmount: l }, a] = Er("Dialog.Panel"), c = Fe(t, a.panelRef), u = ne(() => ({ open: s === 0 }), [s]), d = ee((m) => {
    m.stopPropagation();
  }), p = { ref: c, id: r, onClick: d }, f = o ? di : pe, v = o ? { unmount: l } : {}, w = Re();
  return Z.createElement(f, { ...v }, w({ ourProps: p, theirProps: i, slot: u, defaultTag: Op, name: "Dialog.Panel" }));
}
let Dp = "div";
function Ap(e, t) {
  let { transition: n = !1, ...r } = e, [{ dialogState: o, unmount: i }] = Er("Dialog.Backdrop"), s = ne(() => ({ open: o === 0 }), [o]), l = { ref: t, "aria-hidden": !0 }, a = n ? di : pe, c = n ? { unmount: i } : {}, u = Re();
  return Z.createElement(a, { ...c }, u({ ourProps: l, theirProps: r, slot: s, defaultTag: Dp, name: "Dialog.Backdrop" }));
}
let Fp = "h2";
function Pp(e, t) {
  let n = Ie(), { id: r = `headlessui-dialog-title-${n}`, ...o } = e, [{ dialogState: i, setTitleId: s }] = Er("Dialog.Title"), l = Fe(t);
  se(() => (s(r), () => s(null)), [r, s]);
  let a = ne(() => ({ open: i === 0 }), [i]), c = { ref: l, id: r };
  return Re()({ ourProps: c, theirProps: o, slot: a, defaultTag: Fp, name: "Dialog.Title" });
}
let kp = Ce(Mp), Ha = Ce(Ip), Np = Ce(Ap), za = Ce(Pp), Lp = Object.assign(kp, { Panel: Ha, Title: za, Description: wd });
function Vp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
  }));
}
const Hp = /* @__PURE__ */ fe(Vp);
function zp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
  }));
}
const Bp = /* @__PURE__ */ fe(zp);
function jp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3"
  }));
}
const Up = /* @__PURE__ */ fe(jp);
function Wp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m15 15 6-6m0 0-6-6m6 6H9a6 6 0 0 0 0 12h3"
  }));
}
const Gp = /* @__PURE__ */ fe(Wp);
function qp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m4.5 12.75 6 6 9-13.5"
  }));
}
const Yp = /* @__PURE__ */ fe(qp);
function Kp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z"
  }));
}
const Zp = /* @__PURE__ */ fe(Kp);
function Xp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
  }));
}
const Jp = /* @__PURE__ */ fe(Xp);
function Qp({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
  }));
}
const em = /* @__PURE__ */ fe(Qp);
function tm({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
  }));
}
const Ba = /* @__PURE__ */ fe(tm);
function nm({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
  }));
}
const rm = /* @__PURE__ */ fe(nm);
function om({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
  }));
}
const im = /* @__PURE__ */ fe(om);
function sm({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 4.5v15m7.5-7.5h-15"
  }));
}
const lm = /* @__PURE__ */ fe(sm);
function am({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
  }));
}
const cm = /* @__PURE__ */ fe(am);
function um({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
  }));
}
const dm = /* @__PURE__ */ fe(um);
function fm({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18 18 6M6 6l12 12"
  }));
}
const ja = /* @__PURE__ */ fe(fm), hm = { confirmationModal: { defaultConfirm: "Confirm", cancel: "Cancel" }, select: { optionPlaceholder: "Select an option", noOptions: "No options", clear: "Clear", invalidOption: "{{value}} (invalid)", useValue: 'Use "{{value}}"' }, input: { clear: "Clear" }, datePicker: { calendarLabel: "Choose date", pickerLabel: "Date picker", hours: "Hours", minutes: "Minutes", seconds: "Seconds", today: "Today", clear: "Clear", done: "Done", weekdays: { sun: "Su", mon: "Mo", tue: "Tu", wed: "We", thu: "Th", fri: "Fr", sat: "Sa" }, previous: "Previous", next: "Next", am: "AM", pm: "PM" } }, pm = { upload: "Upload", uploadBlocked: "Your data has validation errors. Fix them before uploading.", rowLimitExceeded: '"{{sheet}}" has {{count}} rows, which exceeds the maximum of {{limit}}. Remove rows to continue.', rowLimitExceededMultiple: "These sheets exceed their row limit: {{sheets}}. Remove rows to continue.", sheetValidationErrors: "This sheet has validation errors. Fix them before uploading.", processing: "Processing data, please wait…", back: "Back", loader: { failed: "Something went wrong", uploading: "Uploading", success: "Success", retry: "Try again", backToPreview: "Back to edit" }, backToMappingConfirmation: { title: "Are you sure?", subTitle: "This will discard all changes made after the data was mapped", confirmationText: "Yes, go back", cancelText: "No, stay here" } }, mm = { uploadAFile: "Upload a file", requiredColumns: "Required columns", optionalColumns: "Optional columns", requiredColumnsTooltip: "This column is required for the import", optionalColumnsTooltip: "This column is optional for the import", importerInformation: "Make sure your file includes all the required columns.", dragAndDrop: "Drag and drop your file here", maxFileSizeInBytes: "Limit {{size}}", browseFiles: "Browse Files", enterManually: "Or just manually enter your data", unsupportedFileType: "Unsupported file type. Please upload a {{formats}} file.", fileTooLarge: "File is too large. Maximum size is {{size}}." }, gm = { numberRowsImported: "{{count}} Rows Imported", back: "Back", confirm: "Confirm", noData: "No preview data", used: "Used", unused: "Unused", importedColumn: "Imported column", destinationColumn: "Destination column", dataPreview: "Data preview for {{csvHeader}}", mappingsNotValid: "Please set all required mappings", reviewAndConfirm: "Review and confirm each mapping" }, vm = { sheetTitle: "Uploaded data", validationPassed: "All rows pass validation!", removeConfirmationModalTitle: "Remove rows", removeConfirmationModalConfirmationText: "Remove", removeConfirmationModalSubTitle: "Are you sure you want to remove {{rowsCount}} rows?", readOnly: "Read Only", editTooltip: "Double click to edit", all: "All", valid: "Valid", invalid: "Invalid", filterByError: "Filter by error", search: "Search", removeRowsTooltip: "Remove rows", removeRowsTooltipNoRowsSelected: "Please select at least one record in order to delete it", addRowsTooltip: "Add a new row", downloadSheetTooltip: "Download this sheet", undoTooltip: "Undo", redoTooltip: "Redo", reset: "Start over", resetTooltip: "Start over", resetConfirmationModalTitle: "Start over", resetConfirmationModalConfirmationText: "Start over", resetConfirmationModalSubTitle: "Are you sure you want to start over? This will remove all data and reset the sheet to its initial state." }, wm = { boolean: "This value must be true or false", includes: "Value is not in the list of allowed values", integer: "This must be a whole number", multiIncludes: "This value is not valid", regex: "This value is invalid", required: "This value is required", unique: "This value is not unique", date: "This is not a valid date", datetime: "This is not a valid date and time", time: "This is not a valid time", dateOutOfRange: "This date is outside the allowed range", asyncError: "This value could not be validated" }, ym = { success: "Success", importSuccessful: "Import successful", importSuccessfulWithErrors: "Import successful with errors", successDescription: "{{totalRecords}} records were processed in your import", successDescriptionWithStats: "{{recordsImported}} out of {{totalRecords}} records were imported and are now available in your database", error: "Error", importFailed: "Import failed", failedDescription: "An error occurred while importing your data. Please try again", importDetails: "Import details", importDetailsDescription: "Details about your recent data import", fileInformation: "File information", dataEnteredManually: "Data entered manually", original: "Original", processed: "Processed", downloadProcessedData: "Download processed data", importResults: "Import results", totalRows: "{{totalRows}} rows", status: "Status", failed: "Failed", dataImport: "Data import", statisticsSkipped: "{{skipped}} skipped", statisticsFailed: "{{failed}} failed", statisticsImported: "{{imported}} imported", continue: "Continue" }, bm = {
  components: hm,
  importer: pm,
  uploader: mm,
  mapper: gm,
  sheet: vm,
  validators: wm,
  importStatus: ym
}, _m = { confirmationModal: { defaultConfirm: "Confirmer", cancel: "Annuler" }, select: { optionPlaceholder: "Sélectionnez une option", noOptions: "Pas d'options", clear: "Effacer", invalidOption: "{{value}} (invalide)", useValue: "Utiliser « {{value}} »" }, input: { clear: "Effacer" }, datePicker: { calendarLabel: "Choisir une date", pickerLabel: "Sélecteur de date", hours: "Heures", minutes: "Minutes", seconds: "Secondes", today: "Aujourd'hui", clear: "Effacer", done: "Terminé", weekdays: { sun: "Di", mon: "Lu", tue: "Ma", wed: "Me", thu: "Je", fri: "Ve", sat: "Sa" }, previous: "Précédent", next: "Suivant", am: "AM", pm: "PM" } }, xm = { upload: "Télécharger", uploadBlocked: "Vos données comportent des erreurs de validation. Corrigez-les avant de les télécharger.", rowLimitExceeded: "« {{sheet}} » comporte {{count}} lignes, ce qui dépasse le maximum de {{limit}}. Supprimez des lignes pour continuer.", rowLimitExceededMultiple: "Ces feuilles dépassent leur limite de lignes : {{sheets}}. Supprimez des lignes pour continuer.", sheetValidationErrors: "Cette feuille comporte des erreurs de validation. Corrigez-les avant de télécharger.", processing: "Traitement des données, veuillez patienter…", back: "Retour", loader: { failed: "Quelque chose a mal tourné", uploading: "Téléchargement en cours", success: "Succès", retry: "Réessayer", backToPreview: "Retour à modifier" }, backToMappingConfirmation: { title: "Êtes-vous sûr ?", subTitle: "Cela annulera toutes les modifications effectuées après le mappage des données", confirmationText: "Oui, revenir en arrière", cancelText: "Non, rester ici" } }, Sm = { uploadAFile: "Télécharger un fichier", requiredColumns: "Colonnes requises", optionalColumns: "Colonnes optionnelles", requiredColumnsTooltip: "Cette colonne est requise pour l'importation", optionalColumnsTooltip: "Cette colonne est optionnelle pour l'importation", importerInformation: "Assurez-vous que votre fichier inclut toutes les colonnes requises.", dragAndDrop: "Glissez et déposez votre fichier ici", maxFileSizeInBytes: "Limite {{size}}", browseFiles: "Parcourir les fichiers", enterManually: "Ou saisissez vos données manuellement", unsupportedFileType: "Type de fichier non pris en charge. Veuillez télécharger un fichier {{formats}}.", fileTooLarge: "Le fichier est trop volumineux. La taille maximale est {{size}}." }, Cm = { numberRowsImported: "{{count}} lignes importées", back: "Retour", confirm: "Confirmer", noData: "Aucune donnée prévue", unused: "Non utilisées", used: "Utilisées", importedColumn: "Colonne importée", destinationColumn: "Colonne de destination", dataPreview: "Aperçu des données pour {{csvHeader}}", mappingsNotValid: "Veuillez définir toutes les mappings requis", reviewAndConfirm: "Revoir et confirmer chaque mapping" }, Em = { sheetTitle: "Données importées", validationPassed: "Toutes les lignes passent la validation !", removeConfirmationModalTitle: "Supprimer les lignes", removeConfirmationModalConfirmationText: "Supprimer", removeConfirmationModalSubTitle: "Êtes-vous sûr de vouloir supprimer {{rowsCount}} lignes ?", readOnly: "Lecture seule", editTooltip: "Double-cliquez pour modifier", all: "Toutes", valid: "Valides", invalid: "Invalides", filterByError: "Filtrer par erreur", search: "Recherche", removeRowsTooltip: "Supprimer les lignes", removeRowsTooltipNoRowsSelected: "Veuillez sélectionner au moins un enregistrement avant de le supprimer", addRowsTooltip: "Ajouter une nouvelle ligne", downloadSheetTooltip: "Télécharger cette feuille", undoTooltip: "Annuler", redoTooltip: "Rétablir", reset: "Recommencer", resetTooltip: "Recommencer", resetConfirmationModalTitle: "Recommencer", resetConfirmationModalConfirmationText: "Recommencer", resetConfirmationModalSubTitle: "Êtes-vous sûr de vouloir recommencer ? Cela supprimera toutes les données et réinitialisera la feuille à son état initial." }, Rm = { boolean: "Cette valeur doit être vraie ou fausse", includes: "La valeur n'est pas dans la liste des valeurs autorisées", integer: "Ce doit être un nombre entier", multiIncludes: "Cette valeur n'est pas valide", regex: "Cette valeur est invalide", required: "Cette valeur est obligatoire", unique: "Cette valeur n'est pas unique", date: "Cette date n'est pas valide", datetime: "Cette date et heure ne sont pas valides", time: "Cette heure n'est pas valide", dateOutOfRange: "Cette date est en dehors de la plage autorisée", asyncError: "Cette valeur n'a pas pu être validée" }, $m = { success: "Importation réussie", importSuccessful: "Importation réussie", importSuccessfulWithErrors: "Importation réussie avec erreurs", successDescription: "{{count}} enregistrements ont été importés avec succès", successDescriptionWithStats: "{{recordsImported}} sur {{totalRecords}} enregistrements ont été importés avec succès", error: "Importation échouée", errorDescription: "Une erreur est survenue lors de l'importation. Veuillez réessayer", importFailed: "Importation échouée", failedDescription: "Une erreur est survenue lors de l'importation. Veuillez réessayer", importDetails: "Détails de l'importation", importDetailsDescription: "Détails sur votre dernière importation", fileInformation: "Informations sur le fichier", dataEnteredManually: "Données saisies manuellement", original: "Original", processed: "Traité", downloadProcessedData: "Télécharger les données traitées", importResults: "Résultats de l'importation", totalRows: "{{totalRows}} enregistrements", status: "Statut", failed: "Échoué", dataImport: "Importation de données", statisticsSkipped: "{{skipped}} ignorés", statisticsFailed: "{{failed}} échoués", statisticsImported: "{{imported}} importés", continue: "Continuer" }, Tm = {
  components: _m,
  importer: xm,
  uploader: Sm,
  mapper: Cm,
  sheet: Em,
  validators: Rm,
  importStatus: $m
}, Mm = { confirmationModal: { defaultConfirm: "Confirmar", cancel: "Cancelar" }, select: { optionPlaceholder: "Selecione uma opção", noOptions: "Sem opções", clear: "Limpar", invalidOption: "{{value}} (inválido)", useValue: 'Usar "{{value}}"' }, input: { clear: "Limpar" }, datePicker: { calendarLabel: "Escolher data", pickerLabel: "Seletor de data", hours: "Horas", minutes: "Minutos", seconds: "Segundos", today: "Hoje", clear: "Limpar", done: "Concluído", weekdays: { sun: "Dom", mon: "Seg", tue: "Ter", wed: "Qua", thu: "Qui", fri: "Sex", sat: "Sáb" }, previous: "Anterior", next: "Próximo", am: "AM", pm: "PM" } }, Om = { upload: "Enviar", uploadBlocked: "Seus dados têm erros de validação. Corrija-os antes de enviar.", rowLimitExceeded: '"{{sheet}}" tem {{count}} linhas, o que excede o máximo de {{limit}}. Remova linhas para continuar.', rowLimitExceededMultiple: "Estas planilhas excedem o limite de linhas: {{sheets}}. Remova linhas para continuar.", sheetValidationErrors: "Esta planilha tem erros de validação. Corrija-os antes de enviar.", processing: "Processando dados, aguarde…", back: "Voltar", loader: { failed: "Algo deu errado", uploading: "Enviando", success: "Sucesso", retry: "Tentar novamente", backToPreview: "Voltar para editar" }, backToMappingConfirmation: { title: "Tem certeza?", subTitle: "Isso descartará todas as alterações feitas após o mapeamento dos dados", confirmationText: "Sim, voltar", cancelText: "Não, permanecer aqui" } }, Im = { uploadAFile: "Enviar um arquivo", requiredColumns: "Colunas obrigatórias", optionalColumns: "Colunas opcionais", requiredColumnsTooltip: "Esta coluna é obrigatória para a importação", optionalColumnsTooltip: "Esta coluna é opcional para a importação", importerInformation: "Certifique-se de que seu arquivo inclua todas as colunas obrigatórias.", dragAndDrop: "Arraste e solte seu arquivo aqui", maxFileSizeInBytes: "Limite {{size}}", browseFiles: "Procurar arquivos", enterManually: "Ou apenas insira seus dados manualmente", unsupportedFileType: "Tipo de arquivo não suportado. Por favor, envie um arquivo {{formats}}.", fileTooLarge: "O arquivo é muito grande. O tamanho máximo é {{size}}." }, Dm = { numberRowsImported: "{{count}} linhas importadas", back: "Voltar", confirm: "Confirmar", noData: "Nenhum dado de pré-visualização", used: "Usado", unused: "Não usado", importedColumn: "Coluna importada", destinationColumn: "Coluna de destino", dataPreview: "Pré-visualização de dados para {{csvHeader}}", mappingsNotValid: "Por favor, defina todos os mapeamentos obrigatórios", reviewAndConfirm: "Revise e confirme cada mapeamento" }, Am = { sheetTitle: "Dados enviados", validationPassed: "Todas as linhas passaram na validação!", removeConfirmationModalTitle: "Remover linhas", removeConfirmationModalConfirmationText: "Remover", removeConfirmationModalSubTitle: "Tem certeza que deseja remover {{rowsCount}} linhas?", readOnly: "Somente leitura", editTooltip: "Clique duas vezes para editar", all: "Todas", valid: "Válido", invalid: "Inválido", filterByError: "Filtrar por erro", search: "Buscar", removeRowsTooltip: "Remover linhas", removeRowsTooltipNoRowsSelected: "Selecione pelo menos um registro para deletá-lo", addRowsTooltip: "Adicionar nova linha", downloadSheetTooltip: "Baixar esta planilha", undoTooltip: "Desfazer", redoTooltip: "Refazer", reset: "Recomeçar", resetTooltip: "Recomeçar", resetConfirmationModalTitle: "Recomeçar", resetConfirmationModalConfirmationText: "Recomeçar", resetConfirmationModalSubTitle: "Tem certeza que deseja recomeçar? Isso removerá todos os dados e resetará a planilha ao seu estado inicial." }, Fm = { boolean: "Este valor deve ser verdadeiro ou falso", includes: "O valor não está na lista de valores permitidos", integer: "Deve ser um número inteiro", multiIncludes: "Este valor não é válido", regex: "Este valor é inválido", required: "Este valor é obrigatório", unique: "Este valor não é único", date: "Esta data não é válida", datetime: "Esta data e hora não são válidas", time: "Este horário não é válido", dateOutOfRange: "Esta data está fora do intervalo permitido", asyncError: "Não foi possível validar este valor" }, Pm = { success: "Sucesso", importSuccessful: "Importação bem-sucedida", importSuccessfulWithErrors: "Importação concluída com erros", successDescription: "{{totalRecords}} registros foram processados na sua importação", successDescriptionWithStats: "{{recordsImported}} de {{totalRecords}} registros foram importados e estão disponíveis na sua base de dados", error: "Erro", importFailed: "Falha na importação", failedDescription: "Ocorreu um erro ao importar seus dados. Tente novamente", importDetails: "Detalhes da importação", importDetailsDescription: "Detalhes sobre sua importação recente de dados", fileInformation: "Informações do arquivo", dataEnteredManually: "Dados inseridos manualmente", original: "Original", processed: "Processado", downloadProcessedData: "Baixar dados processados", importResults: "Resultados da importação", totalRows: "{{totalRows}} linhas", status: "Status", failed: "Falhou", dataImport: "Importação de dados", statisticsSkipped: "{{skipped}} ignoradas", statisticsFailed: "{{failed}} falharam", statisticsImported: "{{imported}} importadas", continue: "Continuar" }, km = {
  components: Mm,
  importer: Om,
  uploader: Im,
  mapper: Dm,
  sheet: Am,
  validators: Fm,
  importStatus: Pm
}, Ua = ge(
  {}
);
function Nm({
  importerDefintion: e,
  children: t
}) {
  return /* @__PURE__ */ h(Ua.Provider, { value: e, children: t });
}
function ze() {
  return he(Ua);
}
const Lm = {
  en: bm,
  fr: Tm,
  "pt-BR": km
}, Vm = "en";
function Cs(e, t, n) {
  const r = t.split(".");
  let o = (n == null ? void 0 : n[e]) ?? Lm[e];
  for (const i of r)
    if (o && typeof o == "object")
      o = o[i];
    else
      return t;
  return typeof o == "string" ? o : t;
}
function Hm(e, t) {
  return e.replace(/{{([^}]+)}}/g, (n, r) => `${t[r] ?? `{${r}}`}`);
}
function zm(e, t) {
  const n = e.split(/({{[^}]+}})/g);
  return /* @__PURE__ */ h("span", { children: n.map((r) => {
    const o = r.match(/{{([^}]+)}}/);
    let i = r;
    if (o) {
      const s = o[1];
      i = t[s] ?? `{${s}}`;
    }
    return /* @__PURE__ */ h(pe, { children: i }, r);
  }) });
}
const Wa = ge(
  {}
);
function Bm({ children: e }) {
  const { translationResources: t, locale: n } = ze(), r = n ?? Vm;
  function o(s, l = {}) {
    const a = Cs(r, s, t);
    return Hm(a, l);
  }
  function i(s, l = {}) {
    const a = Cs(r, s, t);
    return zm(a, l);
  }
  return /* @__PURE__ */ h(Wa.Provider, { value: { t: o, tHtml: i }, children: e });
}
function be() {
  return he(Wa);
}
function Eo({
  open: e,
  setOpen: t,
  title: n,
  subTitle: r,
  confirmationText: o,
  cancelText: i,
  onConfirm: s,
  variant: l = "default"
}) {
  const { t: a } = be(), c = {
    danger: {
      icon: /* @__PURE__ */ h(
        em,
        {
          className: "hc:text-hello-csv-danger hc:size-6",
          "aria-hidden": "true"
        }
      ),
      btnVariant: "danger",
      bgColor: "hc:bg-hello-csv-danger-extra-light"
    },
    default: {
      btnVariant: "primary"
    }
  }, { icon: u, btnVariant: d, bgColor: p } = c[l];
  return /* @__PURE__ */ h(Lp, { open: e, onClose: t, className: "hc:relative hc:z-10", children: [
    /* @__PURE__ */ h(
      Np,
      {
        transition: !0,
        className: "hc:bg-hello-csv-overlay/75 hc:fixed hc:inset-0 hc:transition-opacity hc:data-closed:opacity-0 hc:data-enter:duration-300 hc:data-enter:ease-out hc:data-leave:duration-200 hc:data-leave:ease-in"
      }
    ),
    /* @__PURE__ */ h("div", { className: "hc:fixed hc:inset-0 hc:z-10 hc:w-screen hc:overflow-y-auto", children: /* @__PURE__ */ h("div", { className: "hc:flex hc:min-h-full hc:items-end hc:justify-center hc:p-4 hc:text-center hc:sm:items-center hc:sm:p-0", children: /* @__PURE__ */ h(
      Ha,
      {
        transition: !0,
        className: "hc:bg-hello-csv-surface-raised hc:relative hc:transform hc:overflow-hidden hc:rounded-lg hc:px-4 hc:pt-5 hc:pb-4 hc:text-left hc:shadow-xl hc:transition-all hc:data-closed:translate-y-4 hc:data-closed:opacity-0 hc:data-enter:duration-300 hc:data-enter:ease-out hc:data-leave:duration-200 hc:data-leave:ease-in hc:sm:my-8 hc:sm:w-full hc:sm:max-w-lg hc:sm:p-6 hc:data-closed:sm:translate-y-0 hc:data-closed:sm:scale-95",
        children: [
          /* @__PURE__ */ h("div", { className: "hc:sm:flex hc:sm:items-start", children: [
            u && /* @__PURE__ */ h(
              "div",
              {
                className: `hc:mx-auto hc:flex hc:size-12 hc:shrink-0 hc:items-center hc:justify-center hc:rounded-full ${p} hc:sm:mx-0 hc:sm:size-10`,
                children: u
              }
            ),
            /* @__PURE__ */ h("div", { className: "hc:mt-3 hc:text-center hc:sm:mt-0 hc:sm:ml-4 hc:sm:text-left", children: [
              /* @__PURE__ */ h(
                za,
                {
                  as: "h3",
                  className: "hc:text-hello-csv-text hc:text-base hc:font-semibold",
                  children: n
                }
              ),
              r && /* @__PURE__ */ h("div", { className: "hc:mt-2", children: /* @__PURE__ */ h("p", { className: "hc:text-hello-csv-text-muted hc:text-sm", children: r }) })
            ] })
          ] }),
          /* @__PURE__ */ h("div", { className: "hc:mt-5 hc:sm:mt-4 hc:sm:flex hc:sm:flex-row-reverse", children: [
            /* @__PURE__ */ h("div", { className: "hc:sm:ml-3 hc:sm:w-auto", children: /* @__PURE__ */ h(
              Ve,
              {
                variant: d,
                onClick: () => {
                  s(), t(!1);
                },
                withFullWidth: !0,
                children: o ?? a("components.confirmationModal.defaultConfirm")
              }
            ) }),
            /* @__PURE__ */ h("div", { className: "hc:mt-3 hc:sm:mt-0 hc:sm:w-auto", children: /* @__PURE__ */ h(
              Ve,
              {
                variant: "tertiary",
                "data-autofocus": !0,
                onClick: () => t(!1),
                withFullWidth: !0,
                children: i ?? a("components.confirmationModal.cancel")
              }
            ) })
          ] })
        ]
      }
    ) }) })
  ] });
}
const jm = 100, Ga = 8, Um = 50, qa = 5, Wm = [
  "text/csv",
  "text/tab-separated-values"
], Gm = [".csv", ".tsv"], qm = ",", Ym = 500, Km = "headlessui-portal-root", lr = "hello-csv", Ya = "data-hellocsv-datepicker", Rr = {
  autoComplete: "off",
  "data-bwignore": !0,
  "data-1p-ignore": !0,
  "data-lpignore": "true",
  "data-form-type": "other"
}, Ka = 52.62, Ro = "checkbox-column-id", Za = 110, Zm = 50, Xm = 500, Jm = 150, Xa = "Yes", Ja = "No", Qm = ["true", "1", "yes", "y"], eg = ["false", "0", "no", "n"], tg = fe(function({ children: t }, n) {
  return se(() => {
    const r = new MutationObserver((o) => {
      for (const i of o)
        i.addedNodes.forEach((s) => {
          s.nodeType === Node.ELEMENT_NODE && s.id === Km && s.classList.add(lr);
        });
    });
    return r.observe(document.body, { childList: !0, subtree: !1 }), () => r.disconnect();
  }, []), /* @__PURE__ */ h(
    "div",
    {
      role: "group",
      "aria-label": "Hello CSV",
      className: `${lr}`,
      style: { display: "contents" },
      children: /* @__PURE__ */ h(
        "div",
        {
          ref: n,
          className: "hc:bg-hello-csv-surface hc:min-h-0 hc:w-full hc:overflow-auto",
          children: t
        }
      )
    }
  );
});
function ng({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    d: "M5.25 12a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H6a.75.75 0 0 1-.75-.75V12ZM6 13.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V14a.75.75 0 0 0-.75-.75H6ZM7.25 12a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H8a.75.75 0 0 1-.75-.75V12ZM8 13.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V14a.75.75 0 0 0-.75-.75H8ZM9.25 10a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H10a.75.75 0 0 1-.75-.75V10ZM10 11.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V12a.75.75 0 0 0-.75-.75H10ZM9.25 14a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H10a.75.75 0 0 1-.75-.75V14ZM12 9.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V10a.75.75 0 0 0-.75-.75H12ZM11.25 12a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H12a.75.75 0 0 1-.75-.75V12ZM12 13.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V14a.75.75 0 0 0-.75-.75H12ZM13.25 10a.75.75 0 0 1 .75-.75h.01a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75H14a.75.75 0 0 1-.75-.75V10ZM14 11.25a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75h.01a.75.75 0 0 0 .75-.75V12a.75.75 0 0 0-.75-.75H14Z"
  }), /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z",
    clipRule: "evenodd"
  }));
}
const rg = /* @__PURE__ */ fe(ng);
function og({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z",
    clipRule: "evenodd"
  }));
}
const ig = /* @__PURE__ */ fe(og);
function sg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z",
    clipRule: "evenodd"
  }));
}
const lg = /* @__PURE__ */ fe(sg);
function ag({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z",
    clipRule: "evenodd"
  }));
}
const cg = /* @__PURE__ */ fe(ag);
function ug({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z",
    clipRule: "evenodd"
  }));
}
const dg = /* @__PURE__ */ fe(ug);
function fg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M10.53 3.47a.75.75 0 0 0-1.06 0L6.22 6.72a.75.75 0 0 0 1.06 1.06L10 5.06l2.72 2.72a.75.75 0 1 0 1.06-1.06l-3.25-3.25Zm-4.31 9.81 3.25 3.25a.75.75 0 0 0 1.06 0l3.25-3.25a.75.75 0 1 0-1.06-1.06L10 14.94l-2.72-2.72a.75.75 0 0 0-1.06 1.06Z",
    clipRule: "evenodd"
  }));
}
const hg = /* @__PURE__ */ fe(fg);
function pg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M9.47 6.47a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 1 1-1.06 1.06L10 8.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06l4.25-4.25Z",
    clipRule: "evenodd"
  }));
}
const mg = /* @__PURE__ */ fe(pg);
function gg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 0 0 0-1.5h-3.25V5Z",
    clipRule: "evenodd"
  }));
}
const vg = /* @__PURE__ */ fe(gg);
function wg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    clipRule: "evenodd"
  }));
}
const yg = /* @__PURE__ */ fe(wg);
function bg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    d: "M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
  }));
}
const Qa = /* @__PURE__ */ fe(bg), ec = fe(
  ({
    value: e,
    onBlur: t,
    onChange: n,
    placeholder: r,
    iconBuilder: o,
    classes: i,
    clearable: s,
    type: l = "text",
    ...a
  }, c) => {
    const { t: u } = be(), [d, p] = K(e);
    se(() => {
      p(e);
    }, [e]);
    const f = s && e != null && e !== "";
    function v(w) {
      const m = w.target, _ = l === "number" ? m == null ? void 0 : m.valueAsNumber : m == null ? void 0 : m.value;
      return (typeof _ == "number" && isNaN(_) ? "" : _) ?? "";
    }
    return /* @__PURE__ */ h("div", { className: "hc:grid hc:grid-cols-1", children: [
      /* @__PURE__ */ h(
        "input",
        {
          ...Rr,
          "aria-label": a["aria-label"],
          ref: c,
          type: l,
          inputMode: l === "number" ? "numeric" : "text",
          placeholder: r,
          value: typeof d == "boolean" ? d.toString() : Array.isArray(d) ? "" : d ?? "",
          onChange: (w) => (n == null ? void 0 : n(v(w))) ?? p(v(w)),
          className: `hello-csv-input ${i} ${o != null ? "hc:pl-10" : ""} ${s ? "hc:pr-10" : ""} hc:focus:outline-hello-csv-primary hc:bg-hello-csv-surface hc:text-hello-csv-text hc:outline-hello-csv-border-strong hc:placeholder:text-hello-csv-text-subtle hc:col-start-1 hc:row-start-1 hc:block hc:rounded-md hc:px-3 hc:py-1.5 hc:text-base hc:outline-1 hc:-outline-offset-1 hc:focus:outline-2 hc:focus:-outline-offset-2 hc:sm:text-sm/6`,
          onBlur: (w) => t == null ? void 0 : t(v(w))
        }
      ),
      o == null ? void 0 : o({
        "aria-hidden": "true",
        className: "hc:pointer-events-none hc:col-start-1 hc:row-start-1 hc:ml-3 hc:size-5 hc:self-center hc:text-hello-csv-text-subtle hc:sm:size-4"
      }),
      f && /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-label": u("components.input.clear"),
          onClick: (w) => {
            w.stopPropagation(), n == null || n("");
          },
          className: "hc:col-end-2 hc:row-start-1 hc:flex hc:cursor-pointer hc:items-center hc:justify-self-end hc:pr-2",
          children: /* @__PURE__ */ h(
            Qa,
            {
              className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:h-5 hc:w-5",
              "aria-hidden": "true"
            }
          )
        }
      )
    ] });
  }
);
function _g(e, t, n) {
  return n.searchInputAsFilter && e == null ? { type: "ignore" } : e != null && t != null && n.compareFunction(e, t) ? { type: "change", value: null } : { type: "change", value: e };
}
function At({
  value: e,
  options: t,
  onChange: n,
  onClose: r,
  multiple: o = !1,
  compareFunction: i = (m, _) => m === _,
  clearable: s = !1,
  searchable: l = !1,
  placeholder: a,
  classes: c,
  displayPlaceholderWhenSelected: u = !1,
  autoFocus: d = !1,
  immediate: p = !1,
  searchInputAsFilter: f = !1,
  creatable: v = !1,
  ...w
}) {
  const { t: m } = be(), [_, b] = K(""), S = U(null);
  se(() => {
    var $;
    d && (($ = S.current) == null || $.focus());
  }, []);
  const E = ($) => o && Array.isArray(e) ? e.some((T) => i(T, $)) : i(e, $), M = ($) => {
    if (b(""), o) {
      const q = Array.isArray($) ? $ : [$];
      n(q);
      return;
    }
    const T = _g(
      $ ?? null,
      e,
      { searchInputAsFilter: f, compareFunction: i }
    );
    T.type === "change" && n(T.value);
  }, I = () => {
    b(""), n(o ? [] : null);
  }, O = _.trim(), x = ($) => t.some(
    (T) => [T.label, T.value].some(
      (q) => String(q).toLowerCase() === $.toLowerCase()
    )
  ), g = v && !o && e != null && e !== "" ? String(e) : "", y = g && !x(g) ? [{ label: g, value: e }, ...t] : t, C = v && l && O && !x(O) && O !== g ? [
    {
      label: m("components.select.useValue", { value: O }),
      value: O
    }
  ] : [], R = y.filter(
    ($) => E($.value)
  ), L = R.map(($) => $.label).join(", "), D = [
    ..._ && l ? y.filter(
      ($) => String($.label).toLowerCase().includes(_.toLowerCase())
    ) : y,
    ...C
  ], k = a ?? m("components.select.optionPlaceholder"), F = () => f ? _ : l ? L : R.length > 0 ? u ? `${k}: ${L}` : L : "", P = D.some(($) => $.group) ? Object.entries(
    D.reduce(
      ($, T) => {
        const q = T.group || "ungrouped";
        return $[q] = $[q] || [], $[q].push(T), $;
      },
      {}
    )
  ).map(([$, T]) => ({
    label: $,
    items: T
  })) : [{ label: null, items: D }], A = P.every(({ items: $ }) => $.length === 0), H = f ? _.length > 0 : s && R.length > 0, V = () => {
    var $;
    f ? (b(""), S.current && (S.current.value = ""), ($ = S.current) == null || $.focus()) : I();
  };
  return /* @__PURE__ */ h(
    rp,
    {
      value: e ?? (o ? [] : null),
      onChange: M,
      onClose: r,
      multiple: o,
      immediate: p,
      children: /* @__PURE__ */ h("div", { className: "hc:relative", children: [
        /* @__PURE__ */ h(
          xo,
          {
            className: "hc:w-full",
            "aria-label": w["aria-label"] ?? a,
            children: /* @__PURE__ */ h(
              Ma,
              {
                ...Rr,
                ref: S,
                className: `hello-csv-input ${c} hc:focus:outline-hello-csv-primary hc:bg-hello-csv-surface hc:block hc:w-full hc:cursor-pointer hc:truncate hc:rounded-md hc:py-1.5 hc:focus:cursor-text ${H ? "hc:pr-12" : "hc:pr-2"} hc:text-hello-csv-text hc:outline-hello-csv-border-strong hc:pl-3 hc:text-left hc:outline-1 hc:-outline-offset-1 hc:focus:outline-2 hc:focus:-outline-offset-2 hc:sm:text-sm`,
                displayValue: F,
                onChange: ($) => l && b($.target.value),
                placeholder: k,
                readOnly: !l
              }
            )
          }
        ),
        H && /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            "aria-label": m("components.select.clear"),
            onMouseDown: ($) => {
              $.preventDefault(), $.stopPropagation();
            },
            onClick: ($) => {
              $.stopPropagation(), V();
            },
            className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:absolute hc:inset-y-0 hc:right-6 hc:flex hc:cursor-pointer hc:items-center",
            children: /* @__PURE__ */ h(
              Qa,
              {
                className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:h-5 hc:w-5",
                "aria-hidden": "true"
              }
            )
          }
        ),
        /* @__PURE__ */ h(xo, { className: "hc:absolute hc:inset-y-0 hc:right-0 hc:flex hc:cursor-pointer hc:items-center hc:pr-2", children: /* @__PURE__ */ h(
          hg,
          {
            "aria-hidden": "true",
            className: "hc:text-hello-csv-text-muted hc:col-start-1 hc:row-start-1 hc:size-5 hc:self-center hc:justify-self-end hc:sm:size-4"
          }
        ) }),
        /* @__PURE__ */ h(
          Oa,
          {
            anchor: "bottom",
            transition: !0,
            className: "hc:bg-hello-csv-surface-raised hc:ring-hello-csv-border hc:absolute hc:z-99 hc:mt-1 hc:max-h-60 hc:w-[var(--input-width)] hc:overflow-auto hc:rounded-md hc:py-1 hc:text-base hc:ring-1 hc:shadow-lg hc:focus:outline-hidden hc:data-leave:transition hc:data-leave:duration-100 hc:data-leave:ease-in hc:data-closed:data-leave:opacity-0 hc:sm:text-sm",
            children: [
              A && /* @__PURE__ */ h(
                So,
                {
                  disabled: !0,
                  value: null,
                  className: "hc:text-hello-csv-text-subtle hc:pointer-events-none hc:relative hc:flex hc:items-center hc:justify-center hc:py-2 hc:pr-9 hc:pl-3 hc:select-none",
                  children: /* @__PURE__ */ h("span", { className: "hc:block hc:truncate hc:font-normal", children: m("components.select.noOptions") })
                },
                "no-options"
              ),
              P.map(({ label: $, items: T }) => /* @__PURE__ */ h("div", { children: [
                $ && /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-subtle hc:py-2 hc:pr-9 hc:pl-3 hc:uppercase", children: $ }),
                T.map((q) => /* @__PURE__ */ h(
                  So,
                  {
                    value: q.value,
                    className: ({ focus: X }) => `hc:cursor-default hc:items-center hc:py-2 hc:pr-9 hc:pl-3 hc:outline-hidden hc:select-none hc:relative hc:flex ${X ? "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast" : "hc:text-hello-csv-text"}`,
                    children: ({ focus: X, selected: ce }) => /* @__PURE__ */ h(pe, { children: [
                      q.icon,
                      /* @__PURE__ */ h(
                        "span",
                        {
                          className: `hc:block hc:truncate ${ce ? "hc:font-semibold" : "hc:font-normal"}`,
                          children: q.label
                        }
                      ),
                      ce && /* @__PURE__ */ h(
                        "span",
                        {
                          className: `hc:absolute hc:inset-y-0 hc:right-0 hc:flex hc:items-center hc:pr-4 ${X ? "hc:text-hello-csv-primary-contrast" : "hc:text-hello-csv-primary"}`,
                          children: /* @__PURE__ */ h(
                            ig,
                            {
                              "aria-hidden": "true",
                              className: "hc:h-5 hc:w-5"
                            }
                          )
                        }
                      )
                    ] })
                  },
                  typeof q.value == "object" ? JSON.stringify(q.value) : String(q.value)
                ))
              ] }, `${$ || "all"}:${_}`))
            ]
          }
        )
      ] })
    }
  );
}
function hi(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Zn = { exports: {} }, xg = Zn.exports, Es;
function Sg() {
  return Es || (Es = 1, function(e, t) {
    (function(n, r) {
      e.exports = r();
    })(xg, function() {
      var n = 1e3, r = 6e4, o = 36e5, i = "millisecond", s = "second", l = "minute", a = "hour", c = "day", u = "week", d = "month", p = "quarter", f = "year", v = "date", w = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, _ = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, b = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(D) {
        var k = ["th", "st", "nd", "rd"], F = D % 100;
        return "[" + D + (k[(F - 20) % 10] || k[F] || k[0]) + "]";
      } }, S = function(D, k, F) {
        var N = String(D);
        return !N || N.length >= k ? D : "" + Array(k + 1 - N.length).join(F) + D;
      }, E = { s: S, z: function(D) {
        var k = -D.utcOffset(), F = Math.abs(k), N = Math.floor(F / 60), P = F % 60;
        return (k <= 0 ? "+" : "-") + S(N, 2, "0") + ":" + S(P, 2, "0");
      }, m: function D(k, F) {
        if (k.date() < F.date()) return -D(F, k);
        var N = 12 * (F.year() - k.year()) + (F.month() - k.month()), P = k.clone().add(N, d), A = F - P < 0, H = k.clone().add(N + (A ? -1 : 1), d);
        return +(-(N + (F - P) / (A ? P - H : H - P)) || 0);
      }, a: function(D) {
        return D < 0 ? Math.ceil(D) || 0 : Math.floor(D);
      }, p: function(D) {
        return { M: d, y: f, w: u, d: c, D: v, h: a, m: l, s, ms: i, Q: p }[D] || String(D || "").toLowerCase().replace(/s$/, "");
      }, u: function(D) {
        return D === void 0;
      } }, M = "en", I = {};
      I[M] = b;
      var O = "$isDayjsObject", x = function(D) {
        return D instanceof R || !(!D || !D[O]);
      }, g = function D(k, F, N) {
        var P;
        if (!k) return M;
        if (typeof k == "string") {
          var A = k.toLowerCase();
          I[A] && (P = A), F && (I[A] = F, P = A);
          var H = k.split("-");
          if (!P && H.length > 1) return D(H[0]);
        } else {
          var V = k.name;
          I[V] = k, P = V;
        }
        return !N && P && (M = P), P || !N && M;
      }, y = function(D, k) {
        if (x(D)) return D.clone();
        var F = typeof k == "object" ? k : {};
        return F.date = D, F.args = arguments, new R(F);
      }, C = E;
      C.l = g, C.i = x, C.w = function(D, k) {
        return y(D, { locale: k.$L, utc: k.$u, x: k.$x, $offset: k.$offset });
      };
      var R = function() {
        function D(F) {
          this.$L = g(F.locale, null, !0), this.parse(F), this.$x = this.$x || F.x || {}, this[O] = !0;
        }
        var k = D.prototype;
        return k.parse = function(F) {
          this.$d = function(N) {
            var P = N.date, A = N.utc;
            if (P === null) return /* @__PURE__ */ new Date(NaN);
            if (C.u(P)) return /* @__PURE__ */ new Date();
            if (P instanceof Date) return new Date(P);
            if (typeof P == "string" && !/Z$/i.test(P)) {
              var H = P.match(m);
              if (H) {
                var V = H[2] - 1 || 0, $ = (H[7] || "0").substring(0, 3);
                return A ? new Date(Date.UTC(H[1], V, H[3] || 1, H[4] || 0, H[5] || 0, H[6] || 0, $)) : new Date(H[1], V, H[3] || 1, H[4] || 0, H[5] || 0, H[6] || 0, $);
              }
            }
            return new Date(P);
          }(F), this.init();
        }, k.init = function() {
          var F = this.$d;
          this.$y = F.getFullYear(), this.$M = F.getMonth(), this.$D = F.getDate(), this.$W = F.getDay(), this.$H = F.getHours(), this.$m = F.getMinutes(), this.$s = F.getSeconds(), this.$ms = F.getMilliseconds();
        }, k.$utils = function() {
          return C;
        }, k.isValid = function() {
          return this.$d.toString() !== w;
        }, k.isSame = function(F, N) {
          var P = y(F);
          return this.startOf(N) <= P && P <= this.endOf(N);
        }, k.isAfter = function(F, N) {
          return y(F) < this.startOf(N);
        }, k.isBefore = function(F, N) {
          return this.endOf(N) < y(F);
        }, k.$g = function(F, N, P) {
          return C.u(F) ? this[N] : this.set(P, F);
        }, k.unix = function() {
          return Math.floor(this.valueOf() / 1e3);
        }, k.valueOf = function() {
          return this.$d.getTime();
        }, k.startOf = function(F, N) {
          var P = this, A = !!C.u(N) || N, H = C.p(F), V = function(G, re) {
            var Y = C.w(P.$u ? Date.UTC(P.$y, re, G) : new Date(P.$y, re, G), P);
            return A ? Y : Y.endOf(c);
          }, $ = function(G, re) {
            return C.w(P.toDate()[G].apply(P.toDate("s"), (A ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(re)), P);
          }, T = this.$W, q = this.$M, X = this.$D, ce = "set" + (this.$u ? "UTC" : "");
          switch (H) {
            case f:
              return A ? V(1, 0) : V(31, 11);
            case d:
              return A ? V(1, q) : V(0, q + 1);
            case u:
              var ie = this.$locale().weekStart || 0, z = (T < ie ? T + 7 : T) - ie;
              return V(A ? X - z : X + (6 - z), q);
            case c:
            case v:
              return $(ce + "Hours", 0);
            case a:
              return $(ce + "Minutes", 1);
            case l:
              return $(ce + "Seconds", 2);
            case s:
              return $(ce + "Milliseconds", 3);
            default:
              return this.clone();
          }
        }, k.endOf = function(F) {
          return this.startOf(F, !1);
        }, k.$set = function(F, N) {
          var P, A = C.p(F), H = "set" + (this.$u ? "UTC" : ""), V = (P = {}, P[c] = H + "Date", P[v] = H + "Date", P[d] = H + "Month", P[f] = H + "FullYear", P[a] = H + "Hours", P[l] = H + "Minutes", P[s] = H + "Seconds", P[i] = H + "Milliseconds", P)[A], $ = A === c ? this.$D + (N - this.$W) : N;
          if (A === d || A === f) {
            var T = this.clone().set(v, 1);
            T.$d[V]($), T.init(), this.$d = T.set(v, Math.min(this.$D, T.daysInMonth())).$d;
          } else V && this.$d[V]($);
          return this.init(), this;
        }, k.set = function(F, N) {
          return this.clone().$set(F, N);
        }, k.get = function(F) {
          return this[C.p(F)]();
        }, k.add = function(F, N) {
          var P, A = this;
          F = Number(F);
          var H = C.p(N), V = function(q) {
            var X = y(A);
            return C.w(X.date(X.date() + Math.round(q * F)), A);
          };
          if (H === d) return this.set(d, this.$M + F);
          if (H === f) return this.set(f, this.$y + F);
          if (H === c) return V(1);
          if (H === u) return V(7);
          var $ = (P = {}, P[l] = r, P[a] = o, P[s] = n, P)[H] || 1, T = this.$d.getTime() + F * $;
          return C.w(T, this);
        }, k.subtract = function(F, N) {
          return this.add(-1 * F, N);
        }, k.format = function(F) {
          var N = this, P = this.$locale();
          if (!this.isValid()) return P.invalidDate || w;
          var A = F || "YYYY-MM-DDTHH:mm:ssZ", H = C.z(this), V = this.$H, $ = this.$m, T = this.$M, q = P.weekdays, X = P.months, ce = P.meridiem, ie = function(re, Y, W, Q) {
            return re && (re[Y] || re(N, A)) || W[Y].slice(0, Q);
          }, z = function(re) {
            return C.s(V % 12 || 12, re, "0");
          }, G = ce || function(re, Y, W) {
            var Q = re < 12 ? "AM" : "PM";
            return W ? Q.toLowerCase() : Q;
          };
          return A.replace(_, function(re, Y) {
            return Y || function(W) {
              switch (W) {
                case "YY":
                  return String(N.$y).slice(-2);
                case "YYYY":
                  return C.s(N.$y, 4, "0");
                case "M":
                  return T + 1;
                case "MM":
                  return C.s(T + 1, 2, "0");
                case "MMM":
                  return ie(P.monthsShort, T, X, 3);
                case "MMMM":
                  return ie(X, T);
                case "D":
                  return N.$D;
                case "DD":
                  return C.s(N.$D, 2, "0");
                case "d":
                  return String(N.$W);
                case "dd":
                  return ie(P.weekdaysMin, N.$W, q, 2);
                case "ddd":
                  return ie(P.weekdaysShort, N.$W, q, 3);
                case "dddd":
                  return q[N.$W];
                case "H":
                  return String(V);
                case "HH":
                  return C.s(V, 2, "0");
                case "h":
                  return z(1);
                case "hh":
                  return z(2);
                case "a":
                  return G(V, $, !0);
                case "A":
                  return G(V, $, !1);
                case "m":
                  return String($);
                case "mm":
                  return C.s($, 2, "0");
                case "s":
                  return String(N.$s);
                case "ss":
                  return C.s(N.$s, 2, "0");
                case "SSS":
                  return C.s(N.$ms, 3, "0");
                case "Z":
                  return H;
              }
              return null;
            }(re) || H.replace(":", "");
          });
        }, k.utcOffset = function() {
          return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
        }, k.diff = function(F, N, P) {
          var A, H = this, V = C.p(N), $ = y(F), T = ($.utcOffset() - this.utcOffset()) * r, q = this - $, X = function() {
            return C.m(H, $);
          };
          switch (V) {
            case f:
              A = X() / 12;
              break;
            case d:
              A = X();
              break;
            case p:
              A = X() / 3;
              break;
            case u:
              A = (q - T) / 6048e5;
              break;
            case c:
              A = (q - T) / 864e5;
              break;
            case a:
              A = q / o;
              break;
            case l:
              A = q / r;
              break;
            case s:
              A = q / n;
              break;
            default:
              A = q;
          }
          return P ? A : C.a(A);
        }, k.daysInMonth = function() {
          return this.endOf(d).$D;
        }, k.$locale = function() {
          return I[this.$L];
        }, k.locale = function(F, N) {
          if (!F) return this.$L;
          var P = this.clone(), A = g(F, N, !0);
          return A && (P.$L = A), P;
        }, k.clone = function() {
          return C.w(this.$d, this);
        }, k.toDate = function() {
          return new Date(this.valueOf());
        }, k.toJSON = function() {
          return this.isValid() ? this.toISOString() : null;
        }, k.toISOString = function() {
          return this.$d.toISOString();
        }, k.toString = function() {
          return this.$d.toUTCString();
        }, D;
      }(), L = R.prototype;
      return y.prototype = L, [["$ms", i], ["$s", s], ["$m", l], ["$H", a], ["$W", c], ["$M", d], ["$y", f], ["$D", v]].forEach(function(D) {
        L[D[1]] = function(k) {
          return this.$g(k, D[0], D[1]);
        };
      }), y.extend = function(D, k) {
        return D.$i || (D(k, R, y), D.$i = !0), y;
      }, y.locale = g, y.isDayjs = x, y.unix = function(D) {
        return y(1e3 * D);
      }, y.en = I[M], y.Ls = I, y.p = {}, y;
    });
  }(Zn)), Zn.exports;
}
var tc = Sg();
const at = /* @__PURE__ */ hi(tc);
var Xn = { exports: {} }, Cg = Xn.exports, Rs;
function Eg() {
  return Rs || (Rs = 1, function(e, t) {
    (function(n, r) {
      e.exports = r();
    })(Cg, function() {
      var n = { LTS: "h:mm:ss A", LT: "h:mm A", L: "MM/DD/YYYY", LL: "MMMM D, YYYY", LLL: "MMMM D, YYYY h:mm A", LLLL: "dddd, MMMM D, YYYY h:mm A" }, r = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, o = /\d/, i = /\d\d/, s = /\d\d?/, l = /\d*[^-_:/,()\s\d]+/, a = {}, c = function(m) {
        return (m = +m) + (m > 68 ? 1900 : 2e3);
      }, u = function(m) {
        return function(_) {
          this[m] = +_;
        };
      }, d = [/[+-]\d\d:?(\d\d)?|Z/, function(m) {
        (this.zone || (this.zone = {})).offset = function(_) {
          if (!_ || _ === "Z") return 0;
          var b = _.match(/([+-]|\d\d)/g), S = 60 * b[1] + (+b[2] || 0);
          return S === 0 ? 0 : b[0] === "+" ? -S : S;
        }(m);
      }], p = function(m) {
        var _ = a[m];
        return _ && (_.indexOf ? _ : _.s.concat(_.f));
      }, f = function(m, _) {
        var b, S = a.meridiem;
        if (S) {
          for (var E = 1; E <= 24; E += 1) if (m.indexOf(S(E, 0, _)) > -1) {
            b = E > 12;
            break;
          }
        } else b = m === (_ ? "pm" : "PM");
        return b;
      }, v = { A: [l, function(m) {
        this.afternoon = f(m, !1);
      }], a: [l, function(m) {
        this.afternoon = f(m, !0);
      }], Q: [o, function(m) {
        this.month = 3 * (m - 1) + 1;
      }], S: [o, function(m) {
        this.milliseconds = 100 * +m;
      }], SS: [i, function(m) {
        this.milliseconds = 10 * +m;
      }], SSS: [/\d{3}/, function(m) {
        this.milliseconds = +m;
      }], s: [s, u("seconds")], ss: [s, u("seconds")], m: [s, u("minutes")], mm: [s, u("minutes")], H: [s, u("hours")], h: [s, u("hours")], HH: [s, u("hours")], hh: [s, u("hours")], D: [s, u("day")], DD: [i, u("day")], Do: [l, function(m) {
        var _ = a.ordinal, b = m.match(/\d+/);
        if (this.day = b[0], _) for (var S = 1; S <= 31; S += 1) _(S).replace(/\[|\]/g, "") === m && (this.day = S);
      }], w: [s, u("week")], ww: [i, u("week")], M: [s, u("month")], MM: [i, u("month")], MMM: [l, function(m) {
        var _ = p("months"), b = (p("monthsShort") || _.map(function(S) {
          return S.slice(0, 3);
        })).indexOf(m) + 1;
        if (b < 1) throw new Error();
        this.month = b % 12 || b;
      }], MMMM: [l, function(m) {
        var _ = p("months").indexOf(m) + 1;
        if (_ < 1) throw new Error();
        this.month = _ % 12 || _;
      }], Y: [/[+-]?\d+/, u("year")], YY: [i, function(m) {
        this.year = c(m);
      }], YYYY: [/\d{4}/, u("year")], Z: d, ZZ: d };
      function w(m) {
        var _, b;
        _ = m, b = a && a.formats;
        for (var S = (m = _.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, function(y, C, R) {
          var L = R && R.toUpperCase();
          return C || b[R] || n[R] || b[L].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, function(D, k, F) {
            return k || F.slice(1);
          });
        })).match(r), E = S.length, M = 0; M < E; M += 1) {
          var I = S[M], O = v[I], x = O && O[0], g = O && O[1];
          S[M] = g ? { regex: x, parser: g } : I.replace(/^\[|\]$/g, "");
        }
        return function(y) {
          for (var C = {}, R = 0, L = 0; R < E; R += 1) {
            var D = S[R];
            if (typeof D == "string") L += D.length;
            else {
              var k = D.regex, F = D.parser, N = y.slice(L), P = k.exec(N)[0];
              F.call(C, P), y = y.replace(P, "");
            }
          }
          return function(A) {
            var H = A.afternoon;
            if (H !== void 0) {
              var V = A.hours;
              H ? V < 12 && (A.hours += 12) : V === 12 && (A.hours = 0), delete A.afternoon;
            }
          }(C), C;
        };
      }
      return function(m, _, b) {
        b.p.customParseFormat = !0, m && m.parseTwoDigitYear && (c = m.parseTwoDigitYear);
        var S = _.prototype, E = S.parse;
        S.parse = function(M) {
          var I = M.date, O = M.utc, x = M.args;
          this.$u = O;
          var g = x[1];
          if (typeof g == "string") {
            var y = x[2] === !0, C = x[3] === !0, R = y || C, L = x[2];
            C && (L = x[2]), a = this.$locale(), !y && L && (a = b.Ls[L]), this.$d = function(N, P, A, H) {
              try {
                if (["x", "X"].indexOf(P) > -1) return new Date((P === "X" ? 1e3 : 1) * N);
                var V = w(P)(N), $ = V.year, T = V.month, q = V.day, X = V.hours, ce = V.minutes, ie = V.seconds, z = V.milliseconds, G = V.zone, re = V.week, Y = /* @__PURE__ */ new Date(), W = q || ($ || T ? 1 : Y.getDate()), Q = $ || Y.getFullYear(), j = 0;
                $ && !T || (j = T > 0 ? T - 1 : Y.getMonth());
                var J, oe = X || 0, _e = ce || 0, ue = ie || 0, ve = z || 0;
                return G ? new Date(Date.UTC(Q, j, W, oe, _e, ue, ve + 60 * G.offset * 1e3)) : A ? new Date(Date.UTC(Q, j, W, oe, _e, ue, ve)) : (J = new Date(Q, j, W, oe, _e, ue, ve), re && (J = H(J).week(re).toDate()), J);
              } catch {
                return /* @__PURE__ */ new Date("");
              }
            }(I, g, O, b), this.init(), L && L !== !0 && (this.$L = this.locale(L).$L), R && I != this.format(g) && (this.$d = /* @__PURE__ */ new Date("")), a = {};
          } else if (g instanceof Array) for (var D = g.length, k = 1; k <= D; k += 1) {
            x[1] = g[k - 1];
            var F = b.apply(this, x);
            if (F.isValid()) {
              this.$d = F.$d, this.$L = F.$L, this.init();
              break;
            }
            k === D && (this.$d = /* @__PURE__ */ new Date(""));
          }
          else E.call(this, M);
        };
      };
    });
  }(Xn)), Xn.exports;
}
var Rg = Eg();
const $g = /* @__PURE__ */ hi(Rg);
tc.extend($g);
const nc = {
  date: "YYYY-MM-DD",
  datetime: "YYYY-MM-DDTHH:mm:ss",
  time: "HH:mm:ss"
};
function $o(e, t = !1) {
  return e === "date" || t ? nc[e] : e === "time" ? "HH:mm" : "YYYY-MM-DDTHH:mm";
}
function pi(e, t = !1, n = "12h") {
  const r = n === "24h" ? t ? "HH:mm:ss" : "HH:mm" : t ? "h:mm:ss A" : "h:mm A";
  switch (e) {
    case "date":
      return "MMM D, YYYY";
    case "time":
      return r;
    case "datetime":
      return `MMM D, YYYY ${r}`;
  }
}
function Tg(e, t = {}) {
  const n = [
    t.outputFormat,
    t.displayFormat,
    nc[e],
    $o(e, !0),
    $o(e, !1)
  ];
  for (const r of ["12h", "24h"])
    for (const o of [!0, !1])
      n.push(pi(e, o, r));
  return n.filter((r) => !!r);
}
function Je(e, t, n = {}) {
  if (e == null || e.trim() === "")
    return null;
  const r = at(e.trim(), Tg(t, n), !0);
  return r.isValid() ? r : null;
}
function To(e, t, n = {}) {
  return !e || !e.isValid() ? "" : e.format(
    n.outputFormat ?? $o(t, n.showSeconds)
  );
}
function Mg(e, t, n = {}) {
  if (e.trim() === "")
    return "";
  const r = Je(e, t, n);
  return r ? To(r, t, n) : e;
}
function rc(e, t, n = {}) {
  if (e == null || e === "")
    return "";
  const r = Je(e, t, n);
  return r ? r.format(
    n.displayFormat ?? pi(
      t,
      n.showSeconds,
      n.hourFormat
    )
  ) : e;
}
function Og(e) {
  const t = e.startOf("month").startOf("week"), n = [];
  let r = t;
  for (let o = 0; o < 6; o++) {
    const i = [];
    for (let s = 0; s < 7; s++)
      i.push(r), r = r.add(1, "day");
    n.push(i);
  }
  return n;
}
function oc(e, t, n) {
  return !!(t && e.isBefore(t, "day") || n && e.isAfter(n, "day"));
}
function Ig(e, t, n) {
  return !!(t && e.isBefore(t) || n && e.isAfter(n));
}
function Dg({
  mode: e,
  value: t,
  outputFormat: n,
  displayFormat: r,
  min: o,
  max: i,
  showSeconds: s,
  hourFormat: l,
  seedText: a,
  onCommit: c,
  dayRefs: u
}) {
  const d = { outputFormat: n, displayFormat: r, showSeconds: s, hourFormat: l }, p = l !== "24h", f = e === "date" || e === "datetime", v = e === "time" || e === "datetime", w = Je(a ?? t, e, d), [m, _] = K(w), [b, S] = K(
    a ?? rc(t, e, d)
  ), [E, M] = K(
    w ?? at().startOf("month")
  ), [I, O] = K(!0), [x, g] = K("days"), y = Je(o, e, d), C = Je(i, e, d);
  function R(W) {
    return W.format(
      r ?? pi(e, s, l)
    );
  }
  function L() {
    const W = b.trim();
    if (W === "") {
      c("");
      return;
    }
    const Q = Je(W, e, d);
    c(Q ? To(Q, e, d) : W);
  }
  const D = U(() => {
  });
  D.current = L;
  function k(W, { commit: Q }) {
    _(W), M(W.startOf("month")), S(R(W)), Q && c(To(W, e, d));
  }
  function F(W) {
    const Q = W.target.value;
    S(Q);
    const j = Je(Q, e, d);
    j && (_(j), M(j.startOf("month")));
  }
  function N(W) {
    var j, J;
    const Q = W.format("YYYY-MM-DD");
    (J = (j = u.current) == null ? void 0 : j[Q]) == null || J.focus();
  }
  function P(W) {
    if (W.key === "Enter")
      W.preventDefault(), W.stopPropagation(), L();
    else if (W.key === "Escape" && I)
      W.preventDefault(), W.stopPropagation(), O(!1);
    else if (W.key === "ArrowDown" && f) {
      W.preventDefault(), O(!0);
      const Q = m ?? at();
      M(Q.startOf("month")), requestAnimationFrame(() => N(Q));
    }
  }
  function A(W) {
    if (oc(W, y, C)) return;
    const Q = m ?? at().startOf("day"), j = W.hour(Q.hour()).minute(Q.minute()).second(Q.second());
    k(j, { commit: e === "date" });
  }
  function H(W, Q) {
    let j = null;
    switch (W.key) {
      case "ArrowLeft":
        j = Q.subtract(1, "day");
        break;
      case "ArrowRight":
        j = Q.add(1, "day");
        break;
      case "ArrowUp":
        j = Q.subtract(1, "week");
        break;
      case "ArrowDown":
        j = Q.add(1, "week");
        break;
      case "PageUp":
        j = Q.subtract(1, "month");
        break;
      case "PageDown":
        j = Q.add(1, "month");
        break;
      case "Enter":
      case " ":
        W.preventDefault(), W.stopPropagation(), A(Q);
        return;
      default:
        return;
    }
    W.preventDefault(), W.stopPropagation(), M(j.startOf("month")), requestAnimationFrame(() => N(j));
  }
  function V(W, Q) {
    const j = Number(Q);
    if (Number.isNaN(j)) return;
    const oe = (m ?? at().startOf("day"))[W](j);
    _(oe), S(R(oe));
  }
  const $ = (m == null ? void 0 : m.hour()) ?? 0, T = $ >= 12 ? "PM" : "AM", q = p ? $ % 12 || 12 : $;
  function X(W) {
    const Q = Number(W);
    if (Number.isNaN(Q)) return;
    const j = m ?? at().startOf("day");
    let J = Q;
    if (p) {
      const _e = (Q % 12 + 12) % 12;
      J = T === "PM" ? _e + 12 : _e;
    }
    const oe = j.hour(J);
    _(oe), S(R(oe));
  }
  function ce(W) {
    if (W === T) return;
    const Q = m ?? at().startOf("day"), j = Q.hour() % 12, J = Q.hour(W === "PM" ? j + 12 : j);
    _(J), S(R(J));
  }
  function ie() {
    M(x === "days" ? E.subtract(1, "month") : x === "months" ? E.subtract(1, "year") : E.subtract(10, "year"));
  }
  function z() {
    M(x === "days" ? E.add(1, "month") : x === "months" ? E.add(1, "year") : E.add(10, "year"));
  }
  function G() {
    g(x === "days" ? "months" : "years");
  }
  function re(W) {
    M(E.month(W)), g("days");
  }
  function Y(W) {
    M(E.year(W)), g("months");
  }
  return {
    // state
    open: I,
    setOpen: O,
    text: b,
    draft: m,
    viewMonth: E,
    view: x,
    minBound: y,
    maxBound: C,
    // derived
    is12h: p,
    hasCalendar: f,
    hasTime: v,
    meridiem: T,
    hourFieldValue: q,
    commitTextRef: D,
    // trigger handlers
    handleInput: F,
    handleInputKeyDown: P,
    commitText: L,
    // calendar handlers
    handlePrev: ie,
    handleNext: z,
    handleTitleClick: G,
    selectDay: A,
    selectMonth: re,
    selectYear: Y,
    handleGridKeyDown: H,
    // time handlers
    setHour: X,
    setTimePart: V,
    setMeridiem: ce
  };
}
function $r(e) {
  return e.type === "date" || e.type === "datetime" || e.type === "time";
}
const Ag = [
  "addRows",
  "removeRows",
  "editRows",
  "downloadCsv",
  "search",
  "resetState",
  "backToPreviousStep",
  "undoRedo"
], Fg = (e) => e == null, ic = (e) => e.rows.filter((t) => Object.keys(t).length > 0);
function Pg(e, t) {
  return e.flatMap((n) => {
    if (n.maxRows == null)
      return [];
    const r = t.find((i) => i.sheetId === n.id), o = r != null ? ic(r).length : 0;
    return [
      {
        sheetId: n.id,
        label: n.label,
        count: o,
        maxRows: n.maxRows,
        exceeded: o > n.maxRows
      }
    ];
  });
}
function $t(e) {
  return Fg(e) ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : !1;
}
const $s = (e) => [...new Set(e)];
function Wt(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function yn(e) {
  if (e == null)
    return null;
  const t = ["_", " ", ".", "-", "/"];
  return e.toString().toLowerCase().replace(
    new RegExp(t.map((n) => `\\${n}`).join("|"), "g"),
    ""
  );
}
function kg(e, t) {
  if (e == null)
    return "";
  let n = String(e);
  return n = n.replace(/"/g, '""'), (n.includes('"') || n.includes(t) || /[\n\r]/.test(n)) && (n = `"${n}"`), n;
}
function sc(e, t) {
  return e.map(
    (n) => n.map((r) => kg(r, t)).join(t)
  ).join(`
`);
}
function mi(e, t, n, r) {
  const o = e.columns.map(
    (l) => r === "label" ? l.label : l.id
  ), i = t.map(
    (l) => e.columns.map((a) => {
      const c = l[a.id];
      return r === "value" || c == null ? Array.isArray(c) ? c.join(", ") : c : cc(
        e,
        a,
        c,
        n
      );
    })
  ), s = sc([o, ...i], qm);
  return new Blob([s], { type: "text/csv" });
}
function lc(e, t, n, r) {
  const o = mi(
    e,
    t,
    n,
    r
  ), i = URL.createObjectURL(o), s = document.createElement("a");
  s.href = i, s.download = `${e.label}.csv`, s.click(), URL.revokeObjectURL(i);
}
function ac(e, t) {
  const { sheetId: n, sheetColumnId: r } = e.typeArguments;
  return t[n][r] ?? {};
}
function Mo(e, t) {
  return Array.isArray(t) ? t.map((n) => e[n] ?? n).join(", ") : typeof t != "string" ? t : e[t] ?? t;
}
function cc(e, t, n, r) {
  var o, i, s;
  if (t.type === "enum")
    return Mo(
      ((o = r[e.id]) == null ? void 0 : o[t.id]) ?? {},
      n
    );
  if (t.type === "reference" && n != null)
    return Mo(
      ac(t, r),
      n
    );
  if (t.type === "boolean") {
    if (n === !0)
      return ((i = t.typeArguments) == null ? void 0 : i.trueLabel) ?? Xa;
    if (n === !1)
      return ((s = t.typeArguments) == null ? void 0 : s.falseLabel) ?? Ja;
  }
  return $r(t) && typeof n == "string" ? rc(
    n,
    t.type,
    t.typeArguments
  ) : n;
}
function gi(e) {
  return e.map((t) => ({ ...t, rows: ic(t) }));
}
const Ts = 4, Bn = 8;
function Ng({
  open: e,
  inputRef: t,
  panelRef: n,
  onScrollAway: r
}) {
  const [o, i] = K({
    top: 0,
    left: 0
  });
  return Ge(() => {
    if (!e) return;
    const s = () => {
      const l = t.current, a = n.current;
      if (!l || !a) return;
      const c = l.getBoundingClientRect(), u = window.innerHeight, d = window.innerWidth;
      if (c.bottom <= 0 || c.top >= u || c.right <= 0 || c.left >= d) {
        r();
        return;
      }
      const f = a.offsetHeight, v = a.offsetWidth, w = u - c.bottom, _ = w < f && c.top > w ? c.top - f - Ts : c.bottom + Ts, b = Wt(
        _,
        Bn,
        u - f - Bn
      ), S = Wt(
        c.left,
        Bn,
        d - v - Bn
      );
      i({ top: b + window.scrollY, left: S + window.scrollX });
    };
    return s(), window.addEventListener("scroll", s, !0), window.addEventListener("resize", s), () => {
      window.removeEventListener("scroll", s, !0), window.removeEventListener("resize", s);
    };
  }, [e]), o;
}
const Lg = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
function Vg({
  view: e,
  viewMonth: t,
  draft: n,
  minBound: r,
  maxBound: o,
  dayRefs: i,
  onPrev: s,
  onNext: l,
  onTitleClick: a,
  onSelectDay: c,
  onSelectMonth: u,
  onSelectYear: d,
  onDayKeyDown: p
}) {
  const { t: f } = be(), v = Math.floor(t.year() / 10) * 10, w = Og(t), m = at(), _ = n ?? t.startOf("month"), b = e === "days" ? t.format("MMMM YYYY") : e === "months" ? t.format("YYYY") : `${v} - ${v + 9}`;
  return /* @__PURE__ */ h("div", { className: "hc:w-56", children: [
    /* @__PURE__ */ h("div", { className: "hc:mb-2 hc:flex hc:items-center hc:justify-between", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-label": f("components.datePicker.previous"),
          onMouseDown: (S) => S.preventDefault(),
          onClick: s,
          className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:hover:bg-hello-csv-muted hc:cursor-pointer hc:rounded hc:p-1",
          children: /* @__PURE__ */ h(cg, { "aria-hidden": "true", className: "hc:size-5" })
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-live": "polite",
          onMouseDown: (S) => S.preventDefault(),
          onClick: a,
          className: "hc:text-hello-csv-text hc:hover:bg-hello-csv-muted hc:cursor-pointer hc:rounded hc:px-2 hc:py-1 hc:font-semibold",
          children: b
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-label": f("components.datePicker.next"),
          onMouseDown: (S) => S.preventDefault(),
          onClick: l,
          className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:hover:bg-hello-csv-muted hc:cursor-pointer hc:rounded hc:p-1",
          children: /* @__PURE__ */ h(dg, { "aria-hidden": "true", className: "hc:size-5" })
        }
      )
    ] }),
    e === "days" && /* @__PURE__ */ h("div", { role: "grid", "aria-label": f("components.datePicker.calendarLabel"), children: [
      /* @__PURE__ */ h("div", { role: "row", className: "hc:mb-1 hc:grid hc:grid-cols-7", children: Lg.map((S) => /* @__PURE__ */ h(
        "div",
        {
          role: "columnheader",
          className: "hc:text-hello-csv-text-subtle hc:flex hc:h-8 hc:w-8 hc:items-center hc:justify-center hc:text-xs hc:font-medium",
          children: f(`components.datePicker.weekdays.${S}`)
        },
        S
      )) }),
      w.map((S) => /* @__PURE__ */ h(
        "div",
        {
          role: "row",
          className: "hc:grid hc:grid-cols-7",
          children: S.map((E) => {
            const M = E.format("YYYY-MM-DD"), I = n != null && E.isSame(n, "day"), O = E.isSame(m, "day"), x = !E.isSame(t, "month"), g = oc(E, r, o), y = E.isSame(_, "day");
            return /* @__PURE__ */ h("div", { role: "gridcell", children: /* @__PURE__ */ h(
              "button",
              {
                type: "button",
                ref: (C) => {
                  i.current && (i.current[M] = C);
                },
                tabIndex: y ? 0 : -1,
                disabled: g,
                "aria-label": E.format("dddd, MMMM D, YYYY"),
                "aria-selected": I,
                "aria-current": O ? "date" : void 0,
                onClick: () => c(E),
                onKeyDown: (C) => p(C, E),
                className: `hc:flex hc:h-8 hc:w-8 hc:items-center hc:justify-center hc:rounded hc:text-sm ${I ? "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast hc:cursor-pointer" : g ? "hc:text-hello-csv-text-subtle hc:cursor-not-allowed hc:opacity-50" : x ? "hc:text-hello-csv-text-subtle hc:hover:bg-hello-csv-muted hc:cursor-pointer" : "hc:text-hello-csv-text hc:hover:bg-hello-csv-muted hc:cursor-pointer"} ${O && !I ? "hc:ring-hello-csv-primary hc:ring-1" : ""}`,
                children: E.date()
              }
            ) }, M);
          })
        },
        S[0].format("YYYY-MM-DD")
      ))
    ] }),
    e === "months" && /* @__PURE__ */ h("div", { className: "hc:grid hc:grid-cols-3 hc:gap-1", children: Array.from({ length: 12 }, (S, E) => {
      const M = E === t.month();
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onMouseDown: (I) => I.preventDefault(),
          onClick: () => u(E),
          className: `hc:cursor-pointer hc:rounded hc:px-2 hc:py-2 hc:text-sm ${M ? "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast" : "hc:text-hello-csv-text hc:hover:bg-hello-csv-muted"}`,
          children: at().month(E).format("MMM")
        },
        E
      );
    }) }),
    e === "years" && /* @__PURE__ */ h("div", { className: "hc:grid hc:grid-cols-3 hc:gap-1", children: Array.from({ length: 12 }, (S, E) => {
      const M = v - 1 + E, I = M === t.year(), O = M < v || M > v + 9;
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onMouseDown: (x) => x.preventDefault(),
          onClick: () => d(M),
          className: `hc:cursor-pointer hc:rounded hc:px-2 hc:py-2 hc:text-sm ${I ? "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast" : O ? "hc:text-hello-csv-text-subtle hc:hover:bg-hello-csv-muted" : "hc:text-hello-csv-text hc:hover:bg-hello-csv-muted"}`,
          children: M
        },
        M
      );
    }) })
  ] });
}
function Hg({
  draft: e,
  is12h: t,
  showSeconds: n,
  hasCalendar: r,
  meridiem: o,
  hourFieldValue: i,
  onHourChange: s,
  onPartChange: l,
  onMeridiem: a
}) {
  const { t: c } = be();
  return /* @__PURE__ */ h(
    "div",
    {
      className: `hc:flex hc:items-end hc:gap-2 ${r ? "hc:border-hello-csv-border hc:mt-3 hc:border-t hc:pt-3" : ""}`,
      children: [
        /* @__PURE__ */ h(
          Ur,
          {
            label: c("components.datePicker.hours"),
            min: t ? 1 : 0,
            max: t ? 12 : 23,
            value: i,
            onChange: s
          }
        ),
        /* @__PURE__ */ h("span", { className: "hc:text-hello-csv-text hc:pb-1.5", children: ":" }),
        /* @__PURE__ */ h(
          Ur,
          {
            label: c("components.datePicker.minutes"),
            max: 59,
            value: (e == null ? void 0 : e.minute()) ?? 0,
            onChange: (u) => l("minute", u)
          }
        ),
        n && /* @__PURE__ */ h(pe, { children: [
          /* @__PURE__ */ h("span", { className: "hc:text-hello-csv-text hc:pb-1.5", children: ":" }),
          /* @__PURE__ */ h(
            Ur,
            {
              label: c("components.datePicker.seconds"),
              max: 59,
              value: (e == null ? void 0 : e.second()) ?? 0,
              onChange: (u) => l("second", u)
            }
          )
        ] }),
        t && /* @__PURE__ */ h("div", { className: "hc:ring-hello-csv-border-strong hc:ml-1 hc:flex hc:overflow-hidden hc:rounded-md hc:ring-1", children: ["AM", "PM"].map((u, d) => /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            "aria-pressed": o === u,
            onMouseDown: (p) => p.preventDefault(),
            onClick: () => a(u),
            className: `hc:cursor-pointer hc:px-2 hc:py-1 hc:text-sm ${d === 1 ? "hc:border-hello-csv-border-strong hc:border-l" : ""} ${o === u ? "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast" : "hc:text-hello-csv-text hc:hover:bg-hello-csv-muted"}`,
            children: c(`components.datePicker.${u === "AM" ? "am" : "pm"}`)
          },
          u
        )) })
      ]
    }
  );
}
function Ur({ label: e, value: t, max: n, min: r = 0, onChange: o }) {
  return /* @__PURE__ */ h("label", { className: "hc:flex hc:flex-col hc:text-xs", children: [
    /* @__PURE__ */ h("span", { className: "hc:text-hello-csv-text-subtle hc:mb-1", children: e }),
    /* @__PURE__ */ h(
      "input",
      {
        ...Rr,
        type: "number",
        min: r,
        max: n,
        "aria-label": e,
        value: String(t).padStart(2, "0"),
        onInput: (i) => o(i.target.value),
        className: "hc:focus:outline-hello-csv-primary hc:bg-hello-csv-surface hc:text-hello-csv-text hc:outline-hello-csv-border-strong hc:w-14 hc:rounded-md hc:px-2 hc:py-1 hc:text-center hc:text-sm hc:outline-1 hc:-outline-offset-1 hc:focus:outline-2 hc:focus:-outline-offset-2"
      }
    )
  ] });
}
const zg = "hc:focus:outline-hello-csv-primary hc:bg-hello-csv-surface hc:text-hello-csv-text hc:outline-hello-csv-border-strong hc:placeholder:text-hello-csv-text-subtle hc:block hc:w-full hc:rounded-md hc:py-1.5 hc:pr-10 hc:pl-3 hc:text-base hc:outline-1 hc:-outline-offset-1 hc:focus:outline-2 hc:focus:-outline-offset-2 hc:sm:text-sm/6";
function Bg({
  value: e,
  mode: t,
  outputFormat: n,
  displayFormat: r,
  min: o,
  max: i,
  showSeconds: s = !1,
  hourFormat: l = "12h",
  onCommit: a,
  seedText: c,
  ...u
}) {
  const { t: d } = be(), p = U(null), f = U(null), v = U(null), w = U({}), m = Dg({
    value: e,
    mode: t,
    outputFormat: n,
    displayFormat: r,
    min: o,
    max: i,
    showSeconds: s,
    hourFormat: l,
    onCommit: a,
    seedText: c,
    dayRefs: w
  }), { open: _, setOpen: b, hasCalendar: S, hasTime: E, commitTextRef: M } = m, I = Ng({
    open: _,
    inputRef: f,
    panelRef: v,
    onScrollAway: () => M.current()
  });
  return se(() => {
    var x, g, y;
    (x = f.current) == null || x.focus();
    const O = ((g = f.current) == null ? void 0 : g.value.length) ?? 0;
    (y = f.current) == null || y.setSelectionRange(O, O);
  }, []), se(() => {
    const O = (g) => {
      var y, C;
      return !!g && (!!((y = p.current) != null && y.contains(g)) || !!((C = v.current) != null && C.contains(g)));
    }, x = (g) => {
      O(g.target) && (O(g.relatedTarget) || M.current());
    };
    return document.addEventListener("focusout", x), () => document.removeEventListener("focusout", x);
  }, [M]), /* @__PURE__ */ h("div", { ref: p, className: "hc:relative hc:w-full", children: [
    /* @__PURE__ */ h("div", { className: "hc:relative", children: [
      /* @__PURE__ */ h(
        "input",
        {
          ...Rr,
          ref: f,
          "aria-label": u["aria-label"],
          type: "text",
          className: zg,
          value: m.text,
          onInput: m.handleInput,
          onKeyDown: m.handleInputKeyDown
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-label": d("components.datePicker.pickerLabel"),
          "aria-expanded": _,
          onClick: () => b((O) => !O),
          className: "hc:text-hello-csv-text-muted hc:hover:text-hello-csv-text hc:absolute hc:inset-y-0 hc:right-0 hc:flex hc:cursor-pointer hc:items-center hc:pr-2 hc:outline-hidden",
          children: E && !S ? /* @__PURE__ */ h(vg, { "aria-hidden": "true", className: "hc:size-5 hc:sm:size-4" }) : /* @__PURE__ */ h(
            rg,
            {
              "aria-hidden": "true",
              className: "hc:size-5 hc:sm:size-4"
            }
          )
        }
      )
    ] }),
    _ && Qt(
      // Portaled out of the grid so the popover escapes the scroll
      // container's overflow clipping and the editing cell's stacking
      // context. The wrapper carries ROOT_CLASS (`hello-csv`) because the
      // library's Tailwind utilities are scoped under it — without a
      // `.hello-csv` ancestor the panel would render unstyled (the theme
      // CSS variables live on <html>, so those resolve regardless). This
      // mirrors how Root.tsx styles the headlessui portal root.
      /* @__PURE__ */ h("div", { className: lr, children: /* @__PURE__ */ h(
        "div",
        {
          ref: v,
          [Ya]: "",
          onMouseDown: (O) => {
            O.target.closest("input, button, select, textarea") || O.preventDefault();
          },
          onKeyDown: (O) => {
            var x;
            O.key === "Escape" && (O.stopPropagation(), b(!1), (x = f.current) == null || x.focus());
          },
          style: { position: "absolute", top: I.top, left: I.left },
          className: "hc:bg-hello-csv-surface-raised hc:ring-hello-csv-border hc:z-99 hc:w-max hc:rounded-md hc:p-3 hc:text-base hc:ring-1 hc:shadow-lg hc:focus:outline-hidden hc:sm:text-sm",
          role: "dialog",
          "aria-label": d("components.datePicker.pickerLabel"),
          children: [
            S && /* @__PURE__ */ h(
              Vg,
              {
                view: m.view,
                viewMonth: m.viewMonth,
                draft: m.draft,
                minBound: m.minBound,
                maxBound: m.maxBound,
                dayRefs: w,
                onPrev: m.handlePrev,
                onNext: m.handleNext,
                onTitleClick: m.handleTitleClick,
                onSelectDay: m.selectDay,
                onSelectMonth: m.selectMonth,
                onSelectYear: m.selectYear,
                onDayKeyDown: m.handleGridKeyDown
              }
            ),
            E && /* @__PURE__ */ h(
              Hg,
              {
                draft: m.draft,
                is12h: m.is12h,
                showSeconds: s,
                hasCalendar: S,
                meridiem: m.meridiem,
                hourFieldValue: m.hourFieldValue,
                onHourChange: m.setHour,
                onPartChange: m.setTimePart,
                onMeridiem: m.setMeridiem
              }
            ),
            /* @__PURE__ */ h("div", { className: "hc:mt-3 hc:flex hc:justify-end", children: /* @__PURE__ */ h(Ve, { variant: "primary", onClick: m.commitText, children: d("components.datePicker.done") }) })
          ]
        }
      ) }),
      document.body
    )
  ] });
}
function jg({
  tabs: e,
  activeTab: t,
  onTabChange: n,
  idPrefix: r
}) {
  return /* @__PURE__ */ h("div", { children: [
    /* @__PURE__ */ h("div", { className: "hc:grid hc:grid-cols-1 hc:sm:hidden", children: /* @__PURE__ */ h(
      At,
      {
        options: e,
        value: t,
        onChange: (o) => n(o)
      }
    ) }),
    /* @__PURE__ */ h("div", { className: "hc:hidden hc:sm:block", children: /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border hc:border-b", children: /* @__PURE__ */ h(
      "nav",
      {
        "aria-label": "Tabs",
        className: "hc:-mb-px hc:flex hc:space-x-8",
        role: "tablist",
        children: e.map((o) => /* @__PURE__ */ h(
          "button",
          {
            id: `${r}-tab-${o.value}`,
            role: "tab",
            "aria-selected": o.value === t,
            "aria-current": o.value === t ? "page" : void 0,
            "aria-controls": `${r}-tabpanel-${o.value}`,
            onClick: () => n(o.value),
            className: `${o.value === t ? "hello-csv-tab hello-csv-tab-active" : "hello-csv-tab"} ${o.value === t ? "hc:border-hello-csv-primary hc:text-hello-csv-primary" : "hc:text-hello-csv-text-muted hc:hover:border-hello-csv-border-strong hc:hover:text-hello-csv-text hc:border-transparent"} hc:flex hc:cursor-pointer hc:items-center hc:border-b-2 hc:px-1 hc:py-4 hc:text-sm hc:font-medium hc:whitespace-nowrap`,
            children: [
              o.icon,
              o.label
            ]
          },
          o.label
        ))
      }
    ) }) })
  ] });
}
const Ug = Ct(
  "hc:bg-hello-csv-tooltip-surface hc:text-hello-csv-tooltip-text hc:absolute hc:left-0 hc:z-20 hc:hidden hc:w-max hc:max-w-xs hc:whitespace-normal hc:rounded-md hc:border-l-4 hc:py-2 hc:pr-3 hc:pl-2.5 hc:text-xs hc:shadow-lg hc:group-focus-within:block hc:group-hover:block",
  {
    variants: {
      variant: {
        error: "hc:border-hello-csv-danger",
        info: "hc:border-hello-csv-border-strong"
      },
      placement: {
        bottom: "hc:top-full hc:mt-2",
        top: "hc:bottom-full hc:mb-2"
      }
    },
    defaultVariants: {
      variant: "info",
      placement: "bottom"
    }
  }
), Wg = Ct(
  "hc:group hc:relative hc:h-full hc:w-full",
  {
    variants: {
      withOutline: {
        true: "hc:hover:z-5 hc:focus-within:z-5",
        false: ""
      }
    },
    defaultVariants: {
      withOutline: !1
    }
  }
);
function Gg({
  variant: e,
  children: t,
  tooltipText: n,
  focusable: r = !0,
  placement: o = "bottom"
}) {
  const i = Ug({ variant: e, placement: o }), s = Wg({
    withOutline: !!n
  });
  return /* @__PURE__ */ h(
    "div",
    {
      className: s,
      tabIndex: r ? 0 : void 0,
      children: [
        t,
        n && /* @__PURE__ */ h("span", { className: i, children: [
          /* @__PURE__ */ h("span", { "aria-hidden": "true", className: `hc:absolute hc:left-3 hc:h-2 hc:w-2 hc:rotate-45 hc:bg-hello-csv-tooltip-surface ${o === "top" ? "hc:-bottom-1" : "hc:-top-1"}` }),
          n
        ] })
      ]
    }
  );
}
const qg = Ct(
  "hc:relative hc:inline-flex hc:cursor-pointer hc:items-center hc:px-3 hc:py-2 hc:text-sm hc:font-semibold hc:ring-hello-csv-border-strong hc:ring-1 hc:ring-inset hc:focus:z-10",
  {
    variants: {
      active: {
        true: "",
        false: "hc:bg-hello-csv-surface hc:hover:bg-hello-csv-surface-sunken"
      },
      variant: {
        default: "",
        danger: "hc:text-hello-csv-danger"
      },
      location: {
        left: "hc:rounded-l-md",
        center: "hc:-ml-px",
        right: "hc:rounded-r-md hc:-ml-px "
      }
    },
    compoundVariants: [
      {
        active: !0,
        variant: "default",
        className: "hc:bg-hello-csv-primary hc:text-hello-csv-primary-contrast"
      },
      {
        active: !0,
        variant: "danger",
        className: "hc:bg-hello-csv-danger hc:text-hello-csv-danger-contrast"
      },
      {
        active: !1,
        variant: "default",
        className: "hc:text-hello-csv-text"
      },
      {
        active: !1,
        variant: "danger",
        className: "hc:text-hello-csv-danger"
      }
    ]
  }
);
function Yg({ activeButton: e, buttons: t }) {
  return /* @__PURE__ */ h("span", { className: "hello-csv-button-group hc:isolate hc:inline-flex hc:rounded-md hc:shadow-xs", children: t.map((n, r) => /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      onClick: n.onClick,
      "aria-current": n.value === e,
      className: `${n.value === e ? "hello-csv-button-group-item hello-csv-button-group-item-active" : "hello-csv-button-group-item"} ${qg({
        active: n.value === e,
        variant: n.variant,
        location: r === 0 ? "left" : r === t.length - 1 ? "right" : "center"
      })}`,
      children: n.label
    },
    n.value
  )) });
}
const Tt = 8, jn = 8, gt = 8, Un = -4, Kg = Ct(
  "hc:absolute hc:z-50 hc:w-max hc:max-w-xs hc:whitespace-pre-line hc:rounded-md hc:bg-hello-csv-tooltip-surface hc:px-3 hc:py-2 hc:text-xs hc:text-hello-csv-tooltip-text hc:shadow-lg hc:transition-opacity hc:duration-200",
  {
    variants: {
      visible: {
        true: "hc:opacity-100",
        false: "hc:opacity-0 hc:pointer-events-none"
      },
      hidden: {
        true: "hc:hidden",
        false: ""
      }
    }
  }
);
function Ze({
  tooltipText: e,
  children: t,
  className: n,
  hidden: r
}) {
  const [o, i] = K(!1), [s, l] = K({ top: 0, left: 0 }), [a, c] = K("bottom"), [u, d] = K(0), p = U(null), f = U(null), [v, w] = K(null);
  se(() => {
    const S = document.createElement("div");
    return S.classList.add(lr), document.body.appendChild(S), w(S), () => {
      document.body.removeChild(S);
    };
  }, []);
  const m = () => {
    requestAnimationFrame(() => {
      if (!p.current || !f.current) return;
      const S = p.current.getBoundingClientRect(), E = f.current.getBoundingClientRect(), M = window.innerWidth, I = window.innerHeight, O = I - S.bottom, x = S.top, g = M - S.right;
      let y = "bottom";
      O >= E.height + Tt ? y = "bottom" : x >= E.height + Tt ? y = "top" : g >= E.width + Tt ? y = "right" : y = "left";
      let C = 0, R = 0;
      switch (y) {
        case "bottom":
          C = S.bottom + Tt + window.scrollY, R = S.left + S.width / 2 - E.width / 2 + window.scrollX;
          break;
        case "top":
          C = S.top - E.height - Tt + window.scrollY, R = S.left + S.width / 2 - E.width / 2 + window.scrollX;
          break;
        case "right":
          C = S.top + S.height / 2 - E.height / 2 + window.scrollY, R = S.right + Tt + window.scrollX;
          break;
        case "left":
          C = S.top + S.height / 2 - E.height / 2 + window.scrollY, R = S.left - E.width - Tt + window.scrollX;
          break;
      }
      C = Wt(
        C,
        jn + window.scrollY,
        window.scrollY + I - E.height - jn
      ), R = Wt(
        R,
        jn + window.scrollX,
        window.scrollX + M - E.width - jn
      );
      const L = S.left + S.width / 2 + window.scrollX, D = S.top + S.height / 2 + window.scrollY;
      let k = 0;
      if (y === "top" || y === "bottom") {
        const F = L - R;
        k = Wt(
          F,
          gt,
          E.width - gt
        );
      } else {
        const F = D - C;
        k = Wt(
          F,
          gt,
          E.height - gt
        );
      }
      c(y), l({ top: C, left: R }), d(k), i(!0);
    });
  }, _ = () => i(!1), b = Ie();
  return /* @__PURE__ */ h(
    "div",
    {
      ref: p,
      tabIndex: 0,
      className: `${n ?? ""} hc:relative hc:inline-block`,
      onMouseEnter: m,
      onMouseLeave: _,
      onFocus: m,
      onBlur: _,
      "aria-describedby": b,
      children: [
        t,
        v && Qt(
          /* @__PURE__ */ h(
            "div",
            {
              id: b,
              role: "tooltip",
              "aria-label": e,
              "aria-hidden": !o,
              ref: f,
              className: Kg({ visible: o, hidden: r }),
              style: {
                top: `${s.top}px`,
                left: `${s.left}px`
              },
              children: [
                e,
                /* @__PURE__ */ h(
                  "div",
                  {
                    className: "hc:bg-hello-csv-tooltip-surface hc:absolute hc:h-2 hc:w-2 hc:rotate-45",
                    style: a === "bottom" ? { top: Un, left: u - gt / 2 } : a === "top" ? {
                      bottom: Un,
                      left: u - gt / 2
                    } : a === "left" ? {
                      right: Un,
                      top: u - gt / 2
                    } : {
                      left: Un,
                      top: u - gt / 2
                    }
                  }
                )
              ]
            }
          ),
          v
        )
      ]
    }
  );
}
const Zg = Ct(
  "hc:inline-flex hc:items-center hc:rounded-md hc:px-1.5 hc:py-0.5",
  {
    variants: {
      variant: {
        primary: "hc:bg-hello-csv-primary-extra-light hc:text-xs hc:font-medium",
        success: "hc:bg-hello-csv-success-extra-light hc:text-hello-csv-success hc:text-xs hc:font-medium",
        error: "hc:bg-hello-csv-danger-extra-light hc:text-hello-csv-danger hc:text-xs hc:font-medium"
      }
    },
    defaultVariants: {
      variant: "primary"
    }
  }
);
function vi({ children: e, variant: t }) {
  const n = `hello-csv-badge ${Zg({ variant: t })}`;
  return /* @__PURE__ */ h("div", { className: n, children: e });
}
function Xg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
    clipRule: "evenodd"
  }));
}
const uc = /* @__PURE__ */ fe(Xg);
function Jg({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
    clipRule: "evenodd"
  }));
}
const Qg = /* @__PURE__ */ fe(Jg);
function ev({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
    clipRule: "evenodd"
  }));
}
const Oo = /* @__PURE__ */ fe(ev);
function tv({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
    clipRule: "evenodd"
  }));
}
const nv = /* @__PURE__ */ fe(tv), rv = {
  info: {
    icon: /* @__PURE__ */ h(
      nv,
      {
        className: "hc:text-hello-csv-primary-light hc:size-5",
        "aria-hidden": "true"
      }
    ),
    classes: "hc:bg-hello-csv-primary-extra-light hc:text-hello-csv-primary hc:rounded-md hc:p-4"
  },
  success: {
    icon: /* @__PURE__ */ h(
      uc,
      {
        className: "hc:text-hello-csv-success-light hc:size-5",
        "aria-hidden": "true"
      }
    ),
    classes: "hc:bg-hello-csv-success-extra-light hc:text-hello-csv-success hc:rounded-md hc:p-4"
  },
  error: {
    icon: /* @__PURE__ */ h(
      Oo,
      {
        className: "hc:text-hello-csv-danger-light hc:size-5",
        "aria-hidden": "true"
      }
    ),
    classes: "hc:bg-hello-csv-danger-extra-light hc:text-hello-csv-danger hc:rounded-md hc:p-4"
  },
  warning: {
    icon: /* @__PURE__ */ h(
      Oo,
      {
        className: "hc:text-hello-csv-warning-light hc:size-5",
        "aria-hidden": "true"
      }
    ),
    classes: "hc:bg-hello-csv-warning-extra-light hc:text-hello-csv-warning hc:rounded-md hc:p-4"
  }
};
function wi({
  variant: e = "info",
  header: t,
  description: n
}) {
  const { icon: r, classes: o } = rv[e];
  return /* @__PURE__ */ h("div", { className: `hello-csv-alert hello-csv-alert-${e} ${o}`, children: /* @__PURE__ */ h("div", { className: "hc:flex", children: [
    /* @__PURE__ */ h("div", { className: "hc:mt-1 hc:shrink-0", children: r }),
    /* @__PURE__ */ h("div", { className: "hc:ml-3", children: [
      t && /* @__PURE__ */ h("div", { className: "hc:text-base", children: t }),
      /* @__PURE__ */ h("div", { className: "hc:text-sm", children: n })
    ] })
  ] }) });
}
function dc({ children: e }) {
  return /* @__PURE__ */ h("div", { className: "hc:flex", children: [
    /* @__PURE__ */ h("div", { className: "hc:shrink-0", children: /* @__PURE__ */ h(
      dm,
      {
        "aria-hidden": "true",
        className: "hc:text-hello-csv-danger hc:size-5"
      }
    ) }),
    /* @__PURE__ */ h("div", { className: "hc:ml-3 hc:flex-1 hc:md:flex hc:md:justify-between", children: /* @__PURE__ */ h("p", { className: "hc:text-hello-csv-danger hc:text-sm", children: e }) })
  ] });
}
const ov = Ct(
  "hc:inline-block hc:rounded-full hc:animate-spin hc:border-t-transparent hc:h-4 hc:w-4 hc:border-2",
  {
    variants: {
      color: {
        light: "hc:border-hello-csv-primary-contrast",
        dark: "hc:border-hello-csv-text"
      }
    },
    defaultVariants: {
      color: "dark"
    }
  }
);
function fc({ color: e = "dark" }) {
  return /* @__PURE__ */ h("span", { className: `${ov({ color: e })}` });
}
function hc(e, t) {
  return e.indexOf(t) !== -1;
}
function pc(e, t) {
  const n = {};
  return e.forEach((r) => {
    t(r, n);
  }), n;
}
function mc(e) {
  const t = { ...e };
  return delete t.rowIndex, Object.values(t).length > 0;
}
async function gc(e, t, n) {
  if (e.length === 0) return [];
  const r = Math.max(1, Math.min(t, e.length)), o = new Array(e.length);
  let i = 0;
  async function s() {
    for (; i < e.length; ) {
      const l = i++;
      o[l] = await n(e[l], l);
    }
  }
  return await Promise.all(Array.from({ length: r }, () => s())), o;
}
class mt {
  constructor(t) {
    ye(this, "definition");
    // Empty cells only reach validators that opt in; presence is `required`'s job.
    ye(this, "validatesEmptyValues", !1);
    this.definition = t;
  }
  isValid(t, n) {
    throw new Error("Not Implemented");
  }
}
class iv extends mt {
  isValid(t) {
    if (!$t(t) && typeof t != "boolean")
      return this.definition.error || "validators.boolean";
  }
}
class sv extends mt {
  constructor(n) {
    super(n);
    ye(this, "key");
    ye(this, "validateFn");
    this.key = n.key, this.validateFn = n.validateFn, this.validatesEmptyValues = n.validatesEmptyValues ?? !0;
  }
  isValid(n, r) {
    return this.validateFn(n, r);
  }
}
class lv extends mt {
  constructor(n) {
    super(n);
    ye(this, "dateType");
    ye(this, "typeArguments");
    ye(this, "min");
    ye(this, "max");
    this.dateType = n.dateType, this.typeArguments = {
      outputFormat: n.outputFormat,
      displayFormat: n.displayFormat,
      showSeconds: n.showSeconds
    }, this.min = n.min, this.max = n.max;
  }
  isValid(n) {
    if ($t(n))
      return;
    if (typeof n != "string")
      return this.definition.error || `validators.${this.dateType}`;
    const r = Je(n, this.dateType, this.typeArguments);
    if (!r)
      return this.definition.error || `validators.${this.dateType}`;
    const o = Je(this.min, this.dateType, this.typeArguments), i = Je(this.max, this.dateType, this.typeArguments);
    if (Ig(r, o, i))
      return this.definition.error || "validators.dateOutOfRange";
  }
}
function av(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
}
class Tr extends mt {
  constructor(n) {
    super(n);
    ye(this, "regexp");
    typeof n.regex == "object" ? this.regexp = n.regex : this.regexp = new RegExp(av(n.regex));
  }
  isValid(n) {
    if (!this.regexp.test((n == null ? void 0 : n.toString()) ?? ""))
      return this.definition.error || "validators.regex";
  }
}
class cv extends Tr {
  constructor(t) {
    super({
      ...t,
      regex: /^[A-Z0-9._%+-]+@(?:[A-Z0-9-]+\.)+[A-Z]{2,}$/i
    });
  }
}
class uv extends mt {
  constructor(n) {
    super(n);
    ye(this, "values");
    if (this.values = n.values, !this.values)
      throw new Error("Missing `values` for `includes` validator");
  }
  isValid(n) {
    if (n == null || !this.values.includes(n))
      return this.definition.error || "validators.includes";
  }
}
class dv extends mt {
  isValid(t) {
    if (!Number.isInteger(t))
      return this.definition.error || "validators.integer";
  }
}
class fv extends mt {
  constructor(n) {
    super(n);
    ye(this, "delimiter");
    ye(this, "values");
    if (this.delimiter = n.delimiter || /[,|]/, this.values = n.values, !this.values)
      throw new Error("Missing values for `multi_includes` validator");
  }
  isValid(n) {
    var o;
    if (Array.isArray(n))
      return n.some((i) => !this.values.includes(i)) ? this.definition.error || "validators.multiIncludes" : void 0;
    if ((((o = n == null ? void 0 : n.toString()) == null ? void 0 : o.split(this.delimiter)) ?? []).some((i) => !this.values.includes(i.trim())))
      return this.definition.error || "validators.multiIncludes";
  }
}
class hv extends Tr {
  constructor(t) {
    super({
      ...t,
      regex: /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/
    });
  }
}
class pv extends Tr {
  constructor(t) {
    super({
      ...t,
      regex: /^\d{5}(-\d{4})?$/
    });
  }
}
class mv extends mt {
  constructor(n) {
    super(n);
    ye(this, "when");
    ye(this, "validatesEmptyValues", !0);
    this.when = n.when ?? (() => !0);
  }
  isValid(n, r) {
    if (this.when(r) && $t(n))
      return this.definition.error || "validators.required";
  }
}
class gv extends mt {
  constructor(n) {
    super(n);
    ye(this, "seen");
    ye(this, "caseInsensitive");
    ye(this, "getKey");
    this.caseInsensitive = n.caseInsensitive || !1, this.getKey = n.getKey, this.seen = /* @__PURE__ */ new Set();
  }
  comparableValue(n) {
    if (Array.isArray(n)) {
      const r = [...n].sort();
      return this.caseInsensitive ? JSON.stringify(r.map((o) => o.toLocaleLowerCase())) : JSON.stringify(r);
    }
    return this.caseInsensitive && typeof n == "string" ? n.toLocaleLowerCase() : n;
  }
  isValid(n, r) {
    let o = n;
    if (this.getKey) {
      const s = this.getKey(n, r);
      if (s == null || s === "")
        return;
      o = s;
    }
    const i = this.comparableValue(o);
    if (this.seen.has(i))
      return this.definition.error || "validators.unique";
    this.seen.add(i);
  }
}
function vv(e) {
  const t = {
    regex_matches: Tr,
    required: mv,
    unique: gv,
    includes: uv,
    multi_includes: fv,
    boolean: iv,
    is_integer: dv,
    postal_code: pv,
    phone_number: hv,
    email: cv,
    date: lv,
    custom: sv
  };
  if (!(e.validate in t))
    throw new Error(
      `Missing validator for ${e.validate}. Valid validator options are ${Object.keys(t).join(", ")}`
    );
  const n = t[e.validate];
  return new n(e);
}
function vc(e, t) {
  var o, i, s;
  const n = e.typeArguments, r = t.find(
    (l) => l.sheetId === n.sheetId
  );
  return ((s = (i = (o = r == null ? void 0 : r.rows) == null ? void 0 : o.map((l) => l[n.sheetColumnId])) == null ? void 0 : i.filter((l) => !$t(l))) == null ? void 0 : s.filter((l, a, c) => c.indexOf(l) === a)) ?? [];
}
function yi(e, t, n) {
  return e.find((r) => r.sheetId === t).rows.indexOf(n);
}
function wv(e, t, n, r, o, i, s, l) {
  return ne(() => {
    let c = e.rows;
    switch (n) {
      case "errors":
        c = e.rows.filter(
          (u, d) => r.some((p) => p.rowIndex === d)
        );
        break;
      case "valid":
        c = e.rows.filter(
          (u, d) => !r.some((p) => p.rowIndex === d)
        );
        break;
      case "all":
      default:
        c = e.rows;
    }
    if (o != null && (c = c.filter((u) => {
      const d = yi(t, i.id, u);
      return r.find(
        (f) => f.rowIndex === d && f.columnId === o
      ) != null;
    })), s.trim() !== "") {
      const u = yn(s);
      c = c.filter(
        (d) => i.columns.some((p) => {
          var w;
          const f = d[p.id], { displayValue: v } = wc(
            i,
            p,
            f,
            l
          );
          return (w = yn(v)) == null ? void 0 : w.includes(u);
        })
      );
    }
    return c;
  }, [
    e,
    n,
    r,
    o,
    i,
    t,
    s,
    l
  ]);
}
function bi(e) {
  return e.type === "calculated" ? !0 : !!e.isReadOnly;
}
function yv(e) {
  return Object.fromEntries(
    e.map((t) => [
      t.id,
      Object.fromEntries(
        t.columns.filter((n) => n.type === "enum").map((n) => [
          n.id,
          Object.fromEntries(
            n.typeArguments.values.map(({ label: r, value: o }) => [
              o,
              r
            ])
          )
        ])
      )
    ])
  );
}
function bv(e, t, n, r) {
  const o = Array.isArray(e) ? e : [], i = new Set(t.map((l) => l.value));
  return [...o.filter((l) => !i.has(l)).map((l) => ({
    label: n(String(l)),
    value: l,
    icon: r
  })), ...t];
}
function wc(e, t, n, r) {
  const o = cc(
    e,
    t,
    n,
    r
  ), i = $t(o);
  return { displayValue: i ? " " : o, valueEmpty: i };
}
function Mr(e) {
  if (e.validators && e.validators.length > 0) {
    const t = e.validators.find(
      (n) => n.validate === "required"
    );
    return t != null && t.when == null;
  }
  return !1;
}
function _v(e, t) {
  const n = [];
  if (e.type === "enum") {
    const { values: r, multiple: o, allowOther: i } = e.typeArguments, s = r.map((l) => l.value);
    o ? n.push({
      values: s,
      validate: "multi_includes"
    }) : i || n.push({
      values: s,
      validate: "includes"
    });
  }
  if (e.type === "reference") {
    const r = vc(
      e,
      t
    );
    n.push({
      values: r,
      validate: "includes"
    });
  }
  if (e.type === "boolean" && n.push({ validate: "boolean" }), $r(e)) {
    const { outputFormat: r, displayFormat: o, min: i, max: s, showSeconds: l } = e.typeArguments ?? {};
    n.push({
      validate: "date",
      dateType: e.type,
      outputFormat: r,
      displayFormat: o,
      min: i,
      max: s,
      showSeconds: l
    });
  }
  return n;
}
async function xv(e, t, n, r, o) {
  const i = pc(e.columns, (a, c) => {
    c[a.id] = [], [
      ...(a.validators ?? []).filter(
        (d) => (d.runOn ?? "change") === r
      ),
      ...r === "change" ? _v(a, n) : []
    ].forEach((d) => {
      c[a.id].push(
        vv(d)
      );
    });
  }), s = [];
  return e.columns.forEach((a) => {
    const c = i[a.id];
    c.length !== 0 && t.rows.forEach((u, d) => {
      if (!mc(u))
        return;
      const p = u[a.id], f = $t(p);
      c.forEach((v) => {
        f && !v.validatesEmptyValues || s.push({
          columnId: a.id,
          rowIndex: d,
          value: p,
          row: u,
          validator: v
        });
      });
    });
  }), (await gc(
    s,
    o,
    async (a) => {
      let c;
      try {
        c = await a.validator.isValid(a.value, a.row);
      } catch {
        c = a.validator.definition.error ?? "validators.asyncError";
      }
      return c != null ? {
        sheetId: e.id,
        columnId: a.columnId,
        rowIndex: a.rowIndex,
        message: c
      } : null;
    }
  )).filter(
    (a) => a != null
  );
}
async function Sv(e, t, n = {}) {
  const r = n.phase ?? "change", o = n.concurrency ?? Ga, i = e.map(async (l) => {
    const a = t.find(
      (c) => c.sheetId === l.id
    );
    return a ? await xv(
      l,
      a,
      t,
      r,
      o
    ) : [];
  });
  return (await Promise.all(i)).flat();
}
const Cv = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, yc = Math.pow(2, 53), Ev = -yc;
function Rv(e) {
  if (Cv.test(e)) {
    const t = parseFloat(e);
    return t > Ev && t < yc;
  }
  return !1;
}
function $v(e, t = {}) {
  const n = e.trim().toLowerCase(), r = [
    ...t.trueValues ?? Qm,
    ...t.trueLabel ? [t.trueLabel] : []
  ].map((i) => i.toString().toLowerCase()), o = [
    ...t.falseValues ?? eg,
    ...t.falseLabel ? [t.falseLabel] : []
  ].map((i) => i.toString().toLowerCase());
  return r.includes(n) ? !0 : o.includes(n) ? !1 : e;
}
function Ms(e, t) {
  const n = e.trim(), r = t.find((i) => String(i.value) === n);
  if (r)
    return String(r.value);
  const o = t.find((i) => i.label === n);
  return o ? String(o.value) : n;
}
function _i(e, t) {
  switch (e.type) {
    case "number":
      return t.trim() === "" ? t : Rv(t) ? parseFloat(t) : t;
    case "boolean":
      return $v(t, e.typeArguments);
    case "enum": {
      const n = e.typeArguments.values;
      if (e.typeArguments.multiple) {
        const r = e.typeArguments.delimiter ?? ",";
        return t.split(r).map((o) => o.trim()).filter((o) => o !== "").map((o) => Ms(o, n));
      }
      return t.trim() === "" ? t : Ms(t, n);
    }
    case "date":
    case "datetime":
    case "time":
      return Mg(t, e.type, e.typeArguments);
    default:
      return t;
  }
}
function Tv(e, t) {
  var n, r;
  switch (e.type) {
    case "enum":
      if (e.typeArguments.multiple && Array.isArray(t)) {
        const o = e.typeArguments.delimiter;
        return t.join(typeof o == "string" ? o : ",");
      }
      return t == null ? "" : String(t);
    case "boolean": {
      const o = e.typeArguments ?? {};
      return t === !0 ? ((n = o.trueValues) == null ? void 0 : n[0]) ?? o.trueLabel ?? "true" : t === !1 ? ((r = o.falseValues) == null ? void 0 : r[0]) ?? o.falseLabel ?? "false" : t == null ? "" : String(t);
    }
    default:
      return t == null ? "" : String(t);
  }
}
function Mv(e) {
  return e.type === "enum" && e.typeArguments.multiple ? [] : "";
}
function bc(e, t, n) {
  return t.map((r) => {
    const o = e.find(
      (s) => s.id === r.sheetId
    );
    if (o == null)
      return r;
    const i = r.rows.map((s, l) => {
      const a = { ...s };
      return n(o.columns, a, s, l), a;
    });
    return {
      ...r,
      rows: i
    };
  });
}
function Ov(e, t) {
  return bc(
    e,
    t,
    (n, r, o, i) => {
      n.filter((s) => s.type === "reference").forEach((s) => {
        const l = t.find(
          (a) => a.sheetId === s.typeArguments.sheetId
        );
        if (l != null) {
          const c = l.rows.map(
            (u) => u[s.typeArguments.sheetColumnId]
          )[i];
          r[s.id] = c;
        }
      });
    }
  );
}
function Iv(e, t) {
  return bc(
    e,
    t,
    (n, r, o) => {
      n.filter((i) => i.type === "calculated").forEach((i) => {
        r[i.id] = i.typeArguments.getValue(o);
      });
    }
  );
}
function Dv(e, t) {
  return _i(t, e ?? "");
}
function Av(e, t, n) {
  return e.map((r) => {
    const o = [], i = t.filter(
      (s) => s.sheetId === r.id
    );
    return n.map((s) => {
      const l = {};
      r.columns.forEach((a) => {
        const c = i.find(
          (u) => u.sheetColumnId === a.id
        );
        c != null && (l[c.sheetColumnId] = Dv(
          s[c.csvColumnName],
          a
        ));
      }), o.push(l);
    }), {
      sheetId: r.id,
      rows: o
    };
  });
}
function Fv(e, t, n) {
  const r = n.data, o = Av(e, t, r), i = Iv(
    e,
    o
  );
  return Ov(e, i);
}
function Or(e) {
  return e.type !== "reference" && e.type !== "calculated";
}
function Pv(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((n) => {
    t.has(n.csvColumnName) || t.set(n.csvColumnName, n);
  }), Array.from(t.values());
}
function kv(e, t) {
  const n = [], r = e.columns.filter(Or);
  return t.forEach((o) => {
    const i = yn(o), s = r.find(
      (l) => [l.id, ...l.suggestedMappingKeywords || []].map((a) => yn(a)).includes(i)
    ) ?? r.find(
      (l) => yn(l.label) === i
    );
    s && n.push({
      csvColumnName: o,
      sheetId: e.id,
      sheetColumnId: s.id
    });
  }), n;
}
const Nv = (e, t) => {
  const n = [];
  return e.forEach((r) => {
    const o = kv(r, t);
    n.push(...o);
  }), Pv(n);
};
function Lv(e, t, n) {
  return n == null ? e.filter((o) => o.csvColumnName !== t) : [...e.filter(
    (o) => (o.sheetId !== n.sheetId || o.sheetColumnId !== n.sheetColumnId) && o.csvColumnName !== t
  ), { ...n, csvColumnName: t }];
}
function Vv(e, t) {
  const n = Hv(e, t), r = zv(n);
  return Bv(r);
}
function Hv(e, t) {
  return e.map((n) => n[t]).filter((n) => n != null && n.trim() !== "").slice(0, qa);
}
function zv(e) {
  return [
    ...e,
    ...Array(qa - e.length).fill("")
  ];
}
function Bv(e) {
  const t = [...e];
  let n = t.reduce(
    (r, o) => r + o.length,
    0
  );
  for (; n > Ym && t.length > 1; )
    t.pop(), n = t.reduce(
      (r, o) => r + o.length,
      0
    );
  return t;
}
function jv(e, t) {
  const { t: n } = be();
  return e.flatMap(
    (o) => o.columns.filter((i) => Or(i)).map((i) => ({
      label: `${i.label}${Mr(i) ? " *" : ""}`,
      value: {
        sheetId: o.id,
        sheetColumnId: i.id
      },
      group: t.some(
        (s) => s.sheetId === o.id && s.sheetColumnId === i.id
      ) ? n("mapper.used") : n("mapper.unused")
    }))
  ).sort((o, i) => Uv(o, i, n("mapper.unused")));
}
function Uv(e, t, n) {
  return e.group === n && t.group !== n ? -1 : e.group !== n && t.group === n ? 1 : e.label.localeCompare(t.label);
}
function Wv(e, t) {
  for (const n of e)
    for (const r of n.columns)
      if (Mr(r) && Or(r) && t.find(
        (i) => i.sheetId === n.id && i.sheetColumnId === r.id
      ) == null)
        return !1;
  return !0;
}
function Gv({
  examples: e,
  csvHeader: t,
  column: n
}) {
  const { t: r, tHtml: o } = be();
  return t && /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border-strong hc:bg-hello-csv-surface hc:m-4 hc:rounded-sm hc:border hc:px-4 hc:sm:px-6 hc:lg:px-8", children: [
    (n == null ? void 0 : n.description) && /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border-strong hc:border-b hc:py-4 hc:text-sm", children: [
      /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text hc:font-semibold", children: n.label }),
      /* @__PURE__ */ h("p", { className: "hc:text-hello-csv-text-muted hc:mt-1 hc:whitespace-pre-line", children: n.description })
    ] }),
    /* @__PURE__ */ h("div", { className: "hc:mt-6 hc:flow-root", children: /* @__PURE__ */ h("div", { className: "hc:-mx-4 hc:-my-2 hc:overflow-x-auto hc:sm:-mx-6 hc:lg:-mx-8", children: /* @__PURE__ */ h("div", { className: "hc:inline-block hc:min-w-full hc:py-2 hc:align-middle", children: /* @__PURE__ */ h("table", { className: "hc:divide-hello-csv-border-strong hc:min-w-full hc:divide-y", children: [
      /* @__PURE__ */ h("thead", { children: /* @__PURE__ */ h("tr", { children: /* @__PURE__ */ h(
        "th",
        {
          scope: "col",
          className: "hc:text-hello-csv-text hc:py-3.5 hc:pr-3 hc:pl-4 hc:text-left hc:text-sm hc:font-semibold hc:sm:pl-6 hc:lg:pl-8",
          children: o("mapper.dataPreview", {
            csvHeader: /* @__PURE__ */ h(vi, { children: t })
          })
        }
      ) }) }),
      /* @__PURE__ */ h("tbody", { className: "hc:divide-hello-csv-border-strong hc:divide-y", children: e == null ? void 0 : e.map((i, s) => /* @__PURE__ */ h("tr", { children: /* @__PURE__ */ h("td", { className: "hc:text-hello-csv-text hc:h-12 hc:py-4 hc:pr-3 hc:pl-4 hc:text-sm hc:font-medium hc:sm:pl-6 hc:lg:pl-8", children: i || s === 0 && /* @__PURE__ */ h("span", { className: "hc:text-hello-csv-text-muted hc:italic", children: r("mapper.noData") }) }) }, s)) })
    ] }) }) }) })
  ] });
}
function qv({
  csvHeader: e,
  setMapping: t,
  currentMapping: n,
  mappingSelectionOptions: r,
  onMouseEnter: o
}) {
  var s;
  const i = n == null ? null : ((s = r.find(
    (l) => l.value.sheetId === n.sheetId && l.value.sheetColumnId === n.sheetColumnId
  )) == null ? void 0 : s.value) ?? null;
  return /* @__PURE__ */ h(
    "div",
    {
      className: "hc:hover:bg-hello-csv-muted hc:rounded-sm",
      onMouseEnter: o,
      children: /* @__PURE__ */ h("div", { className: "hc:flex hc:items-center hc:py-2.5", children: [
        /* @__PURE__ */ h("div", { className: "hc:mx-2.5 hc:flex hc:flex-1 hc:justify-between", children: [
          /* @__PURE__ */ h("div", { children: /* @__PURE__ */ h(vi, { children: e.slice(0, 30) }) }),
          /* @__PURE__ */ h("div", { className: "hc:mx-5", children: /* @__PURE__ */ h(Bp, { className: "hc:h-4 hc:w-4" }) })
        ] }),
        /* @__PURE__ */ h("div", { className: "hc:mx-2.5 hc:flex-1", children: /* @__PURE__ */ h(
          At,
          {
            "aria-label": `column mapping for ${e}`,
            searchable: !0,
            clearable: !0,
            compareFunction: (l, a) => l == null || a == null ? !1 : l.sheetColumnId === a.sheetColumnId && l.sheetId === a.sheetId,
            value: i,
            options: r,
            onChange: (l) => t(l)
          }
        ) })
      ] })
    }
  );
}
const _c = "HelloCSV", xc = 1, ut = "state";
async function Yv(e, t) {
  return new Promise((n, r) => {
    const o = Cc(e, t), i = indexedDB.open(_c, xc);
    i.onerror = () => r(i.error), i.onsuccess = () => {
      const c = i.result.transaction(ut, "readonly").objectStore(ut).get(o);
      c.onerror = () => n(null), c.onsuccess = () => {
        try {
          const u = c.result;
          u.sheetDefinitions = e, n(u);
        } catch {
          n(null);
        }
      };
    }, i.onupgradeneeded = (s) => {
      const l = s.target.result;
      l.objectStoreNames.contains(ut) && l.deleteObjectStore(ut), l.createObjectStore(ut);
    };
  });
}
async function Sc(e, t) {
  return new Promise((n, r) => {
    const o = Cc(e.sheetDefinitions, t), i = { ...e };
    delete i.sheetDefinitions;
    const s = indexedDB.open(_c, xc);
    s.onerror = () => r(s.error), s.onsuccess = () => {
      const u = s.result.transaction(ut, "readwrite").objectStore(ut).put(i, o);
      u.onerror = () => r(u.error), u.onsuccess = () => n();
    }, s.onupgradeneeded = (l) => {
      const a = l.target.result;
      a.objectStoreNames.contains(ut) || a.createObjectStore(ut);
    };
  });
}
function Cc(e, t) {
  const n = t ? `importer-state-${t}` : "importer-state", r = JSON.stringify(e);
  return `${n}-${Kv(r)}`;
}
function Kv(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t = (t << 5) - t + r, t = t & t;
  }
  return t;
}
function Zv(e) {
  const t = {
    required: [],
    optional: []
  };
  return e.forEach((n) => {
    n.columns.filter((r) => Or(r)).forEach((r) => {
      const o = {
        sheetId: n.id,
        columnId: r.id,
        columnLabel: r.label,
        columnDescription: r.description
      };
      Mr(r) ? t.required.push(o) : t.optional.push(o);
    });
  }), t;
}
const Xv = (e) => "." + (e.split(".").pop() ?? "").toLowerCase(), bn = (e) => {
  const t = ["B", "KB", "MB", "GB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r++;
  return `${Math.round(n)} ${t[r]}`;
}, Jv = async (e) => new Promise((t) => {
  const n = new FileReader();
  n.onload = (r) => {
    t(r);
  }, n.readAsArrayBuffer(e);
}), Qv = async (e, t) => {
  const n = t == null ? void 0 : t.find(
    (r) => r.mimeType === e.type
  );
  if (n) {
    const r = await Jv(e), { fileName: o, csvData: i } = await n.convert(
      r,
      e
    ), s = new Blob([i], { type: "text/csv" });
    return new File([s], o, {
      type: "text/csv"
    });
  }
  return e;
};
var Jn = { exports: {} };
/* @license
Papa Parse
v5.5.2
https://github.com/mholt/PapaParse
License: MIT
*/
var e0 = Jn.exports, Os;
function t0() {
  return Os || (Os = 1, function(e, t) {
    ((n, r) => {
      e.exports = r();
    })(e0, function n() {
      var r = typeof self < "u" ? self : typeof window < "u" ? window : r !== void 0 ? r : {}, o, i = !r.document && !!r.postMessage, s = r.IS_PAPA_WORKER || !1, l = {}, a = 0, c = {};
      function u(x) {
        this._handle = null, this._finished = !1, this._completed = !1, this._halted = !1, this._input = null, this._baseIndex = 0, this._partialLine = "", this._rowCount = 0, this._start = 0, this._nextChunk = null, this.isFirstChunk = !0, this._completeResults = { data: [], errors: [], meta: {} }, (function(g) {
          var y = M(g);
          y.chunkSize = parseInt(y.chunkSize), g.step || g.chunk || (y.chunkSize = null), this._handle = new w(y), (this._handle.streamer = this)._config = y;
        }).call(this, x), this.parseChunk = function(g, y) {
          var C = parseInt(this._config.skipFirstNLines) || 0;
          if (this.isFirstChunk && 0 < C) {
            let L = this._config.newline;
            L || (R = this._config.quoteChar || '"', L = this._handle.guessLineEndings(g, R)), g = [...g.split(L).slice(C)].join(L);
          }
          this.isFirstChunk && O(this._config.beforeFirstChunk) && (R = this._config.beforeFirstChunk(g)) !== void 0 && (g = R), this.isFirstChunk = !1, this._halted = !1;
          var C = this._partialLine + g, R = (this._partialLine = "", this._handle.parse(C, this._baseIndex, !this._finished));
          if (!this._handle.paused() && !this._handle.aborted()) {
            if (g = R.meta.cursor, C = (this._finished || (this._partialLine = C.substring(g - this._baseIndex), this._baseIndex = g), R && R.data && (this._rowCount += R.data.length), this._finished || this._config.preview && this._rowCount >= this._config.preview), s) r.postMessage({ results: R, workerId: c.WORKER_ID, finished: C });
            else if (O(this._config.chunk) && !y) {
              if (this._config.chunk(R, this._handle), this._handle.paused() || this._handle.aborted()) return void (this._halted = !0);
              this._completeResults = R = void 0;
            }
            return this._config.step || this._config.chunk || (this._completeResults.data = this._completeResults.data.concat(R.data), this._completeResults.errors = this._completeResults.errors.concat(R.errors), this._completeResults.meta = R.meta), this._completed || !C || !O(this._config.complete) || R && R.meta.aborted || (this._config.complete(this._completeResults, this._input), this._completed = !0), C || R && R.meta.paused || this._nextChunk(), R;
          }
          this._halted = !0;
        }, this._sendError = function(g) {
          O(this._config.error) ? this._config.error(g) : s && this._config.error && r.postMessage({ workerId: c.WORKER_ID, error: g, finished: !1 });
        };
      }
      function d(x) {
        var g;
        (x = x || {}).chunkSize || (x.chunkSize = c.RemoteChunkSize), u.call(this, x), this._nextChunk = i ? function() {
          this._readChunk(), this._chunkLoaded();
        } : function() {
          this._readChunk();
        }, this.stream = function(y) {
          this._input = y, this._nextChunk();
        }, this._readChunk = function() {
          if (this._finished) this._chunkLoaded();
          else {
            if (g = new XMLHttpRequest(), this._config.withCredentials && (g.withCredentials = this._config.withCredentials), i || (g.onload = I(this._chunkLoaded, this), g.onerror = I(this._chunkError, this)), g.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !i), this._config.downloadRequestHeaders) {
              var y, C = this._config.downloadRequestHeaders;
              for (y in C) g.setRequestHeader(y, C[y]);
            }
            var R;
            this._config.chunkSize && (R = this._start + this._config.chunkSize - 1, g.setRequestHeader("Range", "bytes=" + this._start + "-" + R));
            try {
              g.send(this._config.downloadRequestBody);
            } catch (L) {
              this._chunkError(L.message);
            }
            i && g.status === 0 && this._chunkError();
          }
        }, this._chunkLoaded = function() {
          g.readyState === 4 && (g.status < 200 || 400 <= g.status ? this._chunkError() : (this._start += this._config.chunkSize || g.responseText.length, this._finished = !this._config.chunkSize || this._start >= ((y) => (y = y.getResponseHeader("Content-Range")) !== null ? parseInt(y.substring(y.lastIndexOf("/") + 1)) : -1)(g), this.parseChunk(g.responseText)));
        }, this._chunkError = function(y) {
          y = g.statusText || y, this._sendError(new Error(y));
        };
      }
      function p(x) {
        (x = x || {}).chunkSize || (x.chunkSize = c.LocalChunkSize), u.call(this, x);
        var g, y, C = typeof FileReader < "u";
        this.stream = function(R) {
          this._input = R, y = R.slice || R.webkitSlice || R.mozSlice, C ? ((g = new FileReader()).onload = I(this._chunkLoaded, this), g.onerror = I(this._chunkError, this)) : g = new FileReaderSync(), this._nextChunk();
        }, this._nextChunk = function() {
          this._finished || this._config.preview && !(this._rowCount < this._config.preview) || this._readChunk();
        }, this._readChunk = function() {
          var R = this._input, L = (this._config.chunkSize && (L = Math.min(this._start + this._config.chunkSize, this._input.size), R = y.call(R, this._start, L)), g.readAsText(R, this._config.encoding));
          C || this._chunkLoaded({ target: { result: L } });
        }, this._chunkLoaded = function(R) {
          this._start += this._config.chunkSize, this._finished = !this._config.chunkSize || this._start >= this._input.size, this.parseChunk(R.target.result);
        }, this._chunkError = function() {
          this._sendError(g.error);
        };
      }
      function f(x) {
        var g;
        u.call(this, x = x || {}), this.stream = function(y) {
          return g = y, this._nextChunk();
        }, this._nextChunk = function() {
          var y, C;
          if (!this._finished) return y = this._config.chunkSize, g = y ? (C = g.substring(0, y), g.substring(y)) : (C = g, ""), this._finished = !g, this.parseChunk(C);
        };
      }
      function v(x) {
        u.call(this, x = x || {});
        var g = [], y = !0, C = !1;
        this.pause = function() {
          u.prototype.pause.apply(this, arguments), this._input.pause();
        }, this.resume = function() {
          u.prototype.resume.apply(this, arguments), this._input.resume();
        }, this.stream = function(R) {
          this._input = R, this._input.on("data", this._streamData), this._input.on("end", this._streamEnd), this._input.on("error", this._streamError);
        }, this._checkIsFinished = function() {
          C && g.length === 1 && (this._finished = !0);
        }, this._nextChunk = function() {
          this._checkIsFinished(), g.length ? this.parseChunk(g.shift()) : y = !0;
        }, this._streamData = I(function(R) {
          try {
            g.push(typeof R == "string" ? R : R.toString(this._config.encoding)), y && (y = !1, this._checkIsFinished(), this.parseChunk(g.shift()));
          } catch (L) {
            this._streamError(L);
          }
        }, this), this._streamError = I(function(R) {
          this._streamCleanUp(), this._sendError(R);
        }, this), this._streamEnd = I(function() {
          this._streamCleanUp(), C = !0, this._streamData("");
        }, this), this._streamCleanUp = I(function() {
          this._input.removeListener("data", this._streamData), this._input.removeListener("end", this._streamEnd), this._input.removeListener("error", this._streamError);
        }, this);
      }
      function w(x) {
        var g, y, C, R, L = Math.pow(2, 53), D = -L, k = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, F = /^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/, N = this, P = 0, A = 0, H = !1, V = !1, $ = [], T = { data: [], errors: [], meta: {} };
        function q(z) {
          return x.skipEmptyLines === "greedy" ? z.join("").trim() === "" : z.length === 1 && z[0].length === 0;
        }
        function X() {
          if (T && C && (ie("Delimiter", "UndetectableDelimiter", "Unable to auto-detect delimiting character; defaulted to '" + c.DefaultDelimiter + "'"), C = !1), x.skipEmptyLines && (T.data = T.data.filter(function(Y) {
            return !q(Y);
          })), ce()) {
            let Y = function(W, Q) {
              O(x.transformHeader) && (W = x.transformHeader(W, Q)), $.push(W);
            };
            if (T) if (Array.isArray(T.data[0])) {
              for (var z = 0; ce() && z < T.data.length; z++) T.data[z].forEach(Y);
              T.data.splice(0, 1);
            } else T.data.forEach(Y);
          }
          function G(Y, W) {
            for (var Q = x.header ? {} : [], j = 0; j < Y.length; j++) {
              var J = j, oe = Y[j], oe = ((_e, ue) => ((ve) => (x.dynamicTypingFunction && x.dynamicTyping[ve] === void 0 && (x.dynamicTyping[ve] = x.dynamicTypingFunction(ve)), (x.dynamicTyping[ve] || x.dynamicTyping) === !0))(_e) ? ue === "true" || ue === "TRUE" || ue !== "false" && ue !== "FALSE" && (((ve) => {
                if (k.test(ve) && (ve = parseFloat(ve), D < ve && ve < L))
                  return 1;
              })(ue) ? parseFloat(ue) : F.test(ue) ? new Date(ue) : ue === "" ? null : ue) : ue)(J = x.header ? j >= $.length ? "__parsed_extra" : $[j] : J, oe = x.transform ? x.transform(oe, J) : oe);
              J === "__parsed_extra" ? (Q[J] = Q[J] || [], Q[J].push(oe)) : Q[J] = oe;
            }
            return x.header && (j > $.length ? ie("FieldMismatch", "TooManyFields", "Too many fields: expected " + $.length + " fields but parsed " + j, A + W) : j < $.length && ie("FieldMismatch", "TooFewFields", "Too few fields: expected " + $.length + " fields but parsed " + j, A + W)), Q;
          }
          var re;
          T && (x.header || x.dynamicTyping || x.transform) && (re = 1, !T.data.length || Array.isArray(T.data[0]) ? (T.data = T.data.map(G), re = T.data.length) : T.data = G(T.data, 0), x.header && T.meta && (T.meta.fields = $), A += re);
        }
        function ce() {
          return x.header && $.length === 0;
        }
        function ie(z, G, re, Y) {
          z = { type: z, code: G, message: re }, Y !== void 0 && (z.row = Y), T.errors.push(z);
        }
        O(x.step) && (R = x.step, x.step = function(z) {
          T = z, ce() ? X() : (X(), T.data.length !== 0 && (P += z.data.length, x.preview && P > x.preview ? y.abort() : (T.data = T.data[0], R(T, N))));
        }), this.parse = function(z, G, re) {
          var Y = x.quoteChar || '"', Y = (x.newline || (x.newline = this.guessLineEndings(z, Y)), C = !1, x.delimiter ? O(x.delimiter) && (x.delimiter = x.delimiter(z), T.meta.delimiter = x.delimiter) : ((Y = ((W, Q, j, J, oe) => {
            var _e, ue, ve, it;
            oe = oe || [",", "	", "|", ";", c.RECORD_SEP, c.UNIT_SEP];
            for (var zt = 0; zt < oe.length; zt++) {
              for (var qe, ln = oe[zt], $e = 0, Ye = 0, Ee = 0, Pe = (ve = void 0, new _({ comments: J, delimiter: ln, newline: Q, preview: 10 }).parse(W)), st = 0; st < Pe.data.length; st++) j && q(Pe.data[st]) ? Ee++ : (qe = Pe.data[st].length, Ye += qe, ve === void 0 ? ve = qe : 0 < qe && ($e += Math.abs(qe - ve), ve = qe));
              0 < Pe.data.length && (Ye /= Pe.data.length - Ee), (ue === void 0 || $e <= ue) && (it === void 0 || it < Ye) && 1.99 < Ye && (ue = $e, _e = ln, it = Ye);
            }
            return { successful: !!(x.delimiter = _e), bestDelimiter: _e };
          })(z, x.newline, x.skipEmptyLines, x.comments, x.delimitersToGuess)).successful ? x.delimiter = Y.bestDelimiter : (C = !0, x.delimiter = c.DefaultDelimiter), T.meta.delimiter = x.delimiter), M(x));
          return x.preview && x.header && Y.preview++, g = z, y = new _(Y), T = y.parse(g, G, re), X(), H ? { meta: { paused: !0 } } : T || { meta: { paused: !1 } };
        }, this.paused = function() {
          return H;
        }, this.pause = function() {
          H = !0, y.abort(), g = O(x.chunk) ? "" : g.substring(y.getCharIndex());
        }, this.resume = function() {
          N.streamer._halted ? (H = !1, N.streamer.parseChunk(g, !0)) : setTimeout(N.resume, 3);
        }, this.aborted = function() {
          return V;
        }, this.abort = function() {
          V = !0, y.abort(), T.meta.aborted = !0, O(x.complete) && x.complete(T), g = "";
        }, this.guessLineEndings = function(W, Y) {
          W = W.substring(0, 1048576);
          var Y = new RegExp(m(Y) + "([^]*?)" + m(Y), "gm"), re = (W = W.replace(Y, "")).split("\r"), Y = W.split(`
`), W = 1 < Y.length && Y[0].length < re[0].length;
          if (re.length === 1 || W) return `
`;
          for (var Q = 0, j = 0; j < re.length; j++) re[j][0] === `
` && Q++;
          return Q >= re.length / 2 ? `\r
` : "\r";
        };
      }
      function m(x) {
        return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      function _(x) {
        var g = (x = x || {}).delimiter, y = x.newline, C = x.comments, R = x.step, L = x.preview, D = x.fastMode, k = null, F = !1, N = x.quoteChar == null ? '"' : x.quoteChar, P = N;
        if (x.escapeChar !== void 0 && (P = x.escapeChar), (typeof g != "string" || -1 < c.BAD_DELIMITERS.indexOf(g)) && (g = ","), C === g) throw new Error("Comment character same as delimiter");
        C === !0 ? C = "#" : (typeof C != "string" || -1 < c.BAD_DELIMITERS.indexOf(C)) && (C = !1), y !== `
` && y !== "\r" && y !== `\r
` && (y = `
`);
        var A = 0, H = !1;
        this.parse = function(V, $, T) {
          if (typeof V != "string") throw new Error("Input must be a string");
          var q = V.length, X = g.length, ce = y.length, ie = C.length, z = O(R), G = [], re = [], Y = [], W = A = 0;
          if (!V) return $e();
          if (D || D !== !1 && V.indexOf(N) === -1) {
            for (var Q = V.split(y), j = 0; j < Q.length; j++) {
              if (Y = Q[j], A += Y.length, j !== Q.length - 1) A += y.length;
              else if (T) return $e();
              if (!C || Y.substring(0, ie) !== C) {
                if (z) {
                  if (G = [], it(Y.split(g)), Ye(), H) return $e();
                } else it(Y.split(g));
                if (L && L <= j) return G = G.slice(0, L), $e(!0);
              }
            }
            return $e();
          }
          for (var J = V.indexOf(g, A), oe = V.indexOf(y, A), _e = new RegExp(m(P) + m(N), "g"), ue = V.indexOf(N, A); ; ) if (V[A] === N) for (ue = A, A++; ; ) {
            if ((ue = V.indexOf(N, ue + 1)) === -1) return T || re.push({ type: "Quotes", code: "MissingQuotes", message: "Quoted field unterminated", row: G.length, index: A }), qe();
            if (ue === q - 1) return qe(V.substring(A, ue).replace(_e, N));
            if (N === P && V[ue + 1] === P) ue++;
            else if (N === P || ue === 0 || V[ue - 1] !== P) {
              J !== -1 && J < ue + 1 && (J = V.indexOf(g, ue + 1));
              var ve = zt((oe = oe !== -1 && oe < ue + 1 ? V.indexOf(y, ue + 1) : oe) === -1 ? J : Math.min(J, oe));
              if (V.substr(ue + 1 + ve, X) === g) {
                Y.push(V.substring(A, ue).replace(_e, N)), V[A = ue + 1 + ve + X] !== N && (ue = V.indexOf(N, A)), J = V.indexOf(g, A), oe = V.indexOf(y, A);
                break;
              }
              if (ve = zt(oe), V.substring(ue + 1 + ve, ue + 1 + ve + ce) === y) {
                if (Y.push(V.substring(A, ue).replace(_e, N)), ln(ue + 1 + ve + ce), J = V.indexOf(g, A), ue = V.indexOf(N, A), z && (Ye(), H)) return $e();
                if (L && G.length >= L) return $e(!0);
                break;
              }
              re.push({ type: "Quotes", code: "InvalidQuotes", message: "Trailing quote on quoted field is malformed", row: G.length, index: A }), ue++;
            }
          }
          else if (C && Y.length === 0 && V.substring(A, A + ie) === C) {
            if (oe === -1) return $e();
            A = oe + ce, oe = V.indexOf(y, A), J = V.indexOf(g, A);
          } else if (J !== -1 && (J < oe || oe === -1)) Y.push(V.substring(A, J)), A = J + X, J = V.indexOf(g, A);
          else {
            if (oe === -1) break;
            if (Y.push(V.substring(A, oe)), ln(oe + ce), z && (Ye(), H)) return $e();
            if (L && G.length >= L) return $e(!0);
          }
          return qe();
          function it(Ee) {
            G.push(Ee), W = A;
          }
          function zt(Ee) {
            var Pe = 0;
            return Pe = Ee !== -1 && (Ee = V.substring(ue + 1, Ee)) && Ee.trim() === "" ? Ee.length : Pe;
          }
          function qe(Ee) {
            return T || (Ee === void 0 && (Ee = V.substring(A)), Y.push(Ee), A = q, it(Y), z && Ye()), $e();
          }
          function ln(Ee) {
            A = Ee, it(Y), Y = [], oe = V.indexOf(y, A);
          }
          function $e(Ee) {
            if (x.header && !$ && G.length && !F) {
              var Pe = G[0], st = {}, Dr = new Set(Pe);
              let Ei = !1;
              for (let Bt = 0; Bt < Pe.length; Bt++) {
                let Ke = Pe[Bt];
                if (st[Ke = O(x.transformHeader) ? x.transformHeader(Ke, Bt) : Ke]) {
                  let an, Ri = st[Ke];
                  for (; an = Ke + "_" + Ri, Ri++, Dr.has(an); ) ;
                  Dr.add(an), Pe[Bt] = an, st[Ke]++, Ei = !0, (k = k === null ? {} : k)[an] = Ke;
                } else st[Ke] = 1, Pe[Bt] = Ke;
                Dr.add(Ke);
              }
              Ei && console.warn("Duplicate headers found and renamed."), F = !0;
            }
            return { data: G, errors: re, meta: { delimiter: g, linebreak: y, aborted: H, truncated: !!Ee, cursor: W + ($ || 0), renamedHeaders: k } };
          }
          function Ye() {
            R($e()), G = [], re = [];
          }
        }, this.abort = function() {
          H = !0;
        }, this.getCharIndex = function() {
          return A;
        };
      }
      function b(x) {
        var g = x.data, y = l[g.workerId], C = !1;
        if (g.error) y.userError(g.error, g.file);
        else if (g.results && g.results.data) {
          var R = { abort: function() {
            C = !0, S(g.workerId, { data: [], errors: [], meta: { aborted: !0 } });
          }, pause: E, resume: E };
          if (O(y.userStep)) {
            for (var L = 0; L < g.results.data.length && (y.userStep({ data: g.results.data[L], errors: g.results.errors, meta: g.results.meta }, R), !C); L++) ;
            delete g.results;
          } else O(y.userChunk) && (y.userChunk(g.results, R, g.file), delete g.results);
        }
        g.finished && !C && S(g.workerId, g.results);
      }
      function S(x, g) {
        var y = l[x];
        O(y.userComplete) && y.userComplete(g), y.terminate(), delete l[x];
      }
      function E() {
        throw new Error("Not implemented.");
      }
      function M(x) {
        if (typeof x != "object" || x === null) return x;
        var g, y = Array.isArray(x) ? [] : {};
        for (g in x) y[g] = M(x[g]);
        return y;
      }
      function I(x, g) {
        return function() {
          x.apply(g, arguments);
        };
      }
      function O(x) {
        return typeof x == "function";
      }
      return c.parse = function(x, g) {
        var y = (g = g || {}).dynamicTyping || !1;
        if (O(y) && (g.dynamicTypingFunction = y, y = {}), g.dynamicTyping = y, g.transform = !!O(g.transform) && g.transform, !g.worker || !c.WORKERS_SUPPORTED) return y = null, c.NODE_STREAM_INPUT, typeof x == "string" ? (x = ((C) => C.charCodeAt(0) !== 65279 ? C : C.slice(1))(x), y = new (g.download ? d : f)(g)) : x.readable === !0 && O(x.read) && O(x.on) ? y = new v(g) : (r.File && x instanceof File || x instanceof Object) && (y = new p(g)), y.stream(x);
        (y = (() => {
          var C;
          return !!c.WORKERS_SUPPORTED && (C = (() => {
            var R = r.URL || r.webkitURL || null, L = n.toString();
            return c.BLOB_URL || (c.BLOB_URL = R.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ", "(", L, ")();"], { type: "text/javascript" })));
          })(), (C = new r.Worker(C)).onmessage = b, C.id = a++, l[C.id] = C);
        })()).userStep = g.step, y.userChunk = g.chunk, y.userComplete = g.complete, y.userError = g.error, g.step = O(g.step), g.chunk = O(g.chunk), g.complete = O(g.complete), g.error = O(g.error), delete g.worker, y.postMessage({ input: x, config: g, workerId: y.id });
      }, c.unparse = function(x, g) {
        var y = !1, C = !0, R = ",", L = `\r
`, D = '"', k = D + D, F = !1, N = null, P = !1, A = ((() => {
          if (typeof g == "object") {
            if (typeof g.delimiter != "string" || c.BAD_DELIMITERS.filter(function($) {
              return g.delimiter.indexOf($) !== -1;
            }).length || (R = g.delimiter), typeof g.quotes != "boolean" && typeof g.quotes != "function" && !Array.isArray(g.quotes) || (y = g.quotes), typeof g.skipEmptyLines != "boolean" && typeof g.skipEmptyLines != "string" || (F = g.skipEmptyLines), typeof g.newline == "string" && (L = g.newline), typeof g.quoteChar == "string" && (D = g.quoteChar), typeof g.header == "boolean" && (C = g.header), Array.isArray(g.columns)) {
              if (g.columns.length === 0) throw new Error("Option columns is empty");
              N = g.columns;
            }
            g.escapeChar !== void 0 && (k = g.escapeChar + D), g.escapeFormulae instanceof RegExp ? P = g.escapeFormulae : typeof g.escapeFormulae == "boolean" && g.escapeFormulae && (P = /^[=+\-@\t\r].*$/);
          }
        })(), new RegExp(m(D), "g"));
        if (typeof x == "string" && (x = JSON.parse(x)), Array.isArray(x)) {
          if (!x.length || Array.isArray(x[0])) return H(null, x, F);
          if (typeof x[0] == "object") return H(N || Object.keys(x[0]), x, F);
        } else if (typeof x == "object") return typeof x.data == "string" && (x.data = JSON.parse(x.data)), Array.isArray(x.data) && (x.fields || (x.fields = x.meta && x.meta.fields || N), x.fields || (x.fields = Array.isArray(x.data[0]) ? x.fields : typeof x.data[0] == "object" ? Object.keys(x.data[0]) : []), Array.isArray(x.data[0]) || typeof x.data[0] == "object" || (x.data = [x.data])), H(x.fields || [], x.data || [], F);
        throw new Error("Unable to serialize unrecognized input");
        function H($, T, q) {
          var X = "", ce = (typeof $ == "string" && ($ = JSON.parse($)), typeof T == "string" && (T = JSON.parse(T)), Array.isArray($) && 0 < $.length), ie = !Array.isArray(T[0]);
          if (ce && C) {
            for (var z = 0; z < $.length; z++) 0 < z && (X += R), X += V($[z], z);
            0 < T.length && (X += L);
          }
          for (var G = 0; G < T.length; G++) {
            var re = (ce ? $ : T[G]).length, Y = !1, W = ce ? Object.keys(T[G]).length === 0 : T[G].length === 0;
            if (q && !ce && (Y = q === "greedy" ? T[G].join("").trim() === "" : T[G].length === 1 && T[G][0].length === 0), q === "greedy" && ce) {
              for (var Q = [], j = 0; j < re; j++) {
                var J = ie ? $[j] : j;
                Q.push(T[G][J]);
              }
              Y = Q.join("").trim() === "";
            }
            if (!Y) {
              for (var oe = 0; oe < re; oe++) {
                0 < oe && !W && (X += R);
                var _e = ce && ie ? $[oe] : oe;
                X += V(T[G][_e], oe);
              }
              G < T.length - 1 && (!q || 0 < re && !W) && (X += L);
            }
          }
          return X;
        }
        function V($, T) {
          var q, X;
          return $ == null ? "" : $.constructor === Date ? JSON.stringify($).slice(1, 25) : (X = !1, P && typeof $ == "string" && P.test($) && ($ = "'" + $, X = !0), q = $.toString().replace(A, k), (X = X || y === !0 || typeof y == "function" && y($, T) || Array.isArray(y) && y[T] || ((ce, ie) => {
            for (var z = 0; z < ie.length; z++) if (-1 < ce.indexOf(ie[z])) return !0;
            return !1;
          })(q, c.BAD_DELIMITERS) || -1 < q.indexOf(R) || q.charAt(0) === " " || q.charAt(q.length - 1) === " ") ? D + q + D : q);
        }
      }, c.RECORD_SEP = "", c.UNIT_SEP = "", c.BYTE_ORDER_MARK = "\uFEFF", c.BAD_DELIMITERS = ["\r", `
`, '"', c.BYTE_ORDER_MARK], c.WORKERS_SUPPORTED = !i && !!r.Worker, c.NODE_STREAM_INPUT = 1, c.LocalChunkSize = 10485760, c.RemoteChunkSize = 5242880, c.DefaultDelimiter = ",", c.Parser = _, c.ParserHandle = w, c.NetworkStreamer = d, c.FileStreamer = p, c.StringStreamer = f, c.ReadableStreamStreamer = v, r.jQuery && ((o = r.jQuery).fn.parse = function(x) {
        var g = x.config || {}, y = [];
        return this.each(function(L) {
          if (!(o(this).prop("tagName").toUpperCase() === "INPUT" && o(this).attr("type").toLowerCase() === "file" && r.FileReader) || !this.files || this.files.length === 0) return !0;
          for (var D = 0; D < this.files.length; D++) y.push({ file: this.files[D], inputElem: this, instanceConfig: o.extend({}, g) });
        }), C(), this;
        function C() {
          if (y.length === 0) O(x.complete) && x.complete();
          else {
            var L, D, k, F, N = y[0];
            if (O(x.before)) {
              var P = x.before(N.file, N.inputElem);
              if (typeof P == "object") {
                if (P.action === "abort") return L = "AbortError", D = N.file, k = N.inputElem, F = P.reason, void (O(x.error) && x.error({ name: L }, D, k, F));
                if (P.action === "skip") return void R();
                typeof P.config == "object" && (N.instanceConfig = o.extend(N.instanceConfig, P.config));
              } else if (P === "skip") return void R();
            }
            var A = N.instanceConfig.complete;
            N.instanceConfig.complete = function(H) {
              O(A) && A(H, N.file, N.inputElem), R();
            }, c.parse(N.file, N.instanceConfig);
          }
        }
        function R() {
          y.splice(0, 1), C();
        }
      }), s && (r.onmessage = function(x) {
        x = x.data, c.WORKER_ID === void 0 && x && (c.WORKER_ID = x.workerId), typeof x.input == "string" ? r.postMessage({ workerId: c.WORKER_ID, results: c.parse(x.input, x.config), finished: !0 }) : (r.File && x.input instanceof File || x.input instanceof Object) && (x = c.parse(x.input, x.config)) && r.postMessage({ workerId: c.WORKER_ID, results: x, finished: !0 });
      }), (d.prototype = Object.create(u.prototype)).constructor = d, (p.prototype = Object.create(u.prototype)).constructor = p, (f.prototype = Object.create(f.prototype)).constructor = f, (v.prototype = Object.create(u.prototype)).constructor = v, c;
    });
  }(Jn)), Jn.exports;
}
var n0 = t0();
const Ec = /* @__PURE__ */ hi(n0);
async function r0({ file: e }) {
  return new Promise((t, n) => {
    Ec.parse(e, {
      skipEmptyLines: !0,
      header: !0,
      complete: (r) => {
        t(r);
      },
      error: (r) => {
        n(r);
      }
    });
  });
}
function o0(e, t) {
  return e === "" ? [] : Ec.parse(e, {
    delimiter: t,
    header: !1,
    skipEmptyLines: !0
  }).data;
}
class Nn {
  constructor(t) {
    ye(this, "definition");
    this.definition = t;
  }
  async transform(t) {
    const n = await this.parse(t);
    return n ?? t;
  }
  parse(t) {
    throw new Error("Not Implemented");
  }
}
class i0 extends Nn {
  constructor(n) {
    super(n);
    ye(this, "key");
    ye(this, "parse");
    const { key: r, transformFn: o } = n;
    this.key = r, this.parse = o;
  }
}
class s0 extends Nn {
  parse(t) {
    if (typeof t == "string")
      return t.replace(/[^0-9]/g, "");
  }
}
class l0 extends Nn {
  parse(t) {
    if (typeof t == "string" && hc(t, "-"))
      return t.split("-")[0];
  }
}
const Is = [
  ["Arizona", "AZ"],
  ["Alabama", "AL"],
  ["Alaska", "AK"],
  ["Arkansas", "AR"],
  ["California", "CA"],
  ["Colorado", "CO"],
  ["Connecticut", "CT"],
  ["Delaware", "DE"],
  ["Florida", "FL"],
  ["Georgia", "GA"],
  ["Hawaii", "HI"],
  ["Idaho", "ID"],
  ["Illinois", "IL"],
  ["Indiana", "IN"],
  ["Iowa", "IA"],
  ["Kansas", "KS"],
  ["Kentucky", "KY"],
  ["Louisiana", "LA"],
  ["Maine", "ME"],
  ["Maryland", "MD"],
  ["Massachusetts", "MA"],
  ["Michigan", "MI"],
  ["Minnesota", "MN"],
  ["Mississippi", "MS"],
  ["Missouri", "MO"],
  ["Montana", "MT"],
  ["Nebraska", "NE"],
  ["Nevada", "NV"],
  ["New Hampshire", "NH"],
  ["New Jersey", "NJ"],
  ["New Mexico", "NM"],
  ["New York", "NY"],
  ["North Carolina", "NC"],
  ["North Dakota", "ND"],
  ["Ohio", "OH"],
  ["Oklahoma", "OK"],
  ["Oregon", "OR"],
  ["Pennsylvania", "PA"],
  ["Rhode Island", "RI"],
  ["South Carolina", "SC"],
  ["South Dakota", "SD"],
  ["Tennessee", "TN"],
  ["Texas", "TX"],
  ["Utah", "UT"],
  ["Vermont", "VT"],
  ["Virginia", "VA"],
  ["Washington", "WA"],
  ["West Virginia", "WV"],
  ["Wisconsin", "WI"],
  ["Wyoming", "WY"]
];
class a0 extends Nn {
  parse(t) {
    const n = Is.map((r) => r[0].toLowerCase());
    if (typeof t == "string" && hc(n, t.toLowerCase())) {
      const r = n.indexOf(t.toLowerCase());
      return Is[r][1];
    }
  }
}
class c0 extends Nn {
  parse(t) {
    if (typeof t == "string")
      return t.trim();
  }
}
function u0(e) {
  const t = {
    phone_number: s0,
    postal_code: l0,
    state_code: a0,
    strip: c0,
    custom: i0
  };
  if (!(e.transformer in t))
    throw new Error(
      `Missing transformer for ${e.transformer}. Valid transformer options are ${Object.keys(t).join(", ")}`
    );
  const n = t[e.transformer];
  return new n(e);
}
async function d0(e, t, n, r) {
  const o = pc(
    e.columns,
    (a, c) => {
      c[a.id] = new h0(), a.transformers && a.transformers.filter((u) => (u.runOn ?? "change") === n).forEach((u) => {
        c[a.id].push(
          u0(u)
        );
      });
    }
  ), i = [];
  e.columns.forEach((a) => {
    const c = a.id, u = o[c];
    u.steps.length !== 0 && t.rows.forEach((d, p) => {
      if (!mc(d))
        return;
      const f = d[c];
      $t(f) || i.push({ rowIndex: p, columnId: c, value: f, pipeline: u });
    });
  });
  const s = await gc(
    i,
    r,
    async (a) => ({
      ...a,
      value: await a.pipeline.transform(a.value)
    })
  ), l = /* @__PURE__ */ new Map();
  return s.forEach(({ rowIndex: a, columnId: c, value: u }) => {
    const d = l.get(a) ?? {};
    d[c] = u, l.set(a, d);
  }), t.rows.map((a, c) => {
    const u = l.get(c);
    return u == null ? a : Object.keys(u).some(
      (p) => a[p] !== u[p]
    ) ? { ...a, ...u } : a;
  });
}
async function f0(e, t, n = {}) {
  const r = n.phase ?? "change", o = n.concurrency ?? Ga, i = [];
  for (const s of e) {
    const l = t.find(
      (a) => a.sheetId === s.id
    );
    if (l) {
      const a = await d0(
        s,
        l,
        r,
        o
      );
      i.push({ sheetId: s.id, rows: a });
    }
  }
  return i;
}
class h0 {
  // Series of transformations
  constructor(t = []) {
    ye(this, "steps");
    this.steps = t;
  }
  push(t) {
    this.steps.push(t);
  }
  async transform(t) {
    let n = t;
    for (const r of this.steps)
      n = await r.transform(n);
    return n;
  }
}
let Wr = 0;
function Rc() {
  return Wr = (Wr + 1) % Number.MAX_SAFE_INTEGER, `${Date.now()}-${Wr}`;
}
async function p0(e, t) {
  const n = Ln(e);
  try {
    return t.enabled ? await m0(e, t) : n;
  } catch {
    return n;
  }
}
function Ln(e) {
  return {
    sheetDefinitions: e,
    currentSheetId: e[0].id,
    mode: "upload",
    validationErrors: [],
    processingInProgress: !1,
    sheetData: e.map((t) => ({
      sheetId: t.id,
      rows: []
    })),
    importProgress: 0
  };
}
async function m0(e, t) {
  const n = await Yv(
    e,
    t.customKey
  );
  if (n != null)
    return n;
  const r = Ln(e);
  return Sc(r, t.customKey), r;
}
class $c {
  constructor(t, n) {
    ye(this, "initialState");
    ye(this, "importerDefinition");
    ye(this, "buildSteps");
    this.importerDefinition = t, this.initialState = n ?? Ln(t.sheets), this.buildSteps = [];
  }
  async getState(t = "change") {
    let n = this.initialState;
    this.buildSteps.forEach((s) => {
      n = Tc(n, s);
    });
    const r = this.importerDefinition.maxConcurrentAsyncOperations, o = await f0(
      this.importerDefinition.sheets,
      n.sheetData,
      { phase: t, concurrency: r }
    ).catch(() => n.sheetData), i = await Sv(
      this.importerDefinition.sheets,
      o,
      { phase: t, concurrency: r }
    ).catch(() => n.validationErrors);
    return { ...n, sheetData: o, validationErrors: i };
  }
  async uploadFile(t) {
    const n = await Qv(
      t,
      this.importerDefinition.customFileLoaders
    ), r = await r0({ file: n }), o = r.meta.fields, i = this.importerDefinition.customSuggestedMapper != null ? await this.importerDefinition.customSuggestedMapper(
      this.importerDefinition.sheets,
      o
    ) : Nv(
      this.importerDefinition.sheets,
      o
    );
    this.buildSteps.push({
      type: "FILE_PARSED",
      payload: { parsed: r, rowFile: t }
    }), this.buildSteps.push({
      type: "COLUMN_MAPPING_CHANGED",
      payload: {
        mappings: i
      }
    });
  }
  setEnterDataManually(t) {
    this.buildSteps.push({
      type: "ENTER_DATA_MANUALLY",
      payload: {
        amountOfEmptyRowsToAdd: t ?? jm
      }
    });
  }
  setMappings(t) {
    this.buildSteps.push({
      type: "COLUMN_MAPPING_CHANGED",
      payload: { mappings: t }
    });
  }
  async confirmMappings() {
    const t = await this.getState(), n = Fv(
      this.importerDefinition.sheets,
      t.columnMappings ?? [],
      t.parsedFile
    ), r = this.importerDefinition.onDataColumnsMapped != null ? await this.importerDefinition.onDataColumnsMapped(n) : n;
    this.buildSteps.push({
      type: "DATA_MAPPED",
      payload: { mappedData: r }
    });
  }
  changeCell(t) {
    this.buildSteps.push({ type: "CELL_CHANGED", payload: t });
  }
  removeRows(t) {
    this.buildSteps.push({ type: "REMOVE_ROWS", payload: t });
  }
  restoreSheetData(t) {
    this.buildSteps.push({
      type: "RESTORE_SHEET_DATA",
      payload: { sheetData: t }
    });
  }
  addEmptyRow() {
    this.buildSteps.push({ type: "ADD_EMPTY_ROW" });
  }
}
class sy extends $c {
  // eslint-disable-next-line @typescript-eslint/no-useless-constructor
  constructor(t) {
    super(t);
  }
}
const cr = class cr extends $c {
  // eslint-disable-next-line @typescript-eslint/no-useless-constructor
  constructor(t, n) {
    super(t, n);
  }
  async dispatchChange(t) {
    const n = this.buildSteps.some(
      (o) => cr.actionTypesThatRequireProcessing.has(o.type)
    ), r = Rc();
    if (n && t({ type: "PROCESSING_STARTED", payload: { runId: r } }), this.buildSteps.forEach((o) => {
      t(o);
    }), n) {
      const o = await this.getState();
      t({
        type: "PROCESSING_COMPLETED",
        payload: {
          sheetData: o.sheetData,
          errors: o.validationErrors,
          runId: r
        }
      });
    }
  }
};
ye(cr, "actionTypesThatRequireProcessing", /* @__PURE__ */ new Set([
  "DATA_MAPPED",
  "CELL_CHANGED",
  "REMOVE_ROWS",
  "RESTORE_SHEET_DATA",
  "ADD_EMPTY_ROW"
]));
let ar = cr;
function g0(e, t, n) {
  const r = n.sheetDefinitions.find(
    (o) => o.id === t.sheetId
  );
  return r != null && r.columns.filter(
    (i) => i.type === "calculated"
  ).forEach((i) => {
    e[i.id] = i.typeArguments.getValue(e);
  }), e;
}
const Tc = (e, t) => {
  switch (t.type) {
    case "ENTER_DATA_MANUALLY": {
      const n = e.sheetDefinitions.map((r) => ({
        sheetId: r.id,
        rows: Array.from(
          { length: t.payload.amountOfEmptyRowsToAdd },
          () => ({})
        )
      }));
      return { ...e, mode: "preview", sheetData: n };
    }
    case "FILE_PARSED":
      return {
        ...e,
        parsedFile: t.payload.parsed,
        rowFile: t.payload.rowFile,
        mode: "mapping"
      };
    case "UPLOAD":
      return { ...e, mode: "upload" };
    case "COLUMN_MAPPING_CHANGED":
      return {
        ...e,
        columnMappings: t.payload.mappings
      };
    case "DATA_MAPPED":
      return {
        ...e,
        sheetData: t.payload.mappedData,
        mode: "preview"
      };
    case "CELL_CHANGED": {
      const r = e.sheetData.map((o) => {
        if (o.sheetId === t.payload.sheetId) {
          const i = [...o.rows];
          return i[t.payload.rowIndex] = g0(
            t.payload.value,
            t.payload,
            e
          ), { ...o, rows: i };
        } else
          return o;
      });
      return {
        ...e,
        sheetData: r
      };
    }
    case "REMOVE_ROWS": {
      const n = e.sheetData.map((r) => r.sheetId === t.payload.sheetId ? {
        ...r,
        rows: r.rows.filter(
          (o) => !t.payload.rows.includes(o)
        )
      } : r);
      return {
        ...e,
        sheetData: n
      };
    }
    case "ADD_EMPTY_ROW": {
      const n = e.sheetData.map((r) => r.sheetId !== e.currentSheetId ? r : {
        ...r,
        rows: [...r.rows, {}]
      });
      return { ...e, sheetData: n };
    }
    case "RESTORE_SHEET_DATA":
      return { ...e, sheetData: t.payload.sheetData };
    case "SHEET_CHANGED":
      return { ...e, currentSheetId: t.payload.sheetId };
    case "SUBMIT":
      return { ...e, mode: "submit" };
    case "PROGRESS":
      return { ...e, importProgress: t.payload.progress };
    case "COMPLETED":
      return {
        ...e,
        mode: "completed",
        importStatistics: t.payload.importStatistics
      };
    case "FAILED":
      return { ...e, mode: "failed" };
    case "PREVIEW":
      return { ...e, mode: "preview" };
    case "MAPPING":
      return { ...e, mode: "mapping" };
    case "RESET":
      return Ln(e.sheetDefinitions);
    case "SET_STATE":
      return t.payload.state;
    case "PROCESSING_STARTED":
      return {
        ...e,
        processingInProgress: !0,
        processingRunId: t.payload.runId
      };
    case "PROCESSING_COMPLETED":
      return e.processingRunId !== t.payload.runId ? e : {
        ...e,
        sheetData: t.payload.sheetData,
        validationErrors: t.payload.errors,
        processingInProgress: !1,
        processingRunId: void 0
      };
    default:
      return e;
  }
}, v0 = (e, t, n) => {
  const [r, o] = nt(
    Tc,
    n ?? Ln(e)
  );
  return se(() => {
    const i = async () => {
      const s = await p0(e, t);
      o({ type: "SET_STATE", payload: { state: s } });
    };
    n == null && i();
  }, []), se(() => {
    t.enabled && Sc(r, t.customKey);
  }, [r, t]), [r, o];
}, Mc = ge({}), Oc = ge(
  {}
);
function w0({
  sheets: e,
  persistenceConfig: t,
  initialState: n,
  onStateChanged: r,
  children: o
}) {
  const [i, s] = v0(
    e,
    t,
    n
  ), l = U(i);
  return se(() => {
    l.current !== i && (r == null || r(l.current, i), l.current = i);
  }, [i, r]), /* @__PURE__ */ h(Mc.Provider, { value: i, children: /* @__PURE__ */ h(Oc.Provider, { value: s, children: o }) });
}
function ot() {
  return he(Mc);
}
function y0() {
  return he(Oc);
}
function b0({
  onMappingsChanged: e,
  onMappingsSet: t,
  onBack: n
}) {
  var M;
  const { columnMappings: r, parsedFile: o } = ot(), { sheets: i } = ze(), { t: s } = be(), [l, a] = K(null), c = r ?? [], u = o, d = u.data, p = u.meta.fields, f = jv(
    i,
    c
  ), v = Wv(
    i,
    c
  ), w = c.find(
    (I) => I.csvColumnName === l
  ), m = w ? (M = i.find((I) => I.id === w.sheetId)) == null ? void 0 : M.columns.find((I) => I.id === w.sheetColumnId) : void 0, _ = ne(() => l ? Vv(d, l) : [], [l, d]), [b, S] = K(!1);
  async function E() {
    try {
      S(!0), await t();
    } finally {
      S(!1);
    }
  }
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col", children: [
    /* @__PURE__ */ h("div", { className: "hello-csv-title hc:flex-none hc:text-2xl", children: s("mapper.reviewAndConfirm") }),
    /* @__PURE__ */ h("div", { className: "hc:min-h-0 hc:flex-auto", children: /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:justify-between hc:space-x-5", children: [
      /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-2 hc:flex-col", children: [
        /* @__PURE__ */ h("div", { className: "hc:my-5 hc:flex hc:text-sm hc:font-light hc:uppercase", children: [
          /* @__PURE__ */ h("div", { className: "hc:flex-1", children: s("mapper.importedColumn") }),
          /* @__PURE__ */ h("div", { className: "hc:flex-1", children: s("mapper.destinationColumn") })
        ] }),
        /* @__PURE__ */ h("div", { className: "hc:flex-1 hc:overflow-y-auto", children: p.map((I, O) => {
          const x = c.find(
            (g) => g.csvColumnName === I
          ) ?? null;
          return /* @__PURE__ */ h(
            qv,
            {
              csvHeader: I,
              currentMapping: x,
              setMapping: (g) => {
                const y = Lv(
                  c,
                  I,
                  g
                );
                e(y);
              },
              mappingSelectionOptions: f,
              onMouseEnter: () => {
                a(I);
              }
            },
            O
          );
        }) })
      ] }),
      /* @__PURE__ */ h("div", { className: "hc:bg-hello-csv-muted hc:hidden hc:flex-1 hc:overflow-y-auto hc:sm:block", children: /* @__PURE__ */ h(
        Gv,
        {
          examples: _,
          csvHeader: l ?? "",
          column: m
        }
      ) })
    ] }) }),
    !v && /* @__PURE__ */ h("div", { className: "hc:mt-5 hc:flex hc:justify-end", children: /* @__PURE__ */ h(dc, { children: s("mapper.mappingsNotValid") }) }),
    /* @__PURE__ */ h("div", { className: "hc:mt-auto hc:flex-none", children: /* @__PURE__ */ h("div", { className: "hc:mt-5 hc:flex hc:justify-between", children: [
      /* @__PURE__ */ h(
        Ve,
        {
          variant: "secondary",
          outline: !0,
          onClick: n,
          disabled: b,
          children: s("mapper.back")
        }
      ),
      /* @__PURE__ */ h(
        Ve,
        {
          onClick: E,
          disabled: !v || b,
          children: /* @__PURE__ */ h("div", { className: "hc:flex hc:items-center", children: [
            b && /* @__PURE__ */ h(pe, { children: [
              /* @__PURE__ */ h(fc, { color: "light" }),
              /* @__PURE__ */ h("div", { className: "hc:mr-2" })
            ] }),
            s("mapper.confirm")
          ] })
        }
      )
    ] }) })
  ] });
}
var _0 = { NODE_ENV: "production" };
function yt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function He(e, t) {
  return (n) => {
    t.setState((r) => ({
      ...r,
      [e]: yt(n, r[e])
    }));
  };
}
function Ir(e) {
  return e instanceof Function;
}
function x0(e) {
  return Array.isArray(e) && e.every((t) => typeof t == "number");
}
function S0(e, t) {
  const n = [], r = (o) => {
    o.forEach((i) => {
      n.push(i);
      const s = t(i);
      s != null && s.length && r(s);
    });
  };
  return r(e), n;
}
function le(e, t, n) {
  let r = [], o;
  return (i) => {
    let s;
    n.key && n.debug && (s = Date.now());
    const l = e(i);
    if (!(l.length !== r.length || l.some((u, d) => r[d] !== u)))
      return o;
    r = l;
    let c;
    if (n.key && n.debug && (c = Date.now()), o = t(...l), n == null || n.onChange == null || n.onChange(o), n.key && n.debug && n != null && n.debug()) {
      const u = Math.round((Date.now() - s) * 100) / 100, d = Math.round((Date.now() - c) * 100) / 100, p = d / 16, f = (v, w) => {
        for (v = String(v); v.length < w; )
          v = " " + v;
        return v;
      };
      console.info(`%c⏱ ${f(d, 5)} /${f(u, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * p, 120))}deg 100% 31%);`, n == null ? void 0 : n.key);
    }
    return o;
  };
}
function ae(e, t, n, r) {
  return {
    debug: () => {
      var o;
      return (o = e == null ? void 0 : e.debugAll) != null ? o : e[t];
    },
    key: _0.NODE_ENV === "development",
    onChange: r
  };
}
function C0(e, t, n, r) {
  const o = () => {
    var s;
    return (s = i.getValue()) != null ? s : e.options.renderFallbackValue;
  }, i = {
    id: `${t.id}_${n.id}`,
    row: t,
    column: n,
    getValue: () => t.getValue(r),
    renderValue: o,
    getContext: le(() => [e, n, t, i], (s, l, a, c) => ({
      table: s,
      column: l,
      row: a,
      cell: c,
      getValue: c.getValue,
      renderValue: c.renderValue
    }), ae(e.options, "debugCells"))
  };
  return e._features.forEach((s) => {
    s.createCell == null || s.createCell(i, n, t, e);
  }, {}), i;
}
function E0(e, t, n, r) {
  var o, i;
  const l = {
    ...e._getDefaultColumnDef(),
    ...t
  }, a = l.accessorKey;
  let c = (o = (i = l.id) != null ? i : a ? typeof String.prototype.replaceAll == "function" ? a.replaceAll(".", "_") : a.replace(/\./g, "_") : void 0) != null ? o : typeof l.header == "string" ? l.header : void 0, u;
  if (l.accessorFn ? u = l.accessorFn : a && (a.includes(".") ? u = (p) => {
    let f = p;
    for (const w of a.split(".")) {
      var v;
      f = (v = f) == null ? void 0 : v[w];
    }
    return f;
  } : u = (p) => p[l.accessorKey]), !c)
    throw new Error();
  let d = {
    id: `${String(c)}`,
    accessorFn: u,
    parent: r,
    depth: n,
    columnDef: l,
    columns: [],
    getFlatColumns: le(() => [!0], () => {
      var p;
      return [d, ...(p = d.columns) == null ? void 0 : p.flatMap((f) => f.getFlatColumns())];
    }, ae(e.options, "debugColumns")),
    getLeafColumns: le(() => [e._getOrderColumnsFn()], (p) => {
      var f;
      if ((f = d.columns) != null && f.length) {
        let v = d.columns.flatMap((w) => w.getLeafColumns());
        return p(v);
      }
      return [d];
    }, ae(e.options, "debugColumns"))
  };
  for (const p of e._features)
    p.createColumn == null || p.createColumn(d, e);
  return d;
}
const Te = "debugHeaders";
function Ds(e, t, n) {
  var r;
  let i = {
    id: (r = n.id) != null ? r : t.id,
    column: t,
    index: n.index,
    isPlaceholder: !!n.isPlaceholder,
    placeholderId: n.placeholderId,
    depth: n.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const s = [], l = (a) => {
        a.subHeaders && a.subHeaders.length && a.subHeaders.map(l), s.push(a);
      };
      return l(i), s;
    },
    getContext: () => ({
      table: e,
      header: i,
      column: t
    })
  };
  return e._features.forEach((s) => {
    s.createHeader == null || s.createHeader(i, e);
  }), i;
}
const R0 = {
  createTable: (e) => {
    e.getHeaderGroups = le(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (t, n, r, o) => {
      var i, s;
      const l = (i = r == null ? void 0 : r.map((d) => n.find((p) => p.id === d)).filter(Boolean)) != null ? i : [], a = (s = o == null ? void 0 : o.map((d) => n.find((p) => p.id === d)).filter(Boolean)) != null ? s : [], c = n.filter((d) => !(r != null && r.includes(d.id)) && !(o != null && o.includes(d.id)));
      return Wn(t, [...l, ...c, ...a], e);
    }, ae(e.options, Te)), e.getCenterHeaderGroups = le(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (t, n, r, o) => (n = n.filter((i) => !(r != null && r.includes(i.id)) && !(o != null && o.includes(i.id))), Wn(t, n, e, "center")), ae(e.options, Te)), e.getLeftHeaderGroups = le(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.left], (t, n, r) => {
      var o;
      const i = (o = r == null ? void 0 : r.map((s) => n.find((l) => l.id === s)).filter(Boolean)) != null ? o : [];
      return Wn(t, i, e, "left");
    }, ae(e.options, Te)), e.getRightHeaderGroups = le(() => [e.getAllColumns(), e.getVisibleLeafColumns(), e.getState().columnPinning.right], (t, n, r) => {
      var o;
      const i = (o = r == null ? void 0 : r.map((s) => n.find((l) => l.id === s)).filter(Boolean)) != null ? o : [];
      return Wn(t, i, e, "right");
    }, ae(e.options, Te)), e.getFooterGroups = le(() => [e.getHeaderGroups()], (t) => [...t].reverse(), ae(e.options, Te)), e.getLeftFooterGroups = le(() => [e.getLeftHeaderGroups()], (t) => [...t].reverse(), ae(e.options, Te)), e.getCenterFooterGroups = le(() => [e.getCenterHeaderGroups()], (t) => [...t].reverse(), ae(e.options, Te)), e.getRightFooterGroups = le(() => [e.getRightHeaderGroups()], (t) => [...t].reverse(), ae(e.options, Te)), e.getFlatHeaders = le(() => [e.getHeaderGroups()], (t) => t.map((n) => n.headers).flat(), ae(e.options, Te)), e.getLeftFlatHeaders = le(() => [e.getLeftHeaderGroups()], (t) => t.map((n) => n.headers).flat(), ae(e.options, Te)), e.getCenterFlatHeaders = le(() => [e.getCenterHeaderGroups()], (t) => t.map((n) => n.headers).flat(), ae(e.options, Te)), e.getRightFlatHeaders = le(() => [e.getRightHeaderGroups()], (t) => t.map((n) => n.headers).flat(), ae(e.options, Te)), e.getCenterLeafHeaders = le(() => [e.getCenterFlatHeaders()], (t) => t.filter((n) => {
      var r;
      return !((r = n.subHeaders) != null && r.length);
    }), ae(e.options, Te)), e.getLeftLeafHeaders = le(() => [e.getLeftFlatHeaders()], (t) => t.filter((n) => {
      var r;
      return !((r = n.subHeaders) != null && r.length);
    }), ae(e.options, Te)), e.getRightLeafHeaders = le(() => [e.getRightFlatHeaders()], (t) => t.filter((n) => {
      var r;
      return !((r = n.subHeaders) != null && r.length);
    }), ae(e.options, Te)), e.getLeafHeaders = le(() => [e.getLeftHeaderGroups(), e.getCenterHeaderGroups(), e.getRightHeaderGroups()], (t, n, r) => {
      var o, i, s, l, a, c;
      return [...(o = (i = t[0]) == null ? void 0 : i.headers) != null ? o : [], ...(s = (l = n[0]) == null ? void 0 : l.headers) != null ? s : [], ...(a = (c = r[0]) == null ? void 0 : c.headers) != null ? a : []].map((u) => u.getLeafHeaders()).flat();
    }, ae(e.options, Te));
  }
};
function Wn(e, t, n, r) {
  var o, i;
  let s = 0;
  const l = function(p, f) {
    f === void 0 && (f = 1), s = Math.max(s, f), p.filter((v) => v.getIsVisible()).forEach((v) => {
      var w;
      (w = v.columns) != null && w.length && l(v.columns, f + 1);
    }, 0);
  };
  l(e);
  let a = [];
  const c = (p, f) => {
    const v = {
      depth: f,
      id: [r, `${f}`].filter(Boolean).join("_"),
      headers: []
    }, w = [];
    p.forEach((m) => {
      const _ = [...w].reverse()[0], b = m.column.depth === v.depth;
      let S, E = !1;
      if (b && m.column.parent ? S = m.column.parent : (S = m.column, E = !0), _ && (_ == null ? void 0 : _.column) === S)
        _.subHeaders.push(m);
      else {
        const M = Ds(n, S, {
          id: [r, f, S.id, m == null ? void 0 : m.id].filter(Boolean).join("_"),
          isPlaceholder: E,
          placeholderId: E ? `${w.filter((I) => I.column === S).length}` : void 0,
          depth: f,
          index: w.length
        });
        M.subHeaders.push(m), w.push(M);
      }
      v.headers.push(m), m.headerGroup = v;
    }), a.push(v), f > 0 && c(w, f - 1);
  }, u = t.map((p, f) => Ds(n, p, {
    depth: s,
    index: f
  }));
  c(u, s - 1), a.reverse();
  const d = (p) => p.filter((v) => v.column.getIsVisible()).map((v) => {
    let w = 0, m = 0, _ = [0];
    v.subHeaders && v.subHeaders.length ? (_ = [], d(v.subHeaders).forEach((S) => {
      let {
        colSpan: E,
        rowSpan: M
      } = S;
      w += E, _.push(M);
    })) : w = 1;
    const b = Math.min(..._);
    return m = m + b, v.colSpan = w, v.rowSpan = m, {
      colSpan: w,
      rowSpan: m
    };
  });
  return d((o = (i = a[0]) == null ? void 0 : i.headers) != null ? o : []), a;
}
const $0 = (e, t, n, r, o, i, s) => {
  let l = {
    id: t,
    index: r,
    original: n,
    depth: o,
    parentId: s,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (a) => {
      if (l._valuesCache.hasOwnProperty(a))
        return l._valuesCache[a];
      const c = e.getColumn(a);
      if (c != null && c.accessorFn)
        return l._valuesCache[a] = c.accessorFn(l.original, r), l._valuesCache[a];
    },
    getUniqueValues: (a) => {
      if (l._uniqueValuesCache.hasOwnProperty(a))
        return l._uniqueValuesCache[a];
      const c = e.getColumn(a);
      if (c != null && c.accessorFn)
        return c.columnDef.getUniqueValues ? (l._uniqueValuesCache[a] = c.columnDef.getUniqueValues(l.original, r), l._uniqueValuesCache[a]) : (l._uniqueValuesCache[a] = [l.getValue(a)], l._uniqueValuesCache[a]);
    },
    renderValue: (a) => {
      var c;
      return (c = l.getValue(a)) != null ? c : e.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => S0(l.subRows, (a) => a.subRows),
    getParentRow: () => l.parentId ? e.getRow(l.parentId, !0) : void 0,
    getParentRows: () => {
      let a = [], c = l;
      for (; ; ) {
        const u = c.getParentRow();
        if (!u) break;
        a.push(u), c = u;
      }
      return a.reverse();
    },
    getAllCells: le(() => [e.getAllLeafColumns()], (a) => a.map((c) => C0(e, l, c, c.id)), ae(e.options, "debugRows")),
    _getAllCellsByColumnId: le(() => [l.getAllCells()], (a) => a.reduce((c, u) => (c[u.column.id] = u, c), {}), ae(e.options, "debugRows"))
  };
  for (let a = 0; a < e._features.length; a++) {
    const c = e._features[a];
    c == null || c.createRow == null || c.createRow(l, e);
  }
  return l;
}, T0 = {
  createColumn: (e, t) => {
    e._getFacetedRowModel = t.options.getFacetedRowModel && t.options.getFacetedRowModel(t, e.id), e.getFacetedRowModel = () => e._getFacetedRowModel ? e._getFacetedRowModel() : t.getPreFilteredRowModel(), e._getFacetedUniqueValues = t.options.getFacetedUniqueValues && t.options.getFacetedUniqueValues(t, e.id), e.getFacetedUniqueValues = () => e._getFacetedUniqueValues ? e._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), e._getFacetedMinMaxValues = t.options.getFacetedMinMaxValues && t.options.getFacetedMinMaxValues(t, e.id), e.getFacetedMinMaxValues = () => {
      if (e._getFacetedMinMaxValues)
        return e._getFacetedMinMaxValues();
    };
  }
}, Ic = (e, t, n) => {
  var r, o;
  const i = n == null || (r = n.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((o = e.getValue(t)) == null || (o = o.toString()) == null || (o = o.toLowerCase()) == null) && o.includes(i));
};
Ic.autoRemove = (e) => Ue(e);
const Dc = (e, t, n) => {
  var r;
  return !!(!((r = e.getValue(t)) == null || (r = r.toString()) == null) && r.includes(n));
};
Dc.autoRemove = (e) => Ue(e);
const Ac = (e, t, n) => {
  var r;
  return ((r = e.getValue(t)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (n == null ? void 0 : n.toLowerCase());
};
Ac.autoRemove = (e) => Ue(e);
const Fc = (e, t, n) => {
  var r;
  return (r = e.getValue(t)) == null ? void 0 : r.includes(n);
};
Fc.autoRemove = (e) => Ue(e);
const Pc = (e, t, n) => !n.some((r) => {
  var o;
  return !((o = e.getValue(t)) != null && o.includes(r));
});
Pc.autoRemove = (e) => Ue(e) || !(e != null && e.length);
const kc = (e, t, n) => n.some((r) => {
  var o;
  return (o = e.getValue(t)) == null ? void 0 : o.includes(r);
});
kc.autoRemove = (e) => Ue(e) || !(e != null && e.length);
const Nc = (e, t, n) => e.getValue(t) === n;
Nc.autoRemove = (e) => Ue(e);
const Lc = (e, t, n) => e.getValue(t) == n;
Lc.autoRemove = (e) => Ue(e);
const xi = (e, t, n) => {
  let [r, o] = n;
  const i = e.getValue(t);
  return i >= r && i <= o;
};
xi.resolveFilterValue = (e) => {
  let [t, n] = e, r = typeof t != "number" ? parseFloat(t) : t, o = typeof n != "number" ? parseFloat(n) : n, i = t === null || Number.isNaN(r) ? -1 / 0 : r, s = n === null || Number.isNaN(o) ? 1 / 0 : o;
  if (i > s) {
    const l = i;
    i = s, s = l;
  }
  return [i, s];
};
xi.autoRemove = (e) => Ue(e) || Ue(e[0]) && Ue(e[1]);
const lt = {
  includesString: Ic,
  includesStringSensitive: Dc,
  equalsString: Ac,
  arrIncludes: Fc,
  arrIncludesAll: Pc,
  arrIncludesSome: kc,
  equals: Nc,
  weakEquals: Lc,
  inNumberRange: xi
};
function Ue(e) {
  return e == null || e === "";
}
const M0 = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (e) => ({
    columnFilters: [],
    ...e
  }),
  getDefaultOptions: (e) => ({
    onColumnFiltersChange: He("columnFilters", e),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (e, t) => {
    e.getAutoFilterFn = () => {
      const n = t.getCoreRowModel().flatRows[0], r = n == null ? void 0 : n.getValue(e.id);
      return typeof r == "string" ? lt.includesString : typeof r == "number" ? lt.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? lt.equals : Array.isArray(r) ? lt.arrIncludes : lt.weakEquals;
    }, e.getFilterFn = () => {
      var n, r;
      return Ir(e.columnDef.filterFn) ? e.columnDef.filterFn : e.columnDef.filterFn === "auto" ? e.getAutoFilterFn() : (
        // @ts-ignore
        (n = (r = t.options.filterFns) == null ? void 0 : r[e.columnDef.filterFn]) != null ? n : lt[e.columnDef.filterFn]
      );
    }, e.getCanFilter = () => {
      var n, r, o;
      return ((n = e.columnDef.enableColumnFilter) != null ? n : !0) && ((r = t.options.enableColumnFilters) != null ? r : !0) && ((o = t.options.enableFilters) != null ? o : !0) && !!e.accessorFn;
    }, e.getIsFiltered = () => e.getFilterIndex() > -1, e.getFilterValue = () => {
      var n;
      return (n = t.getState().columnFilters) == null || (n = n.find((r) => r.id === e.id)) == null ? void 0 : n.value;
    }, e.getFilterIndex = () => {
      var n, r;
      return (n = (r = t.getState().columnFilters) == null ? void 0 : r.findIndex((o) => o.id === e.id)) != null ? n : -1;
    }, e.setFilterValue = (n) => {
      t.setColumnFilters((r) => {
        const o = e.getFilterFn(), i = r == null ? void 0 : r.find((u) => u.id === e.id), s = yt(n, i ? i.value : void 0);
        if (As(o, s, e)) {
          var l;
          return (l = r == null ? void 0 : r.filter((u) => u.id !== e.id)) != null ? l : [];
        }
        const a = {
          id: e.id,
          value: s
        };
        if (i) {
          var c;
          return (c = r == null ? void 0 : r.map((u) => u.id === e.id ? a : u)) != null ? c : [];
        }
        return r != null && r.length ? [...r, a] : [a];
      });
    };
  },
  createRow: (e, t) => {
    e.columnFilters = {}, e.columnFiltersMeta = {};
  },
  createTable: (e) => {
    e.setColumnFilters = (t) => {
      const n = e.getAllLeafColumns(), r = (o) => {
        var i;
        return (i = yt(t, o)) == null ? void 0 : i.filter((s) => {
          const l = n.find((a) => a.id === s.id);
          if (l) {
            const a = l.getFilterFn();
            if (As(a, s.value, l))
              return !1;
          }
          return !0;
        });
      };
      e.options.onColumnFiltersChange == null || e.options.onColumnFiltersChange(r);
    }, e.resetColumnFilters = (t) => {
      var n, r;
      e.setColumnFilters(t ? [] : (n = (r = e.initialState) == null ? void 0 : r.columnFilters) != null ? n : []);
    }, e.getPreFilteredRowModel = () => e.getCoreRowModel(), e.getFilteredRowModel = () => (!e._getFilteredRowModel && e.options.getFilteredRowModel && (e._getFilteredRowModel = e.options.getFilteredRowModel(e)), e.options.manualFiltering || !e._getFilteredRowModel ? e.getPreFilteredRowModel() : e._getFilteredRowModel());
  }
};
function As(e, t, n) {
  return (e && e.autoRemove ? e.autoRemove(t, n) : !1) || typeof t > "u" || typeof t == "string" && !t;
}
const O0 = (e, t, n) => n.reduce((r, o) => {
  const i = o.getValue(e);
  return r + (typeof i == "number" ? i : 0);
}, 0), I0 = (e, t, n) => {
  let r;
  return n.forEach((o) => {
    const i = o.getValue(e);
    i != null && (r > i || r === void 0 && i >= i) && (r = i);
  }), r;
}, D0 = (e, t, n) => {
  let r;
  return n.forEach((o) => {
    const i = o.getValue(e);
    i != null && (r < i || r === void 0 && i >= i) && (r = i);
  }), r;
}, A0 = (e, t, n) => {
  let r, o;
  return n.forEach((i) => {
    const s = i.getValue(e);
    s != null && (r === void 0 ? s >= s && (r = o = s) : (r > s && (r = s), o < s && (o = s)));
  }), [r, o];
}, F0 = (e, t) => {
  let n = 0, r = 0;
  if (t.forEach((o) => {
    let i = o.getValue(e);
    i != null && (i = +i) >= i && (++n, r += i);
  }), n) return r / n;
}, P0 = (e, t) => {
  if (!t.length)
    return;
  const n = t.map((i) => i.getValue(e));
  if (!x0(n))
    return;
  if (n.length === 1)
    return n[0];
  const r = Math.floor(n.length / 2), o = n.sort((i, s) => i - s);
  return n.length % 2 !== 0 ? o[r] : (o[r - 1] + o[r]) / 2;
}, k0 = (e, t) => Array.from(new Set(t.map((n) => n.getValue(e))).values()), N0 = (e, t) => new Set(t.map((n) => n.getValue(e))).size, L0 = (e, t) => t.length, Gr = {
  sum: O0,
  min: I0,
  max: D0,
  extent: A0,
  mean: F0,
  median: P0,
  unique: k0,
  uniqueCount: N0,
  count: L0
}, V0 = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (e) => {
      var t, n;
      return (t = (n = e.getValue()) == null || n.toString == null ? void 0 : n.toString()) != null ? t : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (e) => ({
    grouping: [],
    ...e
  }),
  getDefaultOptions: (e) => ({
    onGroupingChange: He("grouping", e),
    groupedColumnMode: "reorder"
  }),
  createColumn: (e, t) => {
    e.toggleGrouping = () => {
      t.setGrouping((n) => n != null && n.includes(e.id) ? n.filter((r) => r !== e.id) : [...n ?? [], e.id]);
    }, e.getCanGroup = () => {
      var n, r;
      return ((n = e.columnDef.enableGrouping) != null ? n : !0) && ((r = t.options.enableGrouping) != null ? r : !0) && (!!e.accessorFn || !!e.columnDef.getGroupingValue);
    }, e.getIsGrouped = () => {
      var n;
      return (n = t.getState().grouping) == null ? void 0 : n.includes(e.id);
    }, e.getGroupedIndex = () => {
      var n;
      return (n = t.getState().grouping) == null ? void 0 : n.indexOf(e.id);
    }, e.getToggleGroupingHandler = () => {
      const n = e.getCanGroup();
      return () => {
        n && e.toggleGrouping();
      };
    }, e.getAutoAggregationFn = () => {
      const n = t.getCoreRowModel().flatRows[0], r = n == null ? void 0 : n.getValue(e.id);
      if (typeof r == "number")
        return Gr.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return Gr.extent;
    }, e.getAggregationFn = () => {
      var n, r;
      if (!e)
        throw new Error();
      return Ir(e.columnDef.aggregationFn) ? e.columnDef.aggregationFn : e.columnDef.aggregationFn === "auto" ? e.getAutoAggregationFn() : (n = (r = t.options.aggregationFns) == null ? void 0 : r[e.columnDef.aggregationFn]) != null ? n : Gr[e.columnDef.aggregationFn];
    };
  },
  createTable: (e) => {
    e.setGrouping = (t) => e.options.onGroupingChange == null ? void 0 : e.options.onGroupingChange(t), e.resetGrouping = (t) => {
      var n, r;
      e.setGrouping(t ? [] : (n = (r = e.initialState) == null ? void 0 : r.grouping) != null ? n : []);
    }, e.getPreGroupedRowModel = () => e.getFilteredRowModel(), e.getGroupedRowModel = () => (!e._getGroupedRowModel && e.options.getGroupedRowModel && (e._getGroupedRowModel = e.options.getGroupedRowModel(e)), e.options.manualGrouping || !e._getGroupedRowModel ? e.getPreGroupedRowModel() : e._getGroupedRowModel());
  },
  createRow: (e, t) => {
    e.getIsGrouped = () => !!e.groupingColumnId, e.getGroupingValue = (n) => {
      if (e._groupingValuesCache.hasOwnProperty(n))
        return e._groupingValuesCache[n];
      const r = t.getColumn(n);
      return r != null && r.columnDef.getGroupingValue ? (e._groupingValuesCache[n] = r.columnDef.getGroupingValue(e.original), e._groupingValuesCache[n]) : e.getValue(n);
    }, e._groupingValuesCache = {};
  },
  createCell: (e, t, n, r) => {
    e.getIsGrouped = () => t.getIsGrouped() && t.id === n.groupingColumnId, e.getIsPlaceholder = () => !e.getIsGrouped() && t.getIsGrouped(), e.getIsAggregated = () => {
      var o;
      return !e.getIsGrouped() && !e.getIsPlaceholder() && !!((o = n.subRows) != null && o.length);
    };
  }
};
function H0(e, t, n) {
  if (!(t != null && t.length) || !n)
    return e;
  const r = e.filter((i) => !t.includes(i.id));
  return n === "remove" ? r : [...t.map((i) => e.find((s) => s.id === i)).filter(Boolean), ...r];
}
const z0 = {
  getInitialState: (e) => ({
    columnOrder: [],
    ...e
  }),
  getDefaultOptions: (e) => ({
    onColumnOrderChange: He("columnOrder", e)
  }),
  createColumn: (e, t) => {
    e.getIndex = le((n) => [_n(t, n)], (n) => n.findIndex((r) => r.id === e.id), ae(t.options, "debugColumns")), e.getIsFirstColumn = (n) => {
      var r;
      return ((r = _n(t, n)[0]) == null ? void 0 : r.id) === e.id;
    }, e.getIsLastColumn = (n) => {
      var r;
      const o = _n(t, n);
      return ((r = o[o.length - 1]) == null ? void 0 : r.id) === e.id;
    };
  },
  createTable: (e) => {
    e.setColumnOrder = (t) => e.options.onColumnOrderChange == null ? void 0 : e.options.onColumnOrderChange(t), e.resetColumnOrder = (t) => {
      var n;
      e.setColumnOrder(t ? [] : (n = e.initialState.columnOrder) != null ? n : []);
    }, e._getOrderColumnsFn = le(() => [e.getState().columnOrder, e.getState().grouping, e.options.groupedColumnMode], (t, n, r) => (o) => {
      let i = [];
      if (!(t != null && t.length))
        i = o;
      else {
        const s = [...t], l = [...o];
        for (; l.length && s.length; ) {
          const a = s.shift(), c = l.findIndex((u) => u.id === a);
          c > -1 && i.push(l.splice(c, 1)[0]);
        }
        i = [...i, ...l];
      }
      return H0(i, n, r);
    }, ae(e.options, "debugTable"));
  }
}, qr = () => ({
  left: [],
  right: []
}), B0 = {
  getInitialState: (e) => ({
    columnPinning: qr(),
    ...e
  }),
  getDefaultOptions: (e) => ({
    onColumnPinningChange: He("columnPinning", e)
  }),
  createColumn: (e, t) => {
    e.pin = (n) => {
      const r = e.getLeafColumns().map((o) => o.id).filter(Boolean);
      t.setColumnPinning((o) => {
        var i, s;
        if (n === "right") {
          var l, a;
          return {
            left: ((l = o == null ? void 0 : o.left) != null ? l : []).filter((d) => !(r != null && r.includes(d))),
            right: [...((a = o == null ? void 0 : o.right) != null ? a : []).filter((d) => !(r != null && r.includes(d))), ...r]
          };
        }
        if (n === "left") {
          var c, u;
          return {
            left: [...((c = o == null ? void 0 : o.left) != null ? c : []).filter((d) => !(r != null && r.includes(d))), ...r],
            right: ((u = o == null ? void 0 : o.right) != null ? u : []).filter((d) => !(r != null && r.includes(d)))
          };
        }
        return {
          left: ((i = o == null ? void 0 : o.left) != null ? i : []).filter((d) => !(r != null && r.includes(d))),
          right: ((s = o == null ? void 0 : o.right) != null ? s : []).filter((d) => !(r != null && r.includes(d)))
        };
      });
    }, e.getCanPin = () => e.getLeafColumns().some((r) => {
      var o, i, s;
      return ((o = r.columnDef.enablePinning) != null ? o : !0) && ((i = (s = t.options.enableColumnPinning) != null ? s : t.options.enablePinning) != null ? i : !0);
    }), e.getIsPinned = () => {
      const n = e.getLeafColumns().map((l) => l.id), {
        left: r,
        right: o
      } = t.getState().columnPinning, i = n.some((l) => r == null ? void 0 : r.includes(l)), s = n.some((l) => o == null ? void 0 : o.includes(l));
      return i ? "left" : s ? "right" : !1;
    }, e.getPinnedIndex = () => {
      var n, r;
      const o = e.getIsPinned();
      return o ? (n = (r = t.getState().columnPinning) == null || (r = r[o]) == null ? void 0 : r.indexOf(e.id)) != null ? n : -1 : 0;
    };
  },
  createRow: (e, t) => {
    e.getCenterVisibleCells = le(() => [e._getAllVisibleCells(), t.getState().columnPinning.left, t.getState().columnPinning.right], (n, r, o) => {
      const i = [...r ?? [], ...o ?? []];
      return n.filter((s) => !i.includes(s.column.id));
    }, ae(t.options, "debugRows")), e.getLeftVisibleCells = le(() => [e._getAllVisibleCells(), t.getState().columnPinning.left], (n, r) => (r ?? []).map((i) => n.find((s) => s.column.id === i)).filter(Boolean).map((i) => ({
      ...i,
      position: "left"
    })), ae(t.options, "debugRows")), e.getRightVisibleCells = le(() => [e._getAllVisibleCells(), t.getState().columnPinning.right], (n, r) => (r ?? []).map((i) => n.find((s) => s.column.id === i)).filter(Boolean).map((i) => ({
      ...i,
      position: "right"
    })), ae(t.options, "debugRows"));
  },
  createTable: (e) => {
    e.setColumnPinning = (t) => e.options.onColumnPinningChange == null ? void 0 : e.options.onColumnPinningChange(t), e.resetColumnPinning = (t) => {
      var n, r;
      return e.setColumnPinning(t ? qr() : (n = (r = e.initialState) == null ? void 0 : r.columnPinning) != null ? n : qr());
    }, e.getIsSomeColumnsPinned = (t) => {
      var n;
      const r = e.getState().columnPinning;
      if (!t) {
        var o, i;
        return !!((o = r.left) != null && o.length || (i = r.right) != null && i.length);
      }
      return !!((n = r[t]) != null && n.length);
    }, e.getLeftLeafColumns = le(() => [e.getAllLeafColumns(), e.getState().columnPinning.left], (t, n) => (n ?? []).map((r) => t.find((o) => o.id === r)).filter(Boolean), ae(e.options, "debugColumns")), e.getRightLeafColumns = le(() => [e.getAllLeafColumns(), e.getState().columnPinning.right], (t, n) => (n ?? []).map((r) => t.find((o) => o.id === r)).filter(Boolean), ae(e.options, "debugColumns")), e.getCenterLeafColumns = le(() => [e.getAllLeafColumns(), e.getState().columnPinning.left, e.getState().columnPinning.right], (t, n, r) => {
      const o = [...n ?? [], ...r ?? []];
      return t.filter((i) => !o.includes(i.id));
    }, ae(e.options, "debugColumns"));
  }
}, Gn = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Yr = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), j0 = {
  getDefaultColumnDef: () => Gn,
  getInitialState: (e) => ({
    columnSizing: {},
    columnSizingInfo: Yr(),
    ...e
  }),
  getDefaultOptions: (e) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: He("columnSizing", e),
    onColumnSizingInfoChange: He("columnSizingInfo", e)
  }),
  createColumn: (e, t) => {
    e.getSize = () => {
      var n, r, o;
      const i = t.getState().columnSizing[e.id];
      return Math.min(Math.max((n = e.columnDef.minSize) != null ? n : Gn.minSize, (r = i ?? e.columnDef.size) != null ? r : Gn.size), (o = e.columnDef.maxSize) != null ? o : Gn.maxSize);
    }, e.getStart = le((n) => [n, _n(t, n), t.getState().columnSizing], (n, r) => r.slice(0, e.getIndex(n)).reduce((o, i) => o + i.getSize(), 0), ae(t.options, "debugColumns")), e.getAfter = le((n) => [n, _n(t, n), t.getState().columnSizing], (n, r) => r.slice(e.getIndex(n) + 1).reduce((o, i) => o + i.getSize(), 0), ae(t.options, "debugColumns")), e.resetSize = () => {
      t.setColumnSizing((n) => {
        let {
          [e.id]: r,
          ...o
        } = n;
        return o;
      });
    }, e.getCanResize = () => {
      var n, r;
      return ((n = e.columnDef.enableResizing) != null ? n : !0) && ((r = t.options.enableColumnResizing) != null ? r : !0);
    }, e.getIsResizing = () => t.getState().columnSizingInfo.isResizingColumn === e.id;
  },
  createHeader: (e, t) => {
    e.getSize = () => {
      let n = 0;
      const r = (o) => {
        if (o.subHeaders.length)
          o.subHeaders.forEach(r);
        else {
          var i;
          n += (i = o.column.getSize()) != null ? i : 0;
        }
      };
      return r(e), n;
    }, e.getStart = () => {
      if (e.index > 0) {
        const n = e.headerGroup.headers[e.index - 1];
        return n.getStart() + n.getSize();
      }
      return 0;
    }, e.getResizeHandler = (n) => {
      const r = t.getColumn(e.column.id), o = r == null ? void 0 : r.getCanResize();
      return (i) => {
        if (!r || !o || (i.persist == null || i.persist(), Kr(i) && i.touches && i.touches.length > 1))
          return;
        const s = e.getSize(), l = e ? e.getLeafHeaders().map((_) => [_.column.id, _.column.getSize()]) : [[r.id, r.getSize()]], a = Kr(i) ? Math.round(i.touches[0].clientX) : i.clientX, c = {}, u = (_, b) => {
          typeof b == "number" && (t.setColumnSizingInfo((S) => {
            var E, M;
            const I = t.options.columnResizeDirection === "rtl" ? -1 : 1, O = (b - ((E = S == null ? void 0 : S.startOffset) != null ? E : 0)) * I, x = Math.max(O / ((M = S == null ? void 0 : S.startSize) != null ? M : 0), -0.999999);
            return S.columnSizingStart.forEach((g) => {
              let [y, C] = g;
              c[y] = Math.round(Math.max(C + C * x, 0) * 100) / 100;
            }), {
              ...S,
              deltaOffset: O,
              deltaPercentage: x
            };
          }), (t.options.columnResizeMode === "onChange" || _ === "end") && t.setColumnSizing((S) => ({
            ...S,
            ...c
          })));
        }, d = (_) => u("move", _), p = (_) => {
          u("end", _), t.setColumnSizingInfo((b) => ({
            ...b,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, f = n || typeof document < "u" ? document : null, v = {
          moveHandler: (_) => d(_.clientX),
          upHandler: (_) => {
            f == null || f.removeEventListener("mousemove", v.moveHandler), f == null || f.removeEventListener("mouseup", v.upHandler), p(_.clientX);
          }
        }, w = {
          moveHandler: (_) => (_.cancelable && (_.preventDefault(), _.stopPropagation()), d(_.touches[0].clientX), !1),
          upHandler: (_) => {
            var b;
            f == null || f.removeEventListener("touchmove", w.moveHandler), f == null || f.removeEventListener("touchend", w.upHandler), _.cancelable && (_.preventDefault(), _.stopPropagation()), p((b = _.touches[0]) == null ? void 0 : b.clientX);
          }
        }, m = U0() ? {
          passive: !1
        } : !1;
        Kr(i) ? (f == null || f.addEventListener("touchmove", w.moveHandler, m), f == null || f.addEventListener("touchend", w.upHandler, m)) : (f == null || f.addEventListener("mousemove", v.moveHandler, m), f == null || f.addEventListener("mouseup", v.upHandler, m)), t.setColumnSizingInfo((_) => ({
          ..._,
          startOffset: a,
          startSize: s,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: l,
          isResizingColumn: r.id
        }));
      };
    };
  },
  createTable: (e) => {
    e.setColumnSizing = (t) => e.options.onColumnSizingChange == null ? void 0 : e.options.onColumnSizingChange(t), e.setColumnSizingInfo = (t) => e.options.onColumnSizingInfoChange == null ? void 0 : e.options.onColumnSizingInfoChange(t), e.resetColumnSizing = (t) => {
      var n;
      e.setColumnSizing(t ? {} : (n = e.initialState.columnSizing) != null ? n : {});
    }, e.resetHeaderSizeInfo = (t) => {
      var n;
      e.setColumnSizingInfo(t ? Yr() : (n = e.initialState.columnSizingInfo) != null ? n : Yr());
    }, e.getTotalSize = () => {
      var t, n;
      return (t = (n = e.getHeaderGroups()[0]) == null ? void 0 : n.headers.reduce((r, o) => r + o.getSize(), 0)) != null ? t : 0;
    }, e.getLeftTotalSize = () => {
      var t, n;
      return (t = (n = e.getLeftHeaderGroups()[0]) == null ? void 0 : n.headers.reduce((r, o) => r + o.getSize(), 0)) != null ? t : 0;
    }, e.getCenterTotalSize = () => {
      var t, n;
      return (t = (n = e.getCenterHeaderGroups()[0]) == null ? void 0 : n.headers.reduce((r, o) => r + o.getSize(), 0)) != null ? t : 0;
    }, e.getRightTotalSize = () => {
      var t, n;
      return (t = (n = e.getRightHeaderGroups()[0]) == null ? void 0 : n.headers.reduce((r, o) => r + o.getSize(), 0)) != null ? t : 0;
    };
  }
};
let qn = null;
function U0() {
  if (typeof qn == "boolean") return qn;
  let e = !1;
  try {
    const t = {
      get passive() {
        return e = !0, !1;
      }
    }, n = () => {
    };
    window.addEventListener("test", n, t), window.removeEventListener("test", n);
  } catch {
    e = !1;
  }
  return qn = e, qn;
}
function Kr(e) {
  return e.type === "touchstart";
}
const W0 = {
  getInitialState: (e) => ({
    columnVisibility: {},
    ...e
  }),
  getDefaultOptions: (e) => ({
    onColumnVisibilityChange: He("columnVisibility", e)
  }),
  createColumn: (e, t) => {
    e.toggleVisibility = (n) => {
      e.getCanHide() && t.setColumnVisibility((r) => ({
        ...r,
        [e.id]: n ?? !e.getIsVisible()
      }));
    }, e.getIsVisible = () => {
      var n, r;
      const o = e.columns;
      return (n = o.length ? o.some((i) => i.getIsVisible()) : (r = t.getState().columnVisibility) == null ? void 0 : r[e.id]) != null ? n : !0;
    }, e.getCanHide = () => {
      var n, r;
      return ((n = e.columnDef.enableHiding) != null ? n : !0) && ((r = t.options.enableHiding) != null ? r : !0);
    }, e.getToggleVisibilityHandler = () => (n) => {
      e.toggleVisibility == null || e.toggleVisibility(n.target.checked);
    };
  },
  createRow: (e, t) => {
    e._getAllVisibleCells = le(() => [e.getAllCells(), t.getState().columnVisibility], (n) => n.filter((r) => r.column.getIsVisible()), ae(t.options, "debugRows")), e.getVisibleCells = le(() => [e.getLeftVisibleCells(), e.getCenterVisibleCells(), e.getRightVisibleCells()], (n, r, o) => [...n, ...r, ...o], ae(t.options, "debugRows"));
  },
  createTable: (e) => {
    const t = (n, r) => le(() => [r(), r().filter((o) => o.getIsVisible()).map((o) => o.id).join("_")], (o) => o.filter((i) => i.getIsVisible == null ? void 0 : i.getIsVisible()), ae(e.options, "debugColumns"));
    e.getVisibleFlatColumns = t("getVisibleFlatColumns", () => e.getAllFlatColumns()), e.getVisibleLeafColumns = t("getVisibleLeafColumns", () => e.getAllLeafColumns()), e.getLeftVisibleLeafColumns = t("getLeftVisibleLeafColumns", () => e.getLeftLeafColumns()), e.getRightVisibleLeafColumns = t("getRightVisibleLeafColumns", () => e.getRightLeafColumns()), e.getCenterVisibleLeafColumns = t("getCenterVisibleLeafColumns", () => e.getCenterLeafColumns()), e.setColumnVisibility = (n) => e.options.onColumnVisibilityChange == null ? void 0 : e.options.onColumnVisibilityChange(n), e.resetColumnVisibility = (n) => {
      var r;
      e.setColumnVisibility(n ? {} : (r = e.initialState.columnVisibility) != null ? r : {});
    }, e.toggleAllColumnsVisible = (n) => {
      var r;
      n = (r = n) != null ? r : !e.getIsAllColumnsVisible(), e.setColumnVisibility(e.getAllLeafColumns().reduce((o, i) => ({
        ...o,
        [i.id]: n || !(i.getCanHide != null && i.getCanHide())
      }), {}));
    }, e.getIsAllColumnsVisible = () => !e.getAllLeafColumns().some((n) => !(n.getIsVisible != null && n.getIsVisible())), e.getIsSomeColumnsVisible = () => e.getAllLeafColumns().some((n) => n.getIsVisible == null ? void 0 : n.getIsVisible()), e.getToggleAllColumnsVisibilityHandler = () => (n) => {
      var r;
      e.toggleAllColumnsVisible((r = n.target) == null ? void 0 : r.checked);
    };
  }
};
function _n(e, t) {
  return t ? t === "center" ? e.getCenterVisibleLeafColumns() : t === "left" ? e.getLeftVisibleLeafColumns() : e.getRightVisibleLeafColumns() : e.getVisibleLeafColumns();
}
const G0 = {
  createTable: (e) => {
    e._getGlobalFacetedRowModel = e.options.getFacetedRowModel && e.options.getFacetedRowModel(e, "__global__"), e.getGlobalFacetedRowModel = () => e.options.manualFiltering || !e._getGlobalFacetedRowModel ? e.getPreFilteredRowModel() : e._getGlobalFacetedRowModel(), e._getGlobalFacetedUniqueValues = e.options.getFacetedUniqueValues && e.options.getFacetedUniqueValues(e, "__global__"), e.getGlobalFacetedUniqueValues = () => e._getGlobalFacetedUniqueValues ? e._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), e._getGlobalFacetedMinMaxValues = e.options.getFacetedMinMaxValues && e.options.getFacetedMinMaxValues(e, "__global__"), e.getGlobalFacetedMinMaxValues = () => {
      if (e._getGlobalFacetedMinMaxValues)
        return e._getGlobalFacetedMinMaxValues();
    };
  }
}, q0 = {
  getInitialState: (e) => ({
    globalFilter: void 0,
    ...e
  }),
  getDefaultOptions: (e) => ({
    onGlobalFilterChange: He("globalFilter", e),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (t) => {
      var n;
      const r = (n = e.getCoreRowModel().flatRows[0]) == null || (n = n._getAllCellsByColumnId()[t.id]) == null ? void 0 : n.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (e, t) => {
    e.getCanGlobalFilter = () => {
      var n, r, o, i;
      return ((n = e.columnDef.enableGlobalFilter) != null ? n : !0) && ((r = t.options.enableGlobalFilter) != null ? r : !0) && ((o = t.options.enableFilters) != null ? o : !0) && ((i = t.options.getColumnCanGlobalFilter == null ? void 0 : t.options.getColumnCanGlobalFilter(e)) != null ? i : !0) && !!e.accessorFn;
    };
  },
  createTable: (e) => {
    e.getGlobalAutoFilterFn = () => lt.includesString, e.getGlobalFilterFn = () => {
      var t, n;
      const {
        globalFilterFn: r
      } = e.options;
      return Ir(r) ? r : r === "auto" ? e.getGlobalAutoFilterFn() : (t = (n = e.options.filterFns) == null ? void 0 : n[r]) != null ? t : lt[r];
    }, e.setGlobalFilter = (t) => {
      e.options.onGlobalFilterChange == null || e.options.onGlobalFilterChange(t);
    }, e.resetGlobalFilter = (t) => {
      e.setGlobalFilter(t ? void 0 : e.initialState.globalFilter);
    };
  }
}, Y0 = {
  getInitialState: (e) => ({
    expanded: {},
    ...e
  }),
  getDefaultOptions: (e) => ({
    onExpandedChange: He("expanded", e),
    paginateExpandedRows: !0
  }),
  createTable: (e) => {
    let t = !1, n = !1;
    e._autoResetExpanded = () => {
      var r, o;
      if (!t) {
        e._queue(() => {
          t = !0;
        });
        return;
      }
      if ((r = (o = e.options.autoResetAll) != null ? o : e.options.autoResetExpanded) != null ? r : !e.options.manualExpanding) {
        if (n) return;
        n = !0, e._queue(() => {
          e.resetExpanded(), n = !1;
        });
      }
    }, e.setExpanded = (r) => e.options.onExpandedChange == null ? void 0 : e.options.onExpandedChange(r), e.toggleAllRowsExpanded = (r) => {
      r ?? !e.getIsAllRowsExpanded() ? e.setExpanded(!0) : e.setExpanded({});
    }, e.resetExpanded = (r) => {
      var o, i;
      e.setExpanded(r ? {} : (o = (i = e.initialState) == null ? void 0 : i.expanded) != null ? o : {});
    }, e.getCanSomeRowsExpand = () => e.getPrePaginationRowModel().flatRows.some((r) => r.getCanExpand()), e.getToggleAllRowsExpandedHandler = () => (r) => {
      r.persist == null || r.persist(), e.toggleAllRowsExpanded();
    }, e.getIsSomeRowsExpanded = () => {
      const r = e.getState().expanded;
      return r === !0 || Object.values(r).some(Boolean);
    }, e.getIsAllRowsExpanded = () => {
      const r = e.getState().expanded;
      return typeof r == "boolean" ? r === !0 : !(!Object.keys(r).length || e.getRowModel().flatRows.some((o) => !o.getIsExpanded()));
    }, e.getExpandedDepth = () => {
      let r = 0;
      return (e.getState().expanded === !0 ? Object.keys(e.getRowModel().rowsById) : Object.keys(e.getState().expanded)).forEach((i) => {
        const s = i.split(".");
        r = Math.max(r, s.length);
      }), r;
    }, e.getPreExpandedRowModel = () => e.getSortedRowModel(), e.getExpandedRowModel = () => (!e._getExpandedRowModel && e.options.getExpandedRowModel && (e._getExpandedRowModel = e.options.getExpandedRowModel(e)), e.options.manualExpanding || !e._getExpandedRowModel ? e.getPreExpandedRowModel() : e._getExpandedRowModel());
  },
  createRow: (e, t) => {
    e.toggleExpanded = (n) => {
      t.setExpanded((r) => {
        var o;
        const i = r === !0 ? !0 : !!(r != null && r[e.id]);
        let s = {};
        if (r === !0 ? Object.keys(t.getRowModel().rowsById).forEach((l) => {
          s[l] = !0;
        }) : s = r, n = (o = n) != null ? o : !i, !i && n)
          return {
            ...s,
            [e.id]: !0
          };
        if (i && !n) {
          const {
            [e.id]: l,
            ...a
          } = s;
          return a;
        }
        return r;
      });
    }, e.getIsExpanded = () => {
      var n;
      const r = t.getState().expanded;
      return !!((n = t.options.getIsRowExpanded == null ? void 0 : t.options.getIsRowExpanded(e)) != null ? n : r === !0 || r != null && r[e.id]);
    }, e.getCanExpand = () => {
      var n, r, o;
      return (n = t.options.getRowCanExpand == null ? void 0 : t.options.getRowCanExpand(e)) != null ? n : ((r = t.options.enableExpanding) != null ? r : !0) && !!((o = e.subRows) != null && o.length);
    }, e.getIsAllParentsExpanded = () => {
      let n = !0, r = e;
      for (; n && r.parentId; )
        r = t.getRow(r.parentId, !0), n = r.getIsExpanded();
      return n;
    }, e.getToggleExpandedHandler = () => {
      const n = e.getCanExpand();
      return () => {
        n && e.toggleExpanded();
      };
    };
  }
}, Io = 0, Do = 10, Zr = () => ({
  pageIndex: Io,
  pageSize: Do
}), K0 = {
  getInitialState: (e) => ({
    ...e,
    pagination: {
      ...Zr(),
      ...e == null ? void 0 : e.pagination
    }
  }),
  getDefaultOptions: (e) => ({
    onPaginationChange: He("pagination", e)
  }),
  createTable: (e) => {
    let t = !1, n = !1;
    e._autoResetPageIndex = () => {
      var r, o;
      if (!t) {
        e._queue(() => {
          t = !0;
        });
        return;
      }
      if ((r = (o = e.options.autoResetAll) != null ? o : e.options.autoResetPageIndex) != null ? r : !e.options.manualPagination) {
        if (n) return;
        n = !0, e._queue(() => {
          e.resetPageIndex(), n = !1;
        });
      }
    }, e.setPagination = (r) => {
      const o = (i) => yt(r, i);
      return e.options.onPaginationChange == null ? void 0 : e.options.onPaginationChange(o);
    }, e.resetPagination = (r) => {
      var o;
      e.setPagination(r ? Zr() : (o = e.initialState.pagination) != null ? o : Zr());
    }, e.setPageIndex = (r) => {
      e.setPagination((o) => {
        let i = yt(r, o.pageIndex);
        const s = typeof e.options.pageCount > "u" || e.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : e.options.pageCount - 1;
        return i = Math.max(0, Math.min(i, s)), {
          ...o,
          pageIndex: i
        };
      });
    }, e.resetPageIndex = (r) => {
      var o, i;
      e.setPageIndex(r ? Io : (o = (i = e.initialState) == null || (i = i.pagination) == null ? void 0 : i.pageIndex) != null ? o : Io);
    }, e.resetPageSize = (r) => {
      var o, i;
      e.setPageSize(r ? Do : (o = (i = e.initialState) == null || (i = i.pagination) == null ? void 0 : i.pageSize) != null ? o : Do);
    }, e.setPageSize = (r) => {
      e.setPagination((o) => {
        const i = Math.max(1, yt(r, o.pageSize)), s = o.pageSize * o.pageIndex, l = Math.floor(s / i);
        return {
          ...o,
          pageIndex: l,
          pageSize: i
        };
      });
    }, e.setPageCount = (r) => e.setPagination((o) => {
      var i;
      let s = yt(r, (i = e.options.pageCount) != null ? i : -1);
      return typeof s == "number" && (s = Math.max(-1, s)), {
        ...o,
        pageCount: s
      };
    }), e.getPageOptions = le(() => [e.getPageCount()], (r) => {
      let o = [];
      return r && r > 0 && (o = [...new Array(r)].fill(null).map((i, s) => s)), o;
    }, ae(e.options, "debugTable")), e.getCanPreviousPage = () => e.getState().pagination.pageIndex > 0, e.getCanNextPage = () => {
      const {
        pageIndex: r
      } = e.getState().pagination, o = e.getPageCount();
      return o === -1 ? !0 : o === 0 ? !1 : r < o - 1;
    }, e.previousPage = () => e.setPageIndex((r) => r - 1), e.nextPage = () => e.setPageIndex((r) => r + 1), e.firstPage = () => e.setPageIndex(0), e.lastPage = () => e.setPageIndex(e.getPageCount() - 1), e.getPrePaginationRowModel = () => e.getExpandedRowModel(), e.getPaginationRowModel = () => (!e._getPaginationRowModel && e.options.getPaginationRowModel && (e._getPaginationRowModel = e.options.getPaginationRowModel(e)), e.options.manualPagination || !e._getPaginationRowModel ? e.getPrePaginationRowModel() : e._getPaginationRowModel()), e.getPageCount = () => {
      var r;
      return (r = e.options.pageCount) != null ? r : Math.ceil(e.getRowCount() / e.getState().pagination.pageSize);
    }, e.getRowCount = () => {
      var r;
      return (r = e.options.rowCount) != null ? r : e.getPrePaginationRowModel().rows.length;
    };
  }
}, Xr = () => ({
  top: [],
  bottom: []
}), Z0 = {
  getInitialState: (e) => ({
    rowPinning: Xr(),
    ...e
  }),
  getDefaultOptions: (e) => ({
    onRowPinningChange: He("rowPinning", e)
  }),
  createRow: (e, t) => {
    e.pin = (n, r, o) => {
      const i = r ? e.getLeafRows().map((a) => {
        let {
          id: c
        } = a;
        return c;
      }) : [], s = o ? e.getParentRows().map((a) => {
        let {
          id: c
        } = a;
        return c;
      }) : [], l = /* @__PURE__ */ new Set([...s, e.id, ...i]);
      t.setRowPinning((a) => {
        var c, u;
        if (n === "bottom") {
          var d, p;
          return {
            top: ((d = a == null ? void 0 : a.top) != null ? d : []).filter((w) => !(l != null && l.has(w))),
            bottom: [...((p = a == null ? void 0 : a.bottom) != null ? p : []).filter((w) => !(l != null && l.has(w))), ...Array.from(l)]
          };
        }
        if (n === "top") {
          var f, v;
          return {
            top: [...((f = a == null ? void 0 : a.top) != null ? f : []).filter((w) => !(l != null && l.has(w))), ...Array.from(l)],
            bottom: ((v = a == null ? void 0 : a.bottom) != null ? v : []).filter((w) => !(l != null && l.has(w)))
          };
        }
        return {
          top: ((c = a == null ? void 0 : a.top) != null ? c : []).filter((w) => !(l != null && l.has(w))),
          bottom: ((u = a == null ? void 0 : a.bottom) != null ? u : []).filter((w) => !(l != null && l.has(w)))
        };
      });
    }, e.getCanPin = () => {
      var n;
      const {
        enableRowPinning: r,
        enablePinning: o
      } = t.options;
      return typeof r == "function" ? r(e) : (n = r ?? o) != null ? n : !0;
    }, e.getIsPinned = () => {
      const n = [e.id], {
        top: r,
        bottom: o
      } = t.getState().rowPinning, i = n.some((l) => r == null ? void 0 : r.includes(l)), s = n.some((l) => o == null ? void 0 : o.includes(l));
      return i ? "top" : s ? "bottom" : !1;
    }, e.getPinnedIndex = () => {
      var n, r;
      const o = e.getIsPinned();
      if (!o) return -1;
      const i = (n = o === "top" ? t.getTopRows() : t.getBottomRows()) == null ? void 0 : n.map((s) => {
        let {
          id: l
        } = s;
        return l;
      });
      return (r = i == null ? void 0 : i.indexOf(e.id)) != null ? r : -1;
    };
  },
  createTable: (e) => {
    e.setRowPinning = (t) => e.options.onRowPinningChange == null ? void 0 : e.options.onRowPinningChange(t), e.resetRowPinning = (t) => {
      var n, r;
      return e.setRowPinning(t ? Xr() : (n = (r = e.initialState) == null ? void 0 : r.rowPinning) != null ? n : Xr());
    }, e.getIsSomeRowsPinned = (t) => {
      var n;
      const r = e.getState().rowPinning;
      if (!t) {
        var o, i;
        return !!((o = r.top) != null && o.length || (i = r.bottom) != null && i.length);
      }
      return !!((n = r[t]) != null && n.length);
    }, e._getPinnedRows = (t, n, r) => {
      var o;
      return ((o = e.options.keepPinnedRows) == null || o ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (n ?? []).map((s) => {
          const l = e.getRow(s, !0);
          return l.getIsAllParentsExpanded() ? l : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (n ?? []).map((s) => t.find((l) => l.id === s))
      )).filter(Boolean).map((s) => ({
        ...s,
        position: r
      }));
    }, e.getTopRows = le(() => [e.getRowModel().rows, e.getState().rowPinning.top], (t, n) => e._getPinnedRows(t, n, "top"), ae(e.options, "debugRows")), e.getBottomRows = le(() => [e.getRowModel().rows, e.getState().rowPinning.bottom], (t, n) => e._getPinnedRows(t, n, "bottom"), ae(e.options, "debugRows")), e.getCenterRows = le(() => [e.getRowModel().rows, e.getState().rowPinning.top, e.getState().rowPinning.bottom], (t, n, r) => {
      const o = /* @__PURE__ */ new Set([...n ?? [], ...r ?? []]);
      return t.filter((i) => !o.has(i.id));
    }, ae(e.options, "debugRows"));
  }
}, X0 = {
  getInitialState: (e) => ({
    rowSelection: {},
    ...e
  }),
  getDefaultOptions: (e) => ({
    onRowSelectionChange: He("rowSelection", e),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (e) => {
    e.setRowSelection = (t) => e.options.onRowSelectionChange == null ? void 0 : e.options.onRowSelectionChange(t), e.resetRowSelection = (t) => {
      var n;
      return e.setRowSelection(t ? {} : (n = e.initialState.rowSelection) != null ? n : {});
    }, e.toggleAllRowsSelected = (t) => {
      e.setRowSelection((n) => {
        t = typeof t < "u" ? t : !e.getIsAllRowsSelected();
        const r = {
          ...n
        }, o = e.getPreGroupedRowModel().flatRows;
        return t ? o.forEach((i) => {
          i.getCanSelect() && (r[i.id] = !0);
        }) : o.forEach((i) => {
          delete r[i.id];
        }), r;
      });
    }, e.toggleAllPageRowsSelected = (t) => e.setRowSelection((n) => {
      const r = typeof t < "u" ? t : !e.getIsAllPageRowsSelected(), o = {
        ...n
      };
      return e.getRowModel().rows.forEach((i) => {
        Ao(o, i.id, r, !0, e);
      }), o;
    }), e.getPreSelectedRowModel = () => e.getCoreRowModel(), e.getSelectedRowModel = le(() => [e.getState().rowSelection, e.getCoreRowModel()], (t, n) => Object.keys(t).length ? Jr(e, n) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ae(e.options, "debugTable")), e.getFilteredSelectedRowModel = le(() => [e.getState().rowSelection, e.getFilteredRowModel()], (t, n) => Object.keys(t).length ? Jr(e, n) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ae(e.options, "debugTable")), e.getGroupedSelectedRowModel = le(() => [e.getState().rowSelection, e.getSortedRowModel()], (t, n) => Object.keys(t).length ? Jr(e, n) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ae(e.options, "debugTable")), e.getIsAllRowsSelected = () => {
      const t = e.getFilteredRowModel().flatRows, {
        rowSelection: n
      } = e.getState();
      let r = !!(t.length && Object.keys(n).length);
      return r && t.some((o) => o.getCanSelect() && !n[o.id]) && (r = !1), r;
    }, e.getIsAllPageRowsSelected = () => {
      const t = e.getPaginationRowModel().flatRows.filter((o) => o.getCanSelect()), {
        rowSelection: n
      } = e.getState();
      let r = !!t.length;
      return r && t.some((o) => !n[o.id]) && (r = !1), r;
    }, e.getIsSomeRowsSelected = () => {
      var t;
      const n = Object.keys((t = e.getState().rowSelection) != null ? t : {}).length;
      return n > 0 && n < e.getFilteredRowModel().flatRows.length;
    }, e.getIsSomePageRowsSelected = () => {
      const t = e.getPaginationRowModel().flatRows;
      return e.getIsAllPageRowsSelected() ? !1 : t.filter((n) => n.getCanSelect()).some((n) => n.getIsSelected() || n.getIsSomeSelected());
    }, e.getToggleAllRowsSelectedHandler = () => (t) => {
      e.toggleAllRowsSelected(t.target.checked);
    }, e.getToggleAllPageRowsSelectedHandler = () => (t) => {
      e.toggleAllPageRowsSelected(t.target.checked);
    };
  },
  createRow: (e, t) => {
    e.toggleSelected = (n, r) => {
      const o = e.getIsSelected();
      t.setRowSelection((i) => {
        var s;
        if (n = typeof n < "u" ? n : !o, e.getCanSelect() && o === n)
          return i;
        const l = {
          ...i
        };
        return Ao(l, e.id, n, (s = r == null ? void 0 : r.selectChildren) != null ? s : !0, t), l;
      });
    }, e.getIsSelected = () => {
      const {
        rowSelection: n
      } = t.getState();
      return Si(e, n);
    }, e.getIsSomeSelected = () => {
      const {
        rowSelection: n
      } = t.getState();
      return Fo(e, n) === "some";
    }, e.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: n
      } = t.getState();
      return Fo(e, n) === "all";
    }, e.getCanSelect = () => {
      var n;
      return typeof t.options.enableRowSelection == "function" ? t.options.enableRowSelection(e) : (n = t.options.enableRowSelection) != null ? n : !0;
    }, e.getCanSelectSubRows = () => {
      var n;
      return typeof t.options.enableSubRowSelection == "function" ? t.options.enableSubRowSelection(e) : (n = t.options.enableSubRowSelection) != null ? n : !0;
    }, e.getCanMultiSelect = () => {
      var n;
      return typeof t.options.enableMultiRowSelection == "function" ? t.options.enableMultiRowSelection(e) : (n = t.options.enableMultiRowSelection) != null ? n : !0;
    }, e.getToggleSelectedHandler = () => {
      const n = e.getCanSelect();
      return (r) => {
        var o;
        n && e.toggleSelected((o = r.target) == null ? void 0 : o.checked);
      };
    };
  }
}, Ao = (e, t, n, r, o) => {
  var i;
  const s = o.getRow(t, !0);
  n ? (s.getCanMultiSelect() || Object.keys(e).forEach((l) => delete e[l]), s.getCanSelect() && (e[t] = !0)) : delete e[t], r && (i = s.subRows) != null && i.length && s.getCanSelectSubRows() && s.subRows.forEach((l) => Ao(e, l.id, n, r, o));
};
function Jr(e, t) {
  const n = e.getState().rowSelection, r = [], o = {}, i = function(s, l) {
    return s.map((a) => {
      var c;
      const u = Si(a, n);
      if (u && (r.push(a), o[a.id] = a), (c = a.subRows) != null && c.length && (a = {
        ...a,
        subRows: i(a.subRows)
      }), u)
        return a;
    }).filter(Boolean);
  };
  return {
    rows: i(t.rows),
    flatRows: r,
    rowsById: o
  };
}
function Si(e, t) {
  var n;
  return (n = t[e.id]) != null ? n : !1;
}
function Fo(e, t, n) {
  var r;
  if (!((r = e.subRows) != null && r.length)) return !1;
  let o = !0, i = !1;
  return e.subRows.forEach((s) => {
    if (!(i && !o) && (s.getCanSelect() && (Si(s, t) ? i = !0 : o = !1), s.subRows && s.subRows.length)) {
      const l = Fo(s, t);
      l === "all" ? i = !0 : (l === "some" && (i = !0), o = !1);
    }
  }), o ? "all" : i ? "some" : !1;
}
const Po = /([0-9]+)/gm, J0 = (e, t, n) => Vc(St(e.getValue(n)).toLowerCase(), St(t.getValue(n)).toLowerCase()), Q0 = (e, t, n) => Vc(St(e.getValue(n)), St(t.getValue(n))), ew = (e, t, n) => Ci(St(e.getValue(n)).toLowerCase(), St(t.getValue(n)).toLowerCase()), tw = (e, t, n) => Ci(St(e.getValue(n)), St(t.getValue(n))), nw = (e, t, n) => {
  const r = e.getValue(n), o = t.getValue(n);
  return r > o ? 1 : r < o ? -1 : 0;
}, rw = (e, t, n) => Ci(e.getValue(n), t.getValue(n));
function Ci(e, t) {
  return e === t ? 0 : e > t ? 1 : -1;
}
function St(e) {
  return typeof e == "number" ? isNaN(e) || e === 1 / 0 || e === -1 / 0 ? "" : String(e) : typeof e == "string" ? e : "";
}
function Vc(e, t) {
  const n = e.split(Po).filter(Boolean), r = t.split(Po).filter(Boolean);
  for (; n.length && r.length; ) {
    const o = n.shift(), i = r.shift(), s = parseInt(o, 10), l = parseInt(i, 10), a = [s, l].sort();
    if (isNaN(a[0])) {
      if (o > i)
        return 1;
      if (i > o)
        return -1;
      continue;
    }
    if (isNaN(a[1]))
      return isNaN(s) ? -1 : 1;
    if (s > l)
      return 1;
    if (l > s)
      return -1;
  }
  return n.length - r.length;
}
const dn = {
  alphanumeric: J0,
  alphanumericCaseSensitive: Q0,
  text: ew,
  textCaseSensitive: tw,
  datetime: nw,
  basic: rw
}, ow = {
  getInitialState: (e) => ({
    sorting: [],
    ...e
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (e) => ({
    onSortingChange: He("sorting", e),
    isMultiSortEvent: (t) => t.shiftKey
  }),
  createColumn: (e, t) => {
    e.getAutoSortingFn = () => {
      const n = t.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const o of n) {
        const i = o == null ? void 0 : o.getValue(e.id);
        if (Object.prototype.toString.call(i) === "[object Date]")
          return dn.datetime;
        if (typeof i == "string" && (r = !0, i.split(Po).length > 1))
          return dn.alphanumeric;
      }
      return r ? dn.text : dn.basic;
    }, e.getAutoSortDir = () => {
      const n = t.getFilteredRowModel().flatRows[0];
      return typeof (n == null ? void 0 : n.getValue(e.id)) == "string" ? "asc" : "desc";
    }, e.getSortingFn = () => {
      var n, r;
      if (!e)
        throw new Error();
      return Ir(e.columnDef.sortingFn) ? e.columnDef.sortingFn : e.columnDef.sortingFn === "auto" ? e.getAutoSortingFn() : (n = (r = t.options.sortingFns) == null ? void 0 : r[e.columnDef.sortingFn]) != null ? n : dn[e.columnDef.sortingFn];
    }, e.toggleSorting = (n, r) => {
      const o = e.getNextSortingOrder(), i = typeof n < "u" && n !== null;
      t.setSorting((s) => {
        const l = s == null ? void 0 : s.find((f) => f.id === e.id), a = s == null ? void 0 : s.findIndex((f) => f.id === e.id);
        let c = [], u, d = i ? n : o === "desc";
        if (s != null && s.length && e.getCanMultiSort() && r ? l ? u = "toggle" : u = "add" : s != null && s.length && a !== s.length - 1 ? u = "replace" : l ? u = "toggle" : u = "replace", u === "toggle" && (i || o || (u = "remove")), u === "add") {
          var p;
          c = [...s, {
            id: e.id,
            desc: d
          }], c.splice(0, c.length - ((p = t.options.maxMultiSortColCount) != null ? p : Number.MAX_SAFE_INTEGER));
        } else u === "toggle" ? c = s.map((f) => f.id === e.id ? {
          ...f,
          desc: d
        } : f) : u === "remove" ? c = s.filter((f) => f.id !== e.id) : c = [{
          id: e.id,
          desc: d
        }];
        return c;
      });
    }, e.getFirstSortDir = () => {
      var n, r;
      return ((n = (r = e.columnDef.sortDescFirst) != null ? r : t.options.sortDescFirst) != null ? n : e.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, e.getNextSortingOrder = (n) => {
      var r, o;
      const i = e.getFirstSortDir(), s = e.getIsSorted();
      return s ? s !== i && ((r = t.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(n && (o = t.options.enableMultiRemove) != null) || o) ? !1 : s === "desc" ? "asc" : "desc" : i;
    }, e.getCanSort = () => {
      var n, r;
      return ((n = e.columnDef.enableSorting) != null ? n : !0) && ((r = t.options.enableSorting) != null ? r : !0) && !!e.accessorFn;
    }, e.getCanMultiSort = () => {
      var n, r;
      return (n = (r = e.columnDef.enableMultiSort) != null ? r : t.options.enableMultiSort) != null ? n : !!e.accessorFn;
    }, e.getIsSorted = () => {
      var n;
      const r = (n = t.getState().sorting) == null ? void 0 : n.find((o) => o.id === e.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, e.getSortIndex = () => {
      var n, r;
      return (n = (r = t.getState().sorting) == null ? void 0 : r.findIndex((o) => o.id === e.id)) != null ? n : -1;
    }, e.clearSorting = () => {
      t.setSorting((n) => n != null && n.length ? n.filter((r) => r.id !== e.id) : []);
    }, e.getToggleSortingHandler = () => {
      const n = e.getCanSort();
      return (r) => {
        n && (r.persist == null || r.persist(), e.toggleSorting == null || e.toggleSorting(void 0, e.getCanMultiSort() ? t.options.isMultiSortEvent == null ? void 0 : t.options.isMultiSortEvent(r) : !1));
      };
    };
  },
  createTable: (e) => {
    e.setSorting = (t) => e.options.onSortingChange == null ? void 0 : e.options.onSortingChange(t), e.resetSorting = (t) => {
      var n, r;
      e.setSorting(t ? [] : (n = (r = e.initialState) == null ? void 0 : r.sorting) != null ? n : []);
    }, e.getPreSortedRowModel = () => e.getGroupedRowModel(), e.getSortedRowModel = () => (!e._getSortedRowModel && e.options.getSortedRowModel && (e._getSortedRowModel = e.options.getSortedRowModel(e)), e.options.manualSorting || !e._getSortedRowModel ? e.getPreSortedRowModel() : e._getSortedRowModel());
  }
}, iw = [
  R0,
  W0,
  z0,
  B0,
  T0,
  M0,
  G0,
  //depends on ColumnFaceting
  q0,
  //depends on ColumnFiltering
  ow,
  V0,
  //depends on RowSorting
  Y0,
  K0,
  Z0,
  X0,
  j0
];
function sw(e) {
  var t, n;
  const r = [...iw, ...(t = e._features) != null ? t : []];
  let o = {
    _features: r
  };
  const i = o._features.reduce((p, f) => Object.assign(p, f.getDefaultOptions == null ? void 0 : f.getDefaultOptions(o)), {}), s = (p) => o.options.mergeOptions ? o.options.mergeOptions(i, p) : {
    ...i,
    ...p
  };
  let a = {
    ...{},
    ...(n = e.initialState) != null ? n : {}
  };
  o._features.forEach((p) => {
    var f;
    a = (f = p.getInitialState == null ? void 0 : p.getInitialState(a)) != null ? f : a;
  });
  const c = [];
  let u = !1;
  const d = {
    _features: r,
    options: {
      ...i,
      ...e
    },
    initialState: a,
    _queue: (p) => {
      c.push(p), u || (u = !0, Promise.resolve().then(() => {
        for (; c.length; )
          c.shift()();
        u = !1;
      }).catch((f) => setTimeout(() => {
        throw f;
      })));
    },
    reset: () => {
      o.setState(o.initialState);
    },
    setOptions: (p) => {
      const f = yt(p, o.options);
      o.options = s(f);
    },
    getState: () => o.options.state,
    setState: (p) => {
      o.options.onStateChange == null || o.options.onStateChange(p);
    },
    _getRowId: (p, f, v) => {
      var w;
      return (w = o.options.getRowId == null ? void 0 : o.options.getRowId(p, f, v)) != null ? w : `${v ? [v.id, f].join(".") : f}`;
    },
    getCoreRowModel: () => (o._getCoreRowModel || (o._getCoreRowModel = o.options.getCoreRowModel(o)), o._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => o.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (p, f) => {
      let v = (f ? o.getPrePaginationRowModel() : o.getRowModel()).rowsById[p];
      if (!v && (v = o.getCoreRowModel().rowsById[p], !v))
        throw new Error();
      return v;
    },
    _getDefaultColumnDef: le(() => [o.options.defaultColumn], (p) => {
      var f;
      return p = (f = p) != null ? f : {}, {
        header: (v) => {
          const w = v.header.column.columnDef;
          return w.accessorKey ? w.accessorKey : w.accessorFn ? w.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (v) => {
          var w, m;
          return (w = (m = v.renderValue()) == null || m.toString == null ? void 0 : m.toString()) != null ? w : null;
        },
        ...o._features.reduce((v, w) => Object.assign(v, w.getDefaultColumnDef == null ? void 0 : w.getDefaultColumnDef()), {}),
        ...p
      };
    }, ae(e, "debugColumns")),
    _getColumnDefs: () => o.options.columns,
    getAllColumns: le(() => [o._getColumnDefs()], (p) => {
      const f = function(v, w, m) {
        return m === void 0 && (m = 0), v.map((_) => {
          const b = E0(o, _, m, w), S = _;
          return b.columns = S.columns ? f(S.columns, b, m + 1) : [], b;
        });
      };
      return f(p);
    }, ae(e, "debugColumns")),
    getAllFlatColumns: le(() => [o.getAllColumns()], (p) => p.flatMap((f) => f.getFlatColumns()), ae(e, "debugColumns")),
    _getAllFlatColumnsById: le(() => [o.getAllFlatColumns()], (p) => p.reduce((f, v) => (f[v.id] = v, f), {}), ae(e, "debugColumns")),
    getAllLeafColumns: le(() => [o.getAllColumns(), o._getOrderColumnsFn()], (p, f) => {
      let v = p.flatMap((w) => w.getLeafColumns());
      return f(v);
    }, ae(e, "debugColumns")),
    getColumn: (p) => o._getAllFlatColumnsById()[p]
  };
  Object.assign(o, d);
  for (let p = 0; p < o._features.length; p++) {
    const f = o._features[p];
    f == null || f.createTable == null || f.createTable(o);
  }
  return o;
}
function lw() {
  return (e) => le(() => [e.options.data], (t) => {
    const n = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(o, i, s) {
      i === void 0 && (i = 0);
      const l = [];
      for (let c = 0; c < o.length; c++) {
        const u = $0(e, e._getRowId(o[c], c, s), o[c], c, i, void 0, s == null ? void 0 : s.id);
        if (n.flatRows.push(u), n.rowsById[u.id] = u, l.push(u), e.options.getSubRows) {
          var a;
          u.originalSubRows = e.options.getSubRows(o[c], c), (a = u.originalSubRows) != null && a.length && (u.subRows = r(u.originalSubRows, i + 1, u));
        }
      }
      return l;
    };
    return n.rows = r(t), n;
  }, ae(e.options, "debugTable", "getRowModel", () => e._autoResetPageIndex()));
}
function aw() {
  return (e) => le(() => [e.getState().sorting, e.getPreSortedRowModel()], (t, n) => {
    if (!n.rows.length || !(t != null && t.length))
      return n;
    const r = e.getState().sorting, o = [], i = r.filter((a) => {
      var c;
      return (c = e.getColumn(a.id)) == null ? void 0 : c.getCanSort();
    }), s = {};
    i.forEach((a) => {
      const c = e.getColumn(a.id);
      c && (s[a.id] = {
        sortUndefined: c.columnDef.sortUndefined,
        invertSorting: c.columnDef.invertSorting,
        sortingFn: c.getSortingFn()
      });
    });
    const l = (a) => {
      const c = a.map((u) => ({
        ...u
      }));
      return c.sort((u, d) => {
        for (let f = 0; f < i.length; f += 1) {
          var p;
          const v = i[f], w = s[v.id], m = w.sortUndefined, _ = (p = v == null ? void 0 : v.desc) != null ? p : !1;
          let b = 0;
          if (m) {
            const S = u.getValue(v.id), E = d.getValue(v.id), M = S === void 0, I = E === void 0;
            if (M || I) {
              if (m === "first") return M ? -1 : 1;
              if (m === "last") return M ? 1 : -1;
              b = M && I ? 0 : M ? m : -m;
            }
          }
          if (b === 0 && (b = w.sortingFn(u, d, v.id)), b !== 0)
            return _ && (b *= -1), w.invertSorting && (b *= -1), b;
        }
        return u.index - d.index;
      }), c.forEach((u) => {
        var d;
        o.push(u), (d = u.subRows) != null && d.length && (u.subRows = l(u.subRows));
      }), c;
    };
    return {
      rows: l(n.rows),
      flatRows: o,
      rowsById: n.rowsById
    };
  }, ae(e.options, "debugTable", "getSortedRowModel", () => e._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function Fs(e, t) {
  return e ? cw(e) ? /* @__PURE__ */ B(e, t) : e : null;
}
function cw(e) {
  return uw(e) || typeof e == "function" || dw(e);
}
function uw(e) {
  return typeof e == "function" && (() => {
    const t = Object.getPrototypeOf(e);
    return t.prototype && t.prototype.isReactComponent;
  })();
}
function dw(e) {
  return typeof e == "object" && typeof e.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(e.$$typeof.description);
}
function fw(e) {
  const t = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...e
  }, [n] = K(() => ({
    current: sw(t)
  })), [r, o] = K(() => n.current.initialState);
  return n.current.setOptions((i) => ({
    ...i,
    ...e,
    state: {
      ...r,
      ...e.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (s) => {
      o(s), e.onStateChange == null || e.onStateChange(s);
    }
  })), n.current;
}
const hw = 500, Ps = 10;
function pw(e, { disabled: t = !1 } = {}) {
  const n = U(null), r = U(0), o = U(0), i = U(!1), s = te(
    (c) => {
      if (t) return;
      const u = c.touches[0];
      r.current = u.clientX, o.current = u.clientY, i.current = !1, n.current = setTimeout(() => {
        i.current || e();
      }, hw);
    },
    [e, t]
  ), l = te(() => {
    n.current && (clearTimeout(n.current), n.current = null);
  }, []), a = te(
    (c) => {
      const u = c.touches[0], d = Math.abs(u.clientX - r.current), p = Math.abs(u.clientY - o.current);
      (d > Ps || p > Ps) && (i.current = !0, l());
    },
    [l]
  );
  return {
    onTouchStart: s,
    onTouchMove: a,
    onTouchEnd: l,
    onTouchCancel: l,
    onMouseLeave: l
  };
}
const Hc = ge(null);
function mw({
  value: e,
  children: t
}) {
  return /* @__PURE__ */ h(Hc.Provider, { value: e, children: t });
}
function zc() {
  const e = he(Hc);
  if (!e)
    throw new Error(
      "useGridSelectionContext must be used within a GridSelectionProvider"
    );
  return e;
}
function ks(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function Be(e, t) {
  return {
    row: ks(e.row, 0, Math.max(0, t.rowCount - 1)),
    col: ks(e.col, 0, Math.max(0, t.colCount - 1))
  };
}
const Bc = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 }
};
function Qn(e, t, n) {
  const r = Bc[t];
  return Be(
    { row: e.row + r.row, col: e.col + r.col },
    n
  );
}
function gw(e, t) {
  const n = e ?? t;
  return {
    top: Math.min(n.row, t.row),
    left: Math.min(n.col, t.col),
    bottom: Math.max(n.row, t.row),
    right: Math.max(n.col, t.col)
  };
}
function vw(e, t) {
  return e.row >= t.top && e.row <= t.bottom && e.col >= t.left && e.col <= t.right;
}
function ko(e, t) {
  return e.row >= 0 && e.row < t.rowCount && e.col >= 0 && e.col < t.colCount;
}
function ww(e, t, n, r) {
  const o = Bc[t], i = (u, d) => ko({ row: u, col: d }, n), s = { row: e.row + o.row, col: e.col + o.col };
  if (!i(s.row, s.col))
    return e;
  const l = r(s.row, s.col);
  let a = { ...e }, c = { ...s };
  for (; i(c.row, c.col); ) {
    const u = r(c.row, c.col);
    if (l) {
      if (!u)
        return c;
    } else if (u)
      return a;
    a = { ...c }, c = {
      row: c.row + o.row,
      col: c.col + o.col
    };
  }
  return a;
}
function yw(e, t) {
  return Math.max(1, Math.floor(e / t));
}
function bw(e) {
  return e.type === "boolean" || e.type === "enum" || e.type === "reference";
}
function Ns(e) {
  return bw(e) || $r(e);
}
function _w({
  coord: e,
  gridDims: t,
  widthPx: n,
  ariaColIndex: r,
  tdClassName: o,
  rowId: i,
  sheetDefinition: s,
  columnDefinition: l,
  value: a,
  onUpdated: c,
  allData: u,
  clearRowsSelection: d,
  errorsText: p,
  enumLabelDict: f
}) {
  const { t: v } = be(), { availableActions: w } = ze(), m = zc(), _ = m.isEditing(e), b = m.isActive(e), S = m.isSelected(e), E = U(null), M = U(null), I = U(!1), O = bi(l) || !w.includes("editRows");
  function x(z) {
    O || m.startEdit(e, z);
  }
  function g() {
    m.stopEditing();
  }
  se(() => {
    _ && (I.current = !1, d(), E.current && E.current.focus());
  }, [_]);
  const { displayValue: y, valueEmpty: C } = wc(
    s,
    l,
    a,
    f
  ), R = pw(
    () => {
      O || x("preserve");
    },
    { disabled: O }
  ), L = p ? "hc:bg-hello-csv-danger-extra-light" : O ? "hc:bg-hello-csv-muted" : "", D = b ? "hc:z-1" : "";
  function k(z) {
    I.current = !0, c(_i(l, String(z ?? ""))), g();
  }
  function F(z) {
    var G;
    if (_) {
      if (z.key === "Escape") {
        I.current = !0, g(), z.preventDefault(), z.stopPropagation();
        return;
      }
      if (!Ns(l) && (z.key === "Enter" || z.key === "Tab")) {
        z.preventDefault(), z.stopPropagation(), k(((G = E.current) == null ? void 0 : G.value) ?? "");
        const re = z.key === "Tab" ? z.shiftKey ? "left" : "right" : z.shiftKey ? "up" : "down";
        m.setActive(Qn(e, re, t));
      }
    }
  }
  function N(z) {
    _ || z.button !== 0 || (z.shiftKey ? m.extendTo(e) : m.beginDrag(e), z.preventDefault());
  }
  function P() {
    _ || m.dragTo(e);
  }
  function A(z) {
    var re;
    if (!_ || !Ns(l)) return;
    const G = z.relatedTarget;
    G && ((re = M.current) != null && re.contains(G)) || G instanceof Element && G.closest(`[${Ya}]`) || g();
  }
  function H(z) {
    _ || (z.detail > 1 ? x("preserve") : z.shiftKey ? m.extendTo(e) : m.setActive(e));
  }
  function V(z, { close: G = !0 } = {}) {
    I.current = !0, c(z), G && g();
  }
  const $ = (() => {
    const z = m.state.editInitialValue;
    return z && typeof z == "object" && "char" in z ? z.char : void 0;
  })(), T = U(a);
  _ || (T.current = a);
  const q = $ ?? T.current, X = {
    ref: M,
    role: "gridcell",
    "aria-colindex": r,
    "aria-selected": S,
    "data-cell-row": e.row,
    "data-cell-col": e.col,
    tabIndex: b ? 0 : -1,
    onKeyDown: F,
    onClick: H,
    onMouseDown: N,
    onMouseEnter: P,
    // focusout (bubbles) rather than blur (doesn't) so we catch the combobox
    // input losing focus to somewhere outside the cell.
    onFocusOut: A,
    className: `hc:relative hc:flex hc:h-full hc:w-full hc:items-stretch hc:outline-none ${D}`
  }, ce = b ? /* @__PURE__ */ h("div", { className: "hc:ring-hello-csv-primary hc:pointer-events-none hc:absolute hc:inset-0 hc:ring-2 hc:ring-inset" }) : S ? /* @__PURE__ */ h("div", { className: "hc:bg-hello-csv-primary/20 hc:pointer-events-none hc:absolute hc:inset-0" }) : null;
  function ie() {
    if (l.type === "boolean") {
      const z = [!0, !1].map((G) => {
        var re, Y;
        return {
          label: G ? ((re = l.typeArguments) == null ? void 0 : re.trueLabel) ?? Xa : ((Y = l.typeArguments) == null ? void 0 : Y.falseLabel) ?? Ja,
          value: G
        };
      });
      return /* @__PURE__ */ h(
        At,
        {
          autoFocus: !0,
          immediate: !0,
          options: z,
          value: a,
          onChange: (G) => V(G ?? "")
        }
      );
    }
    if (l.type === "reference") {
      const z = vc(
        l,
        u
      ), G = ac(l, f), re = z.map((Y) => ({
        label: String(Mo(G, Y)),
        value: Y
      }));
      return /* @__PURE__ */ h(
        At,
        {
          autoFocus: !0,
          immediate: !0,
          searchable: !0,
          searchInputAsFilter: !0,
          clearable: !0,
          options: re,
          value: a,
          onChange: (Y) => (
            // null (deselect) -> undefined so the field is unset, not empty.
            V(Y ?? void 0)
          )
        }
      );
    }
    if (l.type === "enum") {
      const { values: z, multiple: G, allowOther: re } = l.typeArguments;
      if (G) {
        const Y = bv(
          a,
          z,
          (W) => v("components.select.invalidOption", { value: W }),
          /* @__PURE__ */ h(
            yg,
            {
              className: "hc:text-hello-csv-danger hc:mr-2 hc:h-5 hc:w-5 hc:shrink-0",
              "aria-hidden": "true"
            }
          )
        );
        return /* @__PURE__ */ h(
          At,
          {
            autoFocus: !0,
            immediate: !0,
            searchable: !0,
            searchInputAsFilter: !0,
            clearable: !0,
            multiple: !0,
            options: Y,
            value: a,
            onChange: (W) => V(W ?? [], { close: !1 })
          }
        );
      }
      return /* @__PURE__ */ h(
        At,
        {
          autoFocus: !0,
          immediate: !0,
          searchable: !0,
          searchInputAsFilter: !0,
          clearable: !0,
          creatable: re,
          options: z,
          value: a,
          onChange: (Y) => (
            // null (deselect) -> undefined so the field is unset, not empty.
            V(
              Y ?? void 0
            )
          )
        }
      );
    }
    if ($r(l)) {
      const z = l.typeArguments ?? {};
      return /* @__PURE__ */ h(
        Bg,
        {
          mode: l.type,
          value: typeof a == "string" ? a : "",
          seedText: $,
          ...z,
          "aria-label": `edit row ${Number(i) + 1}'s ${l.label}`,
          onCommit: (G) => k(G)
        }
      );
    }
    return /* @__PURE__ */ h(
      ec,
      {
        "aria-label": `edit row ${Number(i) + 1}'s ${l.label}`,
        type: l.type === "number" ? "number" : "text",
        classes: "hc:block hc:w-full",
        value: q,
        onBlur: (z) => {
          I.current || k(z);
        },
        ref: E
      }
    );
  }
  return _ ? /* @__PURE__ */ h(
    "td",
    {
      role: "presentation",
      className: o,
      style: { width: n },
      children: /* @__PURE__ */ h("div", { ...X, children: /* @__PURE__ */ h("div", { className: "hc:w-full", children: ie() }) })
    }
  ) : /* @__PURE__ */ h("td", { role: "presentation", className: o, style: { width: n }, children: /* @__PURE__ */ h(
    Gg,
    {
      focusable: !1,
      variant: p ? "error" : "info",
      placement: e.row > 0 && e.row >= t.rowCount - 1 ? "top" : "bottom",
      tooltipText: p || (O ? v("sheet.readOnly") : ""),
      children: /* @__PURE__ */ h("div", { ...X, children: [
        /* @__PURE__ */ h(
          "div",
          {
            "aria-label": `row ${Number(i) + 1} ${l.label} ${y}`,
            ...R,
            className: `hc:h-full hc:w-full hc:py-4 hc:pr-3 hc:pl-4 ${L} hc:touch-manipulation hc:truncate hc:overflow-hidden hc:whitespace-nowrap`,
            title: C ? void 0 : `${y}`,
            children: l.customRender ? l.customRender(a, y) : y
          }
        ),
        ce
      ] })
    }
  ) });
}
function xw({
  table: e,
  sheetDefinition: t,
  allData: n,
  sheetValidationErrors: r,
  onCellValueChanged: o,
  setSelectedRows: i,
  tableContainerRef: s,
  enumLabelDict: l,
  gridDims: a,
  hasCheckboxColumn: c
}) {
  const { t: u } = be(), d = zc();
  function p(g, y) {
    return r.filter(
      (C) => C.columnId === g && C.rowIndex === y
    );
  }
  const f = "hc:bg-hello-csv-muted hc:py-3.5 hc:pr-3 hc:pl-4 hc:text-left hc:text-sm hc:font-semibold hc:text-hello-csv-text hc:whitespace-nowrap hc:border-y hc:border-hello-csv-border-strong", v = "hc:text-sm hc:font-medium hc:whitespace-nowrap hc:text-hello-csv-text hc:border-b hc:border-hello-csv-border-strong", w = e.getRowModel().rows, m = Ul({
    count: w.length,
    getScrollElement: () => s.current,
    estimateSize: () => Ka,
    measureElement: (g) => g == null ? void 0 : g.getBoundingClientRect().height,
    overscan: 20
  }), _ = d.state.active, b = d.state.editing;
  se(() => {
    if (!_ || b) return;
    m.scrollToIndex(_.row, { align: "auto" });
    let g = 0, y = 0;
    const C = () => {
      const R = s.current, L = R == null ? void 0 : R.querySelector(
        `[data-cell-row="${_.row}"][data-cell-col="${_.col}"]`
      );
      L ? (document.activeElement !== L && L.focus({ preventScroll: !0 }), S(R, L)) : y++ < 5 && (g = requestAnimationFrame(C));
    };
    return g = requestAnimationFrame(C), () => cancelAnimationFrame(g);
  }, [_ == null ? void 0 : _.row, _ == null ? void 0 : _.col, b == null ? void 0 : b.row, b == null ? void 0 : b.col]);
  function S(g, y) {
    const C = g.getBoundingClientRect(), R = y.getBoundingClientRect(), L = c ? Za : 0;
    R.left < C.left + L ? g.scrollLeft -= C.left + L - R.left : R.right > C.right && (g.scrollLeft += R.right - C.right);
  }
  const E = m.getVirtualItems().map((g) => ({
    row: w[g.index],
    index: g.index,
    start: g.start,
    end: g.end
  })), [M, I] = E.length > 0 ? [
    Math.max(
      0,
      E[0].start - m.options.scrollMargin
    ),
    Math.max(
      0,
      m.getTotalSize() - E[E.length - 1].end
    )
  ] : [0, 0], O = te(
    (g) => {
      g && m.measureElement(g);
    },
    [m]
  ), x = t.columns.length;
  return /* @__PURE__ */ h(
    "table",
    {
      className: "hc:w-full hc:table-fixed hc:border-separate hc:border-spacing-0",
      "aria-label": u("sheet.sheetTitle"),
      role: "grid",
      "aria-multiselectable": "true",
      "aria-rowcount": w.length + 1,
      "aria-colcount": x + (c ? 1 : 0),
      children: [
        /* @__PURE__ */ h("thead", { className: "hc:bg-hello-csv-muted hc:sticky hc:top-0 hc:z-10", children: e.getHeaderGroups().map((g) => /* @__PURE__ */ h("tr", { role: "row", "aria-rowindex": 1, children: g.headers.map((y, C) => /* @__PURE__ */ h(
          "th",
          {
            role: "columnheader",
            "aria-colindex": C + 1,
            "aria-sort": y.column.getIsSorted() === "asc" ? "ascending" : y.column.getIsSorted() === "desc" ? "descending" : y.column.getCanSort() ? "none" : void 0,
            className: y.column.id === Ro ? `${f} hc:sticky hc:left-0 hc:z-20` : `hc:relative hc:z-10 ${f}`,
            colSpan: y.colSpan,
            style: { width: y.getSize() },
            children: /* @__PURE__ */ h(
              "div",
              {
                className: `hc:flex hc:w-full ${y.column.getCanSort() ? "hc:cursor-pointer hc:select-none" : ""}`,
                onClick: y.column.getToggleSortingHandler(),
                children: [
                  y.isPlaceholder ? null : /* @__PURE__ */ h("div", { children: Fs(
                    y.column.columnDef.header,
                    y.getContext()
                  ) }, `header-${g.id}-${y.id}`),
                  /* @__PURE__ */ h(
                    "span",
                    {
                      className: "hc:bg-hello-csv-text-muted hc:text-hello-csv-surface hc:ml-2 hc:flex-none hc:rounded-sm",
                      children: {
                        asc: /* @__PURE__ */ h(
                          mg,
                          {
                            "aria-hidden": "true",
                            className: "hc:size-5"
                          }
                        ),
                        desc: /* @__PURE__ */ h(
                          lg,
                          {
                            "aria-hidden": "true",
                            className: "hc:size-5"
                          }
                        )
                      }[y.column.getIsSorted()] ?? null
                    },
                    `sort-icon-${g.id}-${y.id}`
                  ),
                  y.column.getCanResize() && /* @__PURE__ */ h(
                    "div",
                    {
                      onMouseDown: y.getResizeHandler(),
                      onTouchStart: y.getResizeHandler(),
                      className: "hc:bg-hello-csv-border hc:absolute hc:top-0 hc:right-0 hc:h-full hc:w-0.5 hc:cursor-col-resize hc:touch-none hc:select-none"
                    },
                    `resize-icon-${g.id}-${y.id}`
                  )
                ]
              }
            )
          },
          y.id
        )) }, g.id)) }),
        /* @__PURE__ */ h(
          "tbody",
          {
            className: "hc:divide-hello-csv-border hc:divide-y",
            style: {
              height: `${m.getTotalSize()}px`
            },
            children: [
              /* @__PURE__ */ h("tr", { role: "presentation", children: /* @__PURE__ */ h("td", { style: { height: M } }) }),
              E.map(({ row: g, index: y }) => /* @__PURE__ */ h(
                "tr",
                {
                  role: "row",
                  "aria-rowindex": y + 2,
                  "data-index": y,
                  ref: O,
                  children: g.getVisibleCells().map((C, R) => {
                    if (C.column.id === Ro)
                      return /* @__PURE__ */ h(
                        "td",
                        {
                          role: "gridcell",
                          "aria-colindex": 1,
                          "aria-label": `Select row ${Number(g.id) + 1}`,
                          className: `hc:bg-hello-csv-muted ${v} hc:sticky hc:left-0 hc:z-6 hc:pr-3 hc:pl-4`,
                          style: { width: C.column.getSize() },
                          children: Fs(C.column.columnDef.cell, C.getContext())
                        },
                        C.id
                      );
                    const L = R - (c ? 1 : 0), D = t.columns[L].id, k = yi(
                      n,
                      t.id,
                      g.original
                    ), F = p(D, k).map((N) => u(N.message)).join(", ");
                    return /* @__PURE__ */ h(
                      _w,
                      {
                        coord: { row: y, col: L },
                        gridDims: a,
                        widthPx: C.column.getSize(),
                        ariaColIndex: L + (c ? 2 : 1),
                        tdClassName: v,
                        rowId: g.id,
                        sheetDefinition: t,
                        columnDefinition: t.columns.find((N) => N.id === D),
                        allData: n,
                        value: C.getValue(),
                        onUpdated: (N) => o(k, D, N),
                        clearRowsSelection: () => i([]),
                        errorsText: F,
                        enumLabelDict: l
                      },
                      C.id
                    );
                  })
                },
                g.id
              )),
              /* @__PURE__ */ h("tr", { role: "presentation", children: /* @__PURE__ */ h("td", { style: { height: I } }) })
            ]
          }
        )
      ]
    }
  );
}
function Sw({ column: e }) {
  const { t } = be(), n = bi(e);
  return /* @__PURE__ */ h(
    "div",
    {
      className: "hc:flex hc:items-center",
      title: n ? t("sheet.readOnly") : void 0,
      children: [
        n && /* @__PURE__ */ h("div", { className: "hc:relative hc:mr-3 hc:h-5 hc:w-5", children: [
          /* @__PURE__ */ h(ja, { className: "hc:text-hello-csv-text-subtle hc:absolute hc:top-0 hc:left-0 hc:h-5 hc:w-5" }),
          /* @__PURE__ */ h(im, { className: "hc:text-hello-csv-text-muted hc:absolute hc:top-0 hc:left-0 hc:h-5 hc:w-5" })
        ] }),
        e.label,
        " ",
        Mr(e) && "*",
        e.description && /* @__PURE__ */ h(Ze, { tooltipText: e.description, className: "hc:ml-1.5", children: /* @__PURE__ */ h(
          Ba,
          {
            "aria-hidden": "true",
            className: "hc:text-hello-csv-text-muted hc:size-4"
          }
        ) })
      ]
    }
  );
}
function Cw({
  sheetDefinition: e,
  rowData: t,
  selectedRows: n,
  setSelectedRows: r,
  viewMode: o,
  setViewMode: i,
  searchPhrase: s,
  setSearchPhrase: l,
  errorColumnFilter: a,
  setErrorColumnFilter: c,
  removeRows: u,
  addEmptyRow: d,
  sheetValidationErrors: p,
  rowValidationSummary: f,
  resetState: v,
  undo: w,
  redo: m,
  canUndo: _,
  canRedo: b,
  enumLabelDict: S
}) {
  const { csvDownloadMode: E, availableActions: M } = ze(), { t: I } = be(), { processingInProgress: O } = ot(), [x, g] = K(!1), [y, C] = K(!1);
  function R(F) {
    const N = e.columns.find(
      (A) => A.id === F
    ), P = $s(
      p.filter((A) => A.columnId === F).map((A) => A.rowIndex)
    ).length;
    return {
      label: `${(N == null ? void 0 : N.label) || F} (${P})`,
      value: F
    };
  }
  const L = $s(
    p.map((F) => F.columnId)
  ).map((F) => R(F));
  a != null && L.find((F) => F.value === a) == null && L.push(R(a));
  const D = [
    {
      value: "all",
      label: I("sheet.all") + ` (${f.all})`,
      onClick: () => {
        r([]), i("all");
      },
      variant: "default"
    },
    {
      value: "valid",
      label: I("sheet.valid") + ` (${f.valid})`,
      onClick: () => {
        r([]), i("valid");
      },
      variant: "default"
    },
    {
      value: "errors",
      label: I("sheet.invalid") + ` (${f.errors})`,
      onClick: () => {
        r([]), i("errors");
      },
      variant: "danger"
    }
  ];
  function k() {
    u({ rows: n, sheetId: e.id }), r([]);
  }
  return /* @__PURE__ */ h("div", { className: "hc:my-5 hc:flex hc:items-center", children: [
    /* @__PURE__ */ h("div", { className: "hc:flex hc:grow hc:flex-wrap hc:items-center hc:gap-5", children: [
      /* @__PURE__ */ h("div", { children: /* @__PURE__ */ h(Yg, { activeButton: o, buttons: D }) }),
      M.includes("search") && /* @__PURE__ */ h(
        ec,
        {
          clearable: !0,
          value: s,
          onChange: (F) => l(F),
          placeholder: I("sheet.search"),
          iconBuilder: (F) => /* @__PURE__ */ h(rm, { ...F })
        }
      ),
      M.includes("undoRedo") && /* @__PURE__ */ h(pe, { children: [
        /* @__PURE__ */ h(Ze, { tooltipText: I("sheet.undoTooltip"), children: /* @__PURE__ */ h(
          fn,
          {
            label: I("sheet.undoTooltip"),
            disabled: !_,
            onClick: w,
            children: /* @__PURE__ */ h(Up, { "aria-hidden": "true" })
          }
        ) }),
        /* @__PURE__ */ h(Ze, { tooltipText: I("sheet.redoTooltip"), children: /* @__PURE__ */ h(
          fn,
          {
            label: I("sheet.redoTooltip"),
            disabled: !b,
            onClick: m,
            children: /* @__PURE__ */ h(Gp, { "aria-hidden": "true" })
          }
        ) })
      ] }),
      M.includes("removeRows") && /* @__PURE__ */ h(
        Ze,
        {
          tooltipText: I(
            n.length <= 0 ? "sheet.removeRowsTooltipNoRowsSelected" : "sheet.removeRowsTooltip"
          ),
          children: /* @__PURE__ */ h(
            fn,
            {
              label: I(
                n.length <= 0 ? "sheet.removeRowsTooltipNoRowsSelected" : "sheet.removeRowsTooltip"
              ),
              disabled: n.length <= 0,
              onClick: () => g(!0),
              children: /* @__PURE__ */ h(cm, { "aria-hidden": "true" })
            }
          )
        }
      ),
      M.includes("addRows") && /* @__PURE__ */ h(Ze, { tooltipText: I("sheet.addRowsTooltip"), children: /* @__PURE__ */ h(
        fn,
        {
          label: I("sheet.addRowsTooltip"),
          onClick: d,
          children: /* @__PURE__ */ h(lm, { "aria-hidden": "true" })
        }
      ) }),
      M.includes("downloadCsv") && /* @__PURE__ */ h(Ze, { tooltipText: I("sheet.downloadSheetTooltip"), children: /* @__PURE__ */ h(
        fn,
        {
          label: I("sheet.downloadSheetTooltip"),
          disabled: t.length <= 0,
          onClick: () => lc(
            e,
            t,
            S,
            E
          ),
          children: /* @__PURE__ */ h(Hp, { "aria-hidden": "true" })
        }
      ) }),
      /* @__PURE__ */ h(
        At,
        {
          clearable: !0,
          displayPlaceholderWhenSelected: !0,
          placeholder: I("sheet.filterByError"),
          classes: "hc:min-w-48",
          options: L,
          value: a,
          onChange: (F) => c(F)
        }
      ),
      M.includes("removeRows") && /* @__PURE__ */ h(
        Eo,
        {
          open: x,
          setOpen: g,
          onConfirm: k,
          title: I("sheet.removeConfirmationModalTitle"),
          confirmationText: I(
            "sheet.removeConfirmationModalConfirmationText"
          ),
          subTitle: I("sheet.removeConfirmationModalSubTitle", {
            rowsCount: n.length
          }),
          variant: "danger"
        }
      )
    ] }),
    /* @__PURE__ */ h("div", { className: "hc:ml-5 hc:flex hc:items-center", children: [
      O && /* @__PURE__ */ h(pe, { children: [
        /* @__PURE__ */ h(fc, { color: "dark" }),
        /* @__PURE__ */ h("div", { className: "hc:mr-2" })
      ] }),
      M.includes("resetState") && /* @__PURE__ */ h(pe, { children: [
        /* @__PURE__ */ h(Ze, { tooltipText: I("sheet.resetTooltip"), children: /* @__PURE__ */ h(
          ja,
          {
            className: "hc:h-6 hc:w-6 hc:cursor-pointer",
            onClick: () => C(!0)
          }
        ) }),
        /* @__PURE__ */ h(
          Eo,
          {
            open: y,
            setOpen: C,
            onConfirm: v,
            title: I("sheet.resetConfirmationModalTitle"),
            confirmationText: I(
              "sheet.resetConfirmationModalConfirmationText"
            ),
            subTitle: I("sheet.resetConfirmationModalSubTitle"),
            variant: "danger"
          }
        )
      ] })
    ] })
  ] });
}
function fn({
  label: e,
  disabled: t = !1,
  onClick: n,
  children: r
}) {
  return /* @__PURE__ */ h(
    "button",
    {
      type: "button",
      "aria-label": e,
      disabled: t,
      onClick: n,
      className: `hc:block hc:h-6 hc:w-6 hc:rounded-sm hc:focus-visible:outline-2 hc:focus-visible:outline-offset-2 hc:focus-visible:outline-hello-csv-primary ${t ? "hc:pointer-events-none hc:cursor-not-allowed hc:opacity-50" : "hc:cursor-pointer"}`,
      children: r
    }
  );
}
function Ew({
  visibleData: e,
  selectedRows: t,
  setSelectedRows: n
}) {
  const r = t.length === e.length && e.length > 0;
  function o() {
    n(r ? [] : e);
  }
  return /* @__PURE__ */ h(bl, { checked: r, setChecked: o });
}
function Rw({
  row: e,
  selectedRows: t,
  setSelectedRows: n
}) {
  function r(o) {
    t.includes(o) ? n((i) => i.filter((s) => s !== o)) : n((i) => [...i, o]);
  }
  return /* @__PURE__ */ h(
    bl,
    {
      checked: t.includes(e.original),
      setChecked: () => r(e.original),
      label: `${Number(e.id) + 1}`
    }
  );
}
const jc = {
  active: null,
  anchor: null,
  editing: null,
  editInitialValue: "preserve"
};
function $w(e, t) {
  switch (t.type) {
    case "setActive":
      return {
        active: t.coord,
        anchor: null,
        editing: null,
        editInitialValue: "preserve"
      };
    case "extend":
      return {
        ...e,
        anchor: e.anchor ?? e.active,
        active: t.coord,
        editing: null
      };
    case "selectAll":
      return {
        ...e,
        anchor: { row: 0, col: 0 },
        active: {
          row: Math.max(0, t.dims.rowCount - 1),
          col: Math.max(0, t.dims.colCount - 1)
        },
        editing: null
      };
    case "startEdit":
      return {
        ...e,
        active: t.coord,
        anchor: null,
        editing: t.coord,
        editInitialValue: t.initialValue
      };
    case "cancelEdit":
    case "stopEditing":
      return { ...e, editing: null, editInitialValue: "preserve" };
    case "clamp": {
      if (!e.active)
        return e;
      const n = Be(e.active, t.dims), r = e.anchor ? Be(e.anchor, t.dims) : null, o = e.editing && e.editing.row < t.dims.rowCount && e.editing.col < t.dims.colCount ? e.editing : null;
      return { ...e, active: n, anchor: r, editing: o };
    }
    case "reset":
      return jc;
    default:
      return e;
  }
}
function Tw() {
  const [e, t] = nt($w, jc), n = U(!1), r = ne(
    () => e.active ? gw(e.anchor, e.active) : null,
    [e.active, e.anchor]
  ), o = te(
    (b) => t({ type: "setActive", coord: b }),
    []
  ), i = te(
    (b) => t({ type: "extend", coord: b }),
    []
  ), s = te(
    (b) => t({ type: "selectAll", dims: b }),
    []
  ), l = te(
    (b, S) => t({ type: "startEdit", coord: b, initialValue: S }),
    []
  ), a = te(() => t({ type: "cancelEdit" }), []), c = te(() => t({ type: "stopEditing" }), []), u = te(
    (b) => t({ type: "clamp", dims: b }),
    []
  ), d = te(() => t({ type: "reset" }), []), p = te((b) => {
    n.current = !0, t({ type: "setActive", coord: b });
  }, []), f = te((b) => {
    n.current && t({ type: "extend", coord: b });
  }, []), v = te(() => {
    n.current = !1;
  }, []), w = te(
    (b) => {
      var S, E;
      return ((S = e.active) == null ? void 0 : S.row) === b.row && ((E = e.active) == null ? void 0 : E.col) === b.col;
    },
    [e.active]
  ), m = te(
    (b) => {
      var S, E;
      return ((S = e.editing) == null ? void 0 : S.row) === b.row && ((E = e.editing) == null ? void 0 : E.col) === b.col;
    },
    [e.editing]
  ), _ = te(
    (b) => r ? vw(b, r) : !1,
    [r]
  );
  return {
    state: e,
    range: r,
    setActive: o,
    extendTo: i,
    selectAll: s,
    startEdit: l,
    cancelEdit: a,
    stopEditing: c,
    clampToBounds: u,
    reset: d,
    beginDrag: p,
    dragTo: f,
    endDrag: v,
    isActive: w,
    isEditing: m,
    isSelected: _
  };
}
function Mw(e) {
  return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function Ls(e) {
  return e.ctrlKey || e.metaKey;
}
const Qr = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right"
};
function Ow(e, t, n, r) {
  if (!t.editing && Ls(e)) {
    const l = e.key.toLowerCase();
    if (l === "z")
      return e.shiftKey ? { type: "Redo" } : { type: "Undo" };
    if (l === "y")
      return { type: "Redo" };
  }
  if (n.rowCount === 0 || n.colCount === 0)
    return { type: "NoOp" };
  if (t.editing)
    switch (e.key) {
      case "Escape":
        return { type: "CancelEdit" };
      case "Enter":
        return {
          type: "CommitAndMove",
          direction: e.shiftKey ? "up" : "down"
        };
      case "Tab":
        return {
          type: "CommitAndMove",
          direction: e.shiftKey ? "left" : "right"
        };
      default:
        return { type: "NoOp" };
    }
  const o = t.active;
  if (!o)
    return Qr[e.key] || e.key === "Tab" ? { type: "MoveActive", to: Be({ row: 0, col: 0 }, n) } : { type: "NoOp" };
  const i = r(o);
  if (Ls(e)) {
    const l = Qr[e.key];
    if (l)
      return { type: "JumpEdge", direction: l };
    switch (e.key.toLowerCase()) {
      case "a":
        return { type: "SelectAll" };
      case "c":
        return { type: "Copy" };
      case "x":
        return { type: "Cut" };
      case "v":
        return { type: "Paste" };
      case "d":
        return { type: "FillDown" };
      case "home":
        return { type: "MoveActive", to: Be({ row: 0, col: 0 }, n) };
      case "end":
        return {
          type: "MoveActive",
          to: Be(
            { row: n.rowCount - 1, col: n.colCount - 1 },
            n
          )
        };
    }
    return e.key === "Home" ? { type: "MoveActive", to: Be({ row: 0, col: 0 }, n) } : e.key === "End" ? {
      type: "MoveActive",
      to: Be(
        { row: n.rowCount - 1, col: n.colCount - 1 },
        n
      )
    } : { type: "NoOp" };
  }
  const s = Qr[e.key];
  if (s) {
    const l = Qn(o, s, n);
    return e.shiftKey ? { type: "ExtendSelection", to: l } : { type: "MoveActive", to: l };
  }
  switch (e.key) {
    case "Tab":
      return {
        type: "MoveActive",
        to: Qn(o, e.shiftKey ? "left" : "right", n)
      };
    case "Enter":
      return {
        type: "MoveActive",
        to: Qn(o, e.shiftKey ? "up" : "down", n)
      };
    case "F2":
      return i ? { type: "StartEdit", initialValue: "preserve" } : { type: "NoOp" };
    case "Delete":
    case "Backspace":
      return i ? { type: "ClearCells" } : { type: "NoOp" };
    case "Home":
      return {
        type: "MoveActive",
        to: Be({ row: o.row, col: 0 }, n)
      };
    case "End":
      return {
        type: "MoveActive",
        to: Be({ row: o.row, col: n.colCount - 1 }, n)
      };
    case "PageUp":
    case "PageDown":
      return { type: "NoOp" };
    case "Escape":
      return { type: "NoOp" };
  }
  return Mw(e) ? i ? { type: "StartEdit", initialValue: { char: e.key } } : { type: "NoOp" } : { type: "NoOp" };
}
function Iw() {
  const e = U(""), t = te((r) => {
    var o, i;
    e.current = r, (i = (o = navigator.clipboard) == null ? void 0 : o.writeText) == null || i.call(o, r).catch(() => {
    });
  }, []), n = te(async () => {
    var o, i;
    let r = "";
    try {
      r = await ((i = (o = navigator.clipboard) == null ? void 0 : o.readText) == null ? void 0 : i.call(o)) ?? "";
    } catch {
      r = "";
    }
    return r || (r = e.current), r;
  }, []);
  return { write: t, read: n };
}
function Dw(e, t) {
  const n = e.map(
    (r) => r.map((o, i) => Tv(t[i], o))
  );
  return sc(n, "	");
}
function Aw(e, t, n, r, o) {
  const i = [];
  if (e.length === 1 && e[0] && e[0].length === 1 && o) {
    const l = e[0][0];
    for (let a = o.top; a <= o.bottom; a++)
      for (let c = o.left; c <= o.right; c++)
        ko({ row: a, col: c }, n) && r(a, c) && i.push({ row: a, col: c, value: l });
    return i;
  }
  return e.forEach((l, a) => {
    l.forEach((c, u) => {
      const d = t.row + a, p = t.col + u;
      ko({ row: d, col: p }, n) && r(d, p) && i.push({ row: d, col: p, value: c });
    });
  }), i;
}
function Fw(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e) {
    let o = n.get(r.rowIndex);
    o || (o = { ...t[r.rowIndex] ?? {} }, n.set(r.rowIndex, o)), o[r.columnId] = r.value;
  }
  return Array.from(n.entries()).map(([r, o]) => ({
    rowIndex: r,
    value: o
  }));
}
function Pw({
  sheetDefinition: e,
  data: t,
  rowData: n,
  allData: r,
  canEditRows: o,
  setRowsData: i,
  undo: s,
  redo: l
}) {
  const a = Tw(), c = Iw(), u = U(null), d = e.columns, p = ne(
    () => ({ rowCount: n.length, colCount: d.length }),
    [n.length, d.length]
  );
  se(() => {
    a.clampToBounds(p);
  }, [p.rowCount, p.colCount]), se(() => {
    const g = () => a.endDrag();
    return window.addEventListener("mouseup", g), () => window.removeEventListener("mouseup", g);
  }, []);
  const f = U(a);
  f.current = a, se(() => {
    const g = (y) => {
      const C = f.current;
      if (C.state.editing) return;
      const R = u.current;
      R && !R.contains(y.target) && C.reset();
    };
    return document.addEventListener("mousedown", g), () => document.removeEventListener("mousedown", g);
  }, []);
  const v = (g) => {
    if (!g) return !1;
    const y = d[g.col];
    return y ? !bi(y) && o : !1;
  }, w = (g, y) => {
    var C;
    return (C = n[g]) == null ? void 0 : C[d[y].id];
  }, m = (g, y) => $t(w(g, y)), _ = (g) => yi(r, e.id, n[g]), b = (g) => {
    if (g.length === 0) return;
    const y = g.map((R) => ({
      rowIndex: _(R.row),
      columnId: d[R.col].id,
      value: R.value
    })), C = Fw(y, t.rows);
    i(
      C.map((R) => ({
        sheetId: e.id,
        rowIndex: R.rowIndex,
        value: R.value
      }))
    );
  }, S = () => {
    const g = a.range;
    if (!g) return;
    const y = [];
    for (let R = g.top; R <= g.bottom; R++) {
      const L = [];
      for (let D = g.left; D <= g.right; D++)
        L.push(w(R, D));
      y.push(L);
    }
    const C = Dw(
      y,
      d.slice(g.left, g.right + 1)
    );
    c.write(C);
  }, E = () => {
    const g = a.range;
    if (!g) return;
    const y = [];
    for (let C = g.top; C <= g.bottom; C++)
      for (let R = g.left; R <= g.right; R++)
        v({ col: R }) && y.push({
          row: C,
          col: R,
          value: Mv(d[R])
        });
    b(y);
  }, M = () => {
    S(), E();
  }, I = async () => {
    const g = a.state.active;
    if (!g) return;
    const y = await c.read();
    if (!y) return;
    const C = o0(y, "	");
    if (C.length === 0) return;
    const R = Aw(
      C,
      g,
      p,
      (L, D) => v({ col: D }),
      a.range ?? void 0
    );
    b(
      R.map((L) => ({
        row: L.row,
        col: L.col,
        value: _i(d[L.col], L.value)
      }))
    );
  }, O = () => {
    const g = a.range;
    if (!g || g.bottom === g.top) return;
    const y = [];
    for (let C = g.left; C <= g.right; C++) {
      const R = w(g.top, C);
      for (let L = g.top + 1; L <= g.bottom; L++)
        v({ col: C }) && y.push({ row: L, col: C, value: R });
    }
    b(y);
  };
  return { selection: a, dims: p, tableContainerRef: u, handleGridKeyDown: (g) => {
    if (a.state.editing) return;
    const y = a.state.active;
    if ((g.key === "PageDown" || g.key === "PageUp") && y) {
      const R = u.current, L = yw(
        (R == null ? void 0 : R.clientHeight) ?? 0,
        Ka
      ), D = Be(
        {
          row: y.row + (g.key === "PageDown" ? L : -L),
          col: y.col
        },
        p
      );
      g.shiftKey ? a.extendTo(D) : a.setActive(D), g.preventDefault();
      return;
    }
    const C = Ow(
      {
        key: g.key,
        shiftKey: g.shiftKey,
        ctrlKey: g.ctrlKey,
        metaKey: g.metaKey,
        altKey: g.altKey
      },
      a.state,
      p,
      v
    );
    switch (C.type) {
      case "MoveActive":
        a.setActive(C.to), g.preventDefault();
        break;
      case "ExtendSelection":
        a.extendTo(C.to), g.preventDefault();
        break;
      case "JumpEdge": {
        if (!y) break;
        const R = ww(y, C.direction, p, m);
        g.shiftKey ? a.extendTo(R) : a.setActive(R), g.preventDefault();
        break;
      }
      case "SelectAll":
        a.selectAll(p), g.preventDefault();
        break;
      case "StartEdit":
        y && a.startEdit(y, C.initialValue), g.preventDefault();
        break;
      case "ClearCells":
        E(), g.preventDefault();
        break;
      case "Copy":
        S(), g.preventDefault();
        break;
      case "Cut":
        M(), g.preventDefault();
        break;
      case "Paste":
        I(), g.preventDefault();
        break;
      case "FillDown":
        O(), g.preventDefault();
        break;
      case "Undo":
        s && (s(), g.preventDefault());
        break;
      case "Redo":
        l && (l(), g.preventDefault());
        break;
    }
  } };
}
function kw({
  sheetDefinition: e,
  data: t,
  sheetValidationErrors: n,
  setRowData: r,
  setRowsData: o,
  removeRows: i,
  addEmptyRow: s,
  resetState: l,
  undo: a,
  redo: c,
  canUndo: u,
  canRedo: d,
  enumLabelDict: p
}) {
  const { sheetData: f } = ot(), { availableActions: v } = ze(), [w, m] = K([]), [_, b] = K("all"), [S, E] = K(""), [M, I] = K(
    null
  ), O = wv(
    t,
    f,
    _,
    n,
    M,
    e,
    S,
    p
  ), x = v.includes("removeRows"), g = v.includes("editRows"), y = v.includes("undoRedo"), { selection: C, dims: R, tableContainerRef: L, handleGridKeyDown: D } = Pw({
    sheetDefinition: e,
    data: t,
    rowData: O,
    allData: f,
    canEditRows: g,
    setRowsData: o,
    // Gate the keyboard shortcuts on the same flag as the toolbar buttons.
    undo: y ? a : void 0,
    redo: y ? c : void 0
  });
  se(() => {
    m([]), b("all"), C.reset();
  }, [e]);
  const k = ne(() => {
    const A = t.rows, H = A.filter(
      ($, T) => !n.some((q) => q.rowIndex === T)
    ), V = A.filter(
      ($, T) => n.some((q) => q.rowIndex === T)
    );
    return {
      all: A.length,
      valid: H.length,
      errors: V.length
    };
  }, [t, n]), F = ne(() => [
    ...v.includes(
      "removeRows"
    ) ? [
      {
        id: Ro,
        header: () => /* @__PURE__ */ h(
          Ew,
          {
            visibleData: O,
            selectedRows: w,
            setSelectedRows: m
          }
        ),
        cell: ({ row: H }) => /* @__PURE__ */ h(
          Rw,
          {
            row: H,
            selectedRows: w,
            setSelectedRows: m
          }
        ),
        enableResizing: !1,
        enableSorting: !1,
        enableColumnFilter: !1,
        enableMultiSort: !1,
        enableGlobalFilter: !1,
        size: Za
      }
    ] : [],
    ...e.columns.map(
      (H) => ({
        id: H.id,
        accessorFn: (V) => V[H.id],
        header: () => /* @__PURE__ */ h(Sw, { column: H }),
        sortUndefined: "last",
        sortingFn: "auto",
        meta: { columnLabel: H.label },
        enableResizing: !0
      })
    )
  ], [e, w, O, v]), N = fw({
    data: O,
    columns: F,
    getCoreRowModel: lw(),
    getSortedRowModel: aw(),
    columnResizeMode: "onChange",
    columnResizeDirection: "ltr",
    defaultColumn: {
      minSize: Zm,
      maxSize: Xm,
      size: Jm
    }
  });
  function P(A, H, V) {
    const $ = { ...t.rows[A] };
    V === void 0 ? delete $[H] : $[H] = V, r({
      sheetId: e.id,
      value: $,
      rowIndex: A
    });
  }
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col", children: [
    /* @__PURE__ */ h("div", { className: "hc:flex-none", children: /* @__PURE__ */ h(
      Cw,
      {
        sheetDefinition: e,
        rowData: O,
        selectedRows: w,
        setSelectedRows: m,
        viewMode: _,
        setViewMode: b,
        searchPhrase: S,
        setSearchPhrase: E,
        errorColumnFilter: M,
        setErrorColumnFilter: I,
        removeRows: i,
        addEmptyRow: s,
        sheetValidationErrors: n,
        rowValidationSummary: k,
        resetState: l,
        undo: a,
        redo: c,
        canUndo: u,
        canRedo: d,
        enumLabelDict: p
      }
    ) }),
    /* @__PURE__ */ h(mw, { value: C, children: /* @__PURE__ */ h(
      "div",
      {
        className: "hc:min-h-0 hc:flex-1 hc:overflow-auto",
        ref: L,
        tabIndex: 0,
        onKeyDown: D,
        children: /* @__PURE__ */ h(
          xw,
          {
            tableContainerRef: L,
            table: N,
            sheetDefinition: e,
            allData: f,
            sheetValidationErrors: n,
            onCellValueChanged: P,
            setSelectedRows: m,
            enumLabelDict: p,
            gridDims: R,
            hasCheckboxColumn: x
          }
        )
      }
    ) })
  ] });
}
function Uc(e) {
  return e.reduce((t, n) => t + n.rows.length, 0);
}
function Nw(e, t, n, r) {
  e.forEach((o) => {
    const i = t.find(
      (s) => s.id === o.sheetId
    );
    i && lc(
      i,
      o.rows,
      n,
      r
    );
  });
}
const Vs = (e, t, n, r) => e.length ? e.reduce((o, i) => {
  const s = t.find(
    (l) => l.id === i.sheetId
  );
  return s ? o + mi(
    s,
    i.rows,
    n,
    r
  ).size : o;
}, 0) : 0;
function Lw({
  completedWithErrors: e,
  enumLabelDict: t
}) {
  const {
    rowFile: n,
    mode: r,
    sheetData: o,
    importStatistics: i,
    sheetDefinitions: s
  } = ot(), l = gi(o), { csvDownloadMode: a } = ze(), { t: c } = be(), u = Uc(l);
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-row hc:px-4 hc:pt-3 hc:pb-2", children: /* @__PURE__ */ h("div", { className: "hc:flex-1 hc:space-y-4", children: [
    /* @__PURE__ */ h("div", { children: /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-row", children: [
      /* @__PURE__ */ h("div", { className: "hc:my-2 hc:mr-5 hc:text-center", children: /* @__PURE__ */ h(Jp, { className: "hc:text-hello-csv-primary hc:h-8 hc:w-8" }) }),
      /* @__PURE__ */ h("div", { className: "hc:flex-1", children: [
        /* @__PURE__ */ h("div", { className: "hc:my-2 hc:text-sm hc:font-light hc:uppercase", children: c("importStatus.fileInformation") }),
        /* @__PURE__ */ h("div", { className: "hc:text-base hc:my-2 hc:font-medium", children: (n == null ? void 0 : n.name) || "Data entered manually" }),
        /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-muted hc:my-2 hc:text-sm", children: n ? `${c("importStatus.original")}: ${bn((n == null ? void 0 : n.size) || 0)} · ${c("importStatus.processed")}: ${bn(Vs(l, s, t, a))}` : `${c("importStatus.processed")}: ${bn(Vs(l, s, t, a))}` }),
        /* @__PURE__ */ h("div", { className: "hc:mt-5", children: /* @__PURE__ */ h(
          Ve,
          {
            variant: "tertiary",
            outline: !0,
            onClick: () => Nw(
              l,
              s,
              t,
              a
            ),
            children: c("importStatus.downloadProcessedData")
          }
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border hc:border-b hc:pb-2" }),
    /* @__PURE__ */ h("div", { children: /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-row", children: [
      /* @__PURE__ */ h("div", { className: "hc:my-2 hc:mr-5 hc:text-center", children: r === "failed" ? /* @__PURE__ */ h(Oo, { className: "hc:text-hello-csv-danger-light hc:h-8 hc:w-8" }) : e ? /* @__PURE__ */ h(Qg, { className: "hc:text-hello-csv-warning-light hc:h-8 hc:w-8" }) : /* @__PURE__ */ h(uc, { className: "hc:text-hello-csv-success-light hc:h-8 hc:w-8" }) }),
      /* @__PURE__ */ h("div", { className: "hc:flex-1", children: [
        /* @__PURE__ */ h("div", { className: "hc:my-2 hc:text-sm hc:font-light hc:uppercase", children: c("importStatus.importResults") }),
        /* @__PURE__ */ h("div", { className: "hc:text-base hc:my-2 hc:font-medium", children: c("importStatus.totalRows", { totalRows: u }) }),
        i && /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-muted hc:my-2 hc:text-sm", children: [
          i.skipped >= 0 && /* @__PURE__ */ h("span", { children: [
            c("importStatus.statisticsSkipped", {
              skipped: i.skipped
            }),
            " · "
          ] }),
          i.failed >= 0 && /* @__PURE__ */ h("span", { children: [
            c("importStatus.statisticsFailed", {
              failed: i.failed
            }),
            " · "
          ] }),
          i.imported >= 0 && /* @__PURE__ */ h("span", { children: c("importStatus.statisticsImported", {
            imported: i.imported
          }) })
        ] }),
        r === "failed" && /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-muted hc:my-2 hc:text-sm", children: [
          c("importStatus.status"),
          ":",
          " ",
          /* @__PURE__ */ h(vi, { variant: "error", children: c("importStatus.failed") })
        ] })
      ] })
    ] }) })
  ] }) });
}
function Wc({ completedWithErrors: e, enumLabelDict: t }) {
  const { t: n } = be();
  return /* @__PURE__ */ h(yl, { withPadding: !1, className: "hc:h-full", children: /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-col hc:py-5", children: [
    /* @__PURE__ */ h("div", { className: "hello-csv-subtitle hc:px-4 hc:pb-2 hc:text-xl", children: n("importStatus.importDetails") }),
    /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-muted hc:px-4 hc:pb-2 hc:text-sm", children: n("importStatus.importDetailsDescription") }),
    /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border hc:border-b hc:pb-2" }),
    /* @__PURE__ */ h(
      Lw,
      {
        completedWithErrors: e,
        enumLabelDict: t
      }
    )
  ] }) });
}
function Vw({ resetState: e, enumLabelDict: t }) {
  const { sheetData: n, importStatistics: r } = ot(), { onSummaryFinished: o } = ze(), { t: i } = be(), s = gi(n), l = Uc(s), a = (r == null ? void 0 : r.imported) ?? 0, c = !!(r != null && r.failed) || !!(r != null && r.skipped);
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col", children: [
    /* @__PURE__ */ h("div", { className: "hello-csv-title hc:flex-none hc:text-2xl", children: i("importStatus.dataImport") }),
    /* @__PURE__ */ h("div", { className: "hc:grow hc:overflow-auto", children: [
      /* @__PURE__ */ h("div", { className: "hc:mt-4", children: /* @__PURE__ */ h(
        wi,
        {
          variant: c ? "warning" : "success",
          header: i(
            `importStatus.${c ? "importSuccessfulWithErrors" : "importSuccessful"}`
          ),
          description: i(
            `importStatus.successDescription${r ? "WithStats" : ""}`,
            {
              totalRecords: l,
              recordsImported: a
            }
          )
        }
      ) }),
      /* @__PURE__ */ h("div", { className: "hc:mt-6", children: /* @__PURE__ */ h(
        Wc,
        {
          completedWithErrors: c,
          enumLabelDict: t
        }
      ) })
    ] }),
    /* @__PURE__ */ h("div", { className: "hc:flex-none", children: /* @__PURE__ */ h("div", { className: "hc:mt-5 hc:flex hc:justify-end", children: /* @__PURE__ */ h(Ve, { variant: "primary", onClick: o || e, children: i("importStatus.continue") }) }) })
  ] });
}
function Hw({
  onRetry: e,
  onBackToPreview: t,
  enumLabelDict: n
}) {
  const { t: r } = be();
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col", children: [
    /* @__PURE__ */ h("div", { className: "hello-csv-title hc:text-2xl", children: r("importStatus.dataImport") }),
    /* @__PURE__ */ h("div", { className: "hc:grow hc:overflow-auto", children: [
      /* @__PURE__ */ h("div", { className: "hc:mt-4", children: /* @__PURE__ */ h(
        wi,
        {
          variant: "error",
          header: r("importStatus.importFailed"),
          description: r("importStatus.failedDescription")
        }
      ) }),
      /* @__PURE__ */ h("div", { className: "hc:mt-6", children: /* @__PURE__ */ h(Wc, { completedWithErrors: !1, enumLabelDict: n }) })
    ] }),
    /* @__PURE__ */ h("div", { className: "hc:mt-6 hc:flex hc:justify-between", children: [
      /* @__PURE__ */ h(Ve, { onClick: t, variant: "secondary", outline: !0, children: r("importer.loader.backToPreview") }),
      /* @__PURE__ */ h(Ve, { onClick: e, variant: "primary", children: r("importer.loader.retry") })
    ] })
  ] });
}
function zw({ progress: e, pending: t }) {
  const r = 2 * Math.PI * 40, o = r - e / 100 * r, [i, s] = K(!1);
  return se(() => {
    if (e === 0) {
      const l = setTimeout(() => {
        s(!0);
      }, 3e3);
      return () => clearTimeout(l);
    }
  }, [e]), i ? /* @__PURE__ */ h("div", { className: "hc:flex hc:justify-center", children: /* @__PURE__ */ h(
    "div",
    {
      className: `hc:border-hello-csv-success-light hc:h-22 hc:w-22 hc:rounded-full hc:border-10 ${t && "hc:animate-spin hc:border-t-transparent"}`
    }
  ) }) : /* @__PURE__ */ h(
    "svg",
    {
      className: "hc:mx-auto hc:h-24 hc:w-24 hc:rotate-[-90deg]",
      width: "100",
      height: "100",
      children: [
        /* @__PURE__ */ h(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: 40,
            fill: "transparent",
            className: "hc:text-hello-csv-border",
            strokeWidth: "10",
            stroke: "currentColor"
          }
        ),
        /* @__PURE__ */ h(
          "circle",
          {
            cx: "50",
            cy: "50",
            r: 40,
            fill: "transparent",
            strokeWidth: "10",
            strokeDasharray: r,
            strokeDashoffset: o,
            className: "hc:stroke-hello-csv-success-light hc:transition-[stroke-dashoffset] hc:duration-500"
          }
        )
      ]
    }
  );
}
function Bw() {
  return /* @__PURE__ */ h(Yp, { className: "hc:text-hello-csv-success hc:absolute hc:inset-0 hc:m-auto hc:h-12 hc:w-12 hc:stroke-4" });
}
function jw({ resetState: e }) {
  const { importProgress: t, mode: n } = ot(), r = n === "submit", { t: o } = be();
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:p-10", children: /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:w-full hc:flex-col", children: /* @__PURE__ */ h("div", { className: "hc:my-16 hc:text-center", children: [
    /* @__PURE__ */ h("div", { className: "hc:relative hc:mx-auto hc:h-24 hc:w-24", children: [
      /* @__PURE__ */ h(zw, { progress: t, pending: r }),
      r && /* @__PURE__ */ h("div", { children: [
        /* @__PURE__ */ h("div", { className: "hc:absolute hc:inset-0 hc:flex hc:items-center hc:justify-center", children: /* @__PURE__ */ h("b", { className: "hc:text-lg", children: [
          t,
          "%"
        ] }) }),
        /* @__PURE__ */ h("h2", { className: "hello-csv-title hc:text-2xl", children: o("importer.loader.uploading") })
      ] }),
      !r && /* @__PURE__ */ h(Bw, {})
    ] }),
    !r && /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-col hc:items-center", children: [
      /* @__PURE__ */ h("h2", { className: "hello-csv-title hc:text-2xl", children: o("importer.loader.success") }),
      /* @__PURE__ */ h("div", { className: "hc:h-5" }),
      /* @__PURE__ */ h(Ve, { variant: "secondary", onClick: e, children: o("sheet.reset") })
    ] })
  ] }) }) });
}
function Uw({
  onRetry: e,
  onBackToPreview: t,
  resetState: n,
  enumLabelDict: r
}) {
  const { mode: o } = ot();
  return /* @__PURE__ */ h("div", { className: "hc:h-full hc:overflow-auto", children: [
    o === "submit" && /* @__PURE__ */ h(jw, { resetState: n }),
    o === "failed" && /* @__PURE__ */ h(
      Hw,
      {
        onRetry: e,
        onBackToPreview: t,
        enumLabelDict: r
      }
    ),
    o === "completed" && /* @__PURE__ */ h(Vw, { resetState: n, enumLabelDict: r })
  ] });
}
const Ww = ({ children: e }) => {
  const { theme: t } = ze();
  return se(() => {
    t && document.documentElement.setAttribute("hello-csv-data-theme", t);
  }, [t]), /* @__PURE__ */ h(pe, { children: e });
};
function Gw({
  title: e,
  titleId: t,
  ...n
}, r) {
  return /* @__PURE__ */ B("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: r,
    "aria-labelledby": t
  }, n), e ? /* @__PURE__ */ B("title", {
    id: t
  }, e) : null, /* @__PURE__ */ B("path", {
    fillRule: "evenodd",
    d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 4a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    clipRule: "evenodd"
  }));
}
const qw = /* @__PURE__ */ fe(Gw);
function Gc() {
  const { sheets: e, preventUploadOnValidationErrors: t } = ze(), { sheetData: n, validationErrors: r, processingInProgress: o } = ot(), { t: i } = be();
  return ne(() => {
    const s = Pg(e, n).map(
      (v) => ({
        ...v,
        tooltip: i("importer.rowLimitExceeded", {
          sheet: v.label,
          count: String(v.count),
          limit: String(v.maxRows)
        })
      })
    ), l = Object.fromEntries(
      s.map((v) => [v.sheetId, v])
    ), a = s.filter((v) => v.exceeded), c = a.length > 0;
    let u = null;
    a.length === 1 ? u = a[0].tooltip : a.length > 1 && (u = i("importer.rowLimitExceededMultiple", {
      sheets: a.map((v) => `${v.label} (${v.count}/${v.maxRows})`).join(", ")
    }));
    const p = (typeof t == "function" ? t(r) ?? !1 : t ?? !1) && r.length > 0 || c;
    return {
      limits: s,
      byId: l,
      exceeded: a,
      hasExceeded: c,
      preventUpload: p || o === !0,
      uploadBlockedTooltip: p ? u ?? i("importer.uploadBlocked") : i("importer.processing")
    };
  }, [
    e,
    n,
    r,
    o,
    t,
    i
  ]);
}
function Yw({
  onSheetChange: e,
  sheetCountDict: t,
  idPrefix: n
}) {
  const { currentSheetId: r, validationErrors: o } = ot(), { sheets: i } = ze(), { byId: s } = Gc(), { t: l } = be();
  return /* @__PURE__ */ h(
    jg,
    {
      tabs: i.map((a) => {
        const c = s[a.id], u = c != null ? `${a.label} (${c.count} / ${c.maxRows})` : `${a.label} (${t[a.id]})`, d = o.some(
          (f) => f.sheetId === a.id
        ), p = c != null && c.exceeded ? c.tooltip : d ? l("importer.sheetValidationErrors") : void 0;
        return {
          label: u,
          value: a.id,
          icon: p != null ? /* @__PURE__ */ h(Ze, { className: "hc:mr-3", tooltipText: p, children: /* @__PURE__ */ h(qw, { className: "hc:h-4 hc:w-4" }) }) : void 0
        };
      }),
      activeTab: r,
      onTabChange: e,
      idPrefix: n
    }
  );
}
function Kw({ onBackToMapping: e }) {
  const { t } = be(), [n, r] = K(!1);
  return /* @__PURE__ */ h(pe, { children: [
    /* @__PURE__ */ h(
      Ve,
      {
        onClick: () => r(!0),
        variant: "secondary",
        children: t("importer.back")
      }
    ),
    /* @__PURE__ */ h(
      Eo,
      {
        variant: "danger",
        onConfirm: e,
        open: n,
        setOpen: r,
        title: t("importer.backToMappingConfirmation.title"),
        subTitle: t("importer.backToMappingConfirmation.subTitle"),
        confirmationText: t(
          "importer.backToMappingConfirmation.confirmationText"
        ),
        cancelText: t("importer.backToMappingConfirmation.cancelText")
      }
    )
  ] });
}
function Zw({ importerRequirements: e }) {
  const { t } = be();
  return /* @__PURE__ */ h("div", { className: "hc:h-full hc:w-full hc:space-y-5 hc:overflow-y-auto", children: Object.entries(e).filter(([, n]) => n.length > 0).map(([n, r]) => {
    const o = n === "required" ? "required" : "optional";
    return /* @__PURE__ */ h("div", { className: "hc:me-3", children: [
      /* @__PURE__ */ h("div", { className: "hc:border-hello-csv-border hc:my-3 hc:border-b hc:pb-4 hc:text-sm hc:font-light hc:uppercase", children: t(`uploader.${o}Columns`) }),
      /* @__PURE__ */ h("div", { className: "hc:mt-4", children: r.map((i) => /* @__PURE__ */ h(
        "div",
        {
          className: "hc:my-3 hc:flex hc:justify-between",
          children: [
            /* @__PURE__ */ h("div", { className: "hc:text-xs", children: i.columnLabel }),
            /* @__PURE__ */ h("div", { className: "hc:text-xs hc:font-light", children: /* @__PURE__ */ h(
              Ze,
              {
                tooltipText: i.columnDescription ?? t(`uploader.${o}ColumnsTooltip`),
                children: /* @__PURE__ */ h(Ba, { className: "hc:text-hello-csv-text-muted hc:size-5" })
              }
            ) })
          ]
        },
        `${i.sheetId}-${i.columnId}`
      )) })
    ] }, n);
  }) });
}
function Xw({ importerRequirements: e }) {
  const { t } = be();
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col hc:space-y-5", children: [
    /* @__PURE__ */ h("div", { className: "hc:me-3", children: /* @__PURE__ */ h(wi, { variant: "info", description: t("uploader.importerInformation") }) }),
    /* @__PURE__ */ h("div", { className: "hc:flex hc:min-h-0 hc:flex-1 hc:overflow-hidden", children: /* @__PURE__ */ h(Zw, { importerRequirements: e }) })
  ] });
}
function Jw({ setFile: e, onEnterDataManually: t }) {
  const { maxFileSizeInBytes: n, customFileLoaders: r, allowManualDataEntry: o } = ze(), { t: i, tHtml: s } = be(), l = U(null), [a, c] = K(!1), [u, d] = K(null), p = Wm.concat(
    (r == null ? void 0 : r.map((b) => b.mimeType)) ?? []
  ), f = Gm, v = ["CSV", "TSV"].concat((r == null ? void 0 : r.map((b) => b.label)) ?? []).join(", "), w = (b, S) => {
    const E = Xv(b.name);
    if (!(p.includes(b.type) || f.includes(E))) {
      d(
        i("uploader.unsupportedFileType", { formats: v })
      );
      return;
    }
    if (b.size > S) {
      d(
        i("uploader.fileTooLarge", { size: bn(S) })
      );
      return;
    }
    d(null), e(b);
  }, m = (b) => {
    var E;
    const S = b.target;
    (E = S.files) != null && E.length && w(S.files[0], n);
  }, _ = (b) => {
    var S;
    b.preventDefault(), c(!1), (S = b.dataTransfer) != null && S.files.length && w(b.dataTransfer.files[0], n);
  };
  return /* @__PURE__ */ h(yl, { variant: "muted", withPadding: !1, className: "hc:h-full", children: /* @__PURE__ */ h(
    "div",
    {
      className: `hc:flex hc:h-full hc:flex-col hc:p-5 hc:transition-colors ${a ? "hc:bg-hello-csv-muted-light" : "hc:bg-hello-csv-muted"}`,
      onClick: () => {
        var b;
        return (b = l.current) == null ? void 0 : b.click();
      },
      onDragOver: (b) => {
        b.preventDefault(), c(!0);
      },
      onDragEnter: () => c(!0),
      onDragLeave: () => c(!1),
      onDrop: (b) => _(b),
      children: [
        /* @__PURE__ */ h("div", { className: "hc:flex hc:flex-1 hc:flex-col hc:items-center hc:justify-center", children: [
          /* @__PURE__ */ h(Zp, { className: "hc:text-hello-csv-primary hc:h-12 hc:w-12" }),
          /* @__PURE__ */ h("p", { className: "hc:mt-3 hc:text-center", children: i("uploader.dragAndDrop") }),
          /* @__PURE__ */ h("div", { className: "hc:text-hello-csv-text-muted hc:mt-3 hc:text-sm", children: [
            s("uploader.maxFileSizeInBytes", {
              size: /* @__PURE__ */ h("b", { children: bn(n) })
            }),
            " ",
            "•",
            " ",
            ["CSV", "TSV"].concat((r == null ? void 0 : r.map((b) => b.label)) ?? []).join(", ")
          ] }),
          /* @__PURE__ */ h("div", { className: "hc:mt-3", children: /* @__PURE__ */ h(Ve, { children: i("uploader.browseFiles") }) }),
          u && /* @__PURE__ */ h("div", { className: "hc:mt-2", children: /* @__PURE__ */ h(dc, { children: u }) }),
          o && /* @__PURE__ */ h("div", { className: "hc:mt-3 hc:text-sm", children: /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              onClick: (b) => {
                b.stopPropagation(), t == null || t();
              },
              className: "hc:text-hello-csv-primary hc:hover:text-hello-csv-primary hc:cursor-pointer hc:decoration-2 hc:opacity-90 hc:hover:underline hc:focus:underline hc:focus:outline-none",
              children: i("uploader.enterManually")
            }
          ) })
        ] }),
        /* @__PURE__ */ h(
          "input",
          {
            "aria-label": i("uploader.uploadAFile"),
            ref: l,
            type: "file",
            accept: p.concat(f).join(","),
            className: "hc:sr-only",
            onChange: (b) => m(b)
          }
        )
      ]
    }
  ) });
}
function Qw({
  onFileUploaded: e,
  onEnterDataManually: t
}) {
  const { sheets: n } = ze(), r = Zv(n), { t: o } = be();
  return /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col hc:space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "hello-csv-title hc:flex-none hc:text-2xl", children: o("uploader.uploadAFile") }),
    /* @__PURE__ */ h("div", { className: "hc:flex-auto hc:md:min-h-0", children: /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col-reverse hc:gap-5 hc:md:flex-row", children: [
      /* @__PURE__ */ h("div", { className: "hc:h-full hc:flex-1 hc:lg:flex-1", children: /* @__PURE__ */ h(Xw, { importerRequirements: r }) }),
      /* @__PURE__ */ h("div", { className: "hc:flex-1 hc:lg:flex-2", children: /* @__PURE__ */ h(
        Jw,
        {
          setFile: e,
          onEnterDataManually: t
        }
      ) })
    ] }) })
  ] });
}
async function Hs(e) {
  await new Promise((t) => {
    setTimeout(t, e);
  });
}
async function ey({
  state: e,
  dispatch: t,
  importerDefinition: n
}) {
  const r = Rc();
  t({ type: "PROCESSING_STARTED", payload: { runId: r } });
  const i = await new ar(n, e).getState("submit"), s = [
    ...e.validationErrors,
    ...i.validationErrors
  ];
  t({
    type: "PROCESSING_COMPLETED",
    payload: { sheetData: i.sheetData, errors: s, runId: r }
  });
  const l = n.preventUploadOnValidationErrors;
  if (!((typeof l == "function" ? l(s) ?? !1 : l ?? !1) && s.length > 0)) {
    t({ type: "PROGRESS", payload: { progress: 0 } }), t({ type: "SUBMIT" });
    try {
      const c = gi(i.sheetData), u = await n.onComplete(
        { ...e, sheetData: c, validationErrors: s },
        (d) => {
          t({ type: "PROGRESS", payload: { progress: d } });
        },
        e.sheetDefinitions.map((d) => {
          var p;
          return {
            file: mi(
              d,
              ((p = c.find((f) => f.sheetId === d.id)) == null ? void 0 : p.rows) ?? [],
              {},
              "value"
            ),
            sheetId: d.id
          };
        })
      );
      await Hs(400), t({ type: "PROGRESS", payload: { progress: 100 } }), await Hs(200), t({
        type: "COMPLETED",
        payload: { importStatistics: u ?? void 0 }
      });
    } catch {
      t({ type: "FAILED" });
    }
  }
}
function eo(e) {
  return structuredClone(e);
}
function ty() {
  const e = U([]), t = U([]), [, n] = K(0), r = te(() => n((a) => a + 1), []), o = te(
    (a) => {
      e.current.push(eo(a)), e.current.length > Um && (e.current = e.current.slice(-50)), t.current = [], r();
    },
    [r]
  ), i = te(
    (a) => {
      if (e.current.length === 0) return null;
      const c = e.current.pop();
      return t.current.push(eo(a)), r(), c;
    },
    [r]
  ), s = te(
    (a) => {
      if (t.current.length === 0) return null;
      const c = t.current.pop();
      return e.current.push(eo(a)), r(), c;
    },
    [r]
  ), l = te(() => {
    e.current = [], t.current = [], r();
  }, [r]);
  return {
    canUndo: e.current.length > 0,
    canRedo: t.current.length > 0,
    record: o,
    undo: i,
    redo: s,
    reset: l
  };
}
function ny(e) {
  const { sheets: t, availableActions: n } = e, { t: r } = be(), o = U(!0), i = U(null), s = ot(), l = y0(), a = Ie(), { mode: c, currentSheetId: u, sheetData: d, columnMappings: p, validationErrors: f } = s;
  se(() => {
    var $;
    if (o.current) {
      o.current = !1;
      return;
    }
    ($ = i.current) == null || $.scrollIntoView({ behavior: "smooth" });
  }, [c]);
  const v = d.find(
    ($) => $.sheetId === u
  ), w = ne(() => Object.fromEntries(
    d.map(($) => [$.sheetId, $.rows.length])
  ), [d]), m = t.find(
    ($) => $.id === u
  ), _ = yv(t), { preventUpload: b, uploadBlockedTooltip: S } = Gc(), E = new ar(e, s), M = ty();
  function I() {
    M.record(d);
  }
  async function O($) {
    await E.uploadFile($), E.dispatchChange(l);
  }
  function x() {
    M.reset(), E.setEnterDataManually(), E.dispatchChange(l);
  }
  function g($) {
    E.setMappings($), E.dispatchChange(l);
  }
  async function y() {
    M.reset(), await E.confirmMappings(), E.dispatchChange(l);
  }
  function C($) {
    I(), E.changeCell($), E.dispatchChange(l);
  }
  function R($) {
    $.length !== 0 && (I(), $.forEach((T) => E.changeCell(T)), E.dispatchChange(l));
  }
  function L($) {
    I(), E.removeRows($), E.dispatchChange(l);
  }
  function D() {
    I(), E.addEmptyRow(), E.dispatchChange(l);
  }
  function k() {
    const $ = M.undo(d);
    $ != null && (E.restoreSheetData($), E.dispatchChange(l));
  }
  function F() {
    const $ = M.redo(d);
    $ != null && (E.restoreSheetData($), E.dispatchChange(l));
  }
  function N() {
    M.reset(), l({ type: "RESET" });
  }
  function P() {
    return ey({ state: s, dispatch: l, importerDefinition: e });
  }
  function A() {
    l({ type: "PREVIEW" });
  }
  function H() {
    l({ type: "UPLOAD" });
  }
  function V() {
    l({ type: "MAPPING" });
  }
  return /* @__PURE__ */ h(Ww, { children: /* @__PURE__ */ h(tg, { ref: i, children: [
    c === "upload" && /* @__PURE__ */ h(
      Qw,
      {
        onFileUploaded: O,
        onEnterDataManually: x
      }
    ),
    c === "mapping" && /* @__PURE__ */ h(
      b0,
      {
        onMappingsChanged: g,
        onMappingsSet: y,
        onBack: H
      }
    ),
    c === "preview" && // TODO: Move these to separate component in future PR
    /* @__PURE__ */ h("div", { className: "hc:flex hc:h-full hc:flex-col", children: [
      /* @__PURE__ */ h("div", { className: "hc:flex-none", children: /* @__PURE__ */ h(
        Yw,
        {
          idPrefix: a,
          sheetCountDict: w,
          onSheetChange: ($) => l({ type: "SHEET_CHANGED", payload: { sheetId: $ } })
        }
      ) }),
      /* @__PURE__ */ h(
        "div",
        {
          className: "hc:flex-1 hc:overflow-auto",
          role: "tabpanel",
          id: `${a}-tabpanel-${u}`,
          "aria-labelledby": `${a}-tab-${u}`,
          tabIndex: 0,
          children: /* @__PURE__ */ h(
            kw,
            {
              data: v,
              sheetDefinition: m,
              sheetValidationErrors: f.filter(
                ($) => $.sheetId === (m == null ? void 0 : m.id)
              ),
              setRowData: C,
              setRowsData: R,
              removeRows: L,
              addEmptyRow: D,
              resetState: N,
              undo: k,
              redo: F,
              canUndo: M.canUndo,
              canRedo: M.canRedo,
              enumLabelDict: _
            }
          )
        }
      ),
      /* @__PURE__ */ h("div", { className: "hc:flex-none", children: v.rows.length > 0 && /* @__PURE__ */ h("div", { className: "hc:mt-5 hc:flex hc:justify-between", children: [
        /* @__PURE__ */ h("div", { children: p != null && n.includes("backToPreviousStep") && /* @__PURE__ */ h(
          Kw,
          {
            onBackToMapping: V
          }
        ) }),
        /* @__PURE__ */ h(
          Ze,
          {
            tooltipText: S,
            hidden: !b,
            children: /* @__PURE__ */ h(Ve, { onClick: P, disabled: b, children: r("importer.upload") })
          }
        )
      ] }) })
    ] }),
    (c === "submit" || c === "failed" || c === "completed") && /* @__PURE__ */ h(
      Uw,
      {
        onRetry: P,
        onBackToPreview: A,
        resetState: N,
        enumLabelDict: _
      }
    )
  ] }) });
}
function zs(e) {
  const t = {
    ...e,
    maxFileSizeInBytes: e.maxFileSizeInBytes ?? 20971520,
    // 20MB,
    persistenceConfig: e.persistenceConfig ?? { enabled: !1 },
    csvDownloadMode: e.csvDownloadMode ?? "value",
    allowManualDataEntry: e.allowManualDataEntry ?? !1,
    availableActions: e.availableActions ?? [...Ag]
  }, n = JSON.stringify(
    e.sheets.map((r) => [
      r.id,
      r.columns.map((o) => o.id)
    ])
  );
  return /* @__PURE__ */ h(Nm, { importerDefintion: t, children: /* @__PURE__ */ h(
    w0,
    {
      sheets: t.sheets,
      persistenceConfig: t.persistenceConfig,
      initialState: t.initialState,
      onStateChanged: t.onStateChanged,
      children: /* @__PURE__ */ h(Bm, { children: /* @__PURE__ */ h(ny, { ...t }) })
    },
    n
  ) });
}
function ly(e, t) {
  const n = wu(e);
  return n.render(B(zs, t)), {
    render: (r) => n.render(B(zs, r)),
    unmount: () => n.unmount()
  };
}
export {
  sy as CsvImporterStateBuilder,
  Ag as availableActionList,
  zs as default,
  $r as isDateLikeColumn,
  ly as renderImporter
};
