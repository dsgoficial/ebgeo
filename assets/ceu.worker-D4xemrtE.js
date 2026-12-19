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
	const M = 124062e-11, c = (Object.freeze([
		680,
		550,
		440
	].map((t) => M / (.001 * t) ** 4)), Math.round(1e3 * n[1] / Math.log(o[0] / o[1])), a.extincao * a.albedo), l = a.extincao, f = a.alturaM, i = a.assimetria, u = [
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
	function w(t, e, a, n) {
		const o = (t - e) / (t < e ? a : n);
		return Math.exp(-.5 * o * o);
	}
	function y(t) {
		return [
			1.056 * w(t, 599.8, 37.9, 31) + .362 * w(t, 442, 16, 26.7) - .065 * w(t, 501.1, 20.4, 26.2),
			.821 * w(t, 568.8, 46.9, 40.5) + .286 * w(t, 530.9, 16.3, 31.1),
			1.217 * w(t, 437, 11.8, 36) + .681 * w(t, 459, 26, 13.8)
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
				o += M / (.001 * e) ** 4, r += 0x4a944886fef30000 * m[a];
				const s = y(e);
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
					const M = o + (1 - o) * (r / 63) ** 2, c = 3 * (a * P + r), l = 64, i = (-n * M + Math.sqrt(Math.max(n * n * (M * M - 1) + e * e, 0))) / l;
					let u = 0, m = 0, x = 0;
					for (let e = 0; e < l; e++) {
						const a = (e + .5) * i, o = Math.max(Math.sqrt(n * n + a * a + 2 * n * a * M) - t, 0);
						u += h(o) * i, m += Math.exp(-o / f) * i, x += s(o) * i;
					}
					d[c] = u, d[c + 1] = m, d[c + 2] = x;
				}
			}
			return d;
		}(), M = Math.min(Math.max(a, 0), 1e5), c = v(t + M), l = 31 * Math.sqrt(M / 1e5), i = 63 * (n > c ? Math.sqrt(Math.min((n - c) / (1 - c), 1)) : 0), u = Math.min(Math.floor(l), 30), m = Math.min(Math.floor(i), 62), x = l - u, p = i - m;
		for (let t = 0; t < 3; t++) {
			const e = r[3 * (u * P + m) + t], a = r[3 * (u * P + m + 1) + t], n = r[3 * ((u + 1) * P + m) + t], h = r[3 * ((u + 1) * P + m + 1) + t];
			o[t] = (e * (1 - p) + a * p) * (1 - x) + (n * (1 - p) + h * p) * x;
		}
		return o[3] = n < c ? Math.exp(-20 * (Math.asin(c) - Math.asin(Math.max(n, -1))) / (.267 * I)) : 1, o;
	}
	function z(t) {
		return (t / 19) ** 2 * 1e5;
	}
	function O(t) {
		const e = t / 47 * 2 - 1;
		return Math.sign(e) * e * e;
	}
	let R = null;
	function C() {
		if (R) return R;
		const a = new Float32Array(960 * p), n = new Float64Array(p), o = new Float64Array(p), r = new Float64Array(p), M = /* @__PURE__ */ new Float64Array(4), i = 1 / (4 * Math.PI);
		for (let u = 0; u < 20; u++) {
			const m = t + Math.max(z(u), 1);
			for (let x = 0; x < 48; x++) {
				const w = O(x), y = Math.sqrt(Math.max(0, 1 - w * w)), A = w;
				n.fill(0), o.fill(0);
				for (let a = 0; a < 10; a++) {
					const u = 1 - 2 * (a + .5) / 10, x = Math.sign(u) * u * u, b = Math.sqrt(1 - x * x), g = 2 * Math.abs(u);
					for (let a = 0; a < 10; a++) {
						const u = Math.PI * (a + .5) / 10, I = b * Math.cos(u), P = x, d = b * Math.sin(u), v = m * P;
						let z = -v + Math.sqrt(Math.max(v * v - (m * m - e * e), 0)), O = !1;
						const R = v * v - (m * m - t * t);
						R > 0 && -v - Math.sqrt(R) > 0 && (z = -v - Math.sqrt(R), O = !0);
						const C = z / 24;
						r.fill(0);
						let G = w;
						for (let e = 0; e < 24; e++) {
							const a = (e + .5) * C, u = I * a, x = m + P * a, w = d * a, b = Math.sqrt(u * u + x * x + w * w), v = Math.max(b - t, 0);
							G = (u * y + x * A) / b;
							const z = h(v), O = Math.exp(-v / f), R = s(v);
							j(v, G, M);
							const N = c * O, k = l * O;
							for (let t = 0; t < p; t++) {
								const e = F[t] * z, a = e + N, h = e + k + q[t] * R, s = Math.exp(-(r[t] + .5 * h * C)) * C, c = M[3] * Math.exp(-(F[t] * M[0] + l * M[1] + q[t] * M[2]));
								n[t] += g * s * a * c * i, o[t] += g * s * a, r[t] += h * C;
							}
						}
						if (O && G > 0) {
							j(0, G, M);
							for (let t = 0; t < p; t++) {
								const e = M[3] * Math.exp(-(F[t] * M[0] + l * M[1] + q[t] * M[2]));
								n[t] += g * Math.exp(-r[t]) * (.12 / Math.PI) * G * e;
							}
						}
					}
				}
				const b = (48 * u + x) * p;
				for (let t = 0; t < p; t++) a[b + t] = n[t] / 100 / Math.max(1 - o[t] / 100, .05);
			}
		}
		return R = a, R;
	}
	function G(t, e, a, n) {
		const o = 19 * Math.sqrt(Math.min(Math.max(e, 0), 1e5) / 1e5), r = Math.min(Math.max(a, -1), 1), h = 47 * (.5 + .5 * Math.sign(r) * Math.sqrt(Math.abs(r))), s = Math.min(Math.floor(o), 18), M = Math.min(Math.floor(h), 46), c = o - s, l = h - M, f = (48 * s + M) * p, i = f + p, u = f + 48 * p, m = u + p, x = (1 - l) * (1 - c), w = l * (1 - c), y = (1 - l) * c, A = l * c;
		for (let F = 0; F < p; F++) n[F] = t[f + F] * x + t[i + F] * w + t[u + F] * y + t[m + F] * A;
		return n;
	}
	function N(t) {
		return Math.sign(t - .5) * (2 * Math.abs(t - .5)) ** 2 * (Math.PI / 2);
	}
	function k(t) {
		return function(t) {
			const e = t * I, a = Math.cos(e), n = Math.sin(e), o = i, r = function(t) {
				return function(t, e, a) {
					const n = Math.min(1, Math.max(0, (a - -20) / 4));
					return n * n * (3 - 2 * n);
				}(0, 0, t);
			}(t), h = r > 0 ? C() : null, s = /* @__PURE__ */ new Float32Array(6144), M = [
				0,
				0,
				0
			], c = [
				0,
				0,
				0
			], f = [
				0,
				0,
				0
			], u = new Float64Array(p), m = new Float64Array(p), x = /* @__PURE__ */ new Float64Array(4), w = [
				0,
				0,
				0
			], y = Math.PI / 31;
			for (let i = 0; i < 48; i++) {
				const t = N(i / 47), e = Math.cos(t), M = Math.sin(t), { chao: c, q: f, passos: A } = D(i, e, M);
				for (let b = 0; b < 32; b++) {
					const t = b * y, I = e * Math.cos(t), P = I * a + M * n, d = 3 / (16 * Math.PI) * (1 + P * P), v = 3 / (8 * Math.PI) * (1 - o * o) * (1 + P * P) / ((2 + o * o) * Math.pow(1 + o * o - 2 * o * P, 1.5));
					u.fill(0);
					let z = 0;
					for (let e = 0; e < A.length; e++) {
						const { tm: t, py: o, r: s, h: M, sM: c, sR: f, tv: i } = A[e];
						z = (I * t * a + o * n) / s, j(M, z, x), h && G(h, M, z, m);
						const w = c * v;
						for (let e = 0; e < p; e++) {
							const t = x[3] * Math.exp(-(F[e] * x[0] + l * x[1] + q[e] * x[2]));
							u[e] += i[e] * (t * (f[e] * d + w) + (h ? (f[e] + c) * m[e] * r : 0));
						}
					}
					if (c) {
						j(0, Math.max(z, -.35), x);
						const t = .12 / Math.PI * Math.max(z, 0);
						for (let e = 0; e < p; e++) u[e] += Math.exp(-f[e]) * x[3] * Math.exp(-(F[e] * x[0] + l * x[1] + q[e] * x[2])) * t;
					}
					g(u, w);
					const O = 4 * (32 * i + b);
					s[O] = Math.PI * Math.max(w[0], 0), s[O + 1] = Math.PI * Math.max(w[1], 0), s[O + 2] = Math.PI * Math.max(w[2], 0), s[O + 3] = 1;
				}
			}
			const A = 1 / 47;
			for (let l = 0; l < 48; l++) {
				const t = N(l / 47), e = Math.cos(t), a = Math.sin(t);
				if (t <= 0) continue;
				const n = N(Math.min(1, l / 47 + A / 2)) - N(Math.max(.5, l / 47 - A / 2));
				for (let o = 0; o < 32; o++) {
					const t = o * y, r = 4 * (32 * l + o), h = e * n * y * 2 * (0 === o || 31 === o ? .5 : 1) / Math.PI, i = Math.max(e * Math.cos(t), 0), u = Math.max(-e * Math.cos(t), 0);
					for (let e = 0; e < 3; e++) M[e] += s[r + e] * h * a, c[e] += s[r + e] * h * i, f[e] += s[r + e] * h * u;
				}
			}
			return {
				altGraus: t,
				cor: s,
				irradiancia: M,
				paraAFonte: c,
				deCostas: f
			};
		}(t);
	}
	const B = [];
	function D(a, n, o) {
		if (B[a]) return B[a];
		const r = 6360400, M = r * o;
		let i = -M + Math.sqrt(M * M - (r * r - e * e)), u = !1;
		const m = M * M - 508816e4;
		m > 0 && -M - Math.sqrt(m) > 0 && (i = -M - Math.sqrt(m), u = !0);
		const x = new Float64Array(p), w = [];
		let y = 0;
		for (let e = 0; e < 22; e++) {
			const a = i * ((e + 1) / 22) ** 2, M = a - y, u = (a + y) / 2;
			y = a;
			const m = n * u, A = r + o * u, b = Math.sqrt(m * m + A * A), g = b - t, I = h(g), P = Math.exp(-Math.max(g, 0) / f), d = s(g), v = c * P, j = l * P, z = new Float64Array(p), O = new Float64Array(p);
			for (let t = 0; t < p; t++) {
				O[t] = F[t] * I;
				const e = O[t] + j + q[t] * d;
				z[t] = Math.exp(-(x[t] + .5 * e * M)) * M, x[t] += e * M;
			}
			w.push({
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
			passos: w
		}, B[a];
	}
	let E = !1;
	self.onmessage = ({ data: t }) => {
		if (!t || !Number.isFinite(t.chave)) return;
		const e = performance.now(), a = k(t.chave), n = {
			chave: t.chave,
			tabela: a,
			ms: performance.now() - e
		}, o = [a.cor.buffer];
		E || (n.multiplo = C().slice(), o.push(n.multiplo.buffer), E = !0), self.postMessage(n, o);
	};
})();
