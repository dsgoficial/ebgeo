(function() {
	function t(t, a, e, n) {
		const r = new Float32Array(a * e);
		for (let o = 0, s = 0; o < r.length; o++, s += 4) r[o] = 0 === t[s + 3] ? NaN : t[s] * n.fr + t[s + 1] * n.fg + t[s + 2] * n.fb - n.deslocamento;
		return {
			largura: a,
			altura: e,
			cotas: r
		};
	}
	function a(t, a, e) {
		return 40075016.686 * Math.cos(a * Math.PI / 180) / (e * 2 ** t);
	}
	function e(t, a, e, n, [r, o, s, i]) {
		const { largura: l, altura: c, cotas: u } = t, f = 2 ** a, h = Array.from({ length: l }, (t, a) => {
			const n = (e + (a + .5) / l) / f * 360 - 180;
			return n >= r && n <= s;
		}), m = Array.from({ length: c }, (t, a) => {
			const e = 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (n + (a + .5) / c) / f))) / Math.PI;
			return e >= o && e <= i;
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
	const n = 1 / 7, r = 6371e3, o = [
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
	], s = Math.PI / 180;
	function i(t) {
		return Math.max(50, .002 * t);
	}
	function l(t, a, e, n) {
		const r = (n - a) * s, o = (e - t) * s, i = Math.sin(r / 2) ** 2 + Math.cos(a * s) * Math.cos(n * s) * Math.sin(o / 2) ** 2;
		return 12742e3 * Math.asin(Math.min(1, Math.sqrt(i)));
	}
	function c(t, e, n, r = 3e3) {
		const o = t.map(({ zoom: t, ate: r }) => ({
			ate: r,
			passo: .5 * a(t, e, n)
		})), s = o[o.length - 1];
		return (t) => {
			if (!(t < r)) return 1 / 0;
			for (const a of o) if (t <= a.ate) return a.passo;
			return s.passo;
		};
	}
	const u = .1, f = Math.round(3600), h = Math.PI / 180;
	function m(t, a) {
		const e = Math.sin(Math.max(-85.051129, Math.min(85.051129, a)) * Math.PI / 180);
		return {
			u: ((t + 180) % 360 + 360) % 360 / 360,
			v: .5 - Math.log((1 + e) / (1 - e)) / (4 * Math.PI)
		};
	}
	function M(t, a, e, n) {
		const r = e * a, o = n * a;
		return Math.floor(r) !== t.x || Math.floor(o) !== t.y ? NaN : function(t, a, e) {
			const { largura: n, altura: r, cotas: o } = t, s = Math.max(0, Math.min(n - 1, a - .5)), i = Math.max(0, Math.min(r - 1, e - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(n - 1, l + 1), f = Math.min(r - 1, c + 1), h = s - l, m = i - c;
			return (o[c * n + l] * (1 - h) + o[c * n + u] * h) * (1 - m) + (o[f * n + l] * (1 - h) + o[f * n + u] * h) * m;
		}(t, (r - t.x) * t.largura, (o - t.y) * t.altura);
	}
	function d(t, a, e, n, r) {
		const o = r * h, s = (n - e) * h;
		return (Math.atan2(Math.sin(s) * Math.cos(o), a * Math.sin(o) - t * Math.cos(o) * Math.cos(s)) / h % 360 + 360) % 360;
	}
	function g({ centro: t, distancias: a, normaisEmBytes: e = !1, baseDaNormalM: n = 30 }) {
		if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("montarGrade: centro inválido");
		if (!(a instanceof Float32Array) || a.length < 2) throw new Error("montarGrade: distancias deve ser um Float32Array com ao menos 2 valores");
		const o = a.length, c = new Float32Array(f * o).fill(NaN), g = {
			nAz: f,
			nDist: o,
			passoAzGraus: u,
			centro: [t[0], t[1]],
			distancias: a,
			cotaCentro: NaN,
			altura: c
		}, b = new Float64Array(f), w = new Float64Array(f);
		for (let r = 0; r < f; r++) b[r] = Math.sin(r * u * h), w[r] = Math.cos(r * u * h);
		const p = Math.sin(t[1] * h), N = Math.cos(t[1] * h), F = new Float64Array(o), x = new Float64Array(o);
		for (let s = 0; s < o; s++) F[s] = Math.sin(a[s] / r), x[s] = Math.cos(a[s] / r);
		let A = 1 / 0;
		const z = (a, e, n) => [t[0] + Math.atan2(b[a] * F[e] * N, x[e] - p * n) / h, Math.asin(n) / h], v = (t, a) => Math.max(-1, Math.min(1, p * x[a] + N * F[a] * w[t])), D = (t) => {
			let e = 0, n = o;
			for (; e < n;) {
				const r = e + n >> 1;
				a[r] < t ? e = r + 1 : n = r;
			}
			return e;
		};
		return {
			grade: g,
			amostrarFuncao(e) {
				const n = e(t[0], t[1], 0);
				g.cotaCentro = Number.isFinite(n) ? n : NaN;
				for (let t = 0; t < f; t++) {
					const n = t * o;
					for (let r = 0; r < o; r++) {
						const [o, s] = z(t, r, v(t, r)), i = e(o, s, a[r]);
						c[n + r] = Number.isFinite(i) ? i : NaN;
					}
				}
			},
			amostrarTile(a) {
				if (!(a?.z <= A)) throw new Error(`montarGrade: tiles fora de ordem (z${a?.z} depois de z${A}); o mais detalhado vem primeiro`);
				A = a.z;
				const e = 2 ** a.z, n = function(t, a, e) {
					const n = 2 ** t, r = (t) => Math.atan(Math.sinh(Math.PI * (1 - 2 * t / n))) / s;
					return {
						oeste: a / n * 360 - 180,
						leste: (a + 1) / n * 360 - 180,
						norte: r(e),
						sul: r(e + 1)
					};
				}(a.z, a.x, a.y), { perto: r, longe: y } = function(t, a) {
					const [e, n] = t, r = Math.max(a.oeste, Math.min(a.leste, e)), o = Math.max(a.sul, Math.min(a.norte, n));
					return {
						perto: r === e && o === n ? 0 : l(e, n, r, o),
						longe: Math.max(l(e, n, a.oeste, a.norte), l(e, n, a.leste, a.norte), l(e, n, a.oeste, a.sul), l(e, n, a.leste, a.sul))
					};
				}(t, n);
				if (0 === r && Number.isNaN(g.cotaCentro)) {
					const { u: n, v: r } = m(t[0], t[1]), o = M(a, e, n, r);
					Number.isFinite(o) && (g.cotaCentro = o);
				}
				const z = D(r - i(r)), v = D(y + i(y) + 1e-9) - 1;
				if (v < z) return {
					examinados: 0,
					gravados: 0
				};
				const [P, I] = function(a, e) {
					if (e < (a.norte - a.sul) * h * 6371e3) return null;
					const n = d(p, N, t[0], (a.oeste + a.leste) / 2, (a.norte + a.sul) / 2);
					let r = 1 / 0, o = -1 / 0;
					for (let l = 0; l <= 16; l++) {
						const e = l / 16, s = a.oeste + e * (a.leste - a.oeste), i = a.sul + e * (a.norte - a.sul);
						for (const [l, c] of [
							[s, a.norte],
							[s, a.sul],
							[a.oeste, i],
							[a.leste, i]
						]) {
							const a = (d(p, N, t[0], l, c) - n + 540) % 360 - 180;
							a < r && (r = a), a > o && (o = a);
						}
					}
					if (o - r > 170) return null;
					const s = Math.floor((n + r) / u) - 2, i = Math.ceil((n + o) / u) + 2;
					return [(s % f + f) % f, Math.min(f, i - s + 1)];
				}(n, r) ?? [0, f], C = 1e-9, B = Math.sin(n.sul * h) - C, E = Math.sin(n.norte * h) + C, L = Math.tan((n.oeste - t[0]) * h), G = Math.tan((n.leste - t[0]) * h);
				let T = 0, $ = 0;
				for (let s = 0; s < I; s++) {
					const n = (P + s) % f, r = n * o, i = b[n], l = w[n];
					for (let o = z; o <= v; o++) {
						if (!Number.isNaN(c[r + o])) continue;
						T++;
						const n = Math.max(-1, Math.min(1, p * x[o] + N * F[o] * l));
						if (n < B || n > E) continue;
						const s = i * F[o] * N, u = x[o] - p * n;
						if (s < u * L - C * u || s > u * G + C * u) continue;
						const { u: f, v: d } = m(t[0] + Math.atan2(s, u) / h, Math.asin(n) / h), g = M(a, e, f, d);
						Number.isNaN(g) || (c[r + o] = g, $++);
					}
				}
				return {
					examinados: T,
					gravados: $
				};
			},
			concluir(t) {
				const r = function(t, a, e, n, r = !1, o = 30) {
					const s = a.length, i = r ? new Int8Array(f * s * 3) : new Float32Array(f * s * 3), l = r ? 127 : 1, c = u * h, m = new Int32Array(s), M = new Int32Array(s), d = new Int32Array(s);
					for (let u = 0; u < s; u++) {
						let t = 1;
						for (; a[Math.min(s - 1, u + t)] - a[Math.max(0, u - t)] < o && (u - t > 0 || u + t < s - 1);) t++;
						m[u] = Math.max(0, u - t), M[u] = Math.min(s - 1, u + t);
						const e = (a[M[u]] - a[m[u]]) / 2;
						d[u] = Math.max(1, Math.min(f / 8, Math.ceil(e / (a[u] * c))));
					}
					const g = (a, e) => t[(a % f + f) % f * s + e];
					for (let u = 0; u < f; u++) for (let o = 0; o < s; o++) {
						const f = 3 * (u * s + o), h = t[u * s + o];
						if (Number.isNaN(h)) {
							i[f] = 0, i[f + 1] = 0, i[f + 2] = l;
							continue;
						}
						const b = m[o], w = M[o], p = y(b < o ? g(u, b) : NaN, h, w > o ? g(u, w) : NaN, a[o] - a[b], a[w] - a[o]), N = d[o], F = a[o] * Math.sin(N * c), x = y(g(u - N, o), h, g(u + N, o), F, F), A = p * e[u] + x * n[u], z = p * n[u] - x * e[u], v = 1 / Math.sqrt(A * A + z * z + 1);
						r ? (i[f] = Math.floor(127 * Math.fround(-A * v) + .5), i[f + 1] = Math.floor(127 * Math.fround(-z * v) + .5), i[f + 2] = Math.floor(127 * Math.fround(v) + .5)) : (i[f] = -A * v, i[f + 1] = -z * v, i[f + 2] = v);
					}
					return i;
				}(c, a, b, w, e, n), s = new Float64Array(o);
				for (let e = 0; e < o; e++) s[e] = t(a[e]);
				const i = new Float64Array(o);
				for (let e = 0; e < o; e++) i[e] = 1.1211516469717693e-8 * a[e] * a[e];
				let l = -1 / 0;
				for (let a = 0; a < f; a++) {
					const t = a * o;
					for (let a = 0; a < o; a++) {
						c[t + a] -= s[a];
						const e = c[t + a] - i[a];
						e > l && Number.isFinite(e) && (l = e);
					}
				}
				return {
					...g,
					normal: r,
					maximaGeometrica: l
				};
			}
		};
	}
	function y(t, a, e, n, r) {
		const o = !Number.isNaN(t), s = !Number.isNaN(e);
		return o && s ? (e - t) / (n + r) : s ? (e - a) / r : o ? (a - t) / n : 0;
	}
	function b({ centro: t, alcance: a, aneis: e = o, larguraPx: n }) {
		return function({ inicio: t = 2, fim: a = 1e5, razao: e = 1.01, passoMaximo: n } = {}) {
			if (!(Number.isFinite(t) && t > 0)) throw new Error(`distanciasDaGrade: inicio inválido (${t})`);
			if (!(Number.isFinite(a) && a > t)) throw new Error(`distanciasDaGrade: fim inválido (${a})`);
			if (!(Number.isFinite(e) && e > 1)) throw new Error(`distanciasDaGrade: razao inválida (${e})`);
			const r = "function" == typeof n ? n : () => n ?? 1 / 0, o = [];
			for (let s = t; s < a;) {
				o.push(s);
				const t = r(s);
				s += t > 0 ? Math.min(s * (e - 1), t) : s * (e - 1);
			}
			if (o.length > 1) {
				const t = o[o.length - 1];
				a - t < .01 * (t - o[o.length - 2]) && o.pop();
			}
			return o.push(a), Float32Array.from(o);
		}({
			fim: a,
			razao: 1.01,
			passoMaximo: c(e, t[1], n)
		});
	}
	const w = (t) => function(t, a = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - a) / 12742e3;
	}(t, n);
	async function p({ url: t, headers: a }) {
		const e = new AbortController(), n = setTimeout(() => e.abort(), 3e4);
		try {
			const n = await fetch(t, {
				headers: a,
				signal: e.signal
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
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: a }) => {
		try {
			const n = await async function(a, n) {
				const { centro: r, alcance: s, aneis: i = o, limites: l = null } = a, c = a.fatores ?? function(t = {}) {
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
				}({ encoding: "mapbox" }), u = a.tiles.map((t, a) => ({
					...t,
					i: a
				})).sort((t, a) => a.z - t.z || t.i - a.i), f = u.length, h = function() {
					let t = null, a = null;
					return async (e) => {
						const n = await createImageBitmap(e, {
							premultiplyAlpha: "none",
							colorSpaceConversion: "none"
						}), { width: r, height: o } = n;
						return t && t.width === r && t.height === o || (t = new OffscreenCanvas(r, o), a = t.getContext("2d", { willReadFrequently: !0 })), a.clearRect(0, 0, r, o), a.drawImage(n, 0, 0), n.close(), {
							rgba: a.getImageData(0, 0, r, o).data,
							largura: r,
							altura: o
						};
					};
				}(), m = u.map(() => {
					let t;
					return {
						promessa: new Promise((a) => {
							t = a;
						}),
						resolver: t
					};
				});
				let M = 0, d = 0, y = 0, N = 0, F = 0;
				const x = [], A = () => {
					for (; x.length && x[0].i < M + 12;) x.shift().continuar();
				}, z = (t) => t < M + 12 ? null : new Promise((a) => {
					x.push({
						i: t,
						continuar: a
					});
				}), v = performance.now();
				let D = v, P = 0;
				const I = Promise.all(Array.from({ length: Math.min(6, f) }, async () => {
					for (; P < f;) {
						const t = P++;
						await z(t);
						const a = await p(u[t]);
						d++, a && (y += a.size, N += a.size, F = Math.max(F, N)), D = performance.now(), n({
							tipo: "progresso",
							baixados: d,
							total: f,
							bytes: y
						}), m[t].resolver(a);
					}
				}));
				let C = null, B = 0, E = 0, L = 0, G = 0, T = 0;
				for (let o = 0; o < f; o++) {
					let a = await m[o].promessa;
					if (m[o].promessa = null, M++, A(), !a) continue;
					const n = a.size;
					let f = null;
					const d = performance.now();
					try {
						const n = await h(a), r = t(n.rgba, n.largura, n.altura, c);
						G = Math.max(G, n.rgba.byteLength + r.cotas.byteLength), T += r.cotas.byteLength;
						const { z: s, x: i, y: m } = u[o];
						f = {
							z: s,
							x: i,
							y: m,
							...l ? e(r, s, i, m, l) : r
						};
					} catch (j) {
						f = null;
					}
					a = null, N -= n;
					const y = performance.now();
					E += y - d, f && (B++, C || (C = g({
						centro: r,
						distancias: b({
							centro: r,
							alcance: s,
							aneis: i,
							larguraPx: f.largura
						}),
						normaisEmBytes: !0
					})), C.amostrarTile(f), f = null, L += performance.now() - y);
				}
				await I;
				const $ = performance.now();
				C || (C = g({
					centro: r,
					distancias: b({
						centro: r,
						alcance: s,
						aneis: i,
						larguraPx: 512
					}),
					normaisEmBytes: !0
				}));
				const q = C.concluir(w), S = a.alturaEmMovimento;
				let O = 0;
				if (Number.isFinite(S)) {
					const t = function(t, a) {
						const { nAz: e, nDist: n, distancias: r, cotaCentro: o, altura: s } = t, i = new Float32Array(e).fill(-1 / 0), l = new Int32Array(e).fill(-1), c = o + (Number.isFinite(a) ? a : 0);
						if (!Number.isFinite(c)) return {
							tan: i,
							iDist: l
						};
						const u = new Float64Array(n);
						for (let f = 0; f < n; f++) u[f] = 1 / r[f];
						for (let f = 0; f < e; f++) {
							const t = f * n;
							let a = -1 / 0, e = -1;
							for (let r = 0; r < n; r++) {
								const n = (s[t + r] - c) * u[r];
								n > a && (a = n, e = r);
							}
							i[f] = a, l[f] = e;
						}
						return {
							tan: i,
							iDist: l
						};
					}(q, S), a = function({ nAz: t, nDist: a, altura: e }) {
						const n = Math.ceil(a / 32), r = new Float32Array(t * n).fill(-1 / 0);
						for (let o = 0; o < t; o++) {
							const t = o * a;
							for (let s = 0; s < a; s++) {
								const a = o * n + Math.floor(s / 32), i = e[t + s];
								i > r[a] && (r[a] = i);
							}
						}
						return r;
					}(q);
					q.horizonteDoCentro = {
						alturaDoOlho: S,
						perfil: t,
						maximas: a
					}, q.alturaParaTransferir = q.altura.slice(), O = a.byteLength + t.tan.byteLength + t.iDist.byteLength + q.alturaParaTransferir.byteLength;
				}
				const R = performance.now();
				L += R - $;
				const k = q.altura.byteLength + q.normal.byteLength + q.distancias.byteLength + O;
				return {
					tipo: "pronto",
					grade: q,
					tempos: {
						downloadMs: D - v,
						decodeMs: E,
						gradeMs: L,
						totalMs: R - v
					},
					bytes: y,
					tiles: {
						pedidos: f,
						recebidos: B,
						falhas: f - B
					},
					memoria: {
						gradeBytes: k,
						picoTilesBytes: G,
						picoBlobsBytes: F,
						tilesDecodificadosBytes: T
					}
				};
			}(a, (t) => self.postMessage(t)), { grade: r } = n, s = [
				r.altura.buffer,
				r.normal.buffer,
				r.distancias.buffer
			];
			if (r.horizonteDoCentro) {
				const { tan: t, iDist: a } = r.horizonteDoCentro.perfil;
				s.push(t.buffer, a.buffer, r.horizonteDoCentro.maximas.buffer, r.alturaParaTransferir.buffer);
			}
			self.postMessage(n, s);
		} catch (n) {
			self.postMessage({
				tipo: "erro",
				mensagem: n?.message ?? String(n)
			});
		}
	});
})();
