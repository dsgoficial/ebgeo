(function() {
	function t(t, o, n) {
		const { largura: e, altura: a, cotas: r } = t, s = Math.max(0, Math.min(e - 1, o - .5)), l = Math.max(0, Math.min(a - 1, n - .5)), c = Math.floor(s), i = Math.floor(l), f = Math.min(e - 1, c + 1), h = Math.min(a - 1, i + 1), u = s - c, M = l - i;
		return (r[i * e + c] * (1 - u) + r[i * e + f] * u) * (1 - M) + (r[h * e + c] * (1 - u) + r[h * e + f] * u) * M;
	}
	function o(t, o, n, e, a, r) {
		let s = 0, l = 0;
		a < 0 ? (s = -1, a += o) : a >= o && (s = 1, a -= o), r < 0 ? (l = -1, r += o) : r >= o && (l = 1, r -= o);
		const c = t(n + s, e + l);
		return c && c.largura === o && c.altura === o ? c.cotas[r * o + a] : void 0;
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
			let a = "", l = 0;
			for (; l < e;) {
				const r = o[t + l];
				let s = 1;
				for (; l + s < e && o[t + l + s] === r;) s++;
				a += (s > 1 ? s.toString(36) : "") + n(r), l += s;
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
	function l(t, o, n, e = null) {
		if (e) {
			const a = function(t, o, n, e = 1 / 0) {
				let a = 0;
				for (let r = 0; r <= n; r++) {
					const s = (r - 1) * o, l = r * o, c = r > 0, i = r < n;
					for (let n = 0; n <= o; n++) {
						const e = c && n > 0 ? t[s + n - 1] : 0, r = c && n < o ? t[s + n] : 0, f = i && n > 0 ? t[l + n - 1] : 0, h = i && n < o ? t[l + n] : 0, u = e + r + f + h;
						1 === u || 3 === u ? a += 1 : 2 === u && e === h && (a += 2);
					}
					if (a > e) return a;
				}
				return a;
			}(t, o, n, e.vertices);
			if (a > e.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
			if (e.vertices -= a, e.soContar) return [];
		}
		const s = o + 1, l = new Uint8Array(s * (n + 1)), c = (e, a) => e >= 0 && a >= 0 && e < o && a < n && 1 === t[a * o + e];
		for (let a = 0; a < n; a++) for (let n = 0; n < o; n++) t[a * o + n] && (c(n, a - 1) || (l[a * s + n] |= 1), c(n + 1, a) || (l[a * s + n + 1] |= 2), c(n, a + 1) || (l[(a + 1) * s + n + 1] |= 4), c(n - 1, a) || (l[(a + 1) * s + n] |= 8));
		const i = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, f = (t, n) => {
			const e = t % s, a = (t - e) / s;
			return 1 === n ? a * o + e : 2 === n ? a * o + e - 1 : 4 === n ? (a - 1) * o + e - 1 : (a - 1) * o + e;
		}, h = function(t, o, n) {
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
		}(t, o, n), u = /* @__PURE__ */ new Map();
		for (let p = 0; p < l.length; p++) for (; l[p];) {
			const t = l[p] & -l[p], o = [p];
			let n = p, e = t, c = 0;
			for (;;) {
				l[n] &= ~e;
				const f = n + i(e), h = n % s, u = f % s;
				c += h * ((f - u) / s) - u * ((n - h) / s);
				let M = 0, m = !1;
				for (const o of [
					a(e),
					e,
					r(e)
				]) {
					if (f === p && o === t) {
						m = !0;
						break;
					}
					if (l[f] & o) {
						M = o;
						break;
					}
				}
				if (m) {
					o.push(p);
					break;
				}
				if (!M) throw new Error("anel aberto na poligonização");
				M !== e && o.push(f), n = f, e = M;
			}
			const M = h(f(p, t));
			let m = u.get(M);
			m || (m = {
				externo: null,
				furos: []
			}, u.set(M, m)), c > 0 ? m.externo = o : m.furos.push(o);
		}
		const M = (t) => t.map((t) => {
			const o = t % s;
			return [o, (t - o) / s];
		}), m = [];
		for (const a of u.values()) {
			if (!a.externo) throw new Error("componente sem anel externo");
			m.push([M(a.externo), ...a.furos.map(M)]);
		}
		return m;
	}
	function c(t) {
		try {
			return function(t) {
				let o = 1, n = 0;
				for (const { coordinates: l } of t) {
					o += 2;
					for (const t of l) {
						o += 1 + t.length;
						for (const o of t) n += 2 * o.length;
					}
				}
				const e = new Uint32Array(o), a = new Float64Array(n);
				let r = 0, s = 0;
				e[r++] = t.length;
				for (const { classe: l, coordinates: c } of t) {
					e[r++] = l, e[r++] = c.length;
					for (const t of c) {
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
			}(t());
		} catch (o) {
			return null;
		}
	}
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * s / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * s)
	});
	const i = 6371e3;
	function f(t, o = .14285714285714285) {
		return !Number.isFinite(t) || t <= 0 ? 0 : t * t * (1 - o) / 12742e3;
	}
	const h = 4e6, u = Math.PI / 180, M = 180 / Math.PI, m = 2 * Math.PI;
	var p = class extends Error {
		constructor(t) {
			super(`O sensor ${t} está fora do relevo disponível.`), this.name = "ErroSensorSemTerreno", this.sensor = t;
		}
	};
	function d(t) {
		let o = -90, n = 90, e = 180, a = -180;
		for (const r of t) {
			const t = r.alcance / i * M, s = t / Math.cos(r.lat * u);
			o = Math.max(o, r.lat + t), n = Math.min(n, r.lat - t), e = Math.min(e, r.lon - s), a = Math.max(a, r.lon + s);
		}
		return {
			oeste: e,
			sul: n,
			leste: a,
			norte: o
		};
	}
	function g(t, o) {
		const n = new Array(5).fill(0);
		let e = 0, a = 0, r = 0;
		for (let s = 0; s < t.h; s++) {
			const l = (t.latN - s * t.dLat) * u, c = (t.latN - (s + 1) * t.dLat) * u, i = 40589641 * t.dLon * u * (Math.sin(l) - Math.sin(c));
			for (let f = 0; f < t.w; f++) {
				const l = o[s * t.w + f];
				255 !== l ? (l > 0 && (e += i, n[Math.min(l, 4)] += i), l > a && (a = l)) : r++;
			}
		}
		return {
			areaCobertaKm2: e,
			maiorContagem: a,
			semTerreno: r,
			areaPorClasse: n,
			celulaM: t.passo
		};
	}
	function w(t, o = () => {}) {
		const { sensores: n, teto: a = h } = t, r = function(t, o, n = h) {
			const e = t.reduce((t, o) => o.passo < t.passo ? o : t), { dLon: a, dLat: r } = e, s = e.lonW - Math.ceil((e.lonW - o.oeste) / a - 1e-9) * a, l = e.latN + Math.ceil((o.norte - e.latN) / r - 1e-9) * r, c = (t) => ({
				fator: t,
				w: Math.ceil((o.leste - s) / (a * t)),
				h: Math.ceil((l - o.sul) / (r * t))
			});
			let i = c(1);
			if (i.w * i.h > n) {
				let t = 1.001 * Math.sqrt(i.w * i.h / n);
				for (i = c(t); i.w * i.h > n;) t *= 1.001, i = c(t);
			}
			return {
				lonW: s,
				latN: l,
				dLon: a * i.fator,
				dLat: r * i.fator,
				w: i.w,
				h: i.h,
				passo: e.passo * i.fator,
				engrossou: Boolean(e.engrossou) || i.fator > 1,
				fator: i.fator
			};
		}(n.map((t) => t.grade), d(n), a);
		o("contagem", 0);
		const s = function(t, o, n = null) {
			const { lonW: e, latN: a, dLon: r, dLat: s, w: l, h: c } = t, f = new Uint8Array(l * c), h = new Uint8Array(l * c);
			o.forEach(({ lat: t, lon: m, alcance: p, grade: d, vistas: g, buracos: w }, y) => {
				const x = t * u, b = Math.cos(x), A = Math.sin(p / 12742e3) ** 2, L = p / i * M, N = L / b, v = Math.max(0, Math.floor((a - (t + L)) / s)), F = Math.min(c - 1, Math.ceil((a - (t - L)) / s)), P = Math.max(0, Math.floor((m - N - e) / r)), z = Math.min(l - 1, Math.ceil((m + N - e) / r)), S = z - P + 1, E = new Float64Array(S), I = new Int32Array(S);
				for (let o = P; o <= z; o++) {
					const t = e + (o + .5) * r;
					E[o - P] = Math.sin((t - m) * u / 2) ** 2, I[o - P] = Math.floor((t - d.lonW) / d.dLon);
				}
				for (let o = v; o <= F; o++) {
					const t = a - (o + .5) * s, n = t * u, e = Math.sin((n - x) / 2) ** 2, r = b * Math.cos(n), c = Math.floor((d.latN - t) / d.dLat);
					if (!(c < 0 || c >= d.h)) for (let a = P; a <= z; a++) {
						const t = a - P;
						if (e + r * E[t] > A) continue;
						const n = I[t];
						if (n < 0 || n >= d.w) continue;
						const s = o * l + a, i = c * d.w + n, u = 1 << (7 & i);
						w[i >> 3] & u ? h[s] |= 1 : (h[s] |= 2, g[i >> 3] & u && f[s] < 254 && f[s]++);
					}
				}
				n && n((y + 1) / o.length);
			});
			for (let i = 0; i < f.length; i++) 1 === h[i] && (f[i] = 255);
			return f;
		}(r, n, (t) => o("contagem", t));
		return {
			grade: e(r, s),
			resumo: g(r, s),
			engrossou: r.engrossou,
			fator: r.fator,
			poligonos: c(() => function(t, o, n = null) {
				const { w: e, h: a, lonW: r, latN: s, dLon: c, dLat: i } = t, f = new Uint8Array(e * a), h = (t) => Math.round(1e6 * t) / 1e6, u = [];
				for (const M of function(t) {
					const o = /* @__PURE__ */ new Uint8Array(5);
					for (let e = 0; e < t.length; e++) {
						const n = t[e];
						0 !== n && 255 !== n && (o[Math.min(n, 4)] = 1);
					}
					const n = [];
					for (let e = 1; e <= 4; e++) o[e] && n.push(e);
					return n;
				}(o)) {
					for (let t = 0; t < o.length; t++) {
						const n = o[t];
						f[t] = 255 !== n && (4 === M ? n >= M : n === M) ? 1 : 0;
					}
					u.push({
						classe: M,
						coordinates: l(f, e, a, n).map((t) => t.map((t) => t.map(([t, o]) => [h(r + t * c), h(s - o * i)])))
					});
				}
				return u;
			}(r, s))
		};
	}
	function y(n, e = () => {}) {
		if ("sensor" === n?.tipo) return function(n, e = () => {}) {
			const { sensor: a, cotaSensor: r, alvo: s, zoom: l, tiles: c, passo: g, teto: w = h } = n;
			return function(t, o, { passoDoRelevo: n, alvo: e, cotaSensor: a = null, teto: r = h, aoProgredir: s = null }) {
				const l = function(t, o, n = h) {
					const { oeste: e, sul: a, leste: r, norte: s } = d(t), l = Math.cos((s + a) / 2 * u), c = (t) => {
						const o = t / i * M, n = o / l;
						return {
							dLat: o,
							dLon: n,
							w: Math.ceil((r - e) / n),
							h: Math.ceil((s - a) / o)
						};
					};
					let f = o, m = c(f), p = !1;
					return m.w * m.h > n && (f *= 1.001 * Math.sqrt(m.w * m.h / n), m = c(f), p = !0), {
						lonW: e,
						latN: s,
						dLon: m.dLon,
						dLat: m.dLat,
						w: m.w,
						h: m.h,
						passo: f,
						engrossou: p
					};
				}([t], n, r), c = function(t, o, { passo: n, k: e = .25, passoDoRelevo: a = null, cotaSensor: r = null, aoProgredir: s = null }) {
					if (!(n > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
					const l = Number.isFinite(r) ? r : o(t.lat, t.lon);
					if (!Number.isFinite(l)) throw new p(t.nome);
					const c = l + t.alturaAntena, h = t.alcance, d = Math.max(1, Math.floor(h / n)), g = Math.max(360, Math.ceil(m / (n / h))), w = m / g, y = d + 1, x = new Float32Array(g * y), b = a > 0 ? Math.max(1, Math.ceil(2 * n / a - 1e-9)) : 1, A = n / b, L = d * b, N = new Float64Array(L + 1), v = new Float64Array(L + 1), F = new Float64Array(L + 1);
					for (let u = 1; u <= L; u++) {
						const t = u * A / i;
						N[u] = Math.sin(t), v[u] = Math.cos(t), F[u] = f(u * A, e);
					}
					const P = t.lat * u, z = Math.sin(P), S = Math.cos(P);
					for (let i = 0; i < g; i++) {
						const e = i * w, a = Math.sin(e), r = Math.cos(e), l = i * y;
						x[l] = 0;
						let f = -1 / 0, h = t.lat, u = t.lon;
						for (let s = 1; s <= d; s++) {
							const e = s * b, i = z * v[e] + S * N[e] * r, m = Math.asin(i) * M, p = t.lon + Math.atan2(a * N[e] * S, v[e] - z * i) * M;
							for (let t = 1; t < b; t++) {
								const n = o(h + (m - h) * t / b, u + (p - u) * t / b);
								if (!Number.isFinite(n)) continue;
								const a = e - b + t, r = (n - F[a] - c) / (a * A);
								r > f && (f = r);
							}
							h = m, u = p;
							const d = o(m, p);
							if (!Number.isFinite(d)) {
								x[l + s] = NaN;
								continue;
							}
							const g = s * n, w = d - F[e], y = c + g * f - w;
							x[l + s] = y > 0 ? y : 0;
							const L = (w - c) / g;
							L > f && (f = L);
						}
						!s || 255 & ~i || s(i / g);
					}
					return s && s(1), {
						lat: t.lat,
						lon: t.lon,
						zo: c,
						passo: n,
						alcance: h,
						nRaios: g,
						nAmostras: d,
						dTheta: w,
						sub: b,
						passoFino: A,
						hMin: x
					};
				}(t, o, {
					passo: l.passo,
					passoDoRelevo: n,
					cotaSensor: a,
					aoProgredir: s
				}), g = function(t, o, n, e, a = null) {
					const { lonW: r, latN: s, dLon: l, dLat: c, w: f, h } = t, p = new Uint8Array(f * h), d = new Float32Array(f * h);
					for (let i = 0; i < h; i++) {
						const t = s - (i + .5) * c;
						for (let o = 0; o < f; o++) {
							const e = n(t, r + (o + .5) * l);
							d[i * f + o] = e, Number.isFinite(e) || (p[i * f + o] = 255);
						}
					}
					const g = "mar" === e.referencia;
					return o.forEach((t, n) => {
						const w = t.lat * u, y = Math.sin(w), x = Math.cos(w), b = Math.sin(t.alcance / 12742e3) ** 2, A = t.alcance / i * M, L = A / Math.cos(w), N = Math.max(0, Math.floor((s - (t.lat + A)) / c)), v = Math.min(h - 1, Math.ceil((s - (t.lat - A)) / c)), F = Math.max(0, Math.floor((t.lon - L - r) / l)), P = Math.min(f - 1, Math.ceil((t.lon + L - r) / l)), z = P - F + 1, S = new Float64Array(z), E = new Float64Array(z), I = new Float64Array(z);
						for (let o = F; o <= P; o++) {
							const n = (r + (o + .5) * l - t.lon) * u;
							S[o - F] = Math.sin(n / 2) ** 2, E[o - F] = Math.sin(n), I[o - F] = Math.cos(n);
						}
						const U = t.nAmostras + 1;
						for (let o = N; o <= v; o++) {
							const n = (s - (o + .5) * c) * u, a = Math.sin(n), r = Math.cos(n), l = Math.sin((n - w) / 2) ** 2, i = x * r;
							for (let s = F; s <= P; s++) {
								const n = o * f + s;
								if (255 === p[n]) continue;
								const c = s - F, h = l + i * S[c];
								if (h > b) continue;
								const u = 12742e3 * Math.asin(Math.sqrt(h)), M = Math.round(u / t.passo);
								if (M > t.nAmostras) continue;
								let w = Math.atan2(E[c] * r, x * a - y * r * I[c]);
								w < 0 && (w += m);
								let A = Math.round(w / t.dTheta);
								A >= t.nRaios && (A -= t.nRaios);
								const L = t.hMin[A * U + M];
								L >= 0 && (g ? e.altitude - d[n] : e.altitude) >= L && p[n] < 254 && p[n]++;
							}
						}
						a && a((n + 1) / o.length);
					}), p;
				}(l, [c], o, e), w = new Uint8Array(g.length + 7 >> 3), y = new Uint8Array(g.length + 7 >> 3);
				for (let i = 0; i < g.length; i++) {
					const t = g[i];
					255 === t ? y[i >> 3] |= 1 << (7 & i) : t > 0 && (w[i >> 3] |= 1 << (7 & i));
				}
				return {
					grade: l,
					vistas: w,
					buracos: y,
					zo: c.zo,
					sub: c.sub,
					passoFino: c.passoFino
				};
			}(a, function(n, e) {
				if (!e.length) return () => NaN;
				let a = 1 / 0, r = 1 / 0, s = -1 / 0, l = -1 / 0;
				for (const t of e) a = Math.min(a, t.x), r = Math.min(r, t.y), s = Math.max(s, t.x), l = Math.max(l, t.y);
				const c = s - a + 1, i = new Array(c * (l - r + 1)).fill(null);
				for (const t of e) i[(t.y - r) * c + (t.x - a)] = t;
				const f = e[0].largura, h = (t, o) => t < a || t > s || o < r || o > l ? null : i[(o - r) * c + (t - a)];
				return (e, a) => {
					const r = function(t, o, n, e) {
						const a = 2 ** n, r = Math.max(-85.051129, Math.min(85.051129, o)), s = (function(t) {
							const o = t + 180;
							if (o >= 0 && o < 360) {
								const t = o + 360;
								return (t < 720 ? t - 360 : 0) - 180;
							}
							return ((t + 180) % 360 + 360) % 360 - 180;
						}(t) + 180) / 360 * a, l = Math.sin(r * Math.PI / 180), c = (.5 - Math.log((1 + l) / (1 - l)) / (4 * Math.PI)) * a, i = Math.min(a - 1, Math.max(0, Math.floor(s))), f = Math.min(a - 1, Math.max(0, Math.floor(c))), h = (t) => Math.min(e, Math.max(0, t * e));
						return {
							z: n,
							x: i,
							y: f,
							px: h(s - i),
							py: h(c - f)
						};
					}(a, e, n, f), s = h(r.x, r.y);
					return s ? function(n, e, a, r, s, l, c) {
						const i = r - .5, f = s - .5;
						if (i >= 0 && f >= 0 && i <= n.largura - 1 && f <= n.altura - 1) return t(n, r, s);
						const h = Math.floor(i), u = Math.floor(f), M = o(c, l, e, a, h, u), m = o(c, l, e, a, h + 1, u), p = o(c, l, e, a, h, u + 1), d = o(c, l, e, a, h + 1, u + 1);
						if (!(M >= -1 / 0 && m >= -1 / 0 && p >= -1 / 0 && d >= -1 / 0)) return t(n, r, s);
						const g = i - h, w = f - u;
						return (M * (1 - g) + m * g) * (1 - w) + (p * (1 - g) + d * g) * w;
					}(s, r.x, r.y, r.px, r.py, f, h) : NaN;
				};
			}(l, c), {
				passoDoRelevo: g,
				alvo: s,
				cotaSensor: r,
				teto: w,
				aoProgredir: (t) => e("sensor", t)
			});
		}(n, e);
		if ("combinar" === n?.tipo) return w(n, e);
		throw new Error(`pedido desconhecido: ${n?.tipo}`);
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = ({ data: t }) => {
		try {
			const o = y(t, (t, o) => self.postMessage({
				tipo: "progresso",
				etapa: t,
				fracao: o
			}));
			self.postMessage({
				tipo: "pronto",
				...o
			}, function(t) {
				return t.poligonos ? [(o = t.poligonos).estrutura.buffer, o.xy.buffer] : t.vistas ? [t.vistas.buffer, t.buracos.buffer] : [];
				var o;
			}(o));
		} catch (o) {
			self.postMessage({
				tipo: "erro",
				mensagem: o?.message ?? String(o),
				sensor: o?.sensor ?? null
			});
		}
	});
})();
