(function() {
	const a = (1 - 1 / 7) / 12742e3, e = Object.freeze({
		VISIVEL: "visivel",
		PARCIAL: "parcial",
		ESCONDIDO: "escondido"
	}), t = (Object.freeze({
		[e.VISIVEL]: {
			cor: "#16a34a",
			forma: "●",
			texto: "Visível"
		},
		[e.PARCIAL]: {
			cor: "#facc15",
			forma: "▲",
			texto: "Parcialmente visível"
		},
		[e.ESCONDIDO]: {
			cor: "#dc2626",
			forma: "■",
			texto: "Oculto"
		}
	}), Object.freeze({
		[e.VISIVEL]: "Visível",
		[e.PARCIAL]: "Parcialmente visível",
		[e.ESCONDIDO]: "Escondido pelo relevo"
	}), Math.PI / 180);
	let o = null;
	self.onmessage = ({ data: e }) => {
		if (e.grade && (o = e.grade), !e.olho || !o) return;
		const r = performance.now(), n = function(e, o, r, { razao: n = 1.02, d0: s = 5 } = {}) {
			const { nAz: l, nDist: c, passoAzGraus: f, distancias: i, altura: u } = e, h = c - 1, v = i[0], m = i[h], { e: M, n: d, cota: z } = o, I = Math.hypot(M, d) + m, A = Math.max(1, Math.ceil(Math.log(I / s) / Math.log(n)) + 1), { az0: p, nAz: O, passoGraus: g, volta: D } = r, V = new Float32Array(O * A), b = {
				e: M,
				n: d,
				cota: z,
				az0: p,
				nAz: O,
				passoGraus: g,
				volta: D,
				d0: s,
				razao: n,
				nD: A,
				mascara: V
			}, E = new Float64Array(c);
			for (let t = 0; t < c; t++) E[t] = a * i[t] * i[t];
			let C = 0;
			function L(e) {
				const o = (p + e * g) * t, r = Math.sin(o), I = Math.cos(o), O = e * A;
				let D = -1 / 0, b = s, C = 0;
				for (let s = 0; s < A; s++, b *= n) {
					const e = M + b * r, o = d + b * I, n = Math.max(v, Math.sqrt(e * e + o * o));
					if (n <= m) {
						for (; C < h && i[C + 1] <= n;) C++;
						for (; C > 0 && i[C] > n;) C--;
						let r = Math.atan2(e, o) / t + 360;
						r >= 360 && (r -= 360);
						const s = r / f, v = Math.floor(s), m = s - v, M = (v >= l ? v % l : v) * c, d = (v + 1 >= l ? (v + 1) % l : v + 1) * c, I = C < h ? C + 1 : h, A = I > C ? (n - i[C]) / (i[I] - i[C]) : 0, p = u[M + C] + E[C], O = u[d + C] + E[C], g = u[M + I] + E[I], V = p + (O - p) * m, L = (V + (g + (u[d + I] + E[I] - g) * m - V) * A - a * b * b - z) / b;
						L > D && (D = L);
					} else if (e * e + o * o > m * m && e * r + o * I > 0) return void V.fill(D, O + s, O + A);
					V[O + s] = D;
				}
			}
			return {
				avancar(a = 1 / 0, e = () => performance.now()) {
					const t = a === 1 / 0 ? 0 : e();
					for (; C < O && (L(C++), !(a !== 1 / 0 && e() - t >= a)););
					return C >= O;
				},
				get pronta() {
					return C >= O;
				},
				get tabela() {
					return b;
				}
			};
		}(o, e.olho, e.janela);
		n.avancar();
		const s = n.tabela;
		self.postMessage({
			vez: e.vez,
			tabela: s,
			ms: performance.now() - r
		}, [s.mascara.buffer]);
	};
})();
