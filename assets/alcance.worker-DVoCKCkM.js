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
			const e = t.x - this.x, s = t.y - this.y;
			return e * e + s * s;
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
			const e = t[0] * this.x + t[1] * this.y, s = t[2] * this.x + t[3] * this.y;
			return this.x = e, this.y = s, this;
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
			const e = Math.cos(t), s = Math.sin(t), n = e * this.x - s * this.y, r = s * this.x + e * this.y;
			return this.x = n, this.y = r, this;
		},
		_rotateAround(t, e) {
			const s = Math.cos(t), n = Math.sin(t), r = e.x + s * (this.x - e.x) - n * (this.y - e.y), o = e.y + n * (this.x - e.x) + s * (this.y - e.y);
			return this.x = r, this.y = o, this;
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
		constructor(t, e, s, n, r) {
			for (this.properties = Object.create(null), this.extent = s, this.type = 0, this.id = void 0, this._pbf = t, this._geometry = -1, this._keys = n, this._values = r; t.pos < e;) {
				const e = t.readVarint();
				if (8 === e) this.id = t.readVarint();
				else if (18 === e) {
					const e = t.readVarint() + t.pos;
					for (; t.pos < e;) {
						const e = n[t.readVarint()], s = r[t.readVarint()];
						this.properties[e] = s;
					}
				} else 24 === e ? this.type = t.readVarint() : 34 === e ? (this._geometry = t.pos, t.skip(e)) : t.skip(e);
			}
		}
		loadGeometry() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const e = this._pbf;
			e.pos = this._geometry;
			const s = e.readVarint() + e.pos, n = [];
			let r, o = 1, a = 0, i = 0, h = 0;
			for (; e.pos < s;) {
				if (a <= 0) {
					const t = e.readVarint();
					if (o = 7 & t, a = t >> 3, 0 === a) continue;
				}
				if (a--, 1 === o) i += e.readSVarint(), h += e.readSVarint(), r && n.push(r), r = [new t(i, h)];
				else if (2 === o) i += e.readSVarint(), h += e.readSVarint(), r && r.push(new t(i, h));
				else {
					if (7 !== o) throw new Error(`unknown command ${o}`);
					r && r.push(r[0].clone());
				}
			}
			return r && n.push(r), n;
		}
		bbox() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos;
			let s = 1, n = 0, r = 0, o = 0, a = 1 / 0, i = -1 / 0, h = 1 / 0, c = -1 / 0;
			for (; t.pos < e;) {
				if (n <= 0) {
					const e = t.readVarint();
					if (s = 7 & e, n = e >> 3, 0 === n) continue;
				}
				if (n--, 1 === s || 2 === s) r += t.readSVarint(), o += t.readSVarint(), r < a && (a = r), r > i && (i = r), o < h && (h = o), o > c && (c = o);
				else if (7 !== s) throw new Error(`unknown command ${s}`);
			}
			return [
				a,
				h,
				i,
				c
			];
		}
		toGeoJSON(t, e, n) {
			const r = this.extent * Math.pow(2, n), o = this.extent * t, a = this.extent * e, i = this.loadGeometry();
			function h(t) {
				return [360 * (t.x + o) / r - 180, 360 / Math.PI * Math.atan(Math.exp((1 - 2 * (t.y + a) / r) * Math.PI)) - 90];
			}
			function c(t) {
				return t.map(h);
			}
			let l;
			if (1 === this.type) {
				const t = [];
				for (const s of i) t.push(s[0]);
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
					const t = s(i), e = [];
					for (const s of t) e.push(s.map(c));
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
	function s(t) {
		const e = t.length;
		if (e <= 1) return [t];
		const s = [];
		let r, o;
		for (let a = 0; a < e; a++) {
			const e = n(t[a]);
			0 !== e && (void 0 === o && (o = e < 0), o === e < 0 ? (r && s.push(r), r = [t[a]]) : r && r.push(t[a]));
		}
		return r && s.push(r), s;
	}
	function n(t) {
		let e = 0;
		for (let s, n, r = 0, o = t.length, a = o - 1; r < o; a = r++) s = t[r], n = t[a], e += (n.x - s.x) * (s.y + n.y);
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
				10 === e ? this.name = t.readString() : 18 === e ? (this._features.push(t.pos), t.skip(e)) : 26 === e ? this._keys.push(t.readString()) : 34 === e ? this._values.push(o(t)) : 40 === e ? this.extent = t.readVarint() : 120 === e ? this.version = t.readVarint() : t.skip(e);
			}
			this.length = this._features.length;
		}
		feature(t) {
			if (t < 0 || t >= this._features.length) throw new Error("feature index out of bounds");
			this._pbf.pos = this._features[t];
			const s = this._pbf.readVarint() + this._pbf.pos;
			return new e(this._pbf, s, this.extent, this._keys, this._values);
		}
	};
	function o(t) {
		let e = null;
		const s = t.readVarint() + t.pos;
		for (; t.pos < s;) {
			const s = t.readVarint();
			e = 10 === s ? t.readString() : 21 === s ? t.readFloat() : 25 === s ? t.readDouble() : 32 === s ? t.readVarint(!0) : 40 === s ? t.readVarint() : 48 === s ? t.readSVarint() : 56 === s ? t.readBoolean() : (t.skip(s), null);
		}
		if (null == e) throw new Error("unknown feature value");
		return e;
	}
	var a = class {
		constructor(t, e = t.length) {
			const s = Object.create(null);
			for (; t.pos < e;) {
				const e = t.readVarint();
				if (26 === e) {
					const e = new r(t, t.readVarint() + t.pos);
					e.length && (s[e.name] = e);
				} else t.skip(e);
			}
			this.layers = s;
		}
	};
	const i = 4294967296, h = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8");
	var c = class {
		constructor(t) {
			this.buf = ArrayBuffer.isView(t) ? t : new Uint8Array(t), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
		}
		readFields(t, e, s = this.length) {
			let n;
			for (; n = this.nextField(s);) t(n, e, this);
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
			const e = this.buf, s = e[this.pos++];
			if (s < 128) return s;
			let n, r = 127 & s;
			return n = e[this.pos++], r |= (127 & n) << 7, n < 128 ? r : (n = e[this.pos++], r |= (127 & n) << 14, n < 128 ? r : (n = e[this.pos++], r |= (127 & n) << 21, n < 128 ? r : (n = e[this.pos], r |= (15 & n) << 28, function(t, e, s) {
				const n = s.buf;
				let r, o;
				if (o = n[s.pos++], r = (112 & o) >> 4, o < 128) return l(t, r, e);
				if (o = n[s.pos++], r |= (127 & o) << 3, o < 128) return l(t, r, e);
				if (o = n[s.pos++], r |= (127 & o) << 10, o < 128) return l(t, r, e);
				if (o = n[s.pos++], r |= (127 & o) << 17, o < 128) return l(t, r, e);
				if (o = n[s.pos++], r |= (127 & o) << 24, o < 128) return l(t, r, e);
				if (o = n[s.pos++], r |= (1 & o) << 31, o < 128) return l(t, r, e);
				throw new Error("Expected varint not more than 10 bytes");
			}(r, t, this))));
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
			return this.pos = t, t - e >= 12 && h ? h.decode(this.buf.subarray(e, t)) : function(t, e, s) {
				let n = "", r = e;
				for (; r < s;) {
					const e = t[r];
					let o, a, i, h = null, c = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
					if (r + c > s) break;
					1 === c ? e < 128 && (h = e) : 2 === c ? (o = t[r + 1], 128 == (192 & o) && (h = (31 & e) << 6 | 63 & o, h <= 127 && (h = null))) : 3 === c ? (o = t[r + 1], a = t[r + 2], 128 == (192 & o) && 128 == (192 & a) && (h = (15 & e) << 12 | (63 & o) << 6 | 63 & a, (h <= 2047 || h >= 55296 && h <= 57343) && (h = null))) : 4 === c && (o = t[r + 1], a = t[r + 2], i = t[r + 3], 128 == (192 & o) && 128 == (192 & a) && 128 == (192 & i) && (h = (15 & e) << 18 | (63 & o) << 12 | (63 & a) << 6 | 63 & i, (h <= 65535 || h >= 1114112) && (h = null))), null === h ? (h = 65533, c = 1) : h > 65535 && (h -= 65536, n += String.fromCharCode(h >>> 10 & 1023 | 55296), h = 56320 | 1023 & h), n += String.fromCharCode(h), r += c;
				}
				return n;
			}(this.buf, e, t);
		}
		readBytes() {
			const t = this.readVarint() + this.pos, e = this.buf.subarray(this.pos, t);
			return this.pos = t, e;
		}
		readPackedVarint(t = [], e) {
			const s = this.readPackedEnd();
			for (; this.pos < s;) t.push(this.readVarint(e));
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
	function l(t, e, s) {
		return s ? 4294967296 * e + (t >>> 0) : 4294967296 * (e >>> 0) + (t >>> 0);
	}
	const u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
	[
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
	].forEach(([, , t, e], s) => {
		for (const n of t.split(" ")) u.set(n, s + 1);
		if (e) for (const n of e.split(" ")) f.set(n, s + 1);
	});
	const d = /* @__PURE__ */ new Set([
		"commercial",
		"retail",
		"hotel",
		"supermarket",
		"kiosk"
	]);
	function p(t) {
		const e = function(t) {
			return u.get(t.class) ?? f.get(t.subtype) ?? 0;
		}(t);
		let s = 0;
		return "hospital" === t.class ? s = 1 : "school" === t.class || "kindergarten" === t.class ? s = 2 : "warehouse" === t.class || "hangar" === t.class ? s = 3 : "industrial" === t.class || !t.class && "industrial" === t.subtype ? s = 4 : 6 === e && "monastery" !== t.class ? s = 5 : e || !d.has(t.class) && (t.class || "commercial" !== t.subtype) ? "apartments" === t.class ? s = 7 : "office" === t.class && (s = 8) : s = 6, e | s << 4;
	}
	function y(t, e, s, n = 0) {
		let r = !1;
		for (const o of t) for (let t = 0, a = o.length - 1; t < o.length; a = t++) {
			const i = o[a], h = o[t], c = (e - i.x) * (h.y - i.y) - (s - i.y) * (h.x - i.x);
			if (!c && (e - i.x) * (e - h.x) <= 0 && (s - i.y) * (s - h.y) <= 0) return !0;
			if (n) {
				const t = h.x - i.x, r = h.y - i.y, o = Math.max(0, Math.min(1, ((e - i.x) * t + (s - i.y) * r) / (t * t + r * r || 1)));
				if ((e - i.x - o * t) ** 2 + (s - i.y - o * r) ** 2 <= n ** 2) return !0;
			}
			i.y > s != h.y > s && c < 0 == h.y > i.y && (r = !r);
		}
		return r;
	}
	function x(t, [e, s, n, r], o, a) {
		let i = 0, h = 0;
		for (let c = .5; c < 12; c++) for (let l = .5; l < 12; l++) {
			const u = e + (n - e) * c / 12, f = s + (r - s) * l / 12;
			y([t], u, f) && (i++, y(o, u * a, f * a) && h++);
		}
		return i ? h / i : 0;
	}
	const m = /* @__PURE__ */ new Set([
		"bridge",
		"viaduct",
		"cantilever",
		"covered",
		"movable",
		"aqueduct"
	]);
	function g({ ax: t, ay: e, bx: s, by: n }, r) {
		let o = 0, a = 1;
		for (const [i, h] of [[t, s - t], [e, n - e]]) if (h) o = Math.max(o, Math.min(-i / h, (r - i) / h)), a = Math.min(a, Math.max(-i / h, (r - i) / h));
		else if (i < 0 || i >= r) return null;
		return a > o ? [o, a] : null;
	}
	const M = (t, e) => ({
		a: t,
		b: e,
		largura: 5,
		classe: 12,
		ponte: !0,
		solta: !0
	}), b = 256, w = /* @__PURE__ */ new Map([
		[601, 2],
		[1296, 2],
		[1200, 4],
		[901, 1],
		[198, 1],
		[195, 3],
		[194, 3],
		[301, 7],
		[201, 10],
		[1002, 6],
		[1003, 6],
		[1e3, 6],
		[1101, 9]
	]), _ = /* @__PURE__ */ new Set(["swimming_pool", "reflecting_pool"]), v = {
		land_use: /* @__PURE__ */ new Set(["grass", "village_green"]),
		land: /* @__PURE__ */ new Set(["grass"])
	};
	function V(t) {
		return "vegetacao" === t.classe ? w.get(Number(t.tipo)) : "area_edificada" === t.classe ? 5 : "massa_dagua" === t.classe || "oceano" === t.classe ? 8 : void 0;
	}
	const k = [
		10,
		4,
		1,
		3,
		7,
		6,
		9,
		2,
		5,
		11,
		8,
		15,
		14,
		13,
		12
	], S = /* @__PURE__ */ new Set([
		"paved",
		"asphalt",
		"concrete",
		"paving_stones",
		"cobblestone",
		"sett"
	]), P = /* @__PURE__ */ new Set([
		"unpaved",
		"dirt",
		"earth",
		"ground",
		"gravel",
		"fine_gravel",
		"compacted",
		"sand"
	]);
	function F(t) {
		if (!t) return 14;
		let e = t;
		if ("string" == typeof t && t.startsWith("[")) try {
			e = JSON.parse(t);
		} catch {
			return 14;
		}
		if (Array.isArray(e)) {
			if (1 !== e.length || e[0]?.between) return 14;
			e = e[0]?.value;
		}
		return S.has(e) ? 12 : P.has(e) ? 13 : 14;
	}
	function E(t, e, s, n, r, o, a = 0) {
		const i = /* @__PURE__ */ new Map();
		for (const h of e) for (let t = 0, e = h.length - 1; t < h.length; e = t++) {
			const s = h[e], a = h[t], c = s.y * n - o, l = a.y * n - o, u = Math.max(0, Math.ceil(Math.min(c, l) - .5)), f = Math.min(b, Math.ceil(Math.max(c, l) - .5));
			for (let t = u; t < f; t++) i.has(t) || i.set(t, []), i.get(t).push((s.x + (a.x - s.x) * (t + .5 - c) / (l - c)) * n - r);
		}
		for (const [h, c] of i) {
			c.sort((t, e) => t - e);
			for (let e = 1; e < c.length; e += 2) {
				const n = Math.max(0, Math.ceil(c[e - 1] - .5)), r = Math.min(b, Math.ceil(c[e] - .5));
				if (!(n >= r)) if (a) for (let e = h * b + n; e < h * b + r; e++) t[e] === a && (t[e] = s);
				else t.fill(s, h * b + n, h * b + r);
			}
		}
	}
	function A(t, e, s, n, r, o = null) {
		for (const a of e) for (let e = o ? 1 : 0, i = o ? 0 : a.length - 1; e < a.length; i = e++) {
			const h = a[i], c = a[e], l = (c.x - h.x) * s, u = (c.y - h.y) * s, f = Math.abs(u) > Math.abs(l), d = f ? u : l, p = f ? l : u;
			if (!d) continue;
			const y = f ? h.y * s - r : h.x * s - n, x = f ? h.x * s - n : h.y * s - r, m = Math.max(0, Math.floor(Math.min(y, y + d) - 1.5)), g = Math.min(b, Math.ceil(Math.max(y, y + d) + 1.5));
			for (let e = m; e < g; e++) {
				const s = e + .5 - y, n = x + p * Math.max(0, Math.min(1, s / d)), r = Math.min(b, Math.ceil(n + 2.2));
				for (let a = Math.max(0, Math.floor(n - 2.2)); a < r; a++) {
					const n = a + .5 - x, r = Math.max(0, Math.min(1, (s * d + n * p) / (d * d + p * p))), i = (s - r * d) ** 2 + (n - r * p) ** 2;
					if (i >= 2.25) continue;
					const h = f ? e * b + a : a * b + e;
					if (o) {
						if (o[h] && i >= ((128 - (o[h] >> 8)) ** 2 + (128 - (255 & o[h])) ** 2) / 4096) continue;
						const t = Math.round(64 * (r * d - s)) + 128, e = Math.round(64 * (r * p - n)) + 128;
						o[h] = f ? e << 8 | t : t << 8 | e;
					} else t[h] = Math.max(t[h], 255 - Math.round(169 * Math.sqrt(i)));
				}
			}
		}
	}
	function I(t, e, s, n, r, o) {
		const a = Math.max(1, Math.ceil(Math.max(Math.abs(r), Math.abs(o))));
		for (let i = 0; i <= a; i++) {
			const h = Math.floor(s + r * i / a), c = Math.floor(n + o * i / a);
			h >= 0 && h < b && c >= 0 && c < b && (t[c * b + h] = e);
		}
	}
	function D(t, e, s, n, r, o) {
		for (const a of e) for (let e = 1; e < a.length; e++) {
			const i = a[e - 1], h = a[e];
			I(t, s, i.x * n - r, i.y * n - o, (h.x - i.x) * n, (h.y - i.y) * n);
		}
	}
	function B(t) {
		return "string" == typeof t && /^\d+(?:\.\d+)?\s*m?$/i.test(t.trim()) && (t = Number(t.trim().replace(/m$/i, ""))), Number.isFinite(t) && t > 0 ? t : null;
	}
	function U(t, e, n, r, o, a, i) {
		const h = B(n.properties.height), c = B(n.properties.min_height), { caixas: l, pontos: u, alturas: f, andares: d } = t, y = n.extent / r;
		for (const x of s(e)) {
			if (!x.length) continue;
			let e = 1 / 0, s = 1 / 0, r = -1 / 0, m = -1 / 0, g = 0, M = x[0].at(-1);
			for (const t of x[0]) e = Math.min(e, t.x), r = Math.max(r, t.x), s = Math.min(s, t.y), m = Math.max(m, t.y), g += M.x * t.y - M.y * t.x, M = t;
			const w = (e + r) / (2 * y) - o / b, _ = (s + m) / (2 * y) - a / b;
			if (!g || w < 0 || _ < 0 || w >= 1 || _ >= 1) continue;
			const v = u.length;
			for (const t of x) {
				const e = u.length;
				let s;
				u.push(0);
				for (const r of t) s && r.x === s.x && r.y === s.y || (u.push(r.x, r.y), s = r);
				s && s.x === t[0].x && s.y === t[0].y && (u.length -= 2);
				const n = (u.length - e - 1) / 2;
				n < 3 ? u.length = e : u[e] = n;
			}
			if (v === u.length) continue;
			const V = t.base?.[Math.floor(_ * b) * b + Math.floor(w * b)], k = p(n.properties) || (n.properties.class || n.properties.subtype || !i ? 0 : i.ler(x[0], n.extent));
			t.atributos.push(k << 1 | (5 === V || 11 === V ? 1 : 0)), l.push(e, s, r, m, v, u.length), c && c < h && (t.bases ?? (t.bases = /* @__PURE__ */ new Map())).set(f.length, c), f.push(h ?? 0);
			const S = Number(n.properties.num_floors);
			d.push(Number.isInteger(S) && S > 0 && S <= 255 ? S : 0);
		}
	}
	const C = new Map(Object.entries({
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
	function O(t) {
		if ("string" == typeof t) try {
			t = JSON.parse(t);
		} catch {
			return [];
		}
		return Array.isArray(t) ? t.filter((t) => t && "object" == typeof t) : [];
	}
	const G = {
		sidewalk: 2,
		crosswalk: 4
	};
	function N(t, e, s, n, r, o, a, i) {
		const h = "rail" === n.subtype, c = h ? 3.2 : C.get(n.class) ?? 1.6, l = O(n.road_flags), u = O(n.road_surface);
		let f = h ? 0 : G[n.subclass] ?? 0;
		const d = h || f ? "" : function(t) {
			const e = "string" == typeof t["@name"] ? t["@name"].trim() : "";
			return [e, ...[...new Set(O(t.routes).map((t) => t.ref).filter((t) => "string" == typeof t && t && !e.includes(t)))].slice(0, 2)].filter(Boolean).join(" · ");
		}(n);
		d && (e.has(d) || e.set(d, e.size + 1), f += 8 * e.get(d));
		const p = (t, e) => !t.between || t.between[0] <= e && e < t.between[1];
		for (const y of s) {
			const e = 1 === s.length && y.every((t) => t.x * o > a && t.x * o < a + b && t.y * o > i && t.y * o < i + b), n = e ? [...new Set([...l, ...u].flatMap((t) => t.between ?? []))].filter((t) => t > 0 && t < 1).sort((t, e) => t - e) : [], d = y.reduce((t, e, s) => s ? t + Math.hypot(e.x - y[s - 1].x, e.y - y[s - 1].y) : t, 0);
			let x = 0;
			for (let s = 1; s < y.length; s++) {
				const m = y[s - 1], g = y[s], M = Math.hypot(g.x - m.x, g.y - m.y);
				if (!M) continue;
				const w = m.x * o - a, _ = m.y * o - i, v = (g.x - m.x) * o, V = (g.y - m.y) * o, k = x;
				x += M;
				let S = 0, P = 1;
				for (const [t, e] of [[w, v], [_, V]]) {
					if (!e) {
						(t < 0 || t >= b) && (P = 0);
						continue;
					}
					const s = -t / e, n = (b - t) / e;
					S = Math.max(S, Math.min(s, n)), P = Math.min(P, Math.max(s, n));
				}
				if (S >= P) continue;
				const E = n.map((t) => (t * d - k) / M).filter((t) => t > S && t < P);
				for (const s of [...E, P]) {
					const n = (k + .5 * (S + s) * M) / d, o = (t) => l.some((s) => s.values?.includes(t) && (!s.between || e && p(s, n)));
					if (!o("is_tunnel")) {
						const a = e ? u.find((t) => p(t, n)) : null;
						t.push(w + S * v, _ + S * V, w + s * v, _ + s * V, c, h ? 0 : a ? F(a.value) : r, f + (o("is_bridge") ? 1 : 0));
					}
					S = s;
				}
			}
		}
	}
	const q = (t) => (e) => 360 * (t + e / b) / 16384 - 180, j = (t) => (e) => 180 * Math.atan(Math.sinh(Math.PI * (1 - (t + e / b) / 8192))) / Math.PI;
	function z(t, e, s, n, r = !1) {
		let o = [];
		const a = /* @__PURE__ */ new Map(), i = 14 === e ? {
			caixas: [],
			pontos: [],
			alturas: [],
			andares: [],
			atributos: []
		} : null, h = i && t[2]?.mvt.layers.building_part, c = h?.length ? function() {
			const t = /* @__PURE__ */ new Map(), e = (t, e) => Math.max(-1, Math.min(32, Math.floor(32 * t / e))), s = (t, e) => t + 65536 * e;
			return {
				incluir(n, r, o) {
					if (!(o && n.length && r > 0)) return;
					let a = 1 / 0, i = 1 / 0, h = -1 / 0, c = -1 / 0;
					for (const t of n) for (const e of t) a = Math.min(a, e.x), h = Math.max(h, e.x), i = Math.min(i, e.y), c = Math.max(c, e.y);
					const l = new Set(n[0].map((t) => s(t.x, t.y))), u = {
						aneis: n,
						extent: r,
						uso: o,
						x0: a,
						x1: h,
						y0: i,
						y1: c,
						vertices: l
					};
					for (let f = e(a, r); f <= e(h, r); f++) for (let n = e(i, r); n <= e(c, r); n++) {
						const e = s(f, n);
						t.has(e) || t.set(e, []), t.get(e).push(u);
					}
				},
				ler(n, r) {
					if (!t.size || !n.length) return 0;
					let o = 1 / 0, a = 1 / 0, i = -1 / 0, h = -1 / 0;
					for (const t of n) o = Math.min(o, t.x), i = Math.max(i, t.x), a = Math.min(a, t.y), h = Math.max(h, t.y);
					const c = t.get(s(e((o + i) / 2, r), e((a + h) / 2, r)));
					if (!c) return 0;
					let l = 0;
					for (const t of c) {
						const e = t.extent / r;
						let o = 0, a = 0;
						const i = n.length, h = /* @__PURE__ */ new Set();
						for (const r of n) o += r.x, a += r.y, t.vertices.has(s(r.x * e, r.y * e)) && h.add(s(r.x, r.y));
						const c = h.size >= Math.max(3, i / 2) && y(t.aneis, o * e / i, a * e / i) ? Math.SQRT2 * Math.max(1, e) : 0;
						if (n.every((s, r) => {
							const o = s.x * e, a = s.y * e;
							if (o < t.x0 || o > t.x1 || a < t.y0 || a > t.y1) return !1;
							const i = n[(r + 1) % n.length];
							return y(t.aneis, o, a, c) && y(t.aneis, (o + i.x * e) / 2, (a + i.y * e) / 2, c);
						})) {
							if (l && l !== t.uso) return 0;
							l = t.uso;
						}
					}
					if (l) return l;
					for (const t of c) if (!(t.uso === l || x(n, [
						o,
						a,
						i,
						h
					], t.aneis, t.extent / r) < .75)) {
						if (l) return 0;
						l = t.uso;
					}
					return l;
				}
			};
		}() : null, l = Array.from({ length: 16 }, () => []);
		for (const p of t) {
			if (!p) continue;
			const { mvt: t, camadas: e, fator: s, dx: n, dy: r } = p;
			for (const h of e) {
				const e = t.layers[h];
				if (!e) continue;
				const c = b * s / e.extent;
				for (let t = 0; t < e.length; t++) {
					const s = e.feature(t);
					let u;
					if ("cobertura" === h && 3 === s.type && (u = V(s.properties)), "water" === h && (2 === s.type || 3 === s.type && _.has(s.properties.class)) && (u = 8), 3 === s.type && v[h]?.has(s.properties.class) && (u = 11), "building" === h && 3 === s.type && (u = 15), "segment" === h && 2 === s.type && ("rail" === s.properties.subtype && i && N(o, a, s.loadGeometry(), s.properties, 0, c, n, r), "road" === s.properties.subtype)) {
						if (i) {
							N(o, a, s.loadGeometry(), s.properties, F(s.properties.road_surface), c, n, r);
							continue;
						}
						O(s.properties.road_flags).some((t) => !t.between && t.values?.includes("is_tunnel")) || (u = F(s.properties.road_surface));
					}
					u && l[u].push({
						f: s,
						escala: c,
						dx: n,
						dy: r
					});
				}
			}
		}
		const u = /* @__PURE__ */ new Uint8Array(65536);
		let f, d, w, S;
		for (const y of k) if (i && 15 === y && (l[15].length || h?.length) && (i.base = u.slice()), e >= 13 && 14 === y && (f = u.slice()), i && y >= 12 && y <= 14) for (let t = 0; t < o.length; t += 7) {
			if (o[t + 5] !== y) continue;
			const e = o[t], s = o[t + 1];
			I(u, y, e, s, o[t + 2] - e, o[t + 3] - s);
		}
		else {
			for (const { f: s, escala: n, dx: r, dy: o } of l[y]) {
				const a = s.loadGeometry();
				if (i && 8 === y) {
					if (2 === s.type) {
						w ?? (w = /* @__PURE__ */ new Uint16Array(65536)), A(null, a, n, r, o, w);
						continue;
					}
					d ?? (d = /* @__PURE__ */ new Uint8Array(65536)), A(d, a, n, r, o);
				}
				const h = 8 === y && e >= 13 && "oceano" === s.properties.classe;
				(2 === s.type ? D : E)(u, a, h ? 255 : y, n, r, o, 11 === y ? 5 : 0), i && 15 === y && (c && !0 === s.properties.has_parts ? c.incluir(a, s.extent, p(s.properties)) : U(i, a, s, t[2].fator, r, o));
			}
			if (8 === y && w) {
				S = u.slice();
				for (let t = 0; t < u.length; t++) w[t] && (128 - (w[t] >> 8)) ** 2 + (128 - (255 & w[t])) ** 2 <= 1024 && 255 !== u[t] && (u[t] = 8);
			}
		}
		if (e < 13) return { classes: u };
		const P = { data: /* @__PURE__ */ new Uint8ClampedArray(262144) };
		for (let p = 0; p < u.length; p++) 255 === u[p] && (u[p] = 8, P.data[4 * p + 1] = 255), P.data[4 * p] = u[p], d && u[p] > 0 && u[p] < 15 && (P.data[4 * p + 2] = d[p]), f && u[p] >= 12 && u[p] <= 14 && (P.data[4 * p + 1] = 255 === f[p] ? 8 : f[p]), w?.[p] && u[p] < 12 && 8 !== S[p] && 255 !== S[p] && !d?.[p] && (P.data[4 * p] = S[p], P.data[4 * p + 1] = w[p] >> 8, P.data[4 * p + 2] = 255 & w[p]), P.data[4 * p + 3] = 255;
		const B = {
			classes: u,
			pixels: P.data,
			x: s,
			y: n
		};
		if (i) {
			const e = 9.554628372192383 / Math.cosh(Math.PI * (1 - (n + .5) / 8192)), s = function(t, e, s, n) {
				if (!e.length || !t.length) return {
					vias: t,
					viadutos: []
				};
				const r = 2.5 / s, o = 1.5 / s, a = function(t) {
					const e = /* @__PURE__ */ new Map(), s = (t, e) => 73856093 * t ^ 19349663 * e;
					function n(e, n, r, o, a, i) {
						const h = Math.max(1, Math.ceil(Math.hypot(r - e, o - n) / t)), c = /* @__PURE__ */ new Set();
						for (let l = 0; l < h; l++) {
							const u = e + (r - e) * l / h, f = e + (r - e) * (l + 1) / h, d = n + (o - n) * l / h, p = n + (o - n) * (l + 1) / h, y = Math.floor((Math.max(u, f) + a) / t), x = Math.floor((Math.max(d, p) + a) / t);
							for (let e = Math.floor((Math.min(d, p) - a) / t); e <= x; e++) for (let n = Math.floor((Math.min(u, f) - a) / t); n <= y; n++) {
								const t = s(n, e);
								c.has(t) || (c.add(t), i(t));
							}
						}
					}
					return {
						por(t, s, r, o, a, i) {
							n(t, s, r, o, a, (t) => {
								const s = e.get(t);
								s ? s.push(i) : e.set(t, [i]);
							});
						},
						perto(r, o, a, i, h = 0) {
							let c = null;
							if (!h) {
								const n = Math.floor(r / t), h = Math.floor(o / t);
								if (n === Math.floor(a / t) && h === Math.floor(i / t)) return e.get(s(n, h)) ?? null;
							}
							return n(r, o, a, i, h, (t) => {
								const s = e.get(t);
								if (s) for (const e of s) (c ?? (c = /* @__PURE__ */ new Set())).add(e);
							}), c;
						}
					};
				}(80 / s), i = [];
				for (const { classe: l, pontos: u } of e) {
					const t = [];
					for (let e = 1; e < u.length; e++) {
						const [n, o] = u[e - 1], [i, h] = u[e], c = Math.hypot(i - n, h - o);
						if (c * s <= .05) continue;
						const l = {
							ax: n,
							ay: o,
							bx: i,
							by: h,
							l: c,
							x: (i - n) / c,
							y: (h - o) / c,
							com: 0
						};
						a.por(n, o, i, h, r, l), t.push(l);
					}
					"viaduct" === l && i.push(t);
				}
				const h = [];
				for (let l = 0; l < t.length; l += 7) {
					const e = t[l], n = t[l + 1], i = t[l + 2], c = t[l + 3], u = 1 & t[l + 6], f = t[l + 6] - u, d = (s, r, o) => h.push(e + (i - e) * s, n + (c - n) * s, e + (i - e) * r, n + (c - n) * r, t[l + 4], t[l + 5], f + o), p = Math.hypot(i - e, c - n), y = p * s < .05 ? null : a.perto(e, n, i, c);
					if (!y) {
						d(0, 1, u);
						continue;
					}
					const x = (i - e) / p, m = (c - n) / p, g = [];
					for (const t of y) {
						if (Math.abs(t.x * x + t.y * m) < .96) continue;
						const a = (t.ax - e) * x + (t.ay - n) * m, i = (t.bx - e) * x + (t.by - n) * m, h = Math.max(0, Math.min(a, i)), c = Math.min(p, Math.max(a, i)), l = (h + c) / 2;
						c - h < Math.min(1 / s, .5 * p) || Math.abs((e + x * l - t.ax) * t.y - (n + m * l - t.ay) * t.x) > r || (t.com += c - h, g.push([h < o ? 0 : h, c > p - o ? p : c]));
					}
					if (u || !g.length) {
						d(0, 1, u);
						continue;
					}
					g.sort((t, e) => t[0] - e[0]);
					let M = 0;
					for (let t = 0; t < g.length; t++) {
						let [e, s] = g[t];
						for (; t + 1 < g.length && g[t + 1][0] <= s + o;) s = Math.max(s, g[++t][1]);
						e = Math.max(e, M), s <= e || (e > M && d(M / p, e / p, 0), d(e / p, s / p, 1), M = s);
					}
					M < p && d(M / p, 1, 0);
				}
				const c = [];
				for (const l of i) {
					const t = l.map((t) => g(t, n)).map((t, e) => t && {
						s: l[e],
						de: t[0],
						ate: t[1]
					}).filter(Boolean), e = t.reduce((t, { s: e, de: s, ate: n }) => t + e.l * (n - s), 0);
					if (!(t.reduce((t, { s: e }) => t + Math.min(e.com, e.l), 0) >= .4 * e)) for (const { s, de: n, ate: r } of t) c.push(s.ax + (s.bx - s.ax) * n, s.ay + (s.by - s.ay) * n, s.ax + (s.bx - s.ax) * r, s.ay + (s.by - s.ay) * r);
				}
				return {
					vias: h,
					viadutos: c
				};
			}(o, o.length ? function(t) {
				const e = t?.mvt.layers.infrastructure, s = [];
				if (!e) return s;
				const n = b * t.fator / e.extent;
				for (let o = 0; o < e.length; o++) {
					const r = e.feature(o);
					if (2 === r.type && m.has(r.properties.class)) for (const e of r.loadGeometry()) s.push({
						classe: r.properties.class,
						pontos: e.map((e) => [e.x * n - t.dx, e.y * n - t.dy])
					});
				}
				const r = (t, e) => t.every((t) => t[e] < 0) || t.every((t) => t[e] >= b);
				return s.filter(({ pontos: t }) => !r(t, 0) && !r(t, 1));
			}(t[0]) : [], e, b);
			o = s.vias, B.vias = Float32Array.from(o), B.nomesDasVias = [...a.keys()], B.viadutos = Float32Array.from(s.viadutos);
			const r = t[2]?.fator ?? 1, l = (t[2]?.mvt.layers.building?.extent ?? 4096) / r;
			if (h?.length) {
				const { dx: e, dy: s } = t[2];
				for (let t = 0; t < h.length; t++) {
					const n = h.feature(t);
					3 === n.type && U(i, n.loadGeometry(), n, n.extent / l, e, s, c);
				}
			}
			B.predios = [
				Int32Array.from(i.caixas),
				Int32Array.from(i.pontos),
				Float64Array.from(i.alturas),
				Uint8Array.from(i.andares),
				Uint16Array.from(i.atributos)
			], B.lado = l, B.fator = r, B.bases = i.bases;
		}
		return r ? B : function({ classes: t, pixels: e, x: s, y: n, vias: r, nomesDasVias: o, viadutos: a, predios: i, lado: h, fator: c, bases: l }) {
			const u = "function" == typeof OffscreenCanvas ? new OffscreenCanvas(b, b) : document.createElement("canvas");
			u.width = u.height = b;
			const f = u.getContext("2d"), d = f.createImageData(b, b);
			if (d.data.set(e), f.putImageData(d, 0, 0), u.classes = t, i) {
				u.lerVias = function(t, e, s, n = []) {
					const r = q(e), o = j(s), a = (t) => ((t + 180) / 360 * 16384 - e) * b, i = (t) => (8192 * (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) - s) * b;
					return function(e = -180, s = -90, h = 180, c = 90) {
						const l = a(e), u = i(c), f = a(h), d = i(s), p = [];
						for (let a = 0; a < t.length; a += 7) {
							const e = t[a], s = t[a + 1], i = t[a + 2], h = t[a + 3];
							Math.max(e, i) < l || Math.min(e, i) > f || Math.max(s, h) < u || Math.min(s, h) > d || p.push({
								a: [r(e), o(s)],
								b: [r(i), o(h)],
								largura: t[a + 4],
								classe: t[a + 5],
								ponte: !!(1 & t[a + 6]),
								calcada: !!(t[a + 6] & G.sidewalk),
								travessia: !!(t[a + 6] & G.crosswalk),
								nome: n[Math.floor(t[a + 6] / 8) - 1] ?? ""
							});
						}
						return p;
					};
				}(r, s, n, o), u.lerViadutos = function(t, e, s) {
					const n = q(e), r = j(s);
					return function(e = -180, s = -90, o = 180, a = 90) {
						const i = [];
						for (let h = 0; h < t.length; h += 4) {
							const c = [n(t[h]), r(t[h + 1])], l = [n(t[h + 2]), r(t[h + 3])];
							Math.max(c[0], l[0]) < e || Math.min(c[0], l[0]) > o || Math.max(c[1], l[1]) < s || Math.min(c[1], l[1]) > a || i.push(M(c, l));
						}
						return i;
					};
				}(a ?? [], s, n);
				const t = function(t, e, s, n, r, o, a, i, h, c) {
					const l = Math.floor(o / h) * h, u = Math.floor(a / h) * h, f = 16384, d = (t) => 360 * (l + t / i) / f - 180, p = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (u + t / i) / f))) / Math.PI, y = (t) => ((t + 180) / 360 * f - l) * i, x = (t) => (.5 * (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) * f - u) * i;
					function m(o) {
						const a = [];
						let i = t[o + 4];
						for (; i < t[o + 5];) {
							const t = [], s = e[i++];
							for (let n = 0; n < s; n++) t.push([d(e[i++]), p(e[i++])]);
							a.push(t);
						}
						const h = {
							aneis: a,
							altura: s[o / 6] || null
						};
						n[o / 6] && (h.pavimentos = n[o / 6]), c?.has(o / 6) && (h.base = c.get(o / 6));
						const l = r[o / 6];
						return 1 & l && (h.urbana = !0), 30 & l && (h.uso = l >> 1 & 15), l >> 5 && (h.perfil = l >> 5), h;
					}
					function g(n = -180, o = -90, a = 180, i = 90, h) {
						const c = y(n), l = x(i), u = y(a), f = x(o), g = [];
						for (let y = 0; y < t.length; y += 6) {
							if (t[y] > u || t[y + 1] > f || t[y + 2] < c || t[y + 3] < l) continue;
							if (!h) {
								g.push(m(y));
								continue;
							}
							const n = t[y + 4] + 1, o = h(d(e[n]), p(e[n + 1]), s[y / 6], 30 & r[y / 6]);
							Number.isFinite(o) && g.push({
								d: o,
								k: y,
								lerPredio: m
							});
						}
						return g;
					}
					return m.indice = [
						t,
						e,
						s,
						n,
						r,
						o,
						a,
						i,
						h,
						c
					], g.lerPredio = m, g;
				}(...i, s, n, h, c, l);
				Object.defineProperties(u, {
					lerPredios: { value: t },
					predios: { get: t }
				});
			}
			return u;
		}(B);
	}
	self.onmessage = ({ data: { id: t, bytes: e, z: s, x: n, y: r } }) => {
		try {
			const { classes: i } = z([{
				mvt: new a(new c(e)),
				camadas: ["cobertura", "water"],
				fator: 1,
				dx: 0,
				dy: 0
			}], s, n, r);
			self.postMessage({
				id: t,
				classes: i
			}, [i.buffer]);
		} catch {
			self.postMessage({
				id: t,
				erro: !0
			});
		}
	};
})();
