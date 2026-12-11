(function() {
	function t(t, e) {
		this.x = t, this.y = e;
	}
	t.prototype = {
		clone() {
			return new t(this.x, this.y);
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
		constructor: t
	}, t.convert = function(e) {
		if (e instanceof t) return e;
		if (Array.isArray(e)) return new t(+e[0], +e[1]);
		if (void 0 !== e.x && void 0 !== e.y) return new t(+e.x, +e.y);
		throw new Error("Expected [x, y] or {x, y} point format");
	};
	var e = class {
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
			const e = this._pbf;
			e.pos = this._geometry;
			const o = e.readVarint() + e.pos, r = [];
			let a, n = 1, i = 0, s = 0, c = 0;
			for (; e.pos < o;) {
				if (i <= 0) {
					const t = e.readVarint();
					if (n = 7 & t, i = t >> 3, 0 === i) continue;
				}
				if (i--, 1 === n) s += e.readSVarint(), c += e.readSVarint(), a && r.push(a), a = [new t(s, c)];
				else if (2 === n) s += e.readSVarint(), c += e.readSVarint(), a && a.push(new t(s, c));
				else {
					if (7 !== n) throw new Error(`unknown command ${n}`);
					a && a.push(a[0].clone());
				}
			}
			return a && r.push(a), r;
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
		toGeoJSON(t, e, r) {
			const a = this.extent * Math.pow(2, r), n = this.extent * t, i = this.extent * e, s = this.loadGeometry();
			function c(t) {
				return [360 * (t.x + n) / a - 180, 360 / Math.PI * Math.atan(Math.exp((1 - 2 * (t.y + i) / a) * Math.PI)) - 90];
			}
			function l(t) {
				return t.map(c);
			}
			let u;
			if (1 === this.type) {
				const t = [];
				for (const o of s) t.push(o[0]);
				const e = l(t);
				u = 1 === t.length ? {
					type: "Point",
					coordinates: e[0]
				} : {
					type: "MultiPoint",
					coordinates: e
				};
			} else if (2 === this.type) {
				const t = s.map(l);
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
						let a, n;
						for (let i = 0; i < e; i++) {
							const e = o(t[i]);
							0 !== e && (void 0 === n && (n = e < 0), n === e < 0 ? (a && r.push(a), a = [t[i]]) : a && a.push(t[i]));
						}
						return a && r.push(a), r;
					}(s), e = [];
					for (const o of t) e.push(o.map(l));
					u = 1 === e.length ? {
						type: "Polygon",
						coordinates: e[0]
					} : {
						type: "MultiPolygon",
						coordinates: e
					};
				}
			}
			const h = {
				type: "Feature",
				geometry: u,
				properties: this.properties
			};
			return null != this.id && (h.id = this.id), h;
		}
	};
	function o(t) {
		let e = 0;
		for (let o, r, a = 0, n = t.length, i = n - 1; a < n; i = a++) o = t[a], r = t[i], e += (r.x - o.x) * (o.y + r.y);
		return e;
	}
	e.types = [
		"Unknown",
		"Point",
		"LineString",
		"Polygon"
	];
	var r = class {
		constructor(t, e) {
			for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = t, this._keys = [], this._values = [], this._features = [], void 0 === e && (e = t.length); t.pos < e;) {
				const e = t.readVarint();
				10 === e ? this.name = t.readString() : 18 === e ? (this._features.push(t.pos), t.skip(e)) : 26 === e ? this._keys.push(t.readString()) : 34 === e ? this._values.push(a(t)) : 40 === e ? this.extent = t.readVarint() : 120 === e ? this.version = t.readVarint() : t.skip(e);
			}
			this.length = this._features.length;
		}
		feature(t) {
			if (t < 0 || t >= this._features.length) throw new Error("feature index out of bounds");
			this._pbf.pos = this._features[t];
			const o = this._pbf.readVarint() + this._pbf.pos;
			return new e(this._pbf, o, this.extent, this._keys, this._values);
		}
	};
	function a(t) {
		let e = null;
		const o = t.readVarint() + t.pos;
		for (; t.pos < o;) {
			const o = t.readVarint();
			e = 10 === o ? t.readString() : 21 === o ? t.readFloat() : 25 === o ? t.readDouble() : 32 === o ? t.readVarint(!0) : 40 === o ? t.readVarint() : 48 === o ? t.readSVarint() : 56 === o ? t.readBoolean() : (t.skip(o), null);
		}
		if (null == e) throw new Error("unknown feature value");
		return e;
	}
	var n = class {
		constructor(t, e = t.length) {
			const o = Object.create(null);
			for (; t.pos < e;) {
				const e = t.readVarint();
				if (26 === e) {
					const e = new r(t, t.readVarint() + t.pos);
					e.length && (o[e.name] = e);
				} else t.skip(e);
			}
			this.layers = o;
		}
	};
	const i = 4294967296, s = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8");
	var c = class {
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
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * i;
			return this.pos += 8, t;
		}
		readSFixed64() {
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * i;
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
				if (n = r[o.pos++], a = (112 & n) >> 4, n < 128) return l(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 3, n < 128) return l(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 10, n < 128) return l(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 17, n < 128) return l(t, a, e);
				if (n = r[o.pos++], a |= (127 & n) << 24, n < 128) return l(t, a, e);
				if (n = r[o.pos++], a |= (1 & n) << 31, n < 128) return l(t, a, e);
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
			return this.pos = t, t - e >= 12 && s ? s.decode(this.buf.subarray(e, t)) : function(t, e, o) {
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
	function l(t, e, o) {
		return o ? 4294967296 * e + (t >>> 0) : 4294967296 * (e >>> 0) + (t >>> 0);
	}
	function u(t, e, o) {
		const { largura: r, altura: a, cotas: n } = t, i = Math.max(0, Math.min(r - 1, e - .5)), s = Math.max(0, Math.min(a - 1, o - .5)), c = Math.floor(i), l = Math.floor(s), u = Math.min(r - 1, c + 1), h = Math.min(a - 1, l + 1), d = i - c, f = s - l;
		return (n[l * r + c] * (1 - d) + n[l * r + u] * d) * (1 - f) + (n[h * r + c] * (1 - d) + n[h * r + u] * d) * f;
	}
	function h(t, e, o, r, a, n) {
		let i = 0, s = 0;
		a < 0 ? (i = -1, a += e) : a >= e && (i = 1, a -= e), n < 0 ? (s = -1, n += e) : n >= e && (s = 1, n -= e);
		const c = t(o + i, r + s);
		return c && c.largura === e && c.altura === e ? c.cotas[n * e + a] : void 0;
	}
	const d = 6371e3, f = (Object.freeze([
		"#9ecae1",
		"#4292c6",
		"#2166ac",
		"#08306b"
	]), Object.freeze([
		"1 sensor",
		"2 sensores",
		"3 sensores",
		"4 sensores ou mais"
	]), (t) => 8 === t ? 1 : t << 1), p = (t) => 1 === t ? 8 : t >> 1, m = 180 / (6371008.8 * Math.PI);
	Object.freeze({
		lon: 1.1 * (360 + 5e6 * m / Math.cos(85.051129 * Math.PI / 180)),
		lat: 1.1 * (170.102258 + 5e6 * m)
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
	const M = Object.freeze([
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
	]), g = Object.freeze([Object.freeze({
		id: "massa_dagua",
		rotulo: "Massa d'água (polígono)"
	}), Object.freeze({
		id: "curso_dagua",
		rotulo: "Curso d'água (linha)"
	})]), v = Object.freeze({
		massa_dagua: "impeditivo",
		curso_dagua: "adequado"
	}), y = Object.freeze([
		"adequado",
		"restritivo",
		"impeditivo"
	]), b = Object.freeze([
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
	]), x = Object.freeze([
		"adequado",
		"restritivo",
		"nao_conta"
	]), w = Object.freeze(["dia", "noite"]), A = Object.freeze(["tobler", "linear"]), P = Object.freeze({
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
	}), z = Object.freeze({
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
	}), _ = (Object.freeze({
		...z,
		arbusto: "restritivo"
	}), Object.freeze({
		estrada: "adequado",
		carreador: "adequado",
		trilha: "adequado"
	})), j = Object.freeze({
		estrada: "adequado",
		carreador: "restritivo",
		trilha: "nao_conta"
	}), F = Object.freeze({
		a_pe: {
			velocidadeKmh: {
				dia: 2.5,
				noite: 1.5
			},
			estradaKmh: {
				dia: 4,
				noite: 3
			},
			vias: _,
			rampa: {
				curva: "tobler",
				fimAdequadoPct: null,
				impeditivoPct: null,
				restritivoAcimaPct: 45
			},
			fatorRestritivo: .4,
			cobertura: P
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
			vias: j,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: z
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
			vias: j,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 10,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: z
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
			vias: j,
			rampa: {
				curva: "linear",
				fimAdequadoPct: 30,
				impeditivoPct: 45,
				restritivoAcimaPct: null
			},
			fatorRestritivo: .5,
			cobertura: z
		}
	}), V = (t) => "number" == typeof t && Number.isFinite(t) && t > 0, O = (t) => null === t || "number" == typeof t && Number.isFinite(t) && t >= 0;
	function q(t, e) {
		const o = F[e] ?? F.a_pe, r = t?.estradaKmh ?? {}, a = t?.vias ?? {}, n = {
			dia: V(r.dia) ? r.dia : o.estradaKmh.dia,
			noite: V(r.noite) ? r.noite : o.estradaKmh.noite
		}, i = {};
		for (const { id: s } of b) i[s] = x.includes(a[s]) ? a[s] : o.vias[s];
		return {
			estradaKmh: n,
			vias: i
		};
	}
	function k(t, e) {
		const o = t?.hidrografia?.[e];
		return y.includes(o) ? o : v[e];
	}
	const E = (t) => 255 === t ? 255 : 127 & t, S = new Map(M.map((t, e) => [t.overture, e + 1])), U = [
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
	], N = (() => {
		const t = /* @__PURE__ */ new Uint8Array(256);
		return U.forEach((e, o) => {
			t[M.findIndex((t) => t.id === e) + 1] = o + 1;
		}), t[255] = 255, t;
	})(), L = Math.PI / 180, C = (t, e) => (t + 180) / 360 * e;
	function D(t, e) {
		const o = Math.sin(Math.max(-85.051129, Math.min(85.051129, t)) * L);
		return (.5 - Math.log((1 + o) / (1 - o)) / (4 * Math.PI)) * e;
	}
	function I(t) {
		const e = t instanceof Uint8Array ? t : new Uint8Array(t);
		return e.length >= 2 && 31 === e[0] && 139 === e[1];
	}
	async function B(t) {
		return Promise.all((t ?? []).map(async (t) => {
			if (!t?.buffer || !I(t.buffer)) return t;
			const e = new Blob([t.buffer]).stream().pipeThrough(new DecompressionStream("gzip"));
			return {
				...t,
				buffer: await new Response(e).arrayBuffer()
			};
		}));
	}
	function T(t, e, o) {
		const { classes: r, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: l, x0Tile: u, kTile: h, cruzamentos: d } = o, f = N[e];
		let p = 1 / 0, m = -1 / 0, M = 0;
		for (const v of t) {
			M += v.length;
			for (const t of v) t.y < p && (p = t.y), t.y > m && (m = t.y);
		}
		d.length < M && (o.cruzamentos = new Float64Array(2 * M));
		const g = o.cruzamentos;
		for (let v = n; v <= i; v++) {
			const o = l[v];
			if (o < p || o > m) continue;
			let n = 0;
			for (const e of t) for (let t = 0, r = e.length - 1; t < e.length; r = t++) {
				const a = e[t], i = e[r];
				a.y > o != i.y > o && (g[n++] = a.x + (o - a.y) * (i.x - a.x) / (i.y - a.y));
			}
			if (n < 2) continue;
			const i = g.subarray(0, n).sort(), d = v * a;
			for (let t = 0; t + 1 < n; t += 2) {
				let o = Math.ceil((i[t] - u) / h), a = Math.ceil((i[t + 1] - u) / h) - 1;
				o < s && (o = s), a > c && (a = c);
				for (let t = o; t <= a; t++) {
					const o = d + t, a = r[o];
					f >= N[E(a)] && (r[o] = 255 === e ? 255 : e | 128 & a);
				}
			}
		}
	}
	function R(t, e, o, r, a, n, i = null) {
		const s = Math.max(1, Math.ceil(4 * Math.max(Math.abs(r - e), Math.abs(o - t))));
		for (let c = 0; c <= s; c++) {
			const l = c / s, u = Math.round(t + (o - t) * l), h = Math.round(e + (r - e) * l);
			u === n.r && h === n.c || (null !== n.r && u !== n.r && h !== n.c && (i && !i(n.r, h) && i(u, n.c) ? a(u, n.c) : a(n.r, h)), a(u, h), n.r = u, n.c = h);
		}
	}
	function K(t, e, o = null) {
		const { classes: r, w: a, r0: n, r1: i, c0: s, c1: c, yNoTile: l, x0Tile: u, kTile: h } = e, d = i > n ? (l[i] - l[n]) / (i - n) : e.kLinhaTile;
		if (!(d > 0)) return;
		const f = o ?? ((t) => {
			255 !== r[t] && (r[t] |= 128);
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
				const o = g[e], r = g[e + 1], a = (o.x - u) / h, i = n + (o.y - l[n]) / d, s = (r.x - u) / h, c = n + (r.y - l[n]) / d;
				m[0] = i, m[1] = a, m[2] = c, m[3] = s, R(i, a, c, s, M, t, p);
			}
		}
	}
	function W(t, e, o, r, a, i = null) {
		const { lonW: s, latN: l, dLon: u, dLat: h, w: d, h: f } = t, p = e ?? [], m = /* @__PURE__ */ new Map();
		r.w = d, p.forEach((t, e) => {
			if (!t?.buffer || 0 === t.buffer.byteLength) return;
			if (I(t.buffer)) throw new Error(`tile ${t.z}/${t.x}/${t.y} ainda comprimido`);
			const { yG: M, xG0: g, kG: v } = ((t) => {
				let e = m.get(t);
				if (e) return e;
				const o = 2 ** t, r = new Float64Array(f);
				for (let a = 0; a < f; a++) r[a] = D(l - (a + .5) * h, o);
				return e = {
					n: o,
					yG: r,
					xG0: C(s + .5 * u, o),
					kG: u / 360 * o
				}, m.set(t, e), e;
			})(t.z);
			let y = 0;
			for (; y < f && M[y] < t.y;) y++;
			let b = y - 1;
			for (; b + 1 < f && M[b + 1] < t.y + 1;) b++;
			if (b < y) return;
			const x = Math.max(0, Math.ceil((t.x - g) / v)), w = Math.min(d - 1, Math.ceil((t.x + 1 - g) / v) - 1);
			if (w < x) return;
			const A = new n(new c(new Uint8Array(t.buffer)));
			for (const n of o) {
				const e = A.layers[n];
				if (!e) continue;
				const o = e.extent || 4096, i = new Float64Array(f);
				for (let r = y; r <= b; r++) i[r] = (M[r] - t.y) * o;
				const s = y + 1 < f ? (M[y + 1] - M[y]) * o : 0;
				Object.assign(r, {
					r0: y,
					r1: b,
					c0: x,
					c1: w,
					yNoTile: i,
					x0Tile: (g - t.x) * o,
					kTile: v * o,
					kLinhaTile: s
				}), a(n, e, r);
			}
			i && i((e + 1) / p.length);
		});
	}
	const G = Object.freeze({
		1: 1,
		2: 2,
		3: 4
	}), $ = Object.freeze({
		estrada: 1,
		carreador: 2,
		trilha: 4
	}), X = Math.PI / 180;
	function H(t, [e, o]) {
		return [(t.latN - o) / t.dLat - .5, (e - t.lonW) / t.dLon - .5];
	}
	function J(t, e, o) {
		for (const r of e) {
			if (!Array.isArray(r) || 0 === r.length) continue;
			const e = {
				r: null,
				c: null
			};
			if (1 === r.length) {
				const [e, a] = H(t, r[0]);
				o(Math.round(e), Math.round(a));
				continue;
			}
			for (let a = 0; a + 1 < r.length; a++) {
				const [n, i] = H(t, r[a]), [s, c] = H(t, r[a + 1]);
				R(n, i, s, c, o, e);
			}
		}
	}
	function Q(t, e, o) {
		const { w: r, h: a, lonW: n, latN: i, dLon: s, dLat: c } = t;
		let l = 1 / 0, u = -1 / 0;
		for (const f of e) for (const t of f) l = Math.min(l, t[1]), u = Math.max(u, t[1]);
		const h = Math.max(0, Math.floor((i - u) / c - .5)), d = Math.min(a - 1, Math.ceil((i - l) / c - .5));
		for (let f = h; f <= d; f++) {
			const t = i - (f + .5) * c, a = [];
			for (const o of e) for (let e = 0, r = o.length - 1; e < o.length; r = e++) {
				const n = o[e], i = o[r];
				n[1] > t != i[1] > t && a.push(n[0] + (t - n[1]) * (i[0] - n[0]) / (i[1] - n[1]));
			}
			a.sort((t, e) => t - e);
			for (let e = 0; e + 1 < a.length; e += 2) {
				const t = Math.max(0, Math.ceil((a[e] - n) / s - .5)), i = Math.min(r - 1, Math.ceil((a[e + 1] - n) / s - .5) - 1);
				for (let e = t; e <= i; e++) o(f, e);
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
	const et = (t) => Array.isArray(t) && Number.isFinite(t[0]) && Number.isFinite(t[1]), ot = Math.PI / 180, rt = Math.exp(3.5 * .05), at = Int8Array.of(-1, -1, 0, 1, 1, 1, 0, -1), nt = Int8Array.of(0, 1, 1, 1, 0, -1, -1, -1);
	function it(t, e) {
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
	function st(t, e, o) {
		const r = Math.floor((e - t.lonW) / t.dLon), a = Math.floor((t.latN - o) / t.dLat);
		return r < 0 || a < 0 || r >= t.w || a >= t.h ? -1 : a * t.w + r;
	}
	function ct(t, e) {
		const o = e % t.w, r = (e - o) / t.w;
		return [t.lonW + (o + .5) * t.dLon, t.latN - (r + .5) * t.dLat];
	}
	var lt = class {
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
	function ut(t, e) {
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
		const { w: o, h: r, cotas: a, passoH: n, dy: i } = t, s = e % o, c = (e - s) / o;
		if (0 === c || 0 === s || c === r - 1 || s === o - 1) return 0;
		const l = a[e + 1], u = a[e - 1], h = a[e - o], d = a[e + o];
		return Number.isFinite(l) && Number.isFinite(u) && Number.isFinite(h) && Number.isFinite(d) ? Math.hypot((l - u) / (2 * n[8 * c + 2]), (h - d) / (2 * i)) : 0;
	}
	const Mt = Object.freeze({
		semRelevo: "sem_relevo",
		agua: "agua",
		curso: "curso_dagua",
		rampa: "rampa",
		restritivo: "restritivo"
	}), { semRelevo: gt, agua: vt, curso: yt, rampa: bt, restritivo: xt } = Mt, wt = Object.freeze([
		null,
		bt,
		gt,
		vt,
		yt,
		xt,
		...M.map((t) => t.id)
	]), At = new Map(wt.map((t, e) => [t, e])), Pt = (t) => wt[t] ?? null;
	function zt(t, e) {
		const o = Math.max(1, e);
		return Object.entries(t ?? {}).map(([t, e]) => ({
			motivo: t,
			pct: 100 * e / o
		})).sort((t, e) => e.pct - t.pct);
	}
	const _t = 0x56bc75e2d63100000;
	function jt(t, e, o, r, a) {
		let n = 0;
		r[0] = 0, a[0] = -0x56bc75e2d63100000, a[1] = _t;
		for (let i = 1; i < e; i++) {
			let e = (t[i] + i * i - (t[r[n]] + r[n] * r[n])) / (2 * i - 2 * r[n]);
			for (; e <= a[n];) n--, e = (t[i] + i * i - (t[r[n]] + r[n] * r[n])) / (2 * i - 2 * r[n]);
			n++, r[n] = i, a[n] = e, a[n + 1] = _t;
		}
		n = 0;
		for (let i = 0; i < e; i++) {
			for (; a[n + 1] < i;) n++;
			const e = i - r[n];
			o[i] = e * e + t[r[n]];
		}
	}
	function Ft(t, e, o) {
		const r = Math.max(e, o), a = new Float64Array(r), n = new Float64Array(r), i = new Float64Array(r + 1), s = new Int32Array(r), c = new Float64Array(e * o);
		let l = !1;
		for (let h = 0; h < e; h++) {
			for (let r = 0; r < o; r++) {
				const o = 1 === t[r * e + h];
				o && (l = !0), a[r] = o ? 0 : _t;
			}
			jt(a, o, n, s, i);
			for (let t = 0; t < o; t++) c[t * e + h] = n[t];
		}
		const u = new Float32Array(e * o);
		if (!l) return u.fill(1 / 0);
		for (let h = 0; h < o; h++) {
			const t = h * e;
			for (let o = 0; o < e; o++) a[o] = c[t + o];
			jt(a, e, n, s, i);
			for (let o = 0; o < e; o++) u[t + o] = n[o] >= _t / 2 ? 1 / 0 : Math.sqrt(n[o]);
		}
		return u;
	}
	const Vt = (t, e) => Math.max(0, 2 * t - 1) * e, Ot = (t, e) => (t / e + 1) / 2, qt = Int8Array.of(-1, -1, 0, 1, 1, 1, 0, -1), kt = Int8Array.of(0, 1, 1, 1, 0, -1, -1, -1), Et = Math.SQRT2;
	function St(t, e, o, r, a) {
		if (r < 0) return -1;
		if (t[r]) return r;
		const n = r % e, i = (r - n) / e;
		let s = -1, c = 1 / 0;
		for (let l = 1; l <= a; l++) {
			for (let r = -l; r <= l; r++) for (let a = -l; a <= l; a++) {
				if (Math.max(Math.abs(r), Math.abs(a)) !== l) continue;
				const u = i + r, h = n + a;
				if (u < 0 || h < 0 || u >= o || h >= e) continue;
				const d = u * e + h;
				if (!t[d]) continue;
				const f = r * r + a * a;
				f < c && (c = f, s = d);
			}
			if (s >= 0) return s;
		}
		return -1;
	}
	function Ut({ w: t, h: e, dist: o, permitida: r, raioPleno: a, raioAbaixo: n = 0, origem: i, destino: s, travessia: c = null }) {
		if (i < 0 || s < 0 || !r[i] || !r[s]) return null;
		const l = t * e, u = c ? ((t, e) => Et * t * (1 + e / .5 + 6 + 12))(l, a) : 0, h = new Float64Array(l).fill(1 / 0), d = new Int32Array(l).fill(-1), f = new Uint8Array(l), p = new lt(4096), m = s % t, M = (s - m) / t, g = (e) => {
			const o = e % t, r = (e - o) / t, a = Math.abs(o - m), n = Math.abs(r - M);
			return Math.max(a, n) + (Et - 1) * Math.min(a, n);
		};
		for (h[i] = 0, p.empurrar(g(i), i); p.tamanho > 0;) {
			const i = p.extrair();
			if (f[i]) continue;
			if (f[i] = 1, i === s) break;
			const l = i % t, m = (i - l) / t;
			for (let s = 0; s < 8; s++) {
				const M = m + qt[s], v = l + kt[s];
				if (M < 0 || v < 0 || M >= e || v >= t) continue;
				const y = M * t + v;
				if (!r[y] || f[y]) continue;
				if (!(1 & ~s || r[m * t + v] || r[M * t + l])) continue;
				const b = o[y], x = c ? c[y] : 0, w = 1 + a / Math.max(b, .5) + (b < a ? 6 : 0) + (b < n ? 12 : 0) + (x ? u * (2 === x ? .25 : 1) : 0), A = h[i] + (1 & ~s ? 1 : Et) * w;
				A < h[y] && (h[y] = A, d[y] = i, p.empurrar(A + g(y), y));
			}
		}
		if (!Number.isFinite(h[s])) return null;
		const v = [];
		for (let y = s; -1 !== y; y = d[y]) v.push(y);
		return Int32Array.from(v.reverse());
	}
	function Nt(t, e, o, r = 3, a = () => !0) {
		const n = [];
		let i = null;
		for (let s = 0; s < t.length; s++) {
			if (!a(s)) {
				i = null;
				continue;
			}
			const c = e[t[s]];
			c < o && (i && s - i.fim <= r ? (i.fim = s, c < i.menorDist && (i.menorDist = c, i.meio = s)) : (i = {
				inicio: s,
				fim: s,
				menorDist: c,
				meio: s
			}, n.push(i)));
		}
		return n;
	}
	function Lt(t, e, o = 3) {
		const r = [];
		let a = null;
		for (let n = 0; n < t.length; n++) {
			const i = e[t[n]];
			i && (a && n - a.fim <= o ? a.fim = n : (a = {
				inicio: n,
				fim: n,
				meio: n,
				pelaVia: !1
			}, r.push(a)), 2 === i && (a.pelaVia = !0));
		}
		for (const n of r) n.meio = Math.round((n.inicio + n.fim) / 2);
		return r;
	}
	function Ct(t, e, o, r, a) {
		const n = new Uint8Array(o * r);
		for (const u of t) n[u] = 1;
		const i = Ft(n, o, r), s = new Uint8Array(o * r), c = Array.from(t);
		for (const u of t) s[u] = 1;
		const l = (t) => {
			s[t] || e[t] || i[t] > a || (s[t] = 1, c.push(t));
		};
		for (let u = 0; u < c.length; u++) {
			const t = c[u], e = t % o, a = (t - e) / o;
			a > 0 && l(t - o), a < r - 1 && l(t + o), e > 0 && l(t - 1), e < o - 1 && l(t + 1);
		}
		for (let u = 1; u < t.length; u++) {
			const r = t[u - 1], a = t[u], n = r % o, i = a % o;
			if (n === i || r - n === a - i) continue;
			const c = r - n + i, l = a - i + n;
			s[c] || s[l] || (s[e[c] && !e[l] ? l : c] = 1);
		}
		return s;
	}
	const Dt = Math.cos(Math.PI / 6);
	function It({ w: t, h: e, i: o, parede: r, teto: a, sentido: n = null }) {
		const i = o % t, s = (o - i) / t, c = n ? Math.hypot(n[0], n[1]) : 0;
		let l = 1 / 0, u = 1 / 0, h = [];
		for (let d = 0; d < 32; d++) {
			const o = Math.PI * d / 32, f = Math.cos(o), p = Math.sin(o);
			if (c > 0 && Math.abs(f * n[0] + p * n[1]) / c > Dt) continue;
			let m = 0, M = !1;
			const g = [];
			for (const n of [1, -1]) {
				let o = .25, c = -1, l = !1;
				for (; !l && o <= a;) {
					const a = Math.round(i + n * f * o), u = Math.round(s + n * p * o);
					a < 0 || u < 0 || a >= t || u >= e ? (M = !0, l = !0) : r(u * t + a) ? (c = u * t + a, l = !0) : o += .5;
				}
				m += l ? o - .25 : o, g.push(c);
			}
			M ? u = Math.min(u, m) : m < l && (l = m, h = g);
		}
		return {
			fechada: l,
			aberta: u,
			fins: h
		};
	}
	function Bt(t, e) {
		const { eixo: o, w: r, h: a, passo: n, larguraM: i, barreira: s, terreno: c, bloqueadoPor: l } = e, u = i / n + 1, h = Math.ceil(u) + 2, d = Vt(t.menorDist, n), f = Math.max(1, Math.round(100 / n)), p = (t) => {
			const e = o[Math.max(0, t - f)], a = o[Math.min(o.length - 1, t + f)];
			return [a % r - e % r, Math.floor(a / r) - Math.floor(e / r)];
		}, m = (e) => {
			const n = {
				fechada: 1 / 0,
				aberta: 1 / 0,
				fins: [],
				meio: t.meio
			};
			for (let i = t.inicio; i <= t.fim; i++) {
				const t = It({
					w: r,
					h: a,
					i: o[i],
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
		if (M.fechada < u) {
			const t = M.fechada * n;
			return {
				causa: Math.round(t) < i ? "terreno" : "eixo",
				larguraM: t,
				meio: M.meio
			};
		}
		const g = m((t) => 1 === s[t]);
		if (Math.min(M.aberta, g.fechada, g.aberta) < u) return {
			causa: "borda",
			larguraM: d,
			meio: t.meio
		};
		const v = m((t) => 1 === s[t] || l[t] >= 0), y = v.fechada < u ? v.fins.map((t) => t >= 0 ? l[t] : -1).find((t) => t >= 0) : void 0;
		return void 0 === y ? {
			causa: "eixo",
			larguraM: Math.max(i, d),
			meio: t.meio
		} : {
			causa: "vizinho",
			larguraM: d,
			meio: t.meio,
			com: y
		};
	}
	const Tt = Object.freeze({
		ex_cmp: 1500,
		de: 500,
		bda: 250
	});
	function Rt(t, e) {
		const { w: o, h: r, passo: a, barreira: n, origem: i, destino: s, larguraM: c, larguraAbaixoM: l } = t, u = Math.max(1, Math.min(6, t.maxCorredores ?? 4)), h = t.separacaoMinimaM ?? 200, d = t.dist ?? Ft(n, o, r), f = Ot(c, a), p = Ot(Math.min(l, c), a), m = o * r, M = t.passagens ?? null, g = new Uint8Array(m);
		for (let E = 0; E < m; E++) g[E] = !n[E] || M && M[E] ? 1 : 0;
		let v = g;
		if (e) {
			v = g.slice();
			for (let t = 0; t < m; t++) e[t] && (v[t] = 1);
		}
		const y = Math.ceil(Math.max(2 * f, 2e3 / a)), b = (t) => {
			const a = St(g, o, r, t, y);
			return a >= 0 || !e ? a : St(v, o, r, t, y);
		}, x = b(i), w = b(s);
		if (x < 0 || w < 0) return {
			corredores: [],
			naoCanaliza: !1,
			motivo: x < 0 ? "partida" : "objetivo",
			origem: x,
			destino: w
		};
		const A = t.terreno ?? null, P = new Int8Array(m).fill(-1), z = 2 * f + h / a, _ = new Uint8Array(m), j = x % o, F = (x - j) / o, V = w % o, O = (w - V) / o;
		for (let E = 0; E < r; E++) for (let t = 0; t < o; t++) (Math.hypot(t - j, E - F) <= z || Math.hypot(t - V, E - O) <= z) && (_[E * o + t] = 1);
		const q = [], k = v.slice();
		for (let E = 0; E < u; E++) {
			const i = Ut({
				w: o,
				h: r,
				dist: d,
				permitida: k,
				raioPleno: f,
				raioAbaixo: p,
				origem: x,
				destino: w,
				travessia: e
			});
			if (!i) break;
			const s = Ct(i, n, o, r, f), u = (t) => {
				const e = t % o, r = (t - e) / o;
				return Math.hypot(e - j, r - F) <= f || Math.hypot(e - V, r - O) <= f;
			}, M = e ? Lt(i, e) : [], g = new Uint8Array(i.length), v = Math.ceil(f);
			for (const t of M) for (let e = Math.max(0, t.inicio - v); e <= Math.min(i.length - 1, t.fim + v); e++) g[e] = 1;
			let y = 1 / 0, b = 0;
			const z = [];
			for (let t = 0; t < i.length; t++) {
				const e = d[i[t]];
				if (e < y && e >= f && !u(i[t]) && (y = e), z.push(Vt(e, a)), t > 0) {
					const e = i[t - 1], r = i[t];
					b += (e % o !== r % o && Math.floor(e / o) !== Math.floor(r / o) ? Et : 1) * a;
				}
			}
			z.sort((t, e) => t - e);
			const S = {
				eixo: i,
				w: o,
				h: r,
				passo: a,
				larguraM: c,
				barreira: n,
				terreno: A,
				bloqueadoPor: P
			}, U = (e) => {
				if (!t.celulasDePonte) return !1;
				for (let o = e.inicio; o <= e.fim; o++) if (t.celulasDePonte[i[o]]) return !0;
				return !1;
			}, N = [], L = [], C = [];
			let D = Number.isFinite(y) ? Vt(y, a) : 1 / 0;
			for (const t of Nt(i, d, f, 3, (t) => !u(i[t]) && !g[t])) {
				const { causa: e, ...o } = Bt(t, S);
				D = Math.min(D, o.larguraM);
				const r = o.larguraM < Math.min(l, c);
				"terreno" === e ? N.push({
					...t,
					...o,
					grave: r,
					...U(t) ? { ponte: !0 } : {}
				}) : "borda" === e ? C.push({
					...t,
					...o
				}) : "vizinho" === e && L.push({
					...t,
					...o
				});
			}
			q.push({
				eixo: i,
				faixa: s,
				larguraMinM: Number.isFinite(D) ? D : Vt(d[i[0]], a),
				larguraMedianaM: z[Math.floor(z.length / 2)] ?? 0,
				extensaoM: b,
				estreitos: N,
				divididos: L,
				naBorda: C,
				travessias: M,
				canalizado: z.filter((t) => t <= 3 * c).length / Math.max(1, z.length)
			});
			const I = Ft(s, o, r), B = f + h / a, T = (t) => {
				k[t] = 0, P[t] < 0 && (P[t] = E);
			};
			for (let t = 0; t < m; t++) k[t] && !_[t] && I[t] < B && T(t);
			for (let t = 0; t < m; t++) s[t] && !_[t] && T(t);
		}
		return {
			corredores: q,
			naoCanaliza: q.length > 0 && q.every((t) => t.canalizado < .2),
			motivo: q.length ? null : "ligacao",
			origem: x,
			destino: w
		};
	}
	function Kt(t, e) {
		if (1 === t.length) return t[0];
		let o = 0;
		const r = [];
		for (let n = 1; n < t.length; n++) {
			const e = Math.hypot(t[n][0] - t[n - 1][0], t[n][1] - t[n - 1][1]);
			r.push(e), o += e;
		}
		let a = Math.max(0, Math.min(1, e)) * o;
		for (let n = 0; n < r.length; n++) {
			if (a <= r[n] || n === r.length - 1) {
				const e = r[n] > 0 ? Math.min(1, a / r[n]) : 0;
				return [t[n][0] + e * (t[n + 1][0] - t[n][0]), t[n][1] + e * (t[n + 1][1] - t[n][1])];
			}
			a -= r[n];
		}
		return t[t.length - 1];
	}
	const Wt = Object.freeze([
		.25,
		.35,
		.45,
		.55,
		.65,
		.75
	]);
	function Gt(t, e = 24) {
		const o = [];
		for (let r = 0; r <= e; r++) {
			let a = 0, n = 0;
			for (const o of t) {
				const t = Kt(o, r / e);
				a += t[0], n += t[1];
			}
			o.push([a / t.length, n / t.length]);
		}
		return o;
	}
	const $t = Math.PI / 180, Xt = (t, e) => (t / e + 1) / 2;
	function Ht(t, e, o, r) {
		const a = r.x - o.x, n = r.y - o.y, i = Math.max(0, Math.min(1, ((t - o.x) * a + (e - o.y) * n) / (a * a + n * n || 1)));
		return Math.hypot(t - o.x - i * a, e - o.y - i * n);
	}
	function Jt(t, e, o, r, a) {
		if (!t?.length) return null;
		const i = t[0].z, s = 2 ** i, l = (e + 180) / 360 * s, u = Math.sin(o * $t), h = (.5 - Math.log((1 + u) / (1 - u)) / (4 * Math.PI)) * s, f = t.find((t) => t.z === i && t.x === Math.floor(l) && t.y === Math.floor(h));
		if (!f?.buffer?.byteLength) return null;
		let p = a.get(f);
		if (void 0 === p) {
			try {
				p = new n(new c(new Uint8Array(f.buffer))).layers.water ?? null;
			} catch {
				p = null;
			}
			a.set(f, p);
		}
		if (!p) return null;
		const m = p.extent || 4096, M = (l - f.x) * m, g = (h - f.y) * m;
		let v = null, y = r / (2 * Math.PI * d * Math.cos(o * $t) / s / m);
		for (let n = 0; n < p.length; n++) {
			const t = p.feature(n), e = t.properties?.["@name"];
			if (e && (2 === t.type || 3 === t.type)) for (const o of t.loadGeometry()) for (let t = 1; t < o.length; t++) {
				const r = Ht(M, g, o[t - 1], o[t]);
				r < y && (y = r, v = String(e));
			}
		}
		return v;
	}
	function Qt(t, e, o = null, r = null) {
		const { w: a, cotas: n, codigoCelula: i, fatorDoCodigo: s, passoH: c, vBase: l, fatorDaRampa: u } = t, h = (t) => Boolean(o?.liberadas[t]), d = (t) => h(t) ? o.fatorDaVia[t] || 1 : s[i[t]];
		let f = 0;
		for (let p = 1; p < e.length; p++) {
			if (r && (r[p] || r[p - 1])) continue;
			const t = e[p - 1], i = e[p], s = Math.floor(t / a), m = i % a - t % a, M = Math.floor(i / a) - s, g = c[8 * s + (M < 0 ? m < 0 ? 7 : m > 0 ? 1 : 0 : M > 0 ? m < 0 ? 5 : m > 0 ? 3 : 4 : m > 0 ? 2 : 6)], v = Number.isFinite(n[i]) && Number.isFinite(n[t]) ? n[i] - n[t] : 0, y = (d(t) + d(i)) / 2;
			if (h(t) && h(i)) {
				f += Math.hypot(g, v) / (o.vEstrada * y);
				continue;
			}
			const b = Math.max(.05, u(v / g) * y);
			f += Math.hypot(g, v) / (l * b);
		}
		return f;
	}
	function Yt(t, e = () => {}) {
		const { aneis: o, partida: r, objetivo: a, periodo: n, parametros: i, zoom: s, tiles: c, coberturaTiles: l, passo: m } = t;
		if (!w.includes(n)) throw new Error(`Período desconhecido: ${n}`);
		const v = function(t) {
			const e = [];
			if (!t || "object" != typeof t) return ["Parâmetros ausentes."];
			const o = t.velocidadeKmh ?? {};
			V(o.dia) || e.push("A velocidade de dia precisa ser um número maior que zero."), V(o.noite) || e.push("A velocidade de noite precisa ser um número maior que zero.");
			const r = t.rampa ?? {};
			A.includes(r.curva) || e.push("A curva de declividade precisa ser \"tobler\" ou \"linear\".");
			for (const [i, s] of [
				["fimAdequadoPct", "fim do adequado"],
				["impeditivoPct", "início do impeditivo"],
				["restritivoAcimaPct", "restritivo acima de"]
			]) O(r[i] ?? null) || e.push(`A declividade "${s}" precisa ser vazia ou um número maior ou igual a zero.`);
			"linear" === r.curva && ("number" != typeof r.fimAdequadoPct || "number" != typeof r.impeditivoPct ? e.push("A queda linear precisa do fim do adequado e do início do impeditivo.") : r.fimAdequadoPct < r.impeditivoPct || e.push("O fim do adequado precisa ser menor que o início do impeditivo.")), "number" == typeof t.fatorRestritivo && t.fatorRestritivo > 0 && t.fatorRestritivo <= 1 || e.push("O fator do restritivo precisa estar entre 0 (exclusive) e 1.");
			const a = t.cobertura ?? {};
			for (const { id: i, rotulo: s } of M) y.includes(a[i]) || e.push(`A cobertura "${s}" precisa ser adequado, restritivo ou impeditivo.`);
			for (const { id: i, rotulo: s } of g) {
				const o = t.hidrografia?.[i];
				void 0 === o || y.includes(o) || e.push(`A hidrografia "${s}" precisa ser adequado, restritivo ou impeditivo.`);
			}
			const n = t.estradaKmh;
			void 0 !== n && (n && "object" == typeof n ? (void 0 === n.dia || V(n.dia) || e.push("A velocidade em estrada de dia precisa ser um número maior que zero."), void 0 === n.noite || V(n.noite) || e.push("A velocidade em estrada de noite precisa ser um número maior que zero.")) : e.push("A velocidade em estrada precisa ter o dia e a noite."));
			for (const { id: i, rotulo: s } of b) {
				const o = t.vias?.[i];
				void 0 === o || x.includes(o) || e.push(`A via "${s}" precisa ser adequado, restritivo ou não conta.`);
			}
			return e;
		}(i);
		if (v.length) throw new Error(v.join(" "));
		const P = pt(t.planejador), z = P.corredor.larguraM, _ = function(t) {
			const e = function(t) {
				const e = ft.findIndex((e) => e.id === t);
				return e >= 0 && e + 1 < ft.length ? ft[e + 1] : null;
			}(t);
			return e ? e.corredor.larguraM : pt(t).corredor.larguraM / 2;
		}(P.id), j = !0 === t.restritivoComoBarreira, F = function(t, e, o = 4e6) {
			if (!(e > 0)) throw new Error("passo precisa ser positivo");
			const { oeste: r, sul: a, leste: n, norte: i } = t;
			if (!(n > r && i > a)) throw new Error("A área desenhada não tem extensão.");
			const s = Math.cos((i + a) / 2 * ht), c = (t) => {
				const e = t / d * dt, o = e / s;
				return {
					dLat: e,
					dLon: o,
					w: Math.max(1, Math.ceil((n - r) / o)),
					h: Math.max(1, Math.ceil((i - a) / e))
				};
			};
			let l = e, u = c(l), h = !1;
			return u.w * u.h > o && (l *= 1.001 * Math.sqrt(u.w * u.h / o), u = c(l), h = !0), {
				lonW: r,
				latN: i,
				dLon: u.dLon,
				dLat: u.dLat,
				w: u.w,
				h: u.h,
				passo: l,
				engrossou: h
			};
		}(function(t) {
			let e = 180, o = -180, r = 90, a = -90;
			for (const n of t) for (const [t, i] of n) t < e && (e = t), t > o && (o = t), i < r && (r = i), i > a && (a = i);
			return {
				oeste: e,
				sul: r,
				leste: o,
				norte: a
			};
		}(o), m);
		e("relevo", 0);
		const U = function(t, e, o = null) {
			const { lonW: r, latN: a, dLon: n, dLat: i, w: s, h: c } = t, l = new Float32Array(s * c);
			for (let u = 0; u < c; u++) {
				const t = a - (u + .5) * i, h = u * s;
				for (let o = 0; o < s; o++) l[h + o] = e(t, r + (o + .5) * n);
				!o || 63 & ~u || o(u / c);
			}
			return o && o(1), l;
		}(F, function(t, e) {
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
					const l = Math.floor(s), d = Math.floor(c), f = h(i, n, e, o, l, d), p = h(i, n, e, o, l + 1, d), m = h(i, n, e, o, l, d + 1), M = h(i, n, e, o, l + 1, d + 1);
					if (!(f >= -1 / 0 && p >= -1 / 0 && m >= -1 / 0 && M >= -1 / 0)) return u(t, r, a);
					const g = s - l, v = c - d;
					return (f * (1 - g) + p * g) * (1 - v) + (m * (1 - g) + M * g) * v;
				}(a, r.x, r.y, r.px, r.py, c, l) : NaN;
			};
		}(s, c ?? []), (t) => e("relevo", t));
		e("cobertura", 0);
		const N = function(t, e, o = null) {
			const r = new Uint8Array(t.w * t.h), a = {
				classes: r,
				cruzamentos: /* @__PURE__ */ new Float64Array(4096)
			};
			return W(t, e, ["land_cover", "water"], a, (t, e) => {
				const o = "water" === t;
				for (let r = 0; r < e.length; r++) {
					const t = e.feature(r);
					if (o && 2 === t.type) {
						K(t.loadGeometry(), a);
						continue;
					}
					if (3 !== t.type) continue;
					const n = o ? 255 : S.get(t.properties.subtype);
					n && T(t.loadGeometry(), n, a);
				}
			}, o), r;
		}(F, l ?? [], (t) => e("cobertura", t)), L = function(t, e, o, r, a, n = null, i = "a_pe", s = null) {
			const { w: c, h: l, latN: u, dLat: h, dLon: f } = t, p = r.velocidadeKmh[a];
			if (!(p > 0)) throw new Error(`Velocidade inválida para o período ${a}.`);
			const m = (/* @__PURE__ */ new Float64Array(256)).fill(1);
			M.forEach(({ id: t }, e) => {
				const o = r.cobertura[t];
				m[e + 1] = "impeditivo" === o ? 0 : "restritivo" === o ? r.fatorRestritivo : 1;
			});
			const g = (t) => "impeditivo" === t ? 0 : "restritivo" === t ? r.fatorRestritivo : 1;
			m[255] = g(k(r, "massa_dagua"));
			const v = g(k(r, "curso_dagua"));
			for (let d = 0; d <= M.length; d++) m[128 | d] = m[d] * v;
			m[253] = 0;
			const y = c * l, x = new Uint8Array(y);
			for (let d = 0; d < y; d++) x[d] = Number.isFinite(e[d]) ? o[d] : 253;
			const w = h * ot * d, A = (t) => f * ot * d * Math.cos(t * ot), P = new Float64Array(8 * l);
			let z = 1 / 0;
			for (let d = 0; d < l; d++) {
				const t = A(u - (d + .5) * h), e = A(u - d * h), o = A(u - (d + 1) * h);
				z = Math.min(z, t, e, o);
				const r = Math.hypot(w, e), a = Math.hypot(w, o);
				P.set([
					w,
					r,
					t,
					a,
					w,
					a,
					t,
					r
				], 8 * d);
			}
			const _ = /* @__PURE__ */ new Int32Array(8);
			for (let d = 0; d < 8; d++) _[d] = at[d] * c + nt[d];
			const j = p / 3.6;
			let F = null, V = 0, O = !1;
			const E = Float64Array.of(0, 1, r.fatorRestritivo);
			if (n) {
				const { estradaKmh: t, vias: e } = q(r, i);
				V = t[a] / 3.6;
				let o = 0, s = 0;
				for (const { id: r } of b) "adequado" === e[r] ? o |= $[r] : "restritivo" === e[r] && (s |= $[r]);
				F = new Uint8Array(y);
				for (let r = 0; r < y; r++) {
					const t = n[r];
					if (!t || 253 === x[r]) continue;
					const e = t & o ? 1 : t & s ? 2 : 0;
					e && (F[r] = e, O = !0);
				}
				O || (F = null);
			}
			let S = null;
			if (F) {
				S = new Uint8Array(y);
				for (let t = 0; t < y; t++) {
					if (!F[t]) continue;
					const e = x[t];
					(255 === e || 128 & e && 0 === v) && (S[t] = 1);
				}
			}
			const U = F ? V * function(t, e) {
				let o = 0;
				for (const { id: r } of b) {
					if ("adequado" === t[r]) return 1;
					"restritivo" === t[r] && (o = e);
				}
				return o;
			}(q(r, i).vias, r.fatorRestritivo) : 0;
			return {
				grade: t,
				w: c,
				h: l,
				cotas: e,
				codigoCelula: x,
				fatorDoCodigo: m,
				passoH: P,
				deslocamentoIndice: _,
				vBase: j,
				vMax: Math.max(j * (N = r.rampa, "tobler" === N.curva ? rt : 1), U),
				fatorDaRampa: it(r.rampa, r.fatorRestritivo),
				dxMin: z,
				dy: w,
				via: F,
				fatorDaVia: E,
				vEstrada: V,
				bitsDasVias: n,
				ponteCelula: S,
				pontosDaVia: s,
				fatorDaVista: null,
				vistaProibe: !1
			};
			var N;
		}(F, U, N, i, n), C = function(t, e) {
			const { lonW: o, latN: r, dLon: a, dLat: n, w: i, h: s } = t, c = new Uint8Array(i * s), l = [];
			for (let u = 0; u < s; u++) {
				const t = r - (u + .5) * n;
				l.length = 0;
				for (const o of e) for (let e = 0, r = o.length - 1; e < o.length; r = e++) {
					const [a, n] = o[r], [i, s] = o[e];
					n > t != s > t && l.push(a + (t - n) / (s - n) * (i - a));
				}
				l.sort((t, e) => t - e);
				for (let e = 0; e + 1 < l.length; e += 2) {
					const t = Math.max(0, Math.ceil((l[e] - o) / a - .5)), r = Math.min(i - 1, Math.floor((l[e + 1] - o) / a - .5));
					for (let e = t; e <= r; e++) c[u * i + e] = 1;
				}
			}
			return c;
		}(F, o), D = function(t, e, { dentro: o = null, restritivoComoBarreira: r = !1 } = {}) {
			const { w: a, h: n, codigoCelula: i, fatorDoCodigo: s } = t, c = a * n, l = new Uint8Array(c), u = new Uint8Array(c), h = new Uint8Array(c), d = new Uint8Array(c), f = new Uint8Array(c), p = Number.isFinite(e?.impeditivoPct) ? e.impeditivoPct / 100 : 1 / 0, m = "linear" === e?.curva && Number.isFinite(e?.fimAdequadoPct) ? e.fimAdequadoPct / 100 : 1 / 0, g = Number.isFinite(e?.restritivoAcimaPct) ? e.restritivoAcimaPct / 100 : 1 / 0, v = Math.min(m, g), y = {}, b = (t, e) => {
				y[t] = (y[t] ?? 0) + 1, f[e] = At.get(t) ?? 0;
			};
			let x = 0, w = 0, A = 0;
			for (let P = 0; P < n; P++) for (let e = 0; e < a; e++) {
				const c = P * a + e, f = !(0 === P || 0 === e || P === n - 1 || e === a - 1 || o && !o[c]);
				f ? A++ : l[c] = 1;
				const m = i[c], g = 253 === m ? 0 : s[m], y = mt(t, c);
				if (0 === g || y >= p) {
					if (u[c] = 1, !f) continue;
					l[c] = 1, w++, 253 !== m && (d[c] = 1), 0 !== g ? b(bt, c) : 253 === m ? b(gt, c) : 255 === m ? b(vt, c) : 0 !== s[-129 & m] ? b(yt, c) : b(M[E(m) - 1]?.id ?? gt, c);
				} else if (g < 1 || y > v) {
					if (r ? u[c] = 1 : h[c] = 1, !f) continue;
					x++, r && (l[c] = 1, d[c] = 1, b(xt, c));
				}
			}
			return {
				barreira: l,
				terreno: u,
				restritivo: h,
				atravessavel: d,
				motivoDaCelula: f,
				restritivas: x,
				impeditivas: w,
				celulasDentro: A,
				motivos: y
			};
		}(L, i.rampa, {
			dentro: C,
			restritivoComoBarreira: j
		}), { barreira: I, terreno: B, restritivo: R, restritivas: H, impeditivas: lt, celulasDentro: wt } = D, { w: _t, h: jt } = F, Vt = function(t, e, o, r, a) {
			if (!Array.isArray(t.viasTiles)) return null;
			const n = function(t, e, o = null, { pontos: r = null } = {}) {
				const a = new Uint8Array(t.w * t.h), n = { classes: a }, i = r ? (t, e, o, [a, n, i, s]) => {
					const c = i - a, l = s - n, u = c * c + l * l;
					let h = u > 0 ? ((e - a) * c + (o - n) * l) / u : 0;
					h = h < 0 ? 0 : h > 1 ? 1 : h;
					const d = a + c * h, f = n + l * h, p = (d - e) ** 2 + (f - o) ** 2, m = r.get(t);
					(!m || p < m[2]) && r.set(t, Float64Array.of(d, f, p));
				} : null;
				return W(t, e, ["vias"], n, (t, e) => {
					for (let o = 0; o < e.length; o++) {
						const t = e.feature(o);
						if (2 !== t.type) continue;
						const r = G[Number(t.properties?.via)];
						if (!r) continue;
						const s = r | (1 === Number(t.properties?.ponte) ? 8 : 0);
						K(t.loadGeometry(), n, (t, e, o, r) => {
							a[t] |= s, i && i(t, e, o, r);
						});
					}
				}, o), a;
			}(e, t.viasTiles), i = function(t, e, o, r, { raioPontoM: a = 50 } = {}) {
				const { w: n, h: i, dLat: s, dLon: c, latN: l } = t, u = {
					bloqueios: 0,
					celulasFechadas: 0,
					pontesFechadas: 0
				};
				if (!Array.isArray(r) || 0 === r.length) return u;
				const h = (t) => {
					return Boolean(7 & e[t] && o && (255 === (r = o[t]) || !!(128 & r)));
					var r;
				}, f = (t) => {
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
				}, p = s * X * d;
				for (const m of r) {
					const e = m?.geometria;
					if (!e || !Array.isArray(e.coordinates)) continue;
					let o = !1;
					const r = (t, e) => {
						t < 0 || t >= i || e < 0 || e >= n || f(t * n + e) && (o = !0);
					};
					for (const a of Y(e)) {
						const e = a.map((t) => Array.isArray(t) ? t.filter(et) : []).filter((t) => t.length >= 3);
						e.length && (Q(t, e, r), J(t, e.map((t) => [...t, t[0]]), r));
					}
					J(t, Z(e).map((t) => Array.isArray(t) ? t.filter(et) : []), r);
					for (const n of tt(e).filter(et)) {
						const e = n[1], o = c * X * d * Math.cos(e * X), i = Math.max(1, Math.ceil(a / p)), u = Math.max(1, Math.ceil(a / o)), h = (l - e) / s, f = (n[0] - t.lonW) / c, m = Math.floor(h), M = Math.floor(f);
						for (let t = m - i; t <= m + i; t++) for (let e = M - u; e <= M + u; e++) {
							const n = Math.max(0, t - h, h - (t + 1)) * p, i = Math.max(0, e - f, f - (e + 1)) * o;
							(t === m && e === M || Math.hypot(i, n) <= a) && r(t, e);
						}
					}
					o && u.bloqueios++;
				}
				return u;
			}(e, n, o, t.bloqueios ?? []).pontesFechadas, { vias: s } = q(t.parametros, t.tropa);
			let c = 0;
			for (const { id: d } of b) "nao_conta" !== s[d] && (c |= $[d]);
			const { codigoCelula: l } = r;
			let u = 0;
			for (const { id: d } of b) "adequado" === s[d] && (u |= $[d]);
			const h = new Uint8Array(e.w * e.h), f = new Uint8Array(e.w * e.h), p = new Float32Array(e.w * e.h), m = new Uint8Array(e.w * e.h), M = new Uint8Array(e.w * e.h), g = (t) => 255 === t || Boolean(128 & t);
			for (let d = 0; d < h.length; d++) {
				const e = l[d];
				n[d] & c && a[d] ? (p[d] = n[d] & u ? 1 : t.parametros.fatorRestritivo, g(e) ? (h[d] = 1, 255 !== e && (M[d] = 1)) : 253 !== e && (f[d] = 1)) : g(e) && (m[d] = 1);
			}
			return {
				ponte: h,
				viaEmTerra: f,
				agua: m,
				deLinha: M,
				fechadas: i,
				fatorDaVia: p,
				vEstrada: q(t.parametros, t.tropa).estradaKmh["noite" === t.periodo ? "noite" : "dia"] / 3.6
			};
		}(t, F, N, L, C);
		let Ot = 0, Et = 0;
		for (let u = 0; u < _t * jt; u++) C[u] && (Ot++, 0 === E(N[u]) && Et++);
		const St = {
			celulaM: Math.round(10 * F.passo) / 10,
			passoDoMdtM: Math.round(10 * m) / 10,
			engrossou: F.engrossou,
			celulas: _t * jt,
			semCoberturaPct: 100 * Et / Math.max(1, Ot),
			restritivas: H,
			impeditivas: lt,
			barreiraPct: 100 * (lt + (j ? H : 0)) / Math.max(1, wt),
			barra: zt(D.motivos, wt).slice(0, 3),
			restritivoComoBarreira: j,
			pontes: Vt ? {
				lidas: !0,
				ligam: 0,
				fechadas: Vt.fechadas
			} : { lidas: !1 }
		}, Ut = (t, e = {}) => ({
			planejador: P.id,
			larguraM: z,
			larguraAbaixoM: _,
			corredores: [],
			ordem: [],
			vias: [],
			naoCanaliza: !1,
			motivo: t,
			...e,
			resumo: St
		}), Nt = st(F, r.lon, r.lat), Lt = st(F, a.lon, a.lat);
		for (const [u, h] of [["partida", Nt], ["objetivo", Lt]]) {
			const t = ut(L, h);
			if (t) return Ut(u, { motivoDoPonto: t });
		}
		if (St.semCoberturaPct > 50) return Ut("cobertura");
		e("corredores", .1);
		let Ct = Ft(I, _t, jt), Dt = null;
		if (Vt) {
			const e = Number.isFinite(t.cabeceiraM) ? t.cabeceiraM : Tt[P.id];
			if (Dt = function({ w: t, h: e, barreira: o, dist: r, ponte: a, raioAbaixo: n, alcanceMax: i = null, viaEmTerra: s = null, agua: c = null, deLinha: l = null }) {
				const u = t * e, h = new Uint8Array(u), d = new Uint8Array(u), f = new Uint8Array(u), p = i ?? Math.ceil(2 * n) + 2, m = (t) => Boolean(s && s[t]);
				let M = 0;
				const g = [], v = new Uint8Array(u), y = (o, r) => {
					const a = o % t, n = (o - a) / t;
					for (let i = 0; i < 8; i++) {
						const o = n + qt[i], s = a + kt[i];
						o >= 0 && s >= 0 && o < e && s < t && r(o * t + s);
					}
				}, b = (e, o) => {
					const r = e % t;
					e >= t && o(e - t), e + t < u && o(e + t), r > 0 && o(e - 1), r < t - 1 && o(e + 1);
				}, x = (t, e, o) => {
					for (let r = 0; r < t.length; r++) {
						const a = new Set(t.flatMap((t, e) => e === r ? [] : t)), n = new Set(t[r]);
						let i = [...t[r]], s = !1;
						for (let t = 0; t < o && i.length && !s; t++) {
							const t = [];
							for (const o of i) y(o, (o) => {
								s || n.has(o) || e.has(o) || c[o] || (a.has(o) ? s = !0 : (n.add(o), t.push(o)));
							});
							i = t;
						}
						if (!s) return !0;
					}
					return !1;
				};
				let w = 0;
				for (let A = 0; A < u; A++) {
					if (!a[A] || v[A]) continue;
					const e = [A];
					v[A] = 1;
					for (let o = 0; o < e.length; o++) {
						const r = e[o], n = r % t;
						for (const o of [
							r - t,
							r + t,
							n > 0 ? r - 1 : -1,
							n < t - 1 ? r + 1 : -1
						]) o >= 0 && o < u && a[o] && !v[o] && (v[o] = 1, e.push(o));
					}
					const i = new Set(e), P = Boolean(l) && e.every((t) => l[t]) ? (t) => !o[t] : (t) => r[t] >= n, z = /* @__PURE__ */ new Set();
					for (const t of e) b(t, (t) => {
						i.has(t) || (s ? m(t) : !o[t]) && z.add(t);
					});
					const _ = [], j = /* @__PURE__ */ new Map();
					for (const t of z) {
						if (j.has(t)) continue;
						const e = [t];
						j.set(t, _.length);
						for (let t = 0; t < e.length; t++) y(e[t], (t) => {
							z.has(t) && !j.has(t) && (j.set(t, _.length), e.push(t));
						});
						_.push(e);
					}
					const F = [], V = [];
					for (const t of _) {
						const e = new Map(t.map((t) => [t, -1])), r = t.map((t) => [t, 0]);
						let a = -1;
						for (let t = 0; t < r.length && a < 0; t++) {
							const [n, s] = r[t];
							if (P(n)) {
								a = n;
								break;
							}
							s >= p || b(n, (t) => {
								e.has(t) || i.has(t) || (!o[t] || m(t) && m(n)) && (e.set(t, n), r.push([t, s + 1]));
							});
						}
						if (a < 0) continue;
						const n = [];
						for (let t = a; -1 !== t; t = e.get(t)) n.push(t);
						F.push(n), V.push(t);
					}
					if (F.length < 2) continue;
					if (c && !x(V, i, e.length + 4)) continue;
					w++, g.push(e[Math.floor(e.length / 2)]);
					for (const t of e) h[t] = 1, d[t] = 1, f[t] = 1;
					let O = !1;
					for (const t of F) for (const e of t) h[e] = 1, o[e] && (f[e] = 1, O = !0);
					O && M++;
				}
				return {
					passagens: h,
					celulasDePonte: d,
					liberadas: f,
					pontes: w,
					cabeceiras: M,
					meios: g
				};
			}({
				w: _t,
				h: jt,
				barreira: I,
				dist: Ct,
				ponte: Vt.ponte,
				viaEmTerra: Vt.viaEmTerra,
				agua: Vt.agua,
				deLinha: Vt.deLinha,
				raioAbaixo: Xt(Math.min(_, z), F.passo),
				alcanceMax: Math.ceil(e / F.passo) + 3
			}), St.pontes.ligam = Dt.pontes, St.pontes.pelaCabeceira = Dt.cabeceiras, St.pontes.cabeceiraM = e, St.pontes.ondeLigam = Dt.meios.map((t) => ct(F, t).map((t) => Math.round(1e6 * t) / 1e6)), Dt.pontes > 0) {
				for (let t = 0; t < _t * jt; t++) Dt.liberadas[t] && (I[t] = 0, B[t] = 0);
				Ct = Ft(I, _t, jt);
			}
		}
		const It = new Uint8Array(_t * jt);
		for (let u = 0; u < _t * jt; u++) {
			if (!D.atravessavel[u] || !I[u]) continue;
			const t = Vt && (Vt.ponte[u] || Vt.viaEmTerra[u]);
			It[u] = t ? 2 : 1;
		}
		const Bt = function(t) {
			const e = Rt(t, null);
			if (e.corredores.length || !t.travessia) return {
				...e,
				atravessou: !1,
				tentouAtravessar: !1
			};
			const o = Rt(t, t.travessia);
			return {
				...o,
				atravessou: o.corredores.length > 0,
				tentouAtravessar: !0
			};
		}({
			w: _t,
			h: jt,
			passo: F.passo,
			barreira: I,
			dist: Ct,
			terreno: B,
			origem: Nt,
			destino: Lt,
			larguraM: z,
			larguraAbaixoM: _,
			maxCorredores: t.maxCorredores,
			separacaoMinimaM: 200,
			travessia: It,
			...Dt?.pontes ? {
				passagens: Dt.passagens,
				celulasDePonte: Dt.celulasDePonte
			} : {}
		});
		St.atravessou = Bt.atravessou, St.tentouAtravessar = Bt.tentouAtravessar, e("corredores", .85);
		const Ht = (t) => ct(F, t), Yt = (t) => {
			const e = t % _t, o = (t - e) / _t;
			return [e * F.passo, -o * F.passo];
		}, Zt = ([t, e]) => [F.lonW + (t / F.passo + .5) * F.dLon, F.latN - (-e / F.passo + .5) * F.dLat], te = (t) => Math.round(1e6 * t) / 1e6, ee = (t) => (e) => ({
			coordenadas: Ht(t.eixo[e.meio]).map(te),
			larguraM: Math.round(e.larguraM),
			extensaoM: Math.round((e.fim - e.inicio + 1) * F.passo),
			...Number.isInteger(e.com) ? { com: e.com } : {},
			...e.ponte ? { ponte: !0 } : {},
			...e.grave ? { grave: !0 } : {}
		}), oe = /* @__PURE__ */ new Set([Mt.agua, Mt.curso]), re = (t) => (e) => {
			const o = /* @__PURE__ */ new Map();
			let r = !1, a = !1;
			for (let i = Math.max(0, e.inicio - 3); i <= Math.min(t.eixo.length - 1, e.fim + 3); i++) 128 & L.codigoCelula[t.eixo[i]] && (a = !0);
			for (let i = e.inicio; i <= e.fim; i++) {
				const e = t.eixo[i];
				if (!It[e]) continue;
				const a = Pt(D.motivoDaCelula[e]) ?? Mt.semRelevo;
				o.set(a, (o.get(a) ?? 0) + 1), Vt?.ponte[e] && (r = !0);
			}
			const n = [...o].sort((t, e) => e[1] - t[1]).map(([t, e]) => ({
				motivo: t,
				extensaoM: Math.round(e * F.passo)
			}));
			return {
				coordenadas: Ht(t.eixo[e.meio]).map(te),
				extensaoM: Math.round((e.fim - e.inicio + 1) * F.passo),
				partes: n,
				agua: n.some((t) => oe.has(t.motivo)),
				...a ? { curso: !0 } : {},
				...r ? { ponte: !0 } : {},
				...e.pelaVia ? { pelaVia: !0 } : {}
			};
		}, ae = /* @__PURE__ */ new Map(), ne = (t) => {
			const e = t.eixo.length, o = new Uint8Array(e), r = (t, r) => {
				for (let a = Math.max(0, t - 3); a <= Math.min(e - 1, r + 3); a++) o[a] = 1;
			};
			for (const c of t.travessias) r(c.inicio, c.fim);
			if (Vt) for (let c = 0; c < e; c++) Vt.ponte[t.eixo[c]] && r(c, c);
			const a = [];
			let n = null;
			for (let c = 0; c < e; c++) {
				const e = t.eixo[c];
				!o[c] && 128 & L.codigoCelula[e] && !Vt?.viaEmTerra[e] && (n && c - n.fim <= 3 ? n.fim = c : a.push(n = {
					inicio: c,
					fim: c
				}));
			}
			const i = Math.ceil(z / F.passo), s = [];
			for (const c of a) {
				const e = Ht(t.eixo[Math.round((c.inicio + c.fim) / 2)]), o = Jt(l, e[0], e[1], 2 * F.passo, ae), r = s.at(-1);
				r && r.nome === o && c.inicio - r.trechos.at(-1).fim <= i ? r.trechos.push(c) : s.push({
					nome: o,
					trechos: [c]
				});
			}
			return s.map(({ nome: e, trechos: o }) => {
				const r = o[Math.floor((o.length - 1) / 2)];
				return {
					coordenadas: Ht(t.eixo[Math.round((r.inicio + r.fim) / 2)]).map(te),
					extensaoM: Math.round((o.at(-1).fim - o[0].inicio + 1) * F.passo),
					vezes: o.length,
					...e ? { nome: e } : {}
				};
			});
		}, ie = Bt.corredores.map((t) => {
			const e = t.travessias.length ? new Uint8Array(t.eixo.length) : null;
			for (const s of t.travessias) e.fill(1, s.inicio, s.fim + 1);
			const o = function(t, e) {
				if (t.length <= 2) return t.slice();
				const o = new Uint8Array(t.length);
				o[0] = 1, o[t.length - 1] = 1;
				const r = [[0, t.length - 1]];
				for (; r.length;) {
					const [a, n] = r.pop(), [i, s] = t[a], [c, l] = t[n], u = c - i, h = l - s, d = u * u + h * h;
					let f = -1, p = -1;
					for (let e = a + 1; e < n; e++) {
						const [o, r] = t[e];
						let a = d > 0 ? ((o - i) * u + (r - s) * h) / d : 0;
						a = Math.max(0, Math.min(1, a));
						const n = Math.hypot(o - (i + a * u), r - (s + a * h));
						n > f && (f = n, p = e);
					}
					f > e && (o[p] = 1, r.push([a, p], [p, n]));
				}
				return t.filter((t, e) => o[e]);
			}(Array.from(t.eixo, Yt), 1.5 * F.passo), r = function(t, e, o, r = null) {
				if (r) {
					const a = function(t, e, o, r = 1 / 0) {
						let a = 0;
						for (let n = 0; n <= o; n++) {
							const i = (n - 1) * e, s = n * e, c = n > 0, l = n < o;
							for (let o = 0; o <= e; o++) {
								const r = c && o > 0 ? t[i + o - 1] : 0, n = c && o < e ? t[i + o] : 0, u = l && o > 0 ? t[s + o - 1] : 0, h = l && o < e ? t[s + o] : 0, d = r + n + u + h;
								1 === d || 3 === d ? a += 1 : 2 === d && r === h && (a += 2);
							}
							if (a > r) return a;
						}
						return a;
					}(t, e, o, r.vertices);
					if (a > r.vertices) throw Object.assign(/* @__PURE__ */ new Error("poligonização acima do orçamento de cantos"), { codigo: "grade-acima-do-teto" });
					if (r.vertices -= a, r.soContar) return [];
				}
				const a = e + 1, n = new Uint8Array(a * (o + 1)), i = (r, a) => r >= 0 && a >= 0 && r < e && a < o && 1 === t[a * e + r];
				for (let f = 0; f < o; f++) for (let o = 0; o < e; o++) t[f * e + o] && (i(o, f - 1) || (n[f * a + o] |= 1), i(o + 1, f) || (n[f * a + o + 1] |= 2), i(o, f + 1) || (n[(f + 1) * a + o + 1] |= 4), i(o - 1, f) || (n[(f + 1) * a + o] |= 8));
				const s = (t) => 1 === t ? 1 : 4 === t ? -1 : 2 === t ? a : -a, c = (t, o) => {
					const r = t % a, n = (t - r) / a;
					return 1 === o ? n * e + r : 2 === o ? n * e + r - 1 : 4 === o ? (n - 1) * e + r - 1 : (n - 1) * e + r;
				}, l = function(t, e, o) {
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
				}(t, e, o), u = /* @__PURE__ */ new Map();
				for (let m = 0; m < n.length; m++) for (; n[m];) {
					const t = n[m] & -n[m], e = [m];
					let o = m, r = t, i = 0;
					for (;;) {
						n[o] &= ~r;
						const c = o + s(r), l = o % a, u = c % a;
						i += l * ((c - u) / a) - u * ((o - l) / a);
						let h = 0, d = !1;
						for (const e of [
							f(r),
							r,
							p(r)
						]) {
							if (c === m && e === t) {
								d = !0;
								break;
							}
							if (n[c] & e) {
								h = e;
								break;
							}
						}
						if (d) {
							e.push(m);
							break;
						}
						if (!h) throw new Error("anel aberto na poligonização");
						h !== r && e.push(c), o = c, r = h;
					}
					const h = l(c(m, t));
					let d = u.get(h);
					d || (d = {
						externo: null,
						furos: []
					}, u.set(h, d)), i > 0 ? d.externo = e : d.furos.push(e);
				}
				const h = (t) => t.map((t) => {
					const e = t % a;
					return [e, (t - e) / a];
				}), d = [];
				for (const f of u.values()) {
					if (!f.externo) throw new Error("componente sem anel externo");
					d.push([h(f.externo), ...f.furos.map(h)]);
				}
				return d;
			}(t.faixa, _t, jt).map((t) => t.map((t) => t.map(([t, e]) => [te(F.lonW + t * F.dLon), te(F.latN - e * F.dLat)])));
			let a = 0, n = 0, i = 0;
			for (let s = 0; s < _t * jt; s++) t.faixa[s] && (a++, R[s] && n++);
			for (const s of t.eixo) i = Math.max(i, mt(L, s));
			return {
				eixo: o.map(Zt).map(([t, e]) => [te(t), te(e)]),
				eixoM: o,
				poligonos: r,
				larguraMinM: Math.round(t.larguraMinM),
				larguraMedianaM: Math.round(t.larguraMedianaM),
				extensaoM: Math.round(t.extensaoM),
				tempoS: Math.round(Qt(L, t.eixo, Dt?.pontes ? {
					liberadas: Dt.liberadas,
					fatorDaVia: Vt.fatorDaVia,
					vEstrada: Vt.vEstrada
				} : null, e)),
				restritivoPct: Math.round(1e3 * n / Math.max(1, a)) / 10,
				rampaMaxPct: Math.round(100 * i),
				estrangulamentos: t.estreitos.map(ee(t)),
				divididos: t.divididos.map(ee(t)),
				naBorda: t.naBorda.map(ee(t)),
				travessias: t.travessias.map(re(t)),
				cursos: ne(t)
			};
		});
		let se = [], ce = ie.map((t, e) => e);
		if (ie.length) {
			const t = Yt(Nt >= 0 ? Nt : 0), e = Yt(Lt >= 0 ? Lt : 0), o = function(t, e, o, r) {
				const a = o[0] - e[0], n = o[1] - e[1], i = Math.hypot(a, n) || 1, s = -n / i, c = a / i, l = t.map((t) => Wt.map((o) => {
					return ((r = Kt(t, o))[0] - e[0]) * s + (r[1] - e[1]) * c;
					var r;
				})), u = l.map((t) => t.reduce((t, e) => t + e, 0) / t.length), h = t.map((t, e) => e).sort((t, e) => u[e] - u[t]), d = [];
				let f = h.length ? {
					corredores: [h[0]],
					separacaoMaximaM: 0
				} : null;
				for (let p = 1; p < h.length; p++) {
					const t = h[p - 1], e = h[p], o = Math.max(...l[t].map((t, o) => Math.abs(t - l[e][o])));
					o <= r ? (f.corredores.push(e), f.separacaoMaximaM = Math.max(f.separacaoMaximaM, o)) : (f.corredores.length >= 2 && d.push(f), f = {
						corredores: [e],
						separacaoMaximaM: 0
					});
				}
				return f && f.corredores.length >= 2 && d.push(f), {
					ordem: h,
					lateralM: u,
					vias: d
				};
			}(ie.map((t) => t.eixoM), t, e, P.separacaoMaximaM);
			ce = o.ordem, se = o.vias.map((t) => ({
				corredores: t.corredores,
				separacaoMaximaM: Math.round(t.separacaoMaximaM),
				linha: Gt(t.corredores.map((t) => ie[t].eixoM)).map(Zt).map(([t, e]) => [te(t), te(e)])
			}));
		}
		for (const u of ie) delete u.eixoM;
		const le = (t, e, o) => {
			if (!(o >= 0)) return null;
			const [r, a] = Ht(o), n = (r - t.lon) * $t * d * Math.cos(t.lat * $t), i = (a - t.lat) * $t * d;
			return {
				coordenadas: [te(r), te(a)],
				deslocamentoM: Math.round(Math.hypot(n, i)),
				impeditivo: 1 === B[e]
			};
		};
		return e("corredores", 1), {
			planejador: P.id,
			larguraM: z,
			larguraAbaixoM: _,
			corredores: ie,
			ordem: ce,
			vias: se,
			naoCanaliza: Bt.naoCanaliza,
			motivo: Bt.motivo,
			partidaUsada: le(r, Nt, Bt.origem),
			objetivoUsado: le(a, Lt, Bt.destino),
			resumo: St
		};
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: t }) => {
		try {
			const e = await B(t?.coberturaTiles ?? []), o = Array.isArray(t?.viasTiles) ? await B(t.viasTiles) : void 0, r = Yt({
				...t,
				coberturaTiles: e,
				viasTiles: o
			}, (t, e) => self.postMessage({
				tipo: "progresso",
				etapa: t,
				fracao: e
			}));
			self.postMessage({
				tipo: "pronto",
				...r
			});
		} catch (e) {
			self.postMessage({
				tipo: "erro",
				mensagem: e?.message ?? String(e)
			});
		}
	});
})();
