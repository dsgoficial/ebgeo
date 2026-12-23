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
	const t = (t) => 255 === t ? "_" : String.fromCharCode(65 + t), e = (t) => "_" === t ? 255 : t.charCodeAt(0) - 65, o = "grade-acima-do-teto";
	function r(t) {
		const { origem: r, passoGraus: a, largura: n, altura: i, celulaM: s, rle: c } = t ?? {};
		if (!Number.isInteger(n) || !Number.isInteger(i) || n <= 0 || i <= 0 || "string" != typeof c || !Array.isArray(r) || !Array.isArray(a)) throw new Error("grade de cobertura sem forma");
		if (l = n, u = i, !(Number.isInteger(l) && Number.isInteger(u) && l > 0 && u > 0 && l <= 4e6 && u <= 4e6 && l * u <= 8e6)) throw Object.assign(/* @__PURE__ */ new Error(`grade de ${n} x ${i} células, acima do teto de 8000000`), { codigo: o });
		var l, u;
		const h = new Uint8Array(n * i), f = c.split("/");
		if (f.length !== i) throw new Error(`grade compactada com ${f.length} linhas, esperava ${i}`);
		for (let o = 0; o < i; o++) {
			const t = o * n, r = f[o];
			if ("" === r) {
				if (0 === o) throw new Error("a primeira linha não pode repetir a anterior");
				h.copyWithin(t, t - n, t);
				continue;
			}
			let a = 0, i = "";
			for (let s = 0; s < r.length; s++) {
				const c = r[s];
				if (c >= "0" && c <= "9" || c >= "a" && c <= "z") {
					i += c;
					continue;
				}
				const l = i ? parseInt(i, 36) : 1;
				if (a + l > n) throw new Error(`linha ${o} passa da largura`);
				h.fill(e(c), t + a, t + a + l), a += l, i = "";
			}
			if (a !== n) throw new Error(`linha ${o} com ${a} células, esperava ${n}`);
		}
		return {
			grade: {
				lonW: r[0],
				latN: r[1],
				dLon: a[0],
				dLat: a[1],
				w: n,
				h: i,
				passo: s
			},
			contagem: h
		};
	}
	const a = (t) => 8 === t ? 1 : t << 1, n = (t) => 1 === t ? 8 : t >> 1, i = 180 / (6371008.8 * Math.PI);
	function s(t, e, r, i = null) {
		if (i) {
			const a = function(t, e, o, r = 1 / 0) {
				let a = 0;
				for (let n = 0; n <= o; n++) {
					const i = (n - 1) * e, s = n * e, c = n > 0, l = n < o;
					for (let o = 0; o <= e; o++) {
						const r = c && o > 0 ? t[i + o - 1] : 0, n = c && o < e ? t[i + o] : 0, u = l && o > 0 ? t[s + o - 1] : 0, h = l && o < e ? t[s + o] : 0, f = r + n + u + h;
						1 === f || 3 === f ? a += 1 : 2 === f && r === h && (a += 2);
					}
					if (a > r) return a;
				}
				return a;
			}(t, e, r, i.vertices);
			if (a > i.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: o });
			if (i.vertices -= a, i.soContar) return [];
		}
		const s = e + 1, c = new Uint8Array(s * (r + 1)), l = (o, a) => o >= 0 && a >= 0 && o < e && a < r && 1 === t[a * e + o];
		for (let o = 0; o < r; o++) for (let r = 0; r < e; r++) t[o * e + r] && (l(r, o - 1) || (c[o * s + r] |= 1), l(r + 1, o) || (c[o * s + r + 1] |= 2), l(r, o + 1) || (c[(o + 1) * s + r + 1] |= 4), l(r - 1, o) || (c[(o + 1) * s + r] |= 8));
		const u = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? s : -s, h = (t, o) => {
			const r = t % s, a = (t - r) / s;
			return 1 === o ? a * e + r : 2 === o ? a * e + r - 1 : 4 === o ? (a - 1) * e + r - 1 : (a - 1) * e + r;
		}, f = function(t, e, o) {
			const r = new Int32Array(e * o).fill(-1), a = (t) => {
				for (; r[t] !== t;) r[t] = r[r[t]], t = r[t];
				return t;
			};
			for (let n = 0; n < o; n++) for (let o = 0; o < e; o++) {
				const i = n * e + o;
				if (t[i] && (r[i] = i, o > 0 && t[i - 1] && (r[a(i)] = a(i - 1)), n > 0 && t[i - e])) {
					const t = a(i), o = a(i - e);
					t !== o && (r[t] = o);
				}
			}
			return a;
		}(t, e, r), d = /* @__PURE__ */ new Map();
		for (let o = 0; o < c.length; o++) for (; c[o];) {
			const t = c[o] & -c[o], e = [o];
			let r = o, i = t, l = 0;
			for (;;) {
				c[r] &= ~i;
				const h = r + u(i), f = r % s, d = h % s;
				l += f * ((h - d) / s) - d * ((r - f) / s);
				let p = 0, m = !1;
				for (const e of [
					a(i),
					i,
					n(i)
				]) {
					if (h === o && e === t) {
						m = !0;
						break;
					}
					if (c[h] & e) {
						p = e;
						break;
					}
				}
				if (m) {
					e.push(o);
					break;
				}
				if (!p) throw new Error("anel aberto na poligonização");
				p !== i && e.push(h), r = h, i = p;
			}
			const p = f(h(o, t));
			let m = d.get(p);
			m || (m = {
				externo: null,
				furos: []
			}, d.set(p, m)), l > 0 ? m.externo = e : m.furos.push(e);
		}
		const p = (t) => t.map((t) => {
			const e = t % s;
			return [e, (t - e) / s];
		}), m = [];
		for (const o of d.values()) {
			if (!o.externo) throw new Error("componente sem anel externo");
			m.push([p(o.externo), ...o.furos.map(p)]);
		}
		return m;
	}
	function c(t) {
		try {
			return function(t) {
				let e = 1, o = 0;
				for (const { coordinates: s } of t) {
					e += 2;
					for (const t of s) {
						e += 1 + t.length;
						for (const e of t) o += 2 * e.length;
					}
				}
				const r = new Uint32Array(e), a = new Float64Array(o);
				let n = 0, i = 0;
				r[n++] = t.length;
				for (const { classe: s, coordinates: c } of t) {
					r[n++] = s, r[n++] = c.length;
					for (const t of c) {
						r[n++] = t.length;
						for (const e of t) {
							r[n++] = e.length;
							for (const [t, o] of e) a[i++] = t, a[i++] = o;
						}
					}
				}
				return {
					estrutura: r,
					xy: a
				};
			}(t());
		} catch (e) {
			return null;
		}
	}
	function l(e, o) {
		for (let t = 0; t < o.length; t++) if (o[t] > 16) throw new Error(`faixa ${o[t]} acima de 16`);
		return function(e, o) {
			const { w: r, h: a } = e, n = new Array(a);
			for (let i = 0; i < a; i++) {
				const e = i * r;
				if (i > 0) {
					let t = !0;
					for (let a = 0; a < r; a++) if (o[e + a] !== o[e - r + a]) {
						t = !1;
						break;
					}
					if (t) {
						n[i] = "";
						continue;
					}
				}
				let a = "", s = 0;
				for (; s < r;) {
					const n = o[e + s];
					let i = 1;
					for (; s + i < r && o[e + s + i] === n;) i++;
					a += (i > 1 ? i.toString(36) : "") + t(n), s += i;
				}
				n[i] = a;
			}
			return {
				origem: [e.lonW, e.latN],
				passoGraus: [e.dLon, e.dLat],
				largura: r,
				altura: a,
				celulaM: e.passo,
				rle: n.join("/")
			};
		}(e, o);
	}
	function u(t, e, o) {
		const { largura: r, altura: a, cotas: n } = t, i = Math.max(0, Math.min(r - 1, e - .5)), s = Math.max(0, Math.min(a - 1, o - .5)), c = Math.floor(i), l = Math.floor(s), u = Math.min(r - 1, c + 1), h = Math.min(a - 1, l + 1), f = i - c, d = s - l;
		return (n[l * r + c] * (1 - f) + n[l * r + u] * f) * (1 - d) + (n[h * r + c] * (1 - f) + n[h * r + u] * f) * d;
	}
	function h(t, e, o, r, a, n) {
		let i = 0, s = 0;
		a < 0 ? (i = -1, a += e) : a >= e && (i = 1, a -= e), n < 0 ? (s = -1, n += e) : n >= e && (s = 1, n -= e);
		const c = t(o + i, r + s);
		return c && c.largura === e && c.altura === e ? c.cotas[n * e + a] : void 0;
	}
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * i / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * i)
	}), Object.freeze([
		Object.freeze({
			id: "a_pe",
			rotulo: "A pé"
		}),
		Object.freeze({
			id: "mtz_rodas",
			rotulo: "Motorizada sobre rodas"
		}),
		Object.freeze({
			id: "bld_rodas",
			rotulo: "Blindada sobre rodas"
		}),
		Object.freeze({
			id: "lagartas",
			rotulo: "Sobre lagartas"
		})
	]);
	const f = Object.freeze([
		Object.freeze({
			id: "floresta",
			rotulo: "Floresta",
			tipos: Object.freeze([601, 1296])
		}),
		Object.freeze({
			id: "arbusto",
			rotulo: "Arbusto",
			tipos: Object.freeze([1200])
		}),
		Object.freeze({
			id: "campo",
			rotulo: "Campo",
			tipos: Object.freeze([901, 198])
		}),
		Object.freeze({
			id: "cultivo",
			rotulo: "Cultivo",
			tipos: Object.freeze([195, 194])
		}),
		Object.freeze({
			id: "area_umida",
			rotulo: "Área úmida",
			tipos: Object.freeze([301])
		}),
		Object.freeze({
			id: "mangue",
			rotulo: "Mangue",
			tipos: Object.freeze([201])
		}),
		Object.freeze({
			id: "solo_exposto",
			rotulo: "Solo exposto",
			tipos: Object.freeze([
				1002,
				1003,
				1e3
			])
		}),
		Object.freeze({
			id: "urbano",
			rotulo: "Urbano",
			classe: "area_edificada"
		}),
		Object.freeze({
			id: "neve",
			rotulo: "Neve",
			tipos: Object.freeze([1101])
		})
	]), d = Object.freeze([Object.freeze({
		id: "massa_dagua",
		rotulo: "Massa d'água (polígono)"
	}), Object.freeze({
		id: "curso_dagua",
		rotulo: "Curso d'água (linha)"
	})]), p = Object.freeze({
		massa_dagua: "impeditivo",
		curso_dagua: "adequado"
	}), m = Object.freeze([
		"adequado",
		"restritivo",
		"impeditivo"
	]), g = Object.freeze([
		Object.freeze({
			id: "estrada",
			rotulo: "Estrada",
			codigo: 1
		}),
		Object.freeze({
			id: "carreador",
			rotulo: "Carreador",
			codigo: 2
		}),
		Object.freeze({
			id: "trilha",
			rotulo: "Trilha e caminho",
			codigo: 3
		})
	]), y = Object.freeze([
		"adequado",
		"restritivo",
		"nao_conta"
	]), v = Object.freeze(["dia", "noite"]), M = Object.freeze(["tobler", "linear"]), b = Object.freeze({
		floresta: "restritivo",
		arbusto: "adequado",
		campo: "adequado",
		cultivo: "adequado",
		area_umida: "restritivo",
		mangue: "restritivo",
		solo_exposto: "adequado",
		urbano: "adequado",
		neve: "adequado"
	}), w = Object.freeze({
		floresta: "impeditivo",
		arbusto: "adequado",
		campo: "adequado",
		cultivo: "adequado",
		area_umida: "impeditivo",
		mangue: "impeditivo",
		solo_exposto: "adequado",
		urbano: "restritivo",
		neve: "adequado"
	}), x = (Object.freeze({
		...w,
		arbusto: "restritivo"
	}), Object.freeze({
		estrada: "adequado",
		carreador: "adequado",
		trilha: "adequado"
	})), A = Object.freeze({
		estrada: "adequado",
		carreador: "restritivo",
		trilha: "nao_conta"
	}), P = Object.freeze({
		a_pe: {
			velocidadeKmh: {
				dia: 2.5,
				noite: 1.5
			},
			estradaKmh: {
				dia: 4,
				noite: 3
			},
			vias: x,
			rampa: {
				curva: "tobler",
				fimAdequadoPct: null,
				impeditivoPct: null,
				restritivoAcimaPct: 45
			},
			fatorRestritivo: .4,
			cobertura: b
		},
		mtz_rodas: {
			velocidadeKmh: {
				dia: 8,
				noite: 5
			},
			estradaKmh: {
				dia: 40,
				noite: 16
			},
			vias: A,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 30,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: w
		},
		bld_rodas: {
			velocidadeKmh: {
				dia: 12,
				noite: 5
			},
			estradaKmh: {
				dia: 40,
				noite: 16
			},
			vias: A,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 60,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: w
		},
		lagartas: {
			velocidadeKmh: {
				dia: 8,
				noite: 5
			},
			estradaKmh: {
				dia: 24,
				noite: 16
			},
			vias: A,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 30,
				impeditivoPct: 60,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: w
		}
	}), _ = (t) => "number" == typeof t && Number.isFinite(t) && t > 0, z = (t) => null === t || "number" == typeof t && Number.isFinite(t) && t >= 0;
	function V(t, e) {
		const o = P[e] ?? P.a_pe, r = t?.estradaKmh ?? {}, a = t?.vias ?? {}, n = {
			dia: _(r.dia) ? r.dia : o.estradaKmh.dia,
			noite: _(r.noite) ? r.noite : o.estradaKmh.noite
		}, i = {};
		for (const { id: s } of g) i[s] = y.includes(a[s]) ? a[s] : o.vias[s];
		return {
			estradaKmh: n,
			vias: i
		};
	}
	function j(t, e) {
		const o = t?.hidrografia?.[e];
		return m.includes(o) ? o : p[e];
	}
	function F(t, e) {
		this.x = t, this.y = e;
	}
	F.prototype = {
		clone() {
			return new F(this.x, this.y);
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
			const e = t.x - this.x, o = t.y - this.y;
			return e * e + o * o;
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
			const e = t[0] * this.x + t[1] * this.y, o = t[2] * this.x + t[3] * this.y;
			return this.x = e, this.y = o, this;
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
			const e = Math.cos(t), o = Math.sin(t), r = e * this.x - o * this.y, a = o * this.x + e * this.y;
			return this.x = r, this.y = a, this;
		},
		_rotateAround(t, e) {
			const o = Math.cos(t), r = Math.sin(t), a = e.x + o * (this.x - e.x) - r * (this.y - e.y), n = e.y + r * (this.x - e.x) + o * (this.y - e.y);
			return this.x = a, this.y = n, this;
		},
		_round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		},
		constructor: F
	}, F.convert = function(t) {
		if (t instanceof F) return t;
		if (Array.isArray(t)) return new F(+t[0], +t[1]);
		if (void 0 !== t.x && void 0 !== t.y) return new F(+t.x, +t.y);
		throw new Error("Expected [x, y] or {x, y} point format");
	};
	var O = class {
		constructor(t, e, o, r, a) {
			for (this.properties = Object.create(null), this.extent = o, this.type = 0, this.id = void 0, this._pbf = t, this._geometry = -1, this._keys = r, this._values = a; t.pos < e;) {
				const e = t.readVarint();
				if (8 === e) this.id = t.readVarint();
				else if (18 === e) {
					const e = t.readVarint() + t.pos;
					for (; t.pos < e;) {
						const e = r[t.readVarint()], o = a[t.readVarint()];
						this.properties[e] = o;
					}
				} else 24 === e ? this.type = t.readVarint() : 34 === e ? (this._geometry = t.pos, t.skip(e)) : t.skip(e);
			}
		}
		loadGeometry() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos, o = [];
			let r, a = 1, n = 0, i = 0, s = 0;
			for (; t.pos < e;) {
				if (n <= 0) {
					const e = t.readVarint();
					if (a = 7 & e, n = e >> 3, 0 === n) continue;
				}
				if (n--, 1 === a) i += t.readSVarint(), s += t.readSVarint(), r && o.push(r), r = [new F(i, s)];
				else if (2 === a) i += t.readSVarint(), s += t.readSVarint(), r && r.push(new F(i, s));
				else {
					if (7 !== a) throw new Error(`unknown command ${a}`);
					r && r.push(r[0].clone());
				}
			}
			return r && o.push(r), o;
		}
		bbox() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos;
			let o = 1, r = 0, a = 0, n = 0, i = 1 / 0, s = -1 / 0, c = 1 / 0, l = -1 / 0;
			for (; t.pos < e;) {
				if (r <= 0) {
					const e = t.readVarint();
					if (o = 7 & e, r = e >> 3, 0 === r) continue;
				}
				if (r--, 1 === o || 2 === o) a += t.readSVarint(), n += t.readSVarint(), a < i && (i = a), a > s && (s = a), n < c && (c = n), n > l && (l = n);
				else if (7 !== o) throw new Error(`unknown command ${o}`);
			}
			return [
				i,
				c,
				s,
				l
			];
		}
		toGeoJSON(t, e, o) {
			const r = this.extent * Math.pow(2, o), a = this.extent * t, n = this.extent * e, i = this.loadGeometry();
			function s(t) {
				return [360 * (t.x + a) / r - 180, 360 / Math.PI * Math.atan(Math.exp((1 - 2 * (t.y + n) / r) * Math.PI)) - 90];
			}
			function c(t) {
				return t.map(s);
			}
			let l;
			if (1 === this.type) {
				const t = [];
				for (const o of i) t.push(o[0]);
				const e = c(t);
				l = 1 === t.length ? {
					type: "Point",
					coordinates: e[0]
				} : {
					type: "MultiPoint",
					coordinates: e
				};
			} else if (2 === this.type) {
				const t = i.map(c);
				l = 1 === t.length ? {
					type: "LineString",
					coordinates: t[0]
				} : {
					type: "MultiLineString",
					coordinates: t
				};
			} else {
				if (3 !== this.type) throw new Error("unknown feature type");
				{
					const t = function(t) {
						const e = t.length;
						if (e <= 1) return [t];
						const o = [];
						let r, a;
						for (let n = 0; n < e; n++) {
							const e = L(t[n]);
							0 !== e && (void 0 === a && (a = e < 0), a === e < 0 ? (r && o.push(r), r = [t[n]]) : r && r.push(t[n]));
						}
						return r && o.push(r), o;
					}(i), e = [];
					for (const o of t) e.push(o.map(c));
					l = 1 === e.length ? {
						type: "Polygon",
						coordinates: e[0]
					} : {
						type: "MultiPolygon",
						coordinates: e
					};
				}
			}
			const u = {
				type: "Feature",
				geometry: l,
				properties: this.properties
			};
			return null != this.id && (u.id = this.id), u;
		}
	};
	function L(t) {
		let e = 0;
		for (let o, r, a = 0, n = t.length, i = n - 1; a < n; i = a++) o = t[a], r = t[i], e += (r.x - o.x) * (o.y + r.y);
		return e;
	}
	O.types = [
		"Unknown",
		"Point",
		"LineString",
		"Polygon"
	];
	var N = class {
		constructor(t, e) {
			for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = t, this._keys = [], this._values = [], this._features = [], void 0 === e && (e = t.length); t.pos < e;) {
				const e = t.readVarint();
				10 === e ? this.name = t.readString() : 18 === e ? (this._features.push(t.pos), t.skip(e)) : 26 === e ? this._keys.push(t.readString()) : 34 === e ? this._values.push(S(t)) : 40 === e ? this.extent = t.readVarint() : 120 === e ? this.version = t.readVarint() : t.skip(e);
			}
			this.length = this._features.length;
		}
		feature(t) {
			if (t < 0 || t >= this._features.length) throw new Error("feature index out of bounds");
			this._pbf.pos = this._features[t];
			const e = this._pbf.readVarint() + this._pbf.pos;
			return new O(this._pbf, e, this.extent, this._keys, this._values);
		}
	};
	function S(t) {
		let e = null;
		const o = t.readVarint() + t.pos;
		for (; t.pos < o;) {
			const o = t.readVarint();
			e = 10 === o ? t.readString() : 21 === o ? t.readFloat() : 25 === o ? t.readDouble() : 32 === o ? t.readVarint(!0) : 40 === o ? t.readVarint() : 48 === o ? t.readSVarint() : 56 === o ? t.readBoolean() : (t.skip(o), null);
		}
		if (null == e) throw new Error("unknown feature value");
		return e;
	}
	var q = class {
		constructor(t, e = t.length) {
			const o = Object.create(null);
			for (; t.pos < e;) {
				const e = t.readVarint();
				if (26 === e) {
					const e = new N(t, t.readVarint() + t.pos);
					e.length && (o[e.name] = e);
				} else t.skip(e);
			}
			this.layers = o;
		}
	};
	const E = 4294967296, k = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8");
	var C = class {
		constructor(t) {
			this.buf = ArrayBuffer.isView(t) ? t : new Uint8Array(t), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
		}
		readFields(t, e, o = this.length) {
			let r;
			for (; r = this.nextField(o);) t(r, e, this);
			return e;
		}
		readMessage(t, e) {
			return this.readFields(t, e, this.readVarint() + this.pos);
		}
		readFixed32() {
			const t = this.dataView.getUint32(this.pos, !0);
			return this.pos += 4, t;
		}
		readSFixed32() {
			const t = this.dataView.getInt32(this.pos, !0);
			return this.pos += 4, t;
		}
		readFixed64() {
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * E;
			return this.pos += 8, t;
		}
		readSFixed64() {
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * E;
			return this.pos += 8, t;
		}
		readFloat() {
			const t = this.dataView.getFloat32(this.pos, !0);
			return this.pos += 4, t;
		}
		readDouble() {
			const t = this.dataView.getFloat64(this.pos, !0);
			return this.pos += 8, t;
		}
		readVarint(t) {
			const e = this.buf, o = e[this.pos++];
			if (o < 128) return o;
			let r, a = 127 & o;
			return r = e[this.pos++], a |= (127 & r) << 7, r < 128 ? a : (r = e[this.pos++], a |= (127 & r) << 14, r < 128 ? a : (r = e[this.pos++], a |= (127 & r) << 21, r < 128 ? a : (r = e[this.pos], a |= (15 & r) << 28, function(t, e, o) {
				const r = o.buf;
				let a, n;
				if (n = r[o.pos++], a = (112 & n) >> 4, n < 128) return D(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 3, n < 128) return D(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 10, n < 128) return D(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 17, n < 128) return D(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 24, n < 128) return D(t, a, e);
				if (n = r[o.pos++], a |= (1 & n) << 31, n < 128) return D(t, a, e);
				throw new Error("Expected varint not more than 10 bytes");
			}(a, t, this))));
		}
		readSVarint() {
			const t = this.readVarint();
			return t % 2 == 1 ? (t + 1) / -2 : t / 2;
		}
		readBoolean() {
			return Boolean(this.readVarint());
		}
		readString() {
			const t = this.readVarint() + this.pos, e = this.pos;
			return this.pos = t, t - e >= 12 && k ? k.decode(this.buf.subarray(e, t)) : function(t, e, o) {
				let r = "", a = e;
				for (; a < o;) {
					const e = t[a];
					let n, i, s, c = null, l = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
					if (a + l > o) break;
					1 === l ? e < 128 && (c = e) : 2 === l ? (n = t[a + 1], 128 == (192 & n) && (c = (31 & e) << 6 | 63 & n, c <= 127 && (c = null))) : 3 === l ? (n = t[a + 1], i = t[a + 2], 128 == (192 & n) && 128 == (192 & i) && (c = (15 & e) << 12 | (63 & n) << 6 | 63 & i, (c <= 2047 || c >= 55296 && c <= 57343) && (c = null))) : 4 === l && (n = t[a + 1], i = t[a + 2], s = t[a + 3], 128 == (192 & n) && 128 == (192 & i) && 128 == (192 & s) && (c = (15 & e) << 18 | (63 & n) << 12 | (63 & i) << 6 | 63 & s, (c <= 65535 || c >= 1114112) && (c = null))), null === c ? (c = 65533, l = 1) : c > 65535 && (c -= 65536, r += String.fromCharCode(c >>> 10 & 1023 | 55296), c = 56320 | 1023 & c), r += String.fromCharCode(c), a += l;
				}
				return r;
			}(this.buf, e, t);
		}
		readBytes() {
			const t = this.readVarint() + this.pos, e = this.buf.subarray(this.pos, t);
			return this.pos = t, e;
		}
		readPackedVarint(t = [], e) {
			const o = this.readPackedEnd();
			for (; this.pos < o;) t.push(this.readVarint(e));
			return t;
		}
		readPackedSVarint(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readSVarint());
			return t;
		}
		readPackedBoolean(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readBoolean());
			return t;
		}
		readPackedFloat(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readFloat());
			return t;
		}
		readPackedDouble(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readDouble());
			return t;
		}
		readPackedFixed32(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readFixed32());
			return t;
		}
		readPackedSFixed32(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readSFixed32());
			return t;
		}
		readPackedFixed64(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readFixed64());
			return t;
		}
		readPackedSFixed64(t = []) {
			const e = this.readPackedEnd();
			for (; this.pos < e;) t.push(this.readSFixed64());
			return t;
		}
		readPackedEnd() {
			return 2 === this.type ? this.readVarint() + this.pos : this.pos + 1;
		}
		nextField(t = this.length) {
			if (this.pos === this._valueStart && this.skip(this.type), this.pos >= t) return 0;
			const e = this.readVarint();
			return this.type = 7 & e, this._valueStart = this.pos, e >>> 3;
		}
		skip(t) {
			const e = 7 & t;
			if (0 === e) for (; this.buf[this.pos++] > 127;);
			else if (2 === e) this.pos = this.readVarint() + this.pos;
			else if (5 === e) this.pos += 4;
			else {
				if (1 !== e) throw new Error(`Unimplemented type: ${e}`);
				this.pos += 8;
			}
		}
	};
	function D(t, e, o) {
		return o ? 4294967296 * e + (t >>> 0) : 4294967296 * (e >>> 0) + (t >>> 0);
	}
	const I = (t) => 255 === t ? 255 : 127 & t, $ = "water", U = /* @__PURE__ */ new Set(["swimming_pool", "reflecting_pool"]), T = /* @__PURE__ */ new Set(["massa_dagua", "oceano"]), W = new Map(f.flatMap((t, e) => (t.tipos ?? []).map((t) => [t, e + 1]))), K = new Map(f.filter((t) => t.classe).map((t) => [t.classe, f.indexOf(t) + 1]));
	function B(t) {
		const e = t?.classe;
		return T.has(e) ? 255 : "vegetacao" === e ? W.get(Number(t.tipo)) ?? 0 : K.get(e) ?? 0;
	}
	const R = [
		"mangue",
		"arbusto",
		"campo",
		"cultivo",
		"area_umida",
		"solo_exposto",
		"neve",
		"floresta",
		"urbano"
	], G = (() => {
		const t = /* @__PURE__ */ new Uint8Array(256);
		return R.forEach((e, o) => {
			t[f.findIndex((t) => t.id === e) + 1] = o + 1;
		}), t[255] = 255, t;
	})(), H = Math.PI / 180, J = (t, e) => (t + 180) / 360 * e;
	function Q(t, e) {
		const o = Math.sin(Math.max(-85.051129, Math.min(85.051129, t)) * H);
		return (.5 - Math.log((1 + o) / (1 - o)) / (4 * Math.PI)) * e;
	}
	function X(t) {
		const e = t instanceof Uint8Array ? t : new Uint8Array(t);
		return e.length >= 2 && 31 === e[0] && 139 === e[1];
	}
	async function Y(t) {
		return Promise.all((t ?? []).map(async (t) => {
			if (!t?.buffer || !X(t.buffer)) return t;
			const e = new Blob([t.buffer]).stream().pipeThrough(new DecompressionStream("gzip"));
			return {
				...t,
				buffer: await new Response(e).arrayBuffer()
			};
		}));
	}
	function Z(t, e, o) {
		const { classes: r, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: l, x0Tile: u, kTile: h, cruzamentos: f } = o, d = G[e];
		let p = 1 / 0, m = -1 / 0, g = 0;
		for (const v of t) {
			g += v.length;
			for (const t of v) t.y < p && (p = t.y), t.y > m && (m = t.y);
		}
		f.length < g && (o.cruzamentos = new Float64Array(2 * g));
		const y = o.cruzamentos;
		for (let v = n; v <= i; v++) {
			const o = l[v];
			if (o < p || o > m) continue;
			let n = 0;
			for (const e of t) for (let t = 0, r = e.length - 1; t < e.length; r = t++) {
				const a = e[t], i = e[r];
				a.y > o != i.y > o && (y[n++] = a.x + (o - a.y) * (i.x - a.x) / (i.y - a.y));
			}
			if (n < 2) continue;
			const i = y.subarray(0, n).sort(), f = v * a;
			for (let t = 0; t + 1 < n; t += 2) {
				let o = Math.ceil((i[t] - u) / h), a = Math.ceil((i[t + 1] - u) / h) - 1;
				o < s && (o = s), a > c && (a = c);
				for (let t = o; t <= a; t++) {
					const o = f + t, a = r[o];
					d >= G[I(a)] && (r[o] = 255 === e ? 255 : e | 128 & a);
				}
			}
		}
	}
	function tt(t, e, o, r, a, n, i = null) {
		const s = Math.max(1, Math.ceil(4 * Math.max(Math.abs(r - e), Math.abs(o - t))));
		for (let c = 0; c <= s; c++) {
			const l = c / s, u = Math.round(t + (o - t) * l), h = Math.round(e + (r - e) * l);
			u === n.r && h === n.c || (null !== n.r && u !== n.r && h !== n.c && (i && !i(n.r, h) && i(u, n.c) ? a(u, n.c) : a(n.r, h)), a(u, h), n.r = u, n.c = h);
		}
	}
	function et(t, e, o = null) {
		const { classes: r, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: l, x0Tile: u, kTile: h } = e, f = i > n ? (l[i] - l[n]) / (i - n) : e.kLinhaTile;
		if (!(f > 0)) return;
		const d = o ?? ((t) => {
			255 !== r[t] && (r[t] |= 128);
		}), p = (t, e) => t >= n && t <= i && e >= s && e <= c, m = [
			0,
			0,
			0,
			0
		], g = (t, e) => {
			p(t, e) && d(t * a + e, t, e, m);
		};
		for (const y of t) {
			const t = {
				r: null,
				c: null
			};
			for (let e = 0; e + 1 < y.length; e++) {
				const o = y[e], r = y[e + 1], a = (o.x - u) / h, i = n + (o.y - l[n]) / f, s = (r.x - u) / h, c = n + (r.y - l[n]) / f;
				m[0] = i, m[1] = a, m[2] = c, m[3] = s, tt(i, a, c, s, g, t, p);
			}
		}
	}
	function ot(t, e, o, r, a, n = null) {
		const { lonW: i, latN: s, dLon: c, dLat: l, w: u, h } = t, f = e ?? [], d = /* @__PURE__ */ new Map();
		r.w = u, f.forEach((t, e) => {
			if (!t?.buffer || 0 === t.buffer.byteLength) return;
			if (X(t.buffer)) throw new Error(`tile ${t.z}/${t.x}/${t.y} ainda comprimido`);
			const { yG: p, xG0: m, kG: g } = ((t) => {
				let e = d.get(t);
				if (e) return e;
				const o = 2 ** t, r = new Float64Array(h);
				for (let a = 0; a < h; a++) r[a] = Q(s - (a + .5) * l, o);
				return e = {
					n: o,
					yG: r,
					xG0: J(i + .5 * c, o),
					kG: c / 360 * o
				}, d.set(t, e), e;
			})(t.z);
			let y = 0;
			for (; y < h && p[y] < t.y;) y++;
			let v = y - 1;
			for (; v + 1 < h && p[v + 1] < t.y + 1;) v++;
			if (v < y) return;
			const M = Math.max(0, Math.ceil((t.x - m) / g)), b = Math.min(u - 1, Math.ceil((t.x + 1 - m) / g) - 1);
			if (b < M) return;
			const w = new q(new C(new Uint8Array(t.buffer)));
			for (const n of o) {
				const e = w.layers[n];
				if (!e) continue;
				const o = e.extent || 4096, i = new Float64Array(h);
				for (let r = y; r <= v; r++) i[r] = (p[r] - t.y) * o;
				const s = y + 1 < h ? (p[y + 1] - p[y]) * o : 0;
				Object.assign(r, {
					r0: y,
					r1: v,
					c0: M,
					c1: b,
					yNoTile: i,
					x0Tile: (m - t.x) * o,
					kTile: g * o,
					kLinhaTile: s
				}), a(n, e, r);
			}
			n && n((e + 1) / f.length);
		});
	}
	const rt = 6371e3, at = Object.freeze({
		1: 1,
		2: 2,
		3: 4
	}), nt = Object.freeze({
		estrada: 1,
		carreador: 2,
		trilha: 4
	}), it = Math.PI / 180, st = (t) => 255 === t || !!(128 & t);
	function ct(t, e = null) {
		const o = {
			celulas: 0,
			estrada: 0,
			carreador: 0,
			trilha: 0,
			ponte: 0
		};
		for (let r = 0; r < t.length; r++) {
			const a = t[r];
			7 & a && (o.celulas++, 1 & a && o.estrada++, 2 & a && o.carreador++, 4 & a && o.trilha++, e && st(e[r]) && o.ponte++);
		}
		return o;
	}
	function lt(t, [e, o]) {
		return [(t.latN - o) / t.dLat - .5, (e - t.lonW) / t.dLon - .5];
	}
	function ut(t, e, o) {
		for (const r of e) {
			if (!Array.isArray(r) || 0 === r.length) continue;
			const e = {
				r: null,
				c: null
			};
			if (1 === r.length) {
				const [e, a] = lt(t, r[0]);
				o(Math.round(e), Math.round(a));
				continue;
			}
			for (let a = 0; a + 1 < r.length; a++) {
				const [n, i] = lt(t, r[a]), [s, c] = lt(t, r[a + 1]);
				tt(n, i, s, c, o, e);
			}
		}
	}
	function ht(t, e, o) {
		const { w: r, h: a, lonW: n, latN: i, dLon: s, dLat: c } = t;
		let l = 1 / 0, u = -1 / 0;
		for (const d of e) for (const t of d) l = Math.min(l, t[1]), u = Math.max(u, t[1]);
		const h = Math.max(0, Math.floor((i - u) / c - .5)), f = Math.min(a - 1, Math.ceil((i - l) / c - .5));
		for (let d = h; d <= f; d++) {
			const t = i - (d + .5) * c, a = [];
			for (const o of e) for (let e = 0, r = o.length - 1; e < o.length; r = e++) {
				const n = o[e], i = o[r];
				n[1] > t != i[1] > t && a.push(n[0] + (t - n[1]) * (i[0] - n[0]) / (i[1] - n[1]));
			}
			a.sort((t, e) => t - e);
			for (let e = 0; e + 1 < a.length; e += 2) {
				const t = Math.max(0, Math.ceil((a[e] - n) / s - .5)), i = Math.min(r - 1, Math.ceil((a[e + 1] - n) / s - .5) - 1);
				for (let e = t; e <= i; e++) o(d, e);
			}
		}
	}
	function ft(t) {
		return "Polygon" === t.type ? [t.coordinates] : "MultiPolygon" === t.type ? t.coordinates : [];
	}
	function dt(t) {
		return "LineString" === t.type ? [t.coordinates] : "MultiLineString" === t.type ? t.coordinates : [];
	}
	function pt(t) {
		return "Point" === t.type ? [t.coordinates] : "MultiPoint" === t.type ? t.coordinates : [];
	}
	const mt = (t) => Array.isArray(t) && Number.isFinite(t[0]) && Number.isFinite(t[1]), gt = Math.PI / 180, yt = 180 / Math.PI, vt = 25e4;
	function Mt(t, e) {
		let o = 0;
		for (const { id: r } of g) {
			if ("adequado" === t[r]) return 1;
			"restritivo" === t[r] && (o = e);
		}
		return o;
	}
	const bt = Math.exp(3.5 * .05), wt = Int8Array.of(-1, -1, 0, 1, 1, 1, 0, -1), xt = Int8Array.of(0, 1, 1, 1, 0, -1, -1, -1);
	var At = class extends Error {
		constructor(t, e) {
			super(t), this.name = "ErroPontoDeDeslocamento", this.ponto = e;
		}
	};
	function Pt(t, e) {
		const o = "tobler" === t.curva, r = Number.isFinite(t.fimAdequadoPct) ? t.fimAdequadoPct / 100 : null, a = Number.isFinite(t.impeditivoPct) ? t.impeditivoPct / 100 : null, n = Number.isFinite(t.restritivoAcimaPct) ? t.restritivoAcimaPct / 100 : 1 / 0, i = null !== r && null !== a ? a - r : 0;
		return (t) => {
			const s = t < 0 ? -t : t;
			if (null !== a && s >= a) return 0;
			let c;
			if (o) {
				const e = t + .05;
				c = Math.exp(-3.5 * ((e < 0 ? -e : e) - .05));
			} else c = null === r || s <= r ? 1 : (a - s) / i;
			return s > n ? c * e : c;
		};
	}
	function _t(t) {
		return "tobler" === t.curva ? bt : 1;
	}
	function zt(t) {
		const e = 3600 * Math.max(...Vt(t.temposH)) * function(t) {
			const e = t.parametros.velocidadeKmh[t.periodo] / 3.6 * _t(t.parametros.rampa);
			if (!t.comVias) return e;
			const { estradaKmh: o, vias: r } = V(t.parametros, t.tropa);
			return Math.max(e, o[t.periodo] / 3.6 * Mt(r, t.parametros.fatorRestritivo));
		}(t) * 1.01;
		return {
			raioM: Math.min(e, vt),
			pedidoM: e,
			cortado: e > vt
		};
	}
	function Vt(t) {
		const e = [...new Set((t ?? []).filter((t) => "number" == typeof t && Number.isFinite(t) && t > 0))].sort((t, e) => t - e);
		if (!e.length) throw new Error("Informe ao menos um tempo maior que zero.");
		if (e.length > 16) throw new Error("No máximo 16 tempos.");
		return e;
	}
	function jt(t, e, o) {
		const r = Math.floor((e - t.lonW) / t.dLon), a = Math.floor((t.latN - o) / t.dLat);
		return r < 0 || a < 0 || r >= t.w || a >= t.h ? -1 : a * t.w + r;
	}
	function Ft(t, e) {
		const o = e % t.w, r = (e - o) / t.w;
		return [t.lonW + (o + .5) * t.dLon, t.latN - (r + .5) * t.dLat];
	}
	var Ot = class {
		constructor(t = 1024) {
			this.chaves = new Float64Array(t), this.ids = new Int32Array(t), this.tamanho = 0, this.ultimaChave = NaN;
		}
		empurrar(t, e) {
			if (this.tamanho === this.chaves.length) {
				const t = new Float64Array(2 * this.chaves.length);
				t.set(this.chaves);
				const e = new Int32Array(2 * this.ids.length);
				e.set(this.ids), this.chaves = t, this.ids = e;
			}
			const o = this.chaves, r = this.ids;
			let a = this.tamanho++;
			for (; a > 0;) {
				const e = a - 1 >> 1;
				if (o[e] <= t) break;
				o[a] = o[e], r[a] = r[e], a = e;
			}
			o[a] = t, r[a] = e;
		}
		extrair() {
			const t = this.chaves, e = this.ids, o = e[0];
			this.ultimaChave = t[0];
			const r = --this.tamanho;
			if (r > 0) {
				const o = t[r], a = e[r];
				let n = 0;
				for (;;) {
					let a = 2 * n + 1;
					if (a >= r) break;
					if (a + 1 < r && t[a + 1] < t[a] && a++, t[a] >= o) break;
					t[n] = t[a], e[n] = e[a], n = a;
				}
				t[n] = o, e[n] = a;
			}
			return o;
		}
	};
	function Lt(t) {
		const { codigoCelula: e, fatorDoCodigo: o, via: r, fatorDaVia: a } = t, n = t.fatorDaVista;
		return r ? (t) => {
			let i = o[e[t]];
			const s = r[t];
			return s && a[s] > i && (i = a[s]), n ? i * n[t] : i;
		} : n ? (t) => o[e[t]] * n[t] : (t) => o[e[t]];
	}
	function Nt(t, e, { tMaxS: o = 1 / 0, alvo: r = -1, aoProgredir: a = null } = {}) {
		const { w: n, h: i, cotas: s, passoH: c, deslocamentoIndice: l, vBase: u, vMax: h, fatorDaRampa: f, dxMin: d, dy: p, via: m, fatorDaVia: g, vEstrada: y, ponteCelula: v = null } = t, M = t.fatorDaVista, b = Lt(t), w = n * i, x = new Float64Array(w).fill(1 / 0), A = new Uint8Array(w).fill(255), P = r >= 0, _ = P ? r % n : 0, z = P ? (r - _) / n : 0, V = (t) => {
			if (!P) return 0;
			const e = t % n, o = (e - _) * d, r = ((t - e) / n - z) * p;
			return Math.sqrt(o * o + r * r) / h;
		}, j = new Ot(Math.min(w, 65536));
		x[e] = 0, j.empurrar(V(e), e);
		let F = 0, O = 1;
		for (; j.tamanho > 0;) {
			const t = j.extrair(), e = j.ultimaChave, h = x[t];
			if (e > h + V(t)) continue;
			if (!P && e > o) break;
			if (F++, t === r) break;
			!a || 65535 & F || a(P ? 0 : Math.min(1, e / o));
			const d = b(t);
			if (0 === d) continue;
			const p = t % n, w = (t - p) / n, _ = s[t], z = 8 * w;
			for (let o = 0; o < 8; o++) {
				const e = w + wt[o], r = p + xt[o];
				if (e < 0 || e >= i || r < 0 || r >= n) continue;
				const a = t + l[o], P = b(a);
				if (0 === P) continue;
				if (null !== v && (v[t] && !m[a] || v[a] && !m[t])) continue;
				if (1 & o && 0 === b(w * n + r) && 0 === b(e * n + p)) continue;
				const F = c[z + o], L = s[a] - _, N = f(L / F), S = Math.sqrt(F * F + L * L);
				let q = 0 === N ? 1 / 0 : h + S / (u * N * .5 * (d + P));
				if (null !== m && m[t] && m[a]) {
					const e = M ? g[m[t]] * M[t] + g[m[a]] * M[a] : g[m[t]] + g[m[a]];
					if (e > 0) {
						const t = h + S / (.5 * y * e);
						t < q && (q = t);
					}
				}
				q < x[a] && (x[a] = q, A[a] = o, j.empurrar(q + V(a), a), O++);
			}
		}
		if (!P && Number.isFinite(o)) for (let L = 0; L < w; L++) x[L] > o && (x[L] = 1 / 0);
		return a && a(1), {
			tempo: x,
			veio: A,
			extraidos: F,
			empurrados: O
		};
	}
	function St(t, e, o, r) {
		if (r !== o && 255 === e[r]) return null;
		const a = t.deslocamentoIndice, n = [];
		let i = r;
		for (; i !== o;) {
			if (n.push(i), n.length > t.w * t.h) throw new Error("caminho sem fim");
			i -= a[e[i]];
		}
		return n.push(o), Int32Array.from(n.reverse());
	}
	function qt(t, e) {
		const { w: o, cotas: r, passoH: a, via: n, ponteCelula: i } = t;
		let s = 0, c = 0, l = 0, u = 0, h = 0;
		const f = (t) => Boolean(i?.[t]);
		e.length && f(e[0]) && h++;
		for (let d = 1; d < e.length; d++) {
			const t = e[d - 1], i = e[d], p = t % o, m = (t - p) / o, g = i % o, y = (i - g) / o;
			let v = 0;
			for (; v < 8 && (wt[v] !== y - m || xt[v] !== g - p);) v++;
			if (8 === v) throw new Error("caminho com células não vizinhas");
			const M = a[8 * m + v], b = r[i] - r[t], w = Math.sqrt(M * M + b * b);
			s += w, null !== n && n[t] && n[i] && (u += w), f(i) && !f(t) && h++, b > 0 ? c += b : l -= b;
		}
		return {
			distanciaM: s,
			subidaM: c,
			descidaM: l,
			emViaM: u,
			pontes: h
		};
	}
	function Et(t, e, o, r = !1) {
		const { w: a, codigoCelula: n, fatorDoCodigo: i, via: s } = t, c = t.fatorDaVista, l = r ? (t) => null === s || !s[t] : (t) => 0 === i[n[t]], u = c ? (t) => l(t) || c[t] < 1 : l;
		let h = e % a, f = (e - h) / a;
		const d = o % a, p = (o - d) / a, m = Math.sign(d - h), g = Math.sign(p - f), y = Math.abs(d - h), v = Math.abs(p - f);
		let M = 0, b = 0;
		for (; h !== d || f !== p;) {
			const t = y ? (2 * M + 1) * v : 1 / 0, e = v ? (2 * b + 1) * y : 1 / 0;
			if (t === e) {
				if (u(f * a + h + m) && u((f + g) * a + h)) return !1;
				h += m, f += g, M++, b++;
			} else t < e ? (h += m, M++) : (f += g, b++);
			if (u(f * a + h)) return !1;
		}
		return !0;
	}
	function kt(t, e) {
		const o = e.length;
		if (o <= 2) return Int32Array.from(e);
		const { w: r, dy: a, via: n } = t, i = t.grade.passo, s = t.grade.passo / 2, c = new Float64Array(o), l = new Float64Array(o);
		for (let m = 0; m < o; m++) {
			const t = e[m] % r;
			c[m] = t * i, l[m] = (e[m] - t) / r * a;
		}
		const u = new Uint8Array(o);
		u[0] = 1, u[o - 1] = 1;
		const h = (t) => null !== n && 0 !== n[e[t - 1]] && 0 !== n[e[t]], f = [];
		let d = 0;
		for (let m = 2; m < o; m++) h(m) !== h(m - 1) && (f.push([
			d,
			m - 1,
			h(m - 1)
		]), u[m - 1] = 1, d = m - 1);
		f.push([
			d,
			o - 1,
			h(o - 1)
		]);
		for (const [m, g, y] of f) Ct(t, e, c, l, s, u, m, g, y);
		const p = [];
		for (let m = 0; m < o; m++) u[m] && p.push(e[m]);
		return Int32Array.from(p);
	}
	function Ct(t, e, o, r, a, n, i, s, c) {
		const l = [i, s];
		for (; l.length;) {
			const i = l.pop(), s = l.pop();
			if (i <= s + 1) continue;
			const u = o[s], h = r[s], f = o[i] - u, d = r[i] - h, p = f * f + d * d;
			let m = -1, g = s + 1;
			for (let t = s + 1; t < i; t++) {
				const e = o[t] - u, a = r[t] - h;
				let n = p > 0 ? (e * f + a * d) / p : 0;
				n = n < 0 ? 0 : n > 1 ? 1 : n;
				const i = e - n * f, s = a - n * d, c = i * i + s * s;
				c > m && (m = c, g = t);
			}
			(m > a * a || !Et(t, e[s], e[i], c)) && (n[g] = 1, l.push(s, g, g, i));
		}
	}
	function Dt(t, e) {
		const o = new Uint8Array(t.length), r = e.length;
		for (let a = 0; a < t.length; a++) {
			const n = t[a];
			if (!(n <= e[r - 1])) continue;
			let i = 0;
			for (; n > e[i];) i++;
			o[a] = i + 1;
		}
		return o;
	}
	function It(t, e) {
		return $t(t, e.map((t) => t ? 1 : 0), 1)[0];
	}
	function $t(t, e, o) {
		const r = new Array(o).fill(0);
		for (let a = 0; a < t.h; a++) {
			const n = (t.latN - a * t.dLat) * gt, i = (t.latN - (a + 1) * t.dLat) * gt, s = 40589641 * t.dLon * gt * (Math.sin(n) - Math.sin(i)), c = a * t.w;
			for (let a = 0; a < t.w; a++) {
				const t = e[c + a];
				t >= 1 && t <= o && (r[t - 1] += s);
			}
		}
		return r;
	}
	function Ut(t, e) {
		return e < 0 ? "fora da área de cálculo" : Number.isFinite(t.cotas[e]) ? 255 !== t.codigoCelula[e] || 0 !== t.fatorDoCodigo[255] || t.via && t.via[e] ? null : "na água" : "fora do relevo disponível";
	}
	function Tt(t, e, o) {
		let r = e % t, a = (e - r) / t;
		const n = o % t, i = (o - n) / t, s = Math.sign(n - r), c = Math.sign(i - a), l = Math.abs(n - r), u = Math.abs(i - a);
		let h = 0, f = 0;
		const d = [e];
		for (; r !== n || a !== i;) {
			const e = l ? (2 * h + 1) * u : 1 / 0, o = u ? (2 * f + 1) * l : 1 / 0;
			e === o ? (d.push(a * t + r + s), r += s, a += c, h++, f++) : e < o ? (r += s, h++) : (a += c, f++), d.push(a * t + r);
		}
		return d;
	}
	function Wt(t, e, o, { limiteM: r = 500, buscaM: a = 5e3 } = {}) {
		const { via: n, w: i, h: s, grade: c, codigoCelula: l, fatorDoCodigo: u, dy: h, pontosDaVia: f } = t;
		if (!n || e < 0 || n[e]) return null;
		const d = e % i, p = (e - d) / i, m = o.lat, g = c.dLon * gt * rt * Math.cos(m * gt), y = Math.ceil(a / h), v = Math.ceil(a / g), M = (o.lon - c.lonW) / c.dLon - .5, b = (c.latN - o.lat) / c.dLat - .5, w = [];
		for (let x = Math.max(0, p - y); x <= Math.min(s - 1, p + y); x++) for (let t = Math.max(0, d - v); t <= Math.min(i - 1, d + v); t++) {
			const e = x * i + t;
			if (!n[e]) continue;
			const o = f?.get(e), r = o ? Math.hypot((o[1] - M) * g, (o[0] - b) * h) : Math.hypot((t - M) * g, (x - b) * h);
			r <= a && w.push([r, e]);
		}
		if (!w.length) return {
			distanciaM: null,
			aceita: !1
		};
		w.sort((t, e) => t[0] - e[0]);
		for (const [x, A] of w) {
			const t = Tt(i, e, A);
			if (t.some((t) => {
				return !(n[t] || 255 !== l[t] && (e = l[t], 255 === e || !(128 & e) || 0 !== u[128]));
				var e;
			})) continue;
			const a = f?.get(A), [s, h] = a ? [c.lonW + (a[1] + .5) * c.dLon, c.latN - (a[0] + .5) * c.dLat] : Ft(c, A), d = [[o.lon, o.lat], [Math.round(1e6 * s) / 1e6, Math.round(1e6 * h) / 1e6]];
			if (x > r) return {
				distanciaM: x,
				aceita: !1,
				liberou: 0,
				coordinates: d
			};
			let p = 0;
			for (const e of t) {
				const t = l[e];
				n[e] || 253 === t || 255 === t || 0 !== u[t] || (l[e] = 128 & t, p++);
			}
			return {
				distanciaM: x,
				aceita: !0,
				liberou: p,
				coordinates: d
			};
		}
		return {
			distanciaM: w[0][0],
			aceita: !1,
			liberou: 0,
			coordinates: null,
			atravessaAgua: !0
		};
	}
	function Kt(t, e) {
		const { w: o, h: r, cotas: a, codigoCelula: n, fatorDoCodigo: i, passoH: s, fatorDaRampa: c } = t, l = t.fatorDaVista, u = Lt(t), h = /* @__PURE__ */ new Map(), d = (t) => {
			t && h.set(t, (h.get(t) ?? 0) + 1);
		}, p = (t, e, o, r) => 253 === t ? "relevo" : 0 === u(e) ? l && 0 === l[e] ? "vista" : 255 !== t && 0 === i[I(t)] ? `cobertura:${I(t)}` : "agua" : 0 === c((a[e] - a[o]) / s[r]) ? "declividade" : null;
		for (let f = 0; f < o * r; f++) {
			if (!Number.isFinite(e[f])) continue;
			const t = f % o, a = (f - t) / o;
			for (let i = 0; i < 8; i++) {
				const s = a + wt[i], c = t + xt[i];
				if (s < 0 || s >= r || c < 0 || c >= o) {
					d("borda");
					continue;
				}
				const l = s * o + c;
				Number.isFinite(e[l]) || d(p(n[l], l, f, 8 * a + i));
			}
		}
		const m = [...h].filter(([t]) => "borda" !== t).sort((t, e) => e[1] - t[1]);
		if (!m.length && h.get("borda") && m.push(["borda", h.get("borda")]), !m.length) return null;
		const g = {
			agua: "a água barra; só se atravessa por ponte, onde uma via lida a cruza",
			declividade: "a declividade passa do limite impeditivo da tropa",
			relevo: "falta relevo adiante",
			vista: "todo caminho passa à vista do inimigo",
			borda: "o caminho sairia da área de cálculo"
		}, y = (t) => {
			if (!t.startsWith("cobertura:")) return g[t];
			const e = f[Number(t.slice(10)) - 1];
			return `a cobertura (${e ? e.rotulo.toLowerCase() : "sem nome"}) é impeditiva para esta tropa`;
		}, [v, M] = m[0], b = m[1] && m[1][1] >= M / 4 ? m[1][0] : null;
		return {
			causa: v.startsWith("cobertura:") ? "cobertura" : v,
			frase: b ? `${y(v)}, e ${y(b)}` : y(v)
		};
	}
	function Bt(t, e) {
		if (e < 0) return !1;
		const o = t.codigoCelula[e];
		return 255 !== o && 253 !== o && 0 !== o && 0 === t.fatorDoCodigo[o] && (t.codigoCelula[e] = 0, !0);
	}
	function Rt(t, e) {
		return t && (t.aceita || e) ? t : null;
	}
	function Gt(t, e, o = null) {
		const r = (t) => Math.round(1e6 * t) / 1e6, a = e.map((e) => jt(t.grade, e.lon, e.lat)), n = a.map((e) => Ut(t, e)), i = a.map((o, r) => {
			if (n[r]) return null;
			const a = Bt(t, o);
			return Rt(Wt(t, o, e[r]), a);
		}), s = [];
		s.ligacoes = i;
		for (let c = 0; c + 1 < e.length; c++) {
			const i = a[c], l = a[c + 1];
			if (n[c] || n[c + 1]) {
				const t = n[c] ? c : c + 1;
				s.push({
					semCaminho: !0,
					motivo: `O ponto ${t + 1} está ${n[t]}.`
				});
			} else {
				const { tempo: o, veio: a } = Nt(t, i, { alvo: l }), n = Number.isFinite(o[l]) ? St(t, a, i, l) : null;
				if (n) {
					const a = kt(t, n), i = [[e[c].lon, e[c].lat]];
					for (let e = 1; e + 1 < a.length; e++) {
						const [o, n] = Ft(t.grade, a[e]);
						i.push([r(o), r(n)]);
					}
					i.push([e[c + 1].lon, e[c + 1].lat]), s.push({
						coordinates: i,
						tempoS: o[l],
						...qt(t, n)
					});
				} else {
					const e = Kt(t, o), r = `Não há caminho transitável do ponto ${c + 1} ao ponto ${c + 2}.`;
					s.push({
						semCaminho: !0,
						causa: e?.causa ?? null,
						motivo: !t.vistaProibe || e && "vista" !== e.causa ? e ? `${r} ${e.frase[0].toUpperCase()}${e.frase.slice(1)}.` : r : `Não há caminho fora da vista do inimigo do ponto ${c + 1} ao ponto ${c + 2}. Use Penalizar para ver o menos exposto.`
					});
				}
			}
			o && o((c + 1) / (e.length - 1));
		}
		return s;
	}
	function Ht(t) {
		return 0 === t || 255 === t ? -1 : Math.floor((t - 1) / 7);
	}
	function Jt(t, e, o) {
		const r = Math.max(0, Math.floor(t + 1e-9)), a = Math.min(o - 1, Math.ceil(e - 1e-9) - 1);
		return r <= a ? [r, a] : null;
	}
	function Qt(t, e, o, r) {
		if (!(r > 0)) return t;
		const a = new Uint8Array(e * o);
		for (let i = 0; i < o; i++) {
			const o = i * e;
			for (let n = 0; n < e; n++) {
				let i = 0;
				for (let a = Math.max(0, n - r), s = Math.min(e - 1, n + r); a <= s; a++) t[o + a] > i && (i = t[o + a]);
				a[o + n] = i;
			}
		}
		const n = new Uint8Array(e * o);
		for (let i = 0; i < o; i++) for (let t = 0; t < e; t++) {
			let s = 0;
			for (let n = Math.max(0, i - r), c = Math.min(o - 1, i + r); n <= c; n++) a[n * e + t] > s && (s = a[n * e + t]);
			n[i * e + t] = s;
		}
		return n;
	}
	function Xt(t, e, o) {
		const r = [];
		let a = 0;
		if (!Array.isArray(e) || 0 === e.length) return {
			trechos: r,
			vistoM: a
		};
		const n = function(t) {
			return (e, o) => {
				for (const { grade: r, contagem: a } of t) {
					const t = Math.floor((e - r.lonW) / r.dLon), n = Math.floor((r.latN - o) / r.dLat);
					if (!(t < 0 || t >= r.w || n < 0 || n >= r.h) && Ht(a[n * r.w + t]) > 0) return !0;
				}
				return !1;
			};
		}(e), i = Math.min(...e.map((t) => t.grade.dLon)) / 4, s = Math.min(...e.map((t) => t.grade.dLat)) / 4, c = (t) => Math.round(1e6 * t) / 1e6;
		let l = null, u = !1;
		for (let h = 1; h < (t?.length ?? 0); h++) {
			const e = t[h - 1], f = t[h], d = Math.max(1, Math.ceil(Math.max(Math.abs(f[0] - e[0]) / i, Math.abs(f[1] - e[1]) / s))), p = o(e, f) / d, m = (t) => 0 === t ? e : t === d ? f : [c(e[0] + (f[0] - e[0]) * t / d), c(e[1] + (f[1] - e[1]) * t / d)];
			for (let t = 0; t < d; t++) {
				const o = (t + .5) / d;
				n(e[0] + (f[0] - e[0]) * o, e[1] + (f[1] - e[1]) * o) ? (a += p, l ? u && l.pop() : (l = [m(t)], r.push(l)), l.push(m(t + 1)), u = t + 1 < d) : l = null;
			}
		}
		return {
			trechos: r,
			vistoM: a
		};
	}
	Object.freeze([
		0,
		25,
		50,
		100,
		200,
		500
	]), Object.freeze([
		"visivel",
		"morto",
		"altura"
	]), Object.freeze({
		visivel: "Visível",
		morto: "Ângulo morto",
		altura: "Altura para ser visto"
	}), Object.freeze([
		"#5fd35f",
		"#1f9e3a",
		"#0b5d22"
	]), Object.freeze([
		"#1a9850",
		"#91cf60",
		"#d9ef8b",
		"#fee08b",
		"#fc8d59",
		"#d73027",
		"#7f0000"
	]), Object.freeze([
		"Visível no chão",
		"Até 25 m",
		"25 a 50 m",
		"50 a 100 m",
		"100 a 200 m",
		"200 a 500 m",
		"Acima de 500 m"
	]), Object.freeze([
		{
			n: 1,
			modos: ["visivel"]
		},
		{
			n: 2,
			modos: ["visivel"]
		},
		{
			n: 3,
			modos: ["visivel"]
		},
		{
			n: 4,
			modos: ["visivel", "morto"]
		},
		...Array.from({ length: 7 }, (t, e) => ({
			n: 5 + e,
			modos: ["altura"]
		}))
	]), Object.freeze(["proibir", "penalizar"]);
	const Yt = Math.PI / 180;
	function Zt(t, e) {
		const o = t[1] * Yt, r = e[1] * Yt, a = Math.sin((r - o) / 2) ** 2 + Math.cos(o) * Math.cos(r) * Math.sin((e[0] - t[0]) * Yt / 2) ** 2;
		return 12742e3 * Math.asin(Math.sqrt(Math.min(1, a)));
	}
	function te(t, e, o, a) {
		if (!a || !Array.isArray(a.grades) || 0 === a.grades.length) return null;
		const n = function(t, e, { margem: o = 1 } = {}) {
			const { lonW: a, latN: n, dLon: i, dLat: s, w: c, h: l } = t, u = new Uint8Array(c * l), h = function(t) {
				const e = [];
				for (const o of Array.isArray(t) ? t : []) try {
					e.push(r(o));
				} catch {}
				return e;
			}(e);
			for (const { grade: r, contagem: d } of h) {
				const t = new Uint8Array(r.w * r.h);
				for (let o = 0; o < t.length; o++) {
					const e = Ht(d[o]);
					e > 0 && (t[o] = e);
				}
				const e = Qt(t, r.w, r.h, o), h = new Int32Array(c).fill(-1), f = new Int32Array(c);
				for (let o = 0; o < c; o++) {
					const t = Jt((a + o * i - r.lonW) / r.dLon, (a + (o + 1) * i - r.lonW) / r.dLon, r.w);
					t && ([h[o], f[o]] = t);
				}
				const p = new Int32Array(l).fill(-1), m = new Int32Array(l);
				let g = 1 / 0, y = -1;
				for (let o = 0; o < l; o++) {
					const t = Jt((r.latN - (n - o * s)) / r.dLat, (r.latN - (n - (o + 1) * s)) / r.dLat, r.h);
					t && ([p[o], m[o]] = t, g = Math.min(g, t[0]), y = Math.max(y, t[1]));
				}
				if (y < 0) continue;
				const v = new Uint8Array((y - g + 1) * c);
				for (let o = g; o <= y; o++) {
					const t = o * r.w, a = (o - g) * c;
					for (let o = 0; o < c; o++) {
						if (h[o] < 0) continue;
						let r = 0;
						for (let a = h[o]; a <= f[o]; a++) e[t + a] > r && (r = e[t + a]);
						v[a + o] = r;
					}
				}
				for (let o = 0; o < l; o++) if (!(p[o] < 0)) for (let t = 0; t < c; t++) {
					let e = 0;
					for (let r = p[o]; r <= m[o]; r++) {
						const o = v[(r - g) * c + t];
						o > e && (e = o);
					}
					if (e > 0) {
						const r = o * c + t;
						u[r] = Math.min(255, u[r] + e);
					}
				}
			}
			let f = 0;
			for (let r = 0; r < u.length; r++) u[r] > 0 && f++;
			return {
				vistos: u,
				usadas: h.length,
				celulasVistas: f,
				lidas: h
			};
		}(e, a.grades);
		if (0 === n.usadas) return null;
		const i = o.map((t) => jt(e, t.lon, t.lat));
		return t.fatorDaVista = function(t, { modo: e, peso: o }, r = []) {
			const a = new Float32Array(t.length);
			for (let n = 0; n < t.length; n++) {
				const r = t[n];
				a[n] = 0 === r ? 1 : "penalizar" === e ? 1 / (1 + o * r) : 0;
			}
			for (const n of r) n >= 0 && n < a.length && (a[n] = 1);
			return a;
		}(n.vistos, a, i), t.vistaProibe = "penalizar" !== a.modo, n;
	}
	function ee(t, e = () => {}) {
		const { modo: o, pontos: r, periodo: a, parametros: n, zoom: i, tiles: p, coberturaTiles: b, passo: w } = t;
		if ("alcance" !== o && "trajeto" !== o) throw new Error(`Modo desconhecido: ${o}`);
		if (!v.includes(a)) throw new Error(`Período desconhecido: ${a}`);
		const x = function(t) {
			const e = [];
			if (!t || "object" != typeof t) return ["Parâmetros ausentes."];
			const o = t.velocidadeKmh ?? {};
			_(o.dia) || e.push("A velocidade de dia precisa ser um número maior que zero."), _(o.noite) || e.push("A velocidade de noite precisa ser um número maior que zero.");
			const r = t.rampa ?? {};
			M.includes(r.curva) || e.push("A curva de declividade precisa ser \"tobler\" ou \"linear\".");
			for (const [i, s] of [
				["fimAdequadoPct", "fim do adequado"],
				["impeditivoPct", "início do impeditivo"],
				["restritivoAcimaPct", "restritivo acima de"]
			]) z(r[i] ?? null) || e.push(`A declividade "${s}" precisa ser vazia ou um número maior ou igual a zero.`);
			"linear" === r.curva && ("number" != typeof r.fimAdequadoPct || "number" != typeof r.impeditivoPct ? e.push("A queda linear precisa do fim do adequado e do início do impeditivo.") : r.fimAdequadoPct < r.impeditivoPct || e.push("O fim do adequado precisa ser menor que o início do impeditivo.")), "number" == typeof t.fatorRestritivo && t.fatorRestritivo > 0 && t.fatorRestritivo <= 1 || e.push("O fator do restritivo precisa estar entre 0 (exclusive) e 1.");
			const a = t.cobertura ?? {};
			for (const { id: i, rotulo: s } of f) m.includes(a[i]) || e.push(`A cobertura "${s}" precisa ser adequado, restritivo ou impeditivo.`);
			for (const { id: i, rotulo: s } of d) {
				const o = t.hidrografia?.[i];
				void 0 === o || m.includes(o) || e.push(`A hidrografia "${s}" precisa ser adequado, restritivo ou impeditivo.`);
			}
			const n = t.estradaKmh;
			void 0 !== n && (n && "object" == typeof n ? (void 0 === n.dia || _(n.dia) || e.push("A velocidade em estrada de dia precisa ser um número maior que zero."), void 0 === n.noite || _(n.noite) || e.push("A velocidade em estrada de noite precisa ser um número maior que zero.")) : e.push("A velocidade em estrada precisa ter o dia e a noite."));
			for (const { id: i, rotulo: s } of g) {
				const o = t.vias?.[i];
				void 0 === o || y.includes(o) || e.push(`A via "${s}" precisa ser adequado, restritivo ou não conta.`);
			}
			return e;
		}(n);
		if (x.length) throw new Error(x.join(" "));
		if (!Array.isArray(r) || r.length < ("trajeto" === o ? 2 : 1)) throw new Error("trajeto" === o ? "O trajeto precisa de ao menos dois pontos." : "O alcance precisa de um ponto.");
		const A = "alcance" === o ? Vt(t.temposH) : null, P = function(t, e, o = 4e6) {
			if (!(e > 0)) throw new Error("passo precisa ser positivo");
			const { oeste: r, sul: a, leste: n, norte: i } = function(t) {
				const { modo: e, pontos: o } = t;
				if (!Array.isArray(o) || !o.length) throw new Error("O deslocamento precisa de ao menos um ponto.");
				if ("alcance" === e) {
					const { lon: e, lat: r } = o[0], a = zt(t).raioM / rt * yt, n = a / Math.cos(r * gt);
					return {
						oeste: e - n,
						sul: r - a,
						leste: e + n,
						norte: r + a
					};
				}
				let r = 180, a = -180, n = 90, i = -90;
				for (const { lon: f, lat: d } of o) r = Math.min(r, f), a = Math.max(a, f), n = Math.min(n, d), i = Math.max(i, d);
				const s = Math.cos((i + n) / 2 * gt), c = rt * gt, l = Math.max((i - n) * c, (a - r) * c * s), u = (Number.isFinite(t.margemDoTrajeto) && t.margemDoTrajeto > 1 ? t.margemDoTrajeto : 1) * Math.max(2e3, .25 * l) / c, h = u / s;
				return {
					oeste: r - h,
					sul: n - u,
					leste: a + h,
					norte: i + u
				};
			}(t), s = "alcance" === t.modo ? t.pontos[0] : null, c = Math.cos((s ? s.lat : (i + a) / 2) * gt), l = (t) => {
				const e = t / rt * yt, o = e / c;
				if (s) {
					const t = Math.max(0, Math.ceil((n - s.lon) / o - .5)), r = Math.max(0, Math.ceil((i - s.lat) / e - .5));
					return {
						dLat: e,
						dLon: o,
						w: 2 * t + 1,
						h: 2 * r + 1,
						lonW: s.lon - (t + .5) * o,
						latN: s.lat + (r + .5) * e
					};
				}
				return {
					dLat: e,
					dLon: o,
					w: Math.max(1, Math.ceil((n - r) / o)),
					h: Math.max(1, Math.ceil((i - a) / e)),
					lonW: r,
					latN: i
				};
			};
			let u = e, h = l(u), f = !1;
			return h.w * h.h > o && (u *= 1.001 * Math.sqrt(h.w * h.h / o), h = l(u), f = !0), {
				lonW: h.lonW,
				latN: h.latN,
				dLon: h.dLon,
				dLat: h.dLat,
				w: h.w,
				h: h.h,
				passo: u,
				engrossou: f
			};
		}("alcance" === o ? {
			...t,
			temposH: A
		} : t, w);
		e("relevo", 0);
		const F = function(t, e, o = null) {
			const { lonW: r, latN: a, dLon: n, dLat: i, w: s, h: c } = t, l = new Float32Array(s * c);
			for (let u = 0; u < c; u++) {
				const t = a - (u + .5) * i, h = u * s;
				for (let o = 0; o < s; o++) l[h + o] = e(t, r + (o + .5) * n);
				!o || 63 & ~u || o(u / c);
			}
			return o && o(1), l;
		}(P, function(t, e) {
			if (!e.length) return () => NaN;
			let o = 1 / 0, r = 1 / 0, a = -1 / 0, n = -1 / 0;
			for (const u of e) o = Math.min(o, u.x), r = Math.min(r, u.y), a = Math.max(a, u.x), n = Math.max(n, u.y);
			const i = a - o + 1, s = new Array(i * (n - r + 1)).fill(null);
			for (const u of e) s[(u.y - r) * i + (u.x - o)] = u;
			const c = e[0].largura, l = (t, e) => t < o || t > a || e < r || e > n ? null : s[(e - r) * i + (t - o)];
			return (e, o) => {
				const r = function(t, e, o, r) {
					const a = 2 ** o, n = Math.max(-85.051129, Math.min(85.051129, e)), i = (function(t) {
						const e = t + 180;
						if (e >= 0 && e < 360) {
							const t = e + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * a, s = Math.sin(n * Math.PI / 180), c = (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * a, l = Math.min(a - 1, Math.max(0, Math.floor(i))), u = Math.min(a - 1, Math.max(0, Math.floor(c))), h = (t) => Math.min(r, Math.max(0, t * r));
					return {
						z: o,
						x: l,
						y: u,
						px: h(i - l),
						py: h(c - u)
					};
				}(o, e, t, c), a = l(r.x, r.y);
				return a ? function(t, e, o, r, a, n, i) {
					const s = r - .5, c = a - .5;
					if (s >= 0 && c >= 0 && s <= t.largura - 1 && c <= t.altura - 1) return u(t, r, a);
					const l = Math.floor(s), f = Math.floor(c), d = h(i, n, e, o, l, f), p = h(i, n, e, o, l + 1, f), m = h(i, n, e, o, l, f + 1), g = h(i, n, e, o, l + 1, f + 1);
					if (!(d >= -1 / 0 && p >= -1 / 0 && m >= -1 / 0 && g >= -1 / 0)) return u(t, r, a);
					const y = s - l, v = c - f;
					return (d * (1 - y) + p * y) * (1 - v) + (m * (1 - y) + g * y) * v;
				}(a, r.x, r.y, r.px, r.py, c, l) : NaN;
			};
		}(i, p ?? []), (t) => e("relevo", t));
		e("cobertura", 0);
		const O = function(t, e, o = null) {
			const r = new Uint8Array(t.w * t.h), a = {
				classes: r,
				cruzamentos: /* @__PURE__ */ new Float64Array(4096)
			};
			return ot(t, e, ["cobertura", $], a, (t, e) => {
				const o = t === $;
				for (let r = 0; r < e.length; r++) {
					const t = e.feature(r);
					if (o) {
						2 === t.type ? et(t.loadGeometry(), a) : 3 === t.type && U.has(t.properties.class) && Z(t.loadGeometry(), 255, a);
						continue;
					}
					if (3 !== t.type) continue;
					const n = B(t.properties);
					n && Z(t.loadGeometry(), n, a);
				}
			}, o), r;
		}(P, b ?? [], (t) => e("cobertura", t)), L = function(t) {
			const e = /* @__PURE__ */ new Float64Array(256);
			let o = 0;
			for (let i = 0; i < t.length; i++) e[I(t[i])]++, 255 !== t[i] && 128 & t[i] && o++;
			const r = t.length || 1, a = (t) => 100 * t / r, n = {};
			return f.forEach((t, o) => {
				n[t.id] = a(e[o + 1]);
			}), {
				semClassePct: a(e[0]),
				aguaPct: a(e[255]),
				cursoDaguaPct: a(o),
				porClasse: n
			};
		}(O);
		let N = null, S = null, q = null;
		if (Array.isArray(t.viasTiles)) {
			q = /* @__PURE__ */ new Map(), N = function(t, e, o = null, { pontos: r = null } = {}) {
				const a = new Uint8Array(t.w * t.h), n = { classes: a }, i = r ? (t, e, o, [a, n, i, s]) => {
					const c = i - a, l = s - n, u = c * c + l * l;
					let h = u > 0 ? ((e - a) * c + (o - n) * l) / u : 0;
					h = h < 0 ? 0 : h > 1 ? 1 : h;
					const f = a + c * h, d = n + l * h, p = (f - e) ** 2 + (d - o) ** 2, m = r.get(t);
					(!m || p < m[2]) && r.set(t, Float64Array.of(f, d, p));
				} : null;
				return ot(t, e, ["vias"], n, (t, e) => {
					for (let o = 0; o < e.length; o++) {
						const t = e.feature(o);
						if (2 !== t.type) continue;
						const r = at[Number(t.properties?.via)];
						if (!r) continue;
						const s = r | (1 === Number(t.properties?.ponte) ? 8 : 0);
						et(t.loadGeometry(), n, (t, e, o, r) => {
							a[t] |= s, i && i(t, e, o, r);
						});
					}
				}, o), a;
			}(P, t.viasTiles, null, { pontos: q });
			const e = function(t, e, o, r, { raioPontoM: a = 50 } = {}) {
				const { w: n, h: i, dLat: s, dLon: c, latN: l } = t, u = {
					bloqueios: 0,
					celulasFechadas: 0,
					pontesFechadas: 0
				};
				if (!Array.isArray(r) || 0 === r.length) return u;
				const h = (t) => Boolean(7 & e[t] && o && st(o[t])), f = (t) => {
					if (!(7 & e[t])) return !1;
					if (h(t)) {
						const o = [t], r = /* @__PURE__ */ new Set([t]);
						for (u.pontesFechadas++; o.length;) {
							const t = o.pop();
							e[t] = 0, u.celulasFechadas++;
							const a = t % n;
							for (const i of [
								t - n,
								t + n,
								a > 0 ? t - 1 : -1,
								a < n - 1 ? t + 1 : -1
							]) i < 0 || i >= e.length || r.has(i) || !h(i) || (r.add(i), o.push(i));
						}
						return !0;
					}
					return e[t] = 0, u.celulasFechadas++, !0;
				}, d = s * it * rt;
				for (const p of r) {
					const e = p?.geometria;
					if (!e || !Array.isArray(e.coordinates)) continue;
					let o = !1;
					const r = (t, e) => {
						t < 0 || t >= i || e < 0 || e >= n || f(t * n + e) && (o = !0);
					};
					for (const a of ft(e)) {
						const e = a.map((t) => Array.isArray(t) ? t.filter(mt) : []).filter((t) => t.length >= 3);
						e.length && (ht(t, e, r), ut(t, e.map((t) => [...t, t[0]]), r));
					}
					ut(t, dt(e).map((t) => Array.isArray(t) ? t.filter(mt) : []), r);
					for (const n of pt(e).filter(mt)) {
						const e = n[1], o = c * it * rt * Math.cos(e * it), i = Math.max(1, Math.ceil(a / d)), u = Math.max(1, Math.ceil(a / o)), h = (l - e) / s, f = (n[0] - t.lonW) / c, p = Math.floor(h), m = Math.floor(f);
						for (let t = p - i; t <= p + i; t++) for (let e = m - u; e <= m + u; e++) {
							const n = Math.max(0, t - h, h - (t + 1)) * d, i = Math.max(0, e - f, f - (e + 1)) * o;
							(t === p && e === m || Math.hypot(i, n) <= a) && r(t, e);
						}
					}
					o && u.bloqueios++;
				}
				return u;
			}(P, N, O, t.bloqueios ?? []);
			S = {
				...ct(N, O),
				bloqueiosQueFecharam: e.bloqueios,
				pontesFechadas: e.pontesFechadas
			};
		}
		const E = function(t, e, o, r, a, n = null, i = "a_pe", s = null) {
			const { w: c, h: l, latN: u, dLat: h, dLon: d } = t, p = r.velocidadeKmh[a];
			if (!(p > 0)) throw new Error(`Velocidade inválida para o período ${a}.`);
			const m = (/* @__PURE__ */ new Float64Array(256)).fill(1);
			f.forEach(({ id: t }, e) => {
				const o = r.cobertura[t];
				m[e + 1] = "impeditivo" === o ? 0 : "restritivo" === o ? r.fatorRestritivo : 1;
			});
			const y = (t) => "impeditivo" === t ? 0 : "restritivo" === t ? r.fatorRestritivo : 1;
			m[255] = y(j(r, "massa_dagua"));
			const v = y(j(r, "curso_dagua"));
			for (let g = 0; g <= f.length; g++) m[128 | g] = m[g] * v;
			m[253] = 0;
			const M = c * l, b = new Uint8Array(M);
			for (let f = 0; f < M; f++) b[f] = Number.isFinite(e[f]) ? o[f] : 253;
			const w = h * gt * rt, x = (t) => d * gt * rt * Math.cos(t * gt), A = new Float64Array(8 * l);
			let P = 1 / 0;
			for (let f = 0; f < l; f++) {
				const t = x(u - (f + .5) * h), e = x(u - f * h), o = x(u - (f + 1) * h);
				P = Math.min(P, t, e, o);
				const r = Math.hypot(w, e), a = Math.hypot(w, o);
				A.set([
					w,
					r,
					t,
					a,
					w,
					a,
					t,
					r
				], 8 * f);
			}
			const _ = /* @__PURE__ */ new Int32Array(8);
			for (let f = 0; f < 8; f++) _[f] = wt[f] * c + xt[f];
			const z = p / 3.6;
			let F = null, O = 0, L = !1;
			const N = Float64Array.of(0, 1, r.fatorRestritivo);
			if (n) {
				const { estradaKmh: t, vias: e } = V(r, i);
				O = t[a] / 3.6;
				let o = 0, s = 0;
				for (const { id: r } of g) "adequado" === e[r] ? o |= nt[r] : "restritivo" === e[r] && (s |= nt[r]);
				F = new Uint8Array(M);
				for (let r = 0; r < M; r++) {
					const t = n[r];
					if (!t || 253 === b[r]) continue;
					const e = t & o ? 1 : t & s ? 2 : 0;
					e && (F[r] = e, L = !0);
				}
				L || (F = null);
			}
			let S = null;
			if (F) {
				S = new Uint8Array(M);
				for (let t = 0; t < M; t++) {
					if (!F[t]) continue;
					const e = b[t];
					(255 === e || 128 & e && 0 === v) && (S[t] = 1);
				}
			}
			const q = F ? O * Mt(V(r, i).vias, r.fatorRestritivo) : 0;
			return {
				grade: t,
				w: c,
				h: l,
				cotas: e,
				codigoCelula: b,
				fatorDoCodigo: m,
				passoH: A,
				deslocamentoIndice: _,
				vBase: z,
				vMax: Math.max(z * _t(r.rampa), q),
				fatorDaRampa: Pt(r.rampa, r.fatorRestritivo),
				dxMin: P,
				dy: w,
				via: F,
				fatorDaVia: N,
				vEstrada: O,
				bitsDasVias: n,
				ponteCelula: S,
				pontosDaVia: s,
				fatorDaVista: null,
				vistaProibe: !1
			};
		}(P, F, O, n, a, N, t.tropa, q), k = te(E, P, r, t.vista), C = {
			celulaM: P.passo,
			engrossou: P.engrossou,
			semCoberturaPct: L.semClassePct
		};
		if (S && (C.vias = S), "alcance" === o) {
			const e = zt({
				...t,
				temposH: A
			});
			e.cortado && (C.caixaCortada = {
				raioKm: e.raioM / 1e3,
				pedidoKm: e.pedidoM / 1e3
			});
		}
		if (k && (C.vista = {
			analises: k.usadas,
			modo: E.vistaProibe ? "proibir" : "penalizar",
			peso: t.vista.peso,
			celulasVistas: k.celulasVistas
		}), "alcance" === o) {
			e("propagacao", 0);
			const { faixas: a, ligacao: n, causa: i } = function(t, e, o, r = null) {
				const a = jt(t.grade, e.lon, e.lat), n = Ut(t, a);
				if (n) throw new At(`O ponto de partida está ${n}.`, 0);
				const i = Bt(t, a), s = Wt(t, a, e), c = o.map((t) => 3600 * t), { tempo: l, extraidos: u } = Nt(t, a, {
					tMaxS: c[c.length - 1],
					aoProgredir: r
				}), h = u < 10 ? Kt(t, l) : null;
				return {
					tempo: l,
					faixas: Dt(l, c),
					ligacao: Rt(s, i),
					causa: h
				};
			}(E, r[0], A, (t) => e("propagacao", t));
			if (n && (C.ligacoes = [n]), i && (C.causaSemAlcance = i.frase), t.parcial) {
				const t = a.map((t) => t ? 1 : 0);
				return {
					modo: o,
					parcial: !0,
					alcance: t,
					grade: {
						lonW: P.lonW,
						latN: P.latN,
						dLon: P.dLon,
						dLat: P.dLat,
						w: P.w,
						h: P.h,
						passo: P.passo
					},
					resumo: {
						...C,
						temposH: A,
						areaKm2: It(P, t)
					}
				};
			}
			const u = Array.isArray(t.internas) ? t.internas : [], h = u.length ? function(t, e, o = []) {
				const { w: r, h: a, lonW: n, latN: i, dLon: s, dLat: c } = t, l = new Uint8Array(r * a), u = o.length;
				for (let h = 0; h < a; h++) {
					const t = i - (h + .5) * c;
					for (let a = 0; a < r; a++) {
						const i = h * r + a, c = n + (a + .5) * s;
						let f = 0;
						for (let e = 0; e < u; e++) {
							const r = jt(o[e].grade, c, t);
							if (r >= 0 && o[e].alcance[r]) {
								f = e + 1;
								break;
							}
						}
						!f && e[i] && (f = u + 1), l[i] = f;
					}
				}
				return l;
			}(P, a, u) : a, f = u.length ? [...u.map((t) => t.tempoH), ...A] : A, d = $t(P, h, f.length), p = u.length ? [...u.map((t) => t.areaKm2), It(P, a)] : d.map((t, e) => d.slice(0, e + 1).reduce((t, e) => t + e, 0)), m = u.length ? [...u.map((t) => t.celulaM), P.passo] : f.map(() => P.passo);
			return {
				modo: o,
				grade: l(P, h),
				resumo: {
					...C,
					temposH: f,
					areaKm2PorFaixa: d,
					areaKm2AteFaixa: p,
					celulaMPorFaixa: m
				},
				poligonos: c(() => function(t, e, o = 16, r = null) {
					const { w: a, h: n, lonW: i, latN: c, dLon: l, dLat: u } = t, h = new Uint8Array(a * n), f = (t) => Math.round(1e6 * t) / 1e6, d = [];
					for (const p of function(t) {
						const e = /* @__PURE__ */ new Uint8Array(17);
						for (let r = 0; r < t.length; r++) {
							const o = t[r];
							o >= 1 && o <= 16 && (e[o] = 1);
						}
						const o = [];
						for (let r = 1; r <= 16; r++) e[r] && o.push(r);
						return o;
					}(e)) {
						if (p > o) break;
						for (let t = 0; t < e.length; t++) h[t] = e[t] === p ? 1 : 0;
						d.push({
							faixa: p,
							coordinates: s(h, a, n, r).map((t) => t.map((t) => t.map(([t, e]) => [f(i + t * l), f(c - e * u)])))
						});
					}
					return d;
				}(P, h, f.length).map(({ faixa: t, coordinates: e }) => ({
					classe: t,
					coordinates: e
				})))
			};
		}
		e("trajeto", 0);
		const D = Gt(E, r, (t) => e("trajeto", t * (k ? .5 : 1)));
		if (D.ligacoes?.some(Boolean) && (C.ligacoes = D.ligacoes), k) {
			let t = 0;
			D.forEach((t, e) => {
				if (t.semCaminho || E.vistaProibe) return;
				const o = function(t, e, o) {
					const { grade: r, w: a, h: n } = t, i = new Float32Array(a * n), s = (o ?? []).map(([t, e]) => jt(r, t, e));
					for (let u = 0; u + 1 < s.length; u++) if (!(s[u] < 0 || s[u + 1] < 0)) for (const t of Tt(a, s[u], s[u + 1])) i[t] = 1;
					const c = t.fatorDaVista, l = t.vistaProibe;
					t.fatorDaVista = i, t.vistaProibe = !1;
					try {
						let o = 0;
						for (const r of Gt(t, e)) {
							if (r.semCaminho || !Number.isFinite(r.tempoS)) return null;
							o += r.tempoS;
						}
						return o;
					} finally {
						t.fatorDaVista = c, t.vistaProibe = l;
					}
				}(E, [r[e], r[e + 1]], t.coordinates);
				null !== o && o <= t.tempoS && (t.tempoS = o);
			});
			for (const e of D) {
				if (e.semCaminho) continue;
				const o = Xt(e.coordinates, k.lidas, Zt);
				e.vistoM = o.vistoM, e.trechosVistos = o.trechos, t += o.vistoM;
			}
			E.fatorDaVista = null, E.vistaProibe = !1;
			const o = Gt(E, r, (t) => e("trajeto", .5 + .5 * t));
			let a = 0, n = 0, i = 0, s = !0;
			o.forEach((t, e) => {
				t.semCaminho ? s = !1 : (a += t.tempoS, n += t.distanciaM, i += Xt(t.coordinates, k.lidas, Zt).vistoM, D[e] && !D[e].semCaminho && (D[e].rapido = t.coordinates));
			}), C.vista.vistoTotalM = t, C.vista.semDesenfiar = s ? {
				tempoTotalS: a,
				distanciaTotalM: n,
				vistoM: i
			} : null;
		}
		const T = [];
		let W = 0, K = 0;
		D.forEach((t, e) => {
			t.semCaminho ? T.push(e) : (W += t.tempoS, K += t.distanciaM);
		});
		const R = 0 === T.length;
		return {
			modo: o,
			pernas: D,
			resumo: {
				...C,
				tempoTotalS: R ? W : null,
				distanciaTotalM: R ? K : null,
				pernasSemCaminho: T
			}
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: t }) => {
		try {
			const o = await Y(t?.coberturaTiles ?? []), r = Array.isArray(t?.viasTiles) ? await Y(t.viasTiles) : void 0, a = ee({
				...t,
				coberturaTiles: o,
				viasTiles: r
			}, (t, e) => self.postMessage({
				tipo: "progresso",
				etapa: t,
				fracao: e
			})), n = a.poligonos ? [(e = a.poligonos).estrutura.buffer, e.xy.buffer] : [];
			a.alcance && n.push(a.alcance.buffer), self.postMessage({
				tipo: "pronto",
				...a
			}, n);
		} catch (o) {
			self.postMessage({
				tipo: "erro",
				mensagem: o?.message ?? String(o),
				ponto: o?.ponto ?? null
			});
		}
		var e;
	});
})();
