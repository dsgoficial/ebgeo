(function() {
	function t(t, o, a) {
		const { largura: e, altura: n, cotas: r } = t, s = Math.max(0, Math.min(e - 1, o - .5)), l = Math.max(0, Math.min(n - 1, a - .5)), i = Math.floor(s), c = Math.floor(l), u = Math.min(e - 1, i + 1), f = Math.min(n - 1, c + 1), h = s - i, M = l - c;
		return (r[c * e + i] * (1 - h) + r[c * e + u] * h) * (1 - M) + (r[f * e + i] * (1 - h) + r[f * e + u] * h) * M;
	}
	function o(o, e) {
		if (!e.length) return () => NaN;
		let n = 1 / 0, r = 1 / 0, s = -1 / 0, l = -1 / 0;
		for (const t of e) n = Math.min(n, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), l = Math.max(l, t.y);
		const i = s - n + 1, c = new Array(i * (l - r + 1)).fill(null);
		for (const t of e) c[(t.y - r) * i + (t.x - n)] = t;
		const u = e[0].largura, f = (t, o) => t < n || t > s || o < r || o > l ? null : c[(o - r) * i + (t - n)];
		return (e, n) => {
			const r = function(t, o, a, e) {
				const n = 2 ** a, r = Math.max(-85.051129, Math.min(85.051129, o)), s = (function(t) {
					const o = t + 180;
					if (o >= 0 && o < 360) {
						const t = o + 360;
						return (t < 720 ? t - 360 : 0) - 180;
					}
					return ((t + 180) % 360 + 360) % 360 - 180;
				}(t) + 180) / 360 * n, l = Math.sin(r * Math.PI / 180), i = (.5 - Math.log((1 + l) / (1 - l)) / (4 * Math.PI)) * n, c = Math.min(n - 1, Math.max(0, Math.floor(s))), u = Math.min(n - 1, Math.max(0, Math.floor(i))), f = (t) => Math.min(e, Math.max(0, t * e));
				return {
					z: a,
					x: c,
					y: u,
					px: f(s - c),
					py: f(i - u)
				};
			}(n, e, o, u), s = f(r.x, r.y);
			return s ? function(o, e, n, r, s, l, i) {
				const c = r - .5, u = s - .5;
				if (c >= 0 && u >= 0 && c <= o.largura - 1 && u <= o.altura - 1) return t(o, r, s);
				const f = Math.floor(c), h = Math.floor(u), M = a(i, l, e, n, f, h), m = a(i, l, e, n, f + 1, h), d = a(i, l, e, n, f, h + 1), p = a(i, l, e, n, f + 1, h + 1);
				if (!(M >= -1 / 0 && m >= -1 / 0 && d >= -1 / 0 && p >= -1 / 0)) return t(o, r, s);
				const g = c - f, b = u - h;
				return (M * (1 - g) + m * g) * (1 - b) + (d * (1 - g) + p * g) * b;
			}(s, r.x, r.y, r.px, r.py, u, f) : NaN;
		};
	}
	function a(t, o, a, e, n, r) {
		let s = 0, l = 0;
		n < 0 ? (s = -1, n += o) : n >= o && (s = 1, n -= o), r < 0 ? (l = -1, r += o) : r >= o && (l = 1, r -= o);
		const i = t(a + s, e + l);
		return i && i.largura === o && i.altura === o ? i.cotas[r * o + n] : void 0;
	}
	const e = 6371e3;
	function n(t, o = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - o) / 12742e3;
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
	const r = (t) => 8 === t ? 1 : t << 1, s = (t) => 1 === t ? 8 : t >> 1, l = 180 / (6371008.8 * Math.PI);
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * l / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * l)
	});
	const i = Object.freeze([
		0,
		25,
		50,
		100,
		200,
		500
	]);
	function c(t) {
		let o = 0;
		for (; o < i.length && t > i[o];) o++;
		return o;
	}
	function u(t, o) {
		return 1 + 7 * Math.min(t, 3) + o;
	}
	Object.freeze([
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
		...Array.from({ length: 7 }, (t, o) => ({
			n: 5 + o,
			modos: ["altura"]
		}))
	]);
	const f = Math.PI / 180, h = 180 / Math.PI, M = 2 * Math.PI;
	function m(t, o) {
		if ("setor" !== t.forma) return !0;
		let a = o * h - t.rumo;
		return a = (a % 360 + 540) % 360 - 180, Math.abs(a) <= t.abertura / 2;
	}
	function d(t, o, a, e, r) {
		if (!Number.isFinite(e)) return NaN;
		if (!(a > 1e-6)) return 0;
		const { sinD: s, cosD: l, queda: i, dist: c } = t.linha, u = t.leituras + 1, M = Math.min(t.leituras, Math.ceil(a / t.leituraM) - 1), m = Math.max(t.leituraM, a * t.dTheta), d = Math.max(1, Math.min(M, Math.ceil((a - m) / t.leituraM))), p = o / t.dTheta, g = Math.floor(p), b = p - g, w = (g % t.nRaios + t.nRaios) % t.nRaios, N = (w + 1) % t.nRaios, v = t.barreira[w * u + d], A = t.barreira[N * u + d];
		let x;
		if (x = Number.isNaN(v) ? A : Number.isNaN(A) ? v : v === -1 / 0 || A === -1 / 0 ? Math.max(v, A) : v + (A - v) * b, Number.isNaN(x)) return NaN;
		const y = t.lat * f, O = Math.sin(y), z = Math.cos(y), j = Math.sin(o), F = Math.cos(o);
		for (let n = d; n <= M; n++) {
			const o = O * l[n] + z * s[n] * F, a = r(Math.asin(o) * h, t.lon + Math.atan2(j * s[n] * z, l[n] - O * o) * h);
			if (!Number.isFinite(a)) continue;
			const e = (a - i[n] - t.zo) / c[n];
			e > x && (x = e);
		}
		const { k: P } = t, L = t.zo + a * x - (e - n(a, P));
		return L > 0 ? L : 0;
	}
	function p(t) {
		return Math.min(t, 4);
	}
	function g(t, o) {
		const { w: a, h: e, lonW: n, latN: l, dLon: i, dLat: c } = t, u = (t) => Math.round(1e6 * t) / 1e6;
		return function(t, o, a, e = null) {
			if (e) {
				const n = function(t, o, a, e = 1 / 0) {
					let n = 0;
					for (let r = 0; r <= a; r++) {
						const s = (r - 1) * o, l = r * o, i = r > 0, c = r < a;
						for (let a = 0; a <= o; a++) {
							const e = i && a > 0 ? t[s + a - 1] : 0, r = i && a < o ? t[s + a] : 0, u = c && a > 0 ? t[l + a - 1] : 0, f = c && a < o ? t[l + a] : 0, h = e + r + u + f;
							1 === h || 3 === h ? n += 1 : 2 === h && e === f && (n += 2);
						}
						if (n > e) return n;
					}
					return n;
				}(t, o, a, e.vertices);
				if (n > e.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
				if (e.vertices -= n, e.soContar) return [];
			}
			const n = o + 1, l = new Uint8Array(n * (a + 1)), i = (e, n) => e >= 0 && n >= 0 && e < o && n < a && 1 === t[n * o + e];
			for (let r = 0; r < a; r++) for (let a = 0; a < o; a++) t[r * o + a] && (i(a, r - 1) || (l[r * n + a] |= 1), i(a + 1, r) || (l[r * n + a + 1] |= 2), i(a, r + 1) || (l[(r + 1) * n + a + 1] |= 4), i(a - 1, r) || (l[(r + 1) * n + a] |= 8));
			const c = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? n : -n, u = (t, a) => {
				const e = t % n, r = (t - e) / n;
				return 1 === a ? r * o + e : 2 === a ? r * o + e - 1 : 4 === a ? (r - 1) * o + e - 1 : (r - 1) * o + e;
			}, f = function(t, o, a) {
				const e = new Int32Array(o * a).fill(-1), n = (t) => {
					for (; e[t] !== t;) e[t] = e[e[t]], t = e[t];
					return t;
				};
				for (let r = 0; r < a; r++) for (let a = 0; a < o; a++) {
					const s = r * o + a;
					if (t[s] && (e[s] = s, a > 0 && t[s - 1] && (e[n(s)] = n(s - 1)), r > 0 && t[s - o])) {
						const t = n(s), a = n(s - o);
						t !== a && (e[t] = a);
					}
				}
				return n;
			}(t, o, a), h = /* @__PURE__ */ new Map();
			for (let d = 0; d < l.length; d++) for (; l[d];) {
				const t = l[d] & -l[d], o = [d];
				let a = d, e = t, i = 0;
				for (;;) {
					l[a] &= ~e;
					const u = a + c(e), f = a % n, h = u % n;
					i += f * ((u - h) / n) - h * ((a - f) / n);
					let M = 0, m = !1;
					for (const o of [
						r(e),
						e,
						s(e)
					]) {
						if (u === d && o === t) {
							m = !0;
							break;
						}
						if (l[u] & o) {
							M = o;
							break;
						}
					}
					if (m) {
						o.push(d);
						break;
					}
					if (!M) throw new Error("anel aberto na poligonização");
					M !== e && o.push(u), a = u, e = M;
				}
				const M = f(u(d, t));
				let m = h.get(M);
				m || (m = {
					externo: null,
					furos: []
				}, h.set(M, m)), i > 0 ? m.externo = o : m.furos.push(o);
			}
			const M = (t) => t.map((t) => {
				const o = t % n;
				return [o, (t - o) / n];
			}), m = [];
			for (const r of h.values()) {
				if (!r.externo) throw new Error("componente sem anel externo");
				m.push([M(r.externo), ...r.furos.map(M)]);
			}
			return m;
		}(o, a, e).map((t) => t.map((t) => function(t) {
			if (t.length < 5) return t;
			const o = t.slice(0, -1), a = o.length, e = [];
			for (let n = 0; n < a; n++) {
				const [t, r] = o[(n - 1 + a) % a], [s, l] = o[n], [i, c] = o[(n + 1) % a];
				(s - t) * (c - l) - (l - r) * (i - s) !== 0 && e.push(o[n]);
			}
			return e.length < 3 ? t : (e.push(e[0]), e);
		}(t).map(([t, o]) => [u(n + t * i), u(l - o * c)])));
	}
	function b(t, o) {
		const a = /* @__PURE__ */ new Set();
		for (const r of o) 255 !== r && a.add(p(r));
		const e = new Uint8Array(o.length), n = [];
		for (const r of [...a].sort((t, o) => t - o)) {
			for (let t = 0; t < o.length; t++) {
				const a = o[t];
				e[t] = 255 !== a && p(a) === r ? 1 : 0;
			}
			n.push({
				classe: r,
				poligonos: g(t, e)
			});
		}
		return n;
	}
	Object.freeze([
		"sourceLayerId",
		"useSelectedOnly",
		"outputLayerName",
		"idsSelecionados",
		"onProgress",
		"signal",
		"aoResumir"
	]);
	const w = Object.freeze([
		.1,
		.25,
		.5
	]), N = Object.freeze([
		Object.freeze({
			classe: 0,
			rotulo: "Não vista da via",
			cor: "#64748b",
			opacidade: .2
		}),
		Object.freeze({
			classe: 1,
			rotulo: "Vista de até 10% dos pontos ao alcance",
			cor: "#fee08b",
			opacidade: .5
		}),
		Object.freeze({
			classe: 2,
			rotulo: "Vista de 10% a 25% dos pontos ao alcance",
			cor: "#fdae61",
			opacidade: .55
		}),
		Object.freeze({
			classe: 3,
			rotulo: "Vista de 25% a 50% dos pontos ao alcance",
			cor: "#f46d43",
			opacidade: .6
		}),
		Object.freeze({
			classe: 4,
			rotulo: "Vista de mais da metade dos pontos ao alcance",
			cor: "#a50026",
			opacidade: .6
		})
	]), v = Math.PI / 180;
	function A(t, o) {
		if (!(o > 0)) return 255;
		if (!(t > 0)) return 0;
		const a = t / o;
		for (let e = 0; e < w.length; e++) if (a <= w[e]) return e + 1;
		return w.length + 1;
	}
	function x({ pontos: t, cota: o, alturaOlho: a, alturaAlvo: r, alcance: s, pixelM: l, cotasDosPontos: i = null, aoProgredir: g = null }) {
		if (!Array.isArray(t) || 0 === t.length) throw new Error("O itinerário não tem pontos.");
		const w = function(t, o, { alturaAlvo: a, passo: r, leitura: s, k: l = .14285714285714285, teto: i = 4e6, cotasDosObservadores: p = null, aoProgredir: g = null, contagemLarga: b = !1 }) {
			const w = function(t, o, a = 4e6) {
				const { oeste: n, sul: r, leste: s, norte: l } = function(t) {
					let o = -90, a = 90, n = 180, r = -180;
					for (const s of t) {
						const t = s.alcance / e * h, l = t / Math.cos(s.lat * f);
						o = Math.max(o, s.lat + t), a = Math.min(a, s.lat - t), n = Math.min(n, s.lng - l), r = Math.max(r, s.lng + l);
					}
					return {
						oeste: n,
						sul: a,
						leste: r,
						norte: o
					};
				}(t), i = Math.cos((l + r) / 2 * f), c = (t) => {
					const o = t / e * h, a = o / i;
					return {
						dLat: o,
						dLon: a,
						w: Math.max(1, Math.ceil((s - n) / a)),
						h: Math.max(1, Math.ceil((l - r) / o))
					};
				};
				let u = o, M = c(u), m = !1;
				return M.w * M.h > a && (u *= 1.001 * Math.sqrt(M.w * M.h / a), M = c(u), m = !0), {
					lonW: n,
					latN: l,
					dLon: M.dLon,
					dLat: M.dLat,
					w: M.w,
					h: M.h,
					passo: u,
					engrossou: m
				};
			}(t, r, i), { lonW: N, latN: v, dLon: A, dLat: x, w: y, h: O } = w, z = y * O, j = b ? new Uint16Array(z) : new Uint8Array(z), F = b ? 65535 : 255, P = b ? new Uint16Array(z) : null, L = new Float32Array(z).fill(1 / 0), T = [], D = [];
			t.forEach((r, i) => {
				const c = function(t, o, { passo: a, leitura: r = a, k: s = .14285714285714285, ateAmostra: l = null, cotaDoObservador: i = NaN, guardarBarreira: c = !1 }) {
					if (!(a > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
					const u = Number.isFinite(i) ? i : o(t.lat, t.lng);
					if (!Number.isFinite(u)) return null;
					const m = u + t.alturaOlho, d = t.alcance, { nAmostras: p, nRaios: g, dTheta: b } = function(t, o) {
						const a = Math.max(1, Math.floor(t / o)), e = Math.max(360, Math.ceil(M / (o / t)));
						return {
							nAmostras: a,
							nRaios: e,
							dTheta: M / e
						};
					}(d, a), w = p + 1, N = new Float32Array(g * w).fill(NaN), v = Number.isFinite(r) && r > 0 ? Math.max(1, Math.ceil(a / r)) : 1, A = p * v, x = A + 1, y = c ? new Float32Array(g * x).fill(NaN) : null, O = new Float64Array(A + 1), z = new Float64Array(A + 1), j = new Float64Array(A + 1), F = new Float64Array(A + 1);
					for (let f = 1; f <= A; f++) {
						const t = f * a / v, o = t / e;
						F[f] = t, O[f] = Math.sin(o), z[f] = Math.cos(o), j[f] = n(t, s);
					}
					const P = t.lat * f, L = Math.sin(P), T = Math.cos(P);
					let D = 0, I = g - 1;
					if ("setor" === t.forma) {
						const o = (t.rumo - t.abertura / 2) * f, a = (t.rumo + t.abertura / 2) * f;
						D = Math.floor(o / b) - 1, I = Math.ceil(a / b) + 1;
					}
					for (let e = D; e <= I; e++) {
						const a = (e % g + g) % g;
						if (l && !(l[a] >= 0)) continue;
						const n = l ? Math.min(p, l[a]) * v : A, r = a * b, s = Math.sin(r), i = Math.cos(r), c = a * w, u = a * x;
						N[c] = 0;
						let f = -1 / 0;
						y && (y[u] = f);
						for (let e = 1; e <= n; e++) {
							y && (y[u + e] = f);
							const a = L * z[e] + T * O[e] * i, n = o(Math.asin(a) * h, t.lng + Math.atan2(s * O[e] * T, z[e] - L * a) * h);
							if (!Number.isFinite(n)) continue;
							const r = F[e], l = n - j[e];
							if (e % v === 0) {
								const t = m + r * f - l;
								N[c + e / v] = t > 0 ? t : 0;
							}
							const M = (l - m) / r;
							M > f && (f = M);
						}
					}
					return {
						lat: t.lat,
						lon: t.lng,
						zo: m,
						passo: a,
						alcance: d,
						nRaios: g,
						nAmostras: p,
						dTheta: b,
						leituras: A,
						hMin: N,
						...y ? {
							barreira: y,
							leituraM: a / v,
							k: s,
							linha: {
								sinD: O,
								cosD: z,
								queda: j,
								dist: F
							}
						} : {}
					};
				}(r, o, {
					passo: w.passo,
					leitura: Math.min(w.passo, s ?? w.passo),
					k: l,
					cotaDoObservador: p?.[i],
					guardarBarreira: !0
				});
				if (!c) return D.push(i), T.push(null), void (g && g((i + 1) / t.length));
				const u = c.lat * f, b = Math.sin(u), z = Math.cos(u), I = Math.sin(c.alcance / 12742e3) ** 2, R = c.alcance / e * h, k = R / Math.cos(u), U = Math.max(0, Math.floor((v - (c.lat + R)) / x)), S = Math.min(O - 1, Math.ceil((v - (c.lat - R)) / x)), E = Math.max(0, Math.floor((c.lon - k - N) / A)), V = Math.min(y - 1, Math.ceil((c.lon + k - N) / A)), q = V - E + 1, C = new Float64Array(q), W = new Float64Array(q), B = new Float64Array(q);
				for (let t = E; t <= V; t++) {
					const o = (N + (t + .5) * A - c.lon) * f;
					C[t - E] = Math.sin(o / 2) ** 2, W[t - E] = Math.sin(o), B[t - E] = Math.cos(o);
				}
				const G = c.nAmostras + 1;
				let H = 0, J = 0;
				for (let t = U; t <= S; t++) {
					const e = (v - (t + .5) * x) * f, n = Math.sin(e), s = Math.cos(e), l = Math.sin((e - u) / 2) ** 2, i = z * s;
					for (let u = E; u <= V; u++) {
						const f = u - E, p = l + i * C[f];
						if (p > I) continue;
						let g = Math.atan2(W[f] * s, z * n - b * s * B[f]);
						if (g < 0 && (g += M), !m(r, g)) continue;
						const w = 12742e3 * Math.asin(Math.sqrt(p)), v = t * y + u;
						let x;
						if (c.barreira) x = d(c, g, w, o(e * h, N + (u + .5) * A), o);
						else {
							const t = Math.min(c.nAmostras, Math.round(w / c.passo));
							let o = Math.round(g / c.dTheta);
							o >= c.nRaios && (o -= c.nRaios), x = c.hMin[o * G + t];
						}
						x >= 0 ? (H++, P && P[v] < F && P[v]++, L[v] <= x || (L[v] = x), a >= x && (J++, j[v] < F && j[v]++)) : L[v] === 1 / 0 && (L[v] = NaN);
					}
				}
				T.push(H > 0 ? Math.round(1e3 * J / H) / 10 : null), g && g((i + 1) / t.length);
			});
			const I = new Uint8Array(z);
			let R = 0, k = 0, U = 0;
			for (let e = 0; e < z; e++) {
				const t = L[e];
				t !== 1 / 0 ? Number.isNaN(t) ? (I[e] = 255, U++) : (R++, j[e] > 0 && k++, I[e] = u(j[e], c(t))) : I[e] = 0;
			}
			return {
				grade: w,
				valores: I,
				resumo: {
					vistoPct: R > 0 ? Math.round(1e3 * k / R) / 10 : 0,
					vistoPorObservador: T,
					celulaM: Math.round(10 * w.passo) / 10,
					semTerreno: U > 0,
					engrossou: w.engrossou
				},
				semTerrenoNoObservador: D,
				...b ? {
					contagem: j,
					alcancadas: P
				} : {}
			};
		}(t.map(([t, o]) => ({
			lng: t,
			lat: o,
			alturaOlho: a,
			alcance: s,
			forma: "circulo",
			rumo: 0,
			abertura: 60
		})), o, {
			alturaAlvo: r,
			passo: Math.max(Number.isFinite(l) && l > 0 ? l : 0, s / 100),
			leitura: Number.isFinite(l) && l > 0 ? l / 2 : void 0,
			cotasDosObservadores: i,
			aoProgredir: g,
			contagemLarga: !0
		}), { grade: x, valores: y, contagem: O, alcancadas: z } = w, j = x.w * x.h, F = new Uint8Array(j), P = new Array(N.length).fill(0);
		let L = 0, T = 0, D = 0;
		const I = e * v, R = x.dLat * I;
		for (let e = 0; e < x.h; e++) {
			const t = R * (x.dLon * I * Math.cos((x.latN - (e + .5) * x.dLat) * v));
			for (let o = 0; o < x.w; o++) {
				const a = e * x.w + o, n = y[a];
				if (0 === n) {
					F[a] = 255;
					continue;
				}
				if (255 === n) {
					F[a] = 255, L += t;
					continue;
				}
				const r = A(O[a], z[a]);
				F[a] = r, 255 !== r && (T += t, P[r] += t, O[a] > D && (D = O[a]));
			}
		}
		return {
			grade: x,
			classes: F,
			contagem: O,
			alcancadas: z,
			faixas: b(x, function(t, o, a = 3) {
				const { w: e, h: n } = t, r = e * n, s = new Uint8Array(r);
				for (let c = 0; c < r; c++) s[c] = 255 === o[c] ? 255 : p(o[c]);
				const l = (t, o) => {
					const a = t % e;
					a > 0 && o(t - 1), a < e - 1 && o(t + 1), t >= e && o(t - e), t + e < r && o(t + e);
				}, i = s;
				for (let c = !0; c;) {
					c = !1;
					const t = new Int32Array(r).fill(-1), o = [], e = [];
					for (let n = 0; n < r; n++) {
						if (t[n] >= 0 || 255 === i[n]) continue;
						const r = i[n], s = [];
						t[n] = o.length, e.push(n);
						let c = 0;
						for (; e.length;) {
							const n = e.pop();
							c += 1, c <= a && s.push(n), l(n, (a) => {
								t[a] < 0 && i[a] === r && (t[a] = o.length, e.push(a));
							});
						}
						o.push({
							tamanho: c,
							celulas: s
						});
					}
					for (const { tamanho: n, celulas: r } of o) {
						if (n >= a) continue;
						const e = i[r[0]], s = /* @__PURE__ */ new Map();
						for (const n of r) l(n, (n) => {
							255 === i[n] || i[n] === e || o[t[n]].tamanho < a || s.set(i[n], (s.get(i[n]) ?? 0) + 1);
						});
						let u = null;
						for (const [t, o] of s) (null === u || o > s.get(u) || o === s.get(u) && t < u) && (u = t);
						if (null !== u) {
							for (const t of r) i[t] = u;
							c = !0;
						}
					}
				}
				return i;
			}(x, F, 6)),
			resumo: {
				pontos: t.length,
				pontosSemTerreno: w.semTerrenoNoObservador.length,
				indicesSemTerreno: [...w.semTerrenoNoObservador],
				celulaM: Math.round(10 * x.passo) / 10,
				engrossou: x.engrossou,
				areaAoAlcanceM2: T,
				areaSemTerrenoM2: L,
				areaPorClasseM2: P,
				maiorContagem: D
			}
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = ({ data: t }) => {
		try {
			let a = -1;
			const e = function(t, a = () => {}) {
				const { zoom: e, tiles: n, pixelM: r, pontos: s, cotasDosPontos: l = null, alturaOlho: i, alturaAlvo: c, alcance: u } = t, f = x({
					pontos: s,
					cota: o(e, n),
					alturaOlho: i,
					alturaAlvo: c,
					alcance: u,
					pixelM: r,
					cotasDosPontos: l,
					aoProgredir: a
				});
				return {
					faixas: f.faixas,
					resumo: f.resumo
				};
			}(t, (t) => {
				const o = Math.floor(100 * t);
				o !== a && (a = o, self.postMessage({
					tipo: "progresso",
					fracao: t
				}));
			});
			self.postMessage({
				tipo: "pronto",
				...e
			});
		} catch (a) {
			self.postMessage({
				tipo: "erro",
				mensagem: a?.message ?? String(a)
			});
		}
	});
})();
