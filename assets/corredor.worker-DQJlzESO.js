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
	function e(t, e, a, r) {
		const n = new Float32Array(e * a);
		for (let o = 0, s = 0; o < n.length; o++, s += 4) n[o] = 0 === t[s + 3] ? NaN : t[s] * r.fr + t[s + 1] * r.fg + t[s + 2] * r.fb - r.deslocamento;
		return {
			largura: e,
			altura: a,
			cotas: n
		};
	}
	function a(t, e, a, r) {
		const n = 2 ** a, o = Math.max(-85.051129, Math.min(85.051129, e)), s = (function(t) {
			const e = t + 180;
			if (e >= 0 && e < 360) {
				const t = e + 360;
				return (t < 720 ? t - 360 : 0) - 180;
			}
			return ((t + 180) % 360 + 360) % 360 - 180;
		}(t) + 180) / 360 * n, i = Math.sin(o * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * n, c = Math.min(n - 1, Math.max(0, Math.floor(s))), u = Math.min(n - 1, Math.max(0, Math.floor(l))), f = (t) => Math.min(r, Math.max(0, t * r));
		return {
			z: a,
			x: c,
			y: u,
			px: f(s - c),
			py: f(l - u)
		};
	}
	function r(t, e, a) {
		return `${t}/${e}/${a}`;
	}
	function n(t, e, a) {
		return 40075016.686 * Math.cos(e * Math.PI / 180) / (a * 2 ** t);
	}
	function o(t, e, a, r, [n, o, s, i]) {
		const { largura: l, altura: c, cotas: u } = t, f = 2 ** e, h = Array.from({ length: l }, (t, e) => {
			const r = (a + (e + .5) / l) / f * 360 - 180;
			return r >= n && r <= s;
		}), m = Array.from({ length: c }, (t, e) => {
			const a = 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (r + (e + .5) / c) / f))) / Math.PI;
			return a >= o && a <= i;
		});
		if (h.every(Boolean) && m.every(Boolean)) return t;
		const d = Float32Array.from(u);
		for (let M = 0, g = 0; M < c; M++) for (let t = 0; t < l; t++, g++) m[M] && h[t] || (d[g] = NaN);
		return {
			largura: l,
			altura: c,
			cotas: d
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
	function f(t, e, a, r) {
		const n = (r - e) * c, o = (a - t) * c, s = Math.sin(n / 2) ** 2 + Math.cos(e * c) * Math.cos(r * c) * Math.sin(o / 2) ** 2;
		return 12742e3 * Math.asin(Math.min(1, Math.sqrt(s)));
	}
	function h(t, e, a) {
		const r = 2 ** t, n = (t) => Math.atan(Math.sinh(Math.PI * (1 - 2 * t / r))) / c;
		return {
			oeste: e / r * 360 - 180,
			leste: (e + 1) / r * 360 - 180,
			norte: n(a),
			sul: n(a + 1)
		};
	}
	function m(t, e) {
		const [a, r] = t, n = Math.max(e.oeste, Math.min(e.leste, a)), o = Math.max(e.sul, Math.min(e.norte, r));
		return {
			perto: n === a && o === r ? 0 : f(a, r, n, o),
			longe: Math.max(f(a, r, e.oeste, e.norte), f(a, r, e.leste, e.norte), f(a, r, e.oeste, e.sul), f(a, r, e.leste, e.sul))
		};
	}
	function d(t, e, a, r = 3e3) {
		const o = t.map(({ zoom: t, ate: r }) => ({
			ate: r,
			passo: .5 * n(t, e, a)
		})), s = o[o.length - 1];
		return (t) => {
			if (!(t < r)) return 1 / 0;
			for (const e of o) if (t <= e.ate) return e.passo;
			return s.passo;
		};
	}
	const M = .1, g = Math.round(3600), p = Math.PI / 180;
	function y(t, e) {
		const a = Math.sin(Math.max(-85.051129, Math.min(85.051129, e)) * Math.PI / 180);
		return {
			u: ((t + 180) % 360 + 360) % 360 / 360,
			v: .5 - Math.log((1 + a) / (1 - a)) / (4 * Math.PI)
		};
	}
	function b(t, e, a, r) {
		const n = a * e, o = r * e;
		return Math.floor(n) !== t.x || Math.floor(o) !== t.y ? NaN : function(t, e, a) {
			const { largura: r, altura: n, cotas: o } = t, s = Math.max(0, Math.min(r - 1, e - .5)), i = Math.max(0, Math.min(n - 1, a - .5)), l = Math.floor(s), c = Math.floor(i), u = Math.min(r - 1, l + 1), f = Math.min(n - 1, c + 1), h = s - l, m = i - c;
			return (o[c * r + l] * (1 - h) + o[c * r + u] * h) * (1 - m) + (o[f * r + l] * (1 - h) + o[f * r + u] * h) * m;
		}(t, (n - t.x) * t.largura, (o - t.y) * t.altura);
	}
	function w(t, e, a, r, n) {
		const o = n * p, s = (r - a) * p;
		return (Math.atan2(Math.sin(s) * Math.cos(o), e * Math.sin(o) - t * Math.cos(o) * Math.cos(s)) / p % 360 + 360) % 360;
	}
	function N({ centro: t, distancias: e, normaisEmBytes: a = !1, baseDaNormalM: r = 30 }) {
		if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("montarGrade: centro inválido");
		if (!(e instanceof Float32Array) || e.length < 2) throw new Error("montarGrade: distancias deve ser um Float32Array com ao menos 2 valores");
		const n = e.length, o = new Float32Array(g * n).fill(NaN), s = {
			nAz: g,
			nDist: n,
			passoAzGraus: M,
			centro: [t[0], t[1]],
			distancias: e,
			cotaCentro: NaN,
			altura: o
		}, l = new Float64Array(g), c = new Float64Array(g);
		for (let i = 0; i < g; i++) l[i] = Math.sin(i * M * p), c[i] = Math.cos(i * M * p);
		const f = Math.sin(t[1] * p), d = Math.cos(t[1] * p), N = new Float64Array(n), z = new Float64Array(n);
		for (let u = 0; u < n; u++) N[u] = Math.sin(e[u] / i), z[u] = Math.cos(e[u] / i);
		let v = 1 / 0;
		const A = (e, a, r) => [t[0] + Math.atan2(l[e] * N[a] * d, z[a] - f * r) / p, Math.asin(r) / p], F = (t, e) => Math.max(-1, Math.min(1, f * z[e] + d * N[e] * c[t])), D = (t) => {
			let a = 0, r = n;
			for (; a < r;) {
				const n = a + r >> 1;
				e[n] < t ? a = n + 1 : r = n;
			}
			return a;
		};
		return {
			grade: s,
			amostrarFuncao(a) {
				const r = a(t[0], t[1], 0);
				s.cotaCentro = Number.isFinite(r) ? r : NaN;
				for (let t = 0; t < g; t++) {
					const r = t * n;
					for (let s = 0; s < n; s++) {
						const [n, i] = A(t, s, F(t, s)), l = a(n, i, e[s]);
						o[r + s] = Number.isFinite(l) ? l : NaN;
					}
				}
			},
			amostrarTile(e) {
				if (!(e?.z <= v)) throw new Error(`montarGrade: tiles fora de ordem (z${e?.z} depois de z${v}); o mais detalhado vem primeiro`);
				v = e.z;
				const a = 2 ** e.z, r = h(e.z, e.x, e.y), { perto: i, longe: x } = m(t, r);
				if (0 === i && Number.isNaN(s.cotaCentro)) {
					const { u: r, v: n } = y(t[0], t[1]), o = b(e, a, r, n);
					Number.isFinite(o) && (s.cotaCentro = o);
				}
				const A = D(i - u(i)), F = D(x + u(x) + 1e-9) - 1;
				if (F < A) return {
					examinados: 0,
					gravados: 0
				};
				const [E, P] = function(e, a) {
					if (a < (e.norte - e.sul) * p * 6371e3) return null;
					const r = w(f, d, t[0], (e.oeste + e.leste) / 2, (e.norte + e.sul) / 2);
					let n = 1 / 0, o = -1 / 0;
					for (let l = 0; l <= 16; l++) {
						const a = l / 16, s = e.oeste + a * (e.leste - e.oeste), i = e.sul + a * (e.norte - e.sul);
						for (const [l, c] of [
							[s, e.norte],
							[s, e.sul],
							[e.oeste, i],
							[e.leste, i]
						]) {
							const e = (w(f, d, t[0], l, c) - r + 540) % 360 - 180;
							e < n && (n = e), e > o && (o = e);
						}
					}
					if (o - n > 170) return null;
					const s = Math.floor((r + n) / M) - 2, i = Math.ceil((r + o) / M) + 2;
					return [(s % g + g) % g, Math.min(g, i - s + 1)];
				}(r, i) ?? [0, g], C = 1e-9, I = Math.sin(r.sul * p) - C, L = Math.sin(r.norte * p) + C, T = Math.tan((r.oeste - t[0]) * p), B = Math.tan((r.leste - t[0]) * p);
				let $ = 0, O = 0;
				for (let s = 0; s < P; s++) {
					const r = (E + s) % g, i = r * n, u = l[r], h = c[r];
					for (let n = A; n <= F; n++) {
						if (!Number.isNaN(o[i + n])) continue;
						$++;
						const r = Math.max(-1, Math.min(1, f * z[n] + d * N[n] * h));
						if (r < I || r > L) continue;
						const s = u * N[n] * d, l = z[n] - f * r;
						if (s < l * T - C * l || s > l * B + C * l) continue;
						const { u: c, v: m } = y(t[0] + Math.atan2(s, l) / p, Math.asin(r) / p), M = b(e, a, c, m);
						Number.isNaN(M) || (o[i + n] = M, O++);
					}
				}
				return {
					examinados: $,
					gravados: O
				};
			},
			concluir(t) {
				const i = function(t, e, a, r, n = !1, o = 30) {
					const s = e.length, i = n ? new Int8Array(g * s * 3) : new Float32Array(g * s * 3), l = n ? 127 : 1, c = M * p, u = new Int32Array(s), f = new Int32Array(s), h = new Int32Array(s);
					for (let d = 0; d < s; d++) {
						let t = 1;
						for (; e[Math.min(s - 1, d + t)] - e[Math.max(0, d - t)] < o && (d - t > 0 || d + t < s - 1);) t++;
						u[d] = Math.max(0, d - t), f[d] = Math.min(s - 1, d + t);
						const a = (e[f[d]] - e[u[d]]) / 2;
						h[d] = Math.max(1, Math.min(g / 8, Math.ceil(a / (e[d] * c))));
					}
					const m = (e, a) => t[(e % g + g) % g * s + a];
					for (let d = 0; d < g; d++) for (let o = 0; o < s; o++) {
						const M = 3 * (d * s + o), g = t[d * s + o];
						if (Number.isNaN(g)) {
							i[M] = 0, i[M + 1] = 0, i[M + 2] = l;
							continue;
						}
						const p = u[o], y = f[o], b = x(p < o ? m(d, p) : NaN, g, y > o ? m(d, y) : NaN, e[o] - e[p], e[y] - e[o]), w = h[o], N = e[o] * Math.sin(w * c), z = x(m(d - w, o), g, m(d + w, o), N, N), v = b * a[d] + z * r[d], A = b * r[d] - z * a[d], F = 1 / Math.sqrt(v * v + A * A + 1);
						n ? (i[M] = Math.floor(127 * Math.fround(-v * F) + .5), i[M + 1] = Math.floor(127 * Math.fround(-A * F) + .5), i[M + 2] = Math.floor(127 * Math.fround(F) + .5)) : (i[M] = -v * F, i[M + 1] = -A * F, i[M + 2] = F);
					}
					return i;
				}(o, e, l, c, a, r), u = new Float64Array(n);
				for (let a = 0; a < n; a++) u[a] = t(e[a]);
				const f = new Float64Array(n);
				for (let a = 0; a < n; a++) f[a] = 1.1211516469717693e-8 * e[a] * e[a];
				let h = -1 / 0;
				for (let e = 0; e < g; e++) {
					const t = e * n;
					for (let e = 0; e < n; e++) {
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
	function x(t, e, a, r, n) {
		const o = !Number.isNaN(t), s = !Number.isNaN(a);
		return o && s ? (a - t) / (r + n) : s ? (a - e) / n : o ? (e - t) / r : 0;
	}
	function z(t, e) {
		const { nAz: a, nDist: r, distancias: n, cotaCentro: o, altura: s } = t, i = new Float32Array(a).fill(-1 / 0), l = new Int32Array(a).fill(-1), c = o + (Number.isFinite(e) ? e : 0);
		if (!Number.isFinite(c)) return {
			tan: i,
			iDist: l
		};
		const u = new Float64Array(r);
		for (let f = 0; f < r; f++) u[f] = 1 / n[f];
		for (let f = 0; f < a; f++) {
			const t = f * r;
			let e = -1 / 0, a = -1;
			for (let n = 0; n < r; n++) {
				const r = (s[t + n] - c) * u[n];
				r > e && (e = r, a = n);
			}
			i[f] = e, l[f] = a;
		}
		return {
			tan: i,
			iDist: l
		};
	}
	const v = Object.freeze([
		500,
		1500,
		4e3
	]), A = (t) => t * (.5 + Math.random()), F = (t) => 408 === t || 429 === t || t >= 500;
	function D(t, e) {
		return new Promise((a) => {
			const r = "function" == typeof globalThis.addEventListener ? globalThis : null, n = () => {
				clearTimeout(s), r?.removeEventListener("online", o), e?.removeEventListener("abort", n), a();
			}, o = () => {
				clearTimeout(s), s = setTimeout(n, Math.min(t, 2e3 * Math.random()));
			};
			let s = setTimeout(n, t);
			r?.addEventListener("online", o, { once: !0 }), e?.addEventListener("abort", n, { once: !0 }), e?.aborted && n();
		});
	}
	function E(t) {
		const e = Number(t.headers?.get?.("retry-after"));
		return e > 0 ? 1e3 * e : 0;
	}
	function P({ esperas: t = v, silencioMs: e = 15e3, prazoMs: a = 3e4 } = {}) {
		let r = 0, n = 0, o = !1;
		const s = () => performance.now();
		async function i({ url: t, headers: a, sinal: r, prioridade: n, modo: o }, i) {
			const l = new AbortController(), c = () => l.abort();
			r?.addEventListener("abort", c, { once: !0 });
			const u = () => Math.min(e, Math.max(0, i - s()));
			let f = setTimeout(c, u());
			const h = (t = e) => {
				clearTimeout(f), f = setTimeout(c, t);
			};
			try {
				const e = await fetch(t, {
					headers: a,
					signal: l.signal,
					...n && { priority: n },
					...o && { mode: o }
				});
				h(u());
				const { status: r } = e, s = await async function(t, e) {
					if ("function" != typeof t.body?.getReader) return t.blob();
					const a = t.body.getReader(), r = [];
					for (;;) {
						const { done: n, value: o } = await a.read();
						if (n) return new Blob(r, { type: t.headers?.get?.("content-type") ?? "" });
						e(), r.push(o);
					}
				}(e, h);
				return 204 === r || 404 === r ? {
					ausente: !0,
					status: r
				} : e.ok ? s.size ? { blob: s } : {
					ausente: !0,
					status: r
				} : {
					falha: !0,
					status: r,
					passa: F(r),
					pedida: E(e)
				};
			} catch {
				return {
					falha: !0,
					passa: !r?.aborted
				};
			} finally {
				clearTimeout(f), r?.removeEventListener("abort", c);
			}
		}
		return { async pedir(e) {
			const { sinal: l } = e, c = r >= 6;
			if (c && (o || s() < n)) return { falha: !0 };
			c && (o = !0);
			const u = s() + a;
			try {
				for (let a = 0;; a++) {
					if (l?.aborted) return { falha: !0 };
					const { passa: o, pedida: c = 0, ...f } = await i(e, u);
					if (!f.falha) return r = 0, f;
					if (!o) return f;
					const h = Math.max(A(t[a] ?? 0), c && c + A(c / 2));
					if (a >= t.length || r >= 6 || s() + h >= u) return r++, n = s() + A(1e4), f;
					await D(h, l);
				}
			} finally {
				c && (o = !1);
			}
		} };
	}
	function C(t, e) {
		const a = t.nDist + 1, r = new Int32Array(e.length);
		let n = 0;
		e.forEach((t, e) => {
			r[e] = n, n += t.nCols * a;
		});
		const o = new Float32Array(n), s = new Int8Array(3 * n);
		return e.forEach((e, a) => function(t, e, a, r, n, o = 0) {
			const { nAz: s, nDist: i, cotaCentro: l, altura: c, normal: u } = t, f = u instanceof Int8Array;
			for (let h = 0; h < a; h++) {
				const t = (e + h) % s * i, m = c[t], d = o + h;
				r[d] = Number.isNaN(m) ? l : Math.min(l, m), n[3 * d] = 0, n[3 * d + 1] = 0, n[3 * d + 2] = 127;
				for (let e = 0; e < i; e++) {
					const o = d + (e + 1) * a, s = c[t + e];
					r[o] = Number.isNaN(s) ? -1e6 : s;
					const i = 3 * (t + e);
					f ? (n[3 * o] = u[i], n[3 * o + 1] = u[i + 1], n[3 * o + 2] = u[i + 2]) : (n[3 * o] = Math.round(127 * u[i]), n[3 * o + 1] = Math.round(127 * u[i + 1]), n[3 * o + 2] = Math.round(127 * u[i + 2]));
				}
			}
		}(t, e.i0, e.nCols, o, s, r[a])), {
			alt: o,
			nor: s,
			inicios: r,
			nLinhas: a
		};
	}
	function I({ centro: t, alcance: e, aneis: a = l, larguraPx: r }) {
		return function({ inicio: t = 2, fim: e = 1e5, razao: a = 1.01, passoMaximo: r } = {}) {
			if (!(Number.isFinite(t) && t > 0)) throw new Error(`distanciasDaGrade: inicio inválido (${t})`);
			if (!(Number.isFinite(e) && e > t)) throw new Error(`distanciasDaGrade: fim inválido (${e})`);
			if (!(Number.isFinite(a) && a > 1)) throw new Error(`distanciasDaGrade: razao inválida (${a})`);
			const n = "function" == typeof r ? r : () => r ?? 1 / 0, o = [];
			for (let s = t; s < e;) {
				o.push(s);
				const t = n(s);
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
			passoMaximo: d(a, t[1], r)
		});
	}
	const L = (t) => function(t, e = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - e) / 12742e3;
	}(t, s);
	function T() {
		let t = null, e = null;
		return async (a) => {
			const r = await createImageBitmap(a, {
				premultiplyAlpha: "none",
				colorSpaceConversion: "none"
			}), { width: n, height: o } = r;
			return t && t.width === n && t.height === o || (t = new OffscreenCanvas(n, o), e = t.getContext("2d", { willReadFrequently: !0 })), e.clearRect(0, 0, n, o), e.drawImage(r, 0, 0), r.close(), {
				rgba: e.getImageData(0, 0, n, o).data,
				largura: n,
				altura: o
			};
		};
	}
	async function B(a, r, { cache: n = null, sinal: s, esperas: i } = {}) {
		const { centro: c, alcance: u, aneis: f = l, limites: h = null } = a, m = a.fatores ?? t({ encoding: "mapbox" }), d = Number.isFinite(a.latitudeDeReferencia) ? a.latitudeDeReferencia : c[1], M = (t) => I({
			centro: [c[0], d],
			alcance: u,
			aneis: f,
			larguraPx: t
		}), g = a.tiles.map((t, e) => ({
			...t,
			i: e
		})).sort((t, e) => e.z - t.z || t.i - e.i), p = g.length, y = T(), b = P({ esperas: i });
		n?.abrir(a.chaveDaFonte ?? "");
		const w = g.map((t) => n?.ler(`${t.z}/${t.x}/${t.y}`) ?? null), x = w.filter(Boolean).length, v = g.map(() => {
			let t;
			return {
				promessa: new Promise((e) => {
					t = e;
				}),
				resolver: t
			};
		});
		let A = 0, F = 0, D = 0, E = 0, B = 0, $ = 0;
		const O = [], R = () => {
			for (; O.length && O[0].i < A + 12;) O.shift().continuar();
		}, G = (t) => t < A + 12 ? null : new Promise((e) => {
			O.push({
				i: t,
				continuar: e
			});
		}), S = performance.now();
		let q = S, j = 0;
		const k = Promise.all(Array.from({ length: Math.min(6, p) }, async () => {
			for (; j < p && !s?.aborted;) {
				const t = j++;
				if (w[t]) {
					F++, v[t].resolver(null);
					continue;
				}
				await G(t);
				const { url: e, headers: a } = g[t], { blob: n = null, falha: o } = await b.pedir({
					url: e,
					headers: a,
					sinal: s
				});
				F++, o && D++, n && (E += n.size, B += n.size, $ = Math.max($, B)), q = performance.now(), r({
					tipo: "progresso",
					baixados: F,
					total: p,
					bytes: E
				}), v[t].resolver(n);
			}
		}));
		let V = null, _ = 0, H = 0, J = 0, K = 0, Q = 0;
		const U = (t) => {
			_++, V ?? (V = N({
				centro: c,
				distancias: M(t.largura),
				normaisEmBytes: !0
			})), V.amostrarTile(t);
		};
		let W = S;
		const X = async () => {
			s && (performance.now() - W > 50 && (await new Promise((t) => {
				setTimeout(t, 0);
			}), W = performance.now()), s.throwIfAborted());
		};
		for (let t = 0; t < p; t++) {
			await X();
			let a = await v[t].promessa;
			if (v[t].promessa = null, A++, R(), w[t]) {
				const e = performance.now();
				U(w[t]), w[t] = null, J += performance.now() - e;
				continue;
			}
			if (!a) continue;
			const r = a.size;
			let s = null;
			const i = performance.now();
			try {
				const r = await y(a), n = e(r.rgba, r.largura, r.altura, m);
				K = Math.max(K, r.rgba.byteLength + n.cotas.byteLength), Q += n.cotas.byteLength;
				const { z: i, x: l, y: c } = g[t];
				s = {
					z: i,
					x: l,
					y: c,
					...h ? o(n, i, l, c, h) : n
				};
			} catch (ot) {
				s = null;
			}
			a = null, B -= r;
			const l = performance.now();
			H += l - i, s && (U(s), n?.guardar(`${s.z}/${s.x}/${s.y}`, s), s = null, J += performance.now() - l);
		}
		if (await k, await X(), !_ && D) throw new Error("O relevo não veio: a rede ou o servidor não respondeu.");
		const Y = performance.now();
		V || (V = N({
			centro: c,
			distancias: M(512),
			normaisEmBytes: !0
		}));
		const Z = V.concluir(L), tt = a.alturaEmMovimento;
		let et = 0;
		if (Number.isFinite(tt)) {
			const t = z(Z, tt), e = function({ nAz: t, nDist: e, altura: a }) {
				const r = Math.ceil(e / 32), n = new Float32Array(t * r).fill(-1 / 0);
				for (let o = 0; o < t; o++) {
					const t = o * e;
					for (let s = 0; s < e; s++) {
						const e = o * r + Math.floor(s / 32), i = a[t + s];
						i > n[e] && (n[e] = i);
					}
				}
				return n;
			}(Z);
			Z.horizonteDoCentro = {
				alturaDoOlho: tt,
				perfil: t,
				maximas: e
			}, Z.alturaParaTransferir = Z.altura.slice(), et = e.byteLength + t.tan.byteLength + t.iDist.byteLength + Z.alturaParaTransferir.byteLength;
		}
		a.copiaParaEdificacoes && (Z.alturaParaEdificacoes = Z.altura.slice(), et += Z.alturaParaEdificacoes.byteLength);
		const at = a.setores ? C(Z, a.setores) : null;
		at && (et += at.alt.byteLength + at.nor.byteLength);
		const rt = performance.now();
		J += rt - Y;
		const nt = Z.altura.byteLength + Z.normal.byteLength + Z.distancias.byteLength + et;
		return {
			tipo: "pronto",
			grade: Z,
			malha: at,
			tempos: {
				downloadMs: q - S,
				decodeMs: H,
				gradeMs: J,
				totalMs: rt - S
			},
			bytes: E,
			tiles: {
				pedidos: p,
				recebidos: _,
				falhas: p - _,
				...D && { quebrados: D },
				...n && { guardados: x }
			},
			memoria: {
				gradeBytes: nt,
				picoTilesBytes: K,
				picoBlobsBytes: $,
				tilesDecodificadosBytes: Q,
				...n && { cacheBytes: n.bytes }
			}
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		let t = null;
		const e = /* @__PURE__ */ new Map();
		self.onmessage = async ({ data: a }) => {
			const { id: r } = a;
			if ("cancelar" === a.tipo) return void e.get(r)?.abort();
			const n = {};
			if (a.tetoDoCache > 0) {
				t ?? (t = function(t) {
					const e = /* @__PURE__ */ new Map();
					let a = 0, r = 0, n = null;
					function o() {
						e.clear(), a = 0;
					}
					return {
						abrir(t) {
							r++, t !== n && o(), n = t;
						},
						ler(t) {
							const a = e.get(t);
							return a ? (e.delete(t), e.set(t, a), a.carga = r, a.tile) : null;
						},
						guardar(n, o) {
							const s = o.cotas.byteLength;
							if (!(e.has(n) || s > t)) {
								for (const [n, o] of e) {
									if (a + s <= t) break;
									o.carga !== r && (e.delete(n), a -= o.tile.cotas.byteLength);
								}
								a + s > t || (e.set(n, {
									tile: o,
									carga: r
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
				e.set(r, o), Object.assign(n, {
					cache: t,
					sinal: o.signal
				});
			}
			try {
				const t = {
					...await B(a, (t) => self.postMessage({
						...t,
						id: r
					}), n),
					id: r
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
					id: r,
					mensagem: o?.message ?? String(o)
				});
			} finally {
				e.delete(r);
			}
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		const n = function({ obterTile: n, esperas: s } = {}) {
			const f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
			let M = l, g = 1e5, p = null, w = null, x = null, v = 0, A = !1;
			function F() {
				f.clear(), d.clear(), w = null, x = null, v = 0;
			}
			return {
				carregar: async function(a, i = () => {}) {
					F(), M = a.aneis ?? l, g = a.alcance ?? M[M.length - 1].ate, p = a.limites ?? null, A = !0 === a.normaisEmFloat;
					const c = a.fatores ?? t({ encoding: "mapbox" }), u = n ?? function(t, a, r) {
						const n = T(), s = P({ esperas: r });
						return async ({ z: r, x: i, y: l, url: c, headers: u }) => {
							const f = await s.pedir({
								url: c,
								headers: u
							});
							if (!f.blob) return f.falha ? {
								falha: !0,
								definitiva: !0
							} : { ausente: !0 };
							try {
								const s = await n(f.blob), c = e(s.rgba, s.largura, s.altura, t);
								return {
									tile: {
										z: r,
										x: i,
										y: l,
										...a ? o(c, r, i, l, a) : c
									},
									bytes: f.blob.size
								};
							} catch (h) {
								return { falha: !0 };
							}
						};
					}(c, p, s), h = a.tiles, m = h.length, N = performance.now();
					let z = 0, D = 0, E = 0, C = 0;
					if (await Promise.all(Array.from({ length: Math.min(6, m) }, async () => {
						for (; C < m;) {
							const t = h[C++];
							let e = { falha: !0 };
							for (let r = 0; r < 2 && e.falha && !e.definitiva; r++) e = await u(t);
							const a = r(t.z, t.x, t.y);
							e.tile ? (f.set(a, e.tile), v += e.tile.cotas.byteLength, D += e.bytes ?? 0) : e.ausente ? d.add(a) : E++, z++, i({
								tipo: "progresso",
								feitos: z,
								total: m,
								bytes: D
							});
						}
					})), E > 0 || 0 === f.size) throw F(), Object.assign(/* @__PURE__ */ new Error("Não foi possível carregar o relevo da rota. Verifique a conexão e abra o sobrevoo de novo."), {
						codigo: "CORREDOR_INCOMPLETO",
						falhas: E,
						total: m
					});
					const L = f.values().next().value?.largura ?? 512;
					return w = I({
						centro: [0, Number.isFinite(a.latitudeDeReferencia) ? a.latitudeDeReferencia : 0],
						alcance: g,
						aneis: M,
						larguraPx: L
					}), x = function(t) {
						const e = /* @__PURE__ */ new Map();
						for (const r of t) e.has(r.z) || e.set(r.z, []), e.get(r.z).push(r);
						const a = [...e.entries()].sort((t, e) => e[0] - t[0]).map(([t, e]) => {
							let a = 1 / 0, r = 1 / 0, n = -1 / 0, o = -1 / 0;
							for (const l of e) a = Math.min(a, l.x), r = Math.min(r, l.y), n = Math.max(n, l.x), o = Math.max(o, l.y);
							const s = n - a + 1, i = new Array(s * (o - r + 1)).fill(null);
							for (const l of e) i[(l.y - r) * s + (l.x - a)] = l;
							return {
								n: 2 ** t,
								x0: a,
								y0: r,
								x1: n,
								y1: o,
								nx: s,
								indice: i
							};
						});
						return a.length ? (t, e) => {
							const { u: r, v: n } = y(t, e);
							for (const o of a) {
								const t = Math.floor(r * o.n), e = Math.floor(n * o.n);
								if (t < o.x0 || t > o.x1 || e < o.y0 || e > o.y1) continue;
								const a = o.indice[(e - o.y0) * o.nx + (t - o.x0)];
								if (!a) continue;
								const s = b(a, o.n, r, n);
								if (!Number.isNaN(s)) return s;
							}
							return NaN;
						} : () => NaN;
					}([...f.values()]), {
						tipo: "carregado",
						tiles: {
							pedidos: m,
							recebidos: f.size,
							ausentes: d.size
						},
						bytes: D,
						memoria: {
							tilesBytes: v,
							gradeBytes: Math.round(3600) * w.length * (A ? 16 : 7)
						},
						tempos: { totalMs: performance.now() - N },
						nDist: w.length
					};
				},
				montar: function({ centro: t, setores: e = null, cotaDoOlho: n, copiaDaAltura: o = !1, copiaParaEdificacoes: s = !1 }) {
					if (!w) throw new Error("O corredor da rota não está carregado.");
					const g = performance.now(), y = function(t, e = l) {
						if (!Array.isArray(t) || !Number.isFinite(t[0]) || !Number.isFinite(t[1])) throw new Error("tilesDosAneis: centro inválido");
						const n = /* @__PURE__ */ new Set(), o = [];
						let s = 0;
						return e.forEach(({ zoom: e, ate: l }, f) => {
							if (!Number.isInteger(e) || e < 0 || !(l > s)) throw new Error(`tilesDosAneis: anel ${f} inválido (zoom ${e}, até ${l})`);
							const d = l + u(l), M = Math.max(0, s - u(s)), g = d / i / c, p = g / Math.max(1e-6, Math.cos(Math.min(89, Math.abs(t[1]) + g) * c)), y = a(t[0] - p, t[1] + g, e, 1), b = a(t[0] + p, t[1] - g, e, 1), w = [];
							for (let a = y.y; a <= b.y; a++) for (let o = y.x; o <= b.x; o++) {
								const { perto: s, longe: i } = m(t, h(e, o, a));
								if (s > d || i < M) continue;
								const l = r(e, o, a);
								n.has(l) || (n.add(l), w.push({
									z: e,
									x: o,
									y: a,
									anel: f,
									p: s
								}));
							}
							w.sort((t, e) => t.p - e.p);
							for (const { z: t, x: a, y: r } of w) o.push({
								z: t,
								x: a,
								y: r,
								anel: f
							});
							s = l;
						}), o;
					}(t, M).filter(({ z: t, x: e, y: a }) => !p || function(t, e, a, [r, n, o, s]) {
						const i = 2 ** t, l = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * t / i))) / Math.PI;
						return (e + 1) / i * 360 - 180 >= r && e / i * 360 - 180 <= o && l(a) >= n && l(a + 1) <= s;
					}(t, e, a, p)), b = [];
					let x = 0, v = 0;
					for (const { z: a, x: i, y: l } of y) {
						const t = r(a, i, l), e = f.get(t);
						e ? b.push(e) : d.has(t) ? x++ : v++;
					}
					b.sort((t, e) => e.z - t.z);
					const F = N({
						centro: t,
						distancias: Float32Array.from(w),
						normaisEmBytes: !A
					});
					for (const a of b) F.amostrarTile(a);
					const D = performance.now(), E = F.concluir(L), P = performance.now(), I = e ? C(E, e) : null, T = performance.now();
					if (Number.isFinite(n) && Number.isFinite(E.cotaCentro)) {
						const t = n - E.cotaCentro;
						E.horizonteDoCentro = {
							alturaDoOlho: t,
							perfil: z(E, t)
						};
					}
					const B = performance.now();
					return o && (E.alturaParaTransferir = E.altura.slice()), s && (E.alturaParaEdificacoes = E.altura.slice()), {
						tipo: "grade",
						grade: E,
						malha: I,
						tempos: {
							amostragemMs: D - g,
							normaisMs: P - D,
							malhaMs: T - P,
							totalMs: T - g,
							horizonteMs: B - T,
							copiaMs: performance.now() - B
						},
						tiles: {
							pedidos: y.length,
							usados: b.length,
							ausentes: x,
							foraDoCorredor: v
						}
					};
				},
				amostrarRelevo: function(t) {
					if (!x) throw new Error("O corredor da rota não está carregado.");
					const e = t.length >> 1, a = new Float32Array(e);
					for (let r = 0; r < e; r++) a[r] = x(t[2 * r], t[2 * r + 1]);
					return a;
				},
				descartar: F,
				get memoria() {
					return {
						tiles: f.size,
						tilesBytes: v
					};
				}
			};
		}();
		self.onmessage = async ({ data: t }) => {
			const { tipo: e, id: a } = t;
			try {
				if ("carregar" === e) {
					const e = await n.carregar(t, (t) => self.postMessage({
						...t,
						id: a
					}));
					self.postMessage({
						...e,
						id: a
					});
				} else if ("montar" === e) {
					const e = n.montar(t), { grade: r, malha: o } = e, s = [
						r.altura.buffer,
						r.normal.buffer,
						r.distancias.buffer
					];
					o && s.push(o.alt.buffer, o.nor.buffer, o.inicios.buffer), r.horizonteDoCentro && s.push(r.horizonteDoCentro.perfil.tan.buffer, r.horizonteDoCentro.perfil.iDist.buffer), r.alturaParaTransferir && s.push(r.alturaParaTransferir.buffer), r.alturaParaEdificacoes && s.push(r.alturaParaEdificacoes.buffer), self.postMessage({
						...e,
						id: a
					}, s);
				} else if ("amostrar" === e) {
					const e = n.amostrarRelevo(t.pontos);
					self.postMessage({
						tipo: "relevo",
						id: a,
						cotas: e
					}, [e.buffer]);
				} else "descartar" === e && (n.descartar(), self.postMessage({
					tipo: "descartado",
					id: a
				}));
			} catch (r) {
				self.postMessage({
					tipo: "erro",
					id: a,
					codigo: r?.codigo ?? null,
					mensagem: r?.message ?? String(r),
					falhas: r?.falhas,
					total: r?.total
				});
			}
		};
	}
})();
