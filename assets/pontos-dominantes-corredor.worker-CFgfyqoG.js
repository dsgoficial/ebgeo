(function() {
	function t(t, a, e) {
		const { largura: n, altura: o, cotas: r } = t, s = Math.max(0, Math.min(n - 1, a - .5)), l = Math.max(0, Math.min(o - 1, e - .5)), i = Math.floor(s), c = Math.floor(l), u = Math.min(n - 1, i + 1), h = Math.min(o - 1, c + 1), f = s - i, m = l - c;
		return (r[c * n + i] * (1 - f) + r[c * n + u] * f) * (1 - m) + (r[h * n + i] * (1 - f) + r[h * n + u] * f) * m;
	}
	function a(t, a, e, n, o, r) {
		let s = 0, l = 0;
		o < 0 ? (s = -1, o += a) : o >= a && (s = 1, o -= a), r < 0 ? (l = -1, r += a) : r >= a && (l = 1, r -= a);
		const i = t(e + s, n + l);
		return i && i.largura === a && i.altura === a ? i.cotas[r * a + o] : void 0;
	}
	function e(t, a = .14285714285714285) {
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
	const n = 180 / (6371008.8 * Math.PI), o = (Object.freeze({
		lon: 1.1 * (360 + 5e6 * n / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * n)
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
	]), Math.PI / 180), r = 180 / Math.PI, s = 2 * Math.PI;
	function l(t, a) {
		const e = Math.max(1, Math.floor(t / a)), n = Math.max(360, Math.ceil(s / (a / t)));
		return {
			nAmostras: e,
			nRaios: n,
			dTheta: s / n
		};
	}
	Object.freeze({
		coordination_line: "espinha",
		boundary: "espinha",
		arrow: "seta",
		occupied_front: "frente"
	});
	const i = Math.PI / 180, c = 2 * Math.PI;
	function u(t, a, n, { alturaOlho: s, alturaAlvo: u, alcance: h, passo: f, leitura: m }) {
		const { nAmostras: M, nRaios: d, dTheta: p } = l(h, f), g = M + 1, b = new Int32Array(n.length).fill(-1), y = new Int32Array(d).fill(-1), v = t.lat * i, A = Math.sin(v), N = Math.cos(v), x = Math.sin(h / 12742e3) ** 2;
		for (let e = 0; e < n.length; e++) {
			const a = n[e].lat * i, o = Math.sin(a), r = Math.cos(a), s = (n[e].lon - t.lon) * i, l = Math.sin((a - v) / 2) ** 2 + N * r * Math.sin(s / 2) ** 2;
			if (l > x) continue;
			let u = Math.atan2(Math.sin(s) * r, N * o - A * r * Math.cos(s));
			u < 0 && (u += c);
			const h = 12742e3 * Math.asin(Math.sqrt(l)), m = Math.min(M, Math.round(h / f));
			let w = Math.round(u / p);
			w >= d && (w -= d), b[e] = w * g + m, m > y[w] && (y[w] = m);
		}
		const w = function(t, a, { passo: n, leitura: s = n, k: i = .14285714285714285, ateAmostra: c = null, cotaDoObservador: u = NaN, guardarBarreira: h = !1 }) {
			if (!(n > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
			const f = Number.isFinite(u) ? u : a(t.lat, t.lng);
			if (!Number.isFinite(f)) return null;
			const m = f + t.alturaOlho, M = t.alcance, { nAmostras: d, nRaios: p, dTheta: g } = l(M, n), b = d + 1, y = new Float32Array(p * b).fill(NaN), v = Number.isFinite(s) && s > 0 ? Math.max(1, Math.ceil(n / s)) : 1, A = d * v, N = A + 1, x = h ? new Float32Array(p * N).fill(NaN) : null, w = new Float64Array(A + 1), O = new Float64Array(A + 1), F = new Float64Array(A + 1), z = new Float64Array(A + 1);
			for (let o = 1; o <= A; o++) {
				const t = o * n / v, a = t / 6371e3;
				z[o] = t, w[o] = Math.sin(a), O[o] = Math.cos(a), F[o] = e(t, i);
			}
			const j = t.lat * o, I = Math.sin(j), P = Math.cos(j);
			let R = 0, T = p - 1;
			if ("setor" === t.forma) {
				const a = (t.rumo - t.abertura / 2) * o, e = (t.rumo + t.abertura / 2) * o;
				R = Math.floor(a / g) - 1, T = Math.ceil(e / g) + 1;
			}
			for (let e = R; e <= T; e++) {
				const n = (e % p + p) % p;
				if (c && !(c[n] >= 0)) continue;
				const o = c ? Math.min(d, c[n]) * v : A, s = n * g, l = Math.sin(s), i = Math.cos(s), u = n * b, h = n * N;
				y[u] = 0;
				let f = -1 / 0;
				x && (x[h] = f);
				for (let e = 1; e <= o; e++) {
					x && (x[h + e] = f);
					const n = I * O[e] + P * w[e] * i, o = a(Math.asin(n) * r, t.lng + Math.atan2(l * w[e] * P, O[e] - I * n) * r);
					if (!Number.isFinite(o)) continue;
					const s = z[e], c = o - F[e];
					if (e % v === 0) {
						const t = m + s * f - c;
						y[u + e / v] = t > 0 ? t : 0;
					}
					const M = (c - m) / s;
					M > f && (f = M);
				}
			}
			return {
				lat: t.lat,
				lon: t.lng,
				zo: m,
				passo: n,
				alcance: M,
				nRaios: p,
				nAmostras: d,
				dTheta: g,
				leituras: A,
				hMin: y,
				...x ? {
					barreira: x,
					leituraM: n / v,
					k: i,
					linha: {
						sinD: w,
						cosD: O,
						queda: F,
						dist: z
					}
				} : {}
			};
		}({
			lng: t.lon,
			lat: t.lat,
			alturaOlho: s,
			alcance: h,
			forma: "circulo",
			rumo: 0,
			abertura: 360
		}, a, {
			passo: f,
			leitura: Math.min(f, m ?? f),
			ateAmostra: y
		});
		if (!w) return null;
		const O = new Uint8Array(n.length);
		for (let e = 0; e < n.length; e++) {
			if (b[e] < 0) continue;
			const t = w.hMin[b[e]];
			t >= 0 && u >= t && (O[e] = 1);
		}
		return O;
	}
	function h(e, n = () => {}) {
		const { zoom: o, tiles: r, pixelM: s, candidatos: l, alvos: i, alturaOlho: c, alturaAlvo: h, alcance: f, passo: m } = e;
		return function(t, a, e, n, o = () => {}) {
			const { amostras: r, corredores: s, estrangulamentos: l } = e, i = new Array(s.length).fill(0);
			for (const u of r) i[u.corredor]++;
			const c = r.reduce((t, e) => t + (Number.isFinite(a(e.lat, e.lon)) ? 0 : 1), 0), h = l.map((t) => a(t.lat, t.lon));
			return {
				vistas: t.map((e, c) => {
					const f = u(e, a, r, n), m = new Array(s.length).fill(0);
					let M = 0;
					if (f) for (let t = 0; t < r.length; t++) f[t] && (M++, m[r[t].corredor]++);
					const d = [];
					if (l.length) {
						const t = a(e.lat, e.lon), o = u(e, a, l, n);
						o && l.forEach((a, e) => {
							o[e] && Number.isFinite(h[e]) && t > h[e] && d.push(a.nome);
						});
					}
					return o((c + 1) / t.length), {
						vistas: M,
						porCorredor: m.map((t, a) => i[a] > 0 ? t / i[a] : 0),
						domina: d
					};
				}),
				amostrasSemRelevo: c
			};
		}(l, function(e, n) {
			if (!n.length) return () => NaN;
			let o = 1 / 0, r = 1 / 0, s = -1 / 0, l = -1 / 0;
			for (const t of n) o = Math.min(o, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), l = Math.max(l, t.y);
			const i = s - o + 1, c = new Array(i * (l - r + 1)).fill(null);
			for (const t of n) c[(t.y - r) * i + (t.x - o)] = t;
			const u = n[0].largura, h = (t, a) => t < o || t > s || a < r || a > l ? null : c[(a - r) * i + (t - o)];
			return (n, o) => {
				const r = function(t, a, e, n) {
					const o = 2 ** e, r = Math.max(-85.051129, Math.min(85.051129, a)), s = (function(t) {
						const a = t + 180;
						if (a >= 0 && a < 360) {
							const t = a + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * o, l = Math.sin(r * Math.PI / 180), i = (.5 - Math.log((1 + l) / (1 - l)) / (4 * Math.PI)) * o, c = Math.min(o - 1, Math.max(0, Math.floor(s))), u = Math.min(o - 1, Math.max(0, Math.floor(i))), h = (t) => Math.min(n, Math.max(0, t * n));
					return {
						z: e,
						x: c,
						y: u,
						px: h(s - c),
						py: h(i - u)
					};
				}(o, n, e, u), s = h(r.x, r.y);
				return s ? function(e, n, o, r, s, l, i) {
					const c = r - .5, u = s - .5;
					if (c >= 0 && u >= 0 && c <= e.largura - 1 && u <= e.altura - 1) return t(e, r, s);
					const h = Math.floor(c), f = Math.floor(u), m = a(i, l, n, o, h, f), M = a(i, l, n, o, h + 1, f), d = a(i, l, n, o, h, f + 1), p = a(i, l, n, o, h + 1, f + 1);
					if (!(m >= -1 / 0 && M >= -1 / 0 && d >= -1 / 0 && p >= -1 / 0)) return t(e, r, s);
					const g = c - h, b = u - f;
					return (m * (1 - g) + M * g) * (1 - b) + (d * (1 - g) + p * g) * b;
				}(s, r.x, r.y, r.px, r.py, u, h) : NaN;
			};
		}(o, r), i, {
			alturaOlho: c,
			alturaAlvo: h,
			alcance: f,
			passo: m,
			leitura: Number.isFinite(e.leitura) ? e.leitura : function(t) {
				return Number.isFinite(t) && t > 0 ? t / 2 : NaN;
			}(s)
		}, n);
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = ({ data: t }) => {
		try {
			const a = h(t, (t) => self.postMessage({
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
