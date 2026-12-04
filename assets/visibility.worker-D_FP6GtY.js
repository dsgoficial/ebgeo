(function() {
	function t(t, o, n) {
		const { largura: e, altura: a, cotas: r } = t, s = Math.max(0, Math.min(e - 1, o - .5)), i = Math.max(0, Math.min(a - 1, n - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(e - 1, l + 1), f = Math.min(a - 1, c + 1), h = s - l, M = i - c;
		return (r[c * e + l] * (1 - h) + r[c * e + u] * h) * (1 - M) + (r[f * e + l] * (1 - h) + r[f * e + u] * h) * M;
	}
	function o(t, o, n, e, a, r) {
		let s = 0, i = 0;
		a < 0 ? (s = -1, a += o) : a >= o && (s = 1, a -= o), r < 0 ? (i = -1, r += o) : r >= o && (i = 1, r -= o);
		const l = t(n + s, e + i);
		return l && l.largura === o && l.altura === o ? l.cotas[r * o + a] : void 0;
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
	function e(t, o) {
		const { w: e, h: a } = t, r = new Array(a);
		for (let s = 0; s < a; s++) {
			const t = s * e;
			if (s > 0) {
				let n = !0;
				for (let a = 0; a < e; a++) if (o[t + a] !== o[t - e + a]) {
					n = !1;
					break;
				}
				if (n) {
					r[s] = "";
					continue;
				}
			}
			let a = "", i = 0;
			for (; i < e;) {
				const r = o[t + i];
				let s = 1;
				for (; i + s < e && o[t + i + s] === r;) s++;
				a += (s > 1 ? s.toString(36) : "") + n(r), i += s;
			}
			r[s] = a;
		}
		return {
			origem: [t.lonW, t.latN],
			passoGraus: [t.dLon, t.dLat],
			largura: e,
			altura: a,
			celulaM: t.passo,
			rle: r.join("/")
		};
	}
	const a = (t) => 8 === t ? 1 : t << 1, r = (t) => 1 === t ? 8 : t >> 1, s = 180 / (6371008.8 * Math.PI);
	function i(t, o, n, e = null) {
		if (e) {
			const a = function(t, o, n, e = 1 / 0) {
				let a = 0;
				for (let r = 0; r <= n; r++) {
					const s = (r - 1) * o, i = r * o, l = r > 0, c = r < n;
					for (let n = 0; n <= o; n++) {
						const e = l && n > 0 ? t[s + n - 1] : 0, r = l && n < o ? t[s + n] : 0, u = c && n > 0 ? t[i + n - 1] : 0, f = c && n < o ? t[i + n] : 0, h = e + r + u + f;
						1 === h || 3 === h ? a += 1 : 2 === h && e === f && (a += 2);
					}
					if (a > e) return a;
				}
				return a;
			}(t, o, n, e.vertices);
			if (a > e.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
			if (e.vertices -= a, e.soContar) return [];
		}
		const s = o + 1, i = new Uint8Array(s * (n + 1)), l = (e, a) => e >= 0 && a >= 0 && e < o && a < n && 1 === t[a * o + e];
		for (let a = 0; a < n; a++) for (let n = 0; n < o; n++) t[a * o + n] && (l(n, a - 1) || (i[a * s + n] |= 1), l(n + 1, a) || (i[a * s + n + 1] |= 2), l(n, a + 1) || (i[(a + 1) * s + n + 1] |= 4), l(n - 1, a) || (i[(a + 1) * s + n] |= 8));
		const c = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, u = (t, n) => {
			const e = t % s, a = (t - e) / s;
			return 1 === n ? a * o + e : 2 === n ? a * o + e - 1 : 4 === n ? (a - 1) * o + e - 1 : (a - 1) * o + e;
		}, f = function(t, o, n) {
			const e = new Int32Array(o * n).fill(-1), a = (t) => {
				for (; e[t] !== t;) e[t] = e[e[t]], t = e[t];
				return t;
			};
			for (let r = 0; r < n; r++) for (let n = 0; n < o; n++) {
				const s = r * o + n;
				if (t[s] && (e[s] = s, n > 0 && t[s - 1] && (e[a(s)] = a(s - 1)), r > 0 && t[s - o])) {
					const t = a(s), n = a(s - o);
					t !== n && (e[t] = n);
				}
			}
			return a;
		}(t, o, n), h = /* @__PURE__ */ new Map();
		for (let d = 0; d < i.length; d++) for (; i[d];) {
			const t = i[d] & -i[d], o = [d];
			let n = d, e = t, l = 0;
			for (;;) {
				i[n] &= ~e;
				const u = n + c(e), f = n % s, h = u % s;
				l += f * ((u - h) / s) - h * ((n - f) / s);
				let M = 0, m = !1;
				for (const o of [
					a(e),
					e,
					r(e)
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
				M !== e && o.push(u), n = u, e = M;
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
		for (const a of h.values()) {
			if (!a.externo) throw new Error("componente sem anel externo");
			m.push([M(a.externo), ...a.furos.map(M)]);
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
	function v(t, o, n, e, a) {
		if (!Number.isFinite(e)) return NaN;
		if (!(n > 1e-6)) return 0;
		const { sinD: r, cosD: s, queda: i, dist: l } = t.linha, c = t.leituras + 1, u = Math.min(t.leituras, Math.ceil(n / t.leituraM) - 1), f = Math.max(t.leituraM, n * t.dTheta), h = Math.max(1, Math.min(u, Math.ceil((n - f) / t.leituraM))), M = o / t.dTheta, m = Math.floor(M), b = M - m, N = (m % t.nRaios + t.nRaios) % t.nRaios, v = (N + 1) % t.nRaios, w = t.barreira[N * c + h], y = t.barreira[v * c + h];
		let x;
		if (x = Number.isNaN(w) ? y : Number.isNaN(y) ? w : w === -1 / 0 || y === -1 / 0 ? Math.max(w, y) : w + (y - w) * b, Number.isNaN(x)) return NaN;
		const A = t.lat * g, F = Math.sin(A), O = Math.cos(A), z = Math.sin(o), j = Math.cos(o);
		for (let d = h; d <= u; d++) {
			const o = F * s[d] + O * r[d] * j, n = a(Math.asin(o) * p, t.lon + Math.atan2(z * r[d] * O, s[d] - F * o) * p);
			if (!Number.isFinite(n)) continue;
			const e = (n - i[d] - t.zo) / l[d];
			e > x && (x = e);
		}
		const { k: L } = t, P = t.zo + n * x - (e - d(n, L));
		return P > 0 ? P : 0;
	}
	const w = (t) => `${t.z}/${t.x}/${t.y}`;
	function y(n, a = () => {}) {
		const { observadores: r, alturaAlvo: s, zoom: l, passo: c, tiles: w, cotasDosObservadores: y = null } = n, x = h(n.modo), A = function(n, e) {
			if (!e.length) return () => NaN;
			let a = 1 / 0, r = 1 / 0, s = -1 / 0, i = -1 / 0;
			for (const t of e) a = Math.min(a, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), i = Math.max(i, t.y);
			const l = s - a + 1, c = new Array(l * (i - r + 1)).fill(null);
			for (const t of e) c[(t.y - r) * l + (t.x - a)] = t;
			const u = e[0].largura, f = (t, o) => t < a || t > s || o < r || o > i ? null : c[(o - r) * l + (t - a)];
			return (e, a) => {
				const r = function(t, o, n, e) {
					const a = 2 ** n, r = Math.max(-85.051129, Math.min(85.051129, o)), s = (function(t) {
						const o = t + 180;
						if (o >= 0 && o < 360) {
							const t = o + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * a, i = Math.sin(r * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * a, c = Math.min(a - 1, Math.max(0, Math.floor(s))), u = Math.min(a - 1, Math.max(0, Math.floor(l))), f = (t) => Math.min(e, Math.max(0, t * e));
					return {
						z: n,
						x: c,
						y: u,
						px: f(s - c),
						py: f(l - u)
					};
				}(a, e, n, u), s = f(r.x, r.y);
				return s ? function(n, e, a, r, s, i, l) {
					const c = r - .5, u = s - .5;
					if (c >= 0 && u >= 0 && c <= n.largura - 1 && u <= n.altura - 1) return t(n, r, s);
					const f = Math.floor(c), h = Math.floor(u), M = o(l, i, e, a, f, h), m = o(l, i, e, a, f + 1, h), d = o(l, i, e, a, f, h + 1), g = o(l, i, e, a, f + 1, h + 1);
					if (!(M >= -1 / 0 && m >= -1 / 0 && d >= -1 / 0 && g >= -1 / 0)) return t(n, r, s);
					const p = c - f, b = u - h;
					return (M * (1 - p) + m * p) * (1 - b) + (d * (1 - p) + g * p) * b;
				}(s, r.x, r.y, r.px, r.py, u, f) : NaN;
			};
		}(l, w), F = function(t, o, n) {
			const e = o?.[0]?.largura;
			return Number.isFinite(t) && e > 0 && n?.length ? (a = t, r = n.reduce((t, o) => t + o.lat, 0) / n.length, s = e, 40075016.686 * Math.cos(r * Math.PI / 180) / (s * 2 ** a)) : NaN;
			var a, r, s;
		}(l, w, r), { grade: O, valores: z, resumo: j, semTerrenoNoObservador: L } = function(t, o, { alturaAlvo: n, passo: e, leitura: a, k: r = .14285714285714285, teto: s = 4e6, cotasDosObservadores: i = null, aoProgredir: l = null }) {
			const c = function(t, o, n = 4e6) {
				const { oeste: e, sul: a, leste: r, norte: s } = function(t) {
					let o = -90, n = 90, e = 180, a = -180;
					for (const r of t) {
						const t = r.alcance / m * p, s = t / Math.cos(r.lat * g);
						o = Math.max(o, r.lat + t), n = Math.min(n, r.lat - t), e = Math.min(e, r.lng - s), a = Math.max(a, r.lng + s);
					}
					return {
						oeste: e,
						sul: n,
						leste: a,
						norte: o
					};
				}(t), i = Math.cos((s + a) / 2 * g), l = (t) => {
					const o = t / m * p, n = o / i;
					return {
						dLat: o,
						dLon: n,
						w: Math.max(1, Math.ceil((r - e) / n)),
						h: Math.max(1, Math.ceil((s - a) / o))
					};
				};
				let c = o, u = l(c), f = !1;
				return u.w * u.h > n && (c *= 1.001 * Math.sqrt(u.w * u.h / n), u = l(c), f = !0), {
					lonW: e,
					latN: s,
					dLon: u.dLon,
					dLat: u.dLat,
					w: u.w,
					h: u.h,
					passo: c,
					engrossou: f
				};
			}(t, e, s), { lonW: h, latN: M, dLon: w, dLat: y, w: x, h: A } = c, F = x * A, O = new Uint8Array(F), z = new Float32Array(F).fill(1 / 0), j = [], L = [];
			t.forEach((e, s) => {
				const u = function(t, o, { passo: n, leitura: e = n, k: a = .14285714285714285, ateAmostra: r = null, cotaDoObservador: s = NaN, guardarBarreira: i = !1 }) {
					if (!(n > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
					const l = Number.isFinite(s) ? s : o(t.lat, t.lng);
					if (!Number.isFinite(l)) return null;
					const c = l + t.alturaOlho, u = t.alcance, { nAmostras: f, nRaios: h, dTheta: M } = function(t, o) {
						const n = Math.max(1, Math.floor(t / o)), e = Math.max(360, Math.ceil(b / (o / t)));
						return {
							nAmostras: n,
							nRaios: e,
							dTheta: b / e
						};
					}(u, n), N = f + 1, v = new Float32Array(h * N).fill(NaN), w = Number.isFinite(e) && e > 0 ? Math.max(1, Math.ceil(n / e)) : 1, y = f * w, x = y + 1, A = i ? new Float32Array(h * x).fill(NaN) : null, F = new Float64Array(y + 1), O = new Float64Array(y + 1), z = new Float64Array(y + 1), j = new Float64Array(y + 1);
					for (let g = 1; g <= y; g++) {
						const t = g * n / w, o = t / m;
						j[g] = t, F[g] = Math.sin(o), O[g] = Math.cos(o), z[g] = d(t, a);
					}
					const L = t.lat * g, P = Math.sin(L), I = Math.cos(L);
					let T = 0, k = h - 1;
					if ("setor" === t.forma) {
						const o = (t.rumo - t.abertura / 2) * g, n = (t.rumo + t.abertura / 2) * g;
						T = Math.floor(o / M) - 1, k = Math.ceil(n / M) + 1;
					}
					for (let m = T; m <= k; m++) {
						const n = (m % h + h) % h;
						if (r && !(r[n] >= 0)) continue;
						const e = r ? Math.min(f, r[n]) * w : y, a = n * M, s = Math.sin(a), i = Math.cos(a), l = n * N, u = n * x;
						v[l] = 0;
						let d = -1 / 0;
						A && (A[u] = d);
						for (let r = 1; r <= e; r++) {
							A && (A[u + r] = d);
							const n = P * O[r] + I * F[r] * i, e = o(Math.asin(n) * p, t.lng + Math.atan2(s * F[r] * I, O[r] - P * n) * p);
							if (!Number.isFinite(e)) continue;
							const a = j[r], f = e - z[r];
							if (r % w === 0) {
								const t = c + a * d - f;
								v[l + r / w] = t > 0 ? t : 0;
							}
							const h = (f - c) / a;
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
						...A ? {
							barreira: A,
							leituraM: n / w,
							k: a,
							linha: {
								sinD: F,
								cosD: O,
								queda: z,
								dist: j
							}
						} : {}
					};
				}(e, o, {
					passo: c.passo,
					leitura: Math.min(c.passo, a ?? c.passo),
					k: r,
					cotaDoObservador: i?.[s],
					guardarBarreira: !0
				});
				if (!u) return L.push(s), j.push(null), void (l && l((s + 1) / t.length));
				const f = u.lat * g, F = Math.sin(f), P = Math.cos(f), I = Math.sin(u.alcance / 12742e3) ** 2, T = u.alcance / m * p, k = T / Math.cos(f), D = Math.max(0, Math.floor((M - (u.lat + T)) / y)), R = Math.min(A - 1, Math.ceil((M - (u.lat - T)) / y)), U = Math.max(0, Math.floor((u.lon - k - h) / w)), E = Math.min(x - 1, Math.ceil((u.lon + k - h) / w)), q = E - U + 1, W = new Float64Array(q), B = new Float64Array(q), C = new Float64Array(q);
				for (let t = U; t <= E; t++) {
					const o = (h + (t + .5) * w - u.lon) * g;
					W[t - U] = Math.sin(o / 2) ** 2, B[t - U] = Math.sin(o), C[t - U] = Math.cos(o);
				}
				const S = u.nAmostras + 1;
				let $ = 0, V = 0;
				for (let t = D; t <= R; t++) {
					const a = (M - (t + .5) * y) * g, r = Math.sin(a), s = Math.cos(a), i = Math.sin((a - f) / 2) ** 2, l = P * s;
					for (let c = U; c <= E; c++) {
						const f = c - U, M = i + l * W[f];
						if (M > I) continue;
						let m = Math.atan2(B[f] * s, P * r - F * s * C[f]);
						if (m < 0 && (m += b), !N(e, m)) continue;
						const d = 12742e3 * Math.asin(Math.sqrt(M)), g = t * x + c;
						let y;
						if (u.barreira) y = v(u, m, d, o(a * p, h + (c + .5) * w), o);
						else {
							const t = Math.min(u.nAmostras, Math.round(d / u.passo));
							let o = Math.round(m / u.dTheta);
							o >= u.nRaios && (o -= u.nRaios), y = u.hMin[o * S + t];
						}
						y >= 0 ? ($++, z[g] <= y || (z[g] = y), n >= y && (V++, O[g] < 255 && O[g]++)) : z[g] === 1 / 0 && (z[g] = NaN);
					}
				}
				j.push($ > 0 ? Math.round(1e3 * V / $) / 10 : null), l && l((s + 1) / t.length);
			});
			const P = new Uint8Array(F);
			let I = 0, T = 0, k = 0;
			for (let m = 0; m < F; m++) {
				const t = z[m];
				t !== 1 / 0 ? Number.isNaN(t) ? (P[m] = 255, k++) : (I++, O[m] > 0 && T++, P[m] = f(O[m], u(t))) : P[m] = 0;
			}
			return {
				grade: c,
				valores: P,
				resumo: {
					vistoPct: I > 0 ? Math.round(1e3 * T / I) / 10 : 0,
					vistoPorObservador: j,
					celulaM: Math.round(10 * c.passo) / 10,
					semTerreno: k > 0,
					engrossou: c.engrossou
				},
				semTerrenoNoObservador: L
			};
		}(r, A, {
			alturaAlvo: s,
			passo: c,
			leitura: (P = F, Number.isFinite(P) && P > 0 ? P / 2 : NaN),
			cotasDosObservadores: y,
			aoProgredir: a
		});
		var P;
		Number.isFinite(F) && (j.relevoM = Math.round(10 * F) / 10);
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
				const e = new Uint32Array(o), a = new Float64Array(n);
				let r = 0, s = 0;
				e[r++] = t.length;
				for (const { classe: i, coordinates: l } of t) {
					e[r++] = i, e[r++] = l.length;
					for (const t of l) {
						e[r++] = t.length;
						for (const o of t) {
							e[r++] = o.length;
							for (const [t, n] of o) a[s++] = t, a[s++] = n;
						}
					}
				}
				return {
					estrutura: e,
					xy: a
				};
			}(function(t, o, n, e = null) {
				const a = h(n), { w: r, h: s, lonW: l, latN: c, dLon: u, dLat: f } = t, m = /* @__PURE__ */ new Uint8Array(256);
				for (let i = 0; i < 256; i++) m[i] = M(i, a);
				const d = new Uint8Array(r * s), g = (t) => Math.round(1e6 * t) / 1e6, p = [];
				for (const b of function(t, o) {
					const n = h(o), e = /* @__PURE__ */ new Uint8Array(12), a = (/* @__PURE__ */ new Int8Array(256)).fill(-1);
					for (let s = 0; s < t.length; s++) {
						const o = t[s];
						let r = a[o];
						r < 0 && (r = M(o, n), a[o] = r), r > 0 && (e[r] = 1);
					}
					const r = [];
					for (let s = 1; s <= 11; s++) e[s] && r.push(s);
					return r;
				}(o, a)) {
					for (let t = 0; t < o.length; t++) d[t] = m[o[t]] === b ? 1 : 0;
					p.push({
						classe: b,
						coordinates: i(d, r, s, e).map((t) => t.map((t) => t.map(([t, o]) => [g(l + t * u), g(c - o * f)])))
					});
				}
				return p;
			}(O, z, x));
		} catch (T) {}
		return {
			grade: e(O, z),
			resumo: j,
			modo: x,
			semTerrenoNoObservador: L,
			poligonos: I
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		const t = /* @__PURE__ */ new Map();
		self.onmessage = ({ data: o }) => {
			const n = o?.id ?? null;
			try {
				for (const n of o.tiles ?? []) t.set(w(n), n);
				const a = (o.chaves ?? []).map((o) => t.get(o)).filter(Boolean), r = y({
					...o,
					tiles: a
				}, (t) => self.postMessage({
					tipo: "progresso",
					id: n,
					fracao: t
				}));
				self.postMessage({
					tipo: "pronto",
					id: n,
					...r
				}, r.poligonos ? [(e = r.poligonos).estrutura.buffer, e.xy.buffer] : []);
			} catch (a) {
				self.postMessage({
					tipo: "erro",
					id: n,
					mensagem: a?.message ?? String(a)
				});
			}
			var e;
		};
	}
})();
