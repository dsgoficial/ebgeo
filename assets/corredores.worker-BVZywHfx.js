(function() {
	function t(t, e, r) {
		const { largura: o, altura: a, cotas: n } = t, i = Math.max(0, Math.min(o - 1, e - .5)), s = Math.max(0, Math.min(a - 1, r - .5)), c = Math.floor(i), u = Math.floor(s), l = Math.min(o - 1, c + 1), h = Math.min(a - 1, u + 1), d = i - c, f = s - u;
		return (n[u * o + c] * (1 - d) + n[u * o + l] * d) * (1 - f) + (n[h * o + c] * (1 - d) + n[h * o + l] * d) * f;
	}
	function e(t, e, r, o, a, n) {
		let i = 0, s = 0;
		a < 0 ? (i = -1, a += e) : a >= e && (i = 1, a -= e), n < 0 ? (s = -1, n += e) : n >= e && (s = 1, n -= e);
		const c = t(r + i, o + s);
		return c && c.largura === e && c.altura === e ? c.cotas[n * e + a] : void 0;
	}
	const r = 6371e3, o = (Object.freeze([
		"#9ecae1",
		"#4292c6",
		"#2166ac",
		"#08306b"
	]), Object.freeze([
		"1 sensor",
		"2 sensores",
		"3 sensores",
		"4 sensores ou mais"
	]), (t) => 8 === t ? 1 : t << 1), a = (t) => 1 === t ? 8 : t >> 1, n = 180 / (6371008.8 * Math.PI);
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * n / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * n)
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
	const i = Object.freeze([
		Object.freeze({
			id: "floresta",
			rotulo: "Floresta",
			overture: "forest"
		}),
		Object.freeze({
			id: "arbusto",
			rotulo: "Arbusto",
			overture: "shrub"
		}),
		Object.freeze({
			id: "campo",
			rotulo: "Campo",
			overture: "grass"
		}),
		Object.freeze({
			id: "cultivo",
			rotulo: "Cultivo",
			overture: "crop"
		}),
		Object.freeze({
			id: "area_umida",
			rotulo: "Área úmida",
			overture: "wetland"
		}),
		Object.freeze({
			id: "mangue",
			rotulo: "Mangue",
			overture: "mangrove"
		}),
		Object.freeze({
			id: "solo_exposto",
			rotulo: "Solo exposto",
			overture: "barren"
		}),
		Object.freeze({
			id: "urbano",
			rotulo: "Urbano",
			overture: "urban"
		}),
		Object.freeze({
			id: "neve",
			rotulo: "Neve",
			overture: "snow"
		}),
		Object.freeze({
			id: "musgo",
			rotulo: "Musgo",
			overture: "moss"
		})
	]), s = Object.freeze([Object.freeze({
		id: "massa_dagua",
		rotulo: "Massa d'água (polígono)"
	}), Object.freeze({
		id: "curso_dagua",
		rotulo: "Curso d'água (linha)"
	})]), c = Object.freeze({
		massa_dagua: "impeditivo",
		curso_dagua: "adequado"
	}), u = Object.freeze([
		"adequado",
		"restritivo",
		"impeditivo"
	]), l = Object.freeze([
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
	]), h = Object.freeze([
		"adequado",
		"restritivo",
		"nao_conta"
	]), d = Object.freeze(["dia", "noite"]), f = Object.freeze(["tobler", "linear"]), p = Object.freeze({
		floresta: "restritivo",
		arbusto: "adequado",
		campo: "adequado",
		cultivo: "adequado",
		area_umida: "restritivo",
		mangue: "restritivo",
		solo_exposto: "adequado",
		urbano: "adequado",
		neve: "adequado",
		musgo: "adequado"
	}), m = Object.freeze({
		floresta: "impeditivo",
		arbusto: "adequado",
		campo: "adequado",
		cultivo: "adequado",
		area_umida: "impeditivo",
		mangue: "impeditivo",
		solo_exposto: "adequado",
		urbano: "restritivo",
		neve: "adequado",
		musgo: "adequado"
	}), M = (Object.freeze({
		...m,
		arbusto: "restritivo"
	}), Object.freeze({
		estrada: "adequado",
		carreador: "adequado",
		trilha: "adequado"
	})), g = Object.freeze({
		estrada: "adequado",
		carreador: "restritivo",
		trilha: "nao_conta"
	}), y = Object.freeze({
		a_pe: {
			velocidadeKmh: {
				dia: 2.5,
				noite: 1.5
			},
			estradaKmh: {
				dia: 4,
				noite: 3
			},
			vias: M,
			rampa: {
				curva: "tobler",
				fimAdequadoPct: null,
				impeditivoPct: null,
				restritivoAcimaPct: 45
			},
			fatorRestritivo: .4,
			cobertura: p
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
			vias: g,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: m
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
			vias: g,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: m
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
			vias: g,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 30,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: m
		}
	}), v = (t) => "number" == typeof t && Number.isFinite(t) && t > 0, b = (t) => null === t || "number" == typeof t && Number.isFinite(t) && t >= 0;
	function x(t, e) {
		const r = y[e] ?? y.a_pe, o = t?.estradaKmh ?? {}, a = t?.vias ?? {}, n = {
			dia: v(o.dia) ? o.dia : r.estradaKmh.dia,
			noite: v(o.noite) ? o.noite : r.estradaKmh.noite
		}, i = {};
		for (const { id: s } of l) i[s] = h.includes(a[s]) ? a[s] : r.vias[s];
		return {
			estradaKmh: n,
			vias: i
		};
	}
	function w(t, e) {
		const r = t?.hidrografia?.[e];
		return u.includes(r) ? r : c[e];
	}
	function A(t, e) {
		this.x = t, this.y = e;
	}
	A.prototype = {
		clone() {
			return new A(this.x, this.y);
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
			const e = t.x - this.x, r = t.y - this.y;
			return e * e + r * r;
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
			const e = t[0] * this.x + t[1] * this.y, r = t[2] * this.x + t[3] * this.y;
			return this.x = e, this.y = r, this;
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
			const e = Math.cos(t), r = Math.sin(t), o = e * this.x - r * this.y, a = r * this.x + e * this.y;
			return this.x = o, this.y = a, this;
		},
		_rotateAround(t, e) {
			const r = Math.cos(t), o = Math.sin(t), a = e.x + r * (this.x - e.x) - o * (this.y - e.y), n = e.y + o * (this.x - e.x) + r * (this.y - e.y);
			return this.x = a, this.y = n, this;
		},
		_round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		},
		constructor: A
	}, A.convert = function(t) {
		if (t instanceof A) return t;
		if (Array.isArray(t)) return new A(+t[0], +t[1]);
		if (void 0 !== t.x && void 0 !== t.y) return new A(+t.x, +t.y);
		throw new Error("Expected [x, y] or {x, y} point format");
	};
	var P = class {
		constructor(t, e, r, o, a) {
			for (this.properties = Object.create(null), this.extent = r, this.type = 0, this.id = void 0, this._pbf = t, this._geometry = -1, this._keys = o, this._values = a; t.pos < e;) {
				const e = t.readVarint();
				if (8 === e) this.id = t.readVarint();
				else if (18 === e) {
					const e = t.readVarint() + t.pos;
					for (; t.pos < e;) {
						const e = o[t.readVarint()], r = a[t.readVarint()];
						this.properties[e] = r;
					}
				} else 24 === e ? this.type = t.readVarint() : 34 === e ? (this._geometry = t.pos, t.skip(e)) : t.skip(e);
			}
		}
		loadGeometry() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos, r = [];
			let o, a = 1, n = 0, i = 0, s = 0;
			for (; t.pos < e;) {
				if (n <= 0) {
					const e = t.readVarint();
					if (a = 7 & e, n = e >> 3, 0 === n) continue;
				}
				if (n--, 1 === a) i += t.readSVarint(), s += t.readSVarint(), o && r.push(o), o = [new A(i, s)];
				else if (2 === a) i += t.readSVarint(), s += t.readSVarint(), o && o.push(new A(i, s));
				else {
					if (7 !== a) throw new Error(`unknown command ${a}`);
					o && o.push(o[0].clone());
				}
			}
			return o && r.push(o), r;
		}
		bbox() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos;
			let r = 1, o = 0, a = 0, n = 0, i = 1 / 0, s = -1 / 0, c = 1 / 0, u = -1 / 0;
			for (; t.pos < e;) {
				if (o <= 0) {
					const e = t.readVarint();
					if (r = 7 & e, o = e >> 3, 0 === o) continue;
				}
				if (o--, 1 === r || 2 === r) a += t.readSVarint(), n += t.readSVarint(), a < i && (i = a), a > s && (s = a), n < c && (c = n), n > u && (u = n);
				else if (7 !== r) throw new Error(`unknown command ${r}`);
			}
			return [
				i,
				c,
				s,
				u
			];
		}
		toGeoJSON(t, e, r) {
			const o = this.extent * Math.pow(2, r), a = this.extent * t, n = this.extent * e, i = this.loadGeometry();
			function s(t) {
				return [360 * (t.x + a) / o - 180, 360 / Math.PI * Math.atan(Math.exp((1 - 2 * (t.y + n) / o) * Math.PI)) - 90];
			}
			function c(t) {
				return t.map(s);
			}
			let u;
			if (1 === this.type) {
				const t = [];
				for (const r of i) t.push(r[0]);
				const e = c(t);
				u = 1 === t.length ? {
					type: "Point",
					coordinates: e[0]
				} : {
					type: "MultiPoint",
					coordinates: e
				};
			} else if (2 === this.type) {
				const t = i.map(c);
				u = 1 === t.length ? {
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
						const r = [];
						let o, a;
						for (let n = 0; n < e; n++) {
							const e = _(t[n]);
							0 !== e && (void 0 === a && (a = e < 0), a === e < 0 ? (o && r.push(o), o = [t[n]]) : o && o.push(t[n]));
						}
						return o && r.push(o), r;
					}(i), e = [];
					for (const r of t) e.push(r.map(c));
					u = 1 === e.length ? {
						type: "Polygon",
						coordinates: e[0]
					} : {
						type: "MultiPolygon",
						coordinates: e
					};
				}
			}
			const l = {
				type: "Feature",
				geometry: u,
				properties: this.properties
			};
			return null != this.id && (l.id = this.id), l;
		}
	};
	function _(t) {
		let e = 0;
		for (let r, o, a = 0, n = t.length, i = n - 1; a < n; i = a++) r = t[a], o = t[i], e += (o.x - r.x) * (r.y + o.y);
		return e;
	}
	P.types = [
		"Unknown",
		"Point",
		"LineString",
		"Polygon"
	];
	var z = class {
		constructor(t, e) {
			for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = t, this._keys = [], this._values = [], this._features = [], void 0 === e && (e = t.length); t.pos < e;) {
				const e = t.readVarint();
				10 === e ? this.name = t.readString() : 18 === e ? (this._features.push(t.pos), t.skip(e)) : 26 === e ? this._keys.push(t.readString()) : 34 === e ? this._values.push(F(t)) : 40 === e ? this.extent = t.readVarint() : 120 === e ? this.version = t.readVarint() : t.skip(e);
			}
			this.length = this._features.length;
		}
		feature(t) {
			if (t < 0 || t >= this._features.length) throw new Error("feature index out of bounds");
			this._pbf.pos = this._features[t];
			const e = this._pbf.readVarint() + this._pbf.pos;
			return new P(this._pbf, e, this.extent, this._keys, this._values);
		}
	};
	function F(t) {
		let e = null;
		const r = t.readVarint() + t.pos;
		for (; t.pos < r;) {
			const r = t.readVarint();
			e = 10 === r ? t.readString() : 21 === r ? t.readFloat() : 25 === r ? t.readDouble() : 32 === r ? t.readVarint(!0) : 40 === r ? t.readVarint() : 48 === r ? t.readSVarint() : 56 === r ? t.readBoolean() : (t.skip(r), null);
		}
		if (null == e) throw new Error("unknown feature value");
		return e;
	}
	var j = class {
		constructor(t, e = t.length) {
			const r = Object.create(null);
			for (; t.pos < e;) {
				const e = t.readVarint();
				if (26 === e) {
					const e = new z(t, t.readVarint() + t.pos);
					e.length && (r[e.name] = e);
				} else t.skip(e);
			}
			this.layers = r;
		}
	};
	const O = 4294967296, V = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8");
	var q = class {
		constructor(t) {
			this.buf = ArrayBuffer.isView(t) ? t : new Uint8Array(t), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
		}
		readFields(t, e, r = this.length) {
			let o;
			for (; o = this.nextField(r);) t(o, e, this);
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
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * O;
			return this.pos += 8, t;
		}
		readSFixed64() {
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * O;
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
			const e = this.buf, r = e[this.pos++];
			if (r < 128) return r;
			let o, a = 127 & r;
			return o = e[this.pos++], a |= (127 & o) << 7, o < 128 ? a : (o = e[this.pos++], a |= (127 & o) << 14, o < 128 ? a : (o = e[this.pos++], a |= (127 & o) << 21, o < 128 ? a : (o = e[this.pos], a |= (15 & o) << 28, function(t, e, r) {
				const o = r.buf;
				let a, n;
				if (n = o[r.pos++], a = (112 & n) >> 4, n < 128) return k(t, a, e);
				if (n = o[r.pos++], a |= (127 & n) << 3, n < 128) return k(t, a, e);
				if (n = o[r.pos++], a |= (127 & n) << 10, n < 128) return k(t, a, e);
				if (n = o[r.pos++], a |= (127 & n) << 17, n < 128) return k(t, a, e);
				if (n = o[r.pos++], a |= (127 & n) << 24, n < 128) return k(t, a, e);
				if (n = o[r.pos++], a |= (1 & n) << 31, n < 128) return k(t, a, e);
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
			return this.pos = t, t - e >= 12 && V ? V.decode(this.buf.subarray(e, t)) : function(t, e, r) {
				let o = "", a = e;
				for (; a < r;) {
					const e = t[a];
					let n, i, s, c = null, u = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
					if (a + u > r) break;
					1 === u ? e < 128 && (c = e) : 2 === u ? (n = t[a + 1], 128 == (192 & n) && (c = (31 & e) << 6 | 63 & n, c <= 127 && (c = null))) : 3 === u ? (n = t[a + 1], i = t[a + 2], 128 == (192 & n) && 128 == (192 & i) && (c = (15 & e) << 12 | (63 & n) << 6 | 63 & i, (c <= 2047 || c >= 55296 && c <= 57343) && (c = null))) : 4 === u && (n = t[a + 1], i = t[a + 2], s = t[a + 3], 128 == (192 & n) && 128 == (192 & i) && 128 == (192 & s) && (c = (15 & e) << 18 | (63 & n) << 12 | (63 & i) << 6 | 63 & s, (c <= 65535 || c >= 1114112) && (c = null))), null === c ? (c = 65533, u = 1) : c > 65535 && (c -= 65536, o += String.fromCharCode(c >>> 10 & 1023 | 55296), c = 56320 | 1023 & c), o += String.fromCharCode(c), a += u;
				}
				return o;
			}(this.buf, e, t);
		}
		readBytes() {
			const t = this.readVarint() + this.pos, e = this.buf.subarray(this.pos, t);
			return this.pos = t, e;
		}
		readPackedVarint(t = [], e) {
			const r = this.readPackedEnd();
			for (; this.pos < r;) t.push(this.readVarint(e));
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
	function k(t, e, r) {
		return r ? 4294967296 * e + (t >>> 0) : 4294967296 * (e >>> 0) + (t >>> 0);
	}
	const E = (t) => 255 === t ? 255 : 127 & t, N = new Map(i.map((t, e) => [t.overture, e + 1])), S = [
		"musgo",
		"mangue",
		"arbusto",
		"campo",
		"cultivo",
		"area_umida",
		"solo_exposto",
		"neve",
		"floresta",
		"urbano"
	], U = (() => {
		const t = /* @__PURE__ */ new Uint8Array(256);
		return S.forEach((e, r) => {
			t[i.findIndex((t) => t.id === e) + 1] = r + 1;
		}), t[255] = 255, t;
	})(), C = Math.PI / 180, D = (t, e) => (t + 180) / 360 * e;
	function I(t, e) {
		const r = Math.sin(Math.max(-85.051129, Math.min(85.051129, t)) * C);
		return (.5 - Math.log((1 + r) / (1 - r)) / (4 * Math.PI)) * e;
	}
	function L(t) {
		const e = t instanceof Uint8Array ? t : new Uint8Array(t);
		return e.length >= 2 && 31 === e[0] && 139 === e[1];
	}
	async function B(t) {
		return Promise.all((t ?? []).map(async (t) => {
			if (!t?.buffer || !L(t.buffer)) return t;
			const e = new Blob([t.buffer]).stream().pipeThrough(new DecompressionStream("gzip"));
			return {
				...t,
				buffer: await new Response(e).arrayBuffer()
			};
		}));
	}
	function T(t, e, r) {
		const { classes: o, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: u, x0Tile: l, kTile: h, cruzamentos: d } = r, f = U[e];
		let p = 1 / 0, m = -1 / 0, M = 0;
		for (const y of t) {
			M += y.length;
			for (const t of y) t.y < p && (p = t.y), t.y > m && (m = t.y);
		}
		d.length < M && (r.cruzamentos = new Float64Array(2 * M));
		const g = r.cruzamentos;
		for (let y = n; y <= i; y++) {
			const r = u[y];
			if (r < p || r > m) continue;
			let n = 0;
			for (const e of t) for (let t = 0, o = e.length - 1; t < e.length; o = t++) {
				const a = e[t], i = e[o];
				a.y > r != i.y > r && (g[n++] = a.x + (r - a.y) * (i.x - a.x) / (i.y - a.y));
			}
			if (n < 2) continue;
			const i = g.subarray(0, n).sort(), d = y * a;
			for (let t = 0; t + 1 < n; t += 2) {
				let r = Math.ceil((i[t] - l) / h), a = Math.ceil((i[t + 1] - l) / h) - 1;
				r < s && (r = s), a > c && (a = c);
				for (let t = r; t <= a; t++) {
					const r = d + t, a = o[r];
					f >= U[E(a)] && (o[r] = 255 === e ? 255 : e | 128 & a);
				}
			}
		}
	}
	function R(t, e, r, o, a, n, i = null) {
		const s = Math.max(1, Math.ceil(4 * Math.max(Math.abs(o - e), Math.abs(r - t))));
		for (let c = 0; c <= s; c++) {
			const u = c / s, l = Math.round(t + (r - t) * u), h = Math.round(e + (o - e) * u);
			l === n.r && h === n.c || (null !== n.r && l !== n.r && h !== n.c && (i && !i(n.r, h) && i(l, n.c) ? a(l, n.c) : a(n.r, h)), a(l, h), n.r = l, n.c = h);
		}
	}
	function K(t, e, r = null) {
		const { classes: o, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: u, x0Tile: l, kTile: h } = e, d = i > n ? (u[i] - u[n]) / (i - n) : e.kLinhaTile;
		if (!(d > 0)) return;
		const f = r ?? ((t) => {
			255 !== o[t] && (o[t] |= 128);
		}), p = (t, e) => t >= n && t <= i && e >= s && e <= c, m = [
			0,
			0,
			0,
			0
		], M = (t, e) => {
			p(t, e) && f(t * a + e, t, e, m);
		};
		for (const g of t) {
			const t = {
				r: null,
				c: null
			};
			for (let e = 0; e + 1 < g.length; e++) {
				const r = g[e], o = g[e + 1], a = (r.x - l) / h, i = n + (r.y - u[n]) / d, s = (o.x - l) / h, c = n + (o.y - u[n]) / d;
				m[0] = i, m[1] = a, m[2] = c, m[3] = s, R(i, a, c, s, M, t, p);
			}
		}
	}
	function W(t, e, r, o, a, n = null) {
		const { lonW: i, latN: s, dLon: c, dLat: u, w: l, h } = t, d = e ?? [], f = /* @__PURE__ */ new Map();
		o.w = l, d.forEach((t, e) => {
			if (!t?.buffer || 0 === t.buffer.byteLength) return;
			if (L(t.buffer)) throw new Error(`tile ${t.z}/${t.x}/${t.y} ainda comprimido`);
			const { yG: p, xG0: m, kG: M } = ((t) => {
				let e = f.get(t);
				if (e) return e;
				const r = 2 ** t, o = new Float64Array(h);
				for (let a = 0; a < h; a++) o[a] = I(s - (a + .5) * u, r);
				return e = {
					n: r,
					yG: o,
					xG0: D(i + .5 * c, r),
					kG: c / 360 * r
				}, f.set(t, e), e;
			})(t.z);
			let g = 0;
			for (; g < h && p[g] < t.y;) g++;
			let y = g - 1;
			for (; y + 1 < h && p[y + 1] < t.y + 1;) y++;
			if (y < g) return;
			const v = Math.max(0, Math.ceil((t.x - m) / M)), b = Math.min(l - 1, Math.ceil((t.x + 1 - m) / M) - 1);
			if (b < v) return;
			const x = new j(new q(new Uint8Array(t.buffer)));
			for (const n of r) {
				const e = x.layers[n];
				if (!e) continue;
				const r = e.extent || 4096, i = new Float64Array(h);
				for (let o = g; o <= y; o++) i[o] = (p[o] - t.y) * r;
				const s = g + 1 < h ? (p[g + 1] - p[g]) * r : 0;
				Object.assign(o, {
					r0: g,
					r1: y,
					c0: v,
					c1: b,
					yNoTile: i,
					x0Tile: (m - t.x) * r,
					kTile: M * r,
					kLinhaTile: s
				}), a(n, e, o);
			}
			n && n((e + 1) / d.length);
		});
	}
	const $ = Object.freeze({
		1: 1,
		2: 2,
		3: 4
	}), G = Object.freeze({
		estrada: 1,
		carreador: 2,
		trilha: 4
	}), X = Math.PI / 180;
	function H(t, [e, r]) {
		return [(t.latN - r) / t.dLat - .5, (e - t.lonW) / t.dLon - .5];
	}
	function J(t, e, r) {
		for (const o of e) {
			if (!Array.isArray(o) || 0 === o.length) continue;
			const e = {
				r: null,
				c: null
			};
			if (1 === o.length) {
				const [e, a] = H(t, o[0]);
				r(Math.round(e), Math.round(a));
				continue;
			}
			for (let a = 0; a + 1 < o.length; a++) {
				const [n, i] = H(t, o[a]), [s, c] = H(t, o[a + 1]);
				R(n, i, s, c, r, e);
			}
		}
	}
	function Q(t, e, r) {
		const { w: o, h: a, lonW: n, latN: i, dLon: s, dLat: c } = t;
		let u = 1 / 0, l = -1 / 0;
		for (const f of e) for (const t of f) u = Math.min(u, t[1]), l = Math.max(l, t[1]);
		const h = Math.max(0, Math.floor((i - l) / c - .5)), d = Math.min(a - 1, Math.ceil((i - u) / c - .5));
		for (let f = h; f <= d; f++) {
			const t = i - (f + .5) * c, a = [];
			for (const r of e) for (let e = 0, o = r.length - 1; e < r.length; o = e++) {
				const n = r[e], i = r[o];
				n[1] > t != i[1] > t && a.push(n[0] + (t - n[1]) * (i[0] - n[0]) / (i[1] - n[1]));
			}
			a.sort((t, e) => t - e);
			for (let e = 0; e + 1 < a.length; e += 2) {
				const t = Math.max(0, Math.ceil((a[e] - n) / s - .5)), i = Math.min(o - 1, Math.ceil((a[e + 1] - n) / s - .5) - 1);
				for (let e = t; e <= i; e++) r(f, e);
			}
		}
	}
	function Y(t) {
		return "Polygon" === t.type ? [t.coordinates] : "MultiPolygon" === t.type ? t.coordinates : [];
	}
	function Z(t) {
		return "LineString" === t.type ? [t.coordinates] : "MultiLineString" === t.type ? t.coordinates : [];
	}
	function tt(t) {
		return "Point" === t.type ? [t.coordinates] : "MultiPoint" === t.type ? t.coordinates : [];
	}
	const et = (t) => Array.isArray(t) && Number.isFinite(t[0]) && Number.isFinite(t[1]), rt = Math.PI / 180, ot = Math.exp(3.5 * .05), at = Int8Array.of(-1, -1, 0, 1, 1, 1, 0, -1), nt = Int8Array.of(0, 1, 1, 1, 0, -1, -1, -1);
	function it(t, e) {
		const r = "tobler" === t.curva, o = Number.isFinite(t.fimAdequadoPct) ? t.fimAdequadoPct / 100 : null, a = Number.isFinite(t.impeditivoPct) ? t.impeditivoPct / 100 : null, n = Number.isFinite(t.restritivoAcimaPct) ? t.restritivoAcimaPct / 100 : 1 / 0, i = null !== o && null !== a ? a - o : 0;
		return (t) => {
			const s = t < 0 ? -t : t;
			if (null !== a && s >= a) return 0;
			let c;
			if (r) {
				const e = t + .05;
				c = Math.exp(-3.5 * ((e < 0 ? -e : e) - .05));
			} else c = null === o || s <= o ? 1 : (a - s) / i;
			return s > n ? c * e : c;
		};
	}
	function st(t, e, r) {
		const o = Math.floor((e - t.lonW) / t.dLon), a = Math.floor((t.latN - r) / t.dLat);
		return o < 0 || a < 0 || o >= t.w || a >= t.h ? -1 : a * t.w + o;
	}
	function ct(t, e) {
		const r = e % t.w, o = (e - r) / t.w;
		return [t.lonW + (r + .5) * t.dLon, t.latN - (o + .5) * t.dLat];
	}
	var ut = class {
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
			const r = this.chaves, o = this.ids;
			let a = this.tamanho++;
			for (; a > 0;) {
				const e = a - 1 >> 1;
				if (r[e] <= t) break;
				r[a] = r[e], o[a] = o[e], a = e;
			}
			r[a] = t, o[a] = e;
		}
		extrair() {
			const t = this.chaves, e = this.ids, r = e[0];
			this.ultimaChave = t[0];
			const o = --this.tamanho;
			if (o > 0) {
				const r = t[o], a = e[o];
				let n = 0;
				for (;;) {
					let a = 2 * n + 1;
					if (a >= o) break;
					if (a + 1 < o && t[a + 1] < t[a] && a++, t[a] >= r) break;
					t[n] = t[a], e[n] = e[a], n = a;
				}
				t[n] = r, e[n] = a;
			}
			return r;
		}
	};
	function lt(t, e) {
		return e < 0 ? "fora da área de cálculo" : Number.isFinite(t.cotas[e]) ? 255 !== t.codigoCelula[e] || 0 !== t.fatorDoCodigo[255] || t.via && t.via[e] ? null : "na água" : "fora do relevo disponível";
	}
	const ht = Math.PI / 180, dt = 180 / Math.PI, ft = Object.freeze([
		Object.freeze({
			id: "ex_cmp",
			rotulo: "Ex Cmp (Exército de Campanha)",
			via: Object.freeze({
				nome: "Divisão",
				sigla: "DE",
				escalao: "XX"
			}),
			corredor: Object.freeze({
				nome: "Brigada",
				sigla: "Bda",
				escalao: "X",
				larguraM: 3e3
			}),
			separacaoMaximaM: 1e4
		}),
		Object.freeze({
			id: "de",
			rotulo: "DE (Divisão de Exército)",
			via: Object.freeze({
				nome: "Brigada",
				sigla: "Bda",
				escalao: "X"
			}),
			corredor: Object.freeze({
				nome: "Unidade",
				sigla: "U",
				escalao: "II",
				larguraM: 1500
			}),
			separacaoMaximaM: 6e3
		}),
		Object.freeze({
			id: "bda",
			rotulo: "Bda (Brigada)",
			via: Object.freeze({
				nome: "Unidade",
				sigla: "U",
				escalao: "II"
			}),
			corredor: Object.freeze({
				nome: "Subunidade",
				sigla: "SU",
				escalao: "I",
				larguraM: 500
			}),
			separacaoMaximaM: 2e3
		})
	]);
	function pt(t) {
		const e = ft.find((e) => e.id === t);
		if (!e) throw new Error(`Escalão planejador desconhecido: ${t}`);
		return e;
	}
	function mt(t, e) {
		const { w: r, h: o, cotas: a, passoH: n, dy: i } = t, s = e % r, c = (e - s) / r;
		if (0 === c || 0 === s || c === o - 1 || s === r - 1) return 0;
		const u = a[e + 1], l = a[e - 1], h = a[e - r], d = a[e + r];
		return Number.isFinite(u) && Number.isFinite(l) && Number.isFinite(h) && Number.isFinite(d) ? Math.hypot((u - l) / (2 * n[8 * c + 2]), (h - d) / (2 * i)) : 0;
	}
	const { semRelevo: gt, agua: yt, curso: vt, rampa: bt, restritivo: xt } = Object.freeze({
		semRelevo: "sem_relevo",
		agua: "agua",
		curso: "curso_dagua",
		rampa: "rampa",
		restritivo: "restritivo"
	});
	function wt(t, e) {
		const r = Math.max(1, e);
		return Object.entries(t ?? {}).map(([t, e]) => ({
			motivo: t,
			pct: 100 * e / r
		})).sort((t, e) => e.pct - t.pct);
	}
	const At = 0x56bc75e2d63100000;
	function Pt(t, e, r, o, a) {
		let n = 0;
		o[0] = 0, a[0] = -0x56bc75e2d63100000, a[1] = At;
		for (let i = 1; i < e; i++) {
			let e = (t[i] + i * i - (t[o[n]] + o[n] * o[n])) / (2 * i - 2 * o[n]);
			for (; e <= a[n];) n--, e = (t[i] + i * i - (t[o[n]] + o[n] * o[n])) / (2 * i - 2 * o[n]);
			n++, o[n] = i, a[n] = e, a[n + 1] = At;
		}
		n = 0;
		for (let i = 0; i < e; i++) {
			for (; a[n + 1] < i;) n++;
			const e = i - o[n];
			r[i] = e * e + t[o[n]];
		}
	}
	function _t(t, e, r) {
		const o = Math.max(e, r), a = new Float64Array(o), n = new Float64Array(o), i = new Float64Array(o + 1), s = new Int32Array(o), c = new Float64Array(e * r);
		let u = !1;
		for (let h = 0; h < e; h++) {
			for (let o = 0; o < r; o++) {
				const r = 1 === t[o * e + h];
				r && (u = !0), a[o] = r ? 0 : At;
			}
			Pt(a, r, n, s, i);
			for (let t = 0; t < r; t++) c[t * e + h] = n[t];
		}
		const l = new Float32Array(e * r);
		if (!u) return l.fill(1 / 0);
		for (let h = 0; h < r; h++) {
			const t = h * e;
			for (let r = 0; r < e; r++) a[r] = c[t + r];
			Pt(a, e, n, s, i);
			for (let r = 0; r < e; r++) l[t + r] = n[r] >= At / 2 ? 1 / 0 : Math.sqrt(n[r]);
		}
		return l;
	}
	const zt = (t, e) => Math.max(0, 2 * t - 1) * e, Ft = (t, e) => (t / e + 1) / 2, jt = Int8Array.of(-1, -1, 0, 1, 1, 1, 0, -1), Ot = Int8Array.of(0, 1, 1, 1, 0, -1, -1, -1), Vt = Math.SQRT2;
	function qt(t, e, r, o, a) {
		if (o < 0) return -1;
		if (t[o]) return o;
		const n = o % e, i = (o - n) / e;
		let s = -1, c = 1 / 0;
		for (let u = 1; u <= a; u++) {
			for (let o = -u; o <= u; o++) for (let a = -u; a <= u; a++) {
				if (Math.max(Math.abs(o), Math.abs(a)) !== u) continue;
				const l = i + o, h = n + a;
				if (l < 0 || h < 0 || l >= r || h >= e) continue;
				const d = l * e + h;
				if (!t[d]) continue;
				const f = o * o + a * a;
				f < c && (c = f, s = d);
			}
			if (s >= 0) return s;
		}
		return -1;
	}
	function kt({ w: t, h: e, dist: r, permitida: o, raioPleno: a, raioAbaixo: n = 0, origem: i, destino: s }) {
		if (i < 0 || s < 0 || !o[i] || !o[s]) return null;
		const c = t * e, u = new Float64Array(c).fill(1 / 0), l = new Int32Array(c).fill(-1), h = new Uint8Array(c), d = new ut(4096), f = s % t, p = (s - f) / t, m = (e) => {
			const r = e % t, o = (e - r) / t, a = Math.abs(r - f), n = Math.abs(o - p);
			return Math.max(a, n) + (Vt - 1) * Math.min(a, n);
		};
		for (u[i] = 0, d.empurrar(m(i), i); d.tamanho > 0;) {
			const i = d.extrair();
			if (h[i]) continue;
			if (h[i] = 1, i === s) break;
			const c = i % t, f = (i - c) / t;
			for (let s = 0; s < 8; s++) {
				const p = f + jt[s], M = c + Ot[s];
				if (p < 0 || M < 0 || p >= e || M >= t) continue;
				const g = p * t + M;
				if (!o[g] || h[g]) continue;
				if (!(1 & ~s || o[f * t + M] || o[p * t + c])) continue;
				const y = r[g], v = 1 + a / Math.max(y, .5) + (y < a ? 6 : 0) + (y < n ? 12 : 0), b = u[i] + (1 & ~s ? 1 : Vt) * v;
				b < u[g] && (u[g] = b, l[g] = i, d.empurrar(b + m(g), g));
			}
		}
		if (!Number.isFinite(u[s])) return null;
		const M = [];
		for (let g = s; -1 !== g; g = l[g]) M.push(g);
		return Int32Array.from(M.reverse());
	}
	function Et(t, e, r, o = 3, a = () => !0) {
		const n = [];
		let i = null;
		for (let s = 0; s < t.length; s++) {
			if (!a(s)) {
				i = null;
				continue;
			}
			const c = e[t[s]];
			c < r && (i && s - i.fim <= o ? (i.fim = s, c < i.menorDist && (i.menorDist = c, i.meio = s)) : (i = {
				inicio: s,
				fim: s,
				menorDist: c,
				meio: s
			}, n.push(i)));
		}
		return n;
	}
	function Nt(t, e, r, o, a) {
		const n = new Uint8Array(r * o);
		for (const l of t) n[l] = 1;
		const i = _t(n, r, o), s = new Uint8Array(r * o), c = Array.from(t);
		for (const l of t) s[l] = 1;
		const u = (t) => {
			s[t] || e[t] || i[t] > a || (s[t] = 1, c.push(t));
		};
		for (let l = 0; l < c.length; l++) {
			const t = c[l], e = t % r, a = (t - e) / r;
			a > 0 && u(t - r), a < o - 1 && u(t + r), e > 0 && u(t - 1), e < r - 1 && u(t + 1);
		}
		return s;
	}
	const St = Math.cos(Math.PI / 6);
	function Ut({ w: t, h: e, i: r, parede: o, teto: a, sentido: n = null }) {
		const i = r % t, s = (r - i) / t, c = n ? Math.hypot(n[0], n[1]) : 0;
		let u = 1 / 0, l = 1 / 0, h = [];
		for (let d = 0; d < 32; d++) {
			const r = Math.PI * d / 32, f = Math.cos(r), p = Math.sin(r);
			if (c > 0 && Math.abs(f * n[0] + p * n[1]) / c > St) continue;
			let m = 0, M = !1;
			const g = [];
			for (const n of [1, -1]) {
				let r = .25, c = -1, u = !1;
				for (; !u && r <= a;) {
					const a = Math.round(i + n * f * r), l = Math.round(s + n * p * r);
					a < 0 || l < 0 || a >= t || l >= e ? (M = !0, u = !0) : o(l * t + a) ? (c = l * t + a, u = !0) : r += .5;
				}
				m += u ? r - .25 : r, g.push(c);
			}
			M ? l = Math.min(l, m) : m < u && (u = m, h = g);
		}
		return {
			fechada: u,
			aberta: l,
			fins: h
		};
	}
	function Ct(t, e) {
		const { eixo: r, w: o, h: a, passo: n, larguraM: i, barreira: s, terreno: c, bloqueadoPor: u } = e, l = i / n + 1, h = Math.ceil(l) + 2, d = zt(t.menorDist, n), f = Math.max(1, Math.round(100 / n)), p = (t) => {
			const e = r[Math.max(0, t - f)], a = r[Math.min(r.length - 1, t + f)];
			return [a % o - e % o, Math.floor(a / o) - Math.floor(e / o)];
		}, m = (e) => {
			const n = {
				fechada: 1 / 0,
				aberta: 1 / 0,
				fins: [],
				meio: t.meio
			};
			for (let i = t.inicio; i <= t.fim; i++) {
				const t = Ut({
					w: o,
					h: a,
					i: r[i],
					parede: e,
					teto: h,
					sentido: p(i)
				});
				t.aberta < n.aberta && (n.aberta = t.aberta), t.fechada < n.fechada && Object.assign(n, {
					fechada: t.fechada,
					fins: t.fins,
					meio: i
				});
			}
			return n;
		}, M = m(c ? (t) => 1 === c[t] : (t) => 1 === s[t]);
		if (M.fechada < l) {
			const t = M.fechada * n;
			return {
				causa: Math.round(t) < i ? "terreno" : "eixo",
				larguraM: t,
				meio: M.meio
			};
		}
		const g = m((t) => 1 === s[t]);
		if (Math.min(M.aberta, g.fechada, g.aberta) < l) return {
			causa: "borda",
			larguraM: d,
			meio: t.meio
		};
		const y = m((t) => 1 === s[t] || u[t] >= 0), v = y.fechada < l ? y.fins.map((t) => t >= 0 ? u[t] : -1).find((t) => t >= 0) : void 0;
		return void 0 === v ? {
			causa: "eixo",
			larguraM: Math.max(i, d),
			meio: t.meio
		} : {
			causa: "vizinho",
			larguraM: d,
			meio: t.meio,
			com: v
		};
	}
	const Dt = Object.freeze({
		ex_cmp: 1500,
		de: 500,
		bda: 250
	});
	function It(t, e) {
		if (1 === t.length) return t[0];
		let r = 0;
		const o = [];
		for (let n = 1; n < t.length; n++) {
			const e = Math.hypot(t[n][0] - t[n - 1][0], t[n][1] - t[n - 1][1]);
			o.push(e), r += e;
		}
		let a = Math.max(0, Math.min(1, e)) * r;
		for (let n = 0; n < o.length; n++) {
			if (a <= o[n] || n === o.length - 1) {
				const e = o[n] > 0 ? Math.min(1, a / o[n]) : 0;
				return [t[n][0] + e * (t[n + 1][0] - t[n][0]), t[n][1] + e * (t[n + 1][1] - t[n][1])];
			}
			a -= o[n];
		}
		return t[t.length - 1];
	}
	const Lt = Object.freeze([
		.25,
		.35,
		.45,
		.55,
		.65,
		.75
	]);
	function Bt(t, e = 24) {
		const r = [];
		for (let o = 0; o <= e; o++) {
			let a = 0, n = 0;
			for (const r of t) {
				const t = It(r, o / e);
				a += t[0], n += t[1];
			}
			r.push([a / t.length, n / t.length]);
		}
		return r;
	}
	const Tt = Math.PI / 180, Rt = (t, e) => (t / e + 1) / 2;
	function Kt(t, e, r = null) {
		const { w: o, cotas: a, codigoCelula: n, fatorDoCodigo: i, passoH: s, vBase: c, fatorDaRampa: u } = t, l = (t) => Boolean(r?.liberadas[t]), h = (t) => l(t) ? r.fatorDaVia[t] || 1 : i[n[t]];
		let d = 0;
		for (let f = 1; f < e.length; f++) {
			const t = e[f - 1], n = e[f], i = Math.floor(t / o), p = n % o - t % o, m = Math.floor(n / o) - i, M = s[8 * i + (m < 0 ? p < 0 ? 7 : p > 0 ? 1 : 0 : m > 0 ? p < 0 ? 5 : p > 0 ? 3 : 4 : p > 0 ? 2 : 6)], g = Number.isFinite(a[n]) && Number.isFinite(a[t]) ? a[n] - a[t] : 0, y = (h(t) + h(n)) / 2;
			if (l(t) && l(n)) {
				d += Math.hypot(M, g) / (r.vEstrada * y);
				continue;
			}
			const v = Math.max(.05, u(g / M) * y);
			d += Math.hypot(M, g) / (c * v);
		}
		return d;
	}
	function Wt(n, c = () => {}) {
		const { aneis: p, partida: m, objetivo: M, periodo: g, parametros: y, zoom: A, tiles: P, coberturaTiles: _, passo: z } = n;
		if (!d.includes(g)) throw new Error(`Período desconhecido: ${g}`);
		const F = function(t) {
			const e = [];
			if (!t || "object" != typeof t) return ["Parâmetros ausentes."];
			const r = t.velocidadeKmh ?? {};
			v(r.dia) || e.push("A velocidade de dia precisa ser um número maior que zero."), v(r.noite) || e.push("A velocidade de noite precisa ser um número maior que zero.");
			const o = t.rampa ?? {};
			f.includes(o.curva) || e.push("A curva de declividade precisa ser \"tobler\" ou \"linear\".");
			for (const [i, s] of [
				["fimAdequadoPct", "fim do adequado"],
				["impeditivoPct", "início do impeditivo"],
				["restritivoAcimaPct", "restritivo acima de"]
			]) b(o[i] ?? null) || e.push(`A declividade "${s}" precisa ser vazia ou um número maior ou igual a zero.`);
			"linear" === o.curva && ("number" != typeof o.fimAdequadoPct || "number" != typeof o.impeditivoPct ? e.push("A queda linear precisa do fim do adequado e do início do impeditivo.") : o.fimAdequadoPct < o.impeditivoPct || e.push("O fim do adequado precisa ser menor que o início do impeditivo.")), "number" == typeof t.fatorRestritivo && t.fatorRestritivo > 0 && t.fatorRestritivo <= 1 || e.push("O fator do restritivo precisa estar entre 0 (exclusive) e 1.");
			const a = t.cobertura ?? {};
			for (const { id: s, rotulo: c } of i) u.includes(a[s]) || e.push(`A cobertura "${c}" precisa ser adequado, restritivo ou impeditivo.`);
			for (const { id: i, rotulo: c } of s) {
				const r = t.hidrografia?.[i];
				void 0 === r || u.includes(r) || e.push(`A hidrografia "${c}" precisa ser adequado, restritivo ou impeditivo.`);
			}
			const n = t.estradaKmh;
			void 0 !== n && (n && "object" == typeof n ? (void 0 === n.dia || v(n.dia) || e.push("A velocidade em estrada de dia precisa ser um número maior que zero."), void 0 === n.noite || v(n.noite) || e.push("A velocidade em estrada de noite precisa ser um número maior que zero.")) : e.push("A velocidade em estrada precisa ter o dia e a noite."));
			for (const { id: i, rotulo: s } of l) {
				const r = t.vias?.[i];
				void 0 === r || h.includes(r) || e.push(`A via "${s}" precisa ser adequado, restritivo ou não conta.`);
			}
			return e;
		}(y);
		if (F.length) throw new Error(F.join(" "));
		const j = pt(n.planejador), O = j.corredor.larguraM, V = function(t) {
			const e = function(t) {
				const e = ft.findIndex((e) => e.id === t);
				return e >= 0 && e + 1 < ft.length ? ft[e + 1] : null;
			}(t);
			return e ? e.corredor.larguraM : pt(t).corredor.larguraM / 2;
		}(j.id), q = !0 === n.restritivoComoBarreira, k = function(t, e, o = 4e6) {
			if (!(e > 0)) throw new Error("passo precisa ser positivo");
			const { oeste: a, sul: n, leste: i, norte: s } = t;
			if (!(i > a && s > n)) throw new Error("A área desenhada não tem extensão.");
			const c = Math.cos((s + n) / 2 * ht), u = (t) => {
				const e = t / r * dt, o = e / c;
				return {
					dLat: e,
					dLon: o,
					w: Math.max(1, Math.ceil((i - a) / o)),
					h: Math.max(1, Math.ceil((s - n) / e))
				};
			};
			let l = e, h = u(l), d = !1;
			return h.w * h.h > o && (l *= 1.001 * Math.sqrt(h.w * h.h / o), h = u(l), d = !0), {
				lonW: a,
				latN: s,
				dLon: h.dLon,
				dLat: h.dLat,
				w: h.w,
				h: h.h,
				passo: l,
				engrossou: d
			};
		}(function(t) {
			let e = 180, r = -180, o = 90, a = -90;
			for (const n of t) for (const [t, i] of n) t < e && (e = t), t > r && (r = t), i < o && (o = i), i > a && (a = i);
			return {
				oeste: e,
				sul: o,
				leste: r,
				norte: a
			};
		}(p), z);
		c("relevo", 0);
		const S = function(t, e, r = null) {
			const { lonW: o, latN: a, dLon: n, dLat: i, w: s, h: c } = t, u = new Float32Array(s * c);
			for (let l = 0; l < c; l++) {
				const t = a - (l + .5) * i, h = l * s;
				for (let r = 0; r < s; r++) u[h + r] = e(t, o + (r + .5) * n);
				!r || 63 & ~l || r(l / c);
			}
			return r && r(1), u;
		}(k, function(r, o) {
			if (!o.length) return () => NaN;
			let a = 1 / 0, n = 1 / 0, i = -1 / 0, s = -1 / 0;
			for (const t of o) a = Math.min(a, t.x), n = Math.min(n, t.y), i = Math.max(i, t.x), s = Math.max(s, t.y);
			const c = i - a + 1, u = new Array(c * (s - n + 1)).fill(null);
			for (const t of o) u[(t.y - n) * c + (t.x - a)] = t;
			const l = o[0].largura, h = (t, e) => t < a || t > i || e < n || e > s ? null : u[(e - n) * c + (t - a)];
			return (o, a) => {
				const n = function(t, e, r, o) {
					const a = 2 ** r, n = Math.max(-85.051129, Math.min(85.051129, e)), i = (function(t) {
						const e = t + 180;
						if (e >= 0 && e < 360) {
							const t = e + 360;
							return (t < 720 ? t - 360 : 0) - 180;
						}
						return ((t + 180) % 360 + 360) % 360 - 180;
					}(t) + 180) / 360 * a, s = Math.sin(n * Math.PI / 180), c = (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * a, u = Math.min(a - 1, Math.max(0, Math.floor(i))), l = Math.min(a - 1, Math.max(0, Math.floor(c))), h = (t) => Math.min(o, Math.max(0, t * o));
					return {
						z: r,
						x: u,
						y: l,
						px: h(i - u),
						py: h(c - l)
					};
				}(a, o, r, l), i = h(n.x, n.y);
				return i ? function(r, o, a, n, i, s, c) {
					const u = n - .5, l = i - .5;
					if (u >= 0 && l >= 0 && u <= r.largura - 1 && l <= r.altura - 1) return t(r, n, i);
					const h = Math.floor(u), d = Math.floor(l), f = e(c, s, o, a, h, d), p = e(c, s, o, a, h + 1, d), m = e(c, s, o, a, h, d + 1), M = e(c, s, o, a, h + 1, d + 1);
					if (!(f >= -1 / 0 && p >= -1 / 0 && m >= -1 / 0 && M >= -1 / 0)) return t(r, n, i);
					const g = u - h, y = l - d;
					return (f * (1 - g) + p * g) * (1 - y) + (m * (1 - g) + M * g) * y;
				}(i, n.x, n.y, n.px, n.py, l, h) : NaN;
			};
		}(A, P ?? []), (t) => c("relevo", t));
		c("cobertura", 0);
		const U = function(t, e, r = null) {
			const o = new Uint8Array(t.w * t.h), a = {
				classes: o,
				cruzamentos: /* @__PURE__ */ new Float64Array(4096)
			};
			return W(t, e, ["land_cover", "water"], a, (t, e) => {
				const r = "water" === t;
				for (let o = 0; o < e.length; o++) {
					const t = e.feature(o);
					if (r && 2 === t.type) {
						K(t.loadGeometry(), a);
						continue;
					}
					if (3 !== t.type) continue;
					const n = r ? 255 : N.get(t.properties.subtype);
					n && T(t.loadGeometry(), n, a);
				}
			}, r), o;
		}(k, _ ?? [], (t) => c("cobertura", t)), C = function(t, e, o, a, n, s = null, c = "a_pe", u = null) {
			const { w: h, h: d, latN: f, dLat: p, dLon: m } = t, M = a.velocidadeKmh[n];
			if (!(M > 0)) throw new Error(`Velocidade inválida para o período ${n}.`);
			const g = (/* @__PURE__ */ new Float64Array(256)).fill(1);
			i.forEach(({ id: t }, e) => {
				const r = a.cobertura[t];
				g[e + 1] = "impeditivo" === r ? 0 : "restritivo" === r ? a.fatorRestritivo : 1;
			});
			const y = (t) => "impeditivo" === t ? 0 : "restritivo" === t ? a.fatorRestritivo : 1;
			g[255] = y(w(a, "massa_dagua"));
			const v = y(w(a, "curso_dagua"));
			for (let r = 0; r <= i.length; r++) g[128 | r] = g[r] * v;
			g[253] = 0;
			const b = h * d, A = new Uint8Array(b);
			for (let r = 0; r < b; r++) A[r] = Number.isFinite(e[r]) ? o[r] : 253;
			const P = p * rt * r, _ = (t) => m * rt * r * Math.cos(t * rt), z = new Float64Array(8 * d);
			let F = 1 / 0;
			for (let r = 0; r < d; r++) {
				const t = _(f - (r + .5) * p), e = _(f - r * p), o = _(f - (r + 1) * p);
				F = Math.min(F, t, e, o);
				const a = Math.hypot(P, e), n = Math.hypot(P, o);
				z.set([
					P,
					a,
					t,
					n,
					P,
					n,
					t,
					a
				], 8 * r);
			}
			const j = /* @__PURE__ */ new Int32Array(8);
			for (let r = 0; r < 8; r++) j[r] = at[r] * h + nt[r];
			const O = M / 3.6;
			let V = null, q = 0, k = !1;
			const E = Float64Array.of(0, 1, a.fatorRestritivo);
			if (s) {
				const { estradaKmh: t, vias: e } = x(a, c);
				q = t[n] / 3.6;
				let r = 0, o = 0;
				for (const { id: a } of l) "adequado" === e[a] ? r |= G[a] : "restritivo" === e[a] && (o |= G[a]);
				V = new Uint8Array(b);
				for (let a = 0; a < b; a++) {
					const t = s[a];
					if (!t || 253 === A[a]) continue;
					const e = t & r ? 1 : t & o ? 2 : 0;
					e && (V[a] = e, k = !0);
				}
				k || (V = null);
			}
			let N = null;
			if (V) {
				N = new Uint8Array(b);
				for (let t = 0; t < b; t++) {
					if (!V[t]) continue;
					const e = A[t];
					(255 === e || 128 & e && 0 === v) && (N[t] = 1);
				}
			}
			const S = V ? q * function(t, e) {
				let r = 0;
				for (const { id: o } of l) {
					if ("adequado" === t[o]) return 1;
					"restritivo" === t[o] && (r = e);
				}
				return r;
			}(x(a, c).vias, a.fatorRestritivo) : 0;
			return {
				grade: t,
				w: h,
				h: d,
				cotas: e,
				codigoCelula: A,
				fatorDoCodigo: g,
				passoH: z,
				deslocamentoIndice: j,
				vBase: O,
				vMax: Math.max(O * (U = a.rampa, "tobler" === U.curva ? ot : 1), S),
				fatorDaRampa: it(a.rampa, a.fatorRestritivo),
				dxMin: F,
				dy: P,
				via: V,
				fatorDaVia: E,
				vEstrada: q,
				bitsDasVias: s,
				ponteCelula: N,
				pontosDaVia: u,
				fatorDaVista: null,
				vistaProibe: !1
			};
			var U;
		}(k, S, U, y, g), D = function(t, e) {
			const { lonW: r, latN: o, dLon: a, dLat: n, w: i, h: s } = t, c = new Uint8Array(i * s), u = [];
			for (let l = 0; l < s; l++) {
				const t = o - (l + .5) * n;
				u.length = 0;
				for (const r of e) for (let e = 0, o = r.length - 1; e < r.length; o = e++) {
					const [a, n] = r[o], [i, s] = r[e];
					n > t != s > t && u.push(a + (t - n) / (s - n) * (i - a));
				}
				u.sort((t, e) => t - e);
				for (let e = 0; e + 1 < u.length; e += 2) {
					const t = Math.max(0, Math.ceil((u[e] - r) / a - .5)), o = Math.min(i - 1, Math.floor((u[e + 1] - r) / a - .5));
					for (let e = t; e <= o; e++) c[l * i + e] = 1;
				}
			}
			return c;
		}(k, p), I = function(t, e, { dentro: r = null, restritivoComoBarreira: o = !1 } = {}) {
			const { w: a, h: n, codigoCelula: s, fatorDoCodigo: c } = t, u = a * n, l = new Uint8Array(u), h = new Uint8Array(u), d = new Uint8Array(u), f = Number.isFinite(e?.impeditivoPct) ? e.impeditivoPct / 100 : 1 / 0, p = "linear" === e?.curva && Number.isFinite(e?.fimAdequadoPct) ? e.fimAdequadoPct / 100 : 1 / 0, m = Number.isFinite(e?.restritivoAcimaPct) ? e.restritivoAcimaPct / 100 : 1 / 0, M = Math.min(p, m), g = {}, y = (t) => {
				g[t] = (g[t] ?? 0) + 1;
			};
			let v = 0, b = 0, x = 0;
			for (let w = 0; w < n; w++) for (let e = 0; e < a; e++) {
				const u = w * a + e, p = !(0 === w || 0 === e || w === n - 1 || e === a - 1 || r && !r[u]);
				p ? x++ : l[u] = 1;
				const m = s[u], g = 253 === m ? 0 : c[m], A = mt(t, u);
				if (0 === g || A >= f) {
					if (h[u] = 1, !p) continue;
					l[u] = 1, b++, 0 !== g ? y(bt) : 253 === m ? y(gt) : 255 === m ? y(yt) : 0 !== c[-129 & m] ? y(vt) : y(i[E(m) - 1]?.id ?? gt);
				} else if (g < 1 || A > M) {
					if (o ? h[u] = 1 : d[u] = 1, !p) continue;
					v++, o && (l[u] = 1, y(xt));
				}
			}
			return {
				barreira: l,
				terreno: h,
				restritivo: d,
				restritivas: v,
				impeditivas: b,
				celulasDentro: x,
				motivos: g
			};
		}(C, y.rampa, {
			dentro: D,
			restritivoComoBarreira: q
		}), { barreira: L, terreno: B, restritivo: R, restritivas: H, impeditivas: ut, celulasDentro: Mt } = I, { w: At, h: Pt } = k, St = function(t, e, o, a, n) {
			if (!Array.isArray(t.viasTiles)) return null;
			const i = function(t, e, r = null, { pontos: o = null } = {}) {
				const a = new Uint8Array(t.w * t.h), n = { classes: a }, i = o ? (t, e, r, [a, n, i, s]) => {
					const c = i - a, u = s - n, l = c * c + u * u;
					let h = l > 0 ? ((e - a) * c + (r - n) * u) / l : 0;
					h = h < 0 ? 0 : h > 1 ? 1 : h;
					const d = a + c * h, f = n + u * h, p = (d - e) ** 2 + (f - r) ** 2, m = o.get(t);
					(!m || p < m[2]) && o.set(t, Float64Array.of(d, f, p));
				} : null;
				return W(t, e, ["vias"], n, (t, e) => {
					for (let r = 0; r < e.length; r++) {
						const t = e.feature(r);
						if (2 !== t.type) continue;
						const o = $[Number(t.properties?.via)];
						if (!o) continue;
						const s = o | (1 === Number(t.properties?.ponte) ? 8 : 0);
						K(t.loadGeometry(), n, (t, e, r, o) => {
							a[t] |= s, i && i(t, e, r, o);
						});
					}
				}, r), a;
			}(e, t.viasTiles), s = function(t, e, o, a, { raioPontoM: n = 50 } = {}) {
				const { w: i, h: s, dLat: c, dLon: u, latN: l } = t, h = {
					bloqueios: 0,
					celulasFechadas: 0,
					pontesFechadas: 0
				};
				if (!Array.isArray(a) || 0 === a.length) return h;
				const d = (t) => {
					return Boolean(7 & e[t] && o && (255 === (r = o[t]) || !!(128 & r)));
					var r;
				}, f = (t) => {
					if (!(7 & e[t])) return !1;
					if (d(t)) {
						const r = [t], o = /* @__PURE__ */ new Set([t]);
						for (h.pontesFechadas++; r.length;) {
							const t = r.pop();
							e[t] = 0, h.celulasFechadas++;
							const a = t % i;
							for (const n of [
								t - i,
								t + i,
								a > 0 ? t - 1 : -1,
								a < i - 1 ? t + 1 : -1
							]) n < 0 || n >= e.length || o.has(n) || !d(n) || (o.add(n), r.push(n));
						}
						return !0;
					}
					return e[t] = 0, h.celulasFechadas++, !0;
				}, p = c * X * r;
				for (const m of a) {
					const e = m?.geometria;
					if (!e || !Array.isArray(e.coordinates)) continue;
					let o = !1;
					const a = (t, e) => {
						t < 0 || t >= s || e < 0 || e >= i || f(t * i + e) && (o = !0);
					};
					for (const r of Y(e)) {
						const e = r.map((t) => Array.isArray(t) ? t.filter(et) : []).filter((t) => t.length >= 3);
						e.length && (Q(t, e, a), J(t, e.map((t) => [...t, t[0]]), a));
					}
					J(t, Z(e).map((t) => Array.isArray(t) ? t.filter(et) : []), a);
					for (const i of tt(e).filter(et)) {
						const e = i[1], o = u * X * r * Math.cos(e * X), s = Math.max(1, Math.ceil(n / p)), h = Math.max(1, Math.ceil(n / o)), d = (l - e) / c, f = (i[0] - t.lonW) / u, m = Math.floor(d), M = Math.floor(f);
						for (let t = m - s; t <= m + s; t++) for (let e = M - h; e <= M + h; e++) {
							const r = Math.max(0, t - d, d - (t + 1)) * p, i = Math.max(0, e - f, f - (e + 1)) * o;
							(t === m && e === M || Math.hypot(i, r) <= n) && a(t, e);
						}
					}
					o && h.bloqueios++;
				}
				return h;
			}(e, i, o, t.bloqueios ?? []).pontesFechadas, { vias: c } = x(t.parametros, t.tropa);
			let u = 0;
			for (const { id: r } of l) "nao_conta" !== c[r] && (u |= G[r]);
			const { codigoCelula: h, fatorDoCodigo: d } = a;
			let f = 0;
			for (const { id: r } of l) "adequado" === c[r] && (f |= G[r]);
			const p = new Uint8Array(e.w * e.h), m = new Uint8Array(e.w * e.h), M = new Float32Array(e.w * e.h), g = new Uint8Array(e.w * e.h), y = (t) => 255 === t || Boolean(128 & t && 0 === d[t] && 0 !== d[-129 & t]);
			for (let r = 0; r < p.length; r++) {
				const e = h[r];
				i[r] & u && n[r] ? (M[r] = i[r] & f ? 1 : t.parametros.fatorRestritivo, y(e) ? p[r] = 1 : 253 !== e && (m[r] = 1)) : y(e) && (g[r] = 1);
			}
			return {
				ponte: p,
				viaEmTerra: m,
				agua: g,
				fechadas: s,
				fatorDaVia: M,
				vEstrada: x(t.parametros, t.tropa).estradaKmh["noite" === t.periodo ? "noite" : "dia"] / 3.6
			};
		}(n, k, U, C, D);
		let Ut = 0, Wt = 0;
		for (let t = 0; t < At * Pt; t++) D[t] && (Ut++, 0 === E(U[t]) && Wt++);
		const $t = {
			celulaM: Math.round(10 * k.passo) / 10,
			engrossou: k.engrossou,
			celulas: At * Pt,
			semCoberturaPct: 100 * Wt / Math.max(1, Ut),
			restritivas: H,
			impeditivas: ut,
			barreiraPct: 100 * (ut + (q ? H : 0)) / Math.max(1, Mt),
			barra: wt(I.motivos, Mt).slice(0, 3),
			restritivoComoBarreira: q,
			pontes: St ? {
				lidas: !0,
				ligam: 0,
				fechadas: St.fechadas
			} : { lidas: !1 }
		}, Gt = (t, e = {}) => ({
			planejador: j.id,
			larguraM: O,
			larguraAbaixoM: V,
			corredores: [],
			ordem: [],
			vias: [],
			naoCanaliza: !1,
			motivo: t,
			...e,
			resumo: $t
		}), Xt = st(k, m.lon, m.lat), Ht = st(k, M.lon, M.lat);
		for (const [t, e] of [["partida", Xt], ["objetivo", Ht]]) {
			const r = lt(C, e);
			if (r) return Gt(t, { motivoDoPonto: r });
		}
		if ($t.semCoberturaPct > 50) return Gt("cobertura");
		c("corredores", .1);
		let Jt = _t(L, At, Pt), Qt = null;
		if (St) {
			const t = Number.isFinite(n.cabeceiraM) ? n.cabeceiraM : Dt[j.id];
			if (Qt = function({ w: t, h: e, barreira: r, dist: o, ponte: a, raioAbaixo: n, alcanceMax: i = null, viaEmTerra: s = null, agua: c = null }) {
				const u = t * e, l = new Uint8Array(u), h = new Uint8Array(u), d = new Uint8Array(u), f = i ?? Math.ceil(2 * n) + 2, p = (t) => Boolean(s && s[t]);
				let m = 0;
				const M = [], g = new Uint8Array(u), y = (r, o) => {
					const a = r % t, n = (r - a) / t;
					for (let i = 0; i < 8; i++) {
						const r = n + jt[i], s = a + Ot[i];
						r >= 0 && s >= 0 && r < e && s < t && o(r * t + s);
					}
				}, v = (e, r) => {
					const o = e % t;
					e >= t && r(e - t), e + t < u && r(e + t), o > 0 && r(e - 1), o < t - 1 && r(e + 1);
				}, b = (t, e, r) => {
					for (let o = 0; o < t.length; o++) {
						const a = new Set(t.flatMap((t, e) => e === o ? [] : t)), n = new Set(t[o]);
						let i = [...t[o]], s = !1;
						for (let t = 0; t < r && i.length && !s; t++) {
							const t = [];
							for (const r of i) y(r, (r) => {
								s || n.has(r) || e.has(r) || c[r] || (a.has(r) ? s = !0 : (n.add(r), t.push(r)));
							});
							i = t;
						}
						if (!s) return !0;
					}
					return !1;
				};
				let x = 0;
				for (let w = 0; w < u; w++) {
					if (!a[w] || g[w]) continue;
					const e = [w];
					g[w] = 1;
					for (let r = 0; r < e.length; r++) {
						const o = e[r], n = o % t;
						for (const r of [
							o - t,
							o + t,
							n > 0 ? o - 1 : -1,
							n < t - 1 ? o + 1 : -1
						]) r >= 0 && r < u && a[r] && !g[r] && (g[r] = 1, e.push(r));
					}
					const i = new Set(e), A = /* @__PURE__ */ new Set();
					for (const t of e) v(t, (t) => {
						i.has(t) || (s ? p(t) : !r[t]) && A.add(t);
					});
					const P = [], _ = /* @__PURE__ */ new Map();
					for (const t of A) {
						if (_.has(t)) continue;
						const e = [t];
						_.set(t, P.length);
						for (let t = 0; t < e.length; t++) y(e[t], (t) => {
							A.has(t) && !_.has(t) && (_.set(t, P.length), e.push(t));
						});
						P.push(e);
					}
					const z = [], F = [];
					for (const t of P) {
						const e = new Map(t.map((t) => [t, -1])), a = t.map((t) => [t, 0]);
						let s = -1;
						for (let t = 0; t < a.length && s < 0; t++) {
							const [c, u] = a[t];
							if (o[c] >= n) {
								s = c;
								break;
							}
							u >= f || v(c, (t) => {
								e.has(t) || i.has(t) || (!r[t] || p(t) && p(c)) && (e.set(t, c), a.push([t, u + 1]));
							});
						}
						if (s < 0) continue;
						const c = [];
						for (let t = s; -1 !== t; t = e.get(t)) c.push(t);
						z.push(c), F.push(t);
					}
					if (z.length < 2) continue;
					if (c && !b(F, i, e.length + 4)) continue;
					x++, M.push(e[Math.floor(e.length / 2)]);
					for (const t of e) l[t] = 1, h[t] = 1, d[t] = 1;
					let j = !1;
					for (const t of z) for (const e of t) l[e] = 1, r[e] && (d[e] = 1, j = !0);
					j && m++;
				}
				return {
					passagens: l,
					celulasDePonte: h,
					liberadas: d,
					pontes: x,
					cabeceiras: m,
					meios: M
				};
			}({
				w: At,
				h: Pt,
				barreira: L,
				dist: Jt,
				ponte: St.ponte,
				viaEmTerra: St.viaEmTerra,
				agua: St.agua,
				raioAbaixo: Rt(Math.min(V, O), k.passo),
				alcanceMax: Math.ceil(t / k.passo) + 3
			}), $t.pontes.ligam = Qt.pontes, $t.pontes.pelaCabeceira = Qt.cabeceiras, $t.pontes.cabeceiraM = t, $t.pontes.ondeLigam = Qt.meios.map((t) => ct(k, t).map((t) => Math.round(1e6 * t) / 1e6)), Qt.pontes > 0) {
				for (let t = 0; t < At * Pt; t++) Qt.liberadas[t] && (L[t] = 0, B[t] = 0);
				Jt = _t(L, At, Pt);
			}
		}
		const Yt = function(t) {
			const { w: e, h: r, passo: o, barreira: a, origem: n, destino: i, larguraM: s, larguraAbaixoM: c } = t, u = Math.max(1, Math.min(6, t.maxCorredores ?? 4)), l = t.separacaoMinimaM ?? 200, h = t.dist ?? _t(a, e, r), d = Ft(s, o), f = Ft(Math.min(c, s), o), p = e * r, m = t.passagens ?? null, M = new Uint8Array(p);
			for (let q = 0; q < p; q++) M[q] = !a[q] || m && m[q] ? 1 : 0;
			const g = Math.ceil(Math.max(2 * d, 2e3 / o)), y = qt(M, e, r, n, g), v = qt(M, e, r, i, g);
			if (y < 0 || v < 0) return {
				corredores: [],
				naoCanaliza: !1,
				motivo: y < 0 ? "partida" : "objetivo",
				origem: y,
				destino: v
			};
			const b = t.terreno ?? null, x = new Int8Array(p).fill(-1), w = 2 * d + l / o, A = new Uint8Array(p), P = y % e, _ = (y - P) / e, z = v % e, F = (v - z) / e;
			for (let q = 0; q < r; q++) for (let t = 0; t < e; t++) (Math.hypot(t - P, q - _) <= w || Math.hypot(t - z, q - F) <= w) && (A[q * e + t] = 1);
			const j = [], O = M.slice();
			for (let q = 0; q < u; q++) {
				const n = kt({
					w: e,
					h: r,
					dist: h,
					permitida: O,
					raioPleno: d,
					raioAbaixo: f,
					origem: y,
					destino: v
				});
				if (!n) break;
				const i = Nt(n, a, e, r, d), u = (t) => {
					const r = t % e, o = (t - r) / e;
					return Math.hypot(r - P, o - _) <= d || Math.hypot(r - z, o - F) <= d;
				};
				let m = 1 / 0, M = 0;
				const g = [];
				for (let t = 0; t < n.length; t++) {
					const r = h[n[t]];
					if (r < m && r >= d && !u(n[t]) && (m = r), g.push(zt(r, o)), t > 0) {
						const r = n[t - 1], a = n[t];
						M += (r % e !== a % e && Math.floor(r / e) !== Math.floor(a / e) ? Vt : 1) * o;
					}
				}
				g.sort((t, e) => t - e);
				const w = {
					eixo: n,
					w: e,
					h: r,
					passo: o,
					larguraM: s,
					barreira: a,
					terreno: b,
					bloqueadoPor: x
				}, V = (e) => {
					if (!t.celulasDePonte) return !1;
					for (let r = e.inicio; r <= e.fim; r++) if (t.celulasDePonte[n[r]]) return !0;
					return !1;
				}, k = [], E = [], N = [];
				let S = Number.isFinite(m) ? zt(m, o) : 1 / 0;
				for (const t of Et(n, h, d, 3, (t) => !u(n[t]))) {
					const { causa: e, ...r } = Ct(t, w);
					S = Math.min(S, r.larguraM);
					const o = r.larguraM < Math.min(c, s);
					"terreno" === e ? k.push({
						...t,
						...r,
						grave: o,
						...V(t) ? { ponte: !0 } : {}
					}) : "borda" === e ? N.push({
						...t,
						...r
					}) : "vizinho" === e && E.push({
						...t,
						...r
					});
				}
				j.push({
					eixo: n,
					faixa: i,
					larguraMinM: Number.isFinite(S) ? S : zt(h[n[0]], o),
					larguraMedianaM: g[Math.floor(g.length / 2)] ?? 0,
					extensaoM: M,
					estreitos: k,
					divididos: E,
					naBorda: N,
					canalizado: g.filter((t) => t <= 3 * s).length / Math.max(1, g.length)
				});
				const U = _t(i, e, r), C = d + l / o, D = (t) => {
					O[t] = 0, x[t] < 0 && (x[t] = q);
				};
				for (let t = 0; t < p; t++) O[t] && !A[t] && U[t] < C && D(t);
				for (let t = 0; t < p; t++) i[t] && !A[t] && D(t);
			}
			const V = j.length > 0 && j.every((t) => t.canalizado < .2);
			return {
				corredores: V ? [] : j,
				naoCanaliza: V,
				motivo: j.length ? null : "ligacao",
				origem: y,
				destino: v
			};
		}({
			w: At,
			h: Pt,
			passo: k.passo,
			barreira: L,
			dist: Jt,
			terreno: B,
			origem: Xt,
			destino: Ht,
			larguraM: O,
			larguraAbaixoM: V,
			maxCorredores: n.maxCorredores,
			separacaoMinimaM: 200,
			...Qt?.pontes ? {
				passagens: Qt.passagens,
				celulasDePonte: Qt.celulasDePonte
			} : {}
		});
		c("corredores", .85);
		const Zt = (t) => ct(k, t), te = (t) => {
			const e = t % At, r = (t - e) / At;
			return [e * k.passo, -r * k.passo];
		}, ee = ([t, e]) => [k.lonW + (t / k.passo + .5) * k.dLon, k.latN - (-e / k.passo + .5) * k.dLat], re = (t) => Math.round(1e6 * t) / 1e6, oe = (t) => (e) => ({
			coordenadas: Zt(t.eixo[e.meio]).map(re),
			larguraM: Math.round(e.larguraM),
			extensaoM: Math.round((e.fim - e.inicio + 1) * k.passo),
			...Number.isInteger(e.com) ? { com: e.com } : {},
			...e.ponte ? { ponte: !0 } : {},
			...e.grave ? { grave: !0 } : {}
		}), ae = Yt.corredores.map((t) => {
			const e = function(t, e) {
				if (t.length <= 2) return t.slice();
				const r = new Uint8Array(t.length);
				r[0] = 1, r[t.length - 1] = 1;
				const o = [[0, t.length - 1]];
				for (; o.length;) {
					const [a, n] = o.pop(), [i, s] = t[a], [c, u] = t[n], l = c - i, h = u - s, d = l * l + h * h;
					let f = -1, p = -1;
					for (let e = a + 1; e < n; e++) {
						const [r, o] = t[e];
						let a = d > 0 ? ((r - i) * l + (o - s) * h) / d : 0;
						a = Math.max(0, Math.min(1, a));
						const n = Math.hypot(r - (i + a * l), o - (s + a * h));
						n > f && (f = n, p = e);
					}
					f > e && (r[p] = 1, o.push([a, p], [p, n]));
				}
				return t.filter((t, e) => r[e]);
			}(Array.from(t.eixo, te), 1.5 * k.passo), r = function(t, e, r, n = null) {
				if (n) {
					const o = function(t, e, r, o = 1 / 0) {
						let a = 0;
						for (let n = 0; n <= r; n++) {
							const i = (n - 1) * e, s = n * e, c = n > 0, u = n < r;
							for (let r = 0; r <= e; r++) {
								const o = c && r > 0 ? t[i + r - 1] : 0, n = c && r < e ? t[i + r] : 0, l = u && r > 0 ? t[s + r - 1] : 0, h = u && r < e ? t[s + r] : 0, d = o + n + l + h;
								1 === d || 3 === d ? a += 1 : 2 === d && o === h && (a += 2);
							}
							if (a > o) return a;
						}
						return a;
					}(t, e, r, n.vertices);
					if (o > n.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
					if (n.vertices -= o, n.soContar) return [];
				}
				const i = e + 1, s = new Uint8Array(i * (r + 1)), c = (o, a) => o >= 0 && a >= 0 && o < e && a < r && 1 === t[a * e + o];
				for (let o = 0; o < r; o++) for (let r = 0; r < e; r++) t[o * e + r] && (c(r, o - 1) || (s[o * i + r] |= 1), c(r + 1, o) || (s[o * i + r + 1] |= 2), c(r, o + 1) || (s[(o + 1) * i + r + 1] |= 4), c(r - 1, o) || (s[(o + 1) * i + r] |= 8));
				const u = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? i : -i, l = (t, r) => {
					const o = t % i, a = (t - o) / i;
					return 1 === r ? a * e + o : 2 === r ? a * e + o - 1 : 4 === r ? (a - 1) * e + o - 1 : (a - 1) * e + o;
				}, h = function(t, e, r) {
					const o = new Int32Array(e * r).fill(-1), a = (t) => {
						for (; o[t] !== t;) o[t] = o[o[t]], t = o[t];
						return t;
					};
					for (let n = 0; n < r; n++) for (let r = 0; r < e; r++) {
						const i = n * e + r;
						if (t[i] && (o[i] = i, r > 0 && t[i - 1] && (o[a(i)] = a(i - 1)), n > 0 && t[i - e])) {
							const t = a(i), r = a(i - e);
							t !== r && (o[t] = r);
						}
					}
					return a;
				}(t, e, r), d = /* @__PURE__ */ new Map();
				for (let m = 0; m < s.length; m++) for (; s[m];) {
					const t = s[m] & -s[m], e = [m];
					let r = m, n = t, c = 0;
					for (;;) {
						s[r] &= ~n;
						const l = r + u(n), h = r % i, d = l % i;
						c += h * ((l - d) / i) - d * ((r - h) / i);
						let f = 0, p = !1;
						for (const e of [
							o(n),
							n,
							a(n)
						]) {
							if (l === m && e === t) {
								p = !0;
								break;
							}
							if (s[l] & e) {
								f = e;
								break;
							}
						}
						if (p) {
							e.push(m);
							break;
						}
						if (!f) throw new Error("anel aberto na poligonização");
						f !== n && e.push(l), r = l, n = f;
					}
					const f = h(l(m, t));
					let p = d.get(f);
					p || (p = {
						externo: null,
						furos: []
					}, d.set(f, p)), c > 0 ? p.externo = e : p.furos.push(e);
				}
				const f = (t) => t.map((t) => {
					const e = t % i;
					return [e, (t - e) / i];
				}), p = [];
				for (const o of d.values()) {
					if (!o.externo) throw new Error("componente sem anel externo");
					p.push([f(o.externo), ...o.furos.map(f)]);
				}
				return p;
			}(t.faixa, At, Pt).map((t) => t.map((t) => t.map(([t, e]) => [re(k.lonW + t * k.dLon), re(k.latN - e * k.dLat)])));
			let n = 0, i = 0, s = 0;
			for (let o = 0; o < At * Pt; o++) t.faixa[o] && (n++, R[o] && i++);
			for (const o of t.eixo) s = Math.max(s, mt(C, o));
			return {
				eixo: e.map(ee).map(([t, e]) => [re(t), re(e)]),
				eixoM: e,
				poligonos: r,
				larguraMinM: Math.round(t.larguraMinM),
				larguraMedianaM: Math.round(t.larguraMedianaM),
				extensaoM: Math.round(t.extensaoM),
				tempoS: Math.round(Kt(C, t.eixo, Qt?.pontes ? {
					liberadas: Qt.liberadas,
					fatorDaVia: St.fatorDaVia,
					vEstrada: St.vEstrada
				} : null)),
				restritivoPct: Math.round(1e3 * i / Math.max(1, n)) / 10,
				rampaMaxPct: Math.round(100 * s),
				estrangulamentos: t.estreitos.map(oe(t)),
				divididos: t.divididos.map(oe(t)),
				naBorda: t.naBorda.map(oe(t))
			};
		});
		let ne = [], ie = ae.map((t, e) => e);
		if (ae.length) {
			const t = te(Xt >= 0 ? Xt : 0), e = te(Ht >= 0 ? Ht : 0), r = function(t, e, r, o) {
				const a = r[0] - e[0], n = r[1] - e[1], i = Math.hypot(a, n) || 1, s = -n / i, c = a / i, u = t.map((t) => Lt.map((r) => {
					return ((o = It(t, r))[0] - e[0]) * s + (o[1] - e[1]) * c;
					var o;
				})), l = u.map((t) => t.reduce((t, e) => t + e, 0) / t.length), h = t.map((t, e) => e).sort((t, e) => l[e] - l[t]), d = [];
				let f = h.length ? {
					corredores: [h[0]],
					separacaoMaximaM: 0
				} : null;
				for (let p = 1; p < h.length; p++) {
					const t = h[p - 1], e = h[p], r = Math.max(...u[t].map((t, r) => Math.abs(t - u[e][r])));
					r <= o ? (f.corredores.push(e), f.separacaoMaximaM = Math.max(f.separacaoMaximaM, r)) : (f.corredores.length >= 2 && d.push(f), f = {
						corredores: [e],
						separacaoMaximaM: 0
					});
				}
				return f && f.corredores.length >= 2 && d.push(f), {
					ordem: h,
					lateralM: l,
					vias: d
				};
			}(ae.map((t) => t.eixoM), t, e, j.separacaoMaximaM);
			ie = r.ordem, ne = r.vias.map((t) => ({
				corredores: t.corredores,
				separacaoMaximaM: Math.round(t.separacaoMaximaM),
				linha: Bt(t.corredores.map((t) => ae[t].eixoM)).map(ee).map(([t, e]) => [re(t), re(e)])
			}));
		}
		for (const t of ae) delete t.eixoM;
		const se = (t, e, o) => {
			if (!(o >= 0)) return null;
			const [a, n] = Zt(o), i = (a - t.lon) * Tt * r * Math.cos(t.lat * Tt), s = (n - t.lat) * Tt * r;
			return {
				coordenadas: [re(a), re(n)],
				deslocamentoM: Math.round(Math.hypot(i, s)),
				impeditivo: 1 === B[e]
			};
		};
		return c("corredores", 1), {
			planejador: j.id,
			larguraM: O,
			larguraAbaixoM: V,
			corredores: ae,
			ordem: ie,
			vias: ne,
			naoCanaliza: Yt.naoCanaliza,
			motivo: Yt.motivo,
			partidaUsada: se(m, Xt, Yt.origem),
			objetivoUsado: se(M, Ht, Yt.destino),
			resumo: $t
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: t }) => {
		try {
			const e = await B(t?.coberturaTiles ?? []), r = Array.isArray(t?.viasTiles) ? await B(t.viasTiles) : void 0, o = Wt({
				...t,
				coberturaTiles: e,
				viasTiles: r
			}, (t, e) => self.postMessage({
				tipo: "progresso",
				etapa: t,
				fracao: e
			}));
			self.postMessage({
				tipo: "pronto",
				...o
			});
		} catch (e) {
			self.postMessage({
				tipo: "erro",
				mensagem: e?.message ?? String(e)
			});
		}
	});
})();
