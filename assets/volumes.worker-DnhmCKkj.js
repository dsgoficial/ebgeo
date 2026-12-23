(function() {
	const t = (t, e, n = 1) => [
		t[0] + e[0] * n,
		t[1] + e[1] * n,
		t[2] + e[2] * n
	], e = (t, e) => [
		t[0] * e,
		t[1] * e,
		t[2] * e
	], n = (n, i, r) => t(e(n, 1 - r), i, r), i = (t, e) => [
		t[1] * e[2] - t[2] * e[1],
		t[2] * e[0] - t[0] * e[2],
		t[0] * e[1] - t[1] * e[0]
	], r = (t) => e(t, 1 / (Math.hypot(...t) || 1)), a = (t, e) => Math.hypot(t[0] - e[0], t[1] - e[1], t[2] - e[2]), s = (t, e, n, i = 0, r = 1, a = void 0) => ({
		a: t,
		b: e,
		largura: n,
		cor: i,
		cheio: r,
		abas: a
	});
	function o(o, l, h, [c, u], [d, m], p, f, _, g = !1) {
		const x = r(t(h, l, -1)), v = r(i([
			0,
			1,
			0
		], x)), y = i(x, v), b = (e) => {
			const i = n(l, h, e), r = c + (d - c) * e, a = u + (m - u) * e;
			return [
				[-r, -a],
				[r, -a],
				[r, a],
				[-r, a]
			].map(([e, n]) => t(t(i, v, e), y, n));
		}, M = [], w = [], S = a(l, h);
		for (let n = 0; n < p; n++) {
			const i = b(n / p), r = b((n + 1) / p);
			for (let a = 0; a < 4; a++) {
				const o = (a + 1) % 4, l = t(i[(a + 3) % 4], i[a], -1), h = t(i[o], i[a], -1);
				M.push(s(i[a], r[a], f, 0, 1, [h, l])), M.push(s(i[a], r[o], _, 0, 1, [h, l]), s(i[o], r[a], _, 0, 1, [e(h, -1), l])), !n && g || M.push(s(i[a], i[o], _, 0, 1, [x, l])), w.push(n % 2 ? s(i[a], r[o], _) : s(i[o], r[a], _));
			}
		}
		const E = b(0), k = b(1);
		for (let n = 0; n < 4; n++) M.push(s(k[n], k[(n + 1) % 4], _, 0, 1, [e(x, -1), t(k[(n + 3) % 4], k[n], -1)])), w.push(s(E[n], k[n], f));
		const z = (t) => t.reduce((t, e) => t + e.largura * a(e.a, e.b), 0), T = z(M), C = T / z(w);
		for (const t of w) t.largura *= C;
		const A = c + d, P = 1 - Math.exp(-.8 * T / (A * S)), N = [0, .5].map((t) => s(n(l, h, t), n(l, h, t + .5), 2 * (c + (d - c) * (t + .25)), 0, P));
		o.barras.push(...M), o.medias.push(...w), o.longe.push(...N);
	}
	function l(t, ...e) {
		for (const n of Object.values(t)) n.push(...e);
	}
	function h({ cintura: t, base: e, tronco: n, paineis: i, abre: r, viga: a, meiaViga: h, fundo: c, braco: u, picos: d, topo: m, fase: p, afastadas: f, canto: _, ...g }) {
		const x = {
			barras: [],
			medias: [],
			longe: []
		}, v = _ / .13, y = e + 1.8 * (e - n) / t;
		o(x, [
			0,
			0,
			-1.8
		], [
			0,
			0,
			t
		], [y, y], [n, n], i, _, .07 * v, !0);
		for (const s of [-1, 1]) o(x, [
			s * (n - .35),
			0,
			t
		], [
			s * r,
			0,
			a - h
		], [.35, .95 * n], [.35, c], 4, .1 * v, .055 * v), o(x, [
			s * r,
			0,
			a
		], [
			s * u,
			0,
			a
		], [h, c], [.25, .25], Math.max(2, Math.round((u - r) / 1.6)), .08 * v, .05 * v);
		o(x, [
			-r,
			0,
			a
		], [
			r,
			0,
			a
		], [h, c], [h, c], Math.round(2 * r / 1.8), .09 * v, .05 * v);
		for (const s of d) o(x, [
			s,
			0,
			a + h
		], [
			s,
			0,
			m
		], [.45, Math.min(c, .45)], [.07, .07], 3, .07 * v, .045 * v);
		const b = f.map((t) => [t, p]);
		for (const [o, M] of b) l(x, s([
			o,
			0,
			M
		], [
			o,
			0,
			a - .6 * h
		], .15, 2));
		return {
			...g,
			...x,
			fases: b,
			guarda: d.map((t) => [t, m]),
			altura: Math.max(m, a + h),
			meioTopo: u,
			pes: [
				[-e, -e],
				[e, -e],
				[e, e],
				[-e, e]
			],
			raioDoPe: .3
		};
	}
	function c({ altura: t, largura: e, cruzetas: n, fases: i, guarda: r = [], ...a }) {
		const o = {
			barras: [],
			medias: [],
			longe: []
		};
		for (let h = 0; h < 3; h++) {
			const n = h ? t * h / 3 : -1;
			o.barras.push(s([
				0,
				0,
				n
			], [
				0,
				0,
				t * (h + 1) / 3
			], e * (1 - .18 * h), 1));
		}
		const l = s([
			0,
			0,
			-1
		], [
			0,
			0,
			t
		], .82 * e, 1);
		o.medias.push(l), o.longe.push(l);
		for (const [h, c] of n) o.barras.push(s([
			-c,
			0,
			h
		], [
			c,
			0,
			h
		], .11, 1)), o.medias.push(s([
			-c,
			0,
			h
		], [
			c,
			0,
			h
		], .11, 1));
		for (const [h, c] of i) {
			const t = n.reduce((t, e) => Math.abs(e[0] - c) < Math.abs(t[0] - c) ? e : t)[0];
			o.barras.push(s([
				h,
				0,
				Math.min(c, t)
			], [
				h,
				0,
				Math.max(c, t)
			], .11, 2));
		}
		return {
			...a,
			...o,
			fases: i,
			guarda: r,
			altura: t,
			meioTopo: Math.max(...n.map((t) => t[1])),
			pes: [[0, 0]],
			raioDoPe: e / 2
		};
	}
	Object.freeze({
		torre500: h({
			cintura: 26,
			base: 4.6,
			tronco: 1.1,
			paineis: 9,
			abre: 7,
			viga: 38,
			meiaViga: 1.3,
			fundo: 1,
			braco: 13,
			picos: [-6, 6],
			topo: 43,
			fase: 32.6,
			afastadas: [
				-11.4,
				0,
				11.4
			],
			canto: .19,
			vao: 450,
			flecha: .034,
			raio: .045
		}),
		torreCC: h({
			cintura: 28,
			base: 4.4,
			tronco: 1.1,
			paineis: 9,
			abre: 4,
			viga: 38,
			meiaViga: 1.2,
			fundo: 1,
			braco: 11,
			picos: [-3, 3],
			topo: 43,
			fase: 31.6,
			afastadas: [-9.6, 9.6],
			canto: .19,
			vao: 450,
			flecha: .034,
			raio: .045
		}),
		torre230: h({
			cintura: 21,
			base: 3.6,
			tronco: .8,
			paineis: 8,
			abre: 4.4,
			viga: 32.9,
			meiaViga: 1,
			fundo: .75,
			braco: 7.7,
			picos: [-3, 3],
			topo: 35.9,
			fase: 29.9,
			afastadas: [
				-6.3,
				0,
				6.3
			],
			canto: .13,
			vao: 430,
			flecha: .032,
			raio: .018
		}),
		torre138: h({
			cintura: 16,
			base: 3,
			tronco: .7,
			paineis: 7,
			abre: 3.4,
			viga: 26,
			meiaViga: .8,
			fundo: .65,
			braco: 5.9,
			picos: [0],
			topo: 31.2,
			fase: 23.6,
			afastadas: [
				-4.6,
				0,
				4.6
			],
			canto: .12,
			vao: 380,
			flecha: .03,
			raio: .015
		}),
		torre69: h({
			cintura: 12,
			base: 2.2,
			tronco: .55,
			paineis: 6,
			abre: 2.5,
			viga: 19.6,
			meiaViga: .6,
			fundo: .5,
			braco: 4.3,
			picos: [],
			topo: 0,
			fase: 18,
			afastadas: [
				-3.4,
				0,
				3.4
			],
			canto: .1,
			vao: 300,
			flecha: .028,
			raio: .012
		}),
		posteAlto: c({
			altura: 21,
			largura: .5,
			cruzetas: [[19, 1.6], [16.8, 1.6]],
			fases: [
				[-1.6, 17.8],
				[1.6, 17.8],
				[-1.6, 15.6]
			],
			guarda: [[0, 21]],
			vao: 150,
			flecha: .02,
			raio: .012
		}),
		poste: c({
			altura: 10.5,
			largura: .28,
			cruzetas: [[10.1, 1.2]],
			fases: [
				[-1.05, 10.3],
				[.32, 10.3],
				[1.05, 10.3]
			],
			vao: 80,
			flecha: .018,
			raio: .0065
		}),
		portico: function() {
			const t = {
				barras: [],
				medias: [],
				longe: []
			};
			for (const e of [-1, 1]) o(t, [
				7 * e,
				0,
				-1
			], [
				7 * e,
				0,
				13
			], [.6, .6], [.4, .4], 9, .09, .05, !0);
			return o(t, [
				-7,
				0,
				12.6
			], [
				7,
				0,
				12.6
			], [.4, .4], [.4, .4], 11, .08, .05), {
				...t,
				fases: [
					[-4.2, 12.2],
					[0, 12.2],
					[4.2, 12.2]
				],
				guarda: [],
				altura: 13,
				meioTopo: 7,
				vao: 200,
				flecha: .02,
				raio: .016,
				pes: [[-7, 0], [7, 0]],
				raioDoPe: .6
			};
		}(),
		mastro: function() {
			const t = {
				barras: [],
				medias: [],
				longe: []
			};
			o(t, [
				0,
				0,
				-1
			], [
				0,
				0,
				36
			], [.75, .75], [.3, .3], 16, .09, .045, !0);
			for (const [e, n] of [[32.5, 2.4], [28.6, 2]]) for (let i = 0; i < 3; i++) {
				const r = 2 * i * Math.PI / 3 + e, a = 1.25 * Math.cos(r), o = 1.25 * Math.sin(r);
				t.barras.push(s([
					0,
					0,
					e + n / 2
				], [
					a,
					o,
					e + n / 2
				], .08)), l(t, s([
					a,
					o,
					e
				], [
					a,
					o,
					e + n
				], .32, 4));
			}
			return l(t, s([
				0,
				0,
				36
			], [
				0,
				0,
				38.5
			], .05)), {
				...t,
				fases: [],
				guarda: [],
				altura: 38.5,
				meioTopo: 1.4,
				pes: [[0, 0]],
				raioDoPe: .85
			};
		}(),
		torreDeRadio: function() {
			const t = {
				barras: [],
				medias: [],
				longe: []
			};
			for (let e = 0; e < 7; e++) {
				const n = t.barras.length, i = t.medias.length, r = t.longe.length, a = (t) => 2.6 - 2 * t / 56;
				o(t, [
					0,
					0,
					8 * e
				], [
					0,
					0,
					8 * (e + 1)
				], [a(8 * e), a(8 * e)], [a(8 * (e + 1)), a(8 * (e + 1))], 2, .13, .07);
				for (const s of [
					t.barras.slice(n),
					t.medias.slice(i),
					t.longe.slice(r)
				]) for (const t of s) t.cor = e % 2 ? 4 : 5;
			}
			for (const [e, n] of [
				[-1, -1],
				[1, -1],
				[1, 1],
				[-1, 1]
			]) t.barras.push(s([
				2.65 * e,
				2.65 * n,
				-1.5
			], [
				2.6 * e,
				2.6 * n,
				0
			], .13));
			for (const [e, n] of [
				[37, 1],
				[44, -1],
				[48, 1]
			]) l(t, s([
				1.1 * n,
				0,
				e
			], [
				1.6 * n,
				0,
				e
			], 1.5, 4));
			return l(t, s([
				0,
				0,
				56
			], [
				0,
				0,
				61
			], .09)), {
				...t,
				fases: [],
				guarda: [],
				altura: 61,
				meioTopo: 2.6,
				pes: [
					[-2.6, -2.6],
					[2.6, -2.6],
					[2.6, 2.6],
					[-2.6, 2.6]
				],
				raioDoPe: .25
			};
		}(),
		refletor: c({
			altura: 18,
			largura: .4,
			cruzetas: [[17.7, 1.7], [16.8, 1.7]],
			fases: []
		})
	});
	const u = Math.PI / 180;
	function d(t, e) {
		const { distancia: n, rumoGraus: i } = function([t, e], [n, i]) {
			const r = e * u, a = i * u, s = (n - t) * u, o = Math.sin((a - r) / 2) ** 2 + Math.cos(r) * Math.cos(a) * Math.sin(s / 2) ** 2;
			return {
				distancia: 12742e3 * Math.asin(Math.min(1, Math.sqrt(o))),
				rumoGraus: (Math.atan2(Math.sin(s) * Math.cos(a), Math.cos(r) * Math.sin(a) - Math.sin(r) * Math.cos(a) * Math.cos(s)) / u % 360 + 360) % 360
			};
		}(t, e);
		return {
			e: n * Math.sin(i * u),
			n: n * Math.cos(i * u)
		};
	}
	function m(t, e, n) {
		const { x0: i, y0: r, nx: a, ny: s, lado: o } = e, l = new Uint32Array(a * s + 1), h = [
			0,
			0,
			0,
			0
		], c = (t) => Math.max(0, Math.min(a - 1, Math.floor((t - i) / o))), u = (t) => Math.max(0, Math.min(s - 1, Math.floor((t - r) / o))), d = (e) => {
			for (let i = 0; i < t; i++) {
				if (!n(i, h)) continue;
				const t = c(h[2]), r = u(h[3]);
				for (let n = u(h[1]); n <= r; n++) for (let r = c(h[0]); r <= t; r++) e(n * a + r, i);
			}
		};
		d((t) => {
			l[t + 1]++;
		});
		for (let f = 0; f < a * s; f++) l[f + 1] += l[f];
		const m = new Uint32Array(l[a * s]), p = l.slice(0, -1);
		return d((t, e) => {
			m[p[t]++] = e;
		}), {
			inicio: l,
			itens: m
		};
	}
	function p(t, e) {
		const n = [], i = [];
		let r = 1 / 0, a = 1 / 0, s = -1 / 0, o = -1 / 0, l = 0;
		for (const m of t) {
			const { anel: t } = m;
			let h = 1 / 0, c = 1 / 0, u = -1 / 0, d = -1 / 0;
			for (let e = 0; e < t.length; e += 2) h = Math.min(h, t[e]), u = Math.max(u, t[e]), c = Math.min(c, t[e + 1]), d = Math.max(d, t[e + 1]);
			Math.hypot(Math.max(h - e.e, 0, e.e - u), Math.max(c - e.n, 0, e.n - d)) > 420 || (n.push(m), i.push(h, c, u, d), r = Math.min(r, h), a = Math.min(a, c), s = Math.max(s, u), o = Math.max(o, d), l += t.length + 2);
		}
		if (!n.length) return null;
		const h = new Float32Array(l), c = new Uint32Array(l / 2), u = new Uint32Array(n.length + 1), d = new Float32Array(n.length), p = new Float32Array(n.length).fill(-1 / 0);
		let f = 0;
		n.forEach(({ anel: t, topo: e, base: n }, i) => {
			const r = t.length / 2;
			let a = 0;
			for (let s = 0; s < r; s++) {
				const e = (s + 1) % r;
				a += t[2 * s] * t[2 * e + 1] - t[2 * e] * t[2 * s + 1];
			}
			u[i] = f, d[i] = e, void 0 !== n && (p[i] = n);
			for (let s = 0; s <= r; s++, f++) {
				const e = a < 0 ? (r - s) % r : s % r;
				h[2 * f] = t[2 * e], h[2 * f + 1] = t[2 * e + 1], c[f] = i;
			}
		}), u[n.length] = f;
		const _ = {
			x0: r,
			y0: a,
			lado: 16,
			nx: Math.floor((s - r) / 16) + 1,
			ny: Math.floor((o - a) / 16) + 1
		};
		return {
			malha: _,
			pontos: h,
			dono: c,
			primeiro: u,
			topos: d,
			bases: p,
			muros: m(f, _, (t, e) => {
				if (t + 1 === u[c[t] + 1]) return !1;
				const n = h[2 * t], i = h[2 * t + 1], r = h[2 * t + 2], a = h[2 * t + 3];
				return e[0] = Math.min(n, r), e[1] = Math.min(i, a), e[2] = Math.max(n, r), e[3] = Math.max(i, a), !0;
			}),
			plantas: m(n.length, _, (t, e) => {
				for (let n = 0; n < 4; n++) e[n] = i[4 * t + n];
				return !0;
			})
		};
	}
	const f = [
		[
			"Saúde",
			"#DE6557",
			"hospital",
			"medical"
		],
		[
			"Ensino e bibliotecas",
			"#EAD995",
			"school university college kindergarten library dormitory",
			"education"
		],
		[
			"Transporte e indústria",
			"#E4AD74",
			"train_station hangar transportation industrial warehouse transformer_tower storage_tank",
			"transportation industrial"
		],
		[
			"Instalação militar",
			"#91278F",
			"military bunker",
			"military"
		],
		[
			"Guarita ou bombeiros",
			"#B79BD1",
			"guardhouse fire_station",
			""
		],
		[
			"Culto religioso",
			"#FDDD05",
			"church cathedral chapel temple monastery mosque synagogue religious",
			"religious"
		],
		[
			"Serviço público",
			"#7F9FCF",
			"public civic government post_office",
			"civic"
		],
		[
			"Esporte e lazer",
			"#E9F4E7",
			"stadium grandstand sports_hall sports_centre pavilion",
			"entertainment"
		]
	], _ = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
	f.forEach(([, , t, e], n) => {
		for (const i of t.split(" ")) _.set(i, n + 1);
		if (e) for (const i of e.split(" ")) g.set(i, n + 1);
	});
	function x(t, e) {
		this.x = t, this.y = e;
	}
	function v(t, e, n, i, r, a, s, o, l, h) {
		const c = Math.floor(a / l) * l, u = Math.floor(s / l) * l, d = 16384, m = (t) => 360 * (c + t / o) / d - 180, p = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (u + t / o) / d))) / Math.PI, f = (t) => ((t + 180) / 360 * d - c) * o, _ = (t) => (.5 * (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) * d - u) * o;
		function g(a) {
			const s = [];
			let o = t[a + 4];
			for (; o < t[a + 5];) {
				const t = [], n = e[o++];
				for (let i = 0; i < n; i++) t.push([m(e[o++]), p(e[o++])]);
				s.push(t);
			}
			const l = {
				aneis: s,
				altura: n[a / 6] || null
			};
			i[a / 6] && (l.pavimentos = i[a / 6]), h?.has(a / 6) && (l.base = h.get(a / 6));
			const c = r[a / 6];
			return 1 & c && (l.urbana = !0), 30 & c && (l.uso = c >> 1 & 15), c >> 5 && (l.perfil = c >> 5), l;
		}
		function x(i = -180, a = -90, s = 180, o = 90, l) {
			const h = f(i), c = _(o), u = f(s), d = _(a), x = [];
			for (let f = 0; f < t.length; f += 6) {
				if (t[f] > u || t[f + 1] > d || t[f + 2] < h || t[f + 3] < c) continue;
				if (!l) {
					x.push(g(f));
					continue;
				}
				const i = t[f + 4] + 1, a = l(m(e[i]), p(e[i + 1]), n[f / 6], 30 & r[f / 6]);
				Number.isFinite(a) && x.push({
					d: a,
					k: f,
					lerPredio: g
				});
			}
			return x;
		}
		return g.indice = [
			t,
			e,
			n,
			i,
			r,
			a,
			s,
			o,
			l,
			h
		], x.lerPredio = g, x;
	}
	x.prototype = {
		clone() {
			return new x(this.x, this.y);
		},
		add(t) {
			return this.clone()._add(t);
		},
		sub(t) {
			return this.clone()._sub(t);
		},
		multByPoint(t) {
			return this.clone()._multByPoint(t);
		},
		divByPoint(t) {
			return this.clone()._divByPoint(t);
		},
		mult(t) {
			return this.clone()._mult(t);
		},
		div(t) {
			return this.clone()._div(t);
		},
		rotate(t) {
			return this.clone()._rotate(t);
		},
		rotateAround(t, e) {
			return this.clone()._rotateAround(t, e);
		},
		matMult(t) {
			return this.clone()._matMult(t);
		},
		unit() {
			return this.clone()._unit();
		},
		perp() {
			return this.clone()._perp();
		},
		round() {
			return this.clone()._round();
		},
		mag() {
			return Math.sqrt(this.x * this.x + this.y * this.y);
		},
		equals(t) {
			return this.x === t.x && this.y === t.y;
		},
		dist(t) {
			return Math.sqrt(this.distSqr(t));
		},
		distSqr(t) {
			const e = t.x - this.x, n = t.y - this.y;
			return e * e + n * n;
		},
		angle() {
			return Math.atan2(this.y, this.x);
		},
		angleTo(t) {
			return Math.atan2(this.y - t.y, this.x - t.x);
		},
		angleWith(t) {
			return this.angleWithSep(t.x, t.y);
		},
		angleWithSep(t, e) {
			return Math.atan2(this.x * e - this.y * t, this.x * t + this.y * e);
		},
		_matMult(t) {
			const e = t[0] * this.x + t[1] * this.y, n = t[2] * this.x + t[3] * this.y;
			return this.x = e, this.y = n, this;
		},
		_add(t) {
			return this.x += t.x, this.y += t.y, this;
		},
		_sub(t) {
			return this.x -= t.x, this.y -= t.y, this;
		},
		_mult(t) {
			return this.x *= t, this.y *= t, this;
		},
		_div(t) {
			return this.x /= t, this.y /= t, this;
		},
		_multByPoint(t) {
			return this.x *= t.x, this.y *= t.y, this;
		},
		_divByPoint(t) {
			return this.x /= t.x, this.y /= t.y, this;
		},
		_unit() {
			return this._div(this.mag()), this;
		},
		_perp() {
			const t = this.y;
			return this.y = this.x, this.x = -t, this;
		},
		_rotate(t) {
			const e = Math.cos(t), n = Math.sin(t), i = e * this.x - n * this.y, r = n * this.x + e * this.y;
			return this.x = i, this.y = r, this;
		},
		_rotateAround(t, e) {
			const n = Math.cos(t), i = Math.sin(t), r = e.x + n * (this.x - e.x) - i * (this.y - e.y), a = e.y + i * (this.x - e.x) + n * (this.y - e.y);
			return this.x = r, this.y = a, this;
		},
		_round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		},
		constructor: x
	}, x.convert = function(t) {
		if (t instanceof x) return t;
		if (Array.isArray(t)) return new x(+t[0], +t[1]);
		if (void 0 !== t.x && void 0 !== t.y) return new x(+t.x, +t.y);
		throw new Error("Expected [x, y] or {x, y} point format");
	}, new Map(Object.entries({
		motorway: 14,
		trunk: 12,
		primary: 10,
		secondary: 8,
		tertiary: 7,
		residential: 6,
		living_street: 6,
		unclassified: 6,
		unknown: 6,
		service: 4,
		track: 3.5
	}));
	const y = Object.freeze({
		extincao: 2e-5,
		albedo: .9,
		alturaM: 1200,
		assimetria: .7
	}), b = [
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
	], M = [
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
	], w = ((() => {
		const t = /* @__PURE__ */ new Float64Array(101);
		for (let e = 0; e <= 100; e++) {
			let n = 0;
			for (; n < b.length - 2 && b[n + 1] < e;) n++;
			const i = (e - b[n]) / (b[n + 1] - b[n]);
			t[e] = Math.log(M[n] / M[0]) * (1 - i) + Math.log(M[n + 1] / M[0]) * i;
		}
	})(), 124062e-11), S = (Object.freeze([
		680,
		550,
		440
	].map((t) => w / (.001 * t) ** 4)), Math.round(1e3 * b[1] / Math.log(M[0] / M[1])), y.extincao, y.albedo, y.extincao, y.alturaM, y.assimetria, [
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
	]), E = [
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
	], k = Object.freeze(Array.from({ length: 16 }, (t, e) => 390 + 20 * e)), z = k.length;
	function T(t, e, n, i) {
		const r = (t - e) / (t < e ? n : i);
		return Math.exp(-.5 * r * r);
	}
	function C(t) {
		return [
			1.056 * T(t, 599.8, 37.9, 31) + .362 * T(t, 442, 16, 26.7) - .065 * T(t, 501.1, 20.4, 26.2),
			.821 * T(t, 568.8, 46.9, 40.5) + .286 * T(t, 530.9, 16.3, 31.1),
			1.217 * T(t, 437, 11.8, 36) + .681 * T(t, 459, 26, 13.8)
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
	], P = new Float64Array(z), N = new Float64Array(z), D = new Float64Array(3 * z);
	(() => {
		const t = new Float64Array(3 * z), e = [
			0,
			0,
			0
		];
		for (let n = 0; n < z; n++) {
			const i = k[n] - 10;
			let r = 0, a = 0;
			const s = [
				0,
				0,
				0
			];
			for (let t = 0; t < 20; t++) {
				const e = i + t + .5, n = Math.floor((e - 360) / 10);
				r += w / (.001 * e) ** 4, a += 0x4a944886fef30000 * E[n];
				const o = C(e);
				for (let t = 0; t < 3; t++) s[t] += o[t] * S[n];
			}
			P[n] = r / 20, N[n] = a / 20;
			for (let o = 0; o < 3; o++) {
				const i = A[o][0] * s[0] + A[o][1] * s[1] + A[o][2] * s[2];
				t[o * z + n] = i, e[o] += i;
			}
		}
		for (let n = 0; n < 3; n++) for (let i = 0; i < z; i++) D[n * z + i] = t[n * z + i] / e[n];
	})(), Object.freeze([
		1e-8,
		14e-9,
		24e-9
	]);
	const R = Object.freeze({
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
	}), F = Object.freeze({
		base: 16e3,
		detalhe: 2300,
		regiao: 7e4,
		regiaoAlta: 15e4,
		cirro: 24e3,
		mascaraDoCirro: 4e4,
		escama: 5200,
		mascaraDaEscama: 26e3
	}), I = (Object.freeze([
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
	]), (t) => {
		const e = Number(t.toFixed(6));
		return Number.isInteger(e) ? `${e}.0` : String(e);
	}), V = R.baixa, U = R.alta, L = F, O = (I(.4), I(L.base), I(L.detalhe), I(-.06), I(.22), I(.4), I(.15), I(V.alturaM), I(V.alcanceM), I(L.regiao), I(2), I(.2), I(.2), I(.8), I(1.9999999999999998), I(V.esmaecimentoM), I(.6 * V.alcanceM), I(V.alcanceM), I(U.alturaM), I(U.alcanceM), I(L.regiaoAlta), I(L.cirro), I(L.mascaraDoCirro), I(L.escama), I(L.mascaraDaEscama), I(U.esmaecimentoM), I(.6 * U.alcanceM), I(U.alcanceM), F), B = (R.baixa.alturaM.toFixed(1), O.regiao.toFixed(1), O.base.toFixed(1), O.detalhe.toFixed(1), 0), W = (t) => t - Math.floor(t), j = (t, e) => t > 8 && (e < 3 || t > 12 * e), q = 2300, H = 2301, Z = 2302, G = "srgb", Y = "srgb-linear", X = "display-p3", J = "display-p3-linear", Q = "linear", $ = "srgb", K = "rec709";
	var tt = class {
		addEventListener(t, e) {
			void 0 === this._listeners && (this._listeners = {});
			const n = this._listeners;
			void 0 === n[t] && (n[t] = []), -1 === n[t].indexOf(e) && n[t].push(e);
		}
		hasEventListener(t, e) {
			if (void 0 === this._listeners) return !1;
			const n = this._listeners;
			return void 0 !== n[t] && -1 !== n[t].indexOf(e);
		}
		removeEventListener(t, e) {
			if (void 0 === this._listeners) return;
			const n = this._listeners[t];
			if (void 0 !== n) {
				const t = n.indexOf(e);
				-1 !== t && n.splice(t, 1);
			}
		}
		dispatchEvent(t) {
			if (void 0 === this._listeners) return;
			const e = this._listeners[t.type];
			if (void 0 !== e) {
				t.target = this;
				const n = e.slice(0);
				for (let e = 0, i = n.length; e < i; e++) n[e].call(this, t);
				t.target = null;
			}
		}
	};
	const et = [
		"00",
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"0a",
		"0b",
		"0c",
		"0d",
		"0e",
		"0f",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"1a",
		"1b",
		"1c",
		"1d",
		"1e",
		"1f",
		"20",
		"21",
		"22",
		"23",
		"24",
		"25",
		"26",
		"27",
		"28",
		"29",
		"2a",
		"2b",
		"2c",
		"2d",
		"2e",
		"2f",
		"30",
		"31",
		"32",
		"33",
		"34",
		"35",
		"36",
		"37",
		"38",
		"39",
		"3a",
		"3b",
		"3c",
		"3d",
		"3e",
		"3f",
		"40",
		"41",
		"42",
		"43",
		"44",
		"45",
		"46",
		"47",
		"48",
		"49",
		"4a",
		"4b",
		"4c",
		"4d",
		"4e",
		"4f",
		"50",
		"51",
		"52",
		"53",
		"54",
		"55",
		"56",
		"57",
		"58",
		"59",
		"5a",
		"5b",
		"5c",
		"5d",
		"5e",
		"5f",
		"60",
		"61",
		"62",
		"63",
		"64",
		"65",
		"66",
		"67",
		"68",
		"69",
		"6a",
		"6b",
		"6c",
		"6d",
		"6e",
		"6f",
		"70",
		"71",
		"72",
		"73",
		"74",
		"75",
		"76",
		"77",
		"78",
		"79",
		"7a",
		"7b",
		"7c",
		"7d",
		"7e",
		"7f",
		"80",
		"81",
		"82",
		"83",
		"84",
		"85",
		"86",
		"87",
		"88",
		"89",
		"8a",
		"8b",
		"8c",
		"8d",
		"8e",
		"8f",
		"90",
		"91",
		"92",
		"93",
		"94",
		"95",
		"96",
		"97",
		"98",
		"99",
		"9a",
		"9b",
		"9c",
		"9d",
		"9e",
		"9f",
		"a0",
		"a1",
		"a2",
		"a3",
		"a4",
		"a5",
		"a6",
		"a7",
		"a8",
		"a9",
		"aa",
		"ab",
		"ac",
		"ad",
		"ae",
		"af",
		"b0",
		"b1",
		"b2",
		"b3",
		"b4",
		"b5",
		"b6",
		"b7",
		"b8",
		"b9",
		"ba",
		"bb",
		"bc",
		"bd",
		"be",
		"bf",
		"c0",
		"c1",
		"c2",
		"c3",
		"c4",
		"c5",
		"c6",
		"c7",
		"c8",
		"c9",
		"ca",
		"cb",
		"cc",
		"cd",
		"ce",
		"cf",
		"d0",
		"d1",
		"d2",
		"d3",
		"d4",
		"d5",
		"d6",
		"d7",
		"d8",
		"d9",
		"da",
		"db",
		"dc",
		"dd",
		"de",
		"df",
		"e0",
		"e1",
		"e2",
		"e3",
		"e4",
		"e5",
		"e6",
		"e7",
		"e8",
		"e9",
		"ea",
		"eb",
		"ec",
		"ed",
		"ee",
		"ef",
		"f0",
		"f1",
		"f2",
		"f3",
		"f4",
		"f5",
		"f6",
		"f7",
		"f8",
		"f9",
		"fa",
		"fb",
		"fc",
		"fd",
		"fe",
		"ff"
	];
	function nt() {
		const t = 4294967295 * Math.random() | 0, e = 4294967295 * Math.random() | 0, n = 4294967295 * Math.random() | 0, i = 4294967295 * Math.random() | 0;
		return (et[255 & t] + et[t >> 8 & 255] + et[t >> 16 & 255] + et[t >> 24 & 255] + "-" + et[255 & e] + et[e >> 8 & 255] + "-" + et[e >> 16 & 15 | 64] + et[e >> 24 & 255] + "-" + et[63 & n | 128] + et[n >> 8 & 255] + "-" + et[n >> 16 & 255] + et[n >> 24 & 255] + et[255 & i] + et[i >> 8 & 255] + et[i >> 16 & 255] + et[i >> 24 & 255]).toLowerCase();
	}
	function it(t, e, n) {
		return Math.max(e, Math.min(n, t));
	}
	function rt(t, e, n) {
		return (1 - n) * t + n * e;
	}
	var at = class t {
		constructor(e = 0, n = 0) {
			t.prototype.isVector2 = !0, this.x = e, this.y = n;
		}
		get width() {
			return this.x;
		}
		set width(t) {
			this.x = t;
		}
		get height() {
			return this.y;
		}
		set height(t) {
			this.y = t;
		}
		set(t, e) {
			return this.x = t, this.y = e, this;
		}
		setScalar(t) {
			return this.x = t, this.y = t, this;
		}
		setX(t) {
			return this.x = t, this;
		}
		setY(t) {
			return this.y = t, this;
		}
		setComponent(t, e) {
			switch (t) {
				case 0:
					this.x = e;
					break;
				case 1:
					this.y = e;
					break;
				default: throw new Error("index is out of range: " + t);
			}
			return this;
		}
		getComponent(t) {
			switch (t) {
				case 0: return this.x;
				case 1: return this.y;
				default: throw new Error("index is out of range: " + t);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y);
		}
		copy(t) {
			return this.x = t.x, this.y = t.y, this;
		}
		add(t) {
			return this.x += t.x, this.y += t.y, this;
		}
		addScalar(t) {
			return this.x += t, this.y += t, this;
		}
		addVectors(t, e) {
			return this.x = t.x + e.x, this.y = t.y + e.y, this;
		}
		addScaledVector(t, e) {
			return this.x += t.x * e, this.y += t.y * e, this;
		}
		sub(t) {
			return this.x -= t.x, this.y -= t.y, this;
		}
		subScalar(t) {
			return this.x -= t, this.y -= t, this;
		}
		subVectors(t, e) {
			return this.x = t.x - e.x, this.y = t.y - e.y, this;
		}
		multiply(t) {
			return this.x *= t.x, this.y *= t.y, this;
		}
		multiplyScalar(t) {
			return this.x *= t, this.y *= t, this;
		}
		divide(t) {
			return this.x /= t.x, this.y /= t.y, this;
		}
		divideScalar(t) {
			return this.multiplyScalar(1 / t);
		}
		applyMatrix3(t) {
			const e = this.x, n = this.y, i = t.elements;
			return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
		}
		min(t) {
			return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
		}
		max(t) {
			return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
		}
		clamp(t, e) {
			return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
		}
		clampScalar(t, e) {
			return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
		}
		clampLength(t, e) {
			const n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this;
		}
		dot(t) {
			return this.x * t.x + this.y * t.y;
		}
		cross(t) {
			return this.x * t.y - this.y * t.x;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		angle() {
			return Math.atan2(-this.y, -this.x) + Math.PI;
		}
		angleTo(t) {
			const e = Math.sqrt(this.lengthSq() * t.lengthSq());
			if (0 === e) return Math.PI / 2;
			const n = this.dot(t) / e;
			return Math.acos(it(n, -1, 1));
		}
		distanceTo(t) {
			return Math.sqrt(this.distanceToSquared(t));
		}
		distanceToSquared(t) {
			const e = this.x - t.x, n = this.y - t.y;
			return e * e + n * n;
		}
		manhattanDistanceTo(t) {
			return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
		}
		setLength(t) {
			return this.normalize().multiplyScalar(t);
		}
		lerp(t, e) {
			return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
		}
		lerpVectors(t, e, n) {
			return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
		}
		equals(t) {
			return t.x === this.x && t.y === this.y;
		}
		fromArray(t, e = 0) {
			return this.x = t[e], this.y = t[e + 1], this;
		}
		toArray(t = [], e = 0) {
			return t[e] = this.x, t[e + 1] = this.y, t;
		}
		fromBufferAttribute(t, e) {
			return this.x = t.getX(e), this.y = t.getY(e), this;
		}
		rotateAround(t, e) {
			const n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
			return this.x = r * n - a * i + t.x, this.y = r * i + a * n + t.y, this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y;
		}
	}, st = class t {
		constructor(e, n, i, r, a, s, o, l, h) {
			t.prototype.isMatrix3 = !0, this.elements = [
				1,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				1
			], void 0 !== e && this.set(e, n, i, r, a, s, o, l, h);
		}
		set(t, e, n, i, r, a, s, o, l) {
			const h = this.elements;
			return h[0] = t, h[1] = i, h[2] = s, h[3] = e, h[4] = r, h[5] = o, h[6] = n, h[7] = a, h[8] = l, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
		}
		copy(t) {
			const e = this.elements, n = t.elements;
			return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
		}
		extractBasis(t, e, n) {
			return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
		}
		setFromMatrix4(t) {
			const e = t.elements;
			return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
		}
		multiply(t) {
			return this.multiplyMatrices(this, t);
		}
		premultiply(t) {
			return this.multiplyMatrices(t, this);
		}
		multiplyMatrices(t, e) {
			const n = t.elements, i = e.elements, r = this.elements, a = n[0], s = n[3], o = n[6], l = n[1], h = n[4], c = n[7], u = n[2], d = n[5], m = n[8], p = i[0], f = i[3], _ = i[6], g = i[1], x = i[4], v = i[7], y = i[2], b = i[5], M = i[8];
			return r[0] = a * p + s * g + o * y, r[3] = a * f + s * x + o * b, r[6] = a * _ + s * v + o * M, r[1] = l * p + h * g + c * y, r[4] = l * f + h * x + c * b, r[7] = l * _ + h * v + c * M, r[2] = u * p + d * g + m * y, r[5] = u * f + d * x + m * b, r[8] = u * _ + d * v + m * M, this;
		}
		multiplyScalar(t) {
			const e = this.elements;
			return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
		}
		determinant() {
			const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], s = t[5], o = t[6], l = t[7], h = t[8];
			return e * a * h - e * s * l - n * r * h + n * s * o + i * r * l - i * a * o;
		}
		invert() {
			const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], s = t[5], o = t[6], l = t[7], h = t[8], c = h * a - s * l, u = s * o - h * r, d = l * r - a * o, m = e * c + n * u + i * d;
			if (0 === m) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
			const p = 1 / m;
			return t[0] = c * p, t[1] = (i * l - h * n) * p, t[2] = (s * n - i * a) * p, t[3] = u * p, t[4] = (h * e - i * o) * p, t[5] = (i * r - s * e) * p, t[6] = d * p, t[7] = (n * o - l * e) * p, t[8] = (a * e - n * r) * p, this;
		}
		transpose() {
			let t;
			const e = this.elements;
			return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
		}
		getNormalMatrix(t) {
			return this.setFromMatrix4(t).invert().transpose();
		}
		transposeIntoArray(t) {
			const e = this.elements;
			return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
		}
		setUvTransform(t, e, n, i, r, a, s) {
			const o = Math.cos(r), l = Math.sin(r);
			return this.set(n * o, n * l, -n * (o * a + l * s) + a + t, -i * l, i * o, -i * (-l * a + o * s) + s + e, 0, 0, 1), this;
		}
		scale(t, e) {
			return this.premultiply(ot.makeScale(t, e)), this;
		}
		rotate(t) {
			return this.premultiply(ot.makeRotation(-t)), this;
		}
		translate(t, e) {
			return this.premultiply(ot.makeTranslation(t, e)), this;
		}
		makeTranslation(t, e) {
			return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
		}
		makeRotation(t) {
			const e = Math.cos(t), n = Math.sin(t);
			return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
		}
		makeScale(t, e) {
			return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
		}
		equals(t) {
			const e = this.elements, n = t.elements;
			for (let i = 0; i < 9; i++) if (e[i] !== n[i]) return !1;
			return !0;
		}
		fromArray(t, e = 0) {
			for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
			return this;
		}
		toArray(t = [], e = 0) {
			const n = this.elements;
			return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
		}
		clone() {
			return new this.constructor().fromArray(this.elements);
		}
	};
	const ot = new st();
	function lt(t) {
		return document.createElementNS("http://www.w3.org/1999/xhtml", t);
	}
	const ht = new st().set(.8224621, .177538, 0, .0331941, .9668058, 0, .0170827, .0723974, .9105199), ct = new st().set(1.2249401, -.2249404, 0, -.0420569, 1.0420571, 0, -.0196376, -.0786361, 1.0982735), ut = {
		[Y]: {
			transfer: Q,
			primaries: K,
			toReference: (t) => t,
			fromReference: (t) => t
		},
		[G]: {
			transfer: $,
			primaries: K,
			toReference: (t) => t.convertSRGBToLinear(),
			fromReference: (t) => t.convertLinearToSRGB()
		},
		[J]: {
			transfer: Q,
			primaries: "p3",
			toReference: (t) => t.applyMatrix3(ct),
			fromReference: (t) => t.applyMatrix3(ht)
		},
		[X]: {
			transfer: $,
			primaries: "p3",
			toReference: (t) => t.convertSRGBToLinear().applyMatrix3(ct),
			fromReference: (t) => t.applyMatrix3(ht).convertLinearToSRGB()
		}
	}, dt = /* @__PURE__ */ new Set([Y, J]), mt = {
		enabled: !0,
		_workingColorSpace: Y,
		get workingColorSpace() {
			return this._workingColorSpace;
		},
		set workingColorSpace(t) {
			if (!dt.has(t)) throw new Error(`Unsupported working color space, "${t}".`);
			this._workingColorSpace = t;
		},
		convert: function(t, e, n) {
			if (!1 === this.enabled || e === n || !e || !n) return t;
			const i = ut[e].toReference;
			return (0, ut[n].fromReference)(i(t));
		},
		fromWorkingColorSpace: function(t, e) {
			return this.convert(t, this._workingColorSpace, e);
		},
		toWorkingColorSpace: function(t, e) {
			return this.convert(t, e, this._workingColorSpace);
		},
		getPrimaries: function(t) {
			return ut[t].primaries;
		},
		getTransfer: function(t) {
			return "" === t ? Q : ut[t].transfer;
		}
	};
	function pt(t) {
		return t < .04045 ? .0773993808 * t : Math.pow(.9478672986 * t + .0521327014, 2.4);
	}
	function ft(t) {
		return t < .0031308 ? 12.92 * t : 1.055 * Math.pow(t, .41666) - .055;
	}
	let _t;
	var gt = class {
		static getDataURL(t) {
			if (/^data:/i.test(t.src)) return t.src;
			if ("undefined" == typeof HTMLCanvasElement) return t.src;
			let e;
			if (t instanceof HTMLCanvasElement) e = t;
			else {
				void 0 === _t && (_t = lt("canvas")), _t.width = t.width, _t.height = t.height;
				const n = _t.getContext("2d");
				t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = _t;
			}
			return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", .6)) : e.toDataURL("image/png");
		}
		static sRGBToLinear(t) {
			if ("undefined" != typeof HTMLImageElement && t instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t instanceof ImageBitmap) {
				const e = lt("canvas");
				e.width = t.width, e.height = t.height;
				const n = e.getContext("2d");
				n.drawImage(t, 0, 0, t.width, t.height);
				const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
				for (let t = 0; t < r.length; t++) r[t] = 255 * pt(r[t] / 255);
				return n.putImageData(i, 0, 0), e;
			}
			if (t.data) {
				const e = t.data.slice(0);
				for (let t = 0; t < e.length; t++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[t] = Math.floor(255 * pt(e[t] / 255)) : e[t] = pt(e[t]);
				return {
					data: e,
					width: t.width,
					height: t.height
				};
			}
			return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
		}
	};
	let xt = 0;
	var vt = class {
		constructor(t = null) {
			this.isSource = !0, Object.defineProperty(this, "id", { value: xt++ }), this.uuid = nt(), this.data = t, this.dataReady = !0, this.version = 0;
		}
		set needsUpdate(t) {
			!0 === t && this.version++;
		}
		toJSON(t) {
			const e = void 0 === t || "string" == typeof t;
			if (!e && void 0 !== t.images[this.uuid]) return t.images[this.uuid];
			const n = {
				uuid: this.uuid,
				url: ""
			}, i = this.data;
			if (null !== i) {
				let t;
				if (Array.isArray(i)) {
					t = [];
					for (let e = 0, n = i.length; e < n; e++) i[e].isDataTexture ? t.push(yt(i[e].image)) : t.push(yt(i[e]));
				} else t = yt(i);
				n.url = t;
			}
			return e || (t.images[this.uuid] = n), n;
		}
	};
	function yt(t) {
		return "undefined" != typeof HTMLImageElement && t instanceof HTMLImageElement || "undefined" != typeof HTMLCanvasElement && t instanceof HTMLCanvasElement || "undefined" != typeof ImageBitmap && t instanceof ImageBitmap ? gt.getDataURL(t) : t.data ? {
			data: Array.from(t.data),
			width: t.width,
			height: t.height,
			type: t.data.constructor.name
		} : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
	}
	let bt = 0;
	var Mt = class t extends tt {
		constructor(e = t.DEFAULT_IMAGE, n = t.DEFAULT_MAPPING, i = 1001, r = 1001, a = 1006, s = 1008, o = 1023, l = 1009, h = t.DEFAULT_ANISOTROPY, c = "") {
			super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: bt++ }), this.uuid = nt(), this.name = "", this.source = new vt(e), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = a, this.minFilter = s, this.anisotropy = h, this.format = o, this.internalFormat = null, this.type = l, this.offset = new at(0, 0), this.repeat = new at(1, 1), this.center = new at(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new st(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
		}
		get image() {
			return this.source.data;
		}
		set image(t = null) {
			this.source.data = t;
		}
		updateMatrix() {
			this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(t) {
			return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
		}
		toJSON(t) {
			const e = void 0 === t || "string" == typeof t;
			if (!e && void 0 !== t.textures[this.uuid]) return t.textures[this.uuid];
			const n = {
				metadata: {
					version: 4.6,
					type: "Texture",
					generator: "Texture.toJSON"
				},
				uuid: this.uuid,
				name: this.name,
				image: this.source.toJSON(t).uuid,
				mapping: this.mapping,
				channel: this.channel,
				repeat: [this.repeat.x, this.repeat.y],
				offset: [this.offset.x, this.offset.y],
				center: [this.center.x, this.center.y],
				rotation: this.rotation,
				wrap: [this.wrapS, this.wrapT],
				format: this.format,
				internalFormat: this.internalFormat,
				type: this.type,
				colorSpace: this.colorSpace,
				minFilter: this.minFilter,
				magFilter: this.magFilter,
				anisotropy: this.anisotropy,
				flipY: this.flipY,
				generateMipmaps: this.generateMipmaps,
				premultiplyAlpha: this.premultiplyAlpha,
				unpackAlignment: this.unpackAlignment
			};
			return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
		transformUv(t) {
			if (300 !== this.mapping) return t;
			if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
				case 1e3:
					t.x = t.x - Math.floor(t.x);
					break;
				case 1001:
					t.x = t.x < 0 ? 0 : 1;
					break;
				case 1002: 1 === Math.abs(Math.floor(t.x) % 2) ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
			}
			if (t.y < 0 || t.y > 1) switch (this.wrapT) {
				case 1e3:
					t.y = t.y - Math.floor(t.y);
					break;
				case 1001:
					t.y = t.y < 0 ? 0 : 1;
					break;
				case 1002: 1 === Math.abs(Math.floor(t.y) % 2) ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
			}
			return this.flipY && (t.y = 1 - t.y), t;
		}
		set needsUpdate(t) {
			!0 === t && (this.version++, this.source.needsUpdate = !0);
		}
		set needsPMREMUpdate(t) {
			!0 === t && this.pmremVersion++;
		}
	};
	Mt.DEFAULT_IMAGE = null, Mt.DEFAULT_MAPPING = 300, Mt.DEFAULT_ANISOTROPY = 1;
	var wt = class {
		constructor(t = 0, e = 0, n = 0, i = 1) {
			this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
		}
		static slerpFlat(t, e, n, i, r, a, s) {
			let o = n[i + 0], l = n[i + 1], h = n[i + 2], c = n[i + 3];
			const u = r[a + 0], d = r[a + 1], m = r[a + 2], p = r[a + 3];
			if (0 === s) return t[e + 0] = o, t[e + 1] = l, t[e + 2] = h, void (t[e + 3] = c);
			if (1 === s) return t[e + 0] = u, t[e + 1] = d, t[e + 2] = m, void (t[e + 3] = p);
			if (c !== p || o !== u || l !== d || h !== m) {
				let t = 1 - s;
				const e = o * u + l * d + h * m + c * p, n = e >= 0 ? 1 : -1, i = 1 - e * e;
				if (i > Number.EPSILON) {
					const r = Math.sqrt(i), a = Math.atan2(r, e * n);
					t = Math.sin(t * a) / r, s = Math.sin(s * a) / r;
				}
				const r = s * n;
				if (o = o * t + u * r, l = l * t + d * r, h = h * t + m * r, c = c * t + p * r, t === 1 - s) {
					const t = 1 / Math.sqrt(o * o + l * l + h * h + c * c);
					o *= t, l *= t, h *= t, c *= t;
				}
			}
			t[e] = o, t[e + 1] = l, t[e + 2] = h, t[e + 3] = c;
		}
		static multiplyQuaternionsFlat(t, e, n, i, r, a) {
			const s = n[i], o = n[i + 1], l = n[i + 2], h = n[i + 3], c = r[a], u = r[a + 1], d = r[a + 2], m = r[a + 3];
			return t[e] = s * m + h * c + o * d - l * u, t[e + 1] = o * m + h * u + l * c - s * d, t[e + 2] = l * m + h * d + s * u - o * c, t[e + 3] = h * m - s * c - o * u - l * d, t;
		}
		get x() {
			return this._x;
		}
		set x(t) {
			this._x = t, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(t) {
			this._y = t, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(t) {
			this._z = t, this._onChangeCallback();
		}
		get w() {
			return this._w;
		}
		set w(t) {
			this._w = t, this._onChangeCallback();
		}
		set(t, e, n, i) {
			return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._w);
		}
		copy(t) {
			return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
		}
		setFromEuler(t, e = !0) {
			const n = t._x, i = t._y, r = t._z, a = t._order, s = Math.cos, o = Math.sin, l = s(n / 2), h = s(i / 2), c = s(r / 2), u = o(n / 2), d = o(i / 2), m = o(r / 2);
			switch (a) {
				case "XYZ":
					this._x = u * h * c + l * d * m, this._y = l * d * c - u * h * m, this._z = l * h * m + u * d * c, this._w = l * h * c - u * d * m;
					break;
				case "YXZ":
					this._x = u * h * c + l * d * m, this._y = l * d * c - u * h * m, this._z = l * h * m - u * d * c, this._w = l * h * c + u * d * m;
					break;
				case "ZXY":
					this._x = u * h * c - l * d * m, this._y = l * d * c + u * h * m, this._z = l * h * m + u * d * c, this._w = l * h * c - u * d * m;
					break;
				case "ZYX":
					this._x = u * h * c - l * d * m, this._y = l * d * c + u * h * m, this._z = l * h * m - u * d * c, this._w = l * h * c + u * d * m;
					break;
				case "YZX":
					this._x = u * h * c + l * d * m, this._y = l * d * c + u * h * m, this._z = l * h * m - u * d * c, this._w = l * h * c - u * d * m;
					break;
				case "XZY":
					this._x = u * h * c - l * d * m, this._y = l * d * c - u * h * m, this._z = l * h * m + u * d * c, this._w = l * h * c + u * d * m;
					break;
				default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
			}
			return !0 === e && this._onChangeCallback(), this;
		}
		setFromAxisAngle(t, e) {
			const n = e / 2, i = Math.sin(n);
			return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
		}
		setFromRotationMatrix(t) {
			const e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], s = e[5], o = e[9], l = e[2], h = e[6], c = e[10], u = n + s + c;
			if (u > 0) {
				const t = .5 / Math.sqrt(u + 1);
				this._w = .25 / t, this._x = (h - o) * t, this._y = (r - l) * t, this._z = (a - i) * t;
			} else if (n > s && n > c) {
				const t = 2 * Math.sqrt(1 + n - s - c);
				this._w = (h - o) / t, this._x = .25 * t, this._y = (i + a) / t, this._z = (r + l) / t;
			} else if (s > c) {
				const t = 2 * Math.sqrt(1 + s - n - c);
				this._w = (r - l) / t, this._x = (i + a) / t, this._y = .25 * t, this._z = (o + h) / t;
			} else {
				const t = 2 * Math.sqrt(1 + c - n - s);
				this._w = (a - i) / t, this._x = (r + l) / t, this._y = (o + h) / t, this._z = .25 * t;
			}
			return this._onChangeCallback(), this;
		}
		setFromUnitVectors(t, e) {
			let n = t.dot(e) + 1;
			return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
		}
		angleTo(t) {
			return 2 * Math.acos(Math.abs(it(this.dot(t), -1, 1)));
		}
		rotateTowards(t, e) {
			const n = this.angleTo(t);
			if (0 === n) return this;
			const i = Math.min(1, e / n);
			return this.slerp(t, i), this;
		}
		identity() {
			return this.set(0, 0, 0, 1);
		}
		invert() {
			return this.conjugate();
		}
		conjugate() {
			return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
		}
		dot(t) {
			return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
		}
		lengthSq() {
			return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
		}
		length() {
			return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
		}
		normalize() {
			let t = this.length();
			return 0 === t ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
		}
		multiply(t) {
			return this.multiplyQuaternions(this, t);
		}
		premultiply(t) {
			return this.multiplyQuaternions(t, this);
		}
		multiplyQuaternions(t, e) {
			const n = t._x, i = t._y, r = t._z, a = t._w, s = e._x, o = e._y, l = e._z, h = e._w;
			return this._x = n * h + a * s + i * l - r * o, this._y = i * h + a * o + r * s - n * l, this._z = r * h + a * l + n * o - i * s, this._w = a * h - n * s - i * o - r * l, this._onChangeCallback(), this;
		}
		slerp(t, e) {
			if (0 === e) return this;
			if (1 === e) return this.copy(t);
			const n = this._x, i = this._y, r = this._z, a = this._w;
			let s = a * t._w + n * t._x + i * t._y + r * t._z;
			if (s < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, s = -s) : this.copy(t), s >= 1) return this._w = a, this._x = n, this._y = i, this._z = r, this;
			const o = 1 - s * s;
			if (o <= Number.EPSILON) {
				const t = 1 - e;
				return this._w = t * a + e * this._w, this._x = t * n + e * this._x, this._y = t * i + e * this._y, this._z = t * r + e * this._z, this.normalize(), this;
			}
			const l = Math.sqrt(o), h = Math.atan2(l, s), c = Math.sin((1 - e) * h) / l, u = Math.sin(e * h) / l;
			return this._w = a * c + this._w * u, this._x = n * c + this._x * u, this._y = i * c + this._y * u, this._z = r * c + this._z * u, this._onChangeCallback(), this;
		}
		slerpQuaternions(t, e, n) {
			return this.copy(t).slerp(e, n);
		}
		random() {
			const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
			return this.set(i * Math.sin(t), i * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
		}
		equals(t) {
			return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
		}
		fromArray(t, e = 0) {
			return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
		}
		toArray(t = [], e = 0) {
			return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
		}
		fromBufferAttribute(t, e) {
			return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
		}
		toJSON() {
			return this.toArray();
		}
		_onChange(t) {
			return this._onChangeCallback = t, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._w;
		}
	}, St = class t {
		constructor(e = 0, n = 0, i = 0) {
			t.prototype.isVector3 = !0, this.x = e, this.y = n, this.z = i;
		}
		set(t, e, n) {
			return void 0 === n && (n = this.z), this.x = t, this.y = e, this.z = n, this;
		}
		setScalar(t) {
			return this.x = t, this.y = t, this.z = t, this;
		}
		setX(t) {
			return this.x = t, this;
		}
		setY(t) {
			return this.y = t, this;
		}
		setZ(t) {
			return this.z = t, this;
		}
		setComponent(t, e) {
			switch (t) {
				case 0:
					this.x = e;
					break;
				case 1:
					this.y = e;
					break;
				case 2:
					this.z = e;
					break;
				default: throw new Error("index is out of range: " + t);
			}
			return this;
		}
		getComponent(t) {
			switch (t) {
				case 0: return this.x;
				case 1: return this.y;
				case 2: return this.z;
				default: throw new Error("index is out of range: " + t);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y, this.z);
		}
		copy(t) {
			return this.x = t.x, this.y = t.y, this.z = t.z, this;
		}
		add(t) {
			return this.x += t.x, this.y += t.y, this.z += t.z, this;
		}
		addScalar(t) {
			return this.x += t, this.y += t, this.z += t, this;
		}
		addVectors(t, e) {
			return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
		}
		addScaledVector(t, e) {
			return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
		}
		sub(t) {
			return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
		}
		subScalar(t) {
			return this.x -= t, this.y -= t, this.z -= t, this;
		}
		subVectors(t, e) {
			return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
		}
		multiply(t) {
			return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
		}
		multiplyScalar(t) {
			return this.x *= t, this.y *= t, this.z *= t, this;
		}
		multiplyVectors(t, e) {
			return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
		}
		applyEuler(t) {
			return this.applyQuaternion(kt.setFromEuler(t));
		}
		applyAxisAngle(t, e) {
			return this.applyQuaternion(kt.setFromAxisAngle(t, e));
		}
		applyMatrix3(t) {
			const e = this.x, n = this.y, i = this.z, r = t.elements;
			return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
		}
		applyNormalMatrix(t) {
			return this.applyMatrix3(t).normalize();
		}
		applyMatrix4(t) {
			const e = this.x, n = this.y, i = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
			return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * a, this;
		}
		applyQuaternion(t) {
			const e = this.x, n = this.y, i = this.z, r = t.x, a = t.y, s = t.z, o = t.w, l = 2 * (a * i - s * n), h = 2 * (s * e - r * i), c = 2 * (r * n - a * e);
			return this.x = e + o * l + a * c - s * h, this.y = n + o * h + s * l - r * c, this.z = i + o * c + r * h - a * l, this;
		}
		project(t) {
			return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
		}
		unproject(t) {
			return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
		}
		transformDirection(t) {
			const e = this.x, n = this.y, i = this.z, r = t.elements;
			return this.x = r[0] * e + r[4] * n + r[8] * i, this.y = r[1] * e + r[5] * n + r[9] * i, this.z = r[2] * e + r[6] * n + r[10] * i, this.normalize();
		}
		divide(t) {
			return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
		}
		divideScalar(t) {
			return this.multiplyScalar(1 / t);
		}
		min(t) {
			return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
		}
		max(t) {
			return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
		}
		clamp(t, e) {
			return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
		}
		clampScalar(t, e) {
			return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
		}
		clampLength(t, e) {
			const n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
		}
		dot(t) {
			return this.x * t.x + this.y * t.y + this.z * t.z;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y + this.z * this.z;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		setLength(t) {
			return this.normalize().multiplyScalar(t);
		}
		lerp(t, e) {
			return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
		}
		lerpVectors(t, e, n) {
			return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
		}
		cross(t) {
			return this.crossVectors(this, t);
		}
		crossVectors(t, e) {
			const n = t.x, i = t.y, r = t.z, a = e.x, s = e.y, o = e.z;
			return this.x = i * o - r * s, this.y = r * a - n * o, this.z = n * s - i * a, this;
		}
		projectOnVector(t) {
			const e = t.lengthSq();
			if (0 === e) return this.set(0, 0, 0);
			const n = t.dot(this) / e;
			return this.copy(t).multiplyScalar(n);
		}
		projectOnPlane(t) {
			return Et.copy(this).projectOnVector(t), this.sub(Et);
		}
		reflect(t) {
			return this.sub(Et.copy(t).multiplyScalar(2 * this.dot(t)));
		}
		angleTo(t) {
			const e = Math.sqrt(this.lengthSq() * t.lengthSq());
			if (0 === e) return Math.PI / 2;
			const n = this.dot(t) / e;
			return Math.acos(it(n, -1, 1));
		}
		distanceTo(t) {
			return Math.sqrt(this.distanceToSquared(t));
		}
		distanceToSquared(t) {
			const e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
			return e * e + n * n + i * i;
		}
		manhattanDistanceTo(t) {
			return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
		}
		setFromSpherical(t) {
			return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
		}
		setFromSphericalCoords(t, e, n) {
			const i = Math.sin(e) * t;
			return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
		}
		setFromCylindrical(t) {
			return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
		}
		setFromCylindricalCoords(t, e, n) {
			return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
		}
		setFromMatrixPosition(t) {
			const e = t.elements;
			return this.x = e[12], this.y = e[13], this.z = e[14], this;
		}
		setFromMatrixScale(t) {
			const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
			return this.x = e, this.y = n, this.z = i, this;
		}
		setFromMatrixColumn(t, e) {
			return this.fromArray(t.elements, 4 * e);
		}
		setFromMatrix3Column(t, e) {
			return this.fromArray(t.elements, 3 * e);
		}
		setFromEuler(t) {
			return this.x = t._x, this.y = t._y, this.z = t._z, this;
		}
		setFromColor(t) {
			return this.x = t.r, this.y = t.g, this.z = t.b, this;
		}
		equals(t) {
			return t.x === this.x && t.y === this.y && t.z === this.z;
		}
		fromArray(t, e = 0) {
			return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
		}
		toArray(t = [], e = 0) {
			return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
		}
		fromBufferAttribute(t, e) {
			return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
		}
		randomDirection() {
			const t = Math.random() * Math.PI * 2, e = 2 * Math.random() - 1, n = Math.sqrt(1 - e * e);
			return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y, yield this.z;
		}
	};
	const Et = new St(), kt = new wt();
	var zt = class t {
		constructor(e, n, i, r, a, s, o, l, h, c, u, d, m, p, f, _) {
			t.prototype.isMatrix4 = !0, this.elements = [
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1
			], void 0 !== e && this.set(e, n, i, r, a, s, o, l, h, c, u, d, m, p, f, _);
		}
		set(t, e, n, i, r, a, s, o, l, h, c, u, d, m, p, f) {
			const _ = this.elements;
			return _[0] = t, _[4] = e, _[8] = n, _[12] = i, _[1] = r, _[5] = a, _[9] = s, _[13] = o, _[2] = l, _[6] = h, _[10] = c, _[14] = u, _[3] = d, _[7] = m, _[11] = p, _[15] = f, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		clone() {
			return new t().fromArray(this.elements);
		}
		copy(t) {
			const e = this.elements, n = t.elements;
			return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
		}
		copyPosition(t) {
			const e = this.elements, n = t.elements;
			return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
		}
		setFromMatrix3(t) {
			const e = t.elements;
			return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
		}
		extractBasis(t, e, n) {
			return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
		}
		makeBasis(t, e, n) {
			return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this;
		}
		extractRotation(t) {
			const e = this.elements, n = t.elements, i = 1 / Tt.setFromMatrixColumn(t, 0).length(), r = 1 / Tt.setFromMatrixColumn(t, 1).length(), a = 1 / Tt.setFromMatrixColumn(t, 2).length();
			return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
		}
		makeRotationFromEuler(t) {
			const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), s = Math.sin(n), o = Math.cos(i), l = Math.sin(i), h = Math.cos(r), c = Math.sin(r);
			if ("XYZ" === t.order) {
				const t = a * h, n = a * c, i = s * h, r = s * c;
				e[0] = o * h, e[4] = -o * c, e[8] = l, e[1] = n + i * l, e[5] = t - r * l, e[9] = -s * o, e[2] = r - t * l, e[6] = i + n * l, e[10] = a * o;
			} else if ("YXZ" === t.order) {
				const t = o * h, n = o * c, i = l * h, r = l * c;
				e[0] = t + r * s, e[4] = i * s - n, e[8] = a * l, e[1] = a * c, e[5] = a * h, e[9] = -s, e[2] = n * s - i, e[6] = r + t * s, e[10] = a * o;
			} else if ("ZXY" === t.order) {
				const t = o * h, n = o * c, i = l * h, r = l * c;
				e[0] = t - r * s, e[4] = -a * c, e[8] = i + n * s, e[1] = n + i * s, e[5] = a * h, e[9] = r - t * s, e[2] = -a * l, e[6] = s, e[10] = a * o;
			} else if ("ZYX" === t.order) {
				const t = a * h, n = a * c, i = s * h, r = s * c;
				e[0] = o * h, e[4] = i * l - n, e[8] = t * l + r, e[1] = o * c, e[5] = r * l + t, e[9] = n * l - i, e[2] = -l, e[6] = s * o, e[10] = a * o;
			} else if ("YZX" === t.order) {
				const t = a * o, n = a * l, i = s * o, r = s * l;
				e[0] = o * h, e[4] = r - t * c, e[8] = i * c + n, e[1] = c, e[5] = a * h, e[9] = -s * h, e[2] = -l * h, e[6] = n * c + i, e[10] = t - r * c;
			} else if ("XZY" === t.order) {
				const t = a * o, n = a * l, i = s * o, r = s * l;
				e[0] = o * h, e[4] = -c, e[8] = l * h, e[1] = t * c + r, e[5] = a * h, e[9] = n * c - i, e[2] = i * c - n, e[6] = s * h, e[10] = r * c + t;
			}
			return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
		}
		makeRotationFromQuaternion(t) {
			return this.compose(At, t, Pt);
		}
		lookAt(t, e, n) {
			const i = this.elements;
			return Rt.subVectors(t, e), 0 === Rt.lengthSq() && (Rt.z = 1), Rt.normalize(), Nt.crossVectors(n, Rt), 0 === Nt.lengthSq() && (1 === Math.abs(n.z) ? Rt.x += 1e-4 : Rt.z += 1e-4, Rt.normalize(), Nt.crossVectors(n, Rt)), Nt.normalize(), Dt.crossVectors(Rt, Nt), i[0] = Nt.x, i[4] = Dt.x, i[8] = Rt.x, i[1] = Nt.y, i[5] = Dt.y, i[9] = Rt.y, i[2] = Nt.z, i[6] = Dt.z, i[10] = Rt.z, this;
		}
		multiply(t) {
			return this.multiplyMatrices(this, t);
		}
		premultiply(t) {
			return this.multiplyMatrices(t, this);
		}
		multiplyMatrices(t, e) {
			const n = t.elements, i = e.elements, r = this.elements, a = n[0], s = n[4], o = n[8], l = n[12], h = n[1], c = n[5], u = n[9], d = n[13], m = n[2], p = n[6], f = n[10], _ = n[14], g = n[3], x = n[7], v = n[11], y = n[15], b = i[0], M = i[4], w = i[8], S = i[12], E = i[1], k = i[5], z = i[9], T = i[13], C = i[2], A = i[6], P = i[10], N = i[14], D = i[3], R = i[7], F = i[11], I = i[15];
			return r[0] = a * b + s * E + o * C + l * D, r[4] = a * M + s * k + o * A + l * R, r[8] = a * w + s * z + o * P + l * F, r[12] = a * S + s * T + o * N + l * I, r[1] = h * b + c * E + u * C + d * D, r[5] = h * M + c * k + u * A + d * R, r[9] = h * w + c * z + u * P + d * F, r[13] = h * S + c * T + u * N + d * I, r[2] = m * b + p * E + f * C + _ * D, r[6] = m * M + p * k + f * A + _ * R, r[10] = m * w + p * z + f * P + _ * F, r[14] = m * S + p * T + f * N + _ * I, r[3] = g * b + x * E + v * C + y * D, r[7] = g * M + x * k + v * A + y * R, r[11] = g * w + x * z + v * P + y * F, r[15] = g * S + x * T + v * N + y * I, this;
		}
		multiplyScalar(t) {
			const e = this.elements;
			return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
		}
		determinant() {
			const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], s = t[5], o = t[9], l = t[13], h = t[2], c = t[6], u = t[10], d = t[14];
			return t[3] * (+r * o * c - i * l * c - r * s * u + n * l * u + i * s * d - n * o * d) + t[7] * (+e * o * d - e * l * u + r * a * u - i * a * d + i * l * h - r * o * h) + t[11] * (+e * l * c - e * s * d - r * a * c + n * a * d + r * s * h - n * l * h) + t[15] * (-i * s * h - e * o * c + e * s * u + i * a * c - n * a * u + n * o * h);
		}
		transpose() {
			const t = this.elements;
			let e;
			return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
		}
		setPosition(t, e, n) {
			const i = this.elements;
			return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
		}
		invert() {
			const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], s = t[5], o = t[6], l = t[7], h = t[8], c = t[9], u = t[10], d = t[11], m = t[12], p = t[13], f = t[14], _ = t[15], g = c * f * l - p * u * l + p * o * d - s * f * d - c * o * _ + s * u * _, x = m * u * l - h * f * l - m * o * d + a * f * d + h * o * _ - a * u * _, v = h * p * l - m * c * l + m * s * d - a * p * d - h * s * _ + a * c * _, y = m * c * o - h * p * o - m * s * u + a * p * u + h * s * f - a * c * f, b = e * g + n * x + i * v + r * y;
			if (0 === b) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
			const M = 1 / b;
			return t[0] = g * M, t[1] = (p * u * r - c * f * r - p * i * d + n * f * d + c * i * _ - n * u * _) * M, t[2] = (s * f * r - p * o * r + p * i * l - n * f * l - s * i * _ + n * o * _) * M, t[3] = (c * o * r - s * u * r - c * i * l + n * u * l + s * i * d - n * o * d) * M, t[4] = x * M, t[5] = (h * f * r - m * u * r + m * i * d - e * f * d - h * i * _ + e * u * _) * M, t[6] = (m * o * r - a * f * r - m * i * l + e * f * l + a * i * _ - e * o * _) * M, t[7] = (a * u * r - h * o * r + h * i * l - e * u * l - a * i * d + e * o * d) * M, t[8] = v * M, t[9] = (m * c * r - h * p * r - m * n * d + e * p * d + h * n * _ - e * c * _) * M, t[10] = (a * p * r - m * s * r + m * n * l - e * p * l - a * n * _ + e * s * _) * M, t[11] = (h * s * r - a * c * r - h * n * l + e * c * l + a * n * d - e * s * d) * M, t[12] = y * M, t[13] = (h * p * i - m * c * i + m * n * u - e * p * u - h * n * f + e * c * f) * M, t[14] = (m * s * i - a * p * i - m * n * o + e * p * o + a * n * f - e * s * f) * M, t[15] = (a * c * i - h * s * i + h * n * o - e * c * o - a * n * u + e * s * u) * M, this;
		}
		scale(t) {
			const e = this.elements, n = t.x, i = t.y, r = t.z;
			return e[0] *= n, e[4] *= i, e[8] *= r, e[1] *= n, e[5] *= i, e[9] *= r, e[2] *= n, e[6] *= i, e[10] *= r, e[3] *= n, e[7] *= i, e[11] *= r, this;
		}
		getMaxScaleOnAxis() {
			const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
			return Math.sqrt(Math.max(e, n, i));
		}
		makeTranslation(t, e, n) {
			return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), this;
		}
		makeRotationX(t) {
			const e = Math.cos(t), n = Math.sin(t);
			return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
		}
		makeRotationY(t) {
			const e = Math.cos(t), n = Math.sin(t);
			return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
		}
		makeRotationZ(t) {
			const e = Math.cos(t), n = Math.sin(t);
			return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		makeRotationAxis(t, e) {
			const n = Math.cos(e), i = Math.sin(e), r = 1 - n, a = t.x, s = t.y, o = t.z, l = r * a, h = r * s;
			return this.set(l * a + n, l * s - i * o, l * o + i * s, 0, l * s + i * o, h * s + n, h * o - i * a, 0, l * o - i * s, h * o + i * a, r * o * o + n, 0, 0, 0, 0, 1), this;
		}
		makeScale(t, e, n) {
			return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
		}
		makeShear(t, e, n, i, r, a) {
			return this.set(1, n, r, 0, t, 1, a, 0, e, i, 1, 0, 0, 0, 0, 1), this;
		}
		compose(t, e, n) {
			const i = this.elements, r = e._x, a = e._y, s = e._z, o = e._w, l = r + r, h = a + a, c = s + s, u = r * l, d = r * h, m = r * c, p = a * h, f = a * c, _ = s * c, g = o * l, x = o * h, v = o * c, y = n.x, b = n.y, M = n.z;
			return i[0] = (1 - (p + _)) * y, i[1] = (d + v) * y, i[2] = (m - x) * y, i[3] = 0, i[4] = (d - v) * b, i[5] = (1 - (u + _)) * b, i[6] = (f + g) * b, i[7] = 0, i[8] = (m + x) * M, i[9] = (f - g) * M, i[10] = (1 - (u + p)) * M, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
		}
		decompose(t, e, n) {
			const i = this.elements;
			let r = Tt.set(i[0], i[1], i[2]).length();
			const a = Tt.set(i[4], i[5], i[6]).length(), s = Tt.set(i[8], i[9], i[10]).length();
			this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], Ct.copy(this);
			const o = 1 / r, l = 1 / a, h = 1 / s;
			return Ct.elements[0] *= o, Ct.elements[1] *= o, Ct.elements[2] *= o, Ct.elements[4] *= l, Ct.elements[5] *= l, Ct.elements[6] *= l, Ct.elements[8] *= h, Ct.elements[9] *= h, Ct.elements[10] *= h, e.setFromRotationMatrix(Ct), n.x = r, n.y = a, n.z = s, this;
		}
		makePerspective(t, e, n, i, r, a, s = 2e3) {
			const o = this.elements, l = 2 * r / (e - t), h = 2 * r / (n - i), c = (e + t) / (e - t), u = (n + i) / (n - i);
			let d, m;
			if (2e3 === s) d = -(a + r) / (a - r), m = -2 * a * r / (a - r);
			else {
				if (2001 !== s) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + s);
				d = -a / (a - r), m = -a * r / (a - r);
			}
			return o[0] = l, o[4] = 0, o[8] = c, o[12] = 0, o[1] = 0, o[5] = h, o[9] = u, o[13] = 0, o[2] = 0, o[6] = 0, o[10] = d, o[14] = m, o[3] = 0, o[7] = 0, o[11] = -1, o[15] = 0, this;
		}
		makeOrthographic(t, e, n, i, r, a, s = 2e3) {
			const o = this.elements, l = 1 / (e - t), h = 1 / (n - i), c = 1 / (a - r), u = (e + t) * l, d = (n + i) * h;
			let m, p;
			if (2e3 === s) m = (a + r) * c, p = -2 * c;
			else {
				if (2001 !== s) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + s);
				m = r * c, p = -1 * c;
			}
			return o[0] = 2 * l, o[4] = 0, o[8] = 0, o[12] = -u, o[1] = 0, o[5] = 2 * h, o[9] = 0, o[13] = -d, o[2] = 0, o[6] = 0, o[10] = p, o[14] = -m, o[3] = 0, o[7] = 0, o[11] = 0, o[15] = 1, this;
		}
		equals(t) {
			const e = this.elements, n = t.elements;
			for (let i = 0; i < 16; i++) if (e[i] !== n[i]) return !1;
			return !0;
		}
		fromArray(t, e = 0) {
			for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
			return this;
		}
		toArray(t = [], e = 0) {
			const n = this.elements;
			return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
		}
	};
	const Tt = new St(), Ct = new zt(), At = new St(0, 0, 0), Pt = new St(1, 1, 1), Nt = new St(), Dt = new St(), Rt = new St(), Ft = new zt(), It = new wt();
	var Vt = class t {
		constructor(e = 0, n = 0, i = 0, r = t.DEFAULT_ORDER) {
			this.isEuler = !0, this._x = e, this._y = n, this._z = i, this._order = r;
		}
		get x() {
			return this._x;
		}
		set x(t) {
			this._x = t, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(t) {
			this._y = t, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(t) {
			this._z = t, this._onChangeCallback();
		}
		get order() {
			return this._order;
		}
		set order(t) {
			this._order = t, this._onChangeCallback();
		}
		set(t, e, n, i = this._order) {
			return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._order);
		}
		copy(t) {
			return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
		}
		setFromRotationMatrix(t, e = this._order, n = !0) {
			const i = t.elements, r = i[0], a = i[4], s = i[8], o = i[1], l = i[5], h = i[9], c = i[2], u = i[6], d = i[10];
			switch (e) {
				case "XYZ":
					this._y = Math.asin(it(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(u, l), this._z = 0);
					break;
				case "YXZ":
					this._x = Math.asin(-it(h, -1, 1)), Math.abs(h) < .9999999 ? (this._y = Math.atan2(s, d), this._z = Math.atan2(o, l)) : (this._y = Math.atan2(-c, r), this._z = 0);
					break;
				case "ZXY":
					this._x = Math.asin(it(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(-c, d), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(o, r));
					break;
				case "ZYX":
					this._y = Math.asin(-it(c, -1, 1)), Math.abs(c) < .9999999 ? (this._x = Math.atan2(u, d), this._z = Math.atan2(o, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
					break;
				case "YZX":
					this._z = Math.asin(it(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-c, r)) : (this._x = 0, this._y = Math.atan2(s, d));
					break;
				case "XZY":
					this._z = Math.asin(-it(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(u, l), this._y = Math.atan2(s, r)) : (this._x = Math.atan2(-h, d), this._y = 0);
					break;
				default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
			}
			return this._order = e, !0 === n && this._onChangeCallback(), this;
		}
		setFromQuaternion(t, e, n) {
			return Ft.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Ft, e, n);
		}
		setFromVector3(t, e = this._order) {
			return this.set(t.x, t.y, t.z, e);
		}
		reorder(t) {
			return It.setFromEuler(this), this.setFromQuaternion(It, t);
		}
		equals(t) {
			return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
		}
		fromArray(t) {
			return this._x = t[0], this._y = t[1], this._z = t[2], void 0 !== t[3] && (this._order = t[3]), this._onChangeCallback(), this;
		}
		toArray(t = [], e = 0) {
			return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
		}
		_onChange(t) {
			return this._onChangeCallback = t, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._order;
		}
	};
	Vt.DEFAULT_ORDER = "XYZ";
	var Ut = class {
		constructor() {
			this.mask = 1;
		}
		set(t) {
			this.mask = 1 << t >>> 0;
		}
		enable(t) {
			this.mask |= 1 << t;
		}
		enableAll() {
			this.mask = -1;
		}
		toggle(t) {
			this.mask ^= 1 << t;
		}
		disable(t) {
			this.mask &= ~(1 << t);
		}
		disableAll() {
			this.mask = 0;
		}
		test(t) {
			return 0 !== (this.mask & t.mask);
		}
		isEnabled(t) {
			return !!(this.mask & 1 << t);
		}
	};
	let Lt = 0;
	const Ot = new St(), Bt = new wt(), Wt = new zt(), jt = new St(), qt = new St(), Ht = new St(), Zt = new wt(), Gt = new St(1, 0, 0), Yt = new St(0, 1, 0), Xt = new St(0, 0, 1), Jt = { type: "added" }, Qt = { type: "removed" }, $t = {
		type: "childadded",
		child: null
	}, Kt = {
		type: "childremoved",
		child: null
	};
	var te = class t extends tt {
		constructor() {
			super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Lt++ }), this.uuid = nt(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = t.DEFAULT_UP.clone();
			const e = new St(), n = new Vt(), i = new wt(), r = new St(1, 1, 1);
			n._onChange(function() {
				i.setFromEuler(n, !1);
			}), i._onChange(function() {
				n.setFromQuaternion(i, void 0, !1);
			}), Object.defineProperties(this, {
				position: {
					configurable: !0,
					enumerable: !0,
					value: e
				},
				rotation: {
					configurable: !0,
					enumerable: !0,
					value: n
				},
				quaternion: {
					configurable: !0,
					enumerable: !0,
					value: i
				},
				scale: {
					configurable: !0,
					enumerable: !0,
					value: r
				},
				modelViewMatrix: { value: new zt() },
				normalMatrix: { value: new st() }
			}), this.matrix = new zt(), this.matrixWorld = new zt(), this.matrixAutoUpdate = t.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ut(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
		}
		onBeforeShadow() {}
		onAfterShadow() {}
		onBeforeRender() {}
		onAfterRender() {}
		applyMatrix4(t) {
			this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
		}
		applyQuaternion(t) {
			return this.quaternion.premultiply(t), this;
		}
		setRotationFromAxisAngle(t, e) {
			this.quaternion.setFromAxisAngle(t, e);
		}
		setRotationFromEuler(t) {
			this.quaternion.setFromEuler(t, !0);
		}
		setRotationFromMatrix(t) {
			this.quaternion.setFromRotationMatrix(t);
		}
		setRotationFromQuaternion(t) {
			this.quaternion.copy(t);
		}
		rotateOnAxis(t, e) {
			return Bt.setFromAxisAngle(t, e), this.quaternion.multiply(Bt), this;
		}
		rotateOnWorldAxis(t, e) {
			return Bt.setFromAxisAngle(t, e), this.quaternion.premultiply(Bt), this;
		}
		rotateX(t) {
			return this.rotateOnAxis(Gt, t);
		}
		rotateY(t) {
			return this.rotateOnAxis(Yt, t);
		}
		rotateZ(t) {
			return this.rotateOnAxis(Xt, t);
		}
		translateOnAxis(t, e) {
			return Ot.copy(t).applyQuaternion(this.quaternion), this.position.add(Ot.multiplyScalar(e)), this;
		}
		translateX(t) {
			return this.translateOnAxis(Gt, t);
		}
		translateY(t) {
			return this.translateOnAxis(Yt, t);
		}
		translateZ(t) {
			return this.translateOnAxis(Xt, t);
		}
		localToWorld(t) {
			return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
		}
		worldToLocal(t) {
			return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Wt.copy(this.matrixWorld).invert());
		}
		lookAt(t, e, n) {
			t.isVector3 ? jt.copy(t) : jt.set(t, e, n);
			const i = this.parent;
			this.updateWorldMatrix(!0, !1), qt.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Wt.lookAt(qt, jt, this.up) : Wt.lookAt(jt, qt, this.up), this.quaternion.setFromRotationMatrix(Wt), i && (Wt.extractRotation(i.matrixWorld), Bt.setFromRotationMatrix(Wt), this.quaternion.premultiply(Bt.invert()));
		}
		add(t) {
			if (arguments.length > 1) {
				for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
				return this;
			}
			return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Jt), $t.child = t, this.dispatchEvent($t), $t.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
		}
		remove(t) {
			if (arguments.length > 1) {
				for (let t = 0; t < arguments.length; t++) this.remove(arguments[t]);
				return this;
			}
			const e = this.children.indexOf(t);
			return -1 !== e && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Qt), Kt.child = t, this.dispatchEvent(Kt), Kt.child = null), this;
		}
		removeFromParent() {
			const t = this.parent;
			return null !== t && t.remove(this), this;
		}
		clear() {
			return this.remove(...this.children);
		}
		attach(t) {
			return this.updateWorldMatrix(!0, !1), Wt.copy(this.matrixWorld).invert(), null !== t.parent && (t.parent.updateWorldMatrix(!0, !1), Wt.multiply(t.parent.matrixWorld)), t.applyMatrix4(Wt), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Jt), $t.child = t, this.dispatchEvent($t), $t.child = null, this;
		}
		getObjectById(t) {
			return this.getObjectByProperty("id", t);
		}
		getObjectByName(t) {
			return this.getObjectByProperty("name", t);
		}
		getObjectByProperty(t, e) {
			if (this[t] === e) return this;
			for (let n = 0, i = this.children.length; n < i; n++) {
				const i = this.children[n].getObjectByProperty(t, e);
				if (void 0 !== i) return i;
			}
		}
		getObjectsByProperty(t, e, n = []) {
			this[t] === e && n.push(this);
			const i = this.children;
			for (let r = 0, a = i.length; r < a; r++) i[r].getObjectsByProperty(t, e, n);
			return n;
		}
		getWorldPosition(t) {
			return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
		}
		getWorldQuaternion(t) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(qt, t, Ht), t;
		}
		getWorldScale(t) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(qt, Zt, t), t;
		}
		getWorldDirection(t) {
			this.updateWorldMatrix(!0, !1);
			const e = this.matrixWorld.elements;
			return t.set(e[8], e[9], e[10]).normalize();
		}
		raycast() {}
		traverse(t) {
			t(this);
			const e = this.children;
			for (let n = 0, i = e.length; n < i; n++) e[n].traverse(t);
		}
		traverseVisible(t) {
			if (!1 === this.visible) return;
			t(this);
			const e = this.children;
			for (let n = 0, i = e.length; n < i; n++) e[n].traverseVisible(t);
		}
		traverseAncestors(t) {
			const e = this.parent;
			null !== e && (t(e), e.traverseAncestors(t));
		}
		updateMatrix() {
			this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
		}
		updateMatrixWorld(t) {
			this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, t = !0);
			const e = this.children;
			for (let n = 0, i = e.length; n < i; n++) {
				const i = e[n];
				!0 !== i.matrixWorldAutoUpdate && !0 !== t || i.updateMatrixWorld(t);
			}
		}
		updateWorldMatrix(t, e) {
			const n = this.parent;
			if (!0 === t && null !== n && !0 === n.matrixWorldAutoUpdate && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), null === this.parent ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), !0 === e) {
				const t = this.children;
				for (let e = 0, n = t.length; e < n; e++) {
					const n = t[e];
					!0 === n.matrixWorldAutoUpdate && n.updateWorldMatrix(!1, !0);
				}
			}
		}
		toJSON(t) {
			const e = void 0 === t || "string" == typeof t, n = {};
			e && (t = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			}, n.metadata = {
				version: 4.6,
				type: "Object",
				generator: "Object3D.toJSON"
			});
			const i = {};
			function r(e, n) {
				return void 0 === e[n.uuid] && (e[n.uuid] = n.toJSON(t)), n.uuid;
			}
			if (i.uuid = this.uuid, i.type = this.type, "" !== this.name && (i.name = this.name), !0 === this.castShadow && (i.castShadow = !0), !0 === this.receiveShadow && (i.receiveShadow = !0), !1 === this.visible && (i.visible = !1), !1 === this.frustumCulled && (i.frustumCulled = !1), 0 !== this.renderOrder && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), !1 === this.matrixAutoUpdate && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), null !== this.instanceColor && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((t) => ({
				boxInitialized: t.boxInitialized,
				boxMin: t.box.min.toArray(),
				boxMax: t.box.max.toArray(),
				sphereInitialized: t.sphereInitialized,
				sphereRadius: t.sphere.radius,
				sphereCenter: t.sphere.center.toArray()
			})), i.maxGeometryCount = this._maxGeometryCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), null !== this.boundingSphere && (i.boundingSphere = {
				center: i.boundingSphere.center.toArray(),
				radius: i.boundingSphere.radius
			}), null !== this.boundingBox && (i.boundingBox = {
				min: i.boundingBox.min.toArray(),
				max: i.boundingBox.max.toArray()
			})), this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && !0 !== this.environment.isRenderTargetTexture && (i.environment = this.environment.toJSON(t).uuid);
			else if (this.isMesh || this.isLine || this.isPoints) {
				i.geometry = r(t.geometries, this.geometry);
				const e = this.geometry.parameters;
				if (void 0 !== e && void 0 !== e.shapes) {
					const n = e.shapes;
					if (Array.isArray(n)) for (let e = 0, i = n.length; e < i; e++) {
						const i = n[e];
						r(t.shapes, i);
					}
					else r(t.shapes, n);
				}
			}
			if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), void 0 !== this.skeleton && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), void 0 !== this.material) if (Array.isArray(this.material)) {
				const e = [];
				for (let n = 0, i = this.material.length; n < i; n++) e.push(r(t.materials, this.material[n]));
				i.material = e;
			} else i.material = r(t.materials, this.material);
			if (this.children.length > 0) {
				i.children = [];
				for (let e = 0; e < this.children.length; e++) i.children.push(this.children[e].toJSON(t).object);
			}
			if (this.animations.length > 0) {
				i.animations = [];
				for (let e = 0; e < this.animations.length; e++) {
					const n = this.animations[e];
					i.animations.push(r(t.animations, n));
				}
			}
			if (e) {
				const e = a(t.geometries), i = a(t.materials), r = a(t.textures), s = a(t.images), o = a(t.shapes), l = a(t.skeletons), h = a(t.animations), c = a(t.nodes);
				e.length > 0 && (n.geometries = e), i.length > 0 && (n.materials = i), r.length > 0 && (n.textures = r), s.length > 0 && (n.images = s), o.length > 0 && (n.shapes = o), l.length > 0 && (n.skeletons = l), h.length > 0 && (n.animations = h), c.length > 0 && (n.nodes = c);
			}
			return n.object = i, n;
			function a(t) {
				const e = [];
				for (const n in t) {
					const i = t[n];
					delete i.metadata, e.push(i);
				}
				return e;
			}
		}
		clone(t) {
			return new this.constructor().copy(this, t);
		}
		copy(t, e = !0) {
			if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), !0 === e) for (let n = 0; n < t.children.length; n++) {
				const e = t.children[n];
				this.add(e.clone());
			}
			return this;
		}
	};
	te.DEFAULT_UP = new St(0, 1, 0), te.DEFAULT_MATRIX_AUTO_UPDATE = !0, te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
	const ee = {
		aliceblue: 15792383,
		antiquewhite: 16444375,
		aqua: 65535,
		aquamarine: 8388564,
		azure: 15794175,
		beige: 16119260,
		bisque: 16770244,
		black: 0,
		blanchedalmond: 16772045,
		blue: 255,
		blueviolet: 9055202,
		brown: 10824234,
		burlywood: 14596231,
		cadetblue: 6266528,
		chartreuse: 8388352,
		chocolate: 13789470,
		coral: 16744272,
		cornflowerblue: 6591981,
		cornsilk: 16775388,
		crimson: 14423100,
		cyan: 65535,
		darkblue: 139,
		darkcyan: 35723,
		darkgoldenrod: 12092939,
		darkgray: 11119017,
		darkgreen: 25600,
		darkgrey: 11119017,
		darkkhaki: 12433259,
		darkmagenta: 9109643,
		darkolivegreen: 5597999,
		darkorange: 16747520,
		darkorchid: 10040012,
		darkred: 9109504,
		darksalmon: 15308410,
		darkseagreen: 9419919,
		darkslateblue: 4734347,
		darkslategray: 3100495,
		darkslategrey: 3100495,
		darkturquoise: 52945,
		darkviolet: 9699539,
		deeppink: 16716947,
		deepskyblue: 49151,
		dimgray: 6908265,
		dimgrey: 6908265,
		dodgerblue: 2003199,
		firebrick: 11674146,
		floralwhite: 16775920,
		forestgreen: 2263842,
		fuchsia: 16711935,
		gainsboro: 14474460,
		ghostwhite: 16316671,
		gold: 16766720,
		goldenrod: 14329120,
		gray: 8421504,
		green: 32768,
		greenyellow: 11403055,
		grey: 8421504,
		honeydew: 15794160,
		hotpink: 16738740,
		indianred: 13458524,
		indigo: 4915330,
		ivory: 16777200,
		khaki: 15787660,
		lavender: 15132410,
		lavenderblush: 16773365,
		lawngreen: 8190976,
		lemonchiffon: 16775885,
		lightblue: 11393254,
		lightcoral: 15761536,
		lightcyan: 14745599,
		lightgoldenrodyellow: 16448210,
		lightgray: 13882323,
		lightgreen: 9498256,
		lightgrey: 13882323,
		lightpink: 16758465,
		lightsalmon: 16752762,
		lightseagreen: 2142890,
		lightskyblue: 8900346,
		lightslategray: 7833753,
		lightslategrey: 7833753,
		lightsteelblue: 11584734,
		lightyellow: 16777184,
		lime: 65280,
		limegreen: 3329330,
		linen: 16445670,
		magenta: 16711935,
		maroon: 8388608,
		mediumaquamarine: 6737322,
		mediumblue: 205,
		mediumorchid: 12211667,
		mediumpurple: 9662683,
		mediumseagreen: 3978097,
		mediumslateblue: 8087790,
		mediumspringgreen: 64154,
		mediumturquoise: 4772300,
		mediumvioletred: 13047173,
		midnightblue: 1644912,
		mintcream: 16121850,
		mistyrose: 16770273,
		moccasin: 16770229,
		navajowhite: 16768685,
		navy: 128,
		oldlace: 16643558,
		olive: 8421376,
		olivedrab: 7048739,
		orange: 16753920,
		orangered: 16729344,
		orchid: 14315734,
		palegoldenrod: 15657130,
		palegreen: 10025880,
		paleturquoise: 11529966,
		palevioletred: 14381203,
		papayawhip: 16773077,
		peachpuff: 16767673,
		peru: 13468991,
		pink: 16761035,
		plum: 14524637,
		powderblue: 11591910,
		purple: 8388736,
		rebeccapurple: 6697881,
		red: 16711680,
		rosybrown: 12357519,
		royalblue: 4286945,
		saddlebrown: 9127187,
		salmon: 16416882,
		sandybrown: 16032864,
		seagreen: 3050327,
		seashell: 16774638,
		sienna: 10506797,
		silver: 12632256,
		skyblue: 8900331,
		slateblue: 6970061,
		slategray: 7372944,
		slategrey: 7372944,
		snow: 16775930,
		springgreen: 65407,
		steelblue: 4620980,
		tan: 13808780,
		teal: 32896,
		thistle: 14204888,
		tomato: 16737095,
		turquoise: 4251856,
		violet: 15631086,
		wheat: 16113331,
		white: 16777215,
		whitesmoke: 16119285,
		yellow: 16776960,
		yellowgreen: 10145074
	}, ne = {
		h: 0,
		s: 0,
		l: 0
	}, ie = {
		h: 0,
		s: 0,
		l: 0
	};
	function re(t, e, n) {
		return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + 6 * (e - t) * n : n < .5 ? e : n < 2 / 3 ? t + 6 * (e - t) * (2 / 3 - n) : t;
	}
	var ae = class {
		constructor(t, e, n) {
			return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
		}
		set(t, e, n) {
			if (void 0 === e && void 0 === n) {
				const e = t;
				e && e.isColor ? this.copy(e) : "number" == typeof e ? this.setHex(e) : "string" == typeof e && this.setStyle(e);
			} else this.setRGB(t, e, n);
			return this;
		}
		setScalar(t) {
			return this.r = t, this.g = t, this.b = t, this;
		}
		setHex(t, e = G) {
			return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (255 & t) / 255, mt.toWorkingColorSpace(this, e), this;
		}
		setRGB(t, e, n, i = mt.workingColorSpace) {
			return this.r = t, this.g = e, this.b = n, mt.toWorkingColorSpace(this, i), this;
		}
		setHSL(t, e, n, i = mt.workingColorSpace) {
			if (t = function(t) {
				return (t % 1 + 1) % 1;
			}(t), e = it(e, 0, 1), n = it(n, 0, 1), 0 === e) this.r = this.g = this.b = n;
			else {
				const i = n <= .5 ? n * (1 + e) : n + e - n * e, r = 2 * n - i;
				this.r = re(r, i, t + 1 / 3), this.g = re(r, i, t), this.b = re(r, i, t - 1 / 3);
			}
			return mt.toWorkingColorSpace(this, i), this;
		}
		setStyle(t, e = G) {
			function n(e) {
				void 0 !== e && parseFloat(e) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
			}
			let i;
			if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
				let r;
				const a = i[1], s = i[2];
				switch (a) {
					case "rgb":
					case "rgba":
						if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
						if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
						break;
					case "hsl":
					case "hsla":
						if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
						break;
					default: console.warn("THREE.Color: Unknown color model " + t);
				}
			} else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
				const n = i[1], r = n.length;
				if (3 === r) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, e);
				if (6 === r) return this.setHex(parseInt(n, 16), e);
				console.warn("THREE.Color: Invalid hex color " + t);
			} else if (t && t.length > 0) return this.setColorName(t, e);
			return this;
		}
		setColorName(t, e = G) {
			const n = ee[t.toLowerCase()];
			return void 0 !== n ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
		}
		clone() {
			return new this.constructor(this.r, this.g, this.b);
		}
		copy(t) {
			return this.r = t.r, this.g = t.g, this.b = t.b, this;
		}
		copySRGBToLinear(t) {
			return this.r = pt(t.r), this.g = pt(t.g), this.b = pt(t.b), this;
		}
		copyLinearToSRGB(t) {
			return this.r = ft(t.r), this.g = ft(t.g), this.b = ft(t.b), this;
		}
		convertSRGBToLinear() {
			return this.copySRGBToLinear(this), this;
		}
		convertLinearToSRGB() {
			return this.copyLinearToSRGB(this), this;
		}
		getHex(t = G) {
			return mt.fromWorkingColorSpace(se.copy(this), t), 65536 * Math.round(it(255 * se.r, 0, 255)) + 256 * Math.round(it(255 * se.g, 0, 255)) + Math.round(it(255 * se.b, 0, 255));
		}
		getHexString(t = G) {
			return ("000000" + this.getHex(t).toString(16)).slice(-6);
		}
		getHSL(t, e = mt.workingColorSpace) {
			mt.fromWorkingColorSpace(se.copy(this), e);
			const n = se.r, i = se.g, r = se.b, a = Math.max(n, i, r), s = Math.min(n, i, r);
			let o, l;
			const h = (s + a) / 2;
			if (s === a) o = 0, l = 0;
			else {
				const t = a - s;
				switch (l = h <= .5 ? t / (a + s) : t / (2 - a - s), a) {
					case n:
						o = (i - r) / t + (i < r ? 6 : 0);
						break;
					case i:
						o = (r - n) / t + 2;
						break;
					case r: o = (n - i) / t + 4;
				}
				o /= 6;
			}
			return t.h = o, t.s = l, t.l = h, t;
		}
		getRGB(t, e = mt.workingColorSpace) {
			return mt.fromWorkingColorSpace(se.copy(this), e), t.r = se.r, t.g = se.g, t.b = se.b, t;
		}
		getStyle(t = G) {
			mt.fromWorkingColorSpace(se.copy(this), t);
			const e = se.r, n = se.g, i = se.b;
			return "srgb" !== t ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(255 * e)},${Math.round(255 * n)},${Math.round(255 * i)})`;
		}
		offsetHSL(t, e, n) {
			return this.getHSL(ne), this.setHSL(ne.h + t, ne.s + e, ne.l + n);
		}
		add(t) {
			return this.r += t.r, this.g += t.g, this.b += t.b, this;
		}
		addColors(t, e) {
			return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
		}
		addScalar(t) {
			return this.r += t, this.g += t, this.b += t, this;
		}
		sub(t) {
			return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
		}
		multiply(t) {
			return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
		}
		multiplyScalar(t) {
			return this.r *= t, this.g *= t, this.b *= t, this;
		}
		lerp(t, e) {
			return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
		}
		lerpColors(t, e, n) {
			return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
		}
		lerpHSL(t, e) {
			this.getHSL(ne), t.getHSL(ie);
			const n = rt(ne.h, ie.h, e), i = rt(ne.s, ie.s, e), r = rt(ne.l, ie.l, e);
			return this.setHSL(n, i, r), this;
		}
		setFromVector3(t) {
			return this.r = t.x, this.g = t.y, this.b = t.z, this;
		}
		applyMatrix3(t) {
			const e = this.r, n = this.g, i = this.b, r = t.elements;
			return this.r = r[0] * e + r[3] * n + r[6] * i, this.g = r[1] * e + r[4] * n + r[7] * i, this.b = r[2] * e + r[5] * n + r[8] * i, this;
		}
		equals(t) {
			return t.r === this.r && t.g === this.g && t.b === this.b;
		}
		fromArray(t, e = 0) {
			return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
		}
		toArray(t = [], e = 0) {
			return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
		}
		fromBufferAttribute(t, e) {
			return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
		}
		toJSON() {
			return this.getHex();
		}
		*[Symbol.iterator]() {
			yield this.r, yield this.g, yield this.b;
		}
	};
	const se = new ae();
	function oe(t) {
		const e = {};
		for (const n in t) {
			e[n] = {};
			for (const i in t[n]) {
				const r = t[n][i];
				r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[n][i] = null) : e[n][i] = r.clone() : Array.isArray(r) ? e[n][i] = r.slice() : e[n][i] = r;
			}
		}
		return e;
	}
	function le(t) {
		const e = {};
		for (let n = 0; n < t.length; n++) {
			const i = oe(t[n]);
			for (const t in i) e[t] = i[t];
		}
		return e;
	}
	ae.NAMES = ee;
	const he = "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}", ce = "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}", ue = {
		common: {
			diffuse: { value: new ae(16777215) },
			opacity: { value: 1 },
			map: { value: null },
			mapTransform: { value: new st() },
			alphaMap: { value: null },
			alphaMapTransform: { value: new st() },
			alphaTest: { value: 0 }
		},
		specularmap: {
			specularMap: { value: null },
			specularMapTransform: { value: new st() }
		},
		envmap: {
			envMap: { value: null },
			envMapRotation: { value: new st() },
			flipEnvMap: { value: -1 },
			reflectivity: { value: 1 },
			ior: { value: 1.5 },
			refractionRatio: { value: .98 }
		},
		aomap: {
			aoMap: { value: null },
			aoMapIntensity: { value: 1 },
			aoMapTransform: { value: new st() }
		},
		lightmap: {
			lightMap: { value: null },
			lightMapIntensity: { value: 1 },
			lightMapTransform: { value: new st() }
		},
		bumpmap: {
			bumpMap: { value: null },
			bumpMapTransform: { value: new st() },
			bumpScale: { value: 1 }
		},
		normalmap: {
			normalMap: { value: null },
			normalMapTransform: { value: new st() },
			normalScale: { value: new at(1, 1) }
		},
		displacementmap: {
			displacementMap: { value: null },
			displacementMapTransform: { value: new st() },
			displacementScale: { value: 1 },
			displacementBias: { value: 0 }
		},
		emissivemap: {
			emissiveMap: { value: null },
			emissiveMapTransform: { value: new st() }
		},
		metalnessmap: {
			metalnessMap: { value: null },
			metalnessMapTransform: { value: new st() }
		},
		roughnessmap: {
			roughnessMap: { value: null },
			roughnessMapTransform: { value: new st() }
		},
		gradientmap: { gradientMap: { value: null } },
		fog: {
			fogDensity: { value: 25e-5 },
			fogNear: { value: 1 },
			fogFar: { value: 2e3 },
			fogColor: { value: new ae(16777215) }
		},
		lights: {
			ambientLightColor: { value: [] },
			lightProbe: { value: [] },
			directionalLights: {
				value: [],
				properties: {
					direction: {},
					color: {}
				}
			},
			directionalLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			directionalShadowMap: { value: [] },
			directionalShadowMatrix: { value: [] },
			spotLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					direction: {},
					distance: {},
					coneCos: {},
					penumbraCos: {},
					decay: {}
				}
			},
			spotLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			spotLightMap: { value: [] },
			spotShadowMap: { value: [] },
			spotLightMatrix: { value: [] },
			pointLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					decay: {},
					distance: {}
				}
			},
			pointLightShadows: {
				value: [],
				properties: {
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {},
					shadowCameraNear: {},
					shadowCameraFar: {}
				}
			},
			pointShadowMap: { value: [] },
			pointShadowMatrix: { value: [] },
			hemisphereLights: {
				value: [],
				properties: {
					direction: {},
					skyColor: {},
					groundColor: {}
				}
			},
			rectAreaLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					width: {},
					height: {}
				}
			},
			ltc_1: { value: null },
			ltc_2: { value: null }
		},
		points: {
			diffuse: { value: new ae(16777215) },
			opacity: { value: 1 },
			size: { value: 1 },
			scale: { value: 1 },
			map: { value: null },
			alphaMap: { value: null },
			alphaMapTransform: { value: new st() },
			alphaTest: { value: 0 },
			uvTransform: { value: new st() }
		},
		sprite: {
			diffuse: { value: new ae(16777215) },
			opacity: { value: 1 },
			center: { value: new at(.5, .5) },
			rotation: { value: 0 },
			map: { value: null },
			mapTransform: { value: new st() },
			alphaMap: { value: null },
			alphaMapTransform: { value: new st() },
			alphaTest: { value: 0 }
		}
	}, de = {
		basic: {
			uniforms: le([
				ue.common,
				ue.specularmap,
				ue.envmap,
				ue.aomap,
				ue.lightmap,
				ue.fog
			]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		lambert: {
			uniforms: le([
				ue.common,
				ue.specularmap,
				ue.envmap,
				ue.aomap,
				ue.lightmap,
				ue.emissivemap,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				ue.fog,
				ue.lights,
				{ emissive: { value: new ae(0) } }
			]),
			vertexShader: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		phong: {
			uniforms: le([
				ue.common,
				ue.specularmap,
				ue.envmap,
				ue.aomap,
				ue.lightmap,
				ue.emissivemap,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				ue.fog,
				ue.lights,
				{
					emissive: { value: new ae(0) },
					specular: { value: new ae(1118481) },
					shininess: { value: 30 }
				}
			]),
			vertexShader: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		standard: {
			uniforms: le([
				ue.common,
				ue.envmap,
				ue.aomap,
				ue.lightmap,
				ue.emissivemap,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				ue.roughnessmap,
				ue.metalnessmap,
				ue.fog,
				ue.lights,
				{
					emissive: { value: new ae(0) },
					roughness: { value: 1 },
					metalness: { value: 0 },
					envMapIntensity: { value: 1 }
				}
			]),
			vertexShader: he,
			fragmentShader: ce
		},
		toon: {
			uniforms: le([
				ue.common,
				ue.aomap,
				ue.lightmap,
				ue.emissivemap,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				ue.gradientmap,
				ue.fog,
				ue.lights,
				{ emissive: { value: new ae(0) } }
			]),
			vertexShader: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		matcap: {
			uniforms: le([
				ue.common,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				ue.fog,
				{ matcap: { value: null } }
			]),
			vertexShader: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
			fragmentShader: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}"
		},
		points: {
			uniforms: le([ue.points, ue.fog]),
			vertexShader: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}"
		},
		dashed: {
			uniforms: le([
				ue.common,
				ue.fog,
				{
					scale: { value: 1 },
					dashSize: { value: 1 },
					totalSize: { value: 2 }
				}
			]),
			vertexShader: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}"
		},
		depth: {
			uniforms: le([ue.common, ue.displacementmap]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
			fragmentShader: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#endif\n}"
		},
		normal: {
			uniforms: le([
				ue.common,
				ue.bumpmap,
				ue.normalmap,
				ue.displacementmap,
				{ opacity: { value: 1 } }
			]),
			vertexShader: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
			fragmentShader: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}"
		},
		sprite: {
			uniforms: le([ue.sprite, ue.fog]),
			vertexShader: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n	vec2 scale;\n	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
		},
		background: {
			uniforms: {
				uvTransform: { value: new st() },
				t2D: { value: null },
				backgroundIntensity: { value: 1 }
			},
			vertexShader: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
			fragmentShader: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		backgroundCube: {
			uniforms: {
				envMap: { value: null },
				flipEnvMap: { value: -1 },
				backgroundBlurriness: { value: 0 },
				backgroundIntensity: { value: 1 },
				backgroundRotation: { value: new st() }
			},
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
			fragmentShader: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		cube: {
			uniforms: {
				tCube: { value: null },
				tFlip: { value: -1 },
				opacity: { value: 1 }
			},
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
			fragmentShader: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		equirect: {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
			fragmentShader: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}"
		},
		distanceRGBA: {
			uniforms: le([
				ue.common,
				ue.displacementmap,
				{
					referencePosition: { value: new St() },
					nearDistance: { value: 1 },
					farDistance: { value: 1e3 }
				}
			]),
			vertexShader: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
			fragmentShader: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}"
		},
		shadow: {
			uniforms: le([
				ue.lights,
				ue.fog,
				{
					color: { value: new ae(0) },
					opacity: { value: 1 }
				}
			]),
			vertexShader: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
			fragmentShader: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
		}
	};
	de.physical = {
		uniforms: le([de.standard.uniforms, {
			clearcoat: { value: 0 },
			clearcoatMap: { value: null },
			clearcoatMapTransform: { value: new st() },
			clearcoatNormalMap: { value: null },
			clearcoatNormalMapTransform: { value: new st() },
			clearcoatNormalScale: { value: new at(1, 1) },
			clearcoatRoughness: { value: 0 },
			clearcoatRoughnessMap: { value: null },
			clearcoatRoughnessMapTransform: { value: new st() },
			dispersion: { value: 0 },
			iridescence: { value: 0 },
			iridescenceMap: { value: null },
			iridescenceMapTransform: { value: new st() },
			iridescenceIOR: { value: 1.3 },
			iridescenceThicknessMinimum: { value: 100 },
			iridescenceThicknessMaximum: { value: 400 },
			iridescenceThicknessMap: { value: null },
			iridescenceThicknessMapTransform: { value: new st() },
			sheen: { value: 0 },
			sheenColor: { value: new ae(0) },
			sheenColorMap: { value: null },
			sheenColorMapTransform: { value: new st() },
			sheenRoughness: { value: 1 },
			sheenRoughnessMap: { value: null },
			sheenRoughnessMapTransform: { value: new st() },
			transmission: { value: 0 },
			transmissionMap: { value: null },
			transmissionMapTransform: { value: new st() },
			transmissionSamplerSize: { value: new at() },
			transmissionSamplerMap: { value: null },
			thickness: { value: 0 },
			thicknessMap: { value: null },
			thicknessMapTransform: { value: new st() },
			attenuationDistance: { value: 0 },
			attenuationColor: { value: new ae(0) },
			specularColor: { value: new ae(1, 1, 1) },
			specularColorMap: { value: null },
			specularColorMapTransform: { value: new st() },
			specularIntensity: { value: 1 },
			specularIntensityMap: { value: null },
			specularIntensityMapTransform: { value: new st() },
			anisotropyVector: { value: new at() },
			anisotropyMap: { value: null },
			anisotropyMapTransform: { value: new st() }
		}]),
		vertexShader: he,
		fragmentShader: ce
	}, new class extends Mt {
		constructor(t, e, n, i, r, a, s, o, l, h) {
			if (1026 !== (h = void 0 !== h ? h : 1026) && 1027 !== h) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
			void 0 === n && 1026 === h && (n = 1014), void 0 === n && 1027 === h && (n = 1020), super(null, i, r, a, s, o, h, n, l), this.isDepthTexture = !0, this.image = {
				width: t,
				height: e
			}, this.magFilter = void 0 !== s ? s : 1003, this.minFilter = void 0 !== o ? o : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
		}
		copy(t) {
			return super.copy(t), this.compareFunction = t.compareFunction, this;
		}
		toJSON(t) {
			const e = super.toJSON(t);
			return null !== this.compareFunction && (e.compareFunction = this.compareFunction), e;
		}
	}(1, 1).compareFunction = 515;
	function me(t, e, n, i, r) {
		let a, s;
		if (r === function(t, e, n, i) {
			let r = 0;
			for (let a = e, s = n - i; a < n; a += i) r += (t[s] - t[a]) * (t[a + 1] + t[s + 1]), s = a;
			return r;
		}(t, e, n, i) > 0) for (a = e; a < n; a += i) s = Re(a, t[a], t[a + 1], s);
		else for (a = n - i; a >= e; a -= i) s = Re(a, t[a], t[a + 1], s);
		return s && Te(s, s.next) && (Fe(s), s = s.next), s;
	}
	function pe(t, e) {
		if (!t) return t;
		e || (e = t);
		let n, i = t;
		do
			if (n = !1, i.steiner || !Te(i, i.next) && 0 !== ze(i.prev, i, i.next)) i = i.next;
			else {
				if (Fe(i), i = e = i.prev, i === i.next) break;
				n = !0;
			}
		while (n || i !== e);
		return e;
	}
	function fe(t, e, n, i, r, a, s) {
		if (!t) return;
		!s && a && function(t, e, n, i) {
			let r = t;
			do
				0 === r.z && (r.z = we(r.x, r.y, e, n, i)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next;
			while (r !== t);
			r.prevZ.nextZ = null, r.prevZ = null, function(t) {
				let e, n, i, r, a, s, o, l, h = 1;
				do {
					for (n = t, t = null, a = null, s = 0; n;) {
						for (s++, i = n, o = 0, e = 0; e < h && (o++, i = i.nextZ, i); e++);
						for (l = h; o > 0 || l > 0 && i;) 0 !== o && (0 === l || !i || n.z <= i.z) ? (r = n, n = n.nextZ, o--) : (r = i, i = i.nextZ, l--), a ? a.nextZ = r : t = r, r.prevZ = a, a = r;
						n = i;
					}
					a.nextZ = null, h *= 2;
				} while (s > 1);
			}(r);
		}(t, i, r, a);
		let o, l, h = t;
		for (; t.prev !== t.next;) if (o = t.prev, l = t.next, a ? ge(t, i, r, a) : _e(t)) e.push(o.i / n | 0), e.push(t.i / n | 0), e.push(l.i / n | 0), Fe(t), t = l.next, h = l.next;
		else if ((t = l) === h) {
			s ? 1 === s ? fe(t = xe(pe(t), e, n), e, n, i, r, a, 2) : 2 === s && ve(t, e, n, i, r, a) : fe(pe(t), e, n, i, r, a, 1);
			break;
		}
	}
	function _e(t) {
		const e = t.prev, n = t, i = t.next;
		if (ze(e, n, i) >= 0) return !1;
		const r = e.x, a = n.x, s = i.x, o = e.y, l = n.y, h = i.y, c = r < a ? r < s ? r : s : a < s ? a : s, u = o < l ? o < h ? o : h : l < h ? l : h, d = r > a ? r > s ? r : s : a > s ? a : s, m = o > l ? o > h ? o : h : l > h ? l : h;
		let p = i.next;
		for (; p !== e;) {
			if (p.x >= c && p.x <= d && p.y >= u && p.y <= m && Ee(r, o, a, l, s, h, p.x, p.y) && ze(p.prev, p, p.next) >= 0) return !1;
			p = p.next;
		}
		return !0;
	}
	function ge(t, e, n, i) {
		const r = t.prev, a = t, s = t.next;
		if (ze(r, a, s) >= 0) return !1;
		const o = r.x, l = a.x, h = s.x, c = r.y, u = a.y, d = s.y, m = o < l ? o < h ? o : h : l < h ? l : h, p = c < u ? c < d ? c : d : u < d ? u : d, f = o > l ? o > h ? o : h : l > h ? l : h, _ = c > u ? c > d ? c : d : u > d ? u : d, g = we(m, p, e, n, i), x = we(f, _, e, n, i);
		let v = t.prevZ, y = t.nextZ;
		for (; v && v.z >= g && y && y.z <= x;) {
			if (v.x >= m && v.x <= f && v.y >= p && v.y <= _ && v !== r && v !== s && Ee(o, c, l, u, h, d, v.x, v.y) && ze(v.prev, v, v.next) >= 0) return !1;
			if (v = v.prevZ, y.x >= m && y.x <= f && y.y >= p && y.y <= _ && y !== r && y !== s && Ee(o, c, l, u, h, d, y.x, y.y) && ze(y.prev, y, y.next) >= 0) return !1;
			y = y.nextZ;
		}
		for (; v && v.z >= g;) {
			if (v.x >= m && v.x <= f && v.y >= p && v.y <= _ && v !== r && v !== s && Ee(o, c, l, u, h, d, v.x, v.y) && ze(v.prev, v, v.next) >= 0) return !1;
			v = v.prevZ;
		}
		for (; y && y.z <= x;) {
			if (y.x >= m && y.x <= f && y.y >= p && y.y <= _ && y !== r && y !== s && Ee(o, c, l, u, h, d, y.x, y.y) && ze(y.prev, y, y.next) >= 0) return !1;
			y = y.nextZ;
		}
		return !0;
	}
	function xe(t, e, n) {
		let i = t;
		do {
			const r = i.prev, a = i.next.next;
			!Te(r, a) && Ce(r, i, i.next, a) && Ne(r, a) && Ne(a, r) && (e.push(r.i / n | 0), e.push(i.i / n | 0), e.push(a.i / n | 0), Fe(i), Fe(i.next), i = t = a), i = i.next;
		} while (i !== t);
		return pe(i);
	}
	function ve(t, e, n, i, r, a) {
		let s = t;
		do {
			let t = s.next.next;
			for (; t !== s.prev;) {
				if (s.i !== t.i && ke(s, t)) {
					let o = De(s, t);
					s = pe(s, s.next), o = pe(o, o.next), fe(s, e, n, i, r, a, 0), fe(o, e, n, i, r, a, 0);
					return;
				}
				t = t.next;
			}
			s = s.next;
		} while (s !== t);
	}
	function ye(t, e) {
		return t.x - e.x;
	}
	function be(t, e) {
		const n = function(t, e) {
			let n, i = e, r = -1 / 0;
			const a = t.x, s = t.y;
			do {
				if (s <= i.y && s >= i.next.y && i.next.y !== i.y) {
					const t = i.x + (s - i.y) * (i.next.x - i.x) / (i.next.y - i.y);
					if (t <= a && t > r && (r = t, n = i.x < i.next.x ? i : i.next, t === a)) return n;
				}
				i = i.next;
			} while (i !== e);
			if (!n) return null;
			const o = n, l = n.x, h = n.y;
			let c, u = 1 / 0;
			i = n;
			do
				a >= i.x && i.x >= l && a !== i.x && Ee(s < h ? a : r, s, l, h, s < h ? r : a, s, i.x, i.y) && (c = Math.abs(s - i.y) / (a - i.x), Ne(i, t) && (c < u || c === u && (i.x > n.x || i.x === n.x && Me(n, i))) && (n = i, u = c)), i = i.next;
			while (i !== o);
			return n;
		}(t, e);
		if (!n) return e;
		const i = De(n, t);
		return pe(i, i.next), pe(n, n.next);
	}
	function Me(t, e) {
		return ze(t.prev, t, e.prev) < 0 && ze(e.next, t, t.next) < 0;
	}
	function we(t, e, n, i, r) {
		return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - n) * r | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e = (e - i) * r | 0) | e << 8)) | e << 4)) | e << 2)) | e << 1)) << 1;
	}
	function Se(t) {
		let e = t, n = t;
		do
			(e.x < n.x || e.x === n.x && e.y < n.y) && (n = e), e = e.next;
		while (e !== t);
		return n;
	}
	function Ee(t, e, n, i, r, a, s, o) {
		return (r - s) * (e - o) >= (t - s) * (a - o) && (t - s) * (i - o) >= (n - s) * (e - o) && (n - s) * (a - o) >= (r - s) * (i - o);
	}
	function ke(t, e) {
		return t.next.i !== e.i && t.prev.i !== e.i && !function(t, e) {
			let n = t;
			do {
				if (n.i !== t.i && n.next.i !== t.i && n.i !== e.i && n.next.i !== e.i && Ce(n, n.next, t, e)) return !0;
				n = n.next;
			} while (n !== t);
			return !1;
		}(t, e) && (Ne(t, e) && Ne(e, t) && function(t, e) {
			let n = t, i = !1;
			const r = (t.x + e.x) / 2, a = (t.y + e.y) / 2;
			do
				n.y > a != n.next.y > a && n.next.y !== n.y && r < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (i = !i), n = n.next;
			while (n !== t);
			return i;
		}(t, e) && (ze(t.prev, t, e.prev) || ze(t, e.prev, e)) || Te(t, e) && ze(t.prev, t, t.next) > 0 && ze(e.prev, e, e.next) > 0);
	}
	function ze(t, e, n) {
		return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
	}
	function Te(t, e) {
		return t.x === e.x && t.y === e.y;
	}
	function Ce(t, e, n, i) {
		const r = Pe(ze(t, e, n)), a = Pe(ze(t, e, i)), s = Pe(ze(n, i, t)), o = Pe(ze(n, i, e));
		return r !== a && s !== o || !(0 !== r || !Ae(t, n, e)) || !(0 !== a || !Ae(t, i, e)) || !(0 !== s || !Ae(n, t, i)) || !(0 !== o || !Ae(n, e, i));
	}
	function Ae(t, e, n) {
		return e.x <= Math.max(t.x, n.x) && e.x >= Math.min(t.x, n.x) && e.y <= Math.max(t.y, n.y) && e.y >= Math.min(t.y, n.y);
	}
	function Pe(t) {
		return t > 0 ? 1 : t < 0 ? -1 : 0;
	}
	function Ne(t, e) {
		return ze(t.prev, t, t.next) < 0 ? ze(t, e, t.next) >= 0 && ze(t, t.prev, e) >= 0 : ze(t, e, t.prev) < 0 || ze(t, t.next, e) < 0;
	}
	function De(t, e) {
		const n = new Ie(t.i, t.x, t.y), i = new Ie(e.i, e.x, e.y), r = t.next, a = e.prev;
		return t.next = e, e.prev = t, n.next = r, r.prev = n, i.next = n, n.prev = i, a.next = i, i.prev = a, i;
	}
	function Re(t, e, n, i) {
		const r = new Ie(t, e, n);
		return i ? (r.next = i.next, r.prev = i, i.next.prev = r, i.next = r) : (r.prev = r, r.next = r), r;
	}
	function Fe(t) {
		t.next.prev = t.prev, t.prev.next = t.next, t.prevZ && (t.prevZ.nextZ = t.nextZ), t.nextZ && (t.nextZ.prevZ = t.prevZ);
	}
	function Ie(t, e, n) {
		this.i = t, this.x = e, this.y = n, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
	}
	var Ve = class t {
		static area(t) {
			const e = t.length;
			let n = 0;
			for (let i = e - 1, r = 0; r < e; i = r++) n += t[i].x * t[r].y - t[r].x * t[i].y;
			return .5 * n;
		}
		static isClockWise(e) {
			return t.area(e) < 0;
		}
		static triangulateShape(t, e) {
			const n = [], i = [], r = [];
			Ue(t), Le(n, t);
			let a = t.length;
			e.forEach(Ue);
			for (let o = 0; o < e.length; o++) i.push(a), a += e[o].length, Le(n, e[o]);
			const s = function(t, e, n = 2) {
				const i = e && e.length, r = i ? e[0] * n : t.length;
				let a = me(t, 0, r, n, !0);
				const s = [];
				if (!a || a.next === a.prev) return s;
				let o, l, h, c, u, d, m;
				if (i && (a = function(t, e, n, i) {
					const r = [];
					let a, s, o, l, h;
					for (a = 0, s = e.length; a < s; a++) o = e[a] * i, l = a < s - 1 ? e[a + 1] * i : t.length, h = me(t, o, l, i, !1), h === h.next && (h.steiner = !0), r.push(Se(h));
					for (r.sort(ye), a = 0; a < r.length; a++) n = be(r[a], n);
					return n;
				}(t, e, a, n)), t.length > 80 * n) {
					o = h = t[0], l = c = t[1];
					for (let e = n; e < r; e += n) u = t[e], d = t[e + 1], u < o && (o = u), d < l && (l = d), u > h && (h = u), d > c && (c = d);
					m = Math.max(h - o, c - l), m = 0 !== m ? 32767 / m : 0;
				}
				return fe(a, s, n, o, l, m, 0), s;
			}(n, i);
			for (let o = 0; o < s.length; o += 3) r.push(s.slice(o, o + 3));
			return r;
		}
	};
	function Ue(t) {
		const e = t.length;
		e > 2 && t[e - 1].equals(t[0]) && t.pop();
	}
	function Le(t, e) {
		for (let n = 0; n < e.length; n++) t.push(e[n].x), t.push(e[n].y);
	}
	function Oe(t, e, n) {
		return !t || !n && t.constructor === e ? t : "number" == typeof e.BYTES_PER_ELEMENT ? new e(t) : Array.prototype.slice.call(t);
	}
	var Be = class {
		constructor(t, e, n, i) {
			this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = void 0 !== i ? i : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
		}
		evaluate(t) {
			const e = this.parameterPositions;
			let n = this._cachedIndex, i = e[n], r = e[n - 1];
			t: {
				e: {
					let a;
					n: {
						i: if (!(t < i)) {
							for (let a = n + 2;;) {
								if (void 0 === i) {
									if (t < r) break i;
									return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
								}
								if (n === a) break;
								if (r = i, i = e[++n], t < i) break e;
							}
							a = e.length;
							break n;
						}
						if (!(t >= r)) {
							const s = e[1];
							t < s && (n = 2, r = s);
							for (let a = n - 2;;) {
								if (void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
								if (n === a) break;
								if (i = r, r = e[--n - 1], t >= r) break e;
							}
							a = n, n = 0;
							break n;
						}
						break t;
					}
					for (; n < a;) {
						const i = n + a >>> 1;
						t < e[i] ? a = i : n = i + 1;
					}
					if (i = e[n], r = e[n - 1], void 0 === r) return this._cachedIndex = 0, this.copySampleValue_(0);
					if (void 0 === i) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
				}
				this._cachedIndex = n, this.intervalChanged_(n, r, i);
			}
			return this.interpolate_(n, r, t, i);
		}
		getSettings_() {
			return this.settings || this.DefaultSettings_;
		}
		copySampleValue_(t) {
			const e = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = t * i;
			for (let a = 0; a !== i; ++a) e[a] = n[r + a];
			return e;
		}
		interpolate_() {
			throw new Error("call to abstract method");
		}
		intervalChanged_() {}
	}, We = class extends Be {
		constructor(t, e, n, i) {
			super(t, e, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
				endingStart: 2400,
				endingEnd: 2400
			};
		}
		intervalChanged_(t, e, n) {
			const i = this.parameterPositions;
			let r = t - 2, a = t + 1, s = i[r], o = i[a];
			if (void 0 === s) switch (this.getSettings_().endingStart) {
				case 2401:
					r = t, s = 2 * e - n;
					break;
				case 2402:
					r = i.length - 2, s = e + i[r] - i[r + 1];
					break;
				default: r = t, s = n;
			}
			if (void 0 === o) switch (this.getSettings_().endingEnd) {
				case 2401:
					a = t, o = 2 * n - e;
					break;
				case 2402:
					a = 1, o = n + i[1] - i[0];
					break;
				default: a = t - 1, o = e;
			}
			const l = .5 * (n - e), h = this.valueSize;
			this._weightPrev = l / (e - s), this._weightNext = l / (o - n), this._offsetPrev = r * h, this._offsetNext = a * h;
		}
		interpolate_(t, e, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = t * s, l = o - s, h = this._offsetPrev, c = this._offsetNext, u = this._weightPrev, d = this._weightNext, m = (n - e) / (i - e), p = m * m, f = p * m, _ = -u * f + 2 * u * p - u * m, g = (1 + u) * f + (-1.5 - 2 * u) * p + (-.5 + u) * m + 1, x = (-1 - d) * f + (1.5 + d) * p + .5 * m, v = d * f - d * p;
			for (let y = 0; y !== s; ++y) r[y] = _ * a[h + y] + g * a[l + y] + x * a[o + y] + v * a[c + y];
			return r;
		}
	}, je = class extends Be {
		constructor(t, e, n, i) {
			super(t, e, n, i);
		}
		interpolate_(t, e, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = t * s, l = o - s, h = (n - e) / (i - e), c = 1 - h;
			for (let u = 0; u !== s; ++u) r[u] = a[l + u] * c + a[o + u] * h;
			return r;
		}
	}, qe = class extends Be {
		constructor(t, e, n, i) {
			super(t, e, n, i);
		}
		interpolate_(t) {
			return this.copySampleValue_(t - 1);
		}
	}, He = class {
		constructor(t, e, n, i) {
			if (void 0 === t) throw new Error("THREE.KeyframeTrack: track name is undefined");
			if (void 0 === e || 0 === e.length) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
			this.name = t, this.times = Oe(e, this.TimeBufferType), this.values = Oe(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
		}
		static toJSON(t) {
			const e = t.constructor;
			let n;
			if (e.toJSON !== this.toJSON) n = e.toJSON(t);
			else {
				n = {
					name: t.name,
					times: Oe(t.times, Array),
					values: Oe(t.values, Array)
				};
				const e = t.getInterpolation();
				e !== t.DefaultInterpolation && (n.interpolation = e);
			}
			return n.type = t.ValueTypeName, n;
		}
		InterpolantFactoryMethodDiscrete(t) {
			return new qe(this.times, this.values, this.getValueSize(), t);
		}
		InterpolantFactoryMethodLinear(t) {
			return new je(this.times, this.values, this.getValueSize(), t);
		}
		InterpolantFactoryMethodSmooth(t) {
			return new We(this.times, this.values, this.getValueSize(), t);
		}
		setInterpolation(t) {
			let e;
			switch (t) {
				case q:
					e = this.InterpolantFactoryMethodDiscrete;
					break;
				case H:
					e = this.InterpolantFactoryMethodLinear;
					break;
				case Z: e = this.InterpolantFactoryMethodSmooth;
			}
			if (void 0 === e) {
				const e = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
				if (void 0 === this.createInterpolant) {
					if (t === this.DefaultInterpolation) throw new Error(e);
					this.setInterpolation(this.DefaultInterpolation);
				}
				return console.warn("THREE.KeyframeTrack:", e), this;
			}
			return this.createInterpolant = e, this;
		}
		getInterpolation() {
			switch (this.createInterpolant) {
				case this.InterpolantFactoryMethodDiscrete: return q;
				case this.InterpolantFactoryMethodLinear: return H;
				case this.InterpolantFactoryMethodSmooth: return Z;
			}
		}
		getValueSize() {
			return this.values.length / this.times.length;
		}
		shift(t) {
			if (0 !== t) {
				const e = this.times;
				for (let n = 0, i = e.length; n !== i; ++n) e[n] += t;
			}
			return this;
		}
		scale(t) {
			if (1 !== t) {
				const e = this.times;
				for (let n = 0, i = e.length; n !== i; ++n) e[n] *= t;
			}
			return this;
		}
		trim(t, e) {
			const n = this.times, i = n.length;
			let r = 0, a = i - 1;
			for (; r !== i && n[r] < t;) ++r;
			for (; -1 !== a && n[a] > e;) --a;
			if (++a, 0 !== r || a !== i) {
				r >= a && (a = Math.max(a, 1), r = a - 1);
				const t = this.getValueSize();
				this.times = n.slice(r, a), this.values = this.values.slice(r * t, a * t);
			}
			return this;
		}
		validate() {
			let t = !0;
			const e = this.getValueSize();
			e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1);
			const n = this.times, i = this.values, r = n.length;
			0 === r && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
			let a = null;
			for (let o = 0; o !== r; o++) {
				const e = n[o];
				if ("number" == typeof e && isNaN(e)) {
					console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, e), t = !1;
					break;
				}
				if (null !== a && a > e) {
					console.error("THREE.KeyframeTrack: Out of order keys.", this, o, e, a), t = !1;
					break;
				}
				a = e;
			}
			if (void 0 !== i && (s = i, ArrayBuffer.isView(s) && !(s instanceof DataView))) for (let o = 0, l = i.length; o !== l; ++o) {
				const e = i[o];
				if (isNaN(e)) {
					console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, e), t = !1;
					break;
				}
			}
			var s;
			return t;
		}
		optimize() {
			const t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === Z, r = t.length - 1;
			let a = 1;
			for (let s = 1; s < r; ++s) {
				let r = !1;
				const o = t[s];
				if (o !== t[s + 1] && (1 !== s || o !== t[0])) if (i) r = !0;
				else {
					const t = s * n, i = t - n, a = t + n;
					for (let s = 0; s !== n; ++s) {
						const n = e[t + s];
						if (n !== e[i + s] || n !== e[a + s]) {
							r = !0;
							break;
						}
					}
				}
				if (r) {
					if (s !== a) {
						t[a] = t[s];
						const i = s * n, r = a * n;
						for (let t = 0; t !== n; ++t) e[r + t] = e[i + t];
					}
					++a;
				}
			}
			if (r > 0) {
				t[a] = t[r];
				for (let t = r * n, i = a * n, s = 0; s !== n; ++s) e[i + s] = e[t + s];
				++a;
			}
			return a !== t.length ? (this.times = t.slice(0, a), this.values = e.slice(0, a * n)) : (this.times = t, this.values = e), this;
		}
		clone() {
			const t = this.times.slice(), e = this.values.slice(), n = new this.constructor(this.name, t, e);
			return n.createInterpolant = this.createInterpolant, n;
		}
	};
	He.prototype.TimeBufferType = Float32Array, He.prototype.ValueBufferType = Float32Array, He.prototype.DefaultInterpolation = H;
	var Ze = class extends He {};
	Ze.prototype.ValueTypeName = "bool", Ze.prototype.ValueBufferType = Array, Ze.prototype.DefaultInterpolation = q, Ze.prototype.InterpolantFactoryMethodLinear = void 0, Ze.prototype.InterpolantFactoryMethodSmooth = void 0, class extends He {}.prototype.ValueTypeName = "color", class extends He {}.prototype.ValueTypeName = "number";
	var Ge = class extends Be {
		constructor(t, e, n, i) {
			super(t, e, n, i);
		}
		interpolate_(t, e, n, i) {
			const r = this.resultBuffer, a = this.sampleValues, s = this.valueSize, o = (n - e) / (i - e);
			let l = t * s;
			for (let h = l + s; l !== h; l += 4) wt.slerpFlat(r, 0, a, l - s, a, l, o);
			return r;
		}
	}, Ye = class extends He {
		InterpolantFactoryMethodLinear(t) {
			return new Ge(this.times, this.values, this.getValueSize(), t);
		}
	};
	Ye.prototype.ValueTypeName = "quaternion", Ye.prototype.DefaultInterpolation = H, Ye.prototype.InterpolantFactoryMethodSmooth = void 0;
	var Xe = class extends He {};
	Xe.prototype.ValueTypeName = "string", Xe.prototype.ValueBufferType = Array, Xe.prototype.DefaultInterpolation = q, Xe.prototype.InterpolantFactoryMethodLinear = void 0, Xe.prototype.InterpolantFactoryMethodSmooth = void 0, class extends He {}.prototype.ValueTypeName = "vector";
	const Je = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g"), Qe = "[^\\[\\]\\.:\\/]", $e = "[^" + "\\[\\]\\.:\\/".replace("\\.", "") + "]", Ke = new RegExp("^" + /((?:WC+[\/:])*)/.source.replace("WC", Qe) + /(WCOD+)?/.source.replace("WCOD", $e) + /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Qe) + /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Qe) + "$"), tn = [
		"material",
		"materials",
		"bones",
		"map"
	];
	var en = class t {
		constructor(e, n, i) {
			this.path = n, this.parsedPath = i || t.parseTrackName(n), this.node = t.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
		static create(e, n, i) {
			return e && e.isAnimationObjectGroup ? new t.Composite(e, n, i) : new t(e, n, i);
		}
		static sanitizeNodeName(t) {
			return t.replace(/\s/g, "_").replace(Je, "");
		}
		static parseTrackName(t) {
			const e = Ke.exec(t);
			if (null === e) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
			const n = {
				nodeName: e[2],
				objectName: e[3],
				objectIndex: e[4],
				propertyName: e[5],
				propertyIndex: e[6]
			}, i = n.nodeName && n.nodeName.lastIndexOf(".");
			if (void 0 !== i && -1 !== i) {
				const t = n.nodeName.substring(i + 1);
				-1 !== tn.indexOf(t) && (n.nodeName = n.nodeName.substring(0, i), n.objectName = t);
			}
			if (null === n.propertyName || 0 === n.propertyName.length) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
			return n;
		}
		static findNode(t, e) {
			if (void 0 === e || "" === e || "." === e || -1 === e || e === t.name || e === t.uuid) return t;
			if (t.skeleton) {
				const n = t.skeleton.getBoneByName(e);
				if (void 0 !== n) return n;
			}
			if (t.children) {
				const n = function(t) {
					for (let i = 0; i < t.length; i++) {
						const r = t[i];
						if (r.name === e || r.uuid === e) return r;
						const a = n(r.children);
						if (a) return a;
					}
					return null;
				}, i = n(t.children);
				if (i) return i;
			}
			return null;
		}
		_getValue_unavailable() {}
		_setValue_unavailable() {}
		_getValue_direct(t, e) {
			t[e] = this.targetObject[this.propertyName];
		}
		_getValue_array(t, e) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) t[e++] = n[i];
		}
		_getValue_arrayElement(t, e) {
			t[e] = this.resolvedProperty[this.propertyIndex];
		}
		_getValue_toArray(t, e) {
			this.resolvedProperty.toArray(t, e);
		}
		_setValue_direct(t, e) {
			this.targetObject[this.propertyName] = t[e];
		}
		_setValue_direct_setNeedsUpdate(t, e) {
			this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0;
		}
		_setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
			this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_array(t, e) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
		}
		_setValue_array_setNeedsUpdate(t, e) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
			this.targetObject.needsUpdate = !0;
		}
		_setValue_array_setMatrixWorldNeedsUpdate(t, e) {
			const n = this.resolvedProperty;
			for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
			this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_arrayElement(t, e) {
			this.resolvedProperty[this.propertyIndex] = t[e];
		}
		_setValue_arrayElement_setNeedsUpdate(t, e) {
			this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0;
		}
		_setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
			this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_fromArray(t, e) {
			this.resolvedProperty.fromArray(t, e);
		}
		_setValue_fromArray_setNeedsUpdate(t, e) {
			this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0;
		}
		_setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
			this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_getValue_unbound(t, e) {
			this.bind(), this.getValue(t, e);
		}
		_setValue_unbound(t, e) {
			this.bind(), this.setValue(t, e);
		}
		bind() {
			let e = this.node;
			const n = this.parsedPath, i = n.objectName, r = n.propertyName;
			let a = n.propertyIndex;
			if (e || (e = t.findNode(this.rootNode, n.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
			if (i) {
				let t = n.objectIndex;
				switch (i) {
					case "materials":
						if (!e.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						if (!e.material.materials) return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						e = e.material.materials;
						break;
					case "bones":
						if (!e.skeleton) return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						e = e.skeleton.bones;
						for (let n = 0; n < e.length; n++) if (e[n].name === t) {
							t = n;
							break;
						}
						break;
					case "map":
						if ("map" in e) {
							e = e.map;
							break;
						}
						if (!e.material) return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						if (!e.material.map) return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						e = e.material.map;
						break;
					default:
						if (void 0 === e[i]) return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
						e = e[i];
				}
				if (void 0 !== t) {
					if (void 0 === e[t]) return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
					e = e[t];
				}
			}
			const s = e[r];
			if (void 0 === s) {
				const t = n.nodeName;
				console.error("THREE.PropertyBinding: Trying to update property for track: " + t + "." + r + " but it wasn't found.", e);
				return;
			}
			let o = this.Versioning.None;
			this.targetObject = e, void 0 !== e.needsUpdate ? o = this.Versioning.NeedsUpdate : void 0 !== e.matrixWorldNeedsUpdate && (o = this.Versioning.MatrixWorldNeedsUpdate);
			let l = this.BindingType.Direct;
			if (void 0 !== a) {
				if ("morphTargetInfluences" === r) {
					if (!e.geometry) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					if (!e.geometry.morphAttributes) return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					void 0 !== e.morphTargetDictionary[a] && (a = e.morphTargetDictionary[a]);
				}
				l = this.BindingType.ArrayElement, this.resolvedProperty = s, this.propertyIndex = a;
			} else void 0 !== s.fromArray && void 0 !== s.toArray ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = s) : Array.isArray(s) ? (l = this.BindingType.EntireArray, this.resolvedProperty = s) : this.propertyName = r;
			this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
		}
		unbind() {
			this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
	};
	en.Composite = class {
		constructor(t, e, n) {
			const i = n || en.parseTrackName(e);
			this._targetGroup = t, this._bindings = t.subscribe_(e, i);
		}
		getValue(t, e) {
			this.bind();
			const n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
			void 0 !== i && i.getValue(t, e);
		}
		setValue(t, e) {
			const n = this._bindings;
			for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(t, e);
		}
		bind() {
			const t = this._bindings;
			for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
		}
		unbind() {
			const t = this._bindings;
			for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
		}
	}, en.prototype.BindingType = {
		Direct: 0,
		EntireArray: 1,
		ArrayElement: 2,
		HasFromToArray: 3
	}, en.prototype.Versioning = {
		None: 0,
		NeedsUpdate: 1,
		MatrixWorldNeedsUpdate: 2
	}, en.prototype.GetterByBindingType = [
		en.prototype._getValue_direct,
		en.prototype._getValue_array,
		en.prototype._getValue_arrayElement,
		en.prototype._getValue_toArray
	], en.prototype.SetterByBindingTypeAndVersioning = [
		[
			en.prototype._setValue_direct,
			en.prototype._setValue_direct_setNeedsUpdate,
			en.prototype._setValue_direct_setMatrixWorldNeedsUpdate
		],
		[
			en.prototype._setValue_array,
			en.prototype._setValue_array_setNeedsUpdate,
			en.prototype._setValue_array_setMatrixWorldNeedsUpdate
		],
		[
			en.prototype._setValue_arrayElement,
			en.prototype._setValue_arrayElement_setNeedsUpdate,
			en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
		],
		[
			en.prototype._setValue_fromArray,
			en.prototype._setValue_fromArray_setNeedsUpdate,
			en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
		]
	];
	const nn = new at();
	var rn = class {
		constructor(t = new at(1 / 0, 1 / 0), e = new at(-1 / 0, -1 / 0)) {
			this.isBox2 = !0, this.min = t, this.max = e;
		}
		set(t, e) {
			return this.min.copy(t), this.max.copy(e), this;
		}
		setFromPoints(t) {
			this.makeEmpty();
			for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
			return this;
		}
		setFromCenterAndSize(t, e) {
			const n = nn.copy(e).multiplyScalar(.5);
			return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(t) {
			return this.min.copy(t.min), this.max.copy(t.max), this;
		}
		makeEmpty() {
			return this.min.x = this.min.y = 1 / 0, this.max.x = this.max.y = -1 / 0, this;
		}
		isEmpty() {
			return this.max.x < this.min.x || this.max.y < this.min.y;
		}
		getCenter(t) {
			return this.isEmpty() ? t.set(0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5);
		}
		getSize(t) {
			return this.isEmpty() ? t.set(0, 0) : t.subVectors(this.max, this.min);
		}
		expandByPoint(t) {
			return this.min.min(t), this.max.max(t), this;
		}
		expandByVector(t) {
			return this.min.sub(t), this.max.add(t), this;
		}
		expandByScalar(t) {
			return this.min.addScalar(-t), this.max.addScalar(t), this;
		}
		containsPoint(t) {
			return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y);
		}
		containsBox(t) {
			return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y;
		}
		getParameter(t, e) {
			return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y));
		}
		intersectsBox(t) {
			return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y);
		}
		clampPoint(t, e) {
			return e.copy(t).clamp(this.min, this.max);
		}
		distanceToPoint(t) {
			return this.clampPoint(t, nn).distanceTo(t);
		}
		intersect(t) {
			return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
		}
		union(t) {
			return this.min.min(t.min), this.max.max(t.max), this;
		}
		translate(t) {
			return this.min.add(t), this.max.add(t), this;
		}
		equals(t) {
			return t.min.equals(this.min) && t.max.equals(this.max);
		}
	};
	"undefined" != typeof __THREE_DEVTOOLS__ && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "164" } })), "undefined" != typeof window && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "164");
	const an = .25, sn = 1 / .9995, on = 1.0044657534246575, ln = (t) => t.toPrecision(12);
	ln(500), ln(.0005002501250623848), ln(an * sn), ln(500), ln(on);
	ln(an), ln(sn), ln(500), ln(on), ln(500), ln(an), ln(sn), ln(500), ln(on), ln(sn / 2), ln(1.0022328767123287);
	const hn = 96e4 * Float32Array.BYTES_PER_ELEMENT;
	function cn(t, e, n, i) {
		const r = t.aneis[0] ?? [], a = new Float64Array(2 * r.length);
		r.forEach((t, n) => {
			const { e: i, n: r } = d(e.centro, t);
			a[2 * n] = i, a[2 * n + 1] = r;
		});
		let s = -1 / 0, o = 1 / 0;
		for (let l = i + 2; l < n.length; l += 8) s = Math.max(s, n[l]), o = Math.min(o, n[l]);
		return t.base > 0 ? {
			anel: a,
			topo: s,
			base: o
		} : {
			anel: a,
			topo: s
		};
	}
	const un = f.map(([, t]) => "vec3(" + t.slice(1).match(/../g).map((t) => (parseInt(t, 16) / 255).toFixed(5)).join(",") + ")"), dn = (un.length, un.length, un.join(","), 3 * hn), mn = function() {
		let t, e = 0;
		const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
		function r(t) {
			e -= i.get(t).bytes, i.delete(t);
		}
		function a(r, a) {
			const s = `${r}/${a}`;
			let o = i.get(s);
			if (o) i.delete(s);
			else {
				const i = [], s = [], l = n.get(r)(a);
				(function(t, e, n, i) {
					const r = t.aneis.map((t) => t.map((t) => {
						const { e: n, n: i } = d(e.centro, t);
						return new at(n, i);
					}));
					if (!r[0]?.length) return;
					const a = Ve.triangulateShape(r[0], r.slice(1));
					if (!a.length) return;
					const s = r.flat();
					let o = 1 / 0, l = -1 / 0;
					function h(t, n) {
						const i = function(t, e, n) {
							const i = Math.hypot(e, n), r = t.distancias, a = (Math.atan2(e, n) / (2 * Math.PI) + 1) * t.nAz % t.nAz, s = Math.floor(a), o = (s + 1) % t.nAz;
							let l = 0, h = r.length - 1;
							if (i > r[h]) return NaN;
							for (; h - l > 1;) {
								const t = l + h >> 1;
								r[t] <= i ? l = t : h = t;
							}
							const c = Math.max(0, (i - r[l]) / (r[h] - r[l])), u = a - s, d = s * t.nDist, m = o * t.nDist, p = t.altura;
							return c + u <= 1 ? (1 - c - u) * p[d + l] + c * p[d + h] + u * p[m + l] : (c + u - 1) * p[m + h] + (1 - c) * p[m + l] + (1 - u) * p[d + h];
						}(e, t, n);
						o = Math.min(o, i), l = Math.max(l, i);
					}
					const c = 2 * Math.PI / e.nAz;
					for (const pt of r) for (let ft = 0; ft < pt.length; ft++) {
						const _t = pt[ft], gt = pt[(ft + 1) % pt.length], xt = Math.min(96, Math.ceil(_t.distanceTo(gt) / 4));
						for (let Et = 0; Et < xt; Et++) h(_t.x + (gt.x - _t.x) * Et / xt, _t.y + (gt.y - _t.y) * Et / xt);
						const vt = Math.atan2(_t.x, _t.y), yt = Math.atan2(_t.y * gt.x - _t.x * gt.y, _t.dot(gt)), bt = Math.ceil((vt + Math.min(0, yt)) / c), Mt = Math.floor((vt + Math.max(0, yt)) / c), wt = gt.x - _t.x, St = gt.y - _t.y;
						for (let kt = bt; kt <= Mt; kt++) {
							const zt = Math.sin(kt * c), Tt = Math.cos(kt * c), Ct = wt * Tt - St * zt;
							if (Math.abs(Ct) < 1e-9) continue;
							const At = (_t.y * zt - _t.x * Tt) / Ct;
							At > 0 && At < 1 && h(_t.x + At * wt, _t.y + At * St);
						}
					}
					for (const [Pt, Nt, Dt] of a) {
						const Rt = s[Pt], Ft = s[Nt], It = s[Dt], Vt = Math.min(32, Math.ceil(Math.max(Rt.distanceTo(Ft), Rt.distanceTo(It), Ft.distanceTo(It)) / 6));
						h((Rt.x + Ft.x + It.x) / 3, (Rt.y + Ft.y + It.y) / 3);
						for (let Ut = 1; Ut < Vt; Ut++) for (let Lt = 1; Lt < Vt - Ut; Lt++) h(Rt.x + ((Ft.x - Rt.x) * Ut + (It.x - Rt.x) * Lt) / Vt, Rt.y + ((Ft.y - Rt.y) * Ut + (It.y - Rt.y) * Lt) / Vt);
					}
					const u = new rn().setFromPoints(r[0]), m = u.getCenter(new at()), p = m.length(), f = m.distanceTo(u.max), _ = Math.atan2(m.x, m.y), g = p > f ? Math.asin(f / p) : Math.PI, x = Math.ceil((_ - g) / c), v = Math.floor((_ + g) / c), y = e.distancias;
					let b = 0, M = y.length;
					for (; b < M;) {
						const Ot = b + M >> 1;
						y[Ot] < p - f ? b = Ot + 1 : M = Ot;
					}
					for (let Bt = b; Bt < y.length && y[Bt] <= p + f; Bt++) {
						const Wt = Math.max(1, Math.floor(2 / Math.max(1e-5, y[Bt] * c)), Math.ceil((v - x) / 96));
						for (let jt = x; jt <= v; jt += Wt) {
							const qt = Math.sin(jt * c) * y[Bt], Ht = Math.cos(jt * c) * y[Bt];
							if (qt < u.min.x || qt > u.max.x || Ht < u.min.y || Ht > u.max.y) continue;
							let Zt = !1;
							for (const Yt of r) {
								let Xt = Yt.at(-1);
								for (const Jt of Yt) Jt.y > Ht != Xt.y > Ht && qt < Jt.x + (Xt.x - Jt.x) * (Ht - Jt.y) / (Xt.y - Jt.y) && (Zt = !Zt), Xt = Jt;
							}
							if (!Zt) continue;
							const Gt = e.altura[(jt + e.nAz) % e.nAz * e.nDist + Bt];
							o = Math.min(o, Gt), l = Math.max(l, Gt);
						}
					}
					if (!Number.isFinite(o) || !Number.isFinite(l)) return;
					const w = !(t.altura > 0), S = l + .08, E = S + (w ? 3.2 : t.altura), k = o - .18, z = E - S, T = !w && t.base > 0 && t.base < z ? t.base : 0, C = T ? S + T : k, A = z - T, P = z / t.pavimentos, N = !w && t.pavimentos > 1 && P >= 2 && P <= 6 ? P : 0;
					let [D, R] = t.aneis[0][0];
					z > 14 && ([D, R] = [0, 1].map((e) => 4e-4 * Math.round((Math.min(...t.aneis[0].map((t) => t[e])) + Math.max(...t.aneis[0].map((t) => t[e]))) / 8e-4)));
					const F = (((Math.imul(Math.round(1e6 * D), 73856093) ^ Math.imul(Math.round(1e6 * R), 19349663)) >>> 8) + 1) / 16777216 * (t.urbana ? -1 : 1), I = t.perfil || 0, V = 32 * I + 2 * (t.uso || 0) + (w ? 1 : 0), U = r[0];
					let L = 0, O = 0;
					for (let Qt = 0; Qt < U.length; Qt++) {
						const $t = U[Qt].distanceTo(U[(Qt + 1) % U.length]);
						$t > L && (L = $t, O = Qt);
					}
					const q = U[O], H = U[(O + 1) % U.length], Z = new at(q.y - H.y, H.x - q.x).normalize();
					let G = 1 / 0, Y = -1 / 0;
					for (const Kt of U) {
						const te = Kt.dot(Z);
						G = Math.min(G, te), Y = Math.max(Y, te);
					}
					const X = Y - G, J = function({ altura: t, area: e, largura: n = 1 / 0, perfil: i = 0, uso: r = 0, urbana: a = !1, tom: s, sabido: o = 0, pavimentos: l = 0 }) {
						const h = Math.abs(s), c = W(7.31 * h + 3.17 * W(113 * h));
						return j(t, n) ? 10 : 1 === i ? 7 : 2 === i ? 6 : 3 === i || 4 === i ? 4 : 5 === i ? 8 : 4 === r ? 9 : !(8 === r && t >= 14 && t < n) || o || l > 4 ? 8 === i && (t > 7 || e > 800) ? 3 : 7 === i ? t > 9 ? 2 : 1 : 6 === i || 7 === r ? t > 19 || t > 9 && c < .4 ? 3 : 5 : e > 800 && t < 14 && !o ? 4 : t > 14 ? c < (t > 45 ? .3 : .2) ? 3 : 2 : t > 8 ? c < .22 ? 5 : 2 : t > 4.7 ? a && c < .26 ? 5 : 1 : B : 10;
					}({
						altura: z,
						area: Math.abs(Ve.area(U)),
						largura: X,
						perfil: I,
						uso: t.uso,
						urbana: t.urbana,
						tom: F,
						sabido: N,
						pavimentos: t.pavimentos
					}), Q = ((t, e) => 8 * t + e)(J, function(t, e, n = 0, i = 1 / 0) {
						if (10 === t) return j(e, i) ? 0 : Math.min(4.2, .3 * e);
						if (4 === t || 8 === t) return 0;
						if (n >= 2 && n <= 6) return n;
						const r = 7 === t ? 3.8 : 3 === t || 6 === t ? 3.5 : 2.95, a = e < 10 ? .82 * e : e;
						return Math.max(2.45, Math.min(5.5, a / Math.max(1, Math.round(a / r))));
					}(J, z, N, X)), $ = i && /* @__PURE__ */ new Map();
					function K(t, e, r = 0) {
						if (i) {
							let a = $.get(t);
							a || $.set(t, a = []);
							for (const t of a) if (n[8 * t + 2] === e && n[8 * t + 5] === r) return void i.push(t);
							const s = n.length / 8;
							a.push(s), i.push(s);
						}
						const a = I ? Math.max(-2047, Math.min(2047, ((t.x - q.x) * (H.x - q.x) + (t.y - q.y) * (H.y - q.y)) / L)) : 0;
						n.push(t.x, t.y, e, V + (I ? .5 + a / 4096 : 0), e - S, r, Q, F);
					}
					function tt(t, e, n, i) {
						K(t, C, n - C), K(e, C, i - C), K(t, n), K(t, n), K(e, C, i - C), K(e, i);
					}
					if (T) for (const ee of a) for (const ne of ee) K(s[ne], C, E - C);
					const et = 3 === I || 4 === I, nt = et || 5 === I || 2 === I, it = 4 === U.length && U.every((t, e) => {
						const n = U[(e + 1) % 4], i = U[(e + 3) % 4], r = n.x - t.x, a = n.y - t.y, s = i.x - t.x, o = i.y - t.y;
						return Math.abs(r * s + a * o) < .32 * Math.abs(r * o - a * s);
					}), rt = it && nt && X <= (et ? 85 : 32) && L <= (et ? 240 : 80) && z <= (et ? 22 : 16);
					if (r.length > 1 || 1 === I || A < 2.5 || X < 2 || !rt && (z >= 10 || X > 22 || L > 40 || U.length > 20)) {
						const ie = E - Math.min(.28, .06 * A);
						for (const re of a) for (const ae of re) K(s[ae], ie);
						for (const se of r) for (let oe = 0; oe < se.length; oe++) tt(se[oe], se[(oe + 1) % se.length], E, E);
						return;
					}
					const ot = Math.min(X * (et ? .055 : 5 === I ? .22 : 2 === I ? .105 : .135), A * (et ? .16 : .235), 5 === I ? 3.2 : 1.85), lt = E - ot;
					if (it && !nt) {
						const le = U[(O + 2) % 4], he = U[(O + 3) % 4], ce = q.clone().lerp(he, .5), ue = H.clone().lerp(le, .5), de = Math.min(.5, .5 * X / ce.distanceTo(ue)), me = ce.clone().lerp(ue, de), pe = ue.clone().lerp(ce, de);
						function ht(t, e, n, i) {
							K(t, lt), K(e, lt), K(n, E, ot), i && de < .5 && (K(t, lt), K(n, E, ot), K(i, E, ot)), tt(t, e, lt, lt);
						}
						ht(q, H, pe, me), ht(H, le, pe), ht(le, he, me, pe), ht(he, q, me);
						return;
					}
					const ct = (G + Y) / 2, ut = U.map((t) => t.dot(Z) - ct), dt = (t) => E - 2 * Math.abs(t) * ot / X, mt = (t, e) => U[t].clone().lerp(U[e], ut[t] / (ut[t] - ut[e]));
					for (const fe of a) for (const _e of [-1, 1]) {
						const ge = [];
						for (let xe = 0; xe < 3; xe++) {
							const ve = fe[xe], ye = fe[(xe + 1) % 3];
							_e * ut[ve] >= 0 && ge.push(U[ve]), ut[ve] * ut[ye] < 0 && ge.push(mt(ve, ye));
						}
						for (let be = 2; be < ge.length; be++) for (const Me of [
							ge[0],
							ge[be - 1],
							ge[be]
						]) {
							const we = dt(Me.dot(Z) - ct);
							K(Me, we, we - lt);
						}
					}
					for (let Se = 0; Se < U.length; Se++) {
						const Ee = (Se + 1) % U.length, ke = dt(ut[Se]), ze = dt(ut[Ee]);
						if (ut[Se] * ut[Ee] < 0) {
							const Te = mt(Se, Ee);
							tt(U[Se], Te, ke, E), tt(Te, U[Ee], E, ze);
						} else tt(U[Se], U[Ee], ke, ze);
					}
				})(l, t, i, s), o = {
					vertices: Float32Array.from(i),
					faces: Uint32Array.from(s),
					...cn(l, t, i, 0)
				}, o.bytes = o.vertices.byteLength + o.faces.byteLength + o.anel.byteLength, e += o.bytes;
			}
			return i.set(s, o), o;
		}
		return function({ relevo: s, ordem: o, indices: l, largar: h = [], foco: c, limite: u = hn }) {
			s && (t = s, i.clear(), e = 0);
			for (const t of h) {
				n.delete(t);
				for (const e of [...i.keys()]) e.startsWith(`${t}/`) && r(e);
			}
			for (const [t, e] of l) n.set(t, v(...e).lerPredio);
			const d = [];
			let m = 0, f = 0;
			for (let t = 0; t < o.length; t += 2) {
				const e = a(o[t], o[t + 1]);
				if (4 * (m + e.vertices.length + f + e.faces.length) > u) break;
				d.push(e), m += e.vertices.length, f += e.faces.length;
			}
			const _ = new Float32Array(m), g = new (m / 8 >= 65536 ? Uint32Array : Uint16Array)(f);
			let x = 0, y = 0;
			for (const { vertices: t, faces: e } of d) {
				const n = x / 8;
				_.set(t, x);
				for (let t = 0; t < e.length; t++) g[y + t] = e[t] + n;
				x += t.length, y += e.length;
			}
			for (const t of i.keys()) {
				if (e <= dn) break;
				r(t);
			}
			return {
				dados: _,
				indices: g,
				muros: c ? p(d.filter((t) => t.vertices.length), c) : null
			};
		};
	}();
	self.onmessage = ({ data: { id: t, ...e } }) => {
		try {
			const { dados: i, indices: r, muros: a } = mn(e);
			self.postMessage({
				id: t,
				dados: i,
				indices: r,
				muros: a
			}, [
				i.buffer,
				r.buffer,
				...(n = a, n ? [
					n.pontos,
					n.dono,
					n.primeiro,
					n.topos,
					n.bases,
					n.muros.inicio,
					n.muros.itens,
					n.plantas.inicio,
					n.plantas.itens
				].map((t) => t.buffer) : [])
			]);
		} catch {
			self.postMessage({
				id: t,
				dados: null
			});
		}
		var n;
	};
})();
