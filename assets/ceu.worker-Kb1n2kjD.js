(function() {
	const t = 636e4, e = 646e4, a = Object.freeze({
		extincao: 2e-5,
		albedo: .9,
		alturaM: 1200,
		assimetria: .7
	}), n = [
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
	], o = [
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
	], r = (() => {
		const t = /* @__PURE__ */ new Float64Array(101);
		for (let e = 0; e <= 100; e++) {
			let a = 0;
			for (; a < n.length - 2 && n[a + 1] < e;) a++;
			const r = (e - n[a]) / (n[a + 1] - n[a]);
			t[e] = Math.log(o[a] / o[0]) * (1 - r) + Math.log(o[a + 1] / o[0]) * r;
		}
		return t;
	})();
	function h(t) {
		const e = Math.min(Math.max(.001 * t, 0), 100), a = Math.min(Math.floor(e), 99);
		return Math.exp(r[a] + (r[a + 1] - r[a]) * (e - a));
	}
	function s(t) {
		return Math.max(0, 1 - Math.abs(t - 25e3) / 15e3);
	}
	const l = 124062e-11, M = (Object.freeze([
		680,
		550,
		440
	].map((t) => l / (.001 * t) ** 4)), Math.round(1e3 * n[1] / Math.log(o[0] / o[1])), a.extincao * a.albedo), c = a.extincao, f = a.alturaM, i = a.assimetria, u = [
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
	], m = [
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
	], x = Object.freeze(Array.from({ length: 16 }, (t, e) => 390 + 20 * e)), p = x.length;
	function y(t, e, a, n) {
		const o = (t - e) / (t < e ? a : n);
		return Math.exp(-.5 * o * o);
	}
	function w(t) {
		return [
			1.056 * y(t, 599.8, 37.9, 31) + .362 * y(t, 442, 16, 26.7) - .065 * y(t, 501.1, 20.4, 26.2),
			.821 * y(t, 568.8, 46.9, 40.5) + .286 * y(t, 530.9, 16.3, 31.1),
			1.217 * y(t, 437, 11.8, 36) + .681 * y(t, 459, 26, 13.8)
		];
	}
	const A = [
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
	], F = new Float64Array(p), q = new Float64Array(p), b = new Float64Array(3 * p);
	function g(t, e = [
		0,
		0,
		0
	]) {
		for (let a = 0; a < 3; a++) {
			let n = 0;
			for (let e = 0; e < p; e++) n += b[a * p + e] * t[e];
			e[a] = n;
		}
		return e;
	}
	(() => {
		const t = new Float64Array(3 * p), e = [
			0,
			0,
			0
		];
		for (let a = 0; a < p; a++) {
			const n = x[a] - 10;
			let o = 0, r = 0;
			const h = [
				0,
				0,
				0
			];
			for (let t = 0; t < 20; t++) {
				const e = n + t + .5, a = Math.floor((e - 360) / 10);
				o += l / (.001 * e) ** 4, r += 0x4a944886fef30000 * m[a];
				const s = w(e);
				for (let t = 0; t < 3; t++) h[t] += s[t] * u[a];
			}
			F[a] = o / 20, q[a] = r / 20;
			for (let s = 0; s < 3; s++) {
				const n = A[s][0] * h[0] + A[s][1] * h[1] + A[s][2] * h[2];
				t[s * p + a] = n, e[s] += n;
			}
		}
		for (let a = 0; a < 3; a++) for (let n = 0; n < p; n++) b[a * p + n] = t[a * p + n] / e[a];
	})(), Object.freeze([
		1e-8,
		14e-9,
		24e-9
	]);
	const I = Math.PI / 180, P = 64;
	let d = null;
	function v(e) {
		return -Math.sqrt(Math.max(0, 1 - (t / e) ** 2));
	}
	function j(a, n, o) {
		const r = function() {
			if (d) return d;
			d = /* @__PURE__ */ new Float64Array(6144);
			for (let a = 0; a < 32; a++) {
				const n = t + (a / 31) ** 2 * 1e5, o = v(n);
				for (let r = 0; r < P; r++) {
					const l = o + (1 - o) * (r / 63) ** 2, M = 3 * (a * P + r), c = 64, i = (-n * l + Math.sqrt(Math.max(n * n * (l * l - 1) + e * e, 0))) / c;
					let u = 0, m = 0, x = 0;
					for (let e = 0; e < c; e++) {
						const a = (e + .5) * i, o = Math.max(Math.sqrt(n * n + a * a + 2 * n * a * l) - t, 0);
						u += h(o) * i, m += Math.exp(-o / f) * i, x += s(o) * i;
					}
					d[M] = u, d[M + 1] = m, d[M + 2] = x;
				}
			}
			return d;
		}(), l = Math.min(Math.max(a, 0), 1e5), M = v(t + l);
		if (o[3] = n < M ? Math.exp(-20 * (Math.asin(M) - Math.asin(Math.max(n, -1))) / (.267 * I)) : 1, 0 === o[3]) return o;
		const c = 31 * Math.sqrt(l / 1e5), i = 63 * (n > M ? Math.sqrt(Math.min((n - M) / (1 - M), 1)) : 0), u = Math.min(Math.floor(c), 30), m = Math.min(Math.floor(i), 62), x = c - u, p = i - m;
		for (let t = 0; t < 3; t++) {
			const e = r[3 * (u * P + m) + t], a = r[3 * (u * P + m + 1) + t], n = r[3 * ((u + 1) * P + m) + t], h = r[3 * ((u + 1) * P + m + 1) + t];
			o[t] = (e * (1 - p) + a * p) * (1 - x) + (n * (1 - p) + h * p) * x;
		}
		return o;
	}
	const z = 24;
	function O(t) {
		return (t / 19) ** 2 * 1e5;
	}
	function R(t) {
		const e = t / 47 * 2 - 1;
		return Math.sign(e) * e * e;
	}
	let C = null;
	function G() {
		if (C) return C;
		const a = new Float32Array(960 * p), n = new Float64Array(p), o = new Float64Array(p), r = new Float64Array(p), l = /* @__PURE__ */ new Float64Array(4), i = 100, u = 1 / (4 * Math.PI), m = /* @__PURE__ */ new Float64Array(9600), x = new Float64Array(2400 * p), y = new Float64Array(i * p), w = new Uint8Array(i);
		for (let A = 0; A < 20; A++) {
			const b = t + Math.max(O(A), 1);
			o.fill(0);
			for (let a = 0; a < 10; a++) {
				const n = 1 - 2 * (a + .5) / 10, l = Math.sign(n) * n * n, i = Math.sqrt(1 - l * l), u = 2 * Math.abs(n);
				for (let A = 0; A < 10; A++) {
					const n = 10 * a + A, g = Math.PI * (A + .5) / 10, I = i * Math.cos(g), P = l, d = i * Math.sin(g), v = b * P;
					let j = -v + Math.sqrt(Math.max(v * v - (b * b - e * e), 0)), O = !1;
					const R = v * v - (b * b - t * t);
					R > 0 && -v - Math.sqrt(R) > 0 && (j = -v - Math.sqrt(R), O = !0);
					const C = j / z;
					r.fill(0);
					for (let e = 0; e < z; e++) {
						const a = (e + .5) * C, l = I * a, i = b + P * a, y = d * a, w = Math.sqrt(l * l + i * i + y * y), A = Math.max(w - t, 0), g = h(A), v = Math.exp(-A / f), j = s(A), O = M * v, R = c * v, G = 4 * (n * z + e), N = (n * z + e) * p;
						m[G] = l, m[G + 1] = i, m[G + 2] = w, m[G + 3] = A;
						for (let t = 0; t < p; t++) {
							const e = F[t] * g, a = e + O, n = e + R + q[t] * j, h = u * (Math.exp(-(r[t] + .5 * n * C)) * C) * a;
							x[N + t] = h, o[t] += h, r[t] += n * C;
						}
					}
					if (w[n] = O ? 1 : 0, O) for (let t = 0; t < p; t++) y[n * p + t] = u * Math.exp(-r[t]) * (.12 / Math.PI);
				}
			}
			for (let t = 0; t < 48; t++) {
				const e = R(t), r = Math.sqrt(Math.max(0, 1 - e * e)), h = e;
				n.fill(0);
				for (let t = 0; t < i; t++) {
					let a = e;
					for (let e = 0; e < z; e++) {
						const o = 4 * (t * z + e), s = (t * z + e) * p;
						if (a = (m[o] * r + m[o + 1] * h) / m[o + 2], j(m[o + 3], a, l), 0 !== l[3]) for (let t = 0; t < p; t++) {
							const e = l[3] * Math.exp(-(F[t] * l[0] + c * l[1] + q[t] * l[2]));
							n[t] += x[s + t] * e * u;
						}
					}
					if (w[t] && a > 0) {
						j(0, a, l);
						for (let e = 0; e < p; e++) {
							const o = l[3] * Math.exp(-(F[e] * l[0] + c * l[1] + q[e] * l[2]));
							n[e] += y[t * p + e] * a * o;
						}
					}
				}
				const s = (48 * A + t) * p;
				for (let t = 0; t < p; t++) a[s + t] = n[t] / i / Math.max(1 - o[t] / i, .05);
			}
		}
		return C = a, C;
	}
	function N(t, e, a, n) {
		const o = 19 * Math.sqrt(Math.min(Math.max(e, 0), 1e5) / 1e5), r = Math.min(Math.max(a, -1), 1), h = 47 * (.5 + .5 * Math.sign(r) * Math.sqrt(Math.abs(r))), s = Math.min(Math.floor(o), 18), l = Math.min(Math.floor(h), 46), M = o - s, c = h - l, f = (48 * s + l) * p, i = f + p, u = f + 48 * p, m = u + p, x = (1 - c) * (1 - M), y = c * (1 - M), w = (1 - c) * M, A = c * M;
		for (let F = 0; F < p; F++) n[F] = t[f + F] * x + t[i + F] * y + t[u + F] * w + t[m + F] * A;
		return n;
	}
	function U(t) {
		return Math.sign(t - .5) * (2 * Math.abs(t - .5)) ** 2 * (Math.PI / 2);
	}
	function k(t) {
		return function(t) {
			const e = t * I, a = Math.cos(e), n = Math.sin(e), o = i, r = function(t) {
				return function(t, e, a) {
					const n = Math.min(1, Math.max(0, (a - -20) / 4));
					return n * n * (3 - 2 * n);
				}(0, 0, t);
			}(t), h = r > 0 ? G() : null, s = /* @__PURE__ */ new Float32Array(6144), l = [
				0,
				0,
				0
			], M = [
				0,
				0,
				0
			], f = [
				0,
				0,
				0
			], u = new Float64Array(p), m = new Float64Array(p), x = /* @__PURE__ */ new Float64Array(4), y = [
				0,
				0,
				0
			], w = Math.PI / 31;
			for (let i = 0; i < 48; i++) {
				const t = U(i / 47), e = Math.cos(t), l = Math.sin(t), { chao: M, q: f, passos: A } = D(i, e, l);
				for (let b = 0; b < 32; b++) {
					const t = b * w, I = e * Math.cos(t), P = I * a + l * n, d = 3 / (16 * Math.PI) * (1 + P * P), v = 3 / (8 * Math.PI) * (1 - o * o) * (1 + P * P) / ((2 + o * o) * Math.pow(1 + o * o - 2 * o * P, 1.5));
					u.fill(0);
					let z = 0;
					for (let e = 0; e < A.length; e++) {
						const { tm: t, py: o, r: s, h: l, sM: M, sR: f, tv: i } = A[e];
						z = (I * t * a + o * n) / s, j(l, z, x), h && N(h, l, z, m);
						const y = M * v;
						if (0 !== x[3]) for (let e = 0; e < p; e++) {
							const t = x[3] * Math.exp(-(F[e] * x[0] + c * x[1] + q[e] * x[2]));
							u[e] += i[e] * (t * (f[e] * d + y) + (h ? (f[e] + M) * m[e] * r : 0));
						}
						else if (h) for (let e = 0; e < p; e++) u[e] += i[e] * ((f[e] + M) * m[e] * r);
					}
					if (M) {
						j(0, Math.max(z, -.35), x);
						const t = .12 / Math.PI * Math.max(z, 0);
						for (let e = 0; e < p; e++) u[e] += Math.exp(-f[e]) * x[3] * Math.exp(-(F[e] * x[0] + c * x[1] + q[e] * x[2])) * t;
					}
					g(u, y);
					const O = 4 * (32 * i + b);
					s[O] = Math.PI * Math.max(y[0], 0), s[O + 1] = Math.PI * Math.max(y[1], 0), s[O + 2] = Math.PI * Math.max(y[2], 0), s[O + 3] = 1;
				}
			}
			const A = 1 / 47;
			for (let c = 0; c < 48; c++) {
				const t = U(c / 47), e = Math.cos(t), a = Math.sin(t);
				if (t <= 0) continue;
				const n = U(Math.min(1, c / 47 + A / 2)) - U(Math.max(.5, c / 47 - A / 2));
				for (let o = 0; o < 32; o++) {
					const t = o * w, r = 4 * (32 * c + o), h = e * n * w * 2 * (0 === o || 31 === o ? .5 : 1) / Math.PI, i = Math.max(e * Math.cos(t), 0), u = Math.max(-e * Math.cos(t), 0);
					for (let e = 0; e < 3; e++) l[e] += s[r + e] * h * a, M[e] += s[r + e] * h * i, f[e] += s[r + e] * h * u;
				}
			}
			return {
				altGraus: t,
				cor: s,
				irradiancia: l,
				paraAFonte: M,
				deCostas: f
			};
		}(t);
	}
	const B = [];
	function D(a, n, o) {
		if (B[a]) return B[a];
		const r = 6360400, l = r * o;
		let i = -l + Math.sqrt(l * l - (r * r - e * e)), u = !1;
		const m = l * l - 508816e4;
		m > 0 && -l - Math.sqrt(m) > 0 && (i = -l - Math.sqrt(m), u = !0);
		const x = new Float64Array(p), y = [];
		let w = 0;
		for (let e = 0; e < 22; e++) {
			const a = i * ((e + 1) / 22) ** 2, l = a - w, u = (a + w) / 2;
			w = a;
			const m = n * u, A = r + o * u, b = Math.sqrt(m * m + A * A), g = b - t, I = h(g), P = Math.exp(-Math.max(g, 0) / f), d = s(g), v = M * P, j = c * P, z = new Float64Array(p), O = new Float64Array(p);
			for (let t = 0; t < p; t++) {
				O[t] = F[t] * I;
				const e = O[t] + j + q[t] * d;
				z[t] = Math.exp(-(x[t] + .5 * e * l)) * l, x[t] += e * l;
			}
			y.push({
				tm: u,
				py: A,
				r: b,
				h: g,
				sM: v,
				sR: O,
				tv: z
			});
		}
		return B[a] = {
			chao: u,
			q: x,
			passos: y
		}, B[a];
	}
	let E = !1;
	self.onmessage = ({ data: t }) => {
		if (t?.multiplo && (E = function(t) {
			return t instanceof Float32Array && t.length === 960 * p && (C = t, !0);
		}(t.multiplo)), !t || !Number.isFinite(t.chave)) return;
		const e = performance.now(), a = k(t.chave), n = {
			chave: t.chave,
			tabela: a,
			ms: performance.now() - e
		}, o = [a.cor.buffer];
		E || (n.multiplo = G().slice(), o.push(n.multiplo.buffer), E = !0), self.postMessage(n, o);
	};
})();
