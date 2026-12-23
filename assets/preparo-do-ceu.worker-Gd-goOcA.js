(function() {
	const t = 646e4, e = Object.freeze({
		extincao: 2e-5,
		albedo: .9,
		alturaM: 1200,
		assimetria: .7
	}), a = [
		0,
		5,
		10,
		15,
		20,
		25,
		30,
		40,
		50,
		60,
		70,
		80,
		90,
		100
	], r = [
		1.225,
		.7364,
		.4135,
		.1948,
		.08891,
		.04008,
		.01841,
		.003996,
		.001027,
		3097e-7,
		8283e-8,
		1846e-8,
		3416e-9,
		5.604e-7
	], o = (() => {
		const t = /* @__PURE__ */ new Float64Array(101);
		for (let e = 0; e <= 100; e++) {
			let o = 0;
			for (; o < a.length - 2 && a[o + 1] < e;) o++;
			const n = (e - a[o]) / (a[o + 1] - a[o]);
			t[e] = Math.log(r[o] / r[0]) * (1 - n) + Math.log(r[o + 1] / r[0]) * n;
		}
		return t;
	})();
	function n(t) {
		const e = Math.min(Math.max(.001 * t, 0), 100), a = Math.min(Math.floor(e), 99);
		return Math.exp(o[a] + (o[a + 1] - o[a]) * (e - a));
	}
	function s(t) {
		return Math.max(0, 1 - Math.abs(t - 25e3) / 15e3);
	}
	const c = 124062e-11, l = (Object.freeze([
		680,
		550,
		440
	].map((t) => c / (.001 * t) ** 4)), Math.round(1e3 * a[1] / Math.log(r[0] / r[1])), e.extincao, e.albedo, e.extincao), f = e.alturaM, h = (e.assimetria, [
		1.11776,
		1.14259,
		1.01249,
		1.14716,
		1.72765,
		1.73054,
		1.6887,
		1.61253,
		1.91198,
		2.03474,
		2.02042,
		2.02212,
		1.93377,
		1.95809,
		1.91686,
		1.8298,
		1.8685,
		1.8931,
		1.85149,
		1.8504,
		1.8341,
		1.8345,
		1.8147,
		1.78158,
		1.7533,
		1.6965,
		1.68194,
		1.64654,
		1.6048,
		1.52143,
		1.55622,
		1.5113,
		1.474,
		1.4482,
		1.41018,
		1.36775,
		1.34188,
		1.31429,
		1.28303,
		1.26758,
		1.2367,
		1.2082,
		1.18737,
		1.14683,
		1.12362,
		1.1058,
		1.07124,
		1.04992
	]), M = [
		118e-29,
		2182e-31,
		2818e-31,
		6636e-31,
		1527e-30,
		2763e-30,
		552e-29,
		8451e-30,
		1582e-29,
		2316e-29,
		3669e-29,
		4924e-29,
		7752e-29,
		9016e-29,
		148e-27,
		1602e-28,
		2139e-28,
		2755e-28,
		3091e-28,
		35e-26,
		4266e-28,
		4672e-28,
		4398e-28,
		4701e-28,
		5019e-28,
		4305e-28,
		374e-27,
		3215e-28,
		2662e-28,
		2238e-28,
		1852e-28,
		1473e-28,
		1209e-28,
		9423e-29,
		7455e-29,
		6566e-29,
		5105e-29,
		415e-28,
		4228e-29,
		3237e-29,
		2451e-29,
		2801e-29,
		2534e-29,
		1624e-29,
		1465e-29,
		2078e-29,
		1383e-29,
		7105e-30
	], i = Object.freeze(Array.from({ length: 16 }, (t, e) => 390 + 20 * e)), u = i.length;
	function m(t, e, a, r) {
		const o = (t - e) / (t < e ? a : r);
		return Math.exp(-.5 * o * o);
	}
	function g(t) {
		return [
			1.056 * m(t, 599.8, 37.9, 31) + .362 * m(t, 442, 16, 26.7) - .065 * m(t, 501.1, 20.4, 26.2),
			.821 * m(t, 568.8, 46.9, 40.5) + .286 * m(t, 530.9, 16.3, 31.1),
			1.217 * m(t, 437, 11.8, 36) + .681 * m(t, 459, 26, 13.8)
		];
	}
	const y = [
		[
			3.2404542,
			-1.5371385,
			-.4985314
		],
		[
			-.969266,
			1.8760108,
			.041556
		],
		[
			.0556434,
			-.2040259,
			1.0572252
		]
	], b = new Float64Array(u), x = new Float64Array(u), w = new Float64Array(3 * u);
	function A(t, e = [
		0,
		0,
		0
	]) {
		for (let a = 0; a < 3; a++) {
			let r = 0;
			for (let e = 0; e < u; e++) r += w[a * u + e] * t[e];
			e[a] = r;
		}
		return e;
	}
	(() => {
		const t = new Float64Array(3 * u), e = [
			0,
			0,
			0
		];
		for (let a = 0; a < u; a++) {
			const r = i[a] - 10;
			let o = 0, n = 0;
			const s = [
				0,
				0,
				0
			];
			for (let t = 0; t < 20; t++) {
				const e = r + t + .5, a = Math.floor((e - 360) / 10);
				o += c / (.001 * e) ** 4, n += 0x4a944886fef30000 * M[a];
				const l = g(e);
				for (let t = 0; t < 3; t++) s[t] += l[t] * h[a];
			}
			b[a] = o / 20, x[a] = n / 20;
			for (let c = 0; c < 3; c++) {
				const r = y[c][0] * s[0] + y[c][1] * s[1] + y[c][2] * s[2];
				t[c * u + a] = r, e[c] += r;
			}
		}
		for (let a = 0; a < 3; a++) for (let r = 0; r < u; r++) w[a * u + r] = t[a * u + r] / e[a];
	})(), Object.freeze([
		1e-8,
		14e-9,
		24e-9
	]);
	const p = Math.PI / 180;
	function d(e, a = .267) {
		if (!Number.isFinite(e)) return [
			0,
			0,
			0
		];
		const r = Math.min(1, Math.max(0, (e + a) / (2 * a)));
		if (r <= 0) return [
			0,
			0,
			0
		];
		const o = Math.max(e, (e + a) / 2) * p, c = Math.sin(o), h = 6360400, M = -6360400 * c + Math.sqrt(Math.max(h * h * (c * c - 1) + t * t, 0));
		let i = 0, m = 0, g = 0, y = 0;
		for (let t = 1; t <= 96; t++) {
			const e = M * (t / 96) ** 2, a = e - y, r = (e + y) / 2;
			y = e;
			const o = Math.sqrt(h * h + r * r + 2 * h * r * c) - 636e4;
			i += n(o) * a, m += Math.exp(-o / f) * a, g += s(o) * a;
		}
		const w = new Float64Array(u);
		for (let t = 0; t < u; t++) w[t] = Math.exp(-(b[t] * i + l * m + x[t] * g));
		return A(w).map((t) => r * Math.max(t, 0));
	}
	const F = Math.PI / 180;
	function z(t, e) {
		const a = atob(t);
		if (a.length !== 6 * e) throw new Error(`catálogo de estrelas com ${a.length} bytes, esperados ${6 * e}`);
		const r = new Uint8Array(a.length);
		for (let M = 0; M < a.length; M++) r[M] = a.charCodeAt(M);
		const o = new DataView(r.buffer), n = new Float64Array(3 * e), s = new Float64Array(e), c = new Float64Array(e), l = new Float32Array(e), f = new Float32Array(e);
		let h = 0;
		for (let M = 0; M < e; M++) {
			h += o.getUint16(2 * M, !0), s[M] = h / 65536 * 360, c[M] = o.getInt16(2 * e + 2 * M, !0) / 32767 * 90, l[M] = .04 * r[4 * e + M] - 1.6, f[M] = .01 * r[5 * e + M] - .5;
			const t = s[M] * F, a = c[M] * F;
			n[3 * M] = Math.cos(a) * Math.cos(t), n[3 * M + 1] = Math.cos(a) * Math.sin(t), n[3 * M + 2] = Math.sin(a);
		}
		return {
			n: e,
			xyz: n,
			raGraus: s,
			decGraus: c,
			mag: l,
			bv: f
		};
	}
	function j(t, e = 128) {
		const a = Math.abs(t[0]), r = Math.abs(t[1]), o = Math.abs(t[2]);
		let n, s, c;
		return a >= r && a >= o ? (n = t[0] > 0 ? 0 : 1, s = t[1] / a, c = t[2] / a) : r >= o ? (n = t[1] > 0 ? 2 : 3, s = t[0] / r, c = t[2] / r) : (n = t[2] > 0 ? 4 : 5, s = t[0] / o, c = t[1] / o), n * e + Math.min(Math.floor((.5 * s + .5) * e), e - 1) + 6 * Math.min(Math.floor((.5 * c + .5) * e), e - 1) * e;
	}
	function O(t) {
		const e = Number.isFinite(t) ? Math.max(-.4, Math.min(2, t)) : .6, a = 4600 * (1 / (.92 * e + 1.7) + 1 / (.92 * e + .62)), r = (t, e) => 1 / ((1e-9 * t) ** 5 * (Math.exp(.014388 / (1e-9 * t * e)) - 1)), o = A(i.map((t) => r(t, a) / r(t, 5772))).map((t) => Math.max(t, 0)), n = .2126 * o[0] + .7152 * o[1] + .0722 * o[2];
		return o.map((t) => 1 + .6 * (t / n - 1));
	}
	function D() {
		const t = d(90, 1e-6), e = /* @__PURE__ */ new Float64Array(24), a = /* @__PURE__ */ new Float32Array(72);
		for (let r = 0; r < 24; r++) {
			const o = Math.max(90 * (r / 23) ** 2, .01);
			e[r] = o;
			const n = d(o, 1e-6);
			for (let e = 0; e < 3; e++) a[3 * r + e] = n[e] / t[e];
		}
		return {
			elevacoesGraus: e,
			rgb: a
		};
	}
	const v = [
		[1.15, 48],
		[.7, 24],
		[.3, 8]
	];
	function E(t, e, a) {
		const r = /* @__PURE__ */ new Set([j(t, a)]), o = Math.abs(t[2]) < .9 ? [
			0,
			0,
			1
		] : [
			1,
			0,
			0
		];
		let n = [
			t[1] * o[2] - t[2] * o[1],
			t[2] * o[0] - t[0] * o[2],
			t[0] * o[1] - t[1] * o[0]
		];
		const s = Math.hypot(...n);
		n = n.map((t) => t / s);
		const c = [
			t[1] * n[2] - t[2] * n[1],
			t[2] * n[0] - t[0] * n[2],
			t[0] * n[1] - t[1] * n[0]
		], l = [
			0,
			0,
			0
		];
		for (const { c: f, s: h, ca: M, sa: i } of e) {
			for (let e = 0; e < 3; e++) l[e] = f * t[e] + h * (M * n[e] + i * c[e]);
			r.add(j(l, a));
		}
		return r;
	}
	function I(t, { lado: e = 128, margemGraus: a = .3 } = {}) {
		const r = function(t) {
			const e = [];
			for (const [a, r] of v) {
				const o = t * a, n = Math.cos(o), s = Math.sin(o);
				for (let t = 0; t < r; t++) {
					const a = t / r * 2 * Math.PI;
					e.push({
						c: n,
						s,
						ca: Math.cos(a),
						sa: Math.sin(a)
					});
				}
			}
			return e;
		}(a * F), o = 6 * e * e, n = Array.from({ length: o }, () => []), s = [
			0,
			0,
			0
		];
		for (let y = 0; y < t.n; y++) {
			s[0] = t.xyz[3 * y], s[1] = t.xyz[3 * y + 1], s[2] = t.xyz[3 * y + 2];
			for (const t of E(s, r, e)) n[t].push(y);
		}
		let c = 0, l = 0, f = 0;
		for (const y of n) y.sort((e, a) => t.mag[e] - t.mag[a]), c = Math.max(c, y.length), y.length > 16 && (l += y.length - 16, y.length = 16), f += y.length;
		const h = 1024, M = Math.max(1, Math.ceil(2 * f / h)), i = new Float32Array(h * M * 4), u = new Float32Array(4 * o), m = /* @__PURE__ */ new Map();
		let g = 0;
		for (let y = 0; y < o; y++) {
			u[4 * y] = g, u[4 * y + 1] = n[y].length;
			for (const e of n[y]) {
				const a = 8 * g;
				i[a] = t.xyz[3 * e], i[a + 1] = t.xyz[3 * e + 1], i[a + 2] = t.xyz[3 * e + 2], i[a + 3] = t.mag[e], m.has(e) || m.set(e, O(t.bv[e]));
				const r = m.get(e);
				i[a + 4] = r[0], i[a + 5] = r[1], i[a + 6] = r[2], g += 1;
			}
		}
		return {
			celulas: u,
			entradas: i,
			larguraDasEntradas: h,
			alturaDasEntradas: M,
			nEntradas: f,
			maximo: c,
			cortadas: l,
			lado: e
		};
	}
	const N = Object.freeze({
		baixa: Object.freeze({
			alturaM: 2200,
			alcanceM: 9e4,
			esmaecimentoM: 38e3,
			deriva: Object.freeze([7, 2.5])
		}),
		alta: Object.freeze({
			alturaM: 8500,
			alcanceM: 16e4,
			esmaecimentoM: 6e4,
			deriva: Object.freeze([14, 3])
		})
	}), P = Object.freeze({
		base: 16e3,
		detalhe: 2300,
		regiao: 7e4,
		regiaoAlta: 15e4,
		cirro: 24e3,
		mascaraDoCirro: 4e4,
		escama: 5200,
		mascaraDaEscama: 26e3
	});
	function G(t) {
		const e = Math.max(t(), 1e-12), a = t();
		return Math.sqrt(-2 * Math.log(e)) * Math.cos(2 * Math.PI * a);
	}
	function U(t, e, a) {
		const r = t.length;
		for (let o = 1, n = 0; o < r; o++) {
			let a = r >> 1;
			for (; n & a; a >>= 1) n ^= a;
			n ^= a, o < n && ([t[o], t[n]] = [t[n], t[o]], [e[o], e[n]] = [e[n], e[o]]);
		}
		for (let o = 2; o <= r; o <<= 1) {
			const n = (a ? 2 : -2) * Math.PI / o, s = Math.cos(n), c = Math.sin(n);
			for (let a = 0; a < r; a += o) {
				let r = 1, n = 0;
				for (let l = 0; l < o / 2; l++) {
					const f = a + l, h = f + o / 2, M = t[h] * r - e[h] * n, i = t[h] * n + e[h] * r;
					t[h] = t[f] - M, e[h] = e[f] - i, t[f] += M, e[f] += i;
					const u = r * s - n * c;
					n = r * c + n * s, r = u;
				}
			}
		}
	}
	function q(t) {
		let e = 1 / 0, a = -1 / 0;
		for (const o of t) o < e && (e = o), o > a && (a = o);
		const r = a - e;
		for (let o = 0; o < t.length; o++) t[o] = r > 0 ? (t[o] - e) / r : 0;
		return t;
	}
	const C = Object.freeze([
		[
			0,
			69,
			81,
			89,
			95,
			100,
			104,
			107,
			111,
			114,
			118,
			121,
			124,
			127,
			130,
			133,
			136,
			139,
			142,
			145,
			148,
			151,
			154,
			157,
			160,
			164,
			167,
			172,
			177,
			183,
			190,
			202,
			255
		],
		[
			0,
			68,
			80,
			89,
			95,
			101,
			106,
			110,
			114,
			118,
			122,
			125,
			129,
			132,
			135,
			138,
			142,
			145,
			148,
			151,
			154,
			157,
			161,
			164,
			168,
			172,
			176,
			181,
			186,
			192,
			199,
			209,
			255
		],
		[
			0,
			29,
			37,
			44,
			50,
			55,
			59,
			63,
			67,
			70,
			73,
			77,
			80,
			83,
			86,
			89,
			92,
			96,
			99,
			102,
			105,
			109,
			113,
			116,
			120,
			125,
			130,
			136,
			143,
			151,
			160,
			173,
			255
		],
		[
			0,
			67,
			86,
			96,
			104,
			110,
			115,
			120,
			124,
			128,
			131,
			135,
			138,
			141,
			144,
			147,
			150,
			153,
			156,
			159,
			162,
			164,
			167,
			170,
			173,
			177,
			180,
			184,
			189,
			194,
			201,
			212,
			255
		]
	]), $ = (t, e) => t < e / 2 ? t : t - e;
	function S(t, e, a, r = 1, o = [1, 1]) {
		const n = new Float64Array(e * e), s = new Float64Array(e * e);
		for (let c = 0; c < e; c++) {
			const l = $(c, e) * o[1];
			for (let f = 0; f < e; f++) {
				const h = $(f, e) * o[0], M = Math.hypot(h, l), i = M < r ? 0 : 1 / Math.max(M, 1e-6) ** (a / 2);
				n[c * e + f] = G(t) * i, s[c * e + f] = G(t) * i;
			}
		}
		return function(t, e, a) {
			const r = new Float64Array(a), o = new Float64Array(a);
			for (let n = 0; n < a; n++) {
				for (let s = 0; s < a; s++) r[s] = t[n * a + s], o[s] = e[n * a + s];
				U(r, o, !0);
				for (let s = 0; s < a; s++) t[n * a + s] = r[s], e[n * a + s] = o[s];
			}
			for (let n = 0; n < a; n++) {
				for (let s = 0; s < a; s++) r[s] = t[s * a + n], o[s] = e[s * a + n];
				U(r, o, !0);
				for (let s = 0; s < a; s++) t[s * a + n] = r[s], e[s * a + n] = o[s];
			}
		}(n, s, e), q(Float64Array.from(n));
	}
	function R(t, e, a) {
		const r = new Float64Array(a * a * 2);
		for (let n = 0; n < r.length; n++) r[n] = t();
		const o = new Float64Array(e * e);
		for (let n = 0; n < e; n++) {
			const t = n / e * a, s = Math.floor(t);
			for (let c = 0; c < e; c++) {
				const l = c / e * a, f = Math.floor(l);
				let h = 1 / 0;
				for (let e = -1; e <= 1; e++) {
					const o = s + e, n = (o % a + a) % a;
					for (let e = -1; e <= 1; e++) {
						const s = f + e, c = 2 * (n * a + (s % a + a) % a), M = Math.hypot(s + r[c] - l, o + r[c + 1] - t);
						M < h && (h = M);
					}
				}
				o[n * e + c] = h;
			}
		}
		return o;
	}
	function V(t, e, a, r) {
		const o = new Float64Array(e * e);
		for (let n = 0; n < e; n++) for (let s = 0; s < e; s++) {
			const c = n * e + s, l = ((s + a[c]) % e + e) % e, f = ((n + r[c]) % e + e) % e, h = Math.floor(l), M = Math.floor(f), i = l - h, u = f - M, m = (h + 1) % e, g = (M + 1) % e;
			o[c] = (t[M * e + h] * (1 - i) + t[M * e + m] * i) * (1 - u) + (t[g * e + h] * (1 - i) + t[g * e + m] * i) * u;
		}
		return o;
	}
	const k = (t) => {
		const e = Number(t.toFixed(6));
		return Number.isInteger(e) ? `${e}.0` : String(e);
	}, B = N.baixa, H = N.alta, J = P;
	k(.4), k(J.base), k(J.detalhe), k(-.06), k(.22), k(.4), k(.15), k(B.alturaM), k(B.alcanceM), k(J.regiao), k(2), k(.2), k(.2), k(.8), k(1.9999999999999998), k(B.esmaecimentoM), k(.6 * B.alcanceM), k(B.alcanceM), k(H.alturaM), k(H.alcanceM), k(J.regiaoAlta), k(J.cirro), k(J.mascaraDoCirro), k(J.escama), k(J.mascaraDaEscama), k(H.esmaecimentoM), k(.6 * H.alcanceM), k(H.alcanceM), self.onmessage = ({ data: t }) => {
		if (!t?.estrelas) {
			const t = function(t = 1964, e = 256) {
				if (!(e >= 2) || e & e - 1) throw new Error("gerarRuidoDasNuvens: the side must be a power of two");
				const a = function(t) {
					let e = t >>> 0;
					return () => {
						e = e + 1831565813 >>> 0;
						let t = e;
						return t = Math.imul(t ^ t >>> 15, 1 | t), t ^= t + Math.imul(t ^ t >>> 7, 61 | t), ((t ^ t >>> 14) >>> 0) / 4294967296;
					};
				}(t), r = e * e, o = S(a, e, 2.4, 2), n = R(a, e, 6), s = R(a, e, 12), c = q(n.map((t, e) => -(.65 * t + .35 * s[e]))), l = q(o.map((t, e) => Math.max(0, .55 * t + .6 * c[e] - .15))), f = R(a, e, 24), h = R(a, e, 48), M = q(f.map((t, e) => -(.6 * t + .4 * h[e]))), i = S(a, e, 2.2, 1, [1, 9]), u = S(a, e, 2.6, 1).map((t) => (t - .5) * e * .08), m = [
					l,
					M,
					q(q(V(i, e, u, u.map((t) => .3 * t))).map((t) => t ** 1.6)),
					S(a, e, 3, 1)
				].map((t, e) => function(t, e) {
					const a = t.length, r = e.length - 1, o = Uint32Array.from({ length: a }, (t, e) => e).sort((e, a) => t[e] - t[a] || e - a), n = new Float64Array(a);
					for (let s = 0; s < a; s++) {
						const t = s / (a - 1) * r, c = Math.min(r - 1, Math.floor(t));
						n[o[s]] = (e[c] + (e[c + 1] - e[c]) * (t - c)) / 255;
					}
					return n;
				}(t, C[e])), g = new Uint8Array(4 * r), y = (t) => Math.round(255 * Math.min(1, Math.max(0, t)));
				for (let b = 0; b < r; b++) for (let t = 0; t < 4; t++) g[4 * b + t] = y(m[t][b]);
				return g;
			}();
			self.postMessage(t, [t.buffer]);
			return;
		}
		const { base64: e, n: a } = t.estrelas, r = {
			...I(z(e, a)),
			extincao: D().rgb,
			n: a
		};
		self.postMessage(r, [
			r.celulas.buffer,
			r.entradas.buffer,
			r.extincao.buffer
		]);
	};
})();
