(function() {
	function t(t, a, n) {
		const { largura: o, altura: e, cotas: r } = t, s = Math.max(0, Math.min(o - 1, a - .5)), i = Math.max(0, Math.min(e - 1, n - .5)), l = Math.floor(s), c = Math.floor(i), h = Math.min(o - 1, l + 1), u = Math.min(e - 1, c + 1), f = s - l, M = i - c;
		return (r[c * o + l] * (1 - f) + r[c * o + h] * f) * (1 - M) + (r[u * o + l] * (1 - f) + r[u * o + h] * f) * M;
	}
	function a(t, a, n, o, e, r) {
		let s = 0, i = 0;
		e < 0 ? (s = -1, e += a) : e >= a && (s = 1, e -= a), r < 0 ? (i = -1, r += a) : r >= a && (i = 1, r -= a);
		const l = t(n + s, o + i);
		return l && l.largura === a && l.altura === a ? l.cotas[r * a + e] : void 0;
	}
	const n = 6371e3;
	function o(t, a = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - a) / 12742e3;
	}
	Object.freeze([
		"#9ecae1",
		"#4292c6",
		"#2166ac",
		"#08306b"
	]), Object.freeze([
		"1 sensor",
		"2 sensores",
		"3 sensores",
		"4 sensores ou mais"
	]);
	const e = 180 / (6371008.8 * Math.PI), r = (Object.freeze({
		lon: 1.1 * (360 + 5e6 * e / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * e)
	}), Object.freeze([
		0,
		25,
		50,
		100,
		200,
		500
	]), Object.freeze([
		"visivel",
		"morto",
		"altura"
	]), Object.freeze({
		visivel: "Visível",
		morto: "Ângulo morto",
		altura: "Altura para ser visto"
	}), Object.freeze([
		"#5fd35f",
		"#1f9e3a",
		"#0b5d22"
	]), Object.freeze([
		"#1a9850",
		"#91cf60",
		"#d9ef8b",
		"#fee08b",
		"#fc8d59",
		"#d73027",
		"#7f0000"
	]), Object.freeze([
		"Visível no chão",
		"Até 25 m",
		"25 a 50 m",
		"50 a 100 m",
		"100 a 200 m",
		"200 a 500 m",
		"Acima de 500 m"
	]), Object.freeze([
		{
			n: 1,
			modos: ["visivel"]
		},
		{
			n: 2,
			modos: ["visivel"]
		},
		{
			n: 3,
			modos: ["visivel"]
		},
		{
			n: 4,
			modos: ["visivel", "morto"]
		},
		...Array.from({ length: 7 }, (t, a) => ({
			n: 5 + a,
			modos: ["altura"]
		}))
	]), Math.PI / 180), s = 180 / Math.PI, i = 2 * Math.PI;
	function l(t, a) {
		const n = Math.max(1, Math.floor(t / a)), o = Math.max(360, Math.ceil(i / (a / t)));
		return {
			nAmostras: n,
			nRaios: o,
			dTheta: i / o
		};
	}
	const c = Math.PI / 180, h = 180 / Math.PI;
	function u(t, a, n) {
		const o = t[1] * c, e = t[0] * c, r = a / 6371e3, s = n * c, i = Math.sin(o) * Math.cos(r) + Math.cos(o) * Math.sin(r) * Math.cos(s), l = Math.asin(Math.max(-1, Math.min(1, i))), u = (e + Math.atan2(Math.sin(s) * Math.sin(r) * Math.cos(o), Math.cos(r) - Math.sin(o) * i)) * h;
		return [t[0] + (u - t[0] + 540) % 360 - 180, l * h];
	}
	const f = Math.PI / 180, M = 180 / Math.PI, m = 2 * Math.PI;
	function d(t, a, o) {
		const e = o / n * M, r = e / Math.cos(t.lat * f);
		for (const [n, s] of [
			[0, 0],
			[r, 0],
			[-r, 0],
			[0, e],
			[0, -e]
		]) if (!(a(t.lat + s, t.lon + n) <= .5)) return !1;
		return !0;
	}
	function g(t, a, e, { alturaOlho: i, alturaAlvo: c, alcance: h, passo: u, leitura: M }) {
		const { nAmostras: d, nRaios: g, dTheta: p } = l(h, u), b = d + 1, A = new Int32Array(e.length).fill(-1), v = new Int32Array(g).fill(-1), y = t.lat * f, x = Math.sin(y), N = Math.cos(y), w = Math.sin(h / 12742e3) ** 2;
		for (let n = 0; n < e.length; n++) {
			const a = e[n].lat * f, o = Math.sin(a), r = Math.cos(a), s = (e[n].lon - t.lon) * f, i = Math.sin((a - y) / 2) ** 2 + N * r * Math.sin(s / 2) ** 2;
			if (i > w) continue;
			let l = Math.atan2(Math.sin(s) * r, N * o - x * r * Math.cos(s));
			l < 0 && (l += m);
			const c = 12742e3 * Math.asin(Math.sqrt(i)), h = Math.min(d, Math.round(c / u));
			let M = Math.round(l / p);
			M >= g && (M -= g), A[n] = M * b + h, h > v[M] && (v[M] = h);
		}
		const O = function(t, a, { passo: e, leitura: i = e, k: c = .14285714285714285, ateAmostra: h = null, cotaDoObservador: u = NaN, guardarBarreira: f = !1 }) {
			if (!(e > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
			const M = Number.isFinite(u) ? u : a(t.lat, t.lng);
			if (!Number.isFinite(M)) return null;
			const m = M + t.alturaOlho, d = t.alcance, { nAmostras: g, nRaios: p, dTheta: b } = l(d, e), A = g + 1, v = new Float32Array(p * A).fill(NaN), y = Number.isFinite(i) && i > 0 ? Math.max(1, Math.ceil(e / i)) : 1, x = g * y, N = x + 1, w = f ? new Float32Array(p * N).fill(NaN) : null, O = new Float64Array(x + 1), z = new Float64Array(x + 1), F = new Float64Array(x + 1), I = new Float64Array(x + 1);
			for (let r = 1; r <= x; r++) {
				const t = r * e / y, a = t / n;
				I[r] = t, O[r] = Math.sin(a), z[r] = Math.cos(a), F[r] = o(t, c);
			}
			const P = t.lat * r, j = Math.sin(P), R = Math.cos(P);
			let k = 0, T = p - 1;
			if ("setor" === t.forma) {
				const a = (t.rumo - t.abertura / 2) * r, n = (t.rumo + t.abertura / 2) * r;
				k = Math.floor(a / b) - 1, T = Math.ceil(n / b) + 1;
			}
			for (let n = k; n <= T; n++) {
				const o = (n % p + p) % p;
				if (h && !(h[o] >= 0)) continue;
				const e = h ? Math.min(g, h[o]) * y : x, r = o * b, i = Math.sin(r), l = Math.cos(r), c = o * A, u = o * N;
				v[c] = 0;
				let f = -1 / 0;
				w && (w[u] = f);
				for (let n = 1; n <= e; n++) {
					w && (w[u + n] = f);
					const o = j * z[n] + R * O[n] * l, e = a(Math.asin(o) * s, t.lng + Math.atan2(i * O[n] * R, z[n] - j * o) * s);
					if (!Number.isFinite(e)) continue;
					const r = I[n], h = e - F[n];
					if (n % y === 0) {
						const t = m + r * f - h;
						v[c + n / y] = t > 0 ? t : 0;
					}
					const M = (h - m) / r;
					M > f && (f = M);
				}
			}
			return {
				lat: t.lat,
				lon: t.lng,
				zo: m,
				passo: e,
				alcance: d,
				nRaios: p,
				nAmostras: g,
				dTheta: b,
				leituras: x,
				hMin: v,
				...w ? {
					barreira: w,
					leituraM: e / y,
					k: c,
					linha: {
						sinD: O,
						cosD: z,
						queda: F,
						dist: I
					}
				} : {}
			};
		}({
			lng: t.lon,
			lat: t.lat,
			alturaOlho: i,
			alcance: h,
			forma: "circulo",
			rumo: 0,
			abertura: 360
		}, a, {
			passo: u,
			leitura: Math.min(u, M ?? u),
			ateAmostra: v
		});
		if (!O) return null;
		const z = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n++) {
			if (A[n] < 0) continue;
			const t = O.hMin[A[n]];
			t >= 0 && c >= t && (z[n] = 1);
		}
		return z;
	}
	function p(t, a, n) {
		const o = Math.sin(n / 12742e3) ** 2;
		let e = 0;
		for (const r of t) {
			const t = r.lat * f, n = Math.cos(t);
			for (const s of a) {
				const a = s.lat * f;
				if (Math.sin((t - a) / 2) ** 2 + Math.cos(a) * n * Math.sin((r.lon - s.lon) * f / 2) ** 2 <= o) {
					e++;
					break;
				}
			}
		}
		return e;
	}
	function b(n, o = () => {}) {
		const { zoom: e, tiles: r, pixelM: s, candidatos: i, alturaOlho: l, alturaAlvo: c, alcance: h, passo: f, quantidade: M } = n, m = function(n, o) {
			if (!o.length) return () => NaN;
			let e = 1 / 0, r = 1 / 0, s = -1 / 0, i = -1 / 0;
			for (const t of o) e = Math.min(e, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), i = Math.max(i, t.y);
			const l = s - e + 1, c = new Array(l * (i - r + 1)).fill(null);
			for (const t of o) c[(t.y - r) * l + (t.x - e)] = t;
			const h = o[0].largura, u = (t, a) => t < e || t > s || a < r || a > i ? null : c[(a - r) * l + (t - e)];
			return (o, e) => {
				const r = function(t, a, n, o) {
					const e = 2 ** n, r = Math.max(-85.051129, Math.min(85.051129, a)), s = (function(t) {
						const a = t + 180;
						if (a >= 0 && a < 360) {
							const t = a + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * e, i = Math.sin(r * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * e, c = Math.min(e - 1, Math.max(0, Math.floor(s))), h = Math.min(e - 1, Math.max(0, Math.floor(l))), u = (t) => Math.min(o, Math.max(0, t * o));
					return {
						z: n,
						x: c,
						y: h,
						px: u(s - c),
						py: u(l - h)
					};
				}(e, o, n, h), s = u(r.x, r.y);
				return s ? function(n, o, e, r, s, i, l) {
					const c = r - .5, h = s - .5;
					if (c >= 0 && h >= 0 && c <= n.largura - 1 && h <= n.altura - 1) return t(n, r, s);
					const u = Math.floor(c), f = Math.floor(h), M = a(l, i, o, e, u, f), m = a(l, i, o, e, u + 1, f), d = a(l, i, o, e, u, f + 1), g = a(l, i, o, e, u + 1, f + 1);
					if (!(M >= -1 / 0 && m >= -1 / 0 && d >= -1 / 0 && g >= -1 / 0)) return t(n, r, s);
					const p = c - u, b = h - f;
					return (M * (1 - p) + m * p) * (1 - b) + (d * (1 - p) + g * p) * b;
				}(s, r.x, r.y, r.px, r.py, h, u) : NaN;
			};
		}(e, r), b = n.amostras.filter((t) => Number.isFinite(m(t.lat, t.lon))), A = n.amostras.length - b.length, v = Number.isFinite(n.leitura) ? n.leitura : function(t) {
			return Number.isFinite(t) && t > 0 ? t / 2 : NaN;
		}(s), y = i.filter((t) => !d(t, m, s)), x = b.reduce((t, a) => t + (d(a, m, s) ? 1 : 0), 0), N = {
			candidatosAvaliados: y.length,
			candidatosNoMar: i.length - y.length,
			amostrasNoMar: x,
			amostrasComRelevo: b.length,
			amostrasSemRelevo: A
		};
		if (0 === y.length || 0 === b.length) return {
			postos: [],
			aoAlcance: 0,
			...N
		};
		const w = {
			alturaOlho: l,
			alturaAlvo: c,
			alcance: h,
			passo: f,
			leitura: v
		}, O = [];
		for (let t = 0; t < y.length; t++) O.push(g(y[t], m, b, w)), 3 & ~t || o((t + 1) / y.length * .9);
		const z = function(t, a, n = .01) {
			const o = t.find(Boolean)?.length ?? 0, e = new Uint8Array(o), r = t.map((t) => t ? t.reduce((t, a) => t + a, 0) : 0), s = [], i = /* @__PURE__ */ new Set();
			let l = 0;
			for (; s.length < a;) {
				let a = -1, c = 0;
				if (t.forEach((t, n) => {
					if (!t || i.has(n)) return;
					let s = 0;
					for (let a = 0; a < o; a++) t[a] && !e[a] && s++;
					(s > c || s === c && s > 0 && r[n] > r[a]) && (a = n, c = s);
				}), a < 0 || 0 === c) break;
				if (s.length > 0 && c < n * o) break;
				i.add(a);
				const h = t[a];
				for (let t = 0; t < o; t++) h[t] && (e[t] = 1);
				l += c, s.push({
					indice: a,
					sozinho: r[a],
					ganho: c,
					acumulado: l
				});
			}
			return s;
		}(O, M);
		return {
			postos: z.map((t, a) => {
				const n = y[t.indice], e = function(t, a, n, o, e = 15) {
					let r = 1 / 0, s = -1 / 0;
					for (const i of [
						0,
						90,
						180,
						270
					]) {
						const [l, c] = u([t.lon, t.lat], e, i), h = g({
							lon: l,
							lat: c
						}, a, n, o);
						if (!h) continue;
						const f = h.reduce((t, a) => t + a, 0);
						r = Math.min(r, f), s = Math.max(s, f);
					}
					return Number.isFinite(r) ? {
						minimo: r,
						maximo: s
					} : null;
				}(n, m, b, w);
				return o(.9 + (a + 1) / z.length * .09999999999999998), {
					...n,
					cota: m(n.lat, n.lon),
					...t,
					vizinhanca: e
				};
			}),
			aoAlcance: p(b, y, h),
			...N
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = ({ data: t }) => {
		try {
			const a = b(t, (t) => self.postMessage({
				tipo: "progresso",
				fracao: t
			}));
			self.postMessage({
				tipo: "pronto",
				...a
			});
		} catch (a) {
			self.postMessage({
				tipo: "erro",
				mensagem: a?.message ?? String(a)
			});
		}
	});
})();
