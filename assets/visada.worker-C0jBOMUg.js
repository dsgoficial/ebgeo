(function() {
	const t = Math.PI / 180, a = (1 - 1 / 7) / 12742e3;
	function e(e, n, o) {
		const r = function(a, e, n) {
			const { nAz: o, nDist: r, passoAzGraus: s, distancias: c } = a, i = Math.max(c[0], Math.hypot(e, n));
			if (!(i <= c[r - 1])) return null;
			const l = (Math.atan2(e, n) / t % 360 + 360) % 360 / s, f = Math.floor(l), u = function(t, a) {
				let e = 0, n = t.length - 1;
				if (a <= t[0]) return 0;
				if (a >= t[n]) return n;
				for (; n - e > 1;) {
					const o = e + n >> 1;
					t[o] <= a ? e = o : n = o;
				}
				return e;
			}(c, i), h = Math.min(u + 1, r - 1);
			return {
				i0: (f % o + o) % o,
				i1: ((f + 1) % o + o) % o,
				j0: u,
				j1: h,
				ta: l - f,
				td: h > u ? (i - c[u]) / (c[h] - c[u]) : 0
			};
		}(e, n, o);
		if (!r) return NaN;
		const { nDist: s, distancias: c, altura: i } = e, l = (t, e) => i[t * s + e] + a * c[e] * c[e], f = l(r.i0, r.j0), u = l(r.i1, r.j0), h = l(r.i0, r.j1), d = l(r.i1, r.j1), m = f + (u - f) * r.ta;
		return m + (h + (d - h) * r.ta - m) * r.td;
	}
	const n = Object.freeze({
		VISIVEL: "visivel",
		PARCIAL: "parcial",
		ESCONDIDO: "escondido"
	}), o = (Object.freeze({
		[n.VISIVEL]: {
			cor: "#16a34a",
			forma: "●",
			texto: "Visível"
		},
		[n.PARCIAL]: {
			cor: "#facc15",
			forma: "▲",
			texto: "Parcialmente visível"
		},
		[n.ESCONDIDO]: {
			cor: "#dc2626",
			forma: "■",
			texto: "Oculto"
		}
	}), Object.freeze({
		[n.VISIVEL]: "Visível",
		[n.PARCIAL]: "Parcialmente visível",
		[n.ESCONDIDO]: "Escondido pelo relevo"
	}), Math.PI / 180);
	let r = null;
	self.onmessage = ({ data: t }) => {
		if (t.grade && (r = t.grade), !t.olho || !r) return;
		const n = performance.now(), s = function(t, n, r, { razao: s = 1.02, d0: c = 5 } = {}) {
			const i = t.distancias[t.nDist - 1], l = Math.hypot(n.e, n.n) + i, f = Math.max(1, Math.ceil(Math.log(l / c) / Math.log(s)) + 1), { az0: u, nAz: h, passoGraus: d, volta: m } = r, v = new Float32Array(h * f), M = {
				e: n.e,
				n: n.n,
				cota: n.cota,
				az0: u,
				nAz: h,
				passoGraus: d,
				volta: m,
				d0: c,
				razao: s,
				nD: f,
				mascara: v
			};
			let I = 0;
			function z(r) {
				const l = (u + r * d) * o, h = Math.sin(l), m = Math.cos(l), M = r * f;
				let I = -1 / 0, z = c;
				for (let o = 0; o < f; o++, z *= s) {
					const r = n.e + z * h, s = n.n + z * m, c = e(t, r, s);
					if (Number.isNaN(c)) {
						if (r * r + s * s > i * i && r * h + s * m > 0) return void v.fill(I, M + o, M + f);
					} else {
						const t = (c - a * z * z - n.cota) / z;
						t > I && (I = t);
					}
					v[M + o] = I;
				}
			}
			return {
				avancar(t = 1 / 0, a = () => performance.now()) {
					const e = t === 1 / 0 ? 0 : a();
					for (; I < h && (z(I++), !(t !== 1 / 0 && a() - e >= t)););
					return I >= h;
				},
				get pronta() {
					return I >= h;
				},
				get tabela() {
					return M;
				}
			};
		}(r, t.olho, t.janela);
		s.avancar();
		const c = s.tabela;
		self.postMessage({
			vez: t.vez,
			tabela: c,
			ms: performance.now() - n
		}, [c.mascara.buffer]);
	};
})();
