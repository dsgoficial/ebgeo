(function() {
	function t(t, o, n) {
		const { largura: a, altura: e, cotas: r } = t, s = Math.max(0, Math.min(a - 1, o - .5)), i = Math.max(0, Math.min(e - 1, n - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(a - 1, l + 1), f = Math.min(e - 1, c + 1), h = s - l, M = i - c;
		return (r[c * a + l] * (1 - h) + r[c * a + u] * h) * (1 - M) + (r[f * a + l] * (1 - h) + r[f * a + u] * h) * M;
	}
	function o(t, o, n, a, e, r) {
		let s = 0, i = 0;
		e < 0 ? (s = -1, e += o) : e >= o && (s = 1, e -= o), r < 0 ? (i = -1, r += o) : r >= o && (i = 1, r -= o);
		const l = t(n + s, a + i);
		return l && l.largura === o && l.altura === o ? l.cotas[r * o + e] : void 0;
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
	const n = (t) => 255 === t ? "_" : String.fromCharCode(65 + t);
	function a(t, o) {
		const { w: a, h: e } = t, r = new Array(e);
		for (let s = 0; s < e; s++) {
			const t = s * a;
			if (s > 0) {
				let n = !0;
				for (let e = 0; e < a; e++) if (o[t + e] !== o[t - a + e]) {
					n = !1;
					break;
				}
				if (n) {
					r[s] = "";
					continue;
				}
			}
			let e = "", i = 0;
			for (; i < a;) {
				const r = o[t + i];
				let s = 1;
				for (; i + s < a && o[t + i + s] === r;) s++;
				e += (s > 1 ? s.toString(36) : "") + n(r), i += s;
			}
			r[s] = e;
		}
		return {
			origem: [t.lonW, t.latN],
			passoGraus: [t.dLon, t.dLat],
			largura: a,
			altura: e,
			celulaM: t.passo,
			rle: r.join("/")
		};
	}
	const e = (t) => 8 === t ? 1 : t << 1, r = (t) => 1 === t ? 8 : t >> 1, s = 180 / (6371008.8 * Math.PI);
	function i(t, o, n, a = null) {
		if (a) {
			const e = function(t, o, n, a = 1 / 0) {
				let e = 0;
				for (let r = 0; r <= n; r++) {
					const s = (r - 1) * o, i = r * o, l = r > 0, c = r < n;
					for (let n = 0; n <= o; n++) {
						const a = l && n > 0 ? t[s + n - 1] : 0, r = l && n < o ? t[s + n] : 0, u = c && n > 0 ? t[i + n - 1] : 0, f = c && n < o ? t[i + n] : 0, h = a + r + u + f;
						1 === h || 3 === h ? e += 1 : 2 === h && a === f && (e += 2);
					}
					if (e > a) return e;
				}
				return e;
			}(t, o, n, a.vertices);
			if (e > a.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
			if (a.vertices -= e, a.soContar) return [];
		}
		const s = o + 1, i = new Uint8Array(s * (n + 1)), l = (a, e) => a >= 0 && e >= 0 && a < o && e < n && 1 === t[e * o + a];
		for (let e = 0; e < n; e++) for (let n = 0; n < o; n++) t[e * o + n] && (l(n, e - 1) || (i[e * s + n] |= 1), l(n + 1, e) || (i[e * s + n + 1] |= 2), l(n, e + 1) || (i[(e + 1) * s + n + 1] |= 4), l(n - 1, e) || (i[(e + 1) * s + n] |= 8));
		const c = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, u = (t, n) => {
			const a = t % s, e = (t - a) / s;
			return 1 === n ? e * o + a : 2 === n ? e * o + a - 1 : 4 === n ? (e - 1) * o + a - 1 : (e - 1) * o + a;
		}, f = function(t, o, n) {
			const a = new Int32Array(o * n).fill(-1), e = (t) => {
				for (; a[t] !== t;) a[t] = a[a[t]], t = a[t];
				return t;
			};
			for (let r = 0; r < n; r++) for (let n = 0; n < o; n++) {
				const s = r * o + n;
				if (t[s] && (a[s] = s, n > 0 && t[s - 1] && (a[e(s)] = e(s - 1)), r > 0 && t[s - o])) {
					const t = e(s), n = e(s - o);
					t !== n && (a[t] = n);
				}
			}
			return e;
		}(t, o, n), h = /* @__PURE__ */ new Map();
		for (let d = 0; d < i.length; d++) for (; i[d];) {
			const t = i[d] & -i[d], o = [d];
			let n = d, a = t, l = 0;
			for (;;) {
				i[n] &= ~a;
				const u = n + c(a), f = n % s, h = u % s;
				l += f * ((u - h) / s) - h * ((n - f) / s);
				let M = 0, m = !1;
				for (const o of [
					e(a),
					a,
					r(a)
				]) {
					if (u === d && o === t) {
						m = !0;
						break;
					}
					if (i[u] & o) {
						M = o;
						break;
					}
				}
				if (m) {
					o.push(d);
					break;
				}
				if (!M) throw new Error("anel aberto na poligonização");
				M !== a && o.push(u), n = u, a = M;
			}
			const M = f(u(d, t));
			let m = h.get(M);
			m || (m = {
				externo: null,
				furos: []
			}, h.set(M, m)), l > 0 ? m.externo = o : m.furos.push(o);
		}
		const M = (t) => t.map((t) => {
			const o = t % s;
			return [o, (t - o) / s];
		}), m = [];
		for (const e of h.values()) {
			if (!e.externo) throw new Error("componente sem anel externo");
			m.push([M(e.externo), ...e.furos.map(M)]);
		}
		return m;
	}
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * s / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * s)
	});
	const l = Object.freeze([
		0,
		25,
		50,
		100,
		200,
		500
	]), c = Object.freeze([
		"visivel",
		"morto",
		"altura"
	]);
	function u(t) {
		let o = 0;
		for (; o < l.length && t > l[o];) o++;
		return o;
	}
	function f(t, o) {
		return 1 + 7 * Math.min(t, 3) + o;
	}
	function h(t) {
		return c.includes(t) ? t : "visivel";
	}
	function M(t, o) {
		const n = function(t) {
			return 0 === t || 255 === t ? -1 : Math.floor((t - 1) / 7);
		}(t);
		return n < 0 ? 0 : "altura" === o ? 5 + function(t) {
			return 0 === t || 255 === t ? -1 : (t - 1) % 7;
		}(t) : 0 === n ? 4 : "morto" === o ? 0 : n;
	}
	Object.freeze({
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
	const m = 6371e3;
	function d(t, o = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - o) / 12742e3;
	}
	const g = Math.PI / 180, p = 180 / Math.PI, b = 2 * Math.PI;
	function N(t, o) {
		if ("setor" !== t.forma) return !0;
		let n = o * p - t.rumo;
		return n = (n % 360 + 540) % 360 - 180, Math.abs(n) <= t.abertura / 2;
	}
	function v(t, o, n, a, e) {
		if (!Number.isFinite(a)) return NaN;
		if (!(n > 1e-6)) return 0;
		const { sinD: r, cosD: s, queda: i, dist: l } = t.linha, c = t.leituras + 1, u = Math.min(t.leituras, Math.ceil(n / t.leituraM) - 1), f = Math.max(t.leituraM, n * t.dTheta), h = Math.max(1, Math.min(u, Math.ceil((n - f) / t.leituraM))), M = o / t.dTheta, m = Math.floor(M), b = M - m, N = (m % t.nRaios + t.nRaios) % t.nRaios, v = (N + 1) % t.nRaios, w = t.barreira[N * c + h], y = t.barreira[v * c + h];
		let A;
		if (A = Number.isNaN(w) ? y : Number.isNaN(y) ? w : w === -1 / 0 || y === -1 / 0 ? Math.max(w, y) : w + (y - w) * b, Number.isNaN(A)) return NaN;
		const x = t.lat * g, F = Math.sin(x), O = Math.cos(x), z = Math.sin(o), L = Math.cos(o);
		for (let d = h; d <= u; d++) {
			const o = F * s[d] + O * r[d] * L, n = e(Math.asin(o) * p, t.lon + Math.atan2(z * r[d] * O, s[d] - F * o) * p);
			if (!Number.isFinite(n)) continue;
			const a = (n - i[d] - t.zo) / l[d];
			a > A && (A = a);
		}
		const { k: j } = t, P = t.zo + n * A - (a - d(n, j));
		return P > 0 ? P : 0;
	}
	const w = (t) => `${t.z}/${t.x}/${t.y}`;
	function y(n, e = () => {}) {
		const { observadores: r, alturaAlvo: s, zoom: l, passo: c, tiles: w, cotasDosObservadores: y = null } = n, A = h(n.modo), x = function(n, a) {
			if (!a.length) return () => NaN;
			let e = 1 / 0, r = 1 / 0, s = -1 / 0, i = -1 / 0;
			for (const t of a) e = Math.min(e, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), i = Math.max(i, t.y);
			const l = s - e + 1, c = new Array(l * (i - r + 1)).fill(null);
			for (const t of a) c[(t.y - r) * l + (t.x - e)] = t;
			const u = a[0].largura, f = (t, o) => t < e || t > s || o < r || o > i ? null : c[(o - r) * l + (t - e)];
			return (a, e) => {
				const r = function(t, o, n, a) {
					const e = 2 ** n, r = Math.max(-85.051129, Math.min(85.051129, o)), s = (function(t) {
						const o = t + 180;
						if (o >= 0 && o < 360) {
							const t = o + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * e, i = Math.sin(r * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * e, c = Math.min(e - 1, Math.max(0, Math.floor(s))), u = Math.min(e - 1, Math.max(0, Math.floor(l))), f = (t) => Math.min(a, Math.max(0, t * a));
					return {
						z: n,
						x: c,
						y: u,
						px: f(s - c),
						py: f(l - u)
					};
				}(e, a, n, u), s = f(r.x, r.y);
				return s ? function(n, a, e, r, s, i, l) {
					const c = r - .5, u = s - .5;
					if (c >= 0 && u >= 0 && c <= n.largura - 1 && u <= n.altura - 1) return t(n, r, s);
					const f = Math.floor(c), h = Math.floor(u), M = o(l, i, a, e, f, h), m = o(l, i, a, e, f + 1, h), d = o(l, i, a, e, f, h + 1), g = o(l, i, a, e, f + 1, h + 1);
					if (!(M >= -1 / 0 && m >= -1 / 0 && d >= -1 / 0 && g >= -1 / 0)) return t(n, r, s);
					const p = c - f, b = u - h;
					return (M * (1 - p) + m * p) * (1 - b) + (d * (1 - p) + g * p) * b;
				}(s, r.x, r.y, r.px, r.py, u, f) : NaN;
			};
		}(l, w), F = function(t, o, n) {
			const a = o?.[0]?.largura;
			return Number.isFinite(t) && a > 0 && n?.length ? (e = t, r = n.reduce((t, o) => t + o.lat, 0) / n.length, s = a, 40075016.686 * Math.cos(r * Math.PI / 180) / (s * 2 ** e)) : NaN;
			var e, r, s;
		}(l, w, r), { grade: O, valores: z, resumo: L, semTerrenoNoObservador: j } = function(t, o, { alturaAlvo: n, passo: a, leitura: e, k: r = .14285714285714285, teto: s = 4e6, cotasDosObservadores: i = null, aoProgredir: l = null, contagemLarga: c = !1 }) {
			const h = function(t, o, n = 4e6) {
				const { oeste: a, sul: e, leste: r, norte: s } = function(t) {
					let o = -90, n = 90, a = 180, e = -180;
					for (const r of t) {
						const t = r.alcance / m * p, s = t / Math.cos(r.lat * g);
						o = Math.max(o, r.lat + t), n = Math.min(n, r.lat - t), a = Math.min(a, r.lng - s), e = Math.max(e, r.lng + s);
					}
					return {
						oeste: a,
						sul: n,
						leste: e,
						norte: o
					};
				}(t), i = Math.cos((s + e) / 2 * g), l = (t) => {
					const o = t / m * p, n = o / i;
					return {
						dLat: o,
						dLon: n,
						w: Math.max(1, Math.ceil((r - a) / n)),
						h: Math.max(1, Math.ceil((s - e) / o))
					};
				};
				let c = o, u = l(c), f = !1;
				return u.w * u.h > n && (c *= 1.001 * Math.sqrt(u.w * u.h / n), u = l(c), f = !0), {
					lonW: a,
					latN: s,
					dLon: u.dLon,
					dLat: u.dLat,
					w: u.w,
					h: u.h,
					passo: c,
					engrossou: f
				};
			}(t, a, s), { lonW: M, latN: w, dLon: y, dLat: A, w: x, h: F } = h, O = x * F, z = c ? new Uint16Array(O) : new Uint8Array(O), L = c ? 65535 : 255, j = c ? new Uint16Array(O) : null, P = new Float32Array(O).fill(1 / 0), I = [], T = [];
			t.forEach((a, s) => {
				const c = function(t, o, { passo: n, leitura: a = n, k: e = .14285714285714285, ateAmostra: r = null, cotaDoObservador: s = NaN, guardarBarreira: i = !1 }) {
					if (!(n > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
					const l = Number.isFinite(s) ? s : o(t.lat, t.lng);
					if (!Number.isFinite(l)) return null;
					const c = l + t.alturaOlho, u = t.alcance, { nAmostras: f, nRaios: h, dTheta: M } = function(t, o) {
						const n = Math.max(1, Math.floor(t / o)), a = Math.max(360, Math.ceil(b / (o / t)));
						return {
							nAmostras: n,
							nRaios: a,
							dTheta: b / a
						};
					}(u, n), N = f + 1, v = new Float32Array(h * N).fill(NaN), w = Number.isFinite(a) && a > 0 ? Math.max(1, Math.ceil(n / a)) : 1, y = f * w, A = y + 1, x = i ? new Float32Array(h * A).fill(NaN) : null, F = new Float64Array(y + 1), O = new Float64Array(y + 1), z = new Float64Array(y + 1), L = new Float64Array(y + 1);
					for (let g = 1; g <= y; g++) {
						const t = g * n / w, o = t / m;
						L[g] = t, F[g] = Math.sin(o), O[g] = Math.cos(o), z[g] = d(t, e);
					}
					const j = t.lat * g, P = Math.sin(j), I = Math.cos(j);
					let T = 0, k = h - 1;
					if ("setor" === t.forma) {
						const o = (t.rumo - t.abertura / 2) * g, n = (t.rumo + t.abertura / 2) * g;
						T = Math.floor(o / M) - 1, k = Math.ceil(n / M) + 1;
					}
					for (let m = T; m <= k; m++) {
						const n = (m % h + h) % h;
						if (r && !(r[n] >= 0)) continue;
						const a = r ? Math.min(f, r[n]) * w : y, e = n * M, s = Math.sin(e), i = Math.cos(e), l = n * N, u = n * A;
						v[l] = 0;
						let d = -1 / 0;
						x && (x[u] = d);
						for (let r = 1; r <= a; r++) {
							x && (x[u + r] = d);
							const n = P * O[r] + I * F[r] * i, a = o(Math.asin(n) * p, t.lng + Math.atan2(s * F[r] * I, O[r] - P * n) * p);
							if (!Number.isFinite(a)) continue;
							const e = L[r], f = a - z[r];
							if (r % w === 0) {
								const t = c + e * d - f;
								v[l + r / w] = t > 0 ? t : 0;
							}
							const h = (f - c) / e;
							h > d && (d = h);
						}
					}
					return {
						lat: t.lat,
						lon: t.lng,
						zo: c,
						passo: n,
						alcance: u,
						nRaios: h,
						nAmostras: f,
						dTheta: M,
						leituras: y,
						hMin: v,
						...x ? {
							barreira: x,
							leituraM: n / w,
							k: e,
							linha: {
								sinD: F,
								cosD: O,
								queda: z,
								dist: L
							}
						} : {}
					};
				}(a, o, {
					passo: h.passo,
					leitura: Math.min(h.passo, e ?? h.passo),
					k: r,
					cotaDoObservador: i?.[s],
					guardarBarreira: !0
				});
				if (!c) return T.push(s), I.push(null), void (l && l((s + 1) / t.length));
				const u = c.lat * g, f = Math.sin(u), O = Math.cos(u), k = Math.sin(c.alcance / 12742e3) ** 2, D = c.alcance / m * p, R = D / Math.cos(u), U = Math.max(0, Math.floor((w - (c.lat + D)) / A)), E = Math.min(F - 1, Math.ceil((w - (c.lat - D)) / A)), q = Math.max(0, Math.floor((c.lon - R - M) / y)), W = Math.min(x - 1, Math.ceil((c.lon + R - M) / y)), B = W - q + 1, C = new Float64Array(B), S = new Float64Array(B), $ = new Float64Array(B);
				for (let t = q; t <= W; t++) {
					const o = (M + (t + .5) * y - c.lon) * g;
					C[t - q] = Math.sin(o / 2) ** 2, S[t - q] = Math.sin(o), $[t - q] = Math.cos(o);
				}
				const V = c.nAmostras + 1;
				let G = 0, _ = 0;
				for (let t = U; t <= E; t++) {
					const e = (w - (t + .5) * A) * g, r = Math.sin(e), s = Math.cos(e), i = Math.sin((e - u) / 2) ** 2, l = O * s;
					for (let u = q; u <= W; u++) {
						const h = u - q, m = i + l * C[h];
						if (m > k) continue;
						let d = Math.atan2(S[h] * s, O * r - f * s * $[h]);
						if (d < 0 && (d += b), !N(a, d)) continue;
						const g = 12742e3 * Math.asin(Math.sqrt(m)), w = t * x + u;
						let A;
						if (c.barreira) A = v(c, d, g, o(e * p, M + (u + .5) * y), o);
						else {
							const t = Math.min(c.nAmostras, Math.round(g / c.passo));
							let o = Math.round(d / c.dTheta);
							o >= c.nRaios && (o -= c.nRaios), A = c.hMin[o * V + t];
						}
						A >= 0 ? (G++, j && j[w] < L && j[w]++, P[w] <= A || (P[w] = A), n >= A && (_++, z[w] < L && z[w]++)) : P[w] === 1 / 0 && (P[w] = NaN);
					}
				}
				I.push(G > 0 ? Math.round(1e3 * _ / G) / 10 : null), l && l((s + 1) / t.length);
			});
			const k = new Uint8Array(O);
			let D = 0, R = 0, U = 0;
			for (let m = 0; m < O; m++) {
				const t = P[m];
				t !== 1 / 0 ? Number.isNaN(t) ? (k[m] = 255, U++) : (D++, z[m] > 0 && R++, k[m] = f(z[m], u(t))) : k[m] = 0;
			}
			return {
				grade: h,
				valores: k,
				resumo: {
					vistoPct: D > 0 ? Math.round(1e3 * R / D) / 10 : 0,
					vistoPorObservador: I,
					celulaM: Math.round(10 * h.passo) / 10,
					semTerreno: U > 0,
					engrossou: h.engrossou
				},
				semTerrenoNoObservador: T,
				...c ? {
					contagem: z,
					alcancadas: j
				} : {}
			};
		}(r, x, {
			alturaAlvo: s,
			passo: c,
			leitura: (P = F, Number.isFinite(P) && P > 0 ? P / 2 : NaN),
			cotasDosObservadores: y,
			aoProgredir: e
		});
		var P;
		Number.isFinite(F) && (L.relevoM = Math.round(10 * F) / 10);
		let I = null;
		try {
			I = function(t) {
				let o = 1, n = 0;
				for (const { coordinates: i } of t) {
					o += 2;
					for (const t of i) {
						o += 1 + t.length;
						for (const o of t) n += 2 * o.length;
					}
				}
				const a = new Uint32Array(o), e = new Float64Array(n);
				let r = 0, s = 0;
				a[r++] = t.length;
				for (const { classe: i, coordinates: l } of t) {
					a[r++] = i, a[r++] = l.length;
					for (const t of l) {
						a[r++] = t.length;
						for (const o of t) {
							a[r++] = o.length;
							for (const [t, n] of o) e[s++] = t, e[s++] = n;
						}
					}
				}
				return {
					estrutura: a,
					xy: e
				};
			}(function(t, o, n, a = null) {
				const e = h(n), { w: r, h: s, lonW: l, latN: c, dLon: u, dLat: f } = t, m = /* @__PURE__ */ new Uint8Array(256);
				for (let i = 0; i < 256; i++) m[i] = M(i, e);
				const d = new Uint8Array(r * s), g = (t) => Math.round(1e6 * t) / 1e6, p = [];
				for (const b of function(t, o) {
					const n = h(o), a = /* @__PURE__ */ new Uint8Array(12), e = (/* @__PURE__ */ new Int8Array(256)).fill(-1);
					for (let s = 0; s < t.length; s++) {
						const o = t[s];
						let r = e[o];
						r < 0 && (r = M(o, n), e[o] = r), r > 0 && (a[r] = 1);
					}
					const r = [];
					for (let s = 1; s <= 11; s++) a[s] && r.push(s);
					return r;
				}(o, e)) {
					for (let t = 0; t < o.length; t++) d[t] = m[o[t]] === b ? 1 : 0;
					p.push({
						classe: b,
						coordinates: i(d, r, s, a).map((t) => t.map((t) => t.map(([t, o]) => [g(l + t * u), g(c - o * f)])))
					});
				}
				return p;
			}(O, z, A));
		} catch (T) {}
		return {
			grade: a(O, z),
			resumo: L,
			modo: A,
			semTerrenoNoObservador: j,
			poligonos: I
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		const t = /* @__PURE__ */ new Map();
		self.onmessage = ({ data: o }) => {
			const n = o?.id ?? null;
			try {
				for (const n of o.tiles ?? []) t.set(w(n), n);
				const e = (o.chaves ?? []).map((o) => t.get(o)).filter(Boolean), r = y({
					...o,
					tiles: e
				}, (t) => self.postMessage({
					tipo: "progresso",
					id: n,
					fracao: t
				}));
				self.postMessage({
					tipo: "pronto",
					id: n,
					...r
				}, r.poligonos ? [(a = r.poligonos).estrutura.buffer, a.xy.buffer] : []);
			} catch (e) {
				self.postMessage({
					tipo: "erro",
					id: n,
					mensagem: e?.message ?? String(e)
				});
			}
			var a;
		};
	}
})();
