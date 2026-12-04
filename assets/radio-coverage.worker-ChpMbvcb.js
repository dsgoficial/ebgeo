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
	function o(o, e) {
		const { w: a, h: n } = o, r = new Array(n);
		for (let s = 0; s < n; s++) {
			const o = s * a;
			if (s > 0) {
				let t = !0;
				for (let n = 0; n < a; n++) if (e[o + n] !== e[o - a + n]) {
					t = !1;
					break;
				}
				if (t) {
					r[s] = "";
					continue;
				}
			}
			let n = "", i = 0;
			for (; i < a;) {
				const r = e[o + i];
				let s = 1;
				for (; i + s < a && e[o + i + s] === r;) s++;
				n += (s > 1 ? s.toString(36) : "") + t(r), i += s;
			}
			r[s] = n;
		}
		return {
			origem: [o.lonW, o.latN],
			passoGraus: [o.dLon, o.dLat],
			largura: a,
			altura: n,
			celulaM: o.passo,
			rle: r.join("/")
		};
	}
	const e = (t) => 8 === t ? 1 : t << 1, a = (t) => 1 === t ? 8 : t >> 1, n = 180 / (6371008.8 * Math.PI);
	function r(t, o, n, r = null) {
		if (r) {
			const e = function(t, o, e, a = 1 / 0) {
				let n = 0;
				for (let r = 0; r <= e; r++) {
					const s = (r - 1) * o, i = r * o, l = r > 0, c = r < e;
					for (let e = 0; e <= o; e++) {
						const a = l && e > 0 ? t[s + e - 1] : 0, r = l && e < o ? t[s + e] : 0, M = c && e > 0 ? t[i + e - 1] : 0, h = c && e < o ? t[i + e] : 0, u = a + r + M + h;
						1 === u || 3 === u ? n += 1 : 2 === u && a === h && (n += 2);
					}
					if (n > a) return n;
				}
				return n;
			}(t, o, n, r.vertices);
			if (e > r.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
			if (r.vertices -= e, r.soContar) return [];
		}
		const s = o + 1, i = new Uint8Array(s * (n + 1)), l = (e, a) => e >= 0 && a >= 0 && e < o && a < n && 1 === t[a * o + e];
		for (let e = 0; e < n; e++) for (let a = 0; a < o; a++) t[e * o + a] && (l(a, e - 1) || (i[e * s + a] |= 1), l(a + 1, e) || (i[e * s + a + 1] |= 2), l(a, e + 1) || (i[(e + 1) * s + a + 1] |= 4), l(a - 1, e) || (i[(e + 1) * s + a] |= 8));
		const c = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, M = (t, e) => {
			const a = t % s, n = (t - a) / s;
			return 1 === e ? n * o + a : 2 === e ? n * o + a - 1 : 4 === e ? (n - 1) * o + a - 1 : (n - 1) * o + a;
		}, h = function(t, o, e) {
			const a = new Int32Array(o * e).fill(-1), n = (t) => {
				for (; a[t] !== t;) a[t] = a[a[t]], t = a[t];
				return t;
			};
			for (let r = 0; r < e; r++) for (let e = 0; e < o; e++) {
				const s = r * o + e;
				if (t[s] && (a[s] = s, e > 0 && t[s - 1] && (a[n(s)] = n(s - 1)), r > 0 && t[s - o])) {
					const t = n(s), e = n(s - o);
					t !== e && (a[t] = e);
				}
			}
			return n;
		}(t, o, n), u = /* @__PURE__ */ new Map();
		for (let d = 0; d < i.length; d++) for (; i[d];) {
			const t = i[d] & -i[d], o = [d];
			let n = d, r = t, l = 0;
			for (;;) {
				i[n] &= ~r;
				const M = n + c(r), h = n % s, u = M % s;
				l += h * ((M - u) / s) - u * ((n - h) / s);
				let f = 0, A = !1;
				for (const o of [
					e(r),
					r,
					a(r)
				]) {
					if (M === d && o === t) {
						A = !0;
						break;
					}
					if (i[M] & o) {
						f = o;
						break;
					}
				}
				if (A) {
					o.push(d);
					break;
				}
				if (!f) throw new Error("anel aberto na poligonização");
				f !== r && o.push(M), n = M, r = f;
			}
			const f = h(M(d, t));
			let A = u.get(f);
			A || (A = {
				externo: null,
				furos: []
			}, u.set(f, A)), l > 0 ? A.externo = o : A.furos.push(o);
		}
		const f = (t) => t.map((t) => {
			const o = t % s;
			return [o, (t - o) / s];
		}), A = [];
		for (const e of u.values()) {
			if (!e.externo) throw new Error("componente sem anel externo");
			A.push([f(e.externo), ...e.furos.map(f)]);
		}
		return A;
	}
	function s(t) {
		try {
			return function(t) {
				let o = 1, e = 0;
				for (const { coordinates: i } of t) {
					o += 2;
					for (const t of i) {
						o += 1 + t.length;
						for (const o of t) e += 2 * o.length;
					}
				}
				const a = new Uint32Array(o), n = new Float64Array(e);
				let r = 0, s = 0;
				a[r++] = t.length;
				for (const { classe: i, coordinates: l } of t) {
					a[r++] = i, a[r++] = l.length;
					for (const t of l) {
						a[r++] = t.length;
						for (const o of t) {
							a[r++] = o.length;
							for (const [t, e] of o) n[s++] = t, n[s++] = e;
						}
					}
				}
				return {
					estrutura: a,
					xy: n
				};
			}(t());
		} catch (o) {
			return null;
		}
	}
	function i(t, o, e) {
		const { largura: a, altura: n, cotas: r } = t, s = Math.max(0, Math.min(a - 1, o - .5)), i = Math.max(0, Math.min(n - 1, e - .5)), l = Math.floor(s), c = Math.floor(i), M = Math.min(a - 1, l + 1), h = Math.min(n - 1, c + 1), u = s - l, f = i - c;
		return (r[c * a + l] * (1 - u) + r[c * a + M] * u) * (1 - f) + (r[h * a + l] * (1 - u) + r[h * a + M] * u) * f;
	}
	function l(t, o, e, a, n, r) {
		let s = 0, i = 0;
		n < 0 ? (s = -1, n += o) : n >= o && (s = 1, n -= o), r < 0 ? (i = -1, r += o) : r >= o && (i = 1, r -= o);
		const l = t(e + s, a + i);
		return l && l.largura === o && l.altura === o ? l.cotas[r * o + n] : void 0;
	}
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * n / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * n)
	}), Object.freeze([
		"Marginal (0 a 10 dB)",
		"Bom (10 a 20 dB)",
		"Forte (20 dB ou mais)"
	]), Object.freeze([
		"#fdae61",
		"#a6d96a",
		"#1a9641"
	]);
	const c = Math.PI, M = Math.sqrt(2), h = 1 / 3, u = Object.freeze({
		NAO_DEFINIDO: 0,
		VISADA: 1,
		DIFRACAO: 2,
		TROPODIFUSAO: 3
	}), f = Object.freeze({
		EQUATORIAL: 1,
		CONTINENTAL_SUBTROPICAL: 2,
		MARITIMO_SUBTROPICAL: 3,
		DESERTO: 4,
		CONTINENTAL_TEMPERADO: 5,
		MARITIMO_TEMPERADO_TERRA: 6,
		MARITIMO_TEMPERADO_MAR: 7
	}), A = Object.freeze({
		MENSAGEM_UNICA: 0,
		ACIDENTAL: 1,
		MOVEL: 2,
		DIFUSAO: 3
	}), d = Object.freeze({
		SUCESSO: 0,
		SUCESSO_COM_AVISOS: 1,
		ALTURA_TX: 1e3,
		ALTURA_RX: 1001,
		CLIMA: 1002,
		TEMPO: 1003,
		LOCAL: 1004,
		SITUACAO: 1005,
		REFRATIVIDADE: 1008,
		FREQUENCIA: 1009,
		POLARIZACAO: 1010,
		EPSILON: 1011,
		SIGMA: 1012,
		IMPEDANCIA_DO_SOLO: 1013,
		MDVAR: 1014,
		TERRA_EFETIVA: 1016,
		REFRATIVIDADE_DE_SUPERFICIE_PEQUENA: 1021,
		REFRATIVIDADE_DE_SUPERFICIE_GRANDE: 1022
	}), E = Object.freeze({
		ALTURA_TX: 1,
		ALTURA_RX: 2,
		FREQUENCIA: 4,
		DISTANCIA_GRANDE_1: 8,
		DISTANCIA_GRANDE_2: 16,
		DISTANCIA_PEQUENA_1: 32,
		DISTANCIA_PEQUENA_2: 64,
		ANGULO_HORIZONTE_TX: 128,
		ANGULO_HORIZONTE_RX: 256,
		DISTANCIA_HORIZONTE_TX_1: 512,
		DISTANCIA_HORIZONTE_RX_1: 1024,
		DISTANCIA_HORIZONTE_TX_2: 2048,
		DISTANCIA_HORIZONTE_RX_2: 4096,
		VARIABILIDADE_EXTREMA: 8192,
		REFRATIVIDADE_DE_SUPERFICIE: 16384
	}), I = (t, o) => t > o ? t : o, p = (t, o) => t < o ? t : o, N = (t, o) => t > o ? t - o : 0, m = (t, o) => t > o ? t - o : 0, O = (t) => Math.trunc(t), w = (t, o) => ({
		re: t,
		im: o
	}), R = (t, o) => w(t.re - o.re, t.im - o.im), _ = (t, o) => w(t.re + o.re, t.im + o.im), T = (t, o) => w(t.re * o, t.im * o), g = (t) => Math.hypot(t.re, t.im);
	function D(t, o) {
		const e = o.re * o.re + o.im * o.im;
		return w((t.re * o.re + t.im * o.im) / e, (t.im * o.re - t.re * o.im) / e);
	}
	function S(t, o, e) {
		const a = O(t[0]);
		let n = O(m(o / t[1], 0)), r = a - O(m(a, e / t[1]));
		r <= n && (n = O(m(n, 1)), r = a - O(m(a, r + 1)));
		const s = r - n;
		let i = -.5 * s;
		const l = r + i;
		let c = .5 * (t[n + 2] + t[r + 2]), M = .5 * (t[n + 2] - t[r + 2]) * i;
		for (let h = 2; h <= s; h++) n++, i++, c += t[n + 2], M += t[n + 2] * i;
		return c /= s, M = 12 * M / ((s * s + 2) * s), {
			y1: c - M * l,
			y2: c + M * (a - l)
		};
	}
	function C(t) {
		return t < 5.76 ? 6.02 + 9.11 * Math.sqrt(t) - 1.27 * t : 12.953 + 10 * Math.log10(t);
	}
	function b(t, o) {
		return 10 * Math.log10(1 + [
			25,
			80,
			177,
			395,
			705
		][t] * Math.pow(1 / o, 4) + [
			24,
			45,
			68,
			80,
			105
		][t] * Math.pow(1 / o, 2));
	}
	function L(t, o) {
		o = p(I(o, 1), 5);
		const e = O(o), a = o - e;
		let n = b(e - 1, t);
		return 0 !== a && (n = (1 - a) * n + a * b(e, t)), n;
	}
	function v(t, o) {
		return o * (1 - .8 * Math.exp(-t / 5e4));
	}
	function U(t) {
		return .78 * t * Math.exp(-.5 * Math.pow(t, .25));
	}
	function P(t, o) {
		let e;
		if (t < 200) {
			const a = -Math.log(o);
			o < 1e-5 || t * Math.pow(a, 3) > 5495 ? (e = -117, t > 1 && (e = 17.372 * Math.log(t) + e)) : e = 25e-6 * Math.pow(t, 2) / o - 8.686 * a - 15;
		} else if (e = .05751 * t - 4.343 * Math.log(t), t < 2e3) {
			const o = .0134 * t * Math.exp(-.005 * t);
			e = (1 - o) * e + o * (17.372 * Math.log(t) - 117);
		}
		return e;
	}
	function F(t, o, e, a, n, r, s, i, l, c, M) {
		const u = function(t, o, e, a, n) {
			const r = t / e - a, s = t - (n[0] + n[1]), i = o / 47.7 * .0795775 * Math.pow(r, 2) * n[0] * s / (s + n[0]), l = o / 47.7 * .0795775 * Math.pow(r, 2) * n[1] * s / (s + n[1]);
			return C(i) + C(l);
		}(t, M, n, l, o), f = function(t, o, e, a, n, r, s) {
			const i = [
				0,
				0,
				0
			], l = [
				0,
				0,
				0
			], c = [
				0,
				0,
				0
			], M = [
				0,
				0,
				0
			], u = [
				0,
				0,
				0
			], f = [
				0,
				0,
				0
			], A = t / e - a;
			i[0] = (t - (n[0] + n[1])) / (t / e - a), i[1] = .5 * Math.pow(n[0], 2) / r[0], i[2] = .5 * Math.pow(n[1], 2) / r[1], l[0] = i[0] * A / 1e3, l[1] = n[0] / 1e3, l[2] = n[1] / 1e3;
			const d = g(s);
			for (let p = 0; p < 3; p++) f[p] = Math.pow(4 / 3 * 637e4 / i[p], h), c[p] = .017778 * f[p] * Math.pow(o, -.3333333333333333) / d, M[p] = 1.607 - c[p];
			u[1] = M[1] * Math.pow(f[1], 2) * Math.pow(o, h) * l[1], u[2] = M[2] * Math.pow(f[2], 2) * Math.pow(o, h) * l[2], u[0] = M[0] * Math.pow(f[0], 2) * Math.pow(o, h) * l[0] + u[1] + u[2];
			const E = P(u[1], c[1]), I = P(u[2], c[2]);
			return .05751 * u[0] - 10 * Math.log10(u[0]) - E - I - 20;
		}(t, M, n, l, o, e, a), A = U(v(c, r)), d = p(15, 5 * Math.log10(1 + 1e-5 * s[0] * s[1] * M * A)), E = v(t, r);
		let I = s[0] * s[1];
		const N = e[0] * e[1] - I;
		0 === i && (I += 10), I = (Math.sqrt(1 + N / I) + (-l * n + (o[0] + o[1])) / t) * p(E * M / 47.7, 6283.2);
		const m = 25.1 / (25.1 + Math.sqrt(I));
		return m * f + (1 - m) * u + d;
	}
	function x(t, o, e, a, n, r, s, i) {
		const l = U(v(t, a)), M = i / 47.7, h = (o[0] + o[1]) / Math.sqrt(Math.pow(t, 2) + Math.pow(o[0] + o[1], 2)), u = w(h, 0);
		let f = T(D(R(u, e), _(u, e)), Math.exp(-p(10, M * l * h)));
		const A = Math.pow(f.re, 2) + Math.pow(f.im, 2);
		(A < .25 || A < h) && (f = T(f, Math.sqrt(h / A)));
		let d = 2 * M * o[0] * o[1] / t;
		d > c / 2 && (d = c - Math.pow(c / 2, 2) / d);
		const E = _(w(Math.cos(d), -Math.sin(d)), f), N = -10 * Math.log10(Math.pow(E.re, 2) + Math.pow(E.im, 2)), m = n * t + r, O = 1 / (1 + i * a / I(1e4, s));
		return O * N + (1 - O) * m;
	}
	function y(t, o, e, a, n, r, s, i, l) {
		let c;
		const h = s / 47.7;
		if (l.h0 > 15) c = l.h0;
		else {
			let s = e[0] - e[1], i = a[1] / a[0];
			s < 0 && (s = -s, i = 1 / i);
			const u = o[0] + o[1] + t / n, f = 2 * h * u * a[0], A = 2 * h * u * a[1];
			if (f < .2 && A < .2) return 1001;
			let d = (t - s) / (t + s);
			const E = p(I(.1, i / d), 10);
			d = I(.1, d);
			const N = (t - s) * (t + s) * u * .25 / t, m = N / 1755.6 * (1 + (.031 - .00232 * r + 567e-8 * Math.pow(r, 2)) * Math.exp(-Math.pow(p(1.7, N / 8e3), 6))), O = (L(f, m) + L(A, m)) / 2;
			c = O + p(O, 6 * (.6 - Math.log10(I(m, 1))) * Math.log10(d) * Math.log10(E)), c = I(c, 0), m < 1 && (c = m * c + 10 * (1 - m) * Math.log10(Math.pow((1 + M / f) * (1 + M / A), 2) * (f + A) / (f + A + 2 * M))), c > 15 && l.h0 >= 0 && (c = l.h0);
		}
		l.h0 = c;
		const u = t / n - i;
		return function(t) {
			let o;
			return o = t <= 1e4 ? 0 : t <= 7e4 ? 1 : 2, [
				133.4,
				104.6,
				71.8
			][o] + [
				332e-6,
				212e-6,
				157e-6
			][o] * t + [
				-10,
				-2.5,
				5
			][o] * Math.log10(t);
		}(u * t) + 10 * Math.log10(47.7 * h * Math.pow(u, 4)) - .1 * (r - 301) * Math.exp(-u * t / 4e4) + c;
	}
	function z(t) {
		let o = t;
		t > .5 && (o = 1 - o);
		const e = Math.sqrt(-2 * Math.log(o));
		let a = e - ((.010328 * e + .802853) * e + 2.515516) / (((.001308 * e + .189269) * e + 1.432788) * e + 1);
		return t > .5 && (a = -a), a;
	}
	function q(t, o, e, a, n, r) {
		return (t + o / (1 + Math.pow((r - a) / n, 2))) * Math.pow(r / e, 2) / (1 + Math.pow(r / e, 2));
	}
	const H = [
		[
			-9.67,
			-.62,
			1.26,
			-9.21,
			-.62,
			-.39,
			3.15
		],
		[
			12.7,
			9.19,
			15.5,
			9.05,
			9.19,
			2.86,
			857.9
		],
		[
			144900,
			228900,
			262600,
			84100,
			228900,
			141700,
			2222e3
		],
		[
			190300,
			205200,
			185200,
			101100,
			205200,
			315900,
			164800
		],
		[
			133800,
			143600,
			99800,
			98600,
			143600,
			167400,
			116300
		]
	], V = [
		2.13,
		2.66,
		6.11,
		1.98,
		2.68,
		6.86,
		8.51
	], j = [
		159.5,
		7.67,
		6.65,
		13.11,
		7.16,
		10.38,
		169.8
	], X = [
		762200,
		100400,
		138200,
		139100,
		93700,
		187800,
		609800
	], B = [
		123600,
		172500,
		242200,
		132700,
		186800,
		169600,
		119900
	], G = [
		94500,
		136400,
		178600,
		193500,
		133500,
		108900,
		106600
	], Z = [
		2.11,
		6.87,
		10.08,
		3.68,
		4.75,
		8.58,
		8.43
	], Q = [
		102.3,
		15.53,
		9.6,
		159.3,
		8.12,
		13.97,
		8.19
	], W = [
		636900,
		138700,
		165300,
		464400,
		93200,
		216e3,
		136200
	], k = [
		134800,
		143700,
		225700,
		93100,
		135900,
		152e3,
		188500
	], K = [
		95600,
		98600,
		129700,
		94200,
		113400,
		122700,
		122900
	], $ = [
		1.224,
		.801,
		1.38,
		1,
		1.224,
		1.518,
		1.518
	], J = [
		1.282,
		2.161,
		1.282,
		20,
		1.282,
		1.282,
		1.282
	], Y = [
		1,
		1,
		1,
		1,
		.92,
		1,
		1
	], tt = [
		0,
		0,
		0,
		0,
		.25,
		0,
		0
	], ot = [
		0,
		0,
		0,
		0,
		1.77,
		0,
		0
	], et = [
		1,
		.93,
		1,
		.93,
		.93,
		1,
		1
	], at = [
		0,
		.31,
		0,
		.19,
		.31,
		0,
		0
	], nt = [
		0,
		2,
		0,
		1.79,
		2,
		0,
		0
	];
	function rt(t) {
		const { hTx: o, hRx: e, pfl: a, clima: n, N0: r, fMhz: s, pol: i, epsilon: l, sigma: c, mdvar: M, tempo: f, local: _, situacao: T } = t, C = { warnings: 0 }, b = (t) => ({
			erro: t,
			perdaDb: NaN,
			avisos: C.warnings,
			modo: u.NAO_DEFINIDO,
			perdaReferenciaDb: NaN,
			perdaEspacoLivreDb: NaN,
			deltaH: NaN,
			alturasEfetivas: [NaN, NaN],
			distanciasHorizonte: [NaN, NaN],
			angulosHorizonte: [NaN, NaN],
			Ns: NaN,
			distanciaKm: a[0] * a[1] / 1e3
		});
		let L = function(t, o, e, a, n, r, s, i, l, c, M, h, u) {
			return (t < 1 || t > 1e3) && (u.warnings |= E.ALTURA_TX), t < .5 || t > 3e3 ? d.ALTURA_TX : ((o < 1 || o > 1e3) && (u.warnings |= E.ALTURA_RX), o < .5 || o > 3e3 ? d.ALTURA_RX : e >= 1 && e <= 7 && Number.isInteger(e) ? s < 250 || s > 400 ? d.REFRATIVIDADE : ((i < 40 || i > 1e4) && (u.warnings |= E.FREQUENCIA), i < 20 || i > 2e4 ? d.FREQUENCIA : 0 !== l && 1 !== l ? d.POLARIZACAO : c < 1 ? d.EPSILON : M <= 0 ? d.SIGMA : h < 0 || h > 3 && h < 10 || h > 13 && h < 20 || h > 23 && h < 30 || h > 33 ? d.MDVAR : r <= 0 || r >= 100 ? d.SITUACAO : a <= 0 || a >= 100 ? d.TEMPO : n <= 0 || n >= 100 ? d.LOCAL : d.SUCESSO) : d.CLIMA);
		}(o, e, n, f, _, T, r, s, i, l, c, M, C);
		if (L !== d.SUCESSO) return b(L);
		const U = O(a[0]), P = O(.1 * U);
		let rt = 0;
		for (let h = P; h <= U - P; h++) rt += a[h + 2];
		rt /= U - 2 * P + 1;
		const { Zg: st, gammaE: it, Ns: lt } = function(t, o, e, a, n, r) {
			const s = 0 === o ? e : e * Math.exp(-o / 9460), i = 157e-9 * (1 - .04665 * Math.exp(s / 179.3)), l = w(n, 18e3 * r / t);
			let c = function(t) {
				const o = g(t);
				if (0 === o) return w(0, 0);
				const e = Math.sqrt((o + t.re) / 2), a = Math.sqrt((o - t.re) / 2);
				return w(e, t.im < 0 ? -a : a);
			}(R(l, w(1, 0)));
			return 1 === a && (c = D(c, l)), {
				Zg: c,
				gammaE: i,
				Ns: s
			};
		}(s, rt, r, i, l, c), ct = [o, e], { thetaHzn: Mt, dHznMeter: ht, hEMeter: ut, deltaHMeter: ft, dMeter: At } = function(t, o, e) {
			const a = t[0] * t[1], n = O(t[0]), r = 1 / o, { thetaHzn: s, dHznMeter: i } = function(t, o, e) {
				const a = O(t[0]), n = t[1], r = t[0] * t[1], s = t[2] + e[0], i = t[a + 2] + e[1], l = [(i - s) / r - r / (2 * o), -(i - s) / r - r / (2 * o)], c = [r, r];
				let M = 0, h = r;
				for (let u = 1; u < a; u++) {
					M += n, h -= n;
					const e = (t[u + 2] - s) / M - M / (2 * o), a = -(i - t[u + 2]) / h - h / (2 * o);
					e > l[0] && (l[0] = e, c[0] = M), a > l[1] && (l[1] = a, c[1] = h);
				}
				return {
					thetaHzn: l,
					dHznMeter: c
				};
			}(t, r, e), l = [0, 0], c = p(15 * e[0], .1 * i[0]), M = a - p(15 * e[1], .1 * i[1]), h = function(t, o, e) {
				const a = /* @__PURE__ */ new Float64Array(247), n = O(t[0]);
				let r = o / t[1], s = e / t[1];
				if (s - r < 2) return 0;
				let i = O(.1 * (s - r + 8));
				i = p(I(4, i), 25);
				const l = 10 * i - 5, c = l - i, M = l - 1;
				a[0] = M, a[1] = 1, s = (s - r) / M;
				let h = O(r);
				r -= Math.fround(h + 1);
				for (let E = 0; E < l; E++) {
					for (; r > 0 && h + 1 < n;) r--, h++;
					a[E + 2] = t[h + 3] + (t[h + 3] - t[h + 2]) * r, r += s;
				}
				const u = S(a, 0, M);
				let f = u.y1;
				const A = (u.y2 - f) / M, d = new Float64Array(l);
				for (let E = 0; E < l; E++) d[E] = a[E + 2] - f, f += A;
				return d.sort(), (d[l - i] - d[l - 1 - c]) / (1 - .8 * Math.exp(-(e - o) / 5e4));
			}(t, c, M);
			if (i[0] + i[1] > 1.5 * a) {
				const o = S(t, c, M);
				l[0] = e[0] + m(t[2], o.y1), l[1] = e[1] + m(t[n + 2], o.y2);
				for (let t = 0; t < 2; t++) i[t] = Math.sqrt(2 * l[t] * r) * Math.exp(-.07 * Math.sqrt(h / I(l[t], 5)));
				const u = i[0] + i[1];
				if (u <= a) {
					const t = Math.pow(a / u, 2);
					for (let o = 0; o < 2; o++) l[o] = l[o] * t, i[o] = Math.sqrt(2 * l[o] * r) * Math.exp(-.07 * Math.sqrt(h / I(l[o], 5)));
				}
				for (let t = 0; t < 2; t++) {
					const o = Math.sqrt(2 * l[t] * r);
					s[t] = (.65 * h * (o / i[t] - 1) - 2 * l[t]) / o;
				}
			} else {
				const o = S(t, c, .9 * i[0]);
				l[0] = e[0] + m(t[2], o.y1);
				const r = S(t, a - .9 * i[1], M);
				l[1] = e[1] + m(t[n + 2], r.y2);
			}
			return {
				thetaHzn: s,
				dHznMeter: i,
				hEMeter: l,
				deltaHMeter: h,
				dMeter: a
			};
		}(a, it, ct), dt = function(t, o, e, a, n, r, s, i, l, c, M, h) {
			const f = 1 / r, A = [Math.sqrt(2 * n[0] * f), Math.sqrt(2 * n[1] * f)], m = A[0] + A[1], O = a[0] + a[1], w = -I(t[0] + t[1], -O / f);
			Math.abs(t[0]) > .2 && (h.warnings |= E.ANGULO_HORIZONTE_TX), Math.abs(t[1]) > .2 && (h.warnings |= E.ANGULO_HORIZONTE_RX), a[0] < .1 * A[0] && (h.warnings |= E.DISTANCIA_HORIZONTE_TX_1), a[1] < .1 * A[1] && (h.warnings |= E.DISTANCIA_HORIZONTE_RX_1), a[0] > 3 * A[0] && (h.warnings |= E.DISTANCIA_HORIZONTE_TX_2), a[1] > 3 * A[1] && (h.warnings |= E.DISTANCIA_HORIZONTE_RX_2);
			const R = (t) => ({
				erro: t,
				ArefDb: NaN,
				modo: u.NAO_DEFINIDO
			});
			if (s < 150) return R(d.REFRATIVIDADE_DE_SUPERFICIE_PEQUENA);
			if (s > 400) return R(d.REFRATIVIDADE_DE_SUPERFICIE_GRANDE);
			if (s < 250 && (h.warnings |= E.REFRATIVIDADE_DE_SUPERFICIE), f < 4e6 || f > 13333333) return R(d.TERRA_EFETIVA);
			if (e.re <= Math.abs(e.im)) return R(d.IMPEDANCIA_DO_SOLO);
			const _ = I(m, O + 5 * Math.pow(Math.pow(f, 2) / o, 1 / 3)), T = _ + 10 * Math.pow(Math.pow(f, 2) / o, 1 / 3), g = F(_, a, n, e, f, i, l, 0, w, m, o), D = (F(T, a, n, e, f, i, l, 0, w, m, o) - g) / (T - _), S = g - D * _;
			let C, b;
			if (c < Math.abs(n[0] - n[1]) / .2 && (h.warnings |= E.DISTANCIA_PEQUENA_1), c < 1e3 && (h.warnings |= E.DISTANCIA_PEQUENA_2), c > 1e6 && (h.warnings |= E.DISTANCIA_GRANDE_1), c > 2e6 && (h.warnings |= E.DISTANCIA_GRANDE_2), c < m) {
				const t = m * D + S;
				let a, r = .04 * o * n[0] * n[1];
				S >= 0 ? (r = p(r, .5 * O), a = r + .25 * (O - r)) : a = I(-S / D, .25 * O);
				const s = x(a, n, e, i, D, S, m, o);
				let l = !1, M = 0, h = 0;
				if (r < a) {
					const c = x(r, n, e, i, D, S, m, o), u = Math.log(m / r);
					h = I(0, ((m - r) * (s - c) - (a - r) * (t - c)) / ((m - r) * Math.log(a / r) - (a - r) * u)), l = S > 0 || h > 0, l && (M = (t - c - h * u) / (m - r), M < 0 && (M = 0, h = N(t, c) / u, 0 === h && (M = D)));
				}
				l || (M = N(t, s) / (m - a), h = 0, 0 === M && (M = D)), C = t - M * m - h * Math.log(m) + M * c + h * Math.log(c), b = u.VISADA;
			} else {
				const e = O + 2e5, r = { h0: -1 }, i = y(O + 4e5, t, a, n, f, s, o, w, r), l = y(e, t, a, n, f, s, o, w, r);
				let M, h, A;
				l < 1e3 ? (M = (i - l) / 2e5, A = I(I(m, O + 1.088 * Math.pow(Math.pow(f, 2) / o, 1 / 3) * Math.log(o)), (l - S - M * e) / (D - M)), h = (D - M) * A + S) : (M = D, h = S, A = 1e7), c > A ? (C = M * c + h, b = u.TROPODIFUSAO) : (C = D * c + S, b = u.DIFRACAO);
			}
			return C = I(C, 0), {
				erro: d.SUCESSO,
				ArefDb: C,
				modo: b
			};
		}(Mt, s, st, ht, ut, it, lt, ft, ct, At, 0, C);
		if (dt.erro !== d.SUCESSO) return b(dt.erro);
		const Et = function(t, o) {
			return 32.45 + 20 * Math.log10(o) + 20 * Math.log10(t / 1e3);
		}(At, s), It = function(t, o, e, a, n, r, s, i, l, c, M) {
			let u = z(t / 100), f = z(o / 100);
			const d = z(e / 100), I = l - 1, p = r / 47.7, N = Math.sqrt(18e6 * a[0]) + Math.sqrt(18e6 * a[1]) + Math.pow(5757e11 / p, h), m = s < N ? 13e4 * s / N : 13e4 + s - N;
			let O = c;
			const w = O >= 20;
			w && (O -= 20);
			const R = w ? 0 : 5 + 3 * Math.exp(-m / 1e5), _ = O >= 10;
			_ && (O -= 10);
			const T = q(H[0][I], H[1][I], H[2][I], H[3][I], H[4][I], m);
			let g;
			if (O === A.MENSAGEM_UNICA ? (u = d, f = d) : O === A.ACIDENTAL ? f = d : O === A.MOVEL && (f = u), (Math.abs(u) > 3.1 || Math.abs(f) > 3.1 || Math.abs(d) > 3.1) && (M.warnings |= E.VARIABILIDADE_EXTREMA), _) g = 0;
			else {
				const t = v(s, n);
				g = 10 * p * t / (p * t + 13);
			}
			const D = g * f, S = Math.log(.133 * p), C = Y[I] + tt[I] / (Math.pow(ot[I] * S, 2) + 1), b = et[I] + at[I] / (Math.pow(nt[I] * S, 2) + 1), L = q(V[I], j[I], X[I], B[I], G[I], m) * C, U = q(Z[I], Q[I], W[I], k[I], K[I], m) * b, P = $[I] * U;
			let F;
			F = u < 0 ? L : u <= J[I] ? U : P + (U - P) * J[I] / u;
			const x = F * u, y = Math.pow(R, 2) + Math.pow(x, 2) / (7.8 + Math.pow(d, 2)) + Math.pow(D, 2) / (24 + Math.pow(d, 2));
			let rt, st;
			O === A.MENSAGEM_UNICA ? (rt = 0, st = Math.sqrt(Math.pow(F, 2) + Math.pow(g, 2) + y) * d) : O === A.ACIDENTAL ? (rt = x, st = Math.sqrt(Math.pow(g, 2) + y) * d) : O === A.MOVEL ? (rt = Math.sqrt(Math.pow(F, 2) + Math.pow(g, 2)) * u, st = Math.sqrt(y) * d) : (rt = x + D, st = Math.sqrt(y) * d);
			let it = i - T - rt - st;
			return it < 0 && (it = it * (29 - it) / (29 - 10 * it)), it;
		}(f, _, T, ut, ft, s, At, dt.ArefDb, n, M, C) + Et;
		return L = 0 !== C.warnings ? d.SUCESSO_COM_AVISOS : d.SUCESSO, {
			erro: L,
			perdaDb: It,
			avisos: C.warnings,
			modo: dt.modo,
			perdaReferenciaDb: dt.ArefDb,
			perdaEspacoLivreDb: Et,
			deltaH: ft,
			alturasEfetivas: ut,
			distanciasHorizonte: ht,
			angulosHorizonte: Mt,
			Ns: lt,
			distanciaKm: a[0] * a[1] / 1e3
		};
	}
	const st = 6371e3, it = Math.PI / 180, lt = 180 / Math.PI;
	function ct(t) {
		let o = -90, e = 90, a = 180, n = -180;
		for (const r of t) {
			const t = r.alcance / st * lt, s = t / Math.cos(r.lat * it);
			o = Math.max(o, r.lat + t), e = Math.min(e, r.lat - t), a = Math.min(a, r.lon - s), n = Math.max(n, r.lon + s);
		}
		return {
			oeste: a,
			sul: e,
			leste: n,
			norte: o
		};
	}
	const Mt = Object.freeze([
		0,
		10,
		20
	]), ht = Object.freeze({
		SEM_ENLACE: 0,
		MARGINAL: 1,
		BOM: 2,
		FORTE: 3
	}), ut = (Object.freeze([
		"Marginal (0 a 10 dB)",
		"Bom (10 a 20 dB)",
		"Forte (20 dB ou mais)"
	]), Object.freeze([
		"#fdae61",
		"#a6d96a",
		"#1a9641"
	]), Object.freeze([
		{
			valor: "medio",
			rotulo: "Médio",
			permissividade: 15,
			condutividade: .005
		},
		{
			valor: "pobre",
			rotulo: "Pobre (seco, arenoso)",
			permissividade: 4,
			condutividade: .001
		},
		{
			valor: "bom",
			rotulo: "Bom (úmido, fértil)",
			permissividade: 25,
			condutividade: .02
		},
		{
			valor: "agua-doce",
			rotulo: "Água doce",
			permissividade: 81,
			condutividade: .01
		},
		{
			valor: "mar",
			rotulo: "Água do mar",
			permissividade: 81,
			condutividade: 5
		}
	])), ft = (Object.freeze([
		{
			valor: f.EQUATORIAL,
			rotulo: "Equatorial"
		},
		{
			valor: f.CONTINENTAL_SUBTROPICAL,
			rotulo: "Continental subtropical"
		},
		{
			valor: f.MARITIMO_SUBTROPICAL,
			rotulo: "Marítimo subtropical"
		},
		{
			valor: f.DESERTO,
			rotulo: "Desértico"
		},
		{
			valor: f.CONTINENTAL_TEMPERADO,
			rotulo: "Continental temperado"
		},
		{
			valor: f.MARITIMO_TEMPERADO_TERRA,
			rotulo: "Marítimo temperado (terra)"
		},
		{
			valor: f.MARITIMO_TEMPERADO_MAR,
			rotulo: "Marítimo temperado (mar)"
		}
	]), Object.freeze([
		{
			valor: "movel",
			mdvar: A.MOVEL,
			rotulo: "Móvel"
		},
		{
			valor: "acidental",
			mdvar: A.ACIDENTAL,
			rotulo: "Acidental"
		},
		{
			valor: "difusao",
			mdvar: A.DIFUSAO,
			rotulo: "Difusão (broadcast)"
		},
		{
			valor: "mensagem-unica",
			mdvar: A.MENSAGEM_UNICA,
			rotulo: "Mensagem única"
		}
	]));
	function At(t) {
		return t >= Mt[0] ? t < Mt[1] ? ht.MARGINAL : t < Mt[2] ? ht.BOM : ht.FORTE : ht.SEM_ENLACE;
	}
	function dt(t) {
		const o = ut.find((o) => o.valor === t.solo) ?? ut[0], e = ft.find((o) => o.valor === t.variabilidade) ?? ft[0];
		return {
			fMhz: t.frequenciaMhz,
			pol: "horizontal" === t.polarizacao ? 0 : 1,
			clima: t.clima,
			N0: t.refratividade,
			epsilon: o.permissividade,
			sigma: o.condutividade,
			mdvar: e.mdvar,
			tempo: t.tempo,
			local: t.locais,
			situacao: t.situacoes
		};
	}
	Object.freeze({
		frequenciaMhz: 60,
		polarizacao: "vertical",
		clima: f.CONTINENTAL_SUBTROPICAL,
		refratividade: 301,
		solo: "medio",
		variabilidade: "movel",
		tempo: 50,
		locais: 50,
		situacoes: 50
	}), Object.freeze({
		alturaAntena: 3,
		potenciaW: 10,
		ganhoDbi: 2.15,
		perdasDb: 1
	}), Object.freeze({
		alturaAntena: 2,
		ganhoDbi: 2.15,
		perdasDb: 1,
		sensibilidadeDbm: -107
	}), Object.freeze({
		[u.NAO_DEFINIDO]: "não calculado",
		[u.VISADA]: "visada",
		[u.DIFRACAO]: "difração",
		[u.TROPODIFUSAO]: "tropodifusão"
	});
	const Et = E.DISTANCIA_PEQUENA_1 | E.DISTANCIA_PEQUENA_2, It = Math.PI / 180, pt = 180 / Math.PI, Nt = 2 * Math.PI;
	var mt = class extends Error {
		constructor(t) {
			super(`A estação ${t} está fora do relevo disponível.`), this.name = "ErroEstacaoSemTerreno", this.estacao = t;
		}
	};
	function Ot(t, o, e) {
		const { nAmostras: a, nRaios: n, perda: r } = t, s = o / t.passo;
		if (!(s <= a + 1e-9)) return NaN;
		let i = Math.floor(s), l = s - i;
		i < 1 && (i = 1, l = 0);
		let c = i + 1;
		c > a && (c = i, l = 0);
		const M = e / t.dTheta, h = Math.floor(M), u = M - h, f = (h % n + n) % n, A = (f + 1) % n, d = a + 1;
		let E = 0, I = 0;
		const p = (t, o, e) => {
			if (e <= 0) return;
			const a = r[t * d + o];
			Number.isFinite(a) && (E += a * e, I += e);
		};
		return p(f, i, (1 - u) * (1 - l)), p(f, c, (1 - u) * l), p(A, i, u * (1 - l)), p(A, c, u * l), I > 0 ? E / I : NaN;
	}
	function wt(t, o) {
		const { lonW: e, latN: a, dLon: n, dLat: r, w: s, h: i } = t, l = new Uint8Array(s * i + 7 >> 3);
		for (let c = 0, M = 0; c < i; c++) {
			const t = a - (c + .5) * r;
			for (let a = 0; a < s; a++, M++) Number.isFinite(o(t, e + (a + .5) * n)) || (l[M >> 3] |= 1 << (7 & M));
		}
		return l;
	}
	function Rt(t, o) {
		const e = [
			0,
			0,
			0,
			0
		];
		let a = 0, n = 0;
		for (let r = 0; r < t.h; r++) {
			const s = (t.latN - r * t.dLat) * It, i = (t.latN - (r + 1) * t.dLat) * It, l = 40589641 * t.dLon * It * (Math.sin(s) - Math.sin(i));
			for (let c = 0; c < t.w; c++) {
				const s = o[r * t.w + c];
				255 !== s ? s > 0 && (a += l, e[s] += l) : n++;
			}
		}
		return {
			areaCobertaKm2: a,
			areaPorClasse: e,
			semTerreno: n,
			celulaM: t.passo
		};
	}
	function _t(t, o = () => {}) {
		const { estacao: e, cotaAntena: a, radio: n, receptor: r, zoom: s, tiles: c, passo: M } = t, h = function(t, o) {
			if (!o.length) return () => NaN;
			let e = 1 / 0, a = 1 / 0, n = -1 / 0, r = -1 / 0;
			for (const i of o) e = Math.min(e, i.x), a = Math.min(a, i.y), n = Math.max(n, i.x), r = Math.max(r, i.y);
			const s = n - e + 1, c = new Array(s * (r - a + 1)).fill(null);
			for (const i of o) c[(i.y - a) * s + (i.x - e)] = i;
			const M = o[0].largura, h = (t, o) => t < e || t > n || o < a || o > r ? null : c[(o - a) * s + (t - e)];
			return (o, e) => {
				const a = function(t, o, e, a) {
					const n = 2 ** e, r = Math.max(-85.051129, Math.min(85.051129, o)), s = (function(t) {
						const o = t + 180;
						if (o >= 0 && o < 360) {
							const t = o + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * n, i = Math.sin(r * Math.PI / 180), l = (.5 - Math.log((1 + i) / (1 - i)) / (4 * Math.PI)) * n, c = Math.min(n - 1, Math.max(0, Math.floor(s))), M = Math.min(n - 1, Math.max(0, Math.floor(l))), h = (t) => Math.min(a, Math.max(0, t * a));
					return {
						z: e,
						x: c,
						y: M,
						px: h(s - c),
						py: h(l - M)
					};
				}(e, o, t, M), n = h(a.x, a.y);
				return n ? function(t, o, e, a, n, r, s) {
					const c = a - .5, M = n - .5;
					if (c >= 0 && M >= 0 && c <= t.largura - 1 && M <= t.altura - 1) return i(t, a, n);
					const h = Math.floor(c), u = Math.floor(M), f = l(s, r, o, e, h, u), A = l(s, r, o, e, h + 1, u), d = l(s, r, o, e, h, u + 1), E = l(s, r, o, e, h + 1, u + 1);
					if (!(f >= -1 / 0 && A >= -1 / 0 && d >= -1 / 0 && E >= -1 / 0)) return i(t, a, n);
					const I = c - h, p = M - u;
					return (f * (1 - I) + A * I) * (1 - p) + (d * (1 - I) + E * I) * p;
				}(n, a.x, a.y, a.px, a.py, M, h) : NaN;
			};
		}(s, c), u = function(t, o, { passo: e, radio: a, receptor: n, cotaAntena: r = null, aoProgredir: s = null }) {
			if (!(e > 0 && t.alcance > 0)) throw new Error("passo e alcance precisam ser positivos");
			const i = Number.isFinite(r) ? r : o(t.lat, t.lon);
			if (!Number.isFinite(i)) throw new mt(t.nome);
			const { nAmostras: l, passoRaio: c, nRaios: M, sub: h, passoPerfil: u } = function(t, o) {
				const e = Math.max(1, Math.min(400, Math.ceil(t / o))), a = t / e, n = Math.min(1440, Math.max(360, Math.ceil(Nt * t / a))), r = Math.max(1, Math.ceil(a / o - .05));
				return {
					nAmostras: e,
					passoRaio: a,
					nRaios: n,
					sub: r,
					passoPerfil: a / r
				};
			}(t.alcance, e), f = l * h, A = Nt / M, E = l + 1, I = new Float32Array(M * E), p = {
				...dt(a),
				hTx: t.alturaAntena,
				hRx: n.alturaAntena,
				pfl: null
			}, N = t.alcance < 1e3 ? 0 : Et, m = new Float64Array(f + 1), O = new Float64Array(f + 1);
			for (let d = 1; d <= f; d++) {
				const t = d * u / st;
				m[d] = Math.sin(t), O[d] = Math.cos(t);
			}
			const w = t.lat * It, R = Math.sin(w), _ = Math.cos(w), T = new Float64Array(f + 3);
			T[1] = u, T[2] = i, p.pfl = T;
			const g = new Uint8Array(f + 1);
			let D = 0, S = 0;
			for (let C = 0; C < M; C++) {
				const e = C * A, a = Math.sin(e), n = Math.cos(e), r = C * E;
				I[r] = NaN;
				let u = i;
				for (let s = 1; s <= f; s++) {
					const e = R * O[s] + _ * m[s] * n, r = o(Math.asin(e) * pt, t.lon + Math.atan2(a * m[s] * _, O[s] - R * e) * pt);
					g[s] = Number.isFinite(r) ? 1 : 0, g[s] && (u = r), T[s + 2] = u;
				}
				for (let t = 1; t <= l; t++) {
					const o = t * h;
					if (!g[o]) {
						I[r + t] = NaN;
						continue;
					}
					T[0] = o;
					const e = rt(p);
					e.erro === d.SUCESSO || e.erro === d.SUCESSO_COM_AVISOS ? (S |= t * c < 1e3 ? e.avisos & ~N : e.avisos, I[r + t] = e.perdaDb) : (D++, I[r + t] = NaN);
				}
				!s || 31 & ~C || s(C / M);
			}
			return s && s(1), {
				lat: t.lat,
				lon: t.lon,
				alcance: t.alcance,
				passo: c,
				passoPerfil: u,
				sub: h,
				nRaios: M,
				nAmostras: l,
				dTheta: A,
				perda: I,
				z0: i,
				falhasItm: D,
				avisosItm: S
			};
		}(e, h, {
			passo: M,
			radio: n,
			receptor: r,
			cotaAntena: a,
			aoProgredir: (t) => o("estacoes", t)
		}), f = function(t, o, e = 4e6) {
			const { oeste: a, sul: n, leste: r, norte: s } = ct(t), i = Math.cos((s + n) / 2 * it), l = (t) => {
				const o = t / st * lt, e = o / i;
				return {
					dLat: o,
					dLon: e,
					w: Math.ceil((r - a) / e),
					h: Math.ceil((s - n) / o)
				};
			};
			let c = o, M = l(c), h = !1;
			return M.w * M.h > e && (c *= 1.001 * Math.sqrt(M.w * M.h / e), M = l(c), h = !0), {
				lonW: a,
				latN: s,
				dLon: M.dLon,
				dLat: M.dLat,
				w: M.w,
				h: M.h,
				passo: c,
				engrossou: h
			};
		}([e], M);
		return {
			varredura: u,
			grade: f,
			buracos: wt(f, h)
		};
	}
	function Tt(t, e = () => {}) {
		const { estacoes: a, sensibilidade: n } = t, i = function(t, o, e = 4e6) {
			const a = t.reduce((t, o) => o.passo < t.passo ? o : t), { dLon: n, dLat: r } = a, s = a.lonW - Math.ceil((a.lonW - o.oeste) / n) * n, i = a.latN + Math.ceil((o.norte - a.latN) / r) * r, l = Math.ceil((o.leste - s) / n), c = Math.ceil((i - o.sul) / r);
			let M = 1;
			for (; Math.ceil(l / M) * Math.ceil(c / M) > e;) M++;
			return {
				lonW: s,
				latN: i,
				dLon: n * M,
				dLat: r * M,
				w: Math.ceil(l / M),
				h: Math.ceil(c / M),
				passo: a.passo * M,
				engrossou: Boolean(a.engrossou) || M > 1,
				fator: M
			};
		}(a.map((t) => t.grade), ct(a.map((t) => t.varredura)));
		e("classes", 0);
		const { classes: l } = function(t, o, e, a = null) {
			const { lonW: n, latN: r, dLon: s, dLat: i, w: l, h: c } = t, M = new Uint8Array(l * c), h = new Uint8Array(l * c);
			o.forEach(({ varredura: t, grade: u, buracos: f, ganho: A }, d) => {
				const E = t.lat * It, I = Math.sin(E), p = Math.cos(E), N = Math.sin(t.alcance / 12742e3) ** 2, m = t.alcance / st * pt, O = m / Math.cos(E), w = Math.max(0, Math.floor((r - (t.lat + m)) / i)), R = Math.min(c - 1, Math.ceil((r - (t.lat - m)) / i)), _ = Math.max(0, Math.floor((t.lon - O - n) / s)), T = Math.min(l - 1, Math.ceil((t.lon + O - n) / s)), g = T - _ + 1, D = new Float64Array(g), S = new Float64Array(g), C = new Float64Array(g), b = new Int32Array(g);
				for (let o = _; o <= T; o++) {
					const e = n + (o + .5) * s, a = (e - t.lon) * It;
					D[o - _] = Math.sin(a / 2) ** 2, S[o - _] = Math.sin(a), C[o - _] = Math.cos(a), b[o - _] = Math.floor((e - u.lonW) / u.dLon);
				}
				const L = A - e;
				for (let o = w; o <= R; o++) {
					const e = r - (o + .5) * i, a = e * It, n = Math.sin(a), s = Math.cos(a), c = Math.sin((a - E) / 2) ** 2, A = p * s, d = Math.floor((u.latN - e) / u.dLat), m = d >= 0 && d < u.h;
					for (let r = _; r <= T; r++) {
						const e = o * l + r, a = r - _, i = c + A * D[a];
						if (i > N) continue;
						const E = b[a];
						if (m && E >= 0 && E < u.w) {
							const t = d * u.w + E;
							if (f[t >> 3] >> (7 & t) & 1) {
								h[e] |= 1;
								continue;
							}
						}
						h[e] |= 2;
						const O = 12742e3 * Math.asin(Math.sqrt(i));
						let w = Math.atan2(S[a] * s, p * n - I * s * C[a]);
						w < 0 && (w += Nt);
						const R = Ot(t, O, w);
						if (!Number.isFinite(R)) continue;
						const T = At(L - R);
						T > M[e] && (M[e] = T);
					}
				}
				a && a((d + 1) / o.length);
			});
			for (let u = 0; u < M.length; u++) 1 === h[u] && (M[u] = 255);
			return { classes: M };
		}(i, a, n, (t) => e("classes", t));
		return {
			grade: o(i, l),
			resumo: Rt(i, l),
			engrossou: i.engrossou,
			poligonos: s(() => function(t, o, e = null) {
				const { w: a, h: n, lonW: s, latN: i, dLon: l, dLat: c } = t, M = new Uint8Array(a * n), h = (t) => Math.round(1e6 * t) / 1e6, u = [];
				for (const f of function(t) {
					const o = /* @__PURE__ */ new Uint8Array(4);
					for (let a = 0; a < t.length; a++) {
						const e = t[a];
						e >= 1 && e <= 3 && (o[e] = 1);
					}
					const e = [];
					for (let a = 1; a <= 3; a++) o[a] && e.push(a);
					return e;
				}(o)) {
					for (let t = 0; t < o.length; t++) M[t] = o[t] === f ? 1 : 0;
					u.push({
						classe: f,
						coordinates: r(M, a, n, e).map((t) => t.map((t) => t.map(([t, o]) => [h(s + t * l), h(i - o * c)])))
					});
				}
				return u;
			}(i, l))
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = ({ data: t }) => {
		try {
			const o = function(t, o = () => {}) {
				if ("estacao" === t?.tipo) return _t(t, o);
				if ("combinar" === t?.tipo) return Tt(t, o);
				throw new Error(`pedido desconhecido: ${t?.tipo}`);
			}(t, (t, o) => self.postMessage({
				tipo: "progresso",
				etapa: t,
				fracao: o
			}));
			self.postMessage({
				tipo: "pronto",
				...o
			}, function(t) {
				return t.poligonos ? [(o = t.poligonos).estrutura.buffer, o.xy.buffer] : t.varredura ? [t.varredura.perda.buffer, t.buracos.buffer] : [];
				var o;
			}(o));
		} catch (o) {
			self.postMessage({
				tipo: "erro",
				mensagem: o?.message ?? String(o),
				estacao: o?.estacao ?? null
			});
		}
	});
})();
