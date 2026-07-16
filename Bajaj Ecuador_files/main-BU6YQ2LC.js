import { a as H, c as k, d as F, e as N } from "./chunk-EKXYEM3B.js";
import {
  Aa as g,
  E as y,
  Fa as l,
  Ha as n,
  Ia as i,
  Ja as I,
  Ka as _,
  La as T,
  Oa as u,
  P as m,
  Pa as s,
  Qa as C,
  Ua as S,
  Va as w,
  Xa as b,
  hb as A,
  ib as E,
  j as x,
  jb as D,
  na as p,
  qb as M,
  rb as R,
  sb as $,
  u as h,
  ub as P,
  wa as c,
} from "./chunk-CKOB5EOI.js";
import "./chunk-2VMXMS7J.js";
var z = [
  { path: "", loadChildren: () => import("./chunk-3ZAFJ37E.js") },
  { path: "**", redirectTo: "insurance" },
];
var B = (e, o) => {
  let t = m(P);
  if (e.url.includes("/auth/login")) return o(e);
  let a = t.getToken();
  if (a) {
    let r = e.clone({
      setHeaders: {
        Authorization: `Bearer ${a}`,
        "X-Company-Code": "58TGS5F87T",
      },
    });
    return o(r);
  }
  return t.login().pipe(
    y((r) => {
      let v = r.token || r.access_token;
      t.setToken(v);
      let G = e.clone({ setHeaders: { Authorization: `Bearer ${v}` } });
      return o(G);
    }),
    h((r) => x(() => r)),
  );
};
var j = {
  providers: [
    b({ eventCoalescing: !0 }),
    F(z, N({ scrollPositionRestoration: "top", anchorScrolling: "enabled" })),
    M(R([B])),
  ],
};
function Z(e, o) {
  if (
    (e & 1 &&
      (n(0, "div", 4)(1, "span", 5),
      s(2, "\u2705"),
      i(),
      n(3, "span"),
      s(4),
      i()()),
    e & 2)
  ) {
    let t = u().ngIf;
    (p(4), C(t.message));
  }
}
function J(e, o) {
  if (
    (e & 1 &&
      (n(0, "div", 6)(1, "span", 5),
      s(2, "\u274C"),
      i(),
      n(3, "span"),
      s(4),
      i()()),
    e & 2)
  ) {
    let t = u().ngIf;
    (p(4), C(t.message));
  }
}
function K(e, o) {
  if (
    (e & 1 && (_(0), g(1, Z, 5, 1, "div", 2)(2, J, 5, 1, "div", 3), T()), e & 2)
  ) {
    let t = o.ngIf;
    (p(), l("ngIf", t.type === "success"), p(), l("ngIf", t.type === "error"));
  }
}
var d = class e {
  toastService = m($);
  toast$ = this.toastService.toast$;
  static ɵfac = function (t) {
    return new (t || e)();
  };
  static ɵcmp = c({
    type: e,
    selectors: [["app-toast"]],
    decls: 3,
    vars: 3,
    consts: [
      [1, "fixed", "top-4", "right-4", "z-[9999]", "space-y-3"],
      [4, "ngIf"],
      [
        "class",
        `flex items-center gap-3
             bg-green-600 text-white
             px-4 py-3 rounded-lg shadow-lg
             animate-slide-in`,
        4,
        "ngIf",
      ],
      [
        "class",
        `flex items-center gap-3
             bg-red-600 text-white
             px-4 py-3 rounded-lg shadow-lg
             animate-slide-in`,
        4,
        "ngIf",
      ],
      [
        1,
        "flex",
        "items-center",
        "gap-3",
        "bg-green-600",
        "text-white",
        "px-4",
        "py-3",
        "rounded-lg",
        "shadow-lg",
        "animate-slide-in",
      ],
      [1, "text-xl"],
      [
        1,
        "flex",
        "items-center",
        "gap-3",
        "bg-red-600",
        "text-white",
        "px-4",
        "py-3",
        "rounded-lg",
        "shadow-lg",
        "animate-slide-in",
      ],
    ],
    template: function (t, a) {
      (t & 1 &&
        (n(0, "div", 0), g(1, K, 3, 2, "ng-container", 1), S(2, "async"), i()),
        t & 2 && (p(), l("ngIf", w(2, 1, a.toast$))));
    },
    dependencies: [D, A, E],
    encapsulation: 2,
  });
};
var f = class e {
  title = "ladingForm";
  static ɵfac = function (t) {
    return new (t || e)();
  };
  static ɵcmp = c({
    type: e,
    selectors: [["app-root"]],
    decls: 3,
    vars: 0,
    consts: [[1, "font-din"]],
    template: function (t, a) {
      t & 1 && (n(0, "div", 0), I(1, "app-toast")(2, "router-outlet"), i());
    },
    dependencies: [k, d],
    encapsulation: 2,
  });
};
H(f, j).catch((e) => console.error(e));
