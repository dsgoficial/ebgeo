(function() {
	const { PI: e, sin: t, cos: n, tan: i, asin: r, atan2: a, acos: s, sqrt: o, abs: l, round: c } = Math, h = e / 180, u = 864e5, d = 2440588, m = 2451545, p = 6378.14;
	function f(e) {
		return /* @__PURE__ */ new Date((e + .5 - d) * u);
	}
	function _(e) {
		return e.valueOf() / u - .5 + d - m;
	}
	function g(e) {
		return e + function(e) {
			const t = 2e3 + e / 365.2425;
			let n;
			return t < 1920 ? (n = t - 1900, n * (1.494119 + n * (n * (.0061966 - 197e-6 * n) - .0598939)) - 2.79) : t < 1941 ? (n = t - 1920, 21.2 + n * (.84493 + n * (.0020936 * n - .0761))) : t < 1961 ? (n = t - 1950, 29.07 + n * (.407 + n * (-1 / 233 + n / 2547))) : t < 1986 ? (n = t - 1975, 45.45 + n * (1.067 + n * (-1 / 260 - n / 718))) : t < 2005 ? (n = t - 2e3, 63.86 + n * (.3345 + n * (n * (.0017275 + n * (651814e-9 + 2373599e-11 * n)) - .060374))) : t < 2050 ? (n = t - 2e3, 62.92 + n * (.32217 + .005589 * n)) : (n = (t - 1820) / 100, 32 * n * n - 20 - .5628 * (2150 - t));
		}(e) / 86400;
	}
	function v(e, r, s) {
		return (a(t(e), n(e) * t(r) - i(s) * n(r)) / h + 540) % 360;
	}
	function x(e, i, a) {
		return r(t(i) * t(a) + n(i) * n(a) * n(e));
	}
	function y(e, t) {
		return h * (280.46061837 + 360.98564736629 * e) - t;
	}
	function b(e) {
		return e < 0 && (e = 0), 2967e-7 / i(e + .00312536 / (e + .08901179));
	}
	function M(e) {
		const i = e / 36525, s = h * (280.46646 + i * (36000.76983 + 3032e-7 * i)), o = h * (357.52911 + i * (35999.05029 - 1537e-7 * i)), l = t(o), c = n(o), u = h * (125.04 - 1934.136 * i), d = s + h * ((1.914602 - i * (.004817 + 14e-6 * i)) * l + 2 * (.019993 - 101e-6 * i) * l * c + 289e-6 * l * (3 - 4 * l * l)) - h * (.00569 + .00478 * t(u)), m = h * (23.439291 - i * (.0130042 + i * (16e-8 - 504e-9 * i))) + .00256 * h * n(u);
		return {
			ra: a(n(m) * t(d), n(d)),
			dec: r(t(m) * t(d))
		};
	}
	function w(e, t, n) {
		const i = h * -n, r = h * t, a = _(e), s = M(g(a)), o = y(a, i) - s.ra, l = x(o, r, s.dec);
		return {
			azimuth: v(o, r, s.dec),
			altitude: (l + b(l)) / h
		};
	}
	const S = [
		[
			-.833,
			"sunrise",
			"sunset"
		],
		[
			-.3,
			"sunriseEnd",
			"sunsetStart"
		],
		[
			-6,
			"dawn",
			"dusk"
		],
		[
			-12,
			"nauticalDawn",
			"nauticalDusk"
		],
		[
			-18,
			"nightEnd",
			"night"
		],
		[
			6,
			"goldenHourEnd",
			"goldenHour"
		]
	], E = 9e-4;
	function z(t) {
		return t - 2 * e * c(t / (2 * e));
	}
	function C(i, r, a, o, c, h) {
		const u = (t(i) - t(c) * t(h)) / (n(c) * n(h));
		if (u < -1 || u > 1) return NaN;
		let d = r + a * s(u) / (2 * e);
		for (let s = 0; s < 2; s++) {
			const r = M(g(d)), a = z(y(d, o) - r.ra), s = x(a, c, r.dec), h = n(c) * n(r.dec) * t(a);
			if (l(h) < 1e-6) break;
			d += (s - i) / (2 * e * h);
		}
		return d;
	}
	const A = new Int32Array([
		0,
		0,
		1,
		0,
		6288774,
		-20905355,
		2,
		0,
		-1,
		0,
		1274027,
		-3699111,
		2,
		0,
		0,
		0,
		658314,
		-2955968,
		0,
		0,
		2,
		0,
		213618,
		-569925,
		0,
		1,
		0,
		0,
		-185116,
		48888,
		0,
		0,
		0,
		2,
		-114332,
		-3149,
		2,
		0,
		-2,
		0,
		58793,
		246158,
		2,
		-1,
		-1,
		0,
		57066,
		-152138,
		2,
		0,
		1,
		0,
		53322,
		-170733,
		2,
		-1,
		0,
		0,
		45758,
		-204586,
		0,
		1,
		-1,
		0,
		-40923,
		-129620,
		1,
		0,
		0,
		0,
		-34720,
		108743,
		0,
		1,
		1,
		0,
		-30383,
		104755,
		2,
		0,
		0,
		-2,
		15327,
		10321,
		0,
		0,
		1,
		2,
		-12528,
		0,
		0,
		0,
		1,
		-2,
		10980,
		79661,
		4,
		0,
		-1,
		0,
		10675,
		-34782,
		0,
		0,
		3,
		0,
		10034,
		-23210,
		4,
		0,
		-2,
		0,
		8548,
		-21636,
		2,
		1,
		-1,
		0,
		-7888,
		24208,
		2,
		1,
		0,
		0,
		-6766,
		30824,
		1,
		0,
		-1,
		0,
		-5163,
		-8379,
		1,
		1,
		0,
		0,
		4987,
		-16675,
		2,
		-1,
		1,
		0,
		4036,
		-12831,
		2,
		0,
		2,
		0,
		3994,
		-10445,
		4,
		0,
		0,
		0,
		3861,
		-11650,
		2,
		0,
		-3,
		0,
		3665,
		14403,
		0,
		1,
		-2,
		0,
		-2689,
		-7003,
		2,
		0,
		-1,
		2,
		-2602,
		0,
		2,
		-1,
		-2,
		0,
		2390,
		10056,
		1,
		0,
		1,
		0,
		-2348,
		6322,
		2,
		-2,
		0,
		0,
		2236,
		-9884,
		0,
		1,
		2,
		0,
		-2120,
		5751,
		0,
		2,
		0,
		0,
		-2069,
		0,
		2,
		-2,
		-1,
		0,
		2048,
		-4950,
		2,
		0,
		1,
		-2,
		-1773,
		4130,
		2,
		0,
		0,
		2,
		-1595,
		0,
		4,
		-1,
		-1,
		0,
		1215,
		-3958,
		0,
		0,
		2,
		2,
		-1110,
		0,
		3,
		0,
		-1,
		0,
		-892,
		3258,
		2,
		1,
		1,
		0,
		-810,
		2616,
		4,
		-1,
		-2,
		0,
		759,
		-1897,
		0,
		2,
		-1,
		0,
		-713,
		-2117,
		2,
		2,
		-1,
		0,
		-700,
		2354,
		2,
		1,
		-2,
		0,
		691,
		0,
		2,
		-1,
		0,
		-2,
		596,
		0,
		4,
		0,
		1,
		0,
		549,
		-1423,
		0,
		0,
		4,
		0,
		537,
		-1117,
		4,
		-1,
		0,
		0,
		520,
		-1571,
		1,
		0,
		-2,
		0,
		-487,
		-1739,
		2,
		1,
		0,
		-2,
		-399,
		0,
		0,
		0,
		2,
		-2,
		-381,
		-4421,
		1,
		1,
		1,
		0,
		351,
		0,
		3,
		0,
		-2,
		0,
		-340,
		0,
		4,
		0,
		-3,
		0,
		330,
		0,
		2,
		-1,
		2,
		0,
		327,
		0,
		0,
		2,
		1,
		0,
		-323,
		1165,
		1,
		1,
		-1,
		0,
		299,
		0,
		2,
		0,
		3,
		0,
		294,
		0,
		2,
		0,
		-1,
		-2,
		0,
		8752
	]), T = new Int32Array([
		0,
		0,
		0,
		1,
		5128122,
		0,
		0,
		1,
		1,
		280602,
		0,
		0,
		1,
		-1,
		277693,
		2,
		0,
		0,
		-1,
		173237,
		2,
		0,
		-1,
		1,
		55413,
		2,
		0,
		-1,
		-1,
		46271,
		2,
		0,
		0,
		1,
		32573,
		0,
		0,
		2,
		1,
		17198,
		2,
		0,
		1,
		-1,
		9266,
		0,
		0,
		2,
		-1,
		8822,
		2,
		-1,
		0,
		-1,
		8216,
		2,
		0,
		-2,
		-1,
		4324,
		2,
		0,
		1,
		1,
		4200,
		2,
		1,
		0,
		-1,
		-3359,
		2,
		-1,
		-1,
		1,
		2463,
		2,
		-1,
		0,
		1,
		2211,
		2,
		-1,
		-1,
		-1,
		2065,
		0,
		1,
		-1,
		-1,
		-1870,
		4,
		0,
		-1,
		-1,
		1828,
		0,
		1,
		0,
		1,
		-1794,
		0,
		0,
		0,
		3,
		-1749,
		0,
		1,
		-1,
		1,
		-1565,
		1,
		0,
		0,
		1,
		-1491,
		0,
		1,
		1,
		1,
		-1475,
		0,
		1,
		1,
		-1,
		-1410,
		0,
		1,
		0,
		-1,
		-1344,
		1,
		0,
		0,
		-1,
		-1335,
		0,
		0,
		3,
		1,
		1107,
		4,
		0,
		0,
		-1,
		1021,
		4,
		0,
		-1,
		1,
		833,
		0,
		0,
		1,
		-3,
		777,
		4,
		0,
		-2,
		1,
		671,
		2,
		0,
		0,
		-3,
		607,
		2,
		0,
		2,
		-1,
		596,
		2,
		-1,
		1,
		-1,
		491,
		2,
		0,
		-2,
		1,
		-451,
		0,
		0,
		3,
		-1,
		439,
		2,
		0,
		2,
		1,
		422,
		2,
		0,
		-3,
		-1,
		421,
		2,
		1,
		-1,
		1,
		-366,
		2,
		1,
		0,
		1,
		-351,
		4,
		0,
		0,
		1,
		331,
		2,
		-1,
		1,
		1,
		315,
		2,
		-2,
		0,
		-1,
		302,
		0,
		0,
		1,
		3,
		-283,
		2,
		1,
		1,
		-1,
		-229,
		1,
		1,
		0,
		-1,
		223,
		1,
		1,
		0,
		1,
		223,
		0,
		1,
		-2,
		-1,
		-220,
		2,
		1,
		-1,
		-1,
		-220,
		1,
		0,
		1,
		1,
		-185,
		2,
		-1,
		-2,
		-1,
		181,
		0,
		1,
		2,
		1,
		-177,
		4,
		0,
		-2,
		-1,
		176,
		4,
		-1,
		-1,
		-1,
		166,
		1,
		0,
		1,
		-1,
		-164,
		4,
		0,
		1,
		-1,
		132,
		1,
		0,
		-1,
		-1,
		-119,
		4,
		-1,
		0,
		-1,
		115,
		2,
		-2,
		0,
		1,
		107
	]);
	function k(e) {
		const s = e / 36525, o = 218.3164477 + s * (481267.88123421 + s * (s * (1 / 538841 - s / 65194e3) - .0015786)), l = 119.75 + 131.849 * s, c = 53.09 + 479264.29 * s, u = 313.45 + 481266.484 * s, d = 1 - s * (.002516 + 74e-7 * s), m = h * (297.8501921 + s * (445267.1114034 + s * (s * (1 / 545868 - s / 113065e3) - .0018819))), p = h * (357.5291092 + s * (35999.0502909 + s * (s / 2449e4 - 1536e-7))), f = h * (134.9633964 + s * (477198.8675055 + s * (.0087414 + s * (1 / 69699 - s / 14712e3)))), _ = h * (93.272095 + s * (483202.0175233 + s * (s * (-1 / 3526e3 + s / 86331e4) - .0036539)));
		let g = 0, v = 0, x = 0;
		for (let i = 0; i < A.length; i += 6) {
			const e = A[i + 1], r = A[i] * m + e * p + A[i + 2] * f + A[i + 3] * _, a = 1 === e || -1 === e ? d : 2 === e || -2 === e ? d * d : 1;
			g += A[i + 4] * a * t(r), v += A[i + 5] * a * n(r);
		}
		for (let n = 0; n < T.length; n += 5) {
			const e = T[n + 1], i = T[n] * m + e * p + T[n + 2] * f + T[n + 3] * _, r = 1 === e || -1 === e ? d : 2 === e || -2 === e ? d * d : 1;
			x += T[n + 4] * r * t(i);
		}
		const y = h * l, b = h * o;
		g += 3958 * t(y) + 1962 * t(b - _) + 318 * t(h * c), x += -2235 * t(b) + 382 * t(h * u) + 175 * t(y - _) + 175 * t(y + _) + 127 * t(b - f) - 115 * t(b + f);
		const { dpsi: M, eps: w } = function(e) {
			const i = h * (125.04452 - 1934.136261 * e), r = h * (280.4665 + 36000.7698 * e), a = h * (218.3165 + 481267.8813 * e), s = (-17.2 * t(i) - 1.32 * t(2 * r) - .23 * t(2 * a) + .21 * t(2 * i)) / 3600, o = (9.2 * n(i) + .57 * n(2 * r) + .1 * n(2 * a) - .09 * n(2 * i)) / 3600;
			return {
				dpsi: s,
				eps: h * (23.439291 - e * (.0130042 + e * (16e-8 - 504e-9 * e)) + o)
			};
		}(s), S = h * (o + g / 1e6 + M), E = h * (x / 1e6);
		return {
			ra: a(t(S) * n(w) - i(E) * t(w), n(S)),
			dec: r(t(E) * n(w) + n(E) * t(w) * t(S)),
			dist: 385000.56 + v / 1e3
		};
	}
	function D(e, s, o) {
		const l = h * -o, c = h * s, u = _(e), d = k(g(u)), m = y(u, l) - d.ra, f = x(m, c, d.dec), M = f - r(p / d.dist * n(f)), w = a(t(m), i(c) * n(d.dec) - t(d.dec) * n(m));
		return {
			azimuth: v(m, c, d.dec),
			altitude: (M + b(M)) / h,
			distance: d.dist,
			parallacticAngle: w / h
		};
	}
	function N(i = /* @__PURE__ */ new Date()) {
		const r = g(_(i)), o = M(r), l = k(r), c = 149598e3, u = s(t(o.dec) * t(l.dec) + n(o.dec) * n(l.dec) * n(o.ra - l.ra)), d = a(c * t(u), l.dist - c * n(u)), m = a(n(o.dec) * t(o.ra - l.ra), t(o.dec) * n(l.dec) - n(o.dec) * t(l.dec) * n(o.ra - l.ra)), p = m < 0;
		return {
			fraction: (1 + n(d)) / 2,
			phase: .5 + .5 * d * (p ? -1 : 1) / e,
			angle: m / h,
			waxing: p
		};
	}
	function R(e, t) {
		return new Date(e.valueOf() + t * u / 24);
	}
	function O(e, t, n) {
		const i = D(e, t, n);
		return i.altitude + .2725 * r(p / i.distance) / h + .09;
	}
	function P(e, t, n) {
		for (let i = 0; i < 2; i++) e -= O(new Date(e), t, n) / ((O(new Date(e + 3e4), t, n) - O(/* @__PURE__ */ new Date(e - 3e4), t, n)) / 6e4);
		return e;
	}
	Object.freeze([
		"dom",
		"seg",
		"ter",
		"qua",
		"qui",
		"sex",
		"sáb"
	]), Object.freeze([
		0,
		0,
		0,
		0
	]);
	const F = 2300, I = 2301, U = 2302, L = "srgb", V = "srgb-linear", j = "display-p3", B = "display-p3-linear", W = "linear", H = "srgb", q = "rec709";
	var G = class {
		addEventListener(e, t) {
			void 0 === this._listeners && (this._listeners = {});
			const n = this._listeners;
			void 0 === n[e] && (n[e] = []), -1 === n[e].indexOf(t) && n[e].push(t);
		}
		hasEventListener(e, t) {
			if (void 0 === this._listeners) return !1;
			const n = this._listeners;
			return void 0 !== n[e] && -1 !== n[e].indexOf(t);
		}
		removeEventListener(e, t) {
			if (void 0 === this._listeners) return;
			const n = this._listeners[e];
			if (void 0 !== n) {
				const e = n.indexOf(t);
				-1 !== e && n.splice(e, 1);
			}
		}
		dispatchEvent(e) {
			if (void 0 === this._listeners) return;
			const t = this._listeners[e.type];
			if (void 0 !== t) {
				e.target = this;
				const n = t.slice(0);
				for (let t = 0, i = n.length; t < i; t++) n[t].call(this, e);
				e.target = null;
			}
		}
	};
	const Y = [
		"00",
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"0a",
		"0b",
		"0c",
		"0d",
		"0e",
		"0f",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"1a",
		"1b",
		"1c",
		"1d",
		"1e",
		"1f",
		"20",
		"21",
		"22",
		"23",
		"24",
		"25",
		"26",
		"27",
		"28",
		"29",
		"2a",
		"2b",
		"2c",
		"2d",
		"2e",
		"2f",
		"30",
		"31",
		"32",
		"33",
		"34",
		"35",
		"36",
		"37",
		"38",
		"39",
		"3a",
		"3b",
		"3c",
		"3d",
		"3e",
		"3f",
		"40",
		"41",
		"42",
		"43",
		"44",
		"45",
		"46",
		"47",
		"48",
		"49",
		"4a",
		"4b",
		"4c",
		"4d",
		"4e",
		"4f",
		"50",
		"51",
		"52",
		"53",
		"54",
		"55",
		"56",
		"57",
		"58",
		"59",
		"5a",
		"5b",
		"5c",
		"5d",
		"5e",
		"5f",
		"60",
		"61",
		"62",
		"63",
		"64",
		"65",
		"66",
		"67",
		"68",
		"69",
		"6a",
		"6b",
		"6c",
		"6d",
		"6e",
		"6f",
		"70",
		"71",
		"72",
		"73",
		"74",
		"75",
		"76",
		"77",
		"78",
		"79",
		"7a",
		"7b",
		"7c",
		"7d",
		"7e",
		"7f",
		"80",
		"81",
		"82",
		"83",
		"84",
		"85",
		"86",
		"87",
		"88",
		"89",
		"8a",
		"8b",
		"8c",
		"8d",
		"8e",
		"8f",
		"90",
		"91",
		"92",
		"93",
		"94",
		"95",
		"96",
		"97",
		"98",
		"99",
		"9a",
		"9b",
		"9c",
		"9d",
		"9e",
		"9f",
		"a0",
		"a1",
		"a2",
		"a3",
		"a4",
		"a5",
		"a6",
		"a7",
		"a8",
		"a9",
		"aa",
		"ab",
		"ac",
		"ad",
		"ae",
		"af",
		"b0",
		"b1",
		"b2",
		"b3",
		"b4",
		"b5",
		"b6",
		"b7",
		"b8",
		"b9",
		"ba",
		"bb",
		"bc",
		"bd",
		"be",
		"bf",
		"c0",
		"c1",
		"c2",
		"c3",
		"c4",
		"c5",
		"c6",
		"c7",
		"c8",
		"c9",
		"ca",
		"cb",
		"cc",
		"cd",
		"ce",
		"cf",
		"d0",
		"d1",
		"d2",
		"d3",
		"d4",
		"d5",
		"d6",
		"d7",
		"d8",
		"d9",
		"da",
		"db",
		"dc",
		"dd",
		"de",
		"df",
		"e0",
		"e1",
		"e2",
		"e3",
		"e4",
		"e5",
		"e6",
		"e7",
		"e8",
		"e9",
		"ea",
		"eb",
		"ec",
		"ed",
		"ee",
		"ef",
		"f0",
		"f1",
		"f2",
		"f3",
		"f4",
		"f5",
		"f6",
		"f7",
		"f8",
		"f9",
		"fa",
		"fb",
		"fc",
		"fd",
		"fe",
		"ff"
	];
	function $() {
		const e = 4294967295 * Math.random() | 0, t = 4294967295 * Math.random() | 0, n = 4294967295 * Math.random() | 0, i = 4294967295 * Math.random() | 0;
		return (Y[255 & e] + Y[e >> 8 & 255] + Y[e >> 16 & 255] + Y[e >> 24 & 255] + "-" + Y[255 & t] + Y[t >> 8 & 255] + "-" + Y[t >> 16 & 15 | 64] + Y[t >> 24 & 255] + "-" + Y[63 & n | 128] + Y[n >> 8 & 255] + "-" + Y[n >> 16 & 255] + Y[n >> 24 & 255] + Y[255 & i] + Y[i >> 8 & 255] + Y[i >> 16 & 255] + Y[i >> 24 & 255]).toLowerCase();
	}
	function Z(e, t, n) {
		return Math.max(t, Math.min(n, e));
	}
	function X(e, t, n) {
		return (1 - n) * e + n * t;
	}
	var J = class e {
		constructor(t = 0, n = 0) {
			e.prototype.isVector2 = !0, this.x = t, this.y = n;
		}
		get width() {
			return this.x;
		}
		set width(e) {
			this.x = e;
		}
		get height() {
			return this.y;
		}
		set height(e) {
			this.y = e;
		}
		set(e, t) {
			return this.x = e, this.y = t, this;
		}
		setScalar(e) {
			return this.x = e, this.y = e, this;
		}
		setX(e) {
			return this.x = e, this;
		}
		setY(e) {
			return this.y = e, this;
		}
		setComponent(e, t) {
			switch (e) {
				case 0:
					this.x = t;
					break;
				case 1:
					this.y = t;
					break;
				default: throw new Error("index is out of range: " + e);
			}
			return this;
		}
		getComponent(e) {
			switch (e) {
				case 0: return this.x;
				case 1: return this.y;
				default: throw new Error("index is out of range: " + e);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y);
		}
		copy(e) {
			return this.x = e.x, this.y = e.y, this;
		}
		add(e) {
			return this.x += e.x, this.y += e.y, this;
		}
		addScalar(e) {
			return this.x += e, this.y += e, this;
		}
		addVectors(e, t) {
			return this.x = e.x + t.x, this.y = e.y + t.y, this;
		}
		addScaledVector(e, t) {
			return this.x += e.x * t, this.y += e.y * t, this;
		}
		sub(e) {
			return this.x -= e.x, this.y -= e.y, this;
		}
		subScalar(e) {
			return this.x -= e, this.y -= e, this;
		}
		subVectors(e, t) {
			return this.x = e.x - t.x, this.y = e.y - t.y, this;
		}
		multiply(e) {
			return this.x *= e.x, this.y *= e.y, this;
		}
		multiplyScalar(e) {
			return this.x *= e, this.y *= e, this;
		}
		divide(e) {
			return this.x /= e.x, this.y /= e.y, this;
		}
		divideScalar(e) {
			return this.multiplyScalar(1 / e);
		}
		applyMatrix3(e) {
			const t = this.x, n = this.y, i = e.elements;
			return this.x = i[0] * t + i[3] * n + i[6], this.y = i[1] * t + i[4] * n + i[7], this;
		}
		min(e) {
			return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
		}
		max(e) {
			return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
		}
		clamp(e, t) {
			return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this;
		}
		clampScalar(e, t) {
			return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this;
		}
		clampLength(e, t) {
			const n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this;
		}
		dot(e) {
			return this.x * e.x + this.y * e.y;
		}
		cross(e) {
			return this.x * e.y - this.y * e.x;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		angle() {
			return Math.atan2(-this.y, -this.x) + Math.PI;
		}
		angleTo(e) {
			const t = Math.sqrt(this.lengthSq() * e.lengthSq());
			if (0 === t) return Math.PI / 2;
			const n = this.dot(e) / t;
			return Math.acos(Z(n, -1, 1));
		}
		distanceTo(e) {
			return Math.sqrt(this.distanceToSquared(e));
		}
		distanceToSquared(e) {
			const t = this.x - e.x, n = this.y - e.y;
			return t * t + n * n;
		}
		manhattanDistanceTo(e) {
			return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
		}
		setLength(e) {
			return this.normalize().multiplyScalar(e);
		}
		lerp(e, t) {
			return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
		}
		lerpVectors(e, t, n) {
			return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
		}
		equals(e) {
			return e.x === this.x && e.y === this.y;
		}
		fromArray(e, t = 0) {
			return this.x = e[t], this.y = e[t + 1], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.x, e[t + 1] = this.y, e;
		}
		fromBufferAttribute(e, t) {
			return this.x = e.getX(t), this.y = e.getY(t), this;
		}
		rotateAround(e, t) {
			const n = Math.cos(t), i = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
			return this.x = r * n - a * i + e.x, this.y = r * i + a * n + e.y, this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y;
		}
	}, Q = class e {
		constructor(t, n, i, r, a, s, o, l, c) {
			e.prototype.isMatrix3 = !0, this.elements = [
				1,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				1
			], void 0 !== t && this.set(t, n, i, r, a, s, o, l, c);
		}
		set(e, t, n, i, r, a, s, o, l) {
			const c = this.elements;
			return c[0] = e, c[1] = i, c[2] = s, c[3] = t, c[4] = r, c[5] = o, c[6] = n, c[7] = a, c[8] = l, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
		}
		copy(e) {
			const t = this.elements, n = e.elements;
			return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
		}
		extractBasis(e, t, n) {
			return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
		}
		setFromMatrix4(e) {
			const t = e.elements;
			return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
		}
		multiply(e) {
			return this.multiplyMatrices(this, e);
		}
		premultiply(e) {
			return this.multiplyMatrices(e, this);
		}
		multiplyMatrices(e, t) {
			const n = e.elements, i = t.elements, r = this.elements, a = n[0], s = n[3], o = n[6], l = n[1], c = n[4], h = n[7], u = n[2], d = n[5], m = n[8], p = i[0], f = i[3], _ = i[6], g = i[1], v = i[4], x = i[7], y = i[2], b = i[5], M = i[8];
			return r[0] = a * p + s * g + o * y, r[3] = a * f + s * v + o * b, r[6] = a * _ + s * x + o * M, r[1] = l * p + c * g + h * y, r[4] = l * f + c * v + h * b, r[7] = l * _ + c * x + h * M, r[2] = u * p + d * g + m * y, r[5] = u * f + d * v + m * b, r[8] = u * _ + d * x + m * M, this;
		}
		multiplyScalar(e) {
			const t = this.elements;
			return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
		}
		determinant() {
			const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], s = e[5], o = e[6], l = e[7], c = e[8];
			return t * a * c - t * s * l - n * r * c + n * s * o + i * r * l - i * a * o;
		}
		invert() {
			const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], s = e[5], o = e[6], l = e[7], c = e[8], h = c * a - s * l, u = s * o - c * r, d = l * r - a * o, m = t * h + n * u + i * d;
			if (0 === m) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
			const p = 1 / m;
			return e[0] = h * p, e[1] = (i * l - c * n) * p, e[2] = (s * n - i * a) * p, e[3] = u * p, e[4] = (c * t - i * o) * p, e[5] = (i * r - s * t) * p, e[6] = d * p, e[7] = (n * o - l * t) * p, e[8] = (a * t - n * r) * p, this;
		}
		transpose() {
			let e;
			const t = this.elements;
			return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
		}
		getNormalMatrix(e) {
			return this.setFromMatrix4(e).invert().transpose();
		}
		transposeIntoArray(e) {
			const t = this.elements;
			return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
		}
		setUvTransform(e, t, n, i, r, a, s) {
			const o = Math.cos(r), l = Math.sin(r);
			return this.set(n * o, n * l, -n * (o * a + l * s) + a + e, -i * l, i * o, -i * (-l * a + o * s) + s + t, 0, 0, 1), this;
		}
		scale(e, t) {
			return this.premultiply(K.makeScale(e, t)), this;
		}
		rotate(e) {
			return this.premultiply(K.makeRotation(-e)), this;
		}
		translate(e, t) {
			return this.premultiply(K.makeTranslation(e, t)), this;
		}
		makeTranslation(e, t) {
			return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
		}
		makeRotation(e) {
			const t = Math.cos(e), n = Math.sin(e);
			return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
		}
		makeScale(e, t) {
			return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
		}
		equals(e) {
			const t = this.elements, n = e.elements;
			for (let i = 0; i < 9; i++) if (t[i] !== n[i]) return !1;
			return !0;
		}
		fromArray(e, t = 0) {
			for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
			return this;
		}
		toArray(e = [], t = 0) {
			const n = this.elements;
			return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
		}
		clone() {
			return new this.constructor().fromArray(this.elements);
		}
	};
	const K = new Q();
	function ee(e) {
		return document.createElementNS("http://www.w3.org/1999/xhtml", e);
	}
	const te = new Q().set(.8224621, .177538, 0, .0331941, .9668058, 0, .0170827, .0723974, .9105199), ne = new Q().set(1.2249401, -.2249404, 0, -.0420569, 1.0420571, 0, -.0196376, -.0786361, 1.0982735), ie = {
		[V]: {
			transfer: W,
			primaries: q,
			toReference: (e) => e,
			fromReference: (e) => e
		},
		[L]: {
			transfer: H,
			primaries: q,
			toReference: (e) => e.convertSRGBToLinear(),
			fromReference: (e) => e.convertLinearToSRGB()
		},
		[B]: {
			transfer: W,
			primaries: "p3",
			toReference: (e) => e.applyMatrix3(ne),
			fromReference: (e) => e.applyMatrix3(te)
		},
		[j]: {
			transfer: H,
			primaries: "p3",
			toReference: (e) => e.convertSRGBToLinear().applyMatrix3(ne),
			fromReference: (e) => e.applyMatrix3(te).convertLinearToSRGB()
		}
	}, re = /* @__PURE__ */ new Set([V, B]), ae = {
		enabled: !0,
		_workingColorSpace: V,
		get workingColorSpace() {
			return this._workingColorSpace;
		},
		set workingColorSpace(e) {
			if (!re.has(e)) throw new Error(`Unsupported working color space, "${e}".`);
			this._workingColorSpace = e;
		},
		convert: function(e, t, n) {
			if (!1 === this.enabled || t === n || !t || !n) return e;
			const i = ie[t].toReference;
			return (0, ie[n].fromReference)(i(e));
		},
		fromWorkingColorSpace: function(e, t) {
			return this.convert(e, this._workingColorSpace, t);
		},
		toWorkingColorSpace: function(e, t) {
			return this.convert(e, t, this._workingColorSpace);
		},
		getPrimaries: function(e) {
			return ie[e].primaries;
		},
		getTransfer: function(e) {
			return "" === e ? W : ie[e].transfer;
		}
	};
	function se(e) {
		return e < .04045 ? .0773993808 * e : Math.pow(.9478672986 * e + .0521327014, 2.4);
	}
	function oe(e) {
		return e < .0031308 ? 12.92 * e : 1.055 * Math.pow(e, .41666) - .055;
	}
	let le;
	var ce = class {
		static getDataURL(e) {
			if (/^data:/i.test(e.src)) return e.src;
			if ("undefined" == typeof HTMLCanvasElement) return e.src;
			let t;
			if (e instanceof HTMLCanvasElement) t = e;
			else {
				void 0 === le && (le = ee("canvas")), le.width = e.width, le.height = e.height;
				const n = le.getContext("2d");
				e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = le;
			}
			return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", .6)) : t.toDataURL("image/png");
		}
		static sRGBToLinear(e) {
			if ("undefined" != typeof HTMLImageElement && e instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && e instanceof ImageBitmap) {
				const t = ee("canvas");
				t.width = e.width, t.height = e.height;
				const n = t.getContext("2d");
				n.drawImage(e, 0, 0, e.width, e.height);
				const i = n.getImageData(0, 0, e.width, e.height), r = i.data;
				for (let e = 0; e < r.length; e++) r[e] = 255 * se(r[e] / 255);
				return n.putImageData(i, 0, 0), t;
			}
			if (e.data) {
				const t = e.data.slice(0);
				for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(255 * se(t[e] / 255)) : t[e] = se(t[e]);
				return {
					data: t,
					width: e.width,
					height: e.height
				};
			}
			return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
		}
	};
	let he = 0;
	var ue = class {
		constructor(e = null) {
			this.isSource = !0, Object.defineProperty(this, "id", { value: he++ }), this.uuid = $(), this.data = e, this.dataReady = !0, this.version = 0;
		}
		set needsUpdate(e) {
			!0 === e && this.version++;
		}
		toJSON(e) {
			const t = void 0 === e || "string" == typeof e;
			if (!t && void 0 !== e.images[this.uuid]) return e.images[this.uuid];
			const n = {
				uuid: this.uuid,
				url: ""
			}, i = this.data;
			if (null !== i) {
				let e;
				if (Array.isArray(i)) {
					e = [];
					for (let t = 0, n = i.length; t < n; t++) i[t].isDataTexture ? e.push(de(i[t].image)) : e.push(de(i[t]));
				} else e = de(i);
				n.url = e;
			}
			return t || (e.images[this.uuid] = n), n;
		}
	};
	function de(e) {
		return "undefined" != typeof HTMLImageElement && e instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && e instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && e instanceof ImageBitmap ? ce.getDataURL(e) : e.data ? {
			data: Array.from(e.data),
			width: e.width,
			height: e.height,
			type: e.data.constructor.name
		} : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
	}
	let me = 0;
	var pe = class e extends G {
		constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, i = 1001, r = 1001, a = 1006, s = 1008, o = 1023, l = 1009, c = e.DEFAULT_ANISOTROPY, h = "") {
			super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: me++ }), this.uuid = $(), this.name = "", this.source = new ue(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = a, this.minFilter = s, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new J(0, 0), this.repeat = new J(1, 1), this.center = new J(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Q(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
		}
		get image() {
			return this.source.data;
		}
		set image(e = null) {
			this.source.data = e;
		}
		updateMatrix() {
			this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
		}
		toJSON(e) {
			const t = void 0 === e || "string" == typeof e;
			if (!t && void 0 !== e.textures[this.uuid]) return e.textures[this.uuid];
			const n = {
				metadata: {
					version: 4.6,
					type: "Texture",
					generator: "Texture.toJSON"
				},
				uuid: this.uuid,
				name: this.name,
				image: this.source.toJSON(e).uuid,
				mapping: this.mapping,
				channel: this.channel,
				repeat: [this.repeat.x, this.repeat.y],
				offset: [this.offset.x, this.offset.y],
				center: [this.center.x, this.center.y],
				rotation: this.rotation,
				wrap: [this.wrapS, this.wrapT],
				format: this.format,
				internalFormat: this.internalFormat,
				type: this.type,
				colorSpace: this.colorSpace,
				minFilter: this.minFilter,
				magFilter: this.magFilter,
				anisotropy: this.anisotropy,
				flipY: this.flipY,
				generateMipmaps: this.generateMipmaps,
				premultiplyAlpha: this.premultiplyAlpha,
				unpackAlignment: this.unpackAlignment
			};
			return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
		transformUv(e) {
			if (300 !== this.mapping) return e;
			if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
				case 1e3:
					e.x = e.x - Math.floor(e.x);
					break;
				case 1001:
					e.x = e.x < 0 ? 0 : 1;
					break;
				case 1002: 1 === Math.abs(Math.floor(e.x) % 2) ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
			}
			if (e.y < 0 || e.y > 1) switch (this.wrapT) {
				case 1e3:
					e.y = e.y - Math.floor(e.y);
					break;
				case 1001:
					e.y = e.y < 0 ? 0 : 1;
					break;
				case 1002: 1 === Math.abs(Math.floor(e.y) % 2) ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
			}
			return this.flipY && (e.y = 1 - e.y), e;
		}
		set needsUpdate(e) {
			!0 === e && (this.version++, this.source.needsUpdate = !0);
		}
		set needsPMREMUpdate(e) {
			!0 === e && this.pmremVersion++;
		}
	};
	pe.DEFAULT_IMAGE = null, pe.DEFAULT_MAPPING = 300, pe.DEFAULT_ANISOTROPY = 1;
	var fe = class {
		constructor(e = 0, t = 0, n = 0, i = 1) {
			this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = i;
		}
		static slerpFlat(e, t, n, i, r, a, s) {
			let o = n[i + 0], l = n[i + 1], c = n[i + 2], h = n[i + 3];
			const u = r[a + 0], d = r[a + 1], m = r[a + 2], p = r[a + 3];
			if (0 === s) return e[t + 0] = o, e[t + 1] = l, e[t + 2] = c, void (e[t + 3] = h);
			if (1 === s) return e[t + 0] = u, e[t + 1] = d, e[t + 2] = m, void (e[t + 3] = p);
			if (h !== p || o !== u || l !== d || c !== m) {
				let e = 1 - s;
				const t = o * u + l * d + c * m + h * p, n = t >= 0 ? 1 : -1, i = 1 - t * t;
				if (i > Number.EPSILON) {
					const r = Math.sqrt(i), a = Math.atan2(r, t * n);
					e = Math.sin(e * a) / r, s = Math.sin(s * a) / r;
				}
				const r = s * n;
				if (o = o * e + u * r, l = l * e + d * r, c = c * e + m * r, h = h * e + p * r, e === 1 - s) {
					const e = 1 / Math.sqrt(o * o + l * l + c * c + h * h);
					o *= e, l *= e, c *= e, h *= e;
				}
			}
			e[t] = o, e[t + 1] = l, e[t + 2] = c, e[t + 3] = h;
		}
		static multiplyQuaternionsFlat(e, t, n, i, r, a) {
			const s = n[i], o = n[i + 1], l = n[i + 2], c = n[i + 3], h = r[a], u = r[a + 1], d = r[a + 2], m = r[a + 3];
			return e[t] = s * m + c * h + o * d - l * u, e[t + 1] = o * m + c * u + l * h - s * d, e[t + 2] = l * m + c * d + s * u - o * h, e[t + 3] = c * m - s * h - o * u - l * d, e;
		}
		get x() {
			return this._x;
		}
		set x(e) {
			this._x = e, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(e) {
			this._y = e, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(e) {
			this._z = e, this._onChangeCallback();
		}
		get w() {
			return this._w;
		}
		set w(e) {
			this._w = e, this._onChangeCallback();
		}
		set(e, t, n, i) {
			return this._x = e, this._y = t, this._z = n, this._w = i, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._w);
		}
		copy(e) {
			return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
		}
		setFromEuler(e, t = !0) {
			const n = e._x, i = e._y, r = e._z, a = e._order, s = Math.cos, o = Math.sin, l = s(n / 2), c = s(i / 2), h = s(r / 2), u = o(n / 2), d = o(i / 2), m = o(r / 2);
			switch (a) {
				case "XYZ":
					this._x = u * c * h + l * d * m, this._y = l * d * h - u * c * m, this._z = l * c * m + u * d * h, this._w = l * c * h - u * d * m;
					break;
				case "YXZ":
					this._x = u * c * h + l * d * m, this._y = l * d * h - u * c * m, this._z = l * c * m - u * d * h, this._w = l * c * h + u * d * m;
					break;
				case "ZXY":
					this._x = u * c * h - l * d * m, this._y = l * d * h + u * c * m, this._z = l * c * m + u * d * h, this._w = l * c * h - u * d * m;
					break;
				case "ZYX":
					this._x = u * c * h - l * d * m, this._y = l * d * h + u * c * m, this._z = l * c * m - u * d * h, this._w = l * c * h + u * d * m;
					break;
				case "YZX":
					this._x = u * c * h + l * d * m, this._y = l * d * h + u * c * m, this._z = l * c * m - u * d * h, this._w = l * c * h - u * d * m;
					break;
				case "XZY":
					this._x = u * c * h - l * d * m, this._y = l * d * h - u * c * m, this._z = l * c * m + u * d * h, this._w = l * c * h + u * d * m;
					break;
				default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
			}
			return !0 === t && this._onChangeCallback(), this;
		}
		setFromAxisAngle(e, t) {
			const n = t / 2, i = Math.sin(n);
			return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
		}
		setFromRotationMatrix(e) {
			const t = e.elements, n = t[0], i = t[4], r = t[8], a = t[1], s = t[5], o = t[9], l = t[2], c = t[6], h = t[10], u = n + s + h;
			if (u > 0) {
				const e = .5 / Math.sqrt(u + 1);
				this._w = .25 / e, this._x = (c - o) * e, this._y = (r - l) * e, this._z = (a - i) * e;
			} else if (n > s && n > h) {
				const e = 2 * Math.sqrt(1 + n - s - h);
				this._w = (c - o) / e, this._x = .25 * e, this._y = (i + a) / e, this._z = (r + l) / e;
			} else if (s > h) {
				const e = 2 * Math.sqrt(1 + s - n - h);
				this._w = (r - l) / e, this._x = (i + a) / e, this._y = .25 * e, this._z = (o + c) / e;
			} else {
				const e = 2 * Math.sqrt(1 + h - n - s);
				this._w = (a - i) / e, this._x = (r + l) / e, this._y = (o + c) / e, this._z = .25 * e;
			}
			return this._onChangeCallback(), this;
		}
		setFromUnitVectors(e, t) {
			let n = e.dot(t) + 1;
			return n < Number.EPSILON ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
		}
		angleTo(e) {
			return 2 * Math.acos(Math.abs(Z(this.dot(e), -1, 1)));
		}
		rotateTowards(e, t) {
			const n = this.angleTo(e);
			if (0 === n) return this;
			const i = Math.min(1, t / n);
			return this.slerp(e, i), this;
		}
		identity() {
			return this.set(0, 0, 0, 1);
		}
		invert() {
			return this.conjugate();
		}
		conjugate() {
			return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
		}
		dot(e) {
			return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
		}
		lengthSq() {
			return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
		}
		length() {
			return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
		}
		normalize() {
			let e = this.length();
			return 0 === e ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
		}
		multiply(e) {
			return this.multiplyQuaternions(this, e);
		}
		premultiply(e) {
			return this.multiplyQuaternions(e, this);
		}
		multiplyQuaternions(e, t) {
			const n = e._x, i = e._y, r = e._z, a = e._w, s = t._x, o = t._y, l = t._z, c = t._w;
			return this._x = n * c + a * s + i * l - r * o, this._y = i * c + a * o + r * s - n * l, this._z = r * c + a * l + n * o - i * s, this._w = a * c - n * s - i * o - r * l, this._onChangeCallback(), this;
		}
		slerp(e, t) {
			if (0 === t) return this;
			if (1 === t) return this.copy(e);
			const n = this._x, i = this._y, r = this._z, a = this._w;
			let s = a * e._w + n * e._x + i * e._y + r * e._z;
			if (s < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, s = -s) : this.copy(e), s >= 1) return this._w = a, this._x = n, this._y = i, this._z = r, this;
			const o = 1 - s * s;
			if (o <= Number.EPSILON) {
				const e = 1 - t;
				return this._w = e * a + t * this._w, this._x = e * n + t * this._x, this._y = e * i + t * this._y, this._z = e * r + t * this._z, this.normalize(), this;
			}
			const l = Math.sqrt(o), c = Math.atan2(l, s), h = Math.sin((1 - t) * c) / l, u = Math.sin(t * c) / l;
			return this._w = a * h + this._w * u, this._x = n * h + this._x * u, this._y = i * h + this._y * u, this._z = r * h + this._z * u, this._onChangeCallback(), this;
		}
		slerpQuaternions(e, t, n) {
			return this.copy(e).slerp(t, n);
		}
		random() {
			const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
			return this.set(i * Math.sin(e), i * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
		}
		equals(e) {
			return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
		}
		fromArray(e, t = 0) {
			return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
		}
		fromBufferAttribute(e, t) {
			return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
		}
		toJSON() {
			return this.toArray();
		}
		_onChange(e) {
			return this._onChangeCallback = e, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._w;
		}
	}, _e = class e {
		constructor(t = 0, n = 0, i = 0) {
			e.prototype.isVector3 = !0, this.x = t, this.y = n, this.z = i;
		}
		set(e, t, n) {
			return void 0 === n && (n = this.z), this.x = e, this.y = t, this.z = n, this;
		}
		setScalar(e) {
			return this.x = e, this.y = e, this.z = e, this;
		}
		setX(e) {
			return this.x = e, this;
		}
		setY(e) {
			return this.y = e, this;
		}
		setZ(e) {
			return this.z = e, this;
		}
		setComponent(e, t) {
			switch (e) {
				case 0:
					this.x = t;
					break;
				case 1:
					this.y = t;
					break;
				case 2:
					this.z = t;
					break;
				default: throw new Error("index is out of range: " + e);
			}
			return this;
		}
		getComponent(e) {
			switch (e) {
				case 0: return this.x;
				case 1: return this.y;
				case 2: return this.z;
				default: throw new Error("index is out of range: " + e);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y, this.z);
		}
		copy(e) {
			return this.x = e.x, this.y = e.y, this.z = e.z, this;
		}
		add(e) {
			return this.x += e.x, this.y += e.y, this.z += e.z, this;
		}
		addScalar(e) {
			return this.x += e, this.y += e, this.z += e, this;
		}
		addVectors(e, t) {
			return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
		}
		addScaledVector(e, t) {
			return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
		}
		sub(e) {
			return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
		}
		subScalar(e) {
			return this.x -= e, this.y -= e, this.z -= e, this;
		}
		subVectors(e, t) {
			return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
		}
		multiply(e) {
			return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
		}
		multiplyScalar(e) {
			return this.x *= e, this.y *= e, this.z *= e, this;
		}
		multiplyVectors(e, t) {
			return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
		}
		applyEuler(e) {
			return this.applyQuaternion(ve.setFromEuler(e));
		}
		applyAxisAngle(e, t) {
			return this.applyQuaternion(ve.setFromAxisAngle(e, t));
		}
		applyMatrix3(e) {
			const t = this.x, n = this.y, i = this.z, r = e.elements;
			return this.x = r[0] * t + r[3] * n + r[6] * i, this.y = r[1] * t + r[4] * n + r[7] * i, this.z = r[2] * t + r[5] * n + r[8] * i, this;
		}
		applyNormalMatrix(e) {
			return this.applyMatrix3(e).normalize();
		}
		applyMatrix4(e) {
			const t = this.x, n = this.y, i = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * i + r[15]);
			return this.x = (r[0] * t + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * i + r[14]) * a, this;
		}
		applyQuaternion(e) {
			const t = this.x, n = this.y, i = this.z, r = e.x, a = e.y, s = e.z, o = e.w, l = 2 * (a * i - s * n), c = 2 * (s * t - r * i), h = 2 * (r * n - a * t);
			return this.x = t + o * l + a * h - s * c, this.y = n + o * c + s * l - r * h, this.z = i + o * h + r * c - a * l, this;
		}
		project(e) {
			return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
		}
		unproject(e) {
			return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
		}
		transformDirection(e) {
			const t = this.x, n = this.y, i = this.z, r = e.elements;
			return this.x = r[0] * t + r[4] * n + r[8] * i, this.y = r[1] * t + r[5] * n + r[9] * i, this.z = r[2] * t + r[6] * n + r[10] * i, this.normalize();
		}
		divide(e) {
			return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
		}
		divideScalar(e) {
			return this.multiplyScalar(1 / e);
		}
		min(e) {
			return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
		}
		max(e) {
			return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
		}
		clamp(e, t) {
			return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this;
		}
		clampScalar(e, t) {
			return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this;
		}
		clampLength(e, t) {
			const n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
		}
		dot(e) {
			return this.x * e.x + this.y * e.y + this.z * e.z;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y + this.z * this.z;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		setLength(e) {
			return this.normalize().multiplyScalar(e);
		}
		lerp(e, t) {
			return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
		}
		lerpVectors(e, t, n) {
			return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
		}
		cross(e) {
			return this.crossVectors(this, e);
		}
		crossVectors(e, t) {
			const n = e.x, i = e.y, r = e.z, a = t.x, s = t.y, o = t.z;
			return this.x = i * o - r * s, this.y = r * a - n * o, this.z = n * s - i * a, this;
		}
		projectOnVector(e) {
			const t = e.lengthSq();
			if (0 === t) return this.set(0, 0, 0);
			const n = e.dot(this) / t;
			return this.copy(e).multiplyScalar(n);
		}
		projectOnPlane(e) {
			return ge.copy(this).projectOnVector(e), this.sub(ge);
		}
		reflect(e) {
			return this.sub(ge.copy(e).multiplyScalar(2 * this.dot(e)));
		}
		angleTo(e) {
			const t = Math.sqrt(this.lengthSq() * e.lengthSq());
			if (0 === t) return Math.PI / 2;
			const n = this.dot(e) / t;
			return Math.acos(Z(n, -1, 1));
		}
		distanceTo(e) {
			return Math.sqrt(this.distanceToSquared(e));
		}
		distanceToSquared(e) {
			const t = this.x - e.x, n = this.y - e.y, i = this.z - e.z;
			return t * t + n * n + i * i;
		}
		manhattanDistanceTo(e) {
			return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
		}
		setFromSpherical(e) {
			return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
		}
		setFromSphericalCoords(e, t, n) {
			const i = Math.sin(t) * e;
			return this.x = i * Math.sin(n), this.y = Math.cos(t) * e, this.z = i * Math.cos(n), this;
		}
		setFromCylindrical(e) {
			return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
		}
		setFromCylindricalCoords(e, t, n) {
			return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
		}
		setFromMatrixPosition(e) {
			const t = e.elements;
			return this.x = t[12], this.y = t[13], this.z = t[14], this;
		}
		setFromMatrixScale(e) {
			const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), i = this.setFromMatrixColumn(e, 2).length();
			return this.x = t, this.y = n, this.z = i, this;
		}
		setFromMatrixColumn(e, t) {
			return this.fromArray(e.elements, 4 * t);
		}
		setFromMatrix3Column(e, t) {
			return this.fromArray(e.elements, 3 * t);
		}
		setFromEuler(e) {
			return this.x = e._x, this.y = e._y, this.z = e._z, this;
		}
		setFromColor(e) {
			return this.x = e.r, this.y = e.g, this.z = e.b, this;
		}
		equals(e) {
			return e.x === this.x && e.y === this.y && e.z === this.z;
		}
		fromArray(e, t = 0) {
			return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
		}
		fromBufferAttribute(e, t) {
			return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
		}
		randomDirection() {
			const e = Math.random() * Math.PI * 2, t = 2 * Math.random() - 1, n = Math.sqrt(1 - t * t);
			return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y, yield this.z;
		}
	};
	const ge = new _e(), ve = new fe();
	var xe = class e {
		constructor(t, n, i, r, a, s, o, l, c, h, u, d, m, p, f, _) {
			e.prototype.isMatrix4 = !0, this.elements = [
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1
			], void 0 !== t && this.set(t, n, i, r, a, s, o, l, c, h, u, d, m, p, f, _);
		}
		set(e, t, n, i, r, a, s, o, l, c, h, u, d, m, p, f) {
			const _ = this.elements;
			return _[0] = e, _[4] = t, _[8] = n, _[12] = i, _[1] = r, _[5] = a, _[9] = s, _[13] = o, _[2] = l, _[6] = c, _[10] = h, _[14] = u, _[3] = d, _[7] = m, _[11] = p, _[15] = f, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		clone() {
			return new e().fromArray(this.elements);
		}
		copy(e) {
			const t = this.elements, n = e.elements;
			return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
		}
		copyPosition(e) {
			const t = this.elements, n = e.elements;
			return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
		}
		setFromMatrix3(e) {
			const t = e.elements;
			return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
		}
		extractBasis(e, t, n) {
			return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
		}
		makeBasis(e, t, n) {
			return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
		}
		extractRotation(e) {
			const t = this.elements, n = e.elements, i = 1 / ye.setFromMatrixColumn(e, 0).length(), r = 1 / ye.setFromMatrixColumn(e, 1).length(), a = 1 / ye.setFromMatrixColumn(e, 2).length();
			return t[0] = n[0] * i, t[1] = n[1] * i, t[2] = n[2] * i, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
		}
		makeRotationFromEuler(e) {
			const t = this.elements, n = e.x, i = e.y, r = e.z, a = Math.cos(n), s = Math.sin(n), o = Math.cos(i), l = Math.sin(i), c = Math.cos(r), h = Math.sin(r);
			if ("XYZ" === e.order) {
				const e = a * c, n = a * h, i = s * c, r = s * h;
				t[0] = o * c, t[4] = -o * h, t[8] = l, t[1] = n + i * l, t[5] = e - r * l, t[9] = -s * o, t[2] = r - e * l, t[6] = i + n * l, t[10] = a * o;
			} else if ("YXZ" === e.order) {
				const e = o * c, n = o * h, i = l * c, r = l * h;
				t[0] = e + r * s, t[4] = i * s - n, t[8] = a * l, t[1] = a * h, t[5] = a * c, t[9] = -s, t[2] = n * s - i, t[6] = r + e * s, t[10] = a * o;
			} else if ("ZXY" === e.order) {
				const e = o * c, n = o * h, i = l * c, r = l * h;
				t[0] = e - r * s, t[4] = -a * h, t[8] = i + n * s, t[1] = n + i * s, t[5] = a * c, t[9] = r - e * s, t[2] = -a * l, t[6] = s, t[10] = a * o;
			} else if ("ZYX" === e.order) {
				const e = a * c, n = a * h, i = s * c, r = s * h;
				t[0] = o * c, t[4] = i * l - n, t[8] = e * l + r, t[1] = o * h, t[5] = r * l + e, t[9] = n * l - i, t[2] = -l, t[6] = s * o, t[10] = a * o;
			} else if ("YZX" === e.order) {
				const e = a * o, n = a * l, i = s * o, r = s * l;
				t[0] = o * c, t[4] = r - e * h, t[8] = i * h + n, t[1] = h, t[5] = a * c, t[9] = -s * c, t[2] = -l * c, t[6] = n * h + i, t[10] = e - r * h;
			} else if ("XZY" === e.order) {
				const e = a * o, n = a * l, i = s * o, r = s * l;
				t[0] = o * c, t[4] = -h, t[8] = l * c, t[1] = e * h + r, t[5] = a * c, t[9] = n * h - i, t[2] = i * h - n, t[6] = s * c, t[10] = r * h + e;
			}
			return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
		}
		makeRotationFromQuaternion(e) {
			return this.compose(Me, e, we);
		}
		lookAt(e, t, n) {
			const i = this.elements;
			return ze.subVectors(e, t), 0 === ze.lengthSq() && (ze.z = 1), ze.normalize(), Se.crossVectors(n, ze), 0 === Se.lengthSq() && (1 === Math.abs(n.z) ? ze.x += 1e-4 : ze.z += 1e-4, ze.normalize(), Se.crossVectors(n, ze)), Se.normalize(), Ee.crossVectors(ze, Se), i[0] = Se.x, i[4] = Ee.x, i[8] = ze.x, i[1] = Se.y, i[5] = Ee.y, i[9] = ze.y, i[2] = Se.z, i[6] = Ee.z, i[10] = ze.z, this;
		}
		multiply(e) {
			return this.multiplyMatrices(this, e);
		}
		premultiply(e) {
			return this.multiplyMatrices(e, this);
		}
		multiplyMatrices(e, t) {
			const n = e.elements, i = t.elements, r = this.elements, a = n[0], s = n[4], o = n[8], l = n[12], c = n[1], h = n[5], u = n[9], d = n[13], m = n[2], p = n[6], f = n[10], _ = n[14], g = n[3], v = n[7], x = n[11], y = n[15], b = i[0], M = i[4], w = i[8], S = i[12], E = i[1], z = i[5], C = i[9], A = i[13], T = i[2], k = i[6], D = i[10], N = i[14], R = i[3], O = i[7], P = i[11], F = i[15];
			return r[0] = a * b + s * E + o * T + l * R, r[4] = a * M + s * z + o * k + l * O, r[8] = a * w + s * C + o * D + l * P, r[12] = a * S + s * A + o * N + l * F, r[1] = c * b + h * E + u * T + d * R, r[5] = c * M + h * z + u * k + d * O, r[9] = c * w + h * C + u * D + d * P, r[13] = c * S + h * A + u * N + d * F, r[2] = m * b + p * E + f * T + _ * R, r[6] = m * M + p * z + f * k + _ * O, r[10] = m * w + p * C + f * D + _ * P, r[14] = m * S + p * A + f * N + _ * F, r[3] = g * b + v * E + x * T + y * R, r[7] = g * M + v * z + x * k + y * O, r[11] = g * w + v * C + x * D + y * P, r[15] = g * S + v * A + x * N + y * F, this;
		}
		multiplyScalar(e) {
			const t = this.elements;
			return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
		}
		determinant() {
			const e = this.elements, t = e[0], n = e[4], i = e[8], r = e[12], a = e[1], s = e[5], o = e[9], l = e[13], c = e[2], h = e[6], u = e[10], d = e[14];
			return e[3] * (+r * o * h - i * l * h - r * s * u + n * l * u + i * s * d - n * o * d) + e[7] * (+t * o * d - t * l * u + r * a * u - i * a * d + i * l * c - r * o * c) + e[11] * (+t * l * h - t * s * d - r * a * h + n * a * d + r * s * c - n * l * c) + e[15] * (-i * s * c - t * o * h + t * s * u + i * a * h - n * a * u + n * o * c);
		}
		transpose() {
			const e = this.elements;
			let t;
			return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
		}
		setPosition(e, t, n) {
			const i = this.elements;
			return e.isVector3 ? (i[12] = e.x, i[13] = e.y, i[14] = e.z) : (i[12] = e, i[13] = t, i[14] = n), this;
		}
		invert() {
			const e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], a = e[4], s = e[5], o = e[6], l = e[7], c = e[8], h = e[9], u = e[10], d = e[11], m = e[12], p = e[13], f = e[14], _ = e[15], g = h * f * l - p * u * l + p * o * d - s * f * d - h * o * _ + s * u * _, v = m * u * l - c * f * l - m * o * d + a * f * d + c * o * _ - a * u * _, x = c * p * l - m * h * l + m * s * d - a * p * d - c * s * _ + a * h * _, y = m * h * o - c * p * o - m * s * u + a * p * u + c * s * f - a * h * f, b = t * g + n * v + i * x + r * y;
			if (0 === b) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
			const M = 1 / b;
			return e[0] = g * M, e[1] = (p * u * r - h * f * r - p * i * d + n * f * d + h * i * _ - n * u * _) * M, e[2] = (s * f * r - p * o * r + p * i * l - n * f * l - s * i * _ + n * o * _) * M, e[3] = (h * o * r - s * u * r - h * i * l + n * u * l + s * i * d - n * o * d) * M, e[4] = v * M, e[5] = (c * f * r - m * u * r + m * i * d - t * f * d - c * i * _ + t * u * _) * M, e[6] = (m * o * r - a * f * r - m * i * l + t * f * l + a * i * _ - t * o * _) * M, e[7] = (a * u * r - c * o * r + c * i * l - t * u * l - a * i * d + t * o * d) * M, e[8] = x * M, e[9] = (m * h * r - c * p * r - m * n * d + t * p * d + c * n * _ - t * h * _) * M, e[10] = (a * p * r - m * s * r + m * n * l - t * p * l - a * n * _ + t * s * _) * M, e[11] = (c * s * r - a * h * r - c * n * l + t * h * l + a * n * d - t * s * d) * M, e[12] = y * M, e[13] = (c * p * i - m * h * i + m * n * u - t * p * u - c * n * f + t * h * f) * M, e[14] = (m * s * i - a * p * i - m * n * o + t * p * o + a * n * f - t * s * f) * M, e[15] = (a * h * i - c * s * i + c * n * o - t * h * o - a * n * u + t * s * u) * M, this;
		}
		scale(e) {
			const t = this.elements, n = e.x, i = e.y, r = e.z;
			return t[0] *= n, t[4] *= i, t[8] *= r, t[1] *= n, t[5] *= i, t[9] *= r, t[2] *= n, t[6] *= i, t[10] *= r, t[3] *= n, t[7] *= i, t[11] *= r, this;
		}
		getMaxScaleOnAxis() {
			const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], i = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
			return Math.sqrt(Math.max(t, n, i));
		}
		makeTranslation(e, t, n) {
			return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
		}
		makeRotationX(e) {
			const t = Math.cos(e), n = Math.sin(e);
			return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
		}
		makeRotationY(e) {
			const t = Math.cos(e), n = Math.sin(e);
			return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
		}
		makeRotationZ(e) {
			const t = Math.cos(e), n = Math.sin(e);
			return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		makeRotationAxis(e, t) {
			const n = Math.cos(t), i = Math.sin(t), r = 1 - n, a = e.x, s = e.y, o = e.z, l = r * a, c = r * s;
			return this.set(l * a + n, l * s - i * o, l * o + i * s, 0, l * s + i * o, c * s + n, c * o - i * a, 0, l * o - i * s, c * o + i * a, r * o * o + n, 0, 0, 0, 0, 1), this;
		}
		makeScale(e, t, n) {
			return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
		}
		makeShear(e, t, n, i, r, a) {
			return this.set(1, n, r, 0, e, 1, a, 0, t, i, 1, 0, 0, 0, 0, 1), this;
		}
		compose(e, t, n) {
			const i = this.elements, r = t._x, a = t._y, s = t._z, o = t._w, l = r + r, c = a + a, h = s + s, u = r * l, d = r * c, m = r * h, p = a * c, f = a * h, _ = s * h, g = o * l, v = o * c, x = o * h, y = n.x, b = n.y, M = n.z;
			return i[0] = (1 - (p + _)) * y, i[1] = (d + x) * y, i[2] = (m - v) * y, i[3] = 0, i[4] = (d - x) * b, i[5] = (1 - (u + _)) * b, i[6] = (f + g) * b, i[7] = 0, i[8] = (m + v) * M, i[9] = (f - g) * M, i[10] = (1 - (u + p)) * M, i[11] = 0, i[12] = e.x, i[13] = e.y, i[14] = e.z, i[15] = 1, this;
		}
		decompose(e, t, n) {
			const i = this.elements;
			let r = ye.set(i[0], i[1], i[2]).length();
			const a = ye.set(i[4], i[5], i[6]).length(), s = ye.set(i[8], i[9], i[10]).length();
			this.determinant() < 0 && (r = -r), e.x = i[12], e.y = i[13], e.z = i[14], be.copy(this);
			const o = 1 / r, l = 1 / a, c = 1 / s;
			return be.elements[0] *= o, be.elements[1] *= o, be.elements[2] *= o, be.elements[4] *= l, be.elements[5] *= l, be.elements[6] *= l, be.elements[8] *= c, be.elements[9] *= c, be.elements[10] *= c, t.setFromRotationMatrix(be), n.x = r, n.y = a, n.z = s, this;
		}
		makePerspective(e, t, n, i, r, a, s = 2e3) {
			const o = this.elements, l = 2 * r / (t - e), c = 2 * r / (n - i), h = (t + e) / (t - e), u = (n + i) / (n - i);
			let d, m;
			if (2e3 === s) d = -(a + r) / (a - r), m = -2 * a * r / (a - r);
			else {
				if (2001 !== s) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + s);
				d = -a / (a - r), m = -a * r / (a - r);
			}
			return o[0] = l, o[4] = 0, o[8] = h, o[12] = 0, o[1] = 0, o[5] = c, o[9] = u, o[13] = 0, o[2] = 0, o[6] = 0, o[10] = d, o[14] = m, o[3] = 0, o[7] = 0, o[11] = -1, o[15] = 0, this;
		}
		makeOrthographic(e, t, n, i, r, a, s = 2e3) {
			const o = this.elements, l = 1 / (t - e), c = 1 / (n - i), h = 1 / (a - r), u = (t + e) * l, d = (n + i) * c;
			let m, p;
			if (2e3 === s) m = (a + r) * h, p = -2 * h;
			else {
				if (2001 !== s) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + s);
				m = r * h, p = -1 * h;
			}
			return o[0] = 2 * l, o[4] = 0, o[8] = 0, o[12] = -u, o[1] = 0, o[5] = 2 * c, o[9] = 0, o[13] = -d, o[2] = 0, o[6] = 0, o[10] = p, o[14] = -m, o[3] = 0, o[7] = 0, o[11] = 0, o[15] = 1, this;
		}
		equals(e) {
			const t = this.elements, n = e.elements;
			for (let i = 0; i < 16; i++) if (t[i] !== n[i]) return !1;
			return !0;
		}
		fromArray(e, t = 0) {
			for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
			return this;
		}
		toArray(e = [], t = 0) {
			const n = this.elements;
			return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
		}
	};
	const ye = new _e(), be = new xe(), Me = new _e(0, 0, 0), we = new _e(1, 1, 1), Se = new _e(), Ee = new _e(), ze = new _e(), Ce = new xe(), Ae = new fe();
	var Te = class e {
		constructor(t = 0, n = 0, i = 0, r = e.DEFAULT_ORDER) {
			this.isEuler = !0, this._x = t, this._y = n, this._z = i, this._order = r;
		}
		get x() {
			return this._x;
		}
		set x(e) {
			this._x = e, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(e) {
			this._y = e, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(e) {
			this._z = e, this._onChangeCallback();
		}
		get order() {
			return this._order;
		}
		set order(e) {
			this._order = e, this._onChangeCallback();
		}
		set(e, t, n, i = this._order) {
			return this._x = e, this._y = t, this._z = n, this._order = i, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._order);
		}
		copy(e) {
			return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
		}
		setFromRotationMatrix(e, t = this._order, n = !0) {
			const i = e.elements, r = i[0], a = i[4], s = i[8], o = i[1], l = i[5], c = i[9], h = i[2], u = i[6], d = i[10];
			switch (t) {
				case "XYZ":
					this._y = Math.asin(Z(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-c, d), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(u, l), this._z = 0);
					break;
				case "YXZ":
					this._x = Math.asin(-Z(c, -1, 1)), Math.abs(c) < .9999999 ? (this._y = Math.atan2(s, d), this._z = Math.atan2(o, l)) : (this._y = Math.atan2(-h, r), this._z = 0);
					break;
				case "ZXY":
					this._x = Math.asin(Z(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(-h, d), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(o, r));
					break;
				case "ZYX":
					this._y = Math.asin(-Z(h, -1, 1)), Math.abs(h) < .9999999 ? (this._x = Math.atan2(u, d), this._z = Math.atan2(o, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
					break;
				case "YZX":
					this._z = Math.asin(Z(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-c, l), this._y = Math.atan2(-h, r)) : (this._x = 0, this._y = Math.atan2(s, d));
					break;
				case "XZY":
					this._z = Math.asin(-Z(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(u, l), this._y = Math.atan2(s, r)) : (this._x = Math.atan2(-c, d), this._y = 0);
					break;
				default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
			}
			return this._order = t, !0 === n && this._onChangeCallback(), this;
		}
		setFromQuaternion(e, t, n) {
			return Ce.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ce, t, n);
		}
		setFromVector3(e, t = this._order) {
			return this.set(e.x, e.y, e.z, t);
		}
		reorder(e) {
			return Ae.setFromEuler(this), this.setFromQuaternion(Ae, e);
		}
		equals(e) {
			return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
		}
		fromArray(e) {
			return this._x = e[0], this._y = e[1], this._z = e[2], void 0 !== e[3] && (this._order = e[3]), this._onChangeCallback(), this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
		}
		_onChange(e) {
			return this._onChangeCallback = e, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._order;
		}
	};
	Te.DEFAULT_ORDER = "XYZ";
	var ke = class {
		constructor() {
			this.mask = 1;
		}
		set(e) {
			this.mask = 1 << e >>> 0;
		}
		enable(e) {
			this.mask |= 1 << e;
		}
		enableAll() {
			this.mask = -1;
		}
		toggle(e) {
			this.mask ^= 1 << e;
		}
		disable(e) {
			this.mask &= ~(1 << e);
		}
		disableAll() {
			this.mask = 0;
		}
		test(e) {
			return 0 !== (this.mask & e.mask);
		}
		isEnabled(e) {
			return !!(this.mask & 1 << e);
		}
	};
	let De = 0;
	const Ne = new _e(), Re = new fe(), Oe = new xe(), Pe = new _e(), Fe = new _e(), Ie = new _e(), Ue = new fe(), Le = new _e(1, 0, 0), Ve = new _e(0, 1, 0), je = new _e(0, 0, 1), Be = { type: "added" }, We = { type: "removed" }, He = {
		type: "childadded",
		child: null
	}, qe = {
		type: "childremoved",
		child: null
	};
	var Ge = class e extends G {
		constructor() {
			super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: De++ }), this.uuid = $(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
			const t = new _e(), n = new Te(), i = new fe(), r = new _e(1, 1, 1);
			n._onChange(function() {
				i.setFromEuler(n, !1);
			}), i._onChange(function() {
				n.setFromQuaternion(i, void 0, !1);
			}), Object.defineProperties(this, {
				position: {
					configurable: !0,
					enumerable: !0,
					value: t
				},
				rotation: {
					configurable: !0,
					enumerable: !0,
					value: n
				},
				quaternion: {
					configurable: !0,
					enumerable: !0,
					value: i
				},
				scale: {
					configurable: !0,
					enumerable: !0,
					value: r
				},
				modelViewMatrix: { value: new xe() },
				normalMatrix: { value: new Q() }
			}), this.matrix = new xe(), this.matrixWorld = new xe(), this.matrixAutoUpdate = e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new ke(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
		}
		onBeforeShadow() {}
		onAfterShadow() {}
		onBeforeRender() {}
		onAfterRender() {}
		applyMatrix4(e) {
			this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
		}
		applyQuaternion(e) {
			return this.quaternion.premultiply(e), this;
		}
		setRotationFromAxisAngle(e, t) {
			this.quaternion.setFromAxisAngle(e, t);
		}
		setRotationFromEuler(e) {
			this.quaternion.setFromEuler(e, !0);
		}
		setRotationFromMatrix(e) {
			this.quaternion.setFromRotationMatrix(e);
		}
		setRotationFromQuaternion(e) {
			this.quaternion.copy(e);
		}
		rotateOnAxis(e, t) {
			return Re.setFromAxisAngle(e, t), this.quaternion.multiply(Re), this;
		}
		rotateOnWorldAxis(e, t) {
			return Re.setFromAxisAngle(e, t), this.quaternion.premultiply(Re), this;
		}
		rotateX(e) {
			return this.rotateOnAxis(Le, e);
		}
		rotateY(e) {
			return this.rotateOnAxis(Ve, e);
		}
		rotateZ(e) {
			return this.rotateOnAxis(je, e);
		}
		translateOnAxis(e, t) {
			return Ne.copy(e).applyQuaternion(this.quaternion), this.position.add(Ne.multiplyScalar(t)), this;
		}
		translateX(e) {
			return this.translateOnAxis(Le, e);
		}
		translateY(e) {
			return this.translateOnAxis(Ve, e);
		}
		translateZ(e) {
			return this.translateOnAxis(je, e);
		}
		localToWorld(e) {
			return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
		}
		worldToLocal(e) {
			return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Oe.copy(this.matrixWorld).invert());
		}
		lookAt(e, t, n) {
			e.isVector3 ? Pe.copy(e) : Pe.set(e, t, n);
			const i = this.parent;
			this.updateWorldMatrix(!0, !1), Fe.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Oe.lookAt(Fe, Pe, this.up) : Oe.lookAt(Pe, Fe, this.up), this.quaternion.setFromRotationMatrix(Oe), i && (Oe.extractRotation(i.matrixWorld), Re.setFromRotationMatrix(Oe), this.quaternion.premultiply(Re.invert()));
		}
		add(e) {
			if (arguments.length > 1) {
				for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
				return this;
			}
			return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Be), He.child = e, this.dispatchEvent(He), He.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
		}
		remove(e) {
			if (arguments.length > 1) {
				for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
				return this;
			}
			const t = this.children.indexOf(e);
			return -1 !== t && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(We), qe.child = e, this.dispatchEvent(qe), qe.child = null), this;
		}
		removeFromParent() {
			const e = this.parent;
			return null !== e && e.remove(this), this;
		}
		clear() {
			return this.remove(...this.children);
		}
		attach(e) {
			return this.updateWorldMatrix(!0, !1), Oe.copy(this.matrixWorld).invert(), null !== e.parent && (e.parent.updateWorldMatrix(!0, !1), Oe.multiply(e.parent.matrixWorld)), e.applyMatrix4(Oe), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Be), He.child = e, this.dispatchEvent(He), He.child = null, this;
		}
		getObjectById(e) {
			return this.getObjectByProperty("id", e);
		}
		getObjectByName(e) {
			return this.getObjectByProperty("name", e);
		}
		getObjectByProperty(e, t) {
			if (this[e] === t) return this;
			for (let n = 0, i = this.children.length; n < i; n++) {
				const i = this.children[n].getObjectByProperty(e, t);
				if (void 0 !== i) return i;
			}
		}
		getObjectsByProperty(e, t, n = []) {
			this[e] === t && n.push(this);
			const i = this.children;
			for (let r = 0, a = i.length; r < a; r++) i[r].getObjectsByProperty(e, t, n);
			return n;
		}
		getWorldPosition(e) {
			return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
		}
		getWorldQuaternion(e) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fe, e, Ie), e;
		}
		getWorldScale(e) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Fe, Ue, e), e;
		}
		getWorldDirection(e) {
			this.updateWorldMatrix(!0, !1);
			const t = this.matrixWorld.elements;
			return e.set(t[8], t[9], t[10]).normalize();
		}
		raycast() {}
		traverse(e) {
			e(this);
			const t = this.children;
			for (let n = 0, i = t.length; n < i; n++) t[n].traverse(e);
		}
		traverseVisible(e) {
			if (!1 === this.visible) return;
			e(this);
			const t = this.children;
			for (let n = 0, i = t.length; n < i; n++) t[n].traverseVisible(e);
		}
		traverseAncestors(e) {
			const t = this.parent;
			null !== t && (e(t), t.traverseAncestors(e));
		}
		updateMatrix() {
			this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
		}
		updateMatrixWorld(e) {
			this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, e = !0);
			const t = this.children;
			for (let n = 0, i = t.length; n < i; n++) {
				const i = t[n];
				!0 !== i.matrixWorldAutoUpdate && !0 !== e || i.updateMatrixWorld(e);
			}
		}
		updateWorldMatrix(e, t) {
			const n = this.parent;
			if (!0 === e && null !== n && !0 === n.matrixWorldAutoUpdate && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), !0 === t) {
				const e = this.children;
				for (let t = 0, n = e.length; t < n; t++) {
					const n = e[t];
					!0 === n.matrixWorldAutoUpdate && n.updateWorldMatrix(!1, !0);
				}
			}
		}
		toJSON(e) {
			const t = void 0 === e || "string" == typeof e, n = {};
			t && (e = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			}, n.metadata = {
				version: 4.6,
				type: "Object",
				generator: "Object3D.toJSON"
			});
			const i = {};
			function r(t, n) {
				return void 0 === t[n.uuid] && (t[n.uuid] = n.toJSON(e)), n.uuid;
			}
			if (i.uuid = this.uuid, i.type = this.type, "" !== this.name && (i.name = this.name), !0 === this.castShadow && (i.castShadow = !0), !0 === this.receiveShadow && (i.receiveShadow = !0), !1 === this.visible && (i.visible = !1), !1 === this.frustumCulled && (i.frustumCulled = !1), 0 !== this.renderOrder && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), !1 === this.matrixAutoUpdate && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((e) => ({
				boxInitialized: e.boxInitialized,
				boxMin: e.box.min.toArray(),
				boxMax: e.box.max.toArray(),
				sphereInitialized: e.sphereInitialized,
				sphereRadius: e.sphere.radius,
				sphereCenter: e.sphere.center.toArray()
			})), i.maxGeometryCount = this._maxGeometryCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(e), null !== this.boundingSphere && (i.boundingSphere = {
				center: i.boundingSphere.center.toArray(),
				radius: i.boundingSphere.radius
			}), null !== this.boundingBox && (i.boundingBox = {
				min: i.boundingBox.min.toArray(),
				max: i.boundingBox.max.toArray()
			})), this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && !0 !== this.environment.isRenderTargetTexture && (i.environment = this.environment.toJSON(e).uuid);
			else if (this.isMesh || this.isLine || this.isPoints) {
				i.geometry = r(e.geometries, this.geometry);
				const t = this.geometry.parameters;
				if (void 0 !== t && void 0 !== t.shapes) {
					const n = t.shapes;
					if (Array.isArray(n)) for (let t = 0, i = n.length; t < i; t++) {
						const i = n[t];
						r(e.shapes, i);
					}
					else r(e.shapes, n);
				}
			}
			if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r(e.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
				const t = [];
				for (let n = 0, i = this.material.length; n < i; n++) t.push(r(e.materials, this.material[n]));
				i.material = t;
			} else i.material = r(e.materials, this.material);
			if (this.children.length > 0) {
				i.children = [];
				for (let t = 0; t < this.children.length; t++) i.children.push(this.children[t].toJSON(e).object);
			}
			if (this.animations.length > 0) {
				i.animations = [];
				for (let t = 0; t < this.animations.length; t++) {
					const n = this.animations[t];
					i.animations.push(r(e.animations, n));
				}
			}
			if (t) {
				const t = a(e.geometries), i = a(e.materials), r = a(e.textures), s = a(e.images), o = a(e.shapes), l = a(e.skeletons), c = a(e.animations), h = a(e.nodes);
				t.length > 0 && (n.geometries = t), i.length > 0 && (n.materials = i), r.length > 0 && (n.textures = r), s.length > 0 && (n.images = s), o.length > 0 && (n.shapes = o), l.length > 0 && (n.skeletons = l), c.length > 0 && (n.animations = c), h.length > 0 && (n.nodes = h);
			}
			return n.object = i, n;
			function a(e) {
				const t = [];
				for (const n in e) {
					const i = e[n];
					delete i.metadata, t.push(i);
				}
				return t;
			}
		}
		clone(e) {
			return new this.constructor().copy(this, e);
		}
		copy(e, t = !0) {
			if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), !0 === t) for (let n = 0; n < e.children.length; n++) {
				const t = e.children[n];
				this.add(t.clone());
			}
			return this;
		}
	};
	Ge.DEFAULT_UP = new _e(0, 1, 0), Ge.DEFAULT_MATRIX_AUTO_UPDATE = !0, Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
	const Ye = {
		aliceblue: 15792383,
		antiquewhite: 16444375,
		aqua: 65535,
		aquamarine: 8388564,
		azure: 15794175,
		beige: 16119260,
		bisque: 16770244,
		black: 0,
		blanchedalmond: 16772045,
		blue: 255,
		blueviolet: 9055202,
		brown: 10824234,
		burlywood: 14596231,
		cadetblue: 6266528,
		chartreuse: 8388352,
		chocolate: 13789470,
		coral: 16744272,
		cornflowerblue: 6591981,
		cornsilk: 16775388,
		crimson: 14423100,
		cyan: 65535,
		darkblue: 139,
		darkcyan: 35723,
		darkgoldenrod: 12092939,
		darkgray: 11119017,
		darkgreen: 25600,
		darkgrey: 11119017,
		darkkhaki: 12433259,
		darkmagenta: 9109643,
		darkolivegreen: 5597999,
		darkorange: 16747520,
		darkorchid: 10040012,
		darkred: 9109504,
		darksalmon: 15308410,
		darkseagreen: 9419919,
		darkslateblue: 4734347,
		darkslategray: 3100495,
		darkslategrey: 3100495,
		darkturquoise: 52945,
		darkviolet: 9699539,
		deeppink: 16716947,
		deepskyblue: 49151,
		dimgray: 6908265,
		dimgrey: 6908265,
		dodgerblue: 2003199,
		firebrick: 11674146,
		floralwhite: 16775920,
		forestgreen: 2263842,
		fuchsia: 16711935,
		gainsboro: 14474460,
		ghostwhite: 16316671,
		gold: 16766720,
		goldenrod: 14329120,
		gray: 8421504,
		green: 32768,
		greenyellow: 11403055,
		grey: 8421504,
		honeydew: 15794160,
		hotpink: 16738740,
		indianred: 13458524,
		indigo: 4915330,
		ivory: 16777200,
		khaki: 15787660,
		lavender: 15132410,
		lavenderblush: 16773365,
		lawngreen: 8190976,
		lemonchiffon: 16775885,
		lightblue: 11393254,
		lightcoral: 15761536,
		lightcyan: 14745599,
		lightgoldenrodyellow: 16448210,
		lightgray: 13882323,
		lightgreen: 9498256,
		lightgrey: 13882323,
		lightpink: 16758465,
		lightsalmon: 16752762,
		lightseagreen: 2142890,
		lightskyblue: 8900346,
		lightslategray: 7833753,
		lightslategrey: 7833753,
		lightsteelblue: 11584734,
		lightyellow: 16777184,
		lime: 65280,
		limegreen: 3329330,
		linen: 16445670,
		magenta: 16711935,
		maroon: 8388608,
		mediumaquamarine: 6737322,
		mediumblue: 205,
		mediumorchid: 12211667,
		mediumpurple: 9662683,
		mediumseagreen: 3978097,
		mediumslateblue: 8087790,
		mediumspringgreen: 64154,
		mediumturquoise: 4772300,
		mediumvioletred: 13047173,
		midnightblue: 1644912,
		mintcream: 16121850,
		mistyrose: 16770273,
		moccasin: 16770229,
		navajowhite: 16768685,
		navy: 128,
		oldlace: 16643558,
		olive: 8421376,
		olivedrab: 7048739,
		orange: 16753920,
		orangered: 16729344,
		orchid: 14315734,
		palegoldenrod: 15657130,
		palegreen: 10025880,
		paleturquoise: 11529966,
		palevioletred: 14381203,
		papayawhip: 16773077,
		peachpuff: 16767673,
		peru: 13468991,
		pink: 16761035,
		plum: 14524637,
		powderblue: 11591910,
		purple: 8388736,
		rebeccapurple: 6697881,
		red: 16711680,
		rosybrown: 12357519,
		royalblue: 4286945,
		saddlebrown: 9127187,
		salmon: 16416882,
		sandybrown: 16032864,
		seagreen: 3050327,
		seashell: 16774638,
		sienna: 10506797,
		silver: 12632256,
		skyblue: 8900331,
		slateblue: 6970061,
		slategray: 7372944,
		slategrey: 7372944,
		snow: 16775930,
		springgreen: 65407,
		steelblue: 4620980,
		tan: 13808780,
		teal: 32896,
		thistle: 14204888,
		tomato: 16737095,
		turquoise: 4251856,
		violet: 15631086,
		wheat: 16113331,
		white: 16777215,
		whitesmoke: 16119285,
		yellow: 16776960,
		yellowgreen: 10145074
	}, $e = {
		h: 0,
		s: 0,
		l: 0
	}, Ze = {
		h: 0,
		s: 0,
		l: 0
	};
	function Xe(e, t, n) {
		return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + 6 * (t - e) * n : n < .5 ? t : n < 2 / 3 ? e + 6 * (t - e) * (2 / 3 - n) : e;
	}
	var Je = class {
		constructor(e, t, n) {
			return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
		}
		set(e, t, n) {
			if (void 0 === t && void 0 === n) {
				const t = e;
				t && t.isColor ? this.copy(t) : "number" == typeof t ? this.setHex(t) : "string" == typeof t && this.setStyle(t);
			} else this.setRGB(e, t, n);
			return this;
		}
		setScalar(e) {
			return this.r = e, this.g = e, this.b = e, this;
		}
		setHex(e, t = L) {
			return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (255 & e) / 255, ae.toWorkingColorSpace(this, t), this;
		}
		setRGB(e, t, n, i = ae.workingColorSpace) {
			return this.r = e, this.g = t, this.b = n, ae.toWorkingColorSpace(this, i), this;
		}
		setHSL(e, t, n, i = ae.workingColorSpace) {
			if (e = (e % (r = 1) + r) % r, t = Z(t, 0, 1), n = Z(n, 0, 1), 0 === t) this.r = this.g = this.b = n;
			else {
				const i = n <= .5 ? n * (1 + t) : n + t - n * t, r = 2 * n - i;
				this.r = Xe(r, i, e + 1 / 3), this.g = Xe(r, i, e), this.b = Xe(r, i, e - 1 / 3);
			}
			var r;
			return ae.toWorkingColorSpace(this, i), this;
		}
		setStyle(e, t = L) {
			function n(t) {
				void 0 !== t && parseFloat(t) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
			}
			let i;
			if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
				let r;
				const a = i[1], s = i[2];
				switch (a) {
					case "rgb":
					case "rgba":
						if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
						if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
						break;
					case "hsl":
					case "hsla":
						if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
						break;
					default: console.warn("THREE.Color: Unknown color model " + e);
				}
			} else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
				const n = i[1], r = n.length;
				if (3 === r) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
				if (6 === r) return this.setHex(parseInt(n, 16), t);
				console.warn("THREE.Color: Invalid hex color " + e);
			} else if (e && e.length > 0) return this.setColorName(e, t);
			return this;
		}
		setColorName(e, t = L) {
			const n = Ye[e.toLowerCase()];
			return void 0 !== n ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
		}
		clone() {
			return new this.constructor(this.r, this.g, this.b);
		}
		copy(e) {
			return this.r = e.r, this.g = e.g, this.b = e.b, this;
		}
		copySRGBToLinear(e) {
			return this.r = se(e.r), this.g = se(e.g), this.b = se(e.b), this;
		}
		copyLinearToSRGB(e) {
			return this.r = oe(e.r), this.g = oe(e.g), this.b = oe(e.b), this;
		}
		convertSRGBToLinear() {
			return this.copySRGBToLinear(this), this;
		}
		convertLinearToSRGB() {
			return this.copyLinearToSRGB(this), this;
		}
		getHex(e = L) {
			return ae.fromWorkingColorSpace(Qe.copy(this), e), 65536 * Math.round(Z(255 * Qe.r, 0, 255)) + 256 * Math.round(Z(255 * Qe.g, 0, 255)) + Math.round(Z(255 * Qe.b, 0, 255));
		}
		getHexString(e = L) {
			return ("000000" + this.getHex(e).toString(16)).slice(-6);
		}
		getHSL(e, t = ae.workingColorSpace) {
			ae.fromWorkingColorSpace(Qe.copy(this), t);
			const n = Qe.r, i = Qe.g, r = Qe.b, a = Math.max(n, i, r), s = Math.min(n, i, r);
			let o, l;
			const c = (s + a) / 2;
			if (s === a) o = 0, l = 0;
			else {
				const e = a - s;
				switch (l = c <= .5 ? e / (a + s) : e / (2 - a - s), a) {
					case n:
						o = (i - r) / e + (i < r ? 6 : 0);
						break;
					case i:
						o = (r - n) / e + 2;
						break;
					case r: o = (n - i) / e + 4;
				}
				o /= 6;
			}
			return e.h = o, e.s = l, e.l = c, e;
		}
		getRGB(e, t = ae.workingColorSpace) {
			return ae.fromWorkingColorSpace(Qe.copy(this), t), e.r = Qe.r, e.g = Qe.g, e.b = Qe.b, e;
		}
		getStyle(e = L) {
			ae.fromWorkingColorSpace(Qe.copy(this), e);
			const t = Qe.r, n = Qe.g, i = Qe.b;
			return "srgb" !== e ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(255 * t)},${Math.round(255 * n)},${Math.round(255 * i)})`;
		}
		offsetHSL(e, t, n) {
			return this.getHSL($e), this.setHSL($e.h + e, $e.s + t, $e.l + n);
		}
		add(e) {
			return this.r += e.r, this.g += e.g, this.b += e.b, this;
		}
		addColors(e, t) {
			return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
		}
		addScalar(e) {
			return this.r += e, this.g += e, this.b += e, this;
		}
		sub(e) {
			return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
		}
		multiply(e) {
			return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
		}
		multiplyScalar(e) {
			return this.r *= e, this.g *= e, this.b *= e, this;
		}
		lerp(e, t) {
			return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
		}
		lerpColors(e, t, n) {
			return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
		}
		lerpHSL(e, t) {
			this.getHSL($e), e.getHSL(Ze);
			const n = X($e.h, Ze.h, t), i = X($e.s, Ze.s, t), r = X($e.l, Ze.l, t);
			return this.setHSL(n, i, r), this;
		}
		setFromVector3(e) {
			return this.r = e.x, this.g = e.y, this.b = e.z, this;
		}
		applyMatrix3(e) {
			const t = this.r, n = this.g, i = this.b, r = e.elements;
			return this.r = r[0] * t + r[3] * n + r[6] * i, this.g = r[1] * t + r[4] * n + r[7] * i, this.b = r[2] * t + r[5] * n + r[8] * i, this;
		}
		equals(e) {
			return e.r === this.r && e.g === this.g && e.b === this.b;
		}
		fromArray(e, t = 0) {
			return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
		}
		fromBufferAttribute(e, t) {
			return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
		}
		toJSON() {
			return this.getHex();
		}
		*[Symbol.iterator]() {
			yield this.r, yield this.g, yield this.b;
		}
	};
	const Qe = new Je();
	function Ke(e) {
		const t = {};
		for (const n in e) {
			t[n] = {};
			for (const i in e[n]) {
				const r = e[n][i];
				r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[n][i] = null) : t[n][i] = r.clone() : Array.isArray(r) ? t[n][i] = r.slice() : t[n][i] = r;
			}
		}
		return t;
	}
	function et(e) {
		const t = {};
		for (let n = 0; n < e.length; n++) {
			const i = Ke(e[n]);
			for (const e in i) t[e] = i[e];
		}
		return t;
	}
	Je.NAMES = Ye;
	const tt = "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}", nt = "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", it = {
		common: {
			diffuse: { value: new Je(16777215) },
			opacity: { value: 1 },
			map: { value: null },
			mapTransform: { value: new Q() },
			alphaMap: { value: null },
			alphaMapTransform: { value: new Q() },
			alphaTest: { value: 0 }
		},
		specularmap: {
			specularMap: { value: null },
			specularMapTransform: { value: new Q() }
		},
		envmap: {
			envMap: { value: null },
			envMapRotation: { value: new Q() },
			flipEnvMap: { value: -1 },
			reflectivity: { value: 1 },
			ior: { value: 1.5 },
			refractionRatio: { value: .98 }
		},
		aomap: {
			aoMap: { value: null },
			aoMapIntensity: { value: 1 },
			aoMapTransform: { value: new Q() }
		},
		lightmap: {
			lightMap: { value: null },
			lightMapIntensity: { value: 1 },
			lightMapTransform: { value: new Q() }
		},
		bumpmap: {
			bumpMap: { value: null },
			bumpMapTransform: { value: new Q() },
			bumpScale: { value: 1 }
		},
		normalmap: {
			normalMap: { value: null },
			normalMapTransform: { value: new Q() },
			normalScale: { value: new J(1, 1) }
		},
		displacementmap: {
			displacementMap: { value: null },
			displacementMapTransform: { value: new Q() },
			displacementScale: { value: 1 },
			displacementBias: { value: 0 }
		},
		emissivemap: {
			emissiveMap: { value: null },
			emissiveMapTransform: { value: new Q() }
		},
		metalnessmap: {
			metalnessMap: { value: null },
			metalnessMapTransform: { value: new Q() }
		},
		roughnessmap: {
			roughnessMap: { value: null },
			roughnessMapTransform: { value: new Q() }
		},
		gradientmap: { gradientMap: { value: null } },
		fog: {
			fogDensity: { value: 25e-5 },
			fogNear: { value: 1 },
			fogFar: { value: 2e3 },
			fogColor: { value: new Je(16777215) }
		},
		lights: {
			ambientLightColor: { value: [] },
			lightProbe: { value: [] },
			directionalLights: {
				value: [],
				properties: {
					direction: {},
					color: {}
				}
			},
			directionalLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			directionalShadowMap: { value: [] },
			directionalShadowMatrix: { value: [] },
			spotLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					direction: {},
					distance: {},
					coneCos: {},
					penumbraCos: {},
					decay: {}
				}
			},
			spotLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			spotLightMap: { value: [] },
			spotShadowMap: { value: [] },
			spotLightMatrix: { value: [] },
			pointLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					decay: {},
					distance: {}
				}
			},
			pointLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {},
					shadowCameraNear: {},
					shadowCameraFar: {}
				}
			},
			pointShadowMap: { value: [] },
			pointShadowMatrix: { value: [] },
			hemisphereLights: {
				value: [],
				properties: {
					direction: {},
					skyColor: {},
					groundColor: {}
				}
			},
			rectAreaLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					width: {},
					height: {}
				}
			},
			ltc_1: { value: null },
			ltc_2: { value: null }
		},
		points: {
			diffuse: { value: new Je(16777215) },
			opacity: { value: 1 },
			size: { value: 1 },
			scale: { value: 1 },
			map: { value: null },
			alphaMap: { value: null },
			alphaMapTransform: { value: new Q() },
			alphaTest: { value: 0 },
			uvTransform: { value: new Q() }
		},
		sprite: {
			diffuse: { value: new Je(16777215) },
			opacity: { value: 1 },
			center: { value: new J(.5, .5) },
			rotation: { value: 0 },
			map: { value: null },
			mapTransform: { value: new Q() },
			alphaMap: { value: null },
			alphaMapTransform: { value: new Q() },
			alphaTest: { value: 0 }
		}
	}, rt = {
		basic: {
			uniforms: et([
				it.common,
				it.specularmap,
				it.envmap,
				it.aomap,
				it.lightmap,
				it.fog
			]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		lambert: {
			uniforms: et([
				it.common,
				it.specularmap,
				it.envmap,
				it.aomap,
				it.lightmap,
				it.emissivemap,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				it.fog,
				it.lights,
				{ emissive: { value: new Je(0) } }
			]),
			vertexShader: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		phong: {
			uniforms: et([
				it.common,
				it.specularmap,
				it.envmap,
				it.aomap,
				it.lightmap,
				it.emissivemap,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				it.fog,
				it.lights,
				{
					emissive: { value: new Je(0) },
					specular: { value: new Je(1118481) },
					shininess: { value: 30 }
				}
			]),
			vertexShader: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		standard: {
			uniforms: et([
				it.common,
				it.envmap,
				it.aomap,
				it.lightmap,
				it.emissivemap,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				it.roughnessmap,
				it.metalnessmap,
				it.fog,
				it.lights,
				{
					emissive: { value: new Je(0) },
					roughness: { value: 1 },
					metalness: { value: 0 },
					envMapIntensity: { value: 1 }
				}
			]),
			vertexShader: tt,
			fragmentShader: nt
		},
		toon: {
			uniforms: et([
				it.common,
				it.aomap,
				it.lightmap,
				it.emissivemap,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				it.gradientmap,
				it.fog,
				it.lights,
				{ emissive: { value: new Je(0) } }
			]),
			vertexShader: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		matcap: {
			uniforms: et([
				it.common,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				it.fog,
				{ matcap: { value: null } }
			]),
			vertexShader: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
			fragmentShader: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		points: {
			uniforms: et([it.points, it.fog]),
			vertexShader: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}"
		},
		dashed: {
			uniforms: et([
				it.common,
				it.fog,
				{
					scale: { value: 1 },
					dashSize: { value: 1 },
					totalSize: { value: 2 }
				}
			]),
			vertexShader: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}"
		},
		depth: {
			uniforms: et([it.common, it.displacementmap]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
			fragmentShader: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#endif\n}"
		},
		normal: {
			uniforms: et([
				it.common,
				it.bumpmap,
				it.normalmap,
				it.displacementmap,
				{ opacity: { value: 1 } }
			]),
			vertexShader: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
			fragmentShader: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}"
		},
		sprite: {
			uniforms: et([it.sprite, it.fog]),
			vertexShader: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n	vec2 scale;\n	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
		},
		background: {
			uniforms: {
				uvTransform: { value: new Q() },
				t2D: { value: null },
				backgroundIntensity: { value: 1 }
			},
			vertexShader: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
			fragmentShader: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		backgroundCube: {
			uniforms: {
				envMap: { value: null },
				flipEnvMap: { value: -1 },
				backgroundBlurriness: { value: 0 },
				backgroundIntensity: { value: 1 },
				backgroundRotation: { value: new Q() }
			},
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
			fragmentShader: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		cube: {
			uniforms: {
				tCube: { value: null },
				tFlip: { value: -1 },
				opacity: { value: 1 }
			},
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
			fragmentShader: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		equirect: {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
			fragmentShader: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		distanceRGBA: {
			uniforms: et([
				it.common,
				it.displacementmap,
				{
					referencePosition: { value: new _e() },
					nearDistance: { value: 1 },
					farDistance: { value: 1e3 }
				}
			]),
			vertexShader: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
			fragmentShader: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}"
		},
		shadow: {
			uniforms: et([
				it.lights,
				it.fog,
				{
					color: { value: new Je(0) },
					opacity: { value: 1 }
				}
			]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
		}
	};
	function at(e, t, n) {
		return !e || !n && e.constructor === t ? e : "number" == typeof t.BYTES_PER_ELEMENT ? new t(e) : Array.prototype.slice.call(e);
	}
	rt.physical = {
		uniforms: et([rt.standard.uniforms, {
			clearcoat: { value: 0 },
			clearcoatMap: { value: null },
			clearcoatMapTransform: { value: new Q() },
			clearcoatNormalMap: { value: null },
			clearcoatNormalMapTransform: { value: new Q() },
			clearcoatNormalScale: { value: new J(1, 1) },
			clearcoatRoughness: { value: 0 },
			clearcoatRoughnessMap: { value: null },
			clearcoatRoughnessMapTransform: { value: new Q() },
			dispersion: { value: 0 },
			iridescence: { value: 0 },
			iridescenceMap: { value: null },
			iridescenceMapTransform: { value: new Q() },
			iridescenceIOR: { value: 1.3 },
			iridescenceThicknessMinimum: { value: 100 },
			iridescenceThicknessMaximum: { value: 400 },
			iridescenceThicknessMap: { value: null },
			iridescenceThicknessMapTransform: { value: new Q() },
			sheen: { value: 0 },
			sheenColor: { value: new Je(0) },
			sheenColorMap: { value: null },
			sheenColorMapTransform: { value: new Q() },
			sheenRoughness: { value: 1 },
			sheenRoughnessMap: { value: null },
			sheenRoughnessMapTransform: { value: new Q() },
			transmission: { value: 0 },
			transmissionMap: { value: null },
			transmissionMapTransform: { value: new Q() },
			transmissionSamplerSize: { value: new J() },
			transmissionSamplerMap: { value: null },
			thickness: { value: 0 },
			thicknessMap: { value: null },
			thicknessMapTransform: { value: new Q() },
			attenuationDistance: { value: 0 },
			attenuationColor: { value: new Je(0) },
			specularColor: { value: new Je(1, 1, 1) },
			specularColorMap: { value: null },
			specularColorMapTransform: { value: new Q() },
			specularIntensity: { value: 1 },
			specularIntensityMap: { value: null },
			specularIntensityMapTransform: { value: new Q() },
			anisotropyVector: { value: new J() },
			anisotropyMap: { value: null },
			anisotropyMapTransform: { value: new Q() }
		}]),
		vertexShader: tt,
		fragmentShader: nt
	}, new class extends pe {
		constructor(e, t, n, i, r, a, s, o, l, c) {
			if (1026 !== (c = void 0 !== c ? c : 1026) && 1027 !== c) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
			void 0 === n && 1026 === c && (n = 1014), void 0 === n && 1027 === c && (n = 1020), super(null, i, r, a, s, o, c, n, l), this.isDepthTexture = !0, this.image = {
				width: e,
				height: t
			}, this.magFilter = void 0 !== s ? s : 1003, this.minFilter = void 0 !== o ? o : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
		}
		copy(e) {
			return super.copy(e), this.compareFunction = e.compareFunction, this;
		}
		toJSON(e) {
			const t = super.toJSON(e);
			return null !== this.compareFunction && (t.compareFunction = this.compareFunction), t;
		}
	}(1, 1).compareFunction = 515;
	var st = class {
		constructor(e, t, n, i) {
			this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = void 0 !== i ? i : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
		}
		evaluate(e) {
			const t = this.parameterPositions;
			let n = this._cachedIndex, i = t[n], r = t[n - 1];
			e: {
				t: {
					let a;
					n: {
						i: if (!(e < i)) {
							for (let a = n + 2;;) {
								if (void 0 === i) {
									if (e < r) break i;
									return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
								}
								if (n === a) break;
								if (r = i, i = t[++n], e < i) break t;
							}
							a = t.length;
							break n;
						}
						if (!(e >= r)) {
							const s = t[1];
							e < s && (n = 2, r = s);
							for (let a = n - 2;;) {
								if (void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
								if (n === a) break;
								if (i = r, r = t[--n - 1], e >= r) break t;
							}
							a = n, n = 0;
							break n;
						}
						break e;
					}
					for (; n < a;) {
						const i = n + a >>> 1;
						e < t[i] ? a = i : n = i + 1;
					}
					if (i = t[n], r = t[n - 1], void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
					if (void 0 === i) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
				}
				this._cachedIndex = n, this.intervalChanged_(n, r, i);
			}
			return this.interpolate_(n, r, e, i);
		}
		getSettings_() {
			return this.settings || this.DefaultSettings_;
		}
		copySampleValue_(e) {
			const t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = e * i;
			for (let a = 0; a !== i; ++a) t[a] = n[r + a];
			return t;
		}
		interpolate_() {
			throw new Error("call to abstract method");
		}
		intervalChanged_() {}
	}, ot = class extends st {
		constructor(e, t, n, i) {
			super(e, t, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
				endingStart: 2400,
				endingEnd: 2400
			};
		}
		intervalChanged_(e, t, n) {
			const i = this.parameterPositions;
			let r = e - 2, a = e + 1, s = i[r], o = i[a];
			if (void 0 === s) switch (this.getSettings_().endingStart) {
				case 2401:
					r = e, s = 2 * t - n;
					break;
				case 2402:
					r = i.length - 2, s = t + i[r] - i[r + 1];
					break;
				default: r = e, s = n;
			}
			if (void 0 === o) switch (this.getSettings_().endingEnd) {
				case 2401:
					a = e, o = 2 * n - t;
					break;
				case 2402:
					a = 1, o = n + i[1] - i[0];
					break;
				default: a = e - 1, o = t;
			}
			const l = .5 * (n - t), c = this.valueSize;
			this._weightPrev = l / (t - s), this._weightNext = l / (o - n), this._offsetPrev = r * c, this._offsetNext = a * c;
		}
		interpolate_(e, t, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = e * s, l = o - s, c = this._offsetPrev, h = this._offsetNext, u = this._weightPrev, d = this._weightNext, m = (n - t) / (i - t), p = m * m, f = p * m, _ = -u * f + 2 * u * p - u * m, g = (1 + u) * f + (-1.5 - 2 * u) * p + (-.5 + u) * m + 1, v = (-1 - d) * f + (1.5 + d) * p + .5 * m, x = d * f - d * p;
			for (let y = 0; y !== s; ++y) r[y] = _ * a[c + y] + g * a[l + y] + v * a[o + y] + x * a[h + y];
			return r;
		}
	}, lt = class extends st {
		constructor(e, t, n, i) {
			super(e, t, n, i);
		}
		interpolate_(e, t, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = e * s, l = o - s, c = (n - t) / (i - t), h = 1 - c;
			for (let u = 0; u !== s; ++u) r[u] = a[l + u] * h + a[o + u] * c;
			return r;
		}
	}, ct = class extends st {
		constructor(e, t, n, i) {
			super(e, t, n, i);
		}
		interpolate_(e) {
			return this.copySampleValue_(e - 1);
		}
	}, ht = class {
		constructor(e, t, n, i) {
			if (void 0 === e) throw new Error("THREE.KeyframeTrack: track name is undefined");
			if (void 0 === t || 0 === t.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
			this.name = e, this.times = at(t, this.TimeBufferType), this.values = at(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
		}
		static toJSON(e) {
			const t = e.constructor;
			let n;
			if (t.toJSON !== this.toJSON) n = t.toJSON(e);
			else {
				n = {
					name: e.name,
					times: at(e.times, Array),
					values: at(e.values, Array)
				};
				const t = e.getInterpolation();
				t !== e.DefaultInterpolation && (n.interpolation = t);
			}
			return n.type = e.ValueTypeName, n;
		}
		InterpolantFactoryMethodDiscrete(e) {
			return new ct(this.times, this.values, this.getValueSize(), e);
		}
		InterpolantFactoryMethodLinear(e) {
			return new lt(this.times, this.values, this.getValueSize(), e);
		}
		InterpolantFactoryMethodSmooth(e) {
			return new ot(this.times, this.values, this.getValueSize(), e);
		}
		setInterpolation(e) {
			let t;
			switch (e) {
				case F:
					t = this.InterpolantFactoryMethodDiscrete;
					break;
				case I:
					t = this.InterpolantFactoryMethodLinear;
					break;
				case U: t = this.InterpolantFactoryMethodSmooth;
			}
			if (void 0 === t) {
				const t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
				if (void 0 === this.createInterpolant) {
					if (e === this.DefaultInterpolation) throw new Error(t);
					this.setInterpolation(this.DefaultInterpolation);
				}
				return console.warn("THREE.KeyframeTrack:", t), this;
			}
			return this.createInterpolant = t, this;
		}
		getInterpolation() {
			switch (this.createInterpolant) {
				case this.InterpolantFactoryMethodDiscrete: return F;
				case this.InterpolantFactoryMethodLinear: return I;
				case this.InterpolantFactoryMethodSmooth: return U;
			}
		}
		getValueSize() {
			return this.values.length / this.times.length;
		}
		shift(e) {
			if (0 !== e) {
				const t = this.times;
				for (let n = 0, i = t.length; n !== i; ++n) t[n] += e;
			}
			return this;
		}
		scale(e) {
			if (1 !== e) {
				const t = this.times;
				for (let n = 0, i = t.length; n !== i; ++n) t[n] *= e;
			}
			return this;
		}
		trim(e, t) {
			const n = this.times, i = n.length;
			let r = 0, a = i - 1;
			for (; r !== i && n[r] < e;) ++r;
			for (; -1 !== a && n[a] > t;) --a;
			if (++a, 0 !== r || a !== i) {
				r >= a && (a = Math.max(a, 1), r = a - 1);
				const e = this.getValueSize();
				this.times = n.slice(r, a), this.values = this.values.slice(r * e, a * e);
			}
			return this;
		}
		validate() {
			let e = !0;
			const t = this.getValueSize();
			t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = !1);
			const n = this.times, i = this.values, r = n.length;
			0 === r && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = !1);
			let a = null;
			for (let o = 0; o !== r; o++) {
				const t = n[o];
				if ("number" == typeof t && isNaN(t)) {
					console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, t), e = !1;
					break;
				}
				if (null !== a && a > t) {
					console.error("THREE.KeyframeTrack: Out of order keys.", this, o, t, a), e = !1;
					break;
				}
				a = t;
			}
			if (void 0 !== i && (s = i, ArrayBuffer.isView(s) && !(s instanceof DataView))) for (let o = 0, l = i.length; o !== l; ++o) {
				const t = i[o];
				if (isNaN(t)) {
					console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, t), e = !1;
					break;
				}
			}
			var s;
			return e;
		}
		optimize() {
			const e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === U, r = e.length - 1;
			let a = 1;
			for (let s = 1; s < r; ++s) {
				let r = !1;
				const o = e[s];
				if (o !== e[s + 1] && (1 !== s || o !== e[0])) if (i) r = !0;
				else {
					const e = s * n, i = e - n, a = e + n;
					for (let s = 0; s !== n; ++s) {
						const n = t[e + s];
						if (n !== t[i + s] || n !== t[a + s]) {
							r = !0;
							break;
						}
					}
				}
				if (r) {
					if (s !== a) {
						e[a] = e[s];
						const i = s * n, r = a * n;
						for (let e = 0; e !== n; ++e) t[r + e] = t[i + e];
					}
					++a;
				}
			}
			if (r > 0) {
				e[a] = e[r];
				for (let e = r * n, i = a * n, s = 0; s !== n; ++s) t[i + s] = t[e + s];
				++a;
			}
			return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
		}
		clone() {
			const e = this.times.slice(), t = this.values.slice(), n = new this.constructor(this.name, e, t);
			return n.createInterpolant = this.createInterpolant, n;
		}
	};
	ht.prototype.TimeBufferType = Float32Array, ht.prototype.ValueBufferType = Float32Array, ht.prototype.DefaultInterpolation = I;
	var ut = class extends ht {};
	ut.prototype.ValueTypeName = "bool", ut.prototype.ValueBufferType = Array, ut.prototype.DefaultInterpolation = F, ut.prototype.InterpolantFactoryMethodLinear = void 0, ut.prototype.InterpolantFactoryMethodSmooth = void 0, class extends ht {}.prototype.ValueTypeName = "color", class extends ht {}.prototype.ValueTypeName = "number";
	var dt = class extends st {
		constructor(e, t, n, i) {
			super(e, t, n, i);
		}
		interpolate_(e, t, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = (n - t) / (i - t);
			let l = e * s;
			for (let c = l + s; l !== c; l += 4) fe.slerpFlat(r, 0, a, l - s, a, l, o);
			return r;
		}
	}, mt = class extends ht {
		InterpolantFactoryMethodLinear(e) {
			return new dt(this.times, this.values, this.getValueSize(), e);
		}
	};
	mt.prototype.ValueTypeName = "quaternion", mt.prototype.DefaultInterpolation = I, mt.prototype.InterpolantFactoryMethodSmooth = void 0;
	var pt = class extends ht {};
	pt.prototype.ValueTypeName = "string", pt.prototype.ValueBufferType = Array, pt.prototype.DefaultInterpolation = F, pt.prototype.InterpolantFactoryMethodLinear = void 0, pt.prototype.InterpolantFactoryMethodSmooth = void 0, class extends ht {}.prototype.ValueTypeName = "vector";
	const ft = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g"), _t = "[^\\[\\]\\.:\\/]", gt = "[^" + "\\[\\]\\.:\\/".replace("\\.", "") + "]", vt = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", _t) + /(WCOD+)?/.source.replace("WCOD", gt) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _t) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _t) + "$"), xt = [
		"material",
		"materials",
		"bones",
		"map"
	];
	var yt = class e {
		constructor(t, n, i) {
			this.path = n, this.parsedPath = i || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
		static create(t, n, i) {
			return t && t.isAnimationObjectGroup ? new e.Composite(t, n, i) : new e(t, n, i);
		}
		static sanitizeNodeName(e) {
			return e.replace(/\s/g, "_").replace(ft, "");
		}
		static parseTrackName(e) {
			const t = vt.exec(e);
			if (null === t) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
			const n = {
				nodeName: t[2],
				objectName: t[3],
				objectIndex: t[4],
				propertyName: t[5],
				propertyIndex: t[6]
			}, i = n.nodeName && n.nodeName.lastIndexOf(".");
			if (void 0 !== i && -1 !== i) {
				const e = n.nodeName.substring(i + 1);
				-1 !== xt.indexOf(e) && (n.nodeName = n.nodeName.substring(0, i), n.objectName = e);
			}
			if (null === n.propertyName || 0 === n.propertyName.length) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
			return n;
		}
		static findNode(e, t) {
			if (void 0 === t || "" === t || "." === t || -1 === t || t === e.name || t === e.uuid) return e;
			if (e.skeleton) {
				const n = e.skeleton.getBoneByName(t);
				if (void 0 !== n) return n;
			}
			if (e.children) {
				const n = function(e) {
					for (let i = 0; i < e.length; i++) {
						const r = e[i];
						if (r.name === t || r.uuid === t) return r;
						const a = n(r.children);
						if (a) return a;
					}
					return null;
				}, i = n(e.children);
				if (i) return i;
			}
			return null;
		}
		_getValue_unavailable() {}
		_setValue_unavailable() {}
		_getValue_direct(e, t) {
			e[t] = this.targetObject[this.propertyName];
		}
		_getValue_array(e, t) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) e[t++] = n[i];
		}
		_getValue_arrayElement(e, t) {
			e[t] = this.resolvedProperty[this.propertyIndex];
		}
		_getValue_toArray(e, t) {
			this.resolvedProperty.toArray(e, t);
		}
		_setValue_direct(e, t) {
			this.targetObject[this.propertyName] = e[t];
		}
		_setValue_direct_setNeedsUpdate(e, t) {
			this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
		}
		_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
			this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_array(e, t) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
		}
		_setValue_array_setNeedsUpdate(e, t) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
			this.targetObject.needsUpdate = !0;
		}
		_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
			this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_arrayElement(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t];
		}
		_setValue_arrayElement_setNeedsUpdate(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
		}
		_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_fromArray(e, t) {
			this.resolvedProperty.fromArray(e, t);
		}
		_setValue_fromArray_setNeedsUpdate(e, t) {
			this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
		}
		_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
			this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_getValue_unbound(e, t) {
			this.bind(), this.getValue(e, t);
		}
		_setValue_unbound(e, t) {
			this.bind(), this.setValue(e, t);
		}
		bind() {
			let t = this.node;
			const n = this.parsedPath, i = n.objectName, r = n.propertyName;
			let a = n.propertyIndex;
			if (t || (t = e.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
			if (i) {
				let e = n.objectIndex;
				switch (i) {
					case "materials":
						if (!t.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						if (!t.material.materials) return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						t = t.material.materials;
						break;
					case "bones":
						if (!t.skeleton) return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						t = t.skeleton.bones;
						for (let n = 0; n < t.length; n++) if (t[n].name === e) {
							e = n;
							break;
						}
						break;
					case "map":
						if ("map" in t) {
							t = t.map;
							break;
						}
						if (!t.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						if (!t.material.map) return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						t = t.material.map;
						break;
					default:
						if (void 0 === t[i]) return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
						t = t[i];
				}
				if (void 0 !== e) {
					if (void 0 === t[e]) return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					t = t[e];
				}
			}
			const s = t[r];
			if (void 0 === s) {
				const e = n.nodeName;
				console.error("THREE.PropertyBinding: Trying to update property for track: " + e + "." + r + " but it wasn't found.", t);
				return;
			}
			let o = this.Versioning.None;
			this.targetObject = t, void 0 !== t.needsUpdate ? o = this.Versioning.NeedsUpdate : void 0 !== t.matrixWorldNeedsUpdate && (o = this.Versioning.MatrixWorldNeedsUpdate);
			let l = this.BindingType.Direct;
			if (void 0 !== a) {
				if ("morphTargetInfluences" === r) {
					if (!t.geometry) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					if (!t.geometry.morphAttributes) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					void 0 !== t.morphTargetDictionary[a] && (a = t.morphTargetDictionary[a]);
				}
				l = this.BindingType.ArrayElement, this.resolvedProperty = s, this.propertyIndex = a;
			} else void 0 !== s.fromArray && void 0 !== s.toArray ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = s) : Array.isArray(s) ? (l = this.BindingType.EntireArray, this.resolvedProperty = s) : this.propertyName = r;
			this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
		}
		unbind() {
			this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
	};
	yt.Composite = class {
		constructor(e, t, n) {
			const i = n || yt.parseTrackName(t);
			this._targetGroup = e, this._bindings = e.subscribe_(t, i);
		}
		getValue(e, t) {
			this.bind();
			const n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
			void 0 !== i && i.getValue(e, t);
		}
		setValue(e, t) {
			const n = this._bindings;
			for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(e, t);
		}
		bind() {
			const e = this._bindings;
			for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
		}
		unbind() {
			const e = this._bindings;
			for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
		}
	}, yt.prototype.BindingType = {
		Direct: 0,
		EntireArray: 1,
		ArrayElement: 2,
		HasFromToArray: 3
	}, yt.prototype.Versioning = {
		None: 0,
		NeedsUpdate: 1,
		MatrixWorldNeedsUpdate: 2
	}, yt.prototype.GetterByBindingType = [
		yt.prototype._getValue_direct,
		yt.prototype._getValue_array,
		yt.prototype._getValue_arrayElement,
		yt.prototype._getValue_toArray
	], yt.prototype.SetterByBindingTypeAndVersioning = [
		[
			yt.prototype._setValue_direct,
			yt.prototype._setValue_direct_setNeedsUpdate,
			yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate
		],
		[
			yt.prototype._setValue_array,
			yt.prototype._setValue_array_setNeedsUpdate,
			yt.prototype._setValue_array_setMatrixWorldNeedsUpdate
		],
		[
			yt.prototype._setValue_arrayElement,
			yt.prototype._setValue_arrayElement_setNeedsUpdate,
			yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
		],
		[
			yt.prototype._setValue_fromArray,
			yt.prototype._setValue_fromArray_setNeedsUpdate,
			yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
		]
	], "undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "164" } })), "undefined" != typeof window && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "164"), 512 .toFixed(1);
	const bt = [
		[
			"Saúde",
			"#DE6557",
			"hospital",
			"medical"
		],
		[
			"Ensino e bibliotecas",
			"#EAD995",
			"school university college kindergarten library dormitory",
			"education"
		],
		[
			"Transporte e indústria",
			"#E4AD74",
			"train_station hangar transportation industrial warehouse transformer_tower storage_tank",
			"transportation industrial"
		],
		[
			"Instalação militar",
			"#91278F",
			"military bunker",
			"military"
		],
		[
			"Guarita ou bombeiros",
			"#B79BD1",
			"guardhouse fire_station",
			""
		],
		[
			"Culto religioso",
			"#FDDD05",
			"church cathedral chapel temple monastery mosque synagogue religious",
			"religious"
		],
		[
			"Serviço público",
			"#7F9FCF",
			"public civic government post_office",
			"civic"
		],
		[
			"Esporte e lazer",
			"#E9F4E7",
			"stadium grandstand sports_hall sports_centre pavilion",
			"entertainment"
		]
	], Mt = /* @__PURE__ */ new Map(), wt = /* @__PURE__ */ new Map();
	bt.forEach(([, , e, t], n) => {
		for (const i of e.split(" ")) Mt.set(i, n + 1);
		if (t) for (const i of t.split(" ")) wt.set(i, n + 1);
	});
	const St = Object.freeze({
		extincao: 2e-5,
		albedo: .9,
		alturaM: 1200,
		assimetria: .7
	}), Et = [
		0,
		5,
		10,
		15,
		20,
		25,
		30,
		40,
		50,
		60,
		70,
		80,
		90,
		100
	], zt = [
		1.225,
		.7364,
		.4135,
		.1948,
		.08891,
		.04008,
		.01841,
		.003996,
		.001027,
		3097e-7,
		8283e-8,
		1846e-8,
		3416e-9,
		5.604e-7
	], Ct = ((() => {
		const e = /* @__PURE__ */ new Float64Array(101);
		for (let t = 0; t <= 100; t++) {
			let n = 0;
			for (; n < Et.length - 2 && Et[n + 1] < t;) n++;
			const i = (t - Et[n]) / (Et[n + 1] - Et[n]);
			e[t] = Math.log(zt[n] / zt[0]) * (1 - i) + Math.log(zt[n + 1] / zt[0]) * i;
		}
	})(), 124062e-11), At = (Object.freeze([
		680,
		550,
		440
	].map((e) => Ct / (.001 * e) ** 4)), Math.round(1e3 * Et[1] / Math.log(zt[0] / zt[1]))), Tt = (St.extincao, St.albedo, St.extincao, St.alturaM, St.assimetria, [
		1.11776,
		1.14259,
		1.01249,
		1.14716,
		1.72765,
		1.73054,
		1.6887,
		1.61253,
		1.91198,
		2.03474,
		2.02042,
		2.02212,
		1.93377,
		1.95809,
		1.91686,
		1.8298,
		1.8685,
		1.8931,
		1.85149,
		1.8504,
		1.8341,
		1.8345,
		1.8147,
		1.78158,
		1.7533,
		1.6965,
		1.68194,
		1.64654,
		1.6048,
		1.52143,
		1.55622,
		1.5113,
		1.474,
		1.4482,
		1.41018,
		1.36775,
		1.34188,
		1.31429,
		1.28303,
		1.26758,
		1.2367,
		1.2082,
		1.18737,
		1.14683,
		1.12362,
		1.1058,
		1.07124,
		1.04992
	]), kt = [
		118e-29,
		2182e-31,
		2818e-31,
		6636e-31,
		1527e-30,
		2763e-30,
		552e-29,
		8451e-30,
		1582e-29,
		2316e-29,
		3669e-29,
		4924e-29,
		7752e-29,
		9016e-29,
		148e-27,
		1602e-28,
		2139e-28,
		2755e-28,
		3091e-28,
		35e-26,
		4266e-28,
		4672e-28,
		4398e-28,
		4701e-28,
		5019e-28,
		4305e-28,
		374e-27,
		3215e-28,
		2662e-28,
		2238e-28,
		1852e-28,
		1473e-28,
		1209e-28,
		9423e-29,
		7455e-29,
		6566e-29,
		5105e-29,
		415e-28,
		4228e-29,
		3237e-29,
		2451e-29,
		2801e-29,
		2534e-29,
		1624e-29,
		1465e-29,
		2078e-29,
		1383e-29,
		7105e-30
	], Dt = Object.freeze(Array.from({ length: 16 }, (e, t) => 390 + 20 * t)), Nt = Dt.length;
	function Rt(e, t, n, i) {
		const r = (e - t) / (e < t ? n : i);
		return Math.exp(-.5 * r * r);
	}
	function Ot(e) {
		return [
			1.056 * Rt(e, 599.8, 37.9, 31) + .362 * Rt(e, 442, 16, 26.7) - .065 * Rt(e, 501.1, 20.4, 26.2),
			.821 * Rt(e, 568.8, 46.9, 40.5) + .286 * Rt(e, 530.9, 16.3, 31.1),
			1.217 * Rt(e, 437, 11.8, 36) + .681 * Rt(e, 459, 26, 13.8)
		];
	}
	const Pt = [
		[
			3.2404542,
			-1.5371385,
			-.4985314
		],
		[
			-.969266,
			1.8760108,
			.041556
		],
		[
			.0556434,
			-.2040259,
			1.0572252
		]
	], Ft = new Float64Array(Nt), It = new Float64Array(Nt), Ut = new Float64Array(3 * Nt);
	(() => {
		const e = new Float64Array(3 * Nt), t = [
			0,
			0,
			0
		];
		for (let n = 0; n < Nt; n++) {
			const i = Dt[n] - 10;
			let r = 0, a = 0;
			const s = [
				0,
				0,
				0
			];
			for (let e = 0; e < 20; e++) {
				const t = i + e + .5, n = Math.floor((t - 360) / 10);
				r += Ct / (.001 * t) ** 4, a += 0x4a944886fef30000 * kt[n];
				const o = Ot(t);
				for (let e = 0; e < 3; e++) s[e] += o[e] * Tt[n];
			}
			Ft[n] = r / 20, It[n] = a / 20;
			for (let o = 0; o < 3; o++) {
				const i = Pt[o][0] * s[0] + Pt[o][1] * s[1] + Pt[o][2] * s[2];
				e[o * Nt + n] = i, t[o] += i;
			}
		}
		for (let n = 0; n < 3; n++) for (let i = 0; i < Nt; i++) Ut[n * Nt + i] = e[n * Nt + i] / t[n];
	})(), Object.freeze([
		1e-8,
		14e-9,
		24e-9
	]);
	const Lt = Object.freeze({
		baixa: Object.freeze({
			alturaM: 2200,
			alcanceM: 9e4,
			esmaecimentoM: 38e3,
			deriva: Object.freeze([7, 2.5])
		}),
		alta: Object.freeze({
			alturaM: 8500,
			alcanceM: 16e4,
			esmaecimentoM: 6e4,
			deriva: Object.freeze([14, 3])
		})
	}), Vt = Object.freeze({
		base: 16e3,
		detalhe: 2300,
		regiao: 7e4,
		regiaoAlta: 15e4,
		cirro: 24e3,
		mascaraDoCirro: 4e4,
		escama: 5200,
		mascaraDaEscama: 26e3
	}), jt = (Object.freeze([
		[
			0,
			69,
			81,
			89,
			95,
			100,
			104,
			107,
			111,
			114,
			118,
			121,
			124,
			127,
			130,
			133,
			136,
			139,
			142,
			145,
			148,
			151,
			154,
			157,
			160,
			164,
			167,
			172,
			177,
			183,
			190,
			202,
			255
		],
		[
			0,
			68,
			80,
			89,
			95,
			101,
			106,
			110,
			114,
			118,
			122,
			125,
			129,
			132,
			135,
			138,
			142,
			145,
			148,
			151,
			154,
			157,
			161,
			164,
			168,
			172,
			176,
			181,
			186,
			192,
			199,
			209,
			255
		],
		[
			0,
			29,
			37,
			44,
			50,
			55,
			59,
			63,
			67,
			70,
			73,
			77,
			80,
			83,
			86,
			89,
			92,
			96,
			99,
			102,
			105,
			109,
			113,
			116,
			120,
			125,
			130,
			136,
			143,
			151,
			160,
			173,
			255
		],
		[
			0,
			67,
			86,
			96,
			104,
			110,
			115,
			120,
			124,
			128,
			131,
			135,
			138,
			141,
			144,
			147,
			150,
			153,
			156,
			159,
			162,
			164,
			167,
			170,
			173,
			177,
			180,
			184,
			189,
			194,
			201,
			212,
			255
		]
	]), (e) => {
		const t = Number(e.toFixed(6));
		return Number.isInteger(t) ? `${t}.0` : String(t);
	}), Bt = Lt.baixa, Wt = Lt.alta, Ht = Vt, qt = (jt(.4), jt(Ht.base), jt(Ht.detalhe), jt(-.06), jt(.22), jt(.4), jt(.15), jt(Bt.alturaM), jt(Bt.alcanceM), jt(Ht.regiao), jt(2), jt(.2), jt(.2), jt(.8), jt(1.9999999999999998), jt(Bt.esmaecimentoM), jt(.6 * Bt.alcanceM), jt(Bt.alcanceM), jt(Wt.alturaM), jt(Wt.alcanceM), jt(Ht.regiaoAlta), jt(Ht.cirro), jt(Ht.mascaraDoCirro), jt(Ht.escama), jt(Ht.mascaraDaEscama), jt(Wt.esmaecimentoM), jt(.6 * Wt.alcanceM), jt(Wt.alcanceM), Vt), Gt = (Lt.baixa.alturaM.toFixed(1), qt.regiao.toFixed(1), qt.base.toFixed(1), qt.detalhe.toFixed(1), Float32Array.BYTES_PER_ELEMENT, bt.map(([, e]) => "vec3(" + e.slice(1).match(/../g).map((e) => (parseInt(e, 16) / 255).toFixed(5)).join(",") + ")"));
	Gt.length, Gt.length, Gt.join(",");
	const $t = (Object.freeze([
		"#2563eb",
		"#7c3aed",
		"#db2777",
		"#dc2626",
		"#ea580c",
		"#ca8a04",
		"#16a34a",
		"#0d9488",
		"#0891b2",
		"#4f46e5",
		"#c026d3",
		"#e11d48",
		"#059669",
		"#65a30d"
	]), new URL("/ebgeo/assets/guarani-CSxUckrd.glb", "" + self.location.href).href, new URL("/ebgeo/assets/guarani-cor-CdpMK84J.webp", "" + self.location.href).href, new URL("/ebgeo/assets/guarani-n-CFP13_TB.webp", "" + self.location.href).href, new URL("/ebgeo/assets/guarani-orm-Da5vLSAp.webp", "" + self.location.href).href, new URL("/ebgeo/assets/pantera-CczYQgvm.glb", "" + self.location.href).href, new URL("/ebgeo/assets/pantera-cor-BR2L5XBN.webp", "" + self.location.href).href, new URL("/ebgeo/assets/pantera-n-CCdNXCFJ.webp", "" + self.location.href).href, new URL("/ebgeo/assets/pantera-orm-CETHCnFZ.webp", "" + self.location.href).href, Object.freeze({
		PE: "pe",
		VIATURA: "viatura",
		AERONAVE: "aeronave"
	})), Zt = Object.freeze({
		TERRENO: "terreno",
		ALTITUDE: "altitude"
	}), Xt = ($t.AERONAVE, Object.freeze({
		alturaDoOlho: Object.freeze({
			min: 1.5,
			max: 5e3,
			passo: .1
		}),
		velocidadeKmH: Object.freeze({
			min: 1,
			max: 1e3,
			passo: 1
		}),
		inclinacaoGraus: Object.freeze({
			min: -30,
			max: 20,
			passo: 1
		})
	}), Object.freeze([
		"line",
		"arrow",
		"coordination_line"
	]), Object.freeze({
		TIPO: "tipo",
		SETA_COMBINADA: "seta_combinada",
		CURTA: "curta"
	}), Object.freeze({
		[$t.PE]: Object.freeze({
			alturaDoOlho: 1.7,
			referencia: Zt.TERRENO,
			velocidadeKmH: 5,
			inclinacaoGraus: -5
		}),
		[$t.VIATURA]: Object.freeze({
			alturaDoOlho: 2.5,
			referencia: Zt.TERRENO,
			velocidadeKmH: 40,
			inclinacaoGraus: -5
		}),
		[$t.AERONAVE]: Object.freeze({
			alturaDoOlho: 150,
			referencia: Zt.TERRENO,
			velocidadeKmH: 180,
			inclinacaoGraus: -10
		})
	}), Object.freeze({
		[$t.PE]: "A pé",
		[$t.VIATURA]: "Viatura",
		[$t.AERONAVE]: "Aeronave"
	}), Object.freeze({
		AUSENTE: "ausente",
		CRIAR: "criar",
		AJUSTES: "ajustes",
		LEITURA: "leitura",
		RECUSA: "recusa"
	}), Object.freeze({
		CRIADO: "criado",
		CARREGANDO: "carregando",
		PAUSADO: "pausado",
		TOCANDO: "tocando",
		FIM: "fim",
		FALHA: "falha",
		DESCARTADO: "descartado"
	}), Object.freeze({
		TERRENO: "terreno",
		ALTITUDE: "altitude"
	}), Object.freeze([
		1.5,
		2,
		5,
		10,
		20,
		50,
		100,
		200,
		500,
		1e3,
		2e3,
		3e3,
		5e3
	]), Object.freeze([
		Object.freeze({
			zoom: 10,
			raio: 1e5
		}),
		Object.freeze({
			zoom: 13,
			raio: 15e3
		}),
		Object.freeze({
			zoom: 16,
			raio: 3e3
		}),
		Object.freeze({
			zoom: 11,
			raio: 4e4
		})
	]), Object.freeze({
		VISIVEL: "visivel",
		PARCIAL: "parcial",
		ESCONDIDO: "escondido"
	})), Jt = (Object.freeze({
		[Xt.VISIVEL]: {
			cor: "#16a34a",
			forma: "●",
			texto: "Visível"
		},
		[Xt.PARCIAL]: {
			cor: "#facc15",
			forma: "▲",
			texto: "Parcialmente visível"
		},
		[Xt.ESCONDIDO]: {
			cor: "#dc2626",
			forma: "■",
			texto: "Oculto"
		}
	}), Object.freeze({
		[Xt.VISIVEL]: "Visível",
		[Xt.PARCIAL]: "Parcialmente visível",
		[Xt.ESCONDIDO]: "Escondido pelo relevo"
	}), Math.PI / 180), Qt = Object.freeze([
		-.75,
		-.5,
		-.25,
		.5
	]), Kt = .267 * Jt, en = ((1 / 7 / 12742e3).toExponential(8), Kt.toExponential(8), 1.08.toFixed(4), (-1e6).toFixed(1), Qt.map((e) => `            {\n                float sr = sDoMaior + ${e.toFixed(2)} * passoDoMaior${e < 0 ? "" : " * CRESCIMENTO"};\n                vec2 q = p + sr * u;\n                float dQ = length(q);\n                if (dQ <= uDMax) maior = max(maior, (alturaEm(q, dQ) - hP) / sr);\n            }`).join("\n"), !0);
	function tn(e, t, n) {
		const i = new Int32Array(4 * t), r = new Float32Array(4 * t);
		for (let a = 0; a < t; a++) {
			const s = a / (t - 1) * (e - 1), o = Math.min(Math.floor(s), e - 2), l = s - o, c = n ? [
				(1 - l) ** 3 / 6,
				(4 - 6 * l * l + 3 * l ** 3) / 6,
				(1 + 3 * l + 3 * l * l - 3 * l ** 3) / 6,
				l ** 3 / 6
			] : [
				0,
				1 - l,
				l,
				0
			];
			for (let t = 0; t < 4; t++) i[4 * a + t] = Math.min(Math.max(o - 1 + t, 0), e - 1), r[4 * a + t] = c[t];
		}
		return {
			i,
			w: r
		};
	}
	tn(32, 63, en), tn(48, 189, en), Object.freeze({
		ms: Date.UTC(2026, 0, 1, 15),
		latGraus: 0,
		lngGraus: 0,
		sol: Object.freeze({
			azGraus: 0,
			altGraus: 60
		}),
		lua: null
	}), Object.freeze([
		.25,
		.19,
		.13
	]), Float32Array.from({ length: 256 }, (e, t) => (t / 255) ** 2.2);
	const nn = Object.freeze({
		de: .08,
		ate: .3,
		chave: .9,
		expoente: .6,
		azul: Object.freeze([
			.8,
			.97,
			1.27
		]),
		misturaAzul: .7,
		ganho: 1.5,
		crepusculoDe: -14,
		crepusculoAte: -6,
		potenciaDoCrepusculo: .35,
		joelho: .04,
		teto: .085,
		forma: 4,
		pisoDaForma: .35,
		entradaDoCrepusculo: -9,
		inclinacaoDaEntrada: .03
	}), rn = (St.extincao, St.alturaM), an = St.assimetria, sn = Math.PI / 180, on = (At.toFixed(1), rn.toFixed(1), an.toFixed(2), St.albedo.toFixed(3), Array.from({ length: 4 }, (e, t) => `\nuniform sampler2D uTex${t};\nuniform vec2 uOrigem${t};\nuniform float uEscala${t};\nuniform float uRaio${t};\nuniform float uTem${t};\nuniform vec3 uCuA${t};\nuniform vec3 uCuB${t};\nuniform vec3 uCvA${t};\nuniform vec3 uCvB${t};\n#ifdef IMAGEM_DESLIZANTE\nuniform vec2 uDesl${t};\n#endif`).join(""), Array.from({ length: 4 }, (e, t) => `\n    {\n        vec2 uv = uvDoAnel(uOrigem${t}, uEscala${t}, uCuA${t}, uCuB${t}, uCvA${t}, uCvB${t});\n#ifdef IMAGEM_DESLIZANTE\n        vec4 t = texture2D(uTex${t}, clamp(uv, 0.0, 1.0) + uDesl${t});\n        float p = t.a * uTem${t} * dentro(uv) * (1.0 - smoothstep(uRaio${t} * 0.9, uRaio${t}, length(vPlano - uCentroDaImagem)));\n        cor = mix(cor, t.rgb / max(t.a, 1.0e-4), p);\n#else\n        vec4 t = texture2D(uTex${t}, clamp(uv, 0.0, 1.0));\n        float p = t.a * uTem${t} * dentro(uv) * (1.0 - smoothstep(uRaio${t} * 0.9, uRaio${t}, length(vPlano - uOrigem${t})));\n        cor = mix(cor, t.rgb, p);\n#endif\n        peso = max(peso, p);\n    }`).join(""), nn.pisoDaForma.toFixed(3), nn.chave.toFixed(3), nn.expoente.toFixed(3), nn.azul.map((e) => e.toFixed(3)).join(", "), nn.misturaAzul.toFixed(3), nn.ganho.toFixed(3), nn.joelho.toFixed(4), (1 / (nn.teto - nn.joelho)).toFixed(4), 2 .toFixed(3), (-1).toFixed(3), 1 .toFixed(3), 6.5.toFixed(2), .08.toFixed(3), (.3 * sn / 3.5).toExponential(4), .6.toFixed(2), .6.toFixed(2), .9.toFixed(2), 12.25.toFixed(2), 6.5.toFixed(2), .08.toFixed(3), 1e-5.toExponential(1), .12.toFixed(3), 10 .toFixed(1), 2e4.toFixed(1), 6e4), ln = Math.PI / 180;
	function cn(e, t, n) {
		const i = e.length, r = (t % 360 + 360) % 360 / n, a = Math.floor(r) % i, s = (a + 1) % i, o = r - Math.floor(r), l = e[a], c = e[s];
		return Number.isFinite(l) && Number.isFinite(c) ? l * (1 - o) + c * o : -1 / 0;
	}
	function hn(e, t, n) {
		const i = e(t);
		let r = t, a = n;
		for (; a - r > 1e3;) {
			const t = (r + a) / 2;
			e(t) === i ? r = t : a = t;
		}
		return a;
	}
	function un(e, t, n, i, r = -180) {
		const a = i.tan, s = i.passoAzGraus ?? 360 / a.length, o = function(e, t, n = -180) {
			const i = new Date(e.getTime() + n * on);
			return Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate(), 12) - t / 15 * 36e5;
		}(e, t, r), l = (e) => {
			const i = function(e, t, n) {
				const i = new Date(e), r = w(i, n, t);
				return {
					t: i,
					azGraus: (r.azimuth % 360 + 360) % 360,
					altGraus: r.altitude
				};
			}(e, t, n);
			return function(e, t, n, i) {
				const r = cn(n, e, i);
				return t + .267 < (Number.isFinite(r) ? Math.atan(r) / ln : 0);
			}(i.azGraus, i.altGraus, a, s);
		}, c = o - 432e5, h = o + 432e5;
		let u = null, d = null, m = l(c);
		for (let p = c + on; p <= h; p += on) {
			const e = l(p);
			m && !e && null === u && (u = hn(l, p - on, p)), !m && e && (d = hn(l, p - on, p)), m = e;
		}
		return {
			nascer: null === u ? null : new Date(u),
			por: null === d ? null : new Date(d)
		};
	}
	const dn = Math.PI / 180;
	function mn(e) {
		return e instanceof Date && Number.isFinite(e.getTime()) ? e.getTime() : null;
	}
	function pn(e, t, n) {
		const i = new Date(e), r = D(i, t, n), a = N(i);
		let s = (r.parallacticAngle - a.angle) * dn;
		return s = Math.atan2(Math.sin(s), Math.cos(s)), s === -Math.PI && (s = Math.PI), {
			azGraus: (r.azimuth % 360 + 360) % 360,
			altGraus: r.altitude,
			distanciaKm: r.distance,
			fracao: a.fraction,
			crescente: !0 === a.waxing,
			anguloLimboRad: s
		};
	}
	Object.freeze({
		horariosDoSol: function(t, n, i) {
			const r = function(t, n, i, r = 0) {
				const a = h * -i, s = h * n, l = function(e) {
					return -2.076 * o(e) / 60;
				}(r), u = function(t, n) {
					for (let i = 0; i < 3; i++) t -= z(y(t, n) - M(g(t)).ra) / (2 * e);
					return t;
				}(c(_(t) - E - a / (2 * e)) + E + a / (2 * e), a), d = M(g(u)).dec, p = {
					solarNoon: f(u + m),
					nadir: f(u + m - .5)
				};
				for (const [e, o, c] of S) {
					const t = (e + l) * h, n = C(t, u, -1, a, s, d), i = C(t, u, 1, a, s, d);
					p[o] = Number.isNaN(n) ? null : f(n + m), p[c] = Number.isNaN(i) ? null : f(i + m);
				}
				if (null === p.sunrise) {
					const e = x(0, s, d), t = (S[0][0] + l) * h;
					p.alwaysUp = e > t, p.alwaysDown = e <= t;
				}
				return p;
			}(new Date(t), n, i);
			return {
				meioDia: mn(r.solarNoon),
				primeiraClaridade: mn(r.nightEnd),
				icmn: mn(r.nauticalDawn),
				inicioCivil: mn(r.dawn),
				nascer: mn(r.sunrise),
				por: mn(r.sunset),
				fimCivil: mn(r.dusk),
				fcvn: mn(r.nauticalDusk),
				ultimaClaridade: mn(r.night)
			};
		},
		alturaDoSol: function(e, t, n) {
			return w(new Date(e), t, n).altitude;
		},
		eventosDaLuaNoDiaUtc: function(e, t, n) {
			const i = function(e, t, n) {
				const i = new Date(e);
				i.setUTCHours(0, 0, 0, 0);
				let r, a, s = O(i, t, n), c = s;
				for (let u = 1; u <= 24; u += 2) {
					const e = O(R(i, u), t, n), h = O(R(i, u + 1), t, n);
					c = Math.max(c, e, h);
					const d = (s + h) / 2 - e, m = (h - s) / 2, p = -m / (2 * d), f = m * m - 4 * d * e;
					let _ = 0, g = 0, v = 0;
					const x = (d * p + m) * p + e;
					if (f >= 0) {
						const e = o(f) / (2 * l(d));
						g = p - e, v = p + e, l(g) <= 1 && _++, l(v) <= 1 && _++, g < -1 && (g = v);
					}
					if (1 === _ ? s < 0 ? r = u + g : a = u + g : 2 === _ && (r = u + (x < 0 ? v : g), a = u + (x < 0 ? g : v)), void 0 !== r && void 0 !== a) break;
					s = h;
				}
				const h = {};
				return void 0 !== r && (h.rise = new Date(P(R(i, r).valueOf(), t, n))), void 0 !== a && (h.set = new Date(P(R(i, a).valueOf(), t, n))), void 0 === r && void 0 === a && (h.alwaysUp = c > 0, h.alwaysDown = c <= 0), h;
			}(new Date(e), t, n);
			return {
				nasce: mn(i.rise),
				poe: mn(i.set),
				sempreAcima: !0 === i.alwaysUp,
				sempreAbaixo: !0 === i.alwaysDown
			};
		},
		iluminacaoDaLua: function(e) {
			const t = N(new Date(e));
			return {
				fracao: t.fraction,
				fase: t.phase,
				crescente: !0 === t.waxing
			};
		},
		luaNoCeu: pn
	});
	const fn = 972e5, _n = 6e4, gn = Math.PI / 180;
	function vn(e, t, n) {
		const i = n.tan, r = n.passoAzGraus ?? 360 / i.length;
		return (n) => {
			const a = pn(n, t, e);
			return function(e, t, n, i, r) {
				const a = cn(i, e, r), s = Number.isFinite(a) ? Math.atan(a) / gn : 0;
				return t + function(e) {
					return .2725 * Math.asin(6378.14 / e) / gn;
				}(n) < s;
			}(a.azGraus, a.altGraus, a.distanciaKm, i, r);
		};
	}
	function xn(e, t, n) {
		const i = e(t);
		let r = t, a = n;
		for (; a - r > 1e3;) {
			const t = (r + a) / 2;
			e(t) === i ? r = t : a = t;
		}
		return a;
	}
	function yn(e, t, n, i = 972e5) {
		const r = e(t);
		for (let a = _n; a <= i; a += _n) {
			const i = t + n * a;
			if (e(i) !== r) {
				const t = i - n * _n;
				return n > 0 ? xn(e, t, i) : xn(e, i, t);
			}
		}
		return null;
	}
	function bn(e, t, n) {
		if (!e) return [];
		const i = 18e5, r = null !== e.nasce ? e.nasce - i : null !== e.poe ? e.poe - fn : null, a = null !== e.poe ? e.poe + i : null !== e.nasce ? e.nasce + fn : null;
		if (null === r || null === a) return [];
		const s = 3e5, o = [];
		for (let c = Math.ceil(r / s) * s; c <= a; c += s) {
			const e = pn(c, n, t);
			o.push({
				t: new Date(c),
				azGraus: e.azGraus,
				altGraus: e.altGraus,
				distanciaKm: e.distanciaKm
			});
		}
		const l = o.map((e) => e.altGraus >= -5);
		return o.filter((e, t) => l[t] || l[t - 1] || l[t + 1]);
	}
	function Mn(e, t, n, i, r) {
		const a = vn(n, i, r), s = [];
		let o = a(e), l = o ? null : e;
		for (let c = e + _n; c <= t; c += _n) {
			const e = a(c);
			if (e !== o) {
				const t = xn(a, c - _n, c);
				e ? s.push([l, t]) : l = t;
			}
			o = e;
		}
		return !o && null !== l && t > l && s.push([l, t]), s;
	}
	Object.freeze({
		visivel: "visível agora",
		atras: "atrás do relevo agora",
		abaixo: "abaixo do horizonte agora"
	}), "undefined" != typeof self && "undefined" == typeof window && (self.onmessage = ({ data: e }) => self.postMessage(function({ ms: e, meiaNoite: t, centro: [n, i], deslocamentoMin: r, horizonte: a }) {
		const s = function(e, t, n, i) {
			const r = vn(t, n, i);
			if (!r(e)) {
				const t = yn(r, e, -1), n = yn(r, e, 1);
				return {
					nasce: t,
					poe: n,
					acima: !0,
					valeDe: [t ?? e - fn, n ?? e + fn]
				};
			}
			const a = yn(r, e, 1);
			return null === a ? null : {
				nasce: a,
				poe: yn(r, a + 1e3, 1),
				acima: !1,
				valeDe: [yn(r, e, -1) ?? e - fn, a]
			};
		}(e, n, i, a);
		return {
			ms: e,
			reais: un(new Date(e), n, i, a, r),
			trechosLuaNoDia: Mn(t, t + 864e5, n, i, a),
			passagemLua: s,
			arcoLua: bn(s, n, i)
		};
	}(e)));
})();
