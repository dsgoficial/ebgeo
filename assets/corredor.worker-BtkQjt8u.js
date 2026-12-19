(function() {
	function t(t = {}) {
		return "terrarium" === t.encoding ? {
			fr: 256,
			fg: 1,
			fb: 1 / 256,
			deslocamento: 32768
		} : "custom" === t.encoding ? {
			fr: Number(t.redFactor) || 0,
			fg: Number(t.greenFactor) || 0,
			fb: Number(t.blueFactor) || 0,
			deslocamento: Number(t.baseShift) || 0
		} : {
			fr: 6553.6,
			fg: 25.6,
			fb: .1,
			deslocamento: 1e4
		};
	}
	function e(t, e, a, n) {
		const r = new Float32Array(e * a);
		for (let o = 0, s = 0; o < r.length; o++, s += 4) r[o] = 0 === t[s + 3] ? NaN : t[s] * n.fr + t[s + 1] * n.fg + t[s + 2] * n.fb - n.deslocamento;
		return {
			largura: e,
			altura: a,
			cotas: r
		};
	}
	function a(t, e, a, n) {
		const r = 2 ** a, o = Math.max(-85.051129, Math.min(85.051129, e)), s = (function(t) {
			const e = t + 180;
			if (e >= 0 && e < 360) {
				const t = e + 360;
				return (t < 720 ? t - 360 : 0) - 180;
			}
			return ((t + 180) % 360 + 360) % 360 - 180;
		}(t) + 180) / 360 * r, i = Math.sin(o * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * r, c = Math.min(r - 1, Math.max(0, Math.floor(s))), u = Math.min(r - 1, Math.max(0, Math.floor(l))), f = (t) => Math.min(n, Math.max(0, t * n));
		return {
			z: a,
			x: c,
			y: u,
			px: f(s - c),
			py: f(l - u)
		};
	}
	function n(t, e, a) {
		return `${t}/${e}/${a}`;
	}
	function r(t, e, a) {
		return 40075016.686 * Math.cos(e * Math.PI / 180) / (a * 2 ** t);
	}
	function o(t, e, a, n, [r, o, s, i]) {
		const { largura: l, altura: c, cotas: u } = t, f = 2 ** e, h = Array.from({ length: l }, (t, e) => {
			const n = (a + (e + .5) / l) / f * 360 - 180;
			return n >= r && n <= s;
		}), m = Array.from({ length: c }, (t, e) => {
			const a = 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (n + (e + .5) / c) / f))) / Math.PI;
			return a >= o && a <= i;
		});
		if (h.every(Boolean) && m.every(Boolean)) return t;
		const M = Float32Array.from(u);
		for (let d = 0, g = 0; d < c; d++) for (let t = 0; t < l; t++, g++) m[d] && h[t] || (M[g] = NaN);
		return {
			largura: l,
			altura: c,
			cotas: M
		};
	}
	const s = 1 / 7, i = 6371e3, l = [
		{
			zoom: 12,
			ate: 15e3
		},
		{
			zoom: 11,
			ate: 4e4
		},
		{
			zoom: 10,
			ate: 1e5
		}
	], c = Math.PI / 180;
	function u(t) {
		return Math.max(50, .002 * t);
	}
	function f(t, e, a, n) {
		const r = (n - e) * c, o = (a - t) * c, s = Math.sin(r / 2) ** 2 + Math.cos(e * c) * Math.cos(n * c) * Math.sin(o / 2) ** 2;
		return 12742e3 * Math.asin(Math.min(1, Math.sqrt(s)));
	}
	function h(t, e, a) {
		const n = 2 ** t, r = (t) => Math.atan(Math.sinh(Math.PI * (1 - 2 * t / n))) / c;
		return {
			oeste: e / n * 360 - 180,
			leste: (e + 1) / n * 360 - 180,
			norte: r(a),
			sul: r(a + 1)
		};
	}
	function m(t, e) {
		const [a, n] = t, r = Math.max(e.oeste, Math.min(e.leste, a)), o = Math.max(e.sul, Math.min(e.norte, n));
		return {
			perto: r === a && o === n ? 0 : f(a, n, r, o),
			longe: Math.max(f(a, n, e.oeste, e.norte), f(a, n, e.leste, e.norte), f(a, n, e.oeste, e.sul), f(a, n, e.leste, e.sul))
		};
	}
	function M(t, e, a, n = 3e3) {
		const o = t.map(({ zoom: t, ate: n }) => ({
			ate: n,
			passo: .5 * r(t, e, a)
		})), s = o[o.length - 1];
		return (t) => {
			if (!(t < n)) return 1 / 0;
			for (const e of o) if (t <= e.ate) return e.passo;
			return s.passo;
		};
	}
	const d = .1, g = Math.round(3600), y = Math.PI / 180;
	function p(t, e) {
		const a = Math.sin(Math.max(-85.051129, Math.min(85.051129, e)) * Math.PI / 180);
		return {
			u: ((t + 180) % 360 + 360) % 360 / 360,
			v: .5 - Math.log((1 + a) / (1 - a)) / (4 * Math.PI)
		};
	}
	function b(t, e, a, n) {
		const r = a * e, o = n * e;
		return Math.floor(r) !== t.x || Math.floor(o) !== t.y ? NaN : function(t, e, a) {
			const { largura: n, altura: r, cotas: o } = t, s = Math.max(0, Math.min(n - 1, e - .5)), i = Math.max(0, Math.min(r - 1, a - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(n - 1, l + 1), f = Math.min(r - 1, c + 1), h = s - l, m = i - c;
			return (o[c * n + l] * (1 - h) + o[c * n + u] * h) * (1 - m) + (o[f * n + l] * (1 - h) + o[f * n + u] * h) * m;
		}(t, (r - t.x) * t.largura, (o - t.y) * t.altura);
	}
	function w(t, e, a, n, r) {
		const o = r * y, s = (n - a) * y;
		return (Math.atan2(Math.sin(s) * Math.cos(o), e * Math.sin(o) - t * Math.cos(o) * Math.cos(s)) / y % 360 + 360) % 360;
	}
	function N({ centro: t, distancias: e, normaisEmBytes: a = !1, baseDaNormalM: n = 30 }) {
		if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("montarGrade: centro inválido");
		if (!(e instanceof Float32Array) || e.length < 2) throw new Error("montarGrade: distancias deve ser um Float32Array com ao menos 2 valores");
		const r = e.length, o = new Float32Array(g * r).fill(NaN), s = {
			nAz: g,
			nDist: r,
			passoAzGraus: d,
			centro: [t[0], t[1]],
			distancias: e,
			cotaCentro: NaN,
			altura: o
		}, l = new Float64Array(g), c = new Float64Array(g);
		for (let i = 0; i < g; i++) l[i] = Math.sin(i * d * y), c[i] = Math.cos(i * d * y);
		const f = Math.sin(t[1] * y), M = Math.cos(t[1] * y), N = new Float64Array(r), z = new Float64Array(r);
		for (let u = 0; u < r; u++) N[u] = Math.sin(e[u] / i), z[u] = Math.cos(e[u] / i);
		let A = 1 / 0;
		const F = (e, a, n) => [t[0] + Math.atan2(l[e] * N[a] * M, z[a] - f * n) / y, Math.asin(n) / y], D = (t, e) => Math.max(-1, Math.min(1, f * z[e] + M * N[e] * c[t])), v = (t) => {
			let a = 0, n = r;
			for (; a < n;) {
				const r = a + n >> 1;
				e[r] < t ? a = r + 1 : n = r;
			}
			return a;
		};
		return {
			grade: s,
			amostrarFuncao(a) {
				const n = a(t[0], t[1], 0);
				s.cotaCentro = Number.isFinite(n) ? n : NaN;
				for (let t = 0; t < g; t++) {
					const n = t * r;
					for (let s = 0; s < r; s++) {
						const [r, i] = F(t, s, D(t, s)), l = a(r, i, e[s]);
						o[n + s] = Number.isFinite(l) ? l : NaN;
					}
				}
			},
			amostrarTile(e) {
				if (!(e?.z <= A)) throw new Error(`montarGrade: tiles fora de ordem (z${e?.z} depois de z${A}); o mais detalhado vem primeiro`);
				A = e.z;
				const a = 2 ** e.z, n = h(e.z, e.x, e.y), { perto: i, longe: x } = m(t, n);
				if (0 === i && Number.isNaN(s.cotaCentro)) {
					const { u: n, v: r } = p(t[0], t[1]), o = b(e, a, n, r);
					Number.isFinite(o) && (s.cotaCentro = o);
				}
				const F = v(i - u(i)), D = v(x + u(x) + 1e-9) - 1;
				if (D < F) return {
					examinados: 0,
					gravados: 0
				};
				const [P, C] = function(e, a) {
					if (a < (e.norte - e.sul) * y * 6371e3) return null;
					const n = w(f, M, t[0], (e.oeste + e.leste) / 2, (e.norte + e.sul) / 2);
					let r = 1 / 0, o = -1 / 0;
					for (let l = 0; l <= 16; l++) {
						const a = l / 16, s = e.oeste + a * (e.leste - e.oeste), i = e.sul + a * (e.norte - e.sul);
						for (const [l, c] of [
							[s, e.norte],
							[s, e.sul],
							[e.oeste, i],
							[e.leste, i]
						]) {
							const e = (w(f, M, t[0], l, c) - n + 540) % 360 - 180;
							e < r && (r = e), e > o && (o = e);
						}
					}
					if (o - r > 170) return null;
					const s = Math.floor((n + r) / d) - 2, i = Math.ceil((n + o) / d) + 2;
					return [(s % g + g) % g, Math.min(g, i - s + 1)];
				}(n, i) ?? [0, g], I = 1e-9, E = Math.sin(n.sul * y) - I, T = Math.sin(n.norte * y) + I, B = Math.tan((n.oeste - t[0]) * y), L = Math.tan((n.leste - t[0]) * y);
				let O = 0, $ = 0;
				for (let s = 0; s < C; s++) {
					const n = (P + s) % g, i = n * r, u = l[n], h = c[n];
					for (let r = F; r <= D; r++) {
						if (!Number.isNaN(o[i + r])) continue;
						O++;
						const n = Math.max(-1, Math.min(1, f * z[r] + M * N[r] * h));
						if (n < E || n > T) continue;
						const s = u * N[r] * M, l = z[r] - f * n;
						if (s < l * B - I * l || s > l * L + I * l) continue;
						const { u: c, v: m } = p(t[0] + Math.atan2(s, l) / y, Math.asin(n) / y), d = b(e, a, c, m);
						Number.isNaN(d) || (o[i + r] = d, $++);
					}
				}
				return {
					examinados: O,
					gravados: $
				};
			},
			concluir(t) {
				const i = function(t, e, a, n, r = !1, o = 30) {
					const s = e.length, i = r ? new Int8Array(g * s * 3) : new Float32Array(g * s * 3), l = r ? 127 : 1, c = d * y, u = new Int32Array(s), f = new Int32Array(s), h = new Int32Array(s);
					for (let M = 0; M < s; M++) {
						let t = 1;
						for (; e[Math.min(s - 1, M + t)] - e[Math.max(0, M - t)] < o && (M - t > 0 || M + t < s - 1);) t++;
						u[M] = Math.max(0, M - t), f[M] = Math.min(s - 1, M + t);
						const a = (e[f[M]] - e[u[M]]) / 2;
						h[M] = Math.max(1, Math.min(g / 8, Math.ceil(a / (e[M] * c))));
					}
					const m = (e, a) => t[(e % g + g) % g * s + a];
					for (let M = 0; M < g; M++) for (let o = 0; o < s; o++) {
						const d = 3 * (M * s + o), g = t[M * s + o];
						if (Number.isNaN(g)) {
							i[d] = 0, i[d + 1] = 0, i[d + 2] = l;
							continue;
						}
						const y = u[o], p = f[o], b = x(y < o ? m(M, y) : NaN, g, p > o ? m(M, p) : NaN, e[o] - e[y], e[p] - e[o]), w = h[o], N = e[o] * Math.sin(w * c), z = x(m(M - w, o), g, m(M + w, o), N, N), A = b * a[M] + z * n[M], F = b * n[M] - z * a[M], D = 1 / Math.sqrt(A * A + F * F + 1);
						r ? (i[d] = Math.floor(127 * Math.fround(-A * D) + .5), i[d + 1] = Math.floor(127 * Math.fround(-F * D) + .5), i[d + 2] = Math.floor(127 * Math.fround(D) + .5)) : (i[d] = -A * D, i[d + 1] = -F * D, i[d + 2] = D);
					}
					return i;
				}(o, e, l, c, a, n), u = new Float64Array(r);
				for (let a = 0; a < r; a++) u[a] = t(e[a]);
				const f = new Float64Array(r);
				for (let a = 0; a < r; a++) f[a] = 1.1211516469717693e-8 * e[a] * e[a];
				let h = -1 / 0;
				for (let e = 0; e < g; e++) {
					const t = e * r;
					for (let e = 0; e < r; e++) {
						o[t + e] -= u[e];
						const a = o[t + e] - f[e];
						a > h && Number.isFinite(a) && (h = a);
					}
				}
				return {
					...s,
					normal: i,
					maximaGeometrica: h
				};
			}
		};
	}
	function x(t, e, a, n, r) {
		const o = !Number.isNaN(t), s = !Number.isNaN(a);
		return o && s ? (a - t) / (n + r) : s ? (a - e) / r : o ? (e - t) / n : 0;
	}
	function z(t, e) {
		const { nAz: a, nDist: n, distancias: r, cotaCentro: o, altura: s } = t, i = new Float32Array(a).fill(-1 / 0), l = new Int32Array(a).fill(-1), c = o + (Number.isFinite(e) ? e : 0);
		if (!Number.isFinite(c)) return {
			tan: i,
			iDist: l
		};
		const u = new Float64Array(n);
		for (let f = 0; f < n; f++) u[f] = 1 / r[f];
		for (let f = 0; f < a; f++) {
			const t = f * n;
			let e = -1 / 0, a = -1;
			for (let r = 0; r < n; r++) {
				const n = (s[t + r] - c) * u[r];
				n > e && (e = n, a = r);
			}
			i[f] = e, l[f] = a;
		}
		return {
			tan: i,
			iDist: l
		};
	}
	function A({ centro: t, alcance: e, aneis: a = l, larguraPx: n }) {
		return function({ inicio: t = 2, fim: e = 1e5, razao: a = 1.01, passoMaximo: n } = {}) {
			if (!(Number.isFinite(t) && t > 0)) throw new Error(`distanciasDaGrade: inicio inválido (${t})`);
			if (!(Number.isFinite(e) && e > t)) throw new Error(`distanciasDaGrade: fim inválido (${e})`);
			if (!(Number.isFinite(a) && a > 1)) throw new Error(`distanciasDaGrade: razao inválida (${a})`);
			const r = "function" == typeof n ? n : () => n ?? 1 / 0, o = [];
			for (let s = t; s < e;) {
				o.push(s);
				const t = r(s);
				s += t > 0 ? Math.min(s * (a - 1), t) : s * (a - 1);
			}
			if (o.length > 1) {
				const t = o[o.length - 1];
				e - t < .01 * (t - o[o.length - 2]) && o.pop();
			}
			return o.push(e), Float32Array.from(o);
		}({
			fim: e,
			razao: 1.01,
			passoMaximo: M(a, t[1], n)
		});
	}
	const F = (t) => function(t, e = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - e) / 12742e3;
	}(t, s);
	async function D({ url: t, headers: e }) {
		const a = new AbortController(), n = setTimeout(() => a.abort(), 3e4);
		try {
			const n = await fetch(t, {
				headers: e,
				signal: a.signal
			});
			if (!n.ok || 204 === n.status) return null;
			const r = await n.blob();
			return r.size ? r : null;
		} catch (r) {
			return null;
		} finally {
			clearTimeout(n);
		}
	}
	function v() {
		let t = null, e = null;
		return async (a) => {
			const n = await createImageBitmap(a, {
				premultiplyAlpha: "none",
				colorSpaceConversion: "none"
			}), { width: r, height: o } = n;
			return t && t.width === r && t.height === o || (t = new OffscreenCanvas(r, o), e = t.getContext("2d", { willReadFrequently: !0 })), e.clearRect(0, 0, r, o), e.drawImage(n, 0, 0), n.close(), {
				rgba: e.getImageData(0, 0, r, o).data,
				largura: r,
				altura: o
			};
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: a }) => {
		try {
			const n = await async function(a, n) {
				const { centro: r, alcance: s, aneis: i = l, limites: c = null } = a, u = a.fatores ?? t({ encoding: "mapbox" }), f = a.tiles.map((t, e) => ({
					...t,
					i: e
				})).sort((t, e) => e.z - t.z || t.i - e.i), h = f.length, m = v(), M = f.map(() => {
					let t;
					return {
						promessa: new Promise((e) => {
							t = e;
						}),
						resolver: t
					};
				});
				let d = 0, g = 0, y = 0, p = 0, b = 0;
				const w = [], x = () => {
					for (; w.length && w[0].i < d + 12;) w.shift().continuar();
				}, P = (t) => t < d + 12 ? null : new Promise((e) => {
					w.push({
						i: t,
						continuar: e
					});
				}), C = performance.now();
				let I = C, E = 0;
				const T = Promise.all(Array.from({ length: Math.min(6, h) }, async () => {
					for (; E < h;) {
						const t = E++;
						await P(t);
						const e = await D(f[t]);
						g++, e && (y += e.size, p += e.size, b = Math.max(b, p)), I = performance.now(), n({
							tipo: "progresso",
							baixados: g,
							total: h,
							bytes: y
						}), M[t].resolver(e);
					}
				}));
				let B = null, L = 0, O = 0, $ = 0, R = 0, G = 0;
				for (let t = 0; t < h; t++) {
					let a = await M[t].promessa;
					if (M[t].promessa = null, d++, x(), !a) continue;
					const n = a.size;
					let l = null;
					const h = performance.now();
					try {
						const n = await m(a), r = e(n.rgba, n.largura, n.altura, u);
						R = Math.max(R, n.rgba.byteLength + r.cotas.byteLength), G += r.cotas.byteLength;
						const { z: s, x: i, y: h } = f[t];
						l = {
							z: s,
							x: i,
							y: h,
							...c ? o(r, s, i, h, c) : r
						};
					} catch (H) {
						l = null;
					}
					a = null, p -= n;
					const g = performance.now();
					O += g - h, l && (L++, B || (B = N({
						centro: r,
						distancias: A({
							centro: r,
							alcance: s,
							aneis: i,
							larguraPx: l.largura
						}),
						normaisEmBytes: !0
					})), B.amostrarTile(l), l = null, $ += performance.now() - g);
				}
				await T;
				const S = performance.now();
				B || (B = N({
					centro: r,
					distancias: A({
						centro: r,
						alcance: s,
						aneis: i,
						larguraPx: 512
					}),
					normaisEmBytes: !0
				}));
				const q = B.concluir(F), k = a.alturaEmMovimento;
				let j = 0;
				if (Number.isFinite(k)) {
					const t = z(q, k), e = function({ nAz: t, nDist: e, altura: a }) {
						const n = Math.ceil(e / 32), r = new Float32Array(t * n).fill(-1 / 0);
						for (let o = 0; o < t; o++) {
							const t = o * e;
							for (let s = 0; s < e; s++) {
								const e = o * n + Math.floor(s / 32), i = a[t + s];
								i > r[e] && (r[e] = i);
							}
						}
						return r;
					}(q);
					q.horizonteDoCentro = {
						alturaDoOlho: k,
						perfil: t,
						maximas: e
					}, q.alturaParaTransferir = q.altura.slice(), j = e.byteLength + t.tan.byteLength + t.iDist.byteLength + q.alturaParaTransferir.byteLength;
				}
				const V = performance.now();
				$ += V - S;
				const _ = q.altura.byteLength + q.normal.byteLength + q.distancias.byteLength + j;
				return {
					tipo: "pronto",
					grade: q,
					tempos: {
						downloadMs: I - C,
						decodeMs: O,
						gradeMs: $,
						totalMs: V - C
					},
					bytes: y,
					tiles: {
						pedidos: h,
						recebidos: L,
						falhas: h - L
					},
					memoria: {
						gradeBytes: _,
						picoTilesBytes: R,
						picoBlobsBytes: b,
						tilesDecodificadosBytes: G
					}
				};
			}(a, (t) => self.postMessage(t)), { grade: r } = n, s = [
				r.altura.buffer,
				r.normal.buffer,
				r.distancias.buffer
			];
			if (r.horizonteDoCentro) {
				const { tan: t, iDist: e } = r.horizonteDoCentro.perfil;
				s.push(t.buffer, e.buffer, r.horizonteDoCentro.maximas.buffer, r.alturaParaTransferir.buffer);
			}
			self.postMessage(n, s);
		} catch (n) {
			self.postMessage({
				tipo: "erro",
				mensagem: n?.message ?? String(n)
			});
		}
	}), "undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		const r = function({ obterTile: r } = {}) {
			const s = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set();
			let M = l, d = 1e5, g = null, y = null, w = null, x = 0, D = !1;
			function P() {
				s.clear(), f.clear(), y = null, w = null, x = 0;
			}
			return {
				carregar: async function(a, i = () => {}) {
					P(), M = a.aneis ?? l, d = a.alcance ?? M[M.length - 1].ate, g = a.limites ?? null, D = !0 === a.normaisEmFloat;
					const c = a.fatores ?? t({ encoding: "mapbox" }), u = r ?? function(t, a) {
						const n = v();
						return async ({ z: r, x: s, y: i, url: l, headers: c }) => {
							const u = await async function({ url: t, headers: e }) {
								const a = new AbortController(), n = setTimeout(() => a.abort(), 3e4);
								try {
									const n = await fetch(t, {
										headers: e,
										signal: a.signal
									});
									if (204 === n.status || 404 === n.status) return { ausente: !0 };
									if (!n.ok) return { falha: !0 };
									const r = await n.blob();
									return r.size ? { blob: r } : { ausente: !0 };
								} catch (r) {
									return { falha: !0 };
								} finally {
									clearTimeout(n);
								}
							}({
								url: l,
								headers: c
							});
							if (!u.blob) return u;
							try {
								const l = await n(u.blob), c = e(l.rgba, l.largura, l.altura, t);
								return {
									tile: {
										z: r,
										x: s,
										y: i,
										...a ? o(c, r, s, i, a) : c
									},
									bytes: u.blob.size
								};
							} catch (f) {
								return { falha: !0 };
							}
						};
					}(c, g), h = a.tiles, m = h.length, N = performance.now();
					let z = 0, F = 0, C = 0, I = 0;
					if (await Promise.all(Array.from({ length: Math.min(6, m) }, async () => {
						for (; I < m;) {
							const t = h[I++];
							let e = { falha: !0 };
							for (let n = 0; n < 2 && e.falha; n++) e = await u(t);
							const a = n(t.z, t.x, t.y);
							e.tile ? (s.set(a, e.tile), x += e.tile.cotas.byteLength, F += e.bytes ?? 0) : e.ausente ? f.add(a) : C++, z++, i({
								tipo: "progresso",
								feitos: z,
								total: m,
								bytes: F
							});
						}
					})), C > 0 || 0 === s.size) throw P(), Object.assign(/* @__PURE__ */ new Error("Não foi possível carregar o relevo da rota. Verifique a conexão e abra o sobrevoo de novo."), {
						codigo: "CORREDOR_INCOMPLETO",
						falhas: C,
						total: m
					});
					const E = s.values().next().value?.largura ?? 512;
					return y = A({
						centro: [0, Number.isFinite(a.latitudeDeReferencia) ? a.latitudeDeReferencia : 0],
						alcance: d,
						aneis: M,
						larguraPx: E
					}), w = function(t) {
						const e = /* @__PURE__ */ new Map();
						for (const n of t) e.has(n.z) || e.set(n.z, []), e.get(n.z).push(n);
						const a = [...e.entries()].sort((t, e) => e[0] - t[0]).map(([t, e]) => {
							let a = 1 / 0, n = 1 / 0, r = -1 / 0, o = -1 / 0;
							for (const l of e) a = Math.min(a, l.x), n = Math.min(n, l.y), r = Math.max(r, l.x), o = Math.max(o, l.y);
							const s = r - a + 1, i = new Array(s * (o - n + 1)).fill(null);
							for (const l of e) i[(l.y - n) * s + (l.x - a)] = l;
							return {
								n: 2 ** t,
								x0: a,
								y0: n,
								x1: r,
								y1: o,
								nx: s,
								indice: i
							};
						});
						return a.length ? (t, e) => {
							const { u: n, v: r } = p(t, e);
							for (const o of a) {
								const t = Math.floor(n * o.n), e = Math.floor(r * o.n);
								if (t < o.x0 || t > o.x1 || e < o.y0 || e > o.y1) continue;
								const a = o.indice[(e - o.y0) * o.nx + (t - o.x0)];
								if (!a) continue;
								const s = b(a, o.n, n, r);
								if (!Number.isNaN(s)) return s;
							}
							return NaN;
						} : () => NaN;
					}([...s.values()]), {
						tipo: "carregado",
						tiles: {
							pedidos: m,
							recebidos: s.size,
							ausentes: f.size
						},
						bytes: F,
						memoria: {
							tilesBytes: x,
							gradeBytes: Math.round(3600) * y.length * (D ? 16 : 7)
						},
						tempos: { totalMs: performance.now() - N },
						nDist: y.length
					};
				},
				montar: function({ centro: t, setores: e = null, cotaDoOlho: r, copiaDaAltura: o = !1 }) {
					if (!y) throw new Error("O corredor da rota não está carregado.");
					const d = performance.now(), p = function(t, e = l) {
						if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("tilesDosAneis: centro inválido");
						const r = /* @__PURE__ */ new Set(), o = [];
						let s = 0;
						return e.forEach(({ zoom: e, ate: l }, f) => {
							if (!Number.isInteger(e) || e < 0 || !(l > s)) throw new Error(`tilesDosAneis: anel ${f} inválido (zoom ${e}, até ${l})`);
							const M = l + u(l), d = Math.max(0, s - u(s)), g = M / i / c, y = g / Math.max(1e-6, Math.cos(Math.min(89, Math.abs(t[1]) + g) * c)), p = a(t[0] - y, t[1] + g, e, 1), b = a(t[0] + y, t[1] - g, e, 1), w = [];
							for (let a = p.y; a <= b.y; a++) for (let o = p.x; o <= b.x; o++) {
								const { perto: s, longe: i } = m(t, h(e, o, a));
								if (s > M || i < d) continue;
								const l = n(e, o, a);
								r.has(l) || (r.add(l), w.push({
									z: e,
									x: o,
									y: a,
									anel: f,
									p: s
								}));
							}
							w.sort((t, e) => t.p - e.p);
							for (const { z: t, x: a, y: n } of w) o.push({
								z: t,
								x: a,
								y: n,
								anel: f
							});
							s = l;
						}), o;
					}(t, M).filter(({ z: t, x: e, y: a }) => !g || function(t, e, a, [n, r, o, s]) {
						const i = 2 ** t, l = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * t / i))) / Math.PI;
						return (e + 1) / i * 360 - 180 >= n && e / i * 360 - 180 <= o && l(a) >= r && l(a + 1) <= s;
					}(t, e, a, g)), b = [];
					let w = 0, x = 0;
					for (const { z: a, x: i, y: l } of p) {
						const t = n(a, i, l), e = s.get(t);
						e ? b.push(e) : f.has(t) ? w++ : x++;
					}
					b.sort((t, e) => e.z - t.z);
					const A = N({
						centro: t,
						distancias: Float32Array.from(y),
						normaisEmBytes: !D
					});
					for (const a of b) A.amostrarTile(a);
					const v = performance.now(), P = A.concluir(F), C = performance.now(), I = e ? function(t, e) {
						const a = t.nDist + 1, n = new Int32Array(e.length);
						let r = 0;
						e.forEach((t, e) => {
							n[e] = r, r += t.nCols * a;
						});
						const o = new Float32Array(r), s = new Int8Array(3 * r);
						return e.forEach((e, a) => function(t, e, a, n, r, o = 0) {
							const { nAz: s, nDist: i, cotaCentro: l, altura: c, normal: u } = t, f = u instanceof Int8Array;
							for (let h = 0; h < a; h++) {
								const t = (e + h) % s * i, m = c[t], M = o + h;
								n[M] = Number.isNaN(m) ? l : Math.min(l, m), r[3 * M] = 0, r[3 * M + 1] = 0, r[3 * M + 2] = 127;
								for (let e = 0; e < i; e++) {
									const o = M + (e + 1) * a, s = c[t + e];
									n[o] = Number.isNaN(s) ? -1e6 : s;
									const i = 3 * (t + e);
									f ? (r[3 * o] = u[i], r[3 * o + 1] = u[i + 1], r[3 * o + 2] = u[i + 2]) : (r[3 * o] = Math.round(127 * u[i]), r[3 * o + 1] = Math.round(127 * u[i + 1]), r[3 * o + 2] = Math.round(127 * u[i + 2]));
								}
							}
						}(t, e.i0, e.nCols, o, s, n[a])), {
							alt: o,
							nor: s,
							inicios: n,
							nLinhas: a
						};
					}(P, e) : null, E = performance.now();
					if (Number.isFinite(r) && Number.isFinite(P.cotaCentro)) {
						const t = r - P.cotaCentro;
						P.horizonteDoCentro = {
							alturaDoOlho: t,
							perfil: z(P, t)
						};
					}
					const T = performance.now();
					return o && (P.alturaParaTransferir = P.altura.slice()), {
						tipo: "grade",
						grade: P,
						malha: I,
						tempos: {
							amostragemMs: v - d,
							normaisMs: C - v,
							malhaMs: E - C,
							totalMs: E - d,
							horizonteMs: T - E,
							copiaMs: performance.now() - T
						},
						tiles: {
							pedidos: p.length,
							usados: b.length,
							ausentes: w,
							foraDoCorredor: x
						}
					};
				},
				amostrarRelevo: function(t) {
					if (!w) throw new Error("O corredor da rota não está carregado.");
					const e = t.length >> 1, a = new Float32Array(e);
					for (let n = 0; n < e; n++) a[n] = w(t[2 * n], t[2 * n + 1]);
					return a;
				},
				descartar: P,
				get memoria() {
					return {
						tiles: s.size,
						tilesBytes: x
					};
				}
			};
		}();
		self.onmessage = async ({ data: t }) => {
			const { tipo: e, id: a } = t;
			try {
				if ("carregar" === e) {
					const e = await r.carregar(t, (t) => self.postMessage({
						...t,
						id: a
					}));
					self.postMessage({
						...e,
						id: a
					});
				} else if ("montar" === e) {
					const e = r.montar(t), { grade: n, malha: o } = e, s = [
						n.altura.buffer,
						n.normal.buffer,
						n.distancias.buffer
					];
					o && s.push(o.alt.buffer, o.nor.buffer, o.inicios.buffer), n.horizonteDoCentro && s.push(n.horizonteDoCentro.perfil.tan.buffer, n.horizonteDoCentro.perfil.iDist.buffer), n.alturaParaTransferir && s.push(n.alturaParaTransferir.buffer), self.postMessage({
						...e,
						id: a
					}, s);
				} else if ("amostrar" === e) {
					const e = r.amostrarRelevo(t.pontos);
					self.postMessage({
						tipo: "relevo",
						id: a,
						cotas: e
					}, [e.buffer]);
				} else "descartar" === e && (r.descartar(), self.postMessage({
					tipo: "descartado",
					id: a
				}));
			} catch (n) {
				self.postMessage({
					tipo: "erro",
					id: a,
					codigo: n?.codigo ?? null,
					mensagem: n?.message ?? String(n),
					falhas: n?.falhas,
					total: n?.total
				});
			}
		};
	}
})();
