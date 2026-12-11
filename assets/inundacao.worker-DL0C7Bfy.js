(function() {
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
	const t = (t) => 255 === t ? "_" : String.fromCharCode(65 + t);
	function e(e, n) {
		const { w: o, h: r } = e, a = new Array(r);
		for (let s = 0; s < r; s++) {
			const e = s * o;
			if (s > 0) {
				let t = !0;
				for (let r = 0; r < o; r++) if (n[e + r] !== n[e - o + r]) {
					t = !1;
					break;
				}
				if (t) {
					a[s] = "";
					continue;
				}
			}
			let r = "", l = 0;
			for (; l < o;) {
				const a = n[e + l];
				let s = 1;
				for (; l + s < o && n[e + l + s] === a;) s++;
				r += (s > 1 ? s.toString(36) : "") + t(a), l += s;
			}
			a[s] = r;
		}
		return {
			origem: [e.lonW, e.latN],
			passoGraus: [e.dLon, e.dLat],
			largura: o,
			altura: r,
			celulaM: e.passo,
			rle: a.join("/")
		};
	}
	const n = (t) => 8 === t ? 1 : t << 1, o = (t) => 1 === t ? 8 : t >> 1, r = 180 / (6371008.8 * Math.PI);
	function a(t, e, r, a = null) {
		if (a) {
			const n = function(t, e, n, o = 1 / 0) {
				let r = 0;
				for (let a = 0; a <= n; a++) {
					const s = (a - 1) * e, l = a * e, i = a > 0, c = a < n;
					for (let n = 0; n <= e; n++) {
						const o = i && n > 0 ? t[s + n - 1] : 0, a = i && n < e ? t[s + n] : 0, u = c && n > 0 ? t[l + n - 1] : 0, f = c && n < e ? t[l + n] : 0, h = o + a + u + f;
						1 === h || 3 === h ? r += 1 : 2 === h && o === f && (r += 2);
					}
					if (r > o) return r;
				}
				return r;
			}(t, e, r, a.vertices);
			if (n > a.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
			if (a.vertices -= n, a.soContar) return [];
		}
		const s = e + 1, l = new Uint8Array(s * (r + 1)), i = (n, o) => n >= 0 && o >= 0 && n < e && o < r && 1 === t[o * e + n];
		for (let n = 0; n < r; n++) for (let o = 0; o < e; o++) t[n * e + o] && (i(o, n - 1) || (l[n * s + o] |= 1), i(o + 1, n) || (l[n * s + o + 1] |= 2), i(o, n + 1) || (l[(n + 1) * s + o + 1] |= 4), i(o - 1, n) || (l[(n + 1) * s + o] |= 8));
		const c = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, u = (t, n) => {
			const o = t % s, r = (t - o) / s;
			return 1 === n ? r * e + o : 2 === n ? r * e + o - 1 : 4 === n ? (r - 1) * e + o - 1 : (r - 1) * e + o;
		}, f = function(t, e, n) {
			const o = new Int32Array(e * n).fill(-1), r = (t) => {
				for (; o[t] !== t;) o[t] = o[o[t]], t = o[t];
				return t;
			};
			for (let a = 0; a < n; a++) for (let n = 0; n < e; n++) {
				const s = a * e + n;
				if (t[s] && (o[s] = s, n > 0 && t[s - 1] && (o[r(s)] = r(s - 1)), a > 0 && t[s - e])) {
					const t = r(s), n = r(s - e);
					t !== n && (o[t] = n);
				}
			}
			return r;
		}(t, e, r), h = /* @__PURE__ */ new Map();
		for (let M = 0; M < l.length; M++) for (; l[M];) {
			const t = l[M] & -l[M], e = [M];
			let r = M, a = t, i = 0;
			for (;;) {
				l[r] &= ~a;
				const u = r + c(a), f = r % s, h = u % s;
				i += f * ((u - h) / s) - h * ((r - f) / s);
				let m = 0, d = !1;
				for (const e of [
					n(a),
					a,
					o(a)
				]) {
					if (u === M && e === t) {
						d = !0;
						break;
					}
					if (l[u] & e) {
						m = e;
						break;
					}
				}
				if (d) {
					e.push(M);
					break;
				}
				if (!m) throw new Error("anel aberto na poligonização");
				m !== a && e.push(u), r = u, a = m;
			}
			const m = f(u(M, t));
			let d = h.get(m);
			d || (d = {
				externo: null,
				furos: []
			}, h.set(m, d)), i > 0 ? d.externo = e : d.furos.push(e);
		}
		const m = (t) => t.map((t) => {
			const e = t % s;
			return [e, (t - e) / s];
		}), d = [];
		for (const n of h.values()) {
			if (!n.externo) throw new Error("componente sem anel externo");
			d.push([m(n.externo), ...n.furos.map(m)]);
		}
		return d;
	}
	function s(t) {
		try {
			return function(t) {
				let e = 1, n = 0;
				for (const { coordinates: l } of t) {
					e += 2;
					for (const t of l) {
						e += 1 + t.length;
						for (const e of t) n += 2 * e.length;
					}
				}
				const o = new Uint32Array(e), r = new Float64Array(n);
				let a = 0, s = 0;
				o[a++] = t.length;
				for (const { classe: l, coordinates: i } of t) {
					o[a++] = l, o[a++] = i.length;
					for (const t of i) {
						o[a++] = t.length;
						for (const e of t) {
							o[a++] = e.length;
							for (const [t, n] of e) r[s++] = t, r[s++] = n;
						}
					}
				}
				return {
					estrutura: o,
					xy: r
				};
			}(t());
		} catch (e) {
			return null;
		}
	}
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * r / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * r)
	});
	const l = Object.freeze([
		"#c6dbef",
		"#6baed6",
		"#2171b5",
		"#08306b",
		"#f28e2b"
	]);
	function i(t, e, n) {
		const { largura: o, altura: r, cotas: a } = t, s = Math.max(0, Math.min(o - 1, e - .5)), l = Math.max(0, Math.min(r - 1, n - .5)), i = Math.floor(s), c = Math.floor(l), u = Math.min(o - 1, i + 1), f = Math.min(r - 1, c + 1), h = s - i, m = l - c;
		return (a[c * o + i] * (1 - h) + a[c * o + u] * h) * (1 - m) + (a[f * o + i] * (1 - h) + a[f * o + u] * h) * m;
	}
	function c(t, e) {
		if (!e.length) return () => NaN;
		let n = 1 / 0, o = 1 / 0, r = -1 / 0, a = -1 / 0;
		for (const i of e) n = Math.min(n, i.x), o = Math.min(o, i.y), r = Math.max(r, i.x), a = Math.max(a, i.y);
		const s = r - n + 1, l = new Array(s * (a - o + 1)).fill(null);
		for (const i of e) l[(i.y - o) * s + (i.x - n)] = i;
		const c = e[0].largura, f = (t, e) => t < n || t > r || e < o || e > a ? null : l[(e - o) * s + (t - n)];
		return (e, n) => {
			const o = function(t, e, n, o) {
				const r = 2 ** n, a = Math.max(-85.051129, Math.min(85.051129, e)), s = (function(t) {
					const e = t + 180;
					if (e >= 0 && e < 360) {
						const t = e + 360;
						return (t < 720 ? t - 360 : 0) - 180;
					}
					return ((t + 180) % 360 + 360) % 360 - 180;
				}(t) + 180) / 360 * r, l = Math.sin(a * Math.PI / 180), i = (.5 - Math.log((1 + l) / (1 - l)) / (4 * Math.PI)) * r, c = Math.min(r - 1, Math.max(0, Math.floor(s))), u = Math.min(r - 1, Math.max(0, Math.floor(i))), f = (t) => Math.min(o, Math.max(0, t * o));
				return {
					z: n,
					x: c,
					y: u,
					px: f(s - c),
					py: f(i - u)
				};
			}(n, e, t, c), r = f(o.x, o.y);
			return r ? function(t, e, n, o, r, a, s) {
				const l = o - .5, c = r - .5;
				if (l >= 0 && c >= 0 && l <= t.largura - 1 && c <= t.altura - 1) return i(t, o, r);
				const f = Math.floor(l), h = Math.floor(c), m = u(s, a, e, n, f, h), d = u(s, a, e, n, f + 1, h), M = u(s, a, e, n, f, h + 1), g = u(s, a, e, n, f + 1, h + 1);
				if (!(m >= -1 / 0 && d >= -1 / 0 && M >= -1 / 0 && g >= -1 / 0)) return i(t, o, r);
				const p = l - f, w = c - h;
				return (m * (1 - p) + d * p) * (1 - w) + (M * (1 - p) + g * p) * w;
			}(r, o.x, o.y, o.px, o.py, c, f) : NaN;
		};
	}
	function u(t, e, n, o, r, a) {
		let s = 0, l = 0;
		r < 0 ? (s = -1, r += e) : r >= e && (s = 1, r -= e), a < 0 ? (l = -1, a += e) : a >= e && (l = 1, a -= e);
		const i = t(n + s, o + l);
		return i && i.largura === e && i.altura === e ? i.cotas[a * e + r] : void 0;
	}
	Object.freeze([
		.5,
		1,
		2
	]);
	const f = (Object.freeze({
		COTA: "cota",
		SOBE: "sobe"
	}), Object.freeze([
		.5,
		1,
		2
	])), h = Math.PI / 180, m = 180 / Math.PI;
	var d = class extends Error {
		constructor() {
			super("O ponto clicado não está no rio nem abaixo do nível. Clique no rio ou suba o nível."), this.name = "ErroSemSemente", this.estado = "semente";
		}
	}, M = class extends Error {
		constructor(t) {
			super("Mais da metade da área não tem dado de relevo. Clique numa área coberta pelo relevo ou diminua o raio."), this.name = "ErroSemDado", this.estado = "sem-dado", this.fracao = t;
		}
	};
	function g(t, e) {
		return t <= e[0] ? 1 : t <= e[1] ? 2 : t <= e[2] ? 3 : 4;
	}
	function p(t, e) {
		const { lonW: n, latN: o, dLon: r, dLat: a, w: s, h: l } = t, i = new Float32Array(s * l);
		for (let c = 0; c < l; c++) {
			const t = o - (c + .5) * a;
			for (let o = 0; o < s; o++) i[c * s + o] = e(t, n + (o + .5) * r);
		}
		return i;
	}
	function w(t, e, n) {
		return {
			c: Math.floor((e - t.lonW) / t.dLon),
			r: Math.floor((t.latN - n) / t.dLat)
		};
	}
	function N(t, e, n, o, r) {
		let a = Math.floor(t), s = Math.floor(e);
		const l = Math.floor(n), i = Math.floor(o), c = n - t, u = o - e, f = c > 0 ? 1 : c < 0 ? -1 : 0, h = u > 0 ? 1 : u < 0 ? -1 : 0, m = 0 !== f ? Math.abs(1 / c) : 1 / 0, d = 0 !== h ? Math.abs(1 / u) : 1 / 0;
		let M = f > 0 ? (a + 1 - t) / c : f < 0 ? (t - a) / -c : 1 / 0, g = h > 0 ? (s + 1 - e) / u : h < 0 ? (e - s) / -u : 1 / 0;
		r(a, s);
		let p = Math.abs(l - a) + Math.abs(i - s);
		for (; p-- > 0;) M <= g ? (a += f, M += m) : (s += h, g += d), r(a, s);
	}
	function x({ valor: t, dique: e = null, w: n, h: o, nivel: r, semente: a, raioSementeCel: s, faixas: l = f }) {
		const i = n * o, c = function(t) {
			if (!Array.isArray(t) || 3 !== t.length) return [...f];
			const e = t.map(Number);
			return e.every((t) => Number.isFinite(t) && t > 0) ? e.sort((t, e) => t - e) : [...f];
		}(l), u = new Uint8Array(i);
		let h = 0;
		for (let f = 0; f < i; f++) {
			const n = t[f];
			Number.isNaN(n) ? h++ : (e ? n + e[f] : n) < r && (u[f] = 1);
		}
		const m = function(t, e, n, o, r, a) {
			if (o >= 0 && r >= 0 && o < e && r < n && t[r * e + o]) return r * e + o;
			let s = -1, l = 1 / 0;
			const i = a * a, c = Math.max(0, r - a), u = Math.min(n - 1, r + a), f = Math.max(0, o - a), h = Math.min(e - 1, o + a);
			for (let m = c; m <= u; m++) for (let n = f; n <= h; n++) {
				const a = m * e + n;
				if (!t[a]) continue;
				const c = (n - o) ** 2 + (m - r) ** 2;
				c > i || c < l && (l = c, s = a);
			}
			return s;
		}(u, n, o, a.c, a.r, s);
		if (m < 0) throw new d();
		const M = new Uint8Array(i), p = new Int32Array(i);
		let w = 0, N = 0;
		for (M[m] = 1, p[N++] = m; w < N;) {
			const t = p[w++], e = t % n;
			e > 0 && u[t - 1] && !M[t - 1] && (M[t - 1] = 1, p[N++] = t - 1), e < n - 1 && u[t + 1] && !M[t + 1] && (M[t + 1] = 1, p[N++] = t + 1), t >= n && u[t - n] && !M[t - n] && (M[t - n] = 1, p[N++] = t - n), t + n < i && u[t + n] && !M[t + n] && (M[t + n] = 1, p[N++] = t + n);
		}
		const x = N;
		let b = 0;
		for (let f = 0; f < N; f++) {
			const n = p[f], o = r - (e ? t[n] + e[n] : t[n]);
			o > b && (b = o), M[n] = g(o, c);
		}
		for (let f = 0; f < i; f++) Number.isNaN(t[f]) && (M[f] = 255);
		return {
			classes: M,
			semente: m,
			celulasAlagadas: x,
			celulasIlhadas: y(M, n, o),
			celulasSemDado: h,
			profundidadeMaxima: b
		};
	}
	function y(t, e, n) {
		const o = e * n, r = new Uint8Array(o), a = new Int32Array(o);
		let s = 0;
		for (let l = 0; l < o; l++) {
			if (0 !== t[l] || r[l]) continue;
			let o = 0, i = 0, c = !1;
			for (r[l] = 1, a[i++] = l; o < i;) {
				const s = a[o++], l = s % e, u = (s - l) / e;
				0 !== l && 0 !== u && l !== e - 1 && u !== n - 1 || (c = !0);
				for (let o = -1; o <= 1; o++) {
					const s = u + o;
					if (!(s < 0 || s >= n)) for (let n = -1; n <= 1; n++) {
						if (0 === o && 0 === n) continue;
						const u = l + n;
						if (u < 0 || u >= e) continue;
						const f = s * e + u, h = t[f];
						255 !== h ? 0 !== h || r[f] || (r[f] = 1, a[i++] = f) : c = !0;
					}
				}
			}
			if (!c) {
				for (let e = 0; e < i; e++) t[a[e]] = 5;
				s += i;
			}
		}
		return s;
	}
	function b(t, e) {
		const n = (t.latN - e * t.dLat) * h, o = (t.latN - (e + 1) * t.dLat) * h;
		return 40589641e6 * t.dLon * h * Math.abs(Math.sin(n) - Math.sin(o)) / 1e6;
	}
	function A(t, e) {
		const { w: n, h: o } = t, r = new Array(6).fill(0);
		for (let a = 0; a < o; a++) {
			const o = b(t, a), s = a * n;
			for (let t = 0; t < n; t++) {
				const n = e[s + t];
				n >= 1 && n <= 5 && (r[n] += o);
			}
		}
		return {
			areaPorClasse: r,
			areaAlagadaKm2: r[1] + r[2] + r[3] + r[4],
			areaIlhadaKm2: r[5]
		};
	}
	function v(t, e, n, o, r) {
		const a = o % e, s = (o - a) / e;
		let l = t[o], i = t[o];
		for (let c = Math.max(0, s - 1); c <= Math.min(n - 1, s + 1); c++) for (let n = Math.max(0, a - 1); n <= Math.min(e - 1, a + 1); n++) {
			const o = t[c * e + n];
			Number.isNaN(o) || (o < l && (l = o), o > i && (i = o));
		}
		return i - l <= r;
	}
	const D = Math.PI / 180, L = 180 / Math.PI, I = (t) => Math.log(Math.tan(Math.PI / 4 + t * D / 2)), C = (t) => (2 * Math.atan(Math.exp(t)) - Math.PI / 2) * L;
	function S(t) {
		const e = function(t, e, n = 4e6) {
			const { oeste: o, sul: r, leste: a, norte: s } = t, l = Math.cos((s + r) / 2 * h), i = (t) => {
				const e = t / 6371e3 * m, n = e / l;
				return {
					dLat: e,
					dLon: n,
					w: Math.max(1, Math.ceil((a - o) / n)),
					h: Math.max(1, Math.ceil((s - r) / e))
				};
			};
			let c = e, u = i(c), f = !1;
			return u.w * u.h > n && (c *= 1.001 * Math.sqrt(u.w * u.h / n), u = i(c), f = !0), {
				lonW: o,
				latN: s,
				dLon: u.dLon,
				dLat: u.dLat,
				w: u.w,
				h: u.h,
				passo: c,
				engrossou: f
			};
		}(t.caixa, t.passo, t.teto);
		let n = p(e, c(t.zoom, t.tiles)), o = 0;
		if (Array.isArray(t.tilesDoMde) && t.tilesDoMde.length && Number.isFinite(t.zoomDoMde)) {
			const a = p(e, c(t.zoomDoMde, t.tilesDoMde)), s = function(t, e) {
				const n = p(t, e), o = new Uint8Array(n.length);
				for (let r = 0; r < n.length; r++) o[r] = Number.isNaN(n[r]) ? 0 : 1;
				return o;
			}(e, c(t.zoom, function(t) {
				const e = new Float32Array([1]);
				return t.map((t) => ({
					x: t.x,
					y: t.y,
					largura: 1,
					altura: 1,
					cotas: e
				}));
			}(t.tiles))), l = function(t, e, n, o, { desnivelM: r = .05, alcanceCel: a, elegivel: s = null }) {
				const l = n * o;
				if (!function(t) {
					for (let e = 0; e < t.length; e++) if (Number.isNaN(t[e])) return !0;
					return !1;
				}(t)) return {
					valor: t,
					nivelDaAgua: null,
					celulasDeAgua: 0,
					celulasDeMargem: 0
				};
				const i = Float32Array.from(t), c = new Float32Array(l).fill(NaN), u = new Int32Array(l);
				let f = 0;
				for (let d = 0; d < l; d++) !Number.isNaN(t[d]) || Number.isNaN(e[d]) || s && !s[d] || !v(e, n, o, d, r) || (i[d] = 0, c[d] = e[d], u[f++] = d);
				const h = f;
				let m = 0;
				for (let d = 0; d < a && m < f; d++) {
					const t = f;
					for (; m < t; m++) {
						const t = u[m], o = t % n, r = [
							o > 0 ? t - 1 : -1,
							o < n - 1 ? t + 1 : -1,
							t >= n ? t - n : -1,
							t + n < l ? t + n : -1
						];
						for (const n of r) n < 0 || !Number.isNaN(i[n]) || Number.isNaN(e[n]) || s && !s[n] || (c[n] = c[t], i[n] = Math.max(0, e[n] - c[t]), u[f++] = n);
					}
				}
				return {
					valor: i,
					nivelDaAgua: c,
					celulasDeAgua: h,
					celulasDeMargem: f - h
				};
			}(n, a, e.w, e.h, {
				alcanceCel: (r = e.passo, Math.max(1, Math.round(300 / r))),
				elegivel: s
			});
			n = l.valor, o = l.celulasDeAgua;
		}
		var r;
		const a = function(t) {
			if (!t.length) return 1;
			let e = 0;
			for (let n = 0; n < t.length; n++) Number.isNaN(t[n]) && e++;
			return e / t.length;
		}(n);
		if (a > .5) throw new M(a);
		const s = function(t, e) {
			const { w: n, h: o, lonW: r, latN: a, dLon: s, dLat: l } = t, i = new Float32Array(n * o);
			if (!Array.isArray(e)) return i;
			const c = (t, e, r) => {
				if (t < 0 || e < 0 || t >= n || e >= o) return;
				const a = e * n + t;
				r > i[a] && (i[a] = r);
			};
			for (const u of e) {
				const t = Number(u?.altura), e = Array.isArray(u?.coordinates) ? u.coordinates : [];
				if (t > 0 && !(e.length < 2)) for (let n = 1; n < e.length; n++) {
					const [o, i] = e[n - 1], [u, f] = e[n];
					[
						o,
						i,
						u,
						f
					].every(Number.isFinite) && N((o - r) / s, (a - i) / l, (u - r) / s, (a - f) / l, (e, n) => c(e, n, t));
				}
			}
			return i;
		}(e, t.diques);
		return {
			grade: e,
			valor: n,
			dique: s,
			celulasDeAguaPermanente: o
		};
	}
	function z(t, e, n) {
		return {
			celula: w(t, e[0], e[1]),
			raioCel: Math.max(1, Math.ceil(n / t.passo))
		};
	}
	function P(t, n = S(t)) {
		const { grade: o, valor: r, dique: l } = n, { celula: i, raioCel: c } = z(o, t.semente, t.raioDaSementeM), u = function(t, e, n, o, r, a) {
			let s = 1 / 0;
			const l = a * a;
			for (let i = Math.max(0, r - a); i <= Math.min(n - 1, r + a); i++) for (let n = Math.max(0, o - a); n <= Math.min(e - 1, o + a); n++) {
				if ((n - o) ** 2 + (i - r) ** 2 > l) continue;
				const a = t[i * e + n];
				a < s && (s = a);
			}
			return Number.isFinite(s) ? s : NaN;
		}(r, o.w, o.h, i.c, i.r, c), f = Number.isFinite(t.nivel) ? t.nivel : Math.round(10 * ((Number.isFinite(u) ? u : 0) + t.nivelAcimaDoRio)) / 10, h = x({
			valor: r,
			dique: l,
			w: o.w,
			h: o.h,
			nivel: f,
			semente: i,
			raioSementeCel: c,
			faixas: t.faixas
		}), m = h.semente % o.w, d = (h.semente - m) / o.w;
		return {
			grade: e(o, h.classes),
			resumo: A(o, h.classes),
			poligonos: s(() => function(t, e, n = null) {
				const { w: o, h: r, lonW: s, latN: l, dLon: i, dLat: c } = t, u = new Uint8Array(o * r), f = (t) => Math.round(1e6 * t) / 1e6, h = [];
				for (const m of function(t) {
					const e = /* @__PURE__ */ new Uint8Array(6);
					for (let o = 0; o < t.length; o++) {
						const n = t[o];
						n >= 1 && n <= 5 && (e[n] = 1);
					}
					const n = [];
					for (let o = 1; o <= 5; o++) e[o] && n.push(o);
					return n;
				}(e)) {
					for (let t = 0; t < e.length; t++) u[t] = e[t] === m ? 1 : 0;
					h.push({
						classe: m,
						coordinates: a(u, o, r, n).map((t) => t.map((t) => t.map(([t, e]) => [f(s + t * i), f(l - e * c)])))
					});
				}
				return h;
			}(o, h.classes)),
			nivel: f,
			valorDoRio: u,
			sementeUsada: [o.lonW + (m + .5) * o.dLon, o.latN - (d + .5) * o.dLat],
			profundidadeMaxima: h.profundidadeMaxima,
			semDado: h.celulasSemDado > 0,
			celulasDeAguaPermanente: n.celulasDeAguaPermanente ?? 0,
			engrossou: o.engrossou,
			celulaM: o.passo
		};
	}
	if ("undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window) {
		let t = null, e = null;
		self.onmessage = ({ data: n }) => {
			try {
				if ("previa" === n?.tipo) {
					if (!t) throw new Error("prévia sem grade preparada");
					const o = function(t, e, n, o) {
						const { grade: r, valor: a, dique: s } = t, { celula: i, raioCel: c } = z(r, e.semente, e.raioDaSementeM);
						return function(t, e, n) {
							const { lonW: o, latN: r, dLon: a, dLat: s, w: l, h: i } = t, c = r - i * s, u = o + l * a, f = /* @__PURE__ */ new Uint8Array(1024);
							n.forEach((t, e) => {
								const [n, o, r] = (a = t, [
									1,
									3,
									5
								].map((t) => parseInt(a.slice(t, t + 2), 16)));
								var a;
								f.set([
									n,
									o,
									r,
									255
								], 4 * (e + 1));
							});
							const h = new Uint8ClampedArray(l * i * 4), m = I(r), d = I(c);
							for (let M = 0; M < i; M++) {
								const t = C(m + (M + .5) / i * (d - m)), n = Math.min(i - 1, Math.max(0, Math.floor((r - t) / s))) * l, o = M * l * 4;
								for (let r = 0; r < l; r++) {
									const t = 4 * e[n + r], a = o + 4 * r;
									h[a] = f[t], h[a + 1] = f[t + 1], h[a + 2] = f[t + 2], h[a + 3] = f[t + 3];
								}
							}
							return {
								imagem: h,
								largura: l,
								altura: i,
								coordenadas: [
									[o, r],
									[u, r],
									[u, c],
									[o, c]
								]
							};
						}(r, x({
							valor: a,
							dique: s,
							w: r.w,
							h: r.h,
							nivel: n,
							semente: i,
							raioSementeCel: c,
							faixas: o
						}).classes, l);
					}(t, e, n.nivel, n.faixas);
					self.postMessage({
						tipo: "previa",
						pedidoId: n.pedidoId,
						...o
					}, [o.imagem.buffer]);
					return;
				}
				t = S(n), e = {
					semente: n.semente,
					raioDaSementeM: n.raioDaSementeM
				};
				const r = P(n, t);
				self.postMessage({
					tipo: "pronto",
					...r
				}, r.poligonos ? [(o = r.poligonos).estrutura.buffer, o.xy.buffer] : []);
			} catch (r) {
				self.postMessage({
					tipo: "erro",
					mensagem: r?.message ?? String(r),
					estado: r?.estado ?? null,
					pedidoId: n?.pedidoId ?? null
				});
			}
			var o;
		};
	}
})();
