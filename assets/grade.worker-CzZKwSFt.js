(function() {
	function t(t, e, a, n) {
		const r = new Float32Array(e * a);
		for (let o = 0, s = 0; o < r.length; o++, s += 4) r[o] = 0 === t[s + 3] ? NaN : t[s] * n.fr + t[s + 1] * n.fg + t[s + 2] * n.fb - n.deslocamento;
		return {
			largura: e,
			altura: a,
			cotas: r
		};
	}
	function e(t, e, a) {
		return 40075016.686 * Math.cos(e * Math.PI / 180) / (a * 2 ** t);
	}
	function a(t, e, a, n, [r, o, s, i]) {
		const { largura: l, altura: c, cotas: u } = t, f = 2 ** e, h = Array.from({ length: l }, (t, e) => {
			const n = (a + (e + .5) / l) / f * 360 - 180;
			return n >= r && n <= s;
		}), m = Array.from({ length: c }, (t, e) => {
			const a = 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (n + (e + .5) / c) / f))) / Math.PI;
			return a >= o && a <= i;
		});
		if (h.every(Boolean) && m.every(Boolean)) return t;
		const d = Float32Array.from(u);
		for (let M = 0, b = 0; M < c; M++) for (let t = 0; t < l; t++, b++) m[M] && h[t] || (d[b] = NaN);
		return {
			largura: l,
			altura: c,
			cotas: d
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
	function l(t, e, a, n) {
		const r = (n - e) * s, o = (a - t) * s, i = Math.sin(r / 2) ** 2 + Math.cos(e * s) * Math.cos(n * s) * Math.sin(o / 2) ** 2;
		return 12742e3 * Math.asin(Math.min(1, Math.sqrt(i)));
	}
	function c(t, a, n, r = 3e3) {
		const o = t.map(({ zoom: t, ate: r }) => ({
			ate: r,
			passo: .5 * e(t, a, n)
		})), s = o[o.length - 1];
		return (t) => {
			if (!(t < r)) return 1 / 0;
			for (const e of o) if (t <= e.ate) return e.passo;
			return s.passo;
		};
	}
	const u = .1, f = Math.round(3600), h = Math.PI / 180;
	function m(t, e) {
		const a = Math.sin(Math.max(-85.051129, Math.min(85.051129, e)) * Math.PI / 180);
		return {
			u: ((t + 180) % 360 + 360) % 360 / 360,
			v: .5 - Math.log((1 + a) / (1 - a)) / (4 * Math.PI)
		};
	}
	function d(t, e, a, n) {
		const r = a * e, o = n * e;
		return Math.floor(r) !== t.x || Math.floor(o) !== t.y ? NaN : function(t, e, a) {
			const { largura: n, altura: r, cotas: o } = t, s = Math.max(0, Math.min(n - 1, e - .5)), i = Math.max(0, Math.min(r - 1, a - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(n - 1, l + 1), f = Math.min(r - 1, c + 1), h = s - l, m = i - c;
			return (o[c * n + l] * (1 - h) + o[c * n + u] * h) * (1 - m) + (o[f * n + l] * (1 - h) + o[f * n + u] * h) * m;
		}(t, (r - t.x) * t.largura, (o - t.y) * t.altura);
	}
	function M(t, e, a, n, r) {
		const o = r * h, s = (n - a) * h;
		return (Math.atan2(Math.sin(s) * Math.cos(o), e * Math.sin(o) - t * Math.cos(o) * Math.cos(s)) / h % 360 + 360) % 360;
	}
	function b({ centro: t, distancias: e, normaisEmBytes: a = !1, baseDaNormalM: n = 30 }) {
		if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("montarGrade: centro inválido");
		if (!(e instanceof Float32Array) || e.length < 2) throw new Error("montarGrade: distancias deve ser um Float32Array com ao menos 2 valores");
		const o = e.length, c = new Float32Array(f * o).fill(NaN), b = {
			nAz: f,
			nDist: o,
			passoAzGraus: u,
			centro: [t[0], t[1]],
			distancias: e,
			cotaCentro: NaN,
			altura: c
		}, y = new Float64Array(f), p = new Float64Array(f);
		for (let r = 0; r < f; r++) y[r] = Math.sin(r * u * h), p[r] = Math.cos(r * u * h);
		const w = Math.sin(t[1] * h), N = Math.cos(t[1] * h), A = new Float64Array(o), v = new Float64Array(o);
		for (let s = 0; s < o; s++) A[s] = Math.sin(e[s] / r), v[s] = Math.cos(e[s] / r);
		let z = 1 / 0;
		const F = (e, a, n) => [t[0] + Math.atan2(y[e] * A[a] * N, v[a] - w * n) / h, Math.asin(n) / h], x = (t, e) => Math.max(-1, Math.min(1, w * v[e] + N * A[e] * p[t])), D = (t) => {
			let a = 0, n = o;
			for (; a < n;) {
				const r = a + n >> 1;
				e[r] < t ? a = r + 1 : n = r;
			}
			return a;
		};
		return {
			grade: b,
			amostrarFuncao(a) {
				const n = a(t[0], t[1], 0);
				b.cotaCentro = Number.isFinite(n) ? n : NaN;
				for (let t = 0; t < f; t++) {
					const n = t * o;
					for (let r = 0; r < o; r++) {
						const [o, s] = F(t, r, x(t, r)), i = a(o, s, e[r]);
						c[n + r] = Number.isFinite(i) ? i : NaN;
					}
				}
			},
			amostrarTile(e) {
				if (!(e?.z <= z)) throw new Error(`montarGrade: tiles fora de ordem (z${e?.z} depois de z${z}); o mais detalhado vem primeiro`);
				z = e.z;
				const a = 2 ** e.z, n = function(t, e, a) {
					const n = 2 ** t, r = (t) => Math.atan(Math.sinh(Math.PI * (1 - 2 * t / n))) / s;
					return {
						oeste: e / n * 360 - 180,
						leste: (e + 1) / n * 360 - 180,
						norte: r(a),
						sul: r(a + 1)
					};
				}(e.z, e.x, e.y), { perto: r, longe: g } = function(t, e) {
					const [a, n] = t, r = Math.max(e.oeste, Math.min(e.leste, a)), o = Math.max(e.sul, Math.min(e.norte, n));
					return {
						perto: r === a && o === n ? 0 : l(a, n, r, o),
						longe: Math.max(l(a, n, e.oeste, e.norte), l(a, n, e.leste, e.norte), l(a, n, e.oeste, e.sul), l(a, n, e.leste, e.sul))
					};
				}(t, n);
				if (0 === r && Number.isNaN(b.cotaCentro)) {
					const { u: n, v: r } = m(t[0], t[1]), o = d(e, a, n, r);
					Number.isFinite(o) && (b.cotaCentro = o);
				}
				const F = D(r - i(r)), x = D(g + i(g) + 1e-9) - 1;
				if (x < F) return {
					examinados: 0,
					gravados: 0
				};
				const [E, L] = function(e, a) {
					if (a < (e.norte - e.sul) * h * 6371e3) return null;
					const n = M(w, N, t[0], (e.oeste + e.leste) / 2, (e.norte + e.sul) / 2);
					let r = 1 / 0, o = -1 / 0;
					for (let l = 0; l <= 16; l++) {
						const a = l / 16, s = e.oeste + a * (e.leste - e.oeste), i = e.sul + a * (e.norte - e.sul);
						for (const [l, c] of [
							[s, e.norte],
							[s, e.sul],
							[e.oeste, i],
							[e.leste, i]
						]) {
							const e = (M(w, N, t[0], l, c) - n + 540) % 360 - 180;
							e < r && (r = e), e > o && (o = e);
						}
					}
					if (o - r > 170) return null;
					const s = Math.floor((n + r) / u) - 2, i = Math.ceil((n + o) / u) + 2;
					return [(s % f + f) % f, Math.min(f, i - s + 1)];
				}(n, r) ?? [0, f], P = 1e-9, I = Math.sin(n.sul * h) - P, C = Math.sin(n.norte * h) + P, T = Math.tan((n.oeste - t[0]) * h), B = Math.tan((n.leste - t[0]) * h);
				let $ = 0, G = 0;
				for (let s = 0; s < L; s++) {
					const n = (E + s) % f, r = n * o, i = y[n], l = p[n];
					for (let o = F; o <= x; o++) {
						if (!Number.isNaN(c[r + o])) continue;
						$++;
						const n = Math.max(-1, Math.min(1, w * v[o] + N * A[o] * l));
						if (n < I || n > C) continue;
						const s = i * A[o] * N, u = v[o] - w * n;
						if (s < u * T - P * u || s > u * B + P * u) continue;
						const { u: f, v: M } = m(t[0] + Math.atan2(s, u) / h, Math.asin(n) / h), b = d(e, a, f, M);
						Number.isNaN(b) || (c[r + o] = b, G++);
					}
				}
				return {
					examinados: $,
					gravados: G
				};
			},
			concluir(t) {
				const r = function(t, e, a, n, r = !1, o = 30) {
					const s = e.length, i = r ? new Int8Array(f * s * 3) : new Float32Array(f * s * 3), l = r ? 127 : 1, c = u * h, m = new Int32Array(s), d = new Int32Array(s), M = new Int32Array(s);
					for (let u = 0; u < s; u++) {
						let t = 1;
						for (; e[Math.min(s - 1, u + t)] - e[Math.max(0, u - t)] < o && (u - t > 0 || u + t < s - 1);) t++;
						m[u] = Math.max(0, u - t), d[u] = Math.min(s - 1, u + t);
						const a = (e[d[u]] - e[m[u]]) / 2;
						M[u] = Math.max(1, Math.min(f / 8, Math.ceil(a / (e[u] * c))));
					}
					const b = (e, a) => t[(e % f + f) % f * s + a];
					for (let u = 0; u < f; u++) for (let o = 0; o < s; o++) {
						const f = 3 * (u * s + o), h = t[u * s + o];
						if (Number.isNaN(h)) {
							i[f] = 0, i[f + 1] = 0, i[f + 2] = l;
							continue;
						}
						const y = m[o], p = d[o], w = g(y < o ? b(u, y) : NaN, h, p > o ? b(u, p) : NaN, e[o] - e[y], e[p] - e[o]), N = M[o], A = e[o] * Math.sin(N * c), v = g(b(u - N, o), h, b(u + N, o), A, A), z = w * a[u] + v * n[u], F = w * n[u] - v * a[u], x = 1 / Math.sqrt(z * z + F * F + 1);
						r ? (i[f] = Math.floor(127 * Math.fround(-z * x) + .5), i[f + 1] = Math.floor(127 * Math.fround(-F * x) + .5), i[f + 2] = Math.floor(127 * Math.fround(x) + .5)) : (i[f] = -z * x, i[f + 1] = -F * x, i[f + 2] = x);
					}
					return i;
				}(c, e, y, p, a, n), s = new Float64Array(o);
				for (let a = 0; a < o; a++) s[a] = t(e[a]);
				const i = new Float64Array(o);
				for (let a = 0; a < o; a++) i[a] = 1.1211516469717693e-8 * e[a] * e[a];
				let l = -1 / 0;
				for (let e = 0; e < f; e++) {
					const t = e * o;
					for (let e = 0; e < o; e++) {
						c[t + e] -= s[e];
						const a = c[t + e] - i[e];
						a > l && Number.isFinite(a) && (l = a);
					}
				}
				return {
					...b,
					normal: r,
					maximaGeometrica: l
				};
			}
		};
	}
	function g(t, e, a, n, r) {
		const o = !Number.isNaN(t), s = !Number.isNaN(a);
		return o && s ? (a - t) / (n + r) : s ? (a - e) / r : o ? (e - t) / n : 0;
	}
	const y = Object.freeze([
		500,
		1500,
		4e3
	]), p = (t) => t * (.5 + Math.random()), w = (t) => 408 === t || 429 === t || t >= 500;
	function N(t, e) {
		return new Promise((a) => {
			const n = "function" == typeof globalThis.addEventListener ? globalThis : null, r = () => {
				clearTimeout(s), n?.removeEventListener("online", o), e?.removeEventListener("abort", r), a();
			}, o = () => {
				clearTimeout(s), s = setTimeout(r, Math.min(t, 2e3 * Math.random()));
			};
			let s = setTimeout(r, t);
			n?.addEventListener("online", o, { once: !0 }), e?.addEventListener("abort", r, { once: !0 }), e?.aborted && r();
		});
	}
	function A(t) {
		const e = Number(t.headers?.get?.("retry-after"));
		return e > 0 ? 1e3 * e : 0;
	}
	const v = (t) => function(t, e = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - e) / 12742e3;
	}(t, n);
	async function z(e, n, { cache: r = null, sinal: s, esperas: i } = {}) {
		const { centro: l, alcance: u, aneis: f = o, limites: h = null } = e, m = e.fatores ?? function(t = {}) {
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
		}({ encoding: "mapbox" }), d = Number.isFinite(e.latitudeDeReferencia) ? e.latitudeDeReferencia : l[1], M = (t) => function({ centro: t, alcance: e, aneis: a = o, larguraPx: n }) {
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
				passoMaximo: c(a, t[1], n)
			});
		}({
			centro: [l[0], d],
			alcance: u,
			aneis: f,
			larguraPx: t
		}), g = e.tiles.map((t, e) => ({
			...t,
			i: e
		})).sort((t, e) => e.z - t.z || t.i - e.i), z = g.length, F = function() {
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
		}(), x = function({ esperas: t = y, silencioMs: e = 15e3, prazoMs: a = 3e4 } = {}) {
			let n = 0, r = 0, o = !1;
			const s = () => performance.now();
			async function i({ url: t, headers: a, sinal: n, prioridade: r, modo: o }, i) {
				const l = new AbortController(), c = () => l.abort();
				n?.addEventListener("abort", c, { once: !0 });
				const u = () => Math.min(e, Math.max(0, i - s()));
				let f = setTimeout(c, u());
				const h = (t = e) => {
					clearTimeout(f), f = setTimeout(c, t);
				};
				try {
					const e = await fetch(t, {
						headers: a,
						signal: l.signal,
						...r && { priority: r },
						...o && { mode: o }
					});
					h(u());
					const { status: n } = e, s = await async function(t, e) {
						if ("function" != typeof t.body?.getReader) return t.blob();
						const a = t.body.getReader(), n = [];
						for (;;) {
							const { done: r, value: o } = await a.read();
							if (r) return new Blob(n, { type: t.headers?.get?.("content-type") ?? "" });
							e(), n.push(o);
						}
					}(e, h);
					return 204 === n || 404 === n ? {
						ausente: !0,
						status: n
					} : e.ok ? s.size ? { blob: s } : {
						ausente: !0,
						status: n
					} : {
						falha: !0,
						status: n,
						passa: w(n),
						pedida: A(e)
					};
				} catch {
					return {
						falha: !0,
						passa: !n?.aborted
					};
				} finally {
					clearTimeout(f), n?.removeEventListener("abort", c);
				}
			}
			return { async pedir(e) {
				const { sinal: l } = e, c = n >= 6;
				if (c && (o || s() < r)) return { falha: !0 };
				c && (o = !0);
				const u = s() + a;
				try {
					for (let a = 0;; a++) {
						if (l?.aborted) return { falha: !0 };
						const { passa: o, pedida: c = 0, ...f } = await i(e, u);
						if (!f.falha) return n = 0, f;
						if (!o) return f;
						const h = Math.max(p(t[a] ?? 0), c && c + p(c / 2));
						if (a >= t.length || n >= 6 || s() + h >= u) return n++, r = s() + p(1e4), f;
						await N(h, l);
					}
				} finally {
					c && (o = !1);
				}
			} };
		}({ esperas: i });
		r?.abrir(e.chaveDaFonte ?? "");
		const D = g.map((t) => r?.ler(`${t.z}/${t.x}/${t.y}`) ?? null), E = D.filter(Boolean).length, L = g.map(() => {
			let t;
			return {
				promessa: new Promise((e) => {
					t = e;
				}),
				resolver: t
			};
		});
		let P = 0, I = 0, C = 0, T = 0, B = 0, $ = 0;
		const G = [], R = () => {
			for (; G.length && G[0].i < P + 12;) G.shift().continuar();
		}, O = (t) => t < P + 12 ? null : new Promise((e) => {
			G.push({
				i: t,
				continuar: e
			});
		}), q = performance.now();
		let S = q, j = 0;
		const k = Promise.all(Array.from({ length: Math.min(6, z) }, async () => {
			for (; j < z && !s?.aborted;) {
				const t = j++;
				if (D[t]) {
					I++, L[t].resolver(null);
					continue;
				}
				await O(t);
				const { url: e, headers: a } = g[t], { blob: r = null, falha: o } = await x.pedir({
					url: e,
					headers: a,
					sinal: s
				});
				I++, o && C++, r && (T += r.size, B += r.size, $ = Math.max($, B)), S = performance.now(), n({
					tipo: "progresso",
					baixados: I,
					total: z,
					bytes: T
				}), L[t].resolver(r);
			}
		}));
		let H = null, J = 0, K = 0, Q = 0, U = 0, V = 0;
		const W = (t) => {
			J++, H ?? (H = b({
				centro: l,
				distancias: M(t.largura),
				normaisEmBytes: !0
			})), H.amostrarTile(t);
		};
		let X = q;
		const Y = async () => {
			s && (performance.now() - X > 50 && (await new Promise((t) => {
				setTimeout(t, 0);
			}), X = performance.now()), s.throwIfAborted());
		};
		for (let o = 0; o < z; o++) {
			await Y();
			let e = await L[o].promessa;
			if (L[o].promessa = null, P++, R(), D[o]) {
				const t = performance.now();
				W(D[o]), D[o] = null, Q += performance.now() - t;
				continue;
			}
			if (!e) continue;
			const n = e.size;
			let s = null;
			const i = performance.now();
			try {
				const n = await F(e), r = t(n.rgba, n.largura, n.altura, m);
				U = Math.max(U, n.rgba.byteLength + r.cotas.byteLength), V += r.cotas.byteLength;
				const { z: i, x: l, y: c } = g[o];
				s = {
					z: i,
					x: l,
					y: c,
					...h ? a(r, i, l, c, h) : r
				};
			} catch (ot) {
				s = null;
			}
			e = null, B -= n;
			const l = performance.now();
			K += l - i, s && (W(s), r?.guardar(`${s.z}/${s.x}/${s.y}`, s), s = null, Q += performance.now() - l);
		}
		if (await k, await Y(), !J && C) throw new Error("O relevo não veio: a rede ou o servidor não respondeu.");
		const Z = performance.now();
		H || (H = b({
			centro: l,
			distancias: M(512),
			normaisEmBytes: !0
		}));
		const _ = H.concluir(v), tt = e.alturaEmMovimento;
		let et = 0;
		if (Number.isFinite(tt)) {
			const t = function(t, e) {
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
			}(_, tt), e = function({ nAz: t, nDist: e, altura: a }) {
				const n = Math.ceil(e / 32), r = new Float32Array(t * n).fill(-1 / 0);
				for (let o = 0; o < t; o++) {
					const t = o * e;
					for (let s = 0; s < e; s++) {
						const e = o * n + Math.floor(s / 32), i = a[t + s];
						i > r[e] && (r[e] = i);
					}
				}
				return r;
			}(_);
			_.horizonteDoCentro = {
				alturaDoOlho: tt,
				perfil: t,
				maximas: e
			}, _.alturaParaTransferir = _.altura.slice(), et = e.byteLength + t.tan.byteLength + t.iDist.byteLength + _.alturaParaTransferir.byteLength;
		}
		e.copiaParaEdificacoes && (_.alturaParaEdificacoes = _.altura.slice(), et += _.alturaParaEdificacoes.byteLength);
		const at = e.setores ? function(t, e) {
			const a = t.nDist + 1, n = new Int32Array(e.length);
			let r = 0;
			e.forEach((t, e) => {
				n[e] = r, r += t.nCols * a;
			});
			const o = new Float32Array(r), s = new Int8Array(3 * r);
			return e.forEach((e, a) => function(t, e, a, n, r, o = 0) {
				const { nAz: s, nDist: i, cotaCentro: l, altura: c, normal: u } = t, f = u instanceof Int8Array;
				for (let h = 0; h < a; h++) {
					const t = (e + h) % s * i, m = c[t], d = o + h;
					n[d] = Number.isNaN(m) ? l : Math.min(l, m), r[3 * d] = 0, r[3 * d + 1] = 0, r[3 * d + 2] = 127;
					for (let e = 0; e < i; e++) {
						const o = d + (e + 1) * a, s = c[t + e];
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
		}(_, e.setores) : null;
		at && (et += at.alt.byteLength + at.nor.byteLength);
		const nt = performance.now();
		Q += nt - Z;
		const rt = _.altura.byteLength + _.normal.byteLength + _.distancias.byteLength + et;
		return {
			tipo: "pronto",
			grade: _,
			malha: at,
			tempos: {
				downloadMs: S - q,
				decodeMs: K,
				gradeMs: Q,
				totalMs: nt - q
			},
			bytes: T,
			tiles: {
				pedidos: z,
				recebidos: J,
				falhas: z - J,
				...C && { quebrados: C },
				...r && { guardados: E }
			},
			memoria: {
				gradeBytes: rt,
				picoTilesBytes: U,
				picoBlobsBytes: $,
				tilesDecodificadosBytes: V,
				...r && { cacheBytes: r.bytes }
			}
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		let t = null;
		const e = /* @__PURE__ */ new Map();
		self.onmessage = async ({ data: a }) => {
			const { id: n } = a;
			if ("cancelar" === a.tipo) return void e.get(n)?.abort();
			const r = {};
			if (a.tetoDoCache > 0) {
				t ?? (t = function(t) {
					const e = /* @__PURE__ */ new Map();
					let a = 0, n = 0, r = null;
					function o() {
						e.clear(), a = 0;
					}
					return {
						abrir(t) {
							n++, t !== r && o(), r = t;
						},
						ler(t) {
							const a = e.get(t);
							return a ? (e.delete(t), e.set(t, a), a.carga = n, a.tile) : null;
						},
						guardar(r, o) {
							const s = o.cotas.byteLength;
							if (!(e.has(r) || s > t)) {
								for (const [r, o] of e) {
									if (a + s <= t) break;
									o.carga !== n && (e.delete(r), a -= o.tile.cotas.byteLength);
								}
								a + s > t || (e.set(r, {
									tile: o,
									carga: n
								}), a += s);
							}
						},
						esvaziar: o,
						get bytes() {
							return a;
						},
						get tamanho() {
							return e.size;
						}
					};
				}(a.tetoDoCache));
				const o = new AbortController();
				e.set(n, o), Object.assign(r, {
					cache: t,
					sinal: o.signal
				});
			}
			try {
				const t = {
					...await z(a, (t) => self.postMessage({
						...t,
						id: n
					}), r),
					id: n
				}, { grade: e, malha: o } = t, s = [
					e.altura.buffer,
					e.normal.buffer,
					e.distancias.buffer
				];
				if (e.horizonteDoCentro) {
					const { tan: t, iDist: a } = e.horizonteDoCentro.perfil;
					s.push(t.buffer, a.buffer, e.horizonteDoCentro.maximas.buffer, e.alturaParaTransferir.buffer);
				}
				e.alturaParaEdificacoes && s.push(e.alturaParaEdificacoes.buffer), o && s.push(o.alt.buffer, o.nor.buffer, o.inicios.buffer), self.postMessage(t, s);
			} catch (o) {
				self.postMessage({
					tipo: "erro",
					id: n,
					mensagem: o?.message ?? String(o)
				});
			} finally {
				e.delete(n);
			}
		};
	}
})();
