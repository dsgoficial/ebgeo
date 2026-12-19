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
			const e = Math.cos(t), s = Math.sin(t), r = e * this.x - s * this.y, n = s * this.x + e * this.y;
			return this.x = r, this.y = n, this;
		},
		_rotateAround(t, e) {
			const s = Math.cos(t), r = Math.sin(t), n = e.x + s * (this.x - e.x) - r * (this.y - e.y), i = e.y + r * (this.x - e.x) + s * (this.y - e.y);
			return this.x = n, this.y = i, this;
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
		constructor(t, e, s, r, n) {
			for (this.properties = Object.create(null), this.extent = s, this.type = 0, this.id = void 0, this._pbf = t, this._geometry = -1, this._keys = r, this._values = n; t.pos < e;) {
				const e = t.readVarint();
				if (8 === e) this.id = t.readVarint();
				else if (18 === e) {
					const e = t.readVarint() + t.pos;
					for (; t.pos < e;) {
						const e = r[t.readVarint()], s = n[t.readVarint()];
						this.properties[e] = s;
					}
				} else 24 === e ? this.type = t.readVarint() : 34 === e ? (this._geometry = t.pos, t.skip(e)) : t.skip(e);
			}
		}
		loadGeometry() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const e = this._pbf;
			e.pos = this._geometry;
			const s = e.readVarint() + e.pos, r = [];
			let n, i = 1, o = 0, a = 0, h = 0;
			for (; e.pos < s;) {
				if (o <= 0) {
					const t = e.readVarint();
					if (i = 7 & t, o = t >> 3, 0 === o) continue;
				}
				if (o--, 1 === i) a += e.readSVarint(), h += e.readSVarint(), n && r.push(n), n = [new t(a, h)];
				else if (2 === i) a += e.readSVarint(), h += e.readSVarint(), n && n.push(new t(a, h));
				else {
					if (7 !== i) throw new Error(`unknown command ${i}`);
					n && n.push(n[0].clone());
				}
			}
			return n && r.push(n), r;
		}
		bbox() {
			if (this._geometry < 0) throw new Error("feature has no geometry");
			const t = this._pbf;
			t.pos = this._geometry;
			const e = t.readVarint() + t.pos;
			let s = 1, r = 0, n = 0, i = 0, o = 1 / 0, a = -1 / 0, h = 1 / 0, u = -1 / 0;
			for (; t.pos < e;) {
				if (r <= 0) {
					const e = t.readVarint();
					if (s = 7 & e, r = e >> 3, 0 === r) continue;
				}
				if (r--, 1 === s || 2 === s) n += t.readSVarint(), i += t.readSVarint(), n < o && (o = n), n > a && (a = n), i < h && (h = i), i > u && (u = i);
				else if (7 !== s) throw new Error(`unknown command ${s}`);
			}
			return [
				o,
				h,
				a,
				u
			];
		}
		toGeoJSON(t, e, r) {
			const n = this.extent * Math.pow(2, r), i = this.extent * t, o = this.extent * e, a = this.loadGeometry();
			function h(t) {
				return [360 * (t.x + i) / n - 180, 360 / Math.PI * Math.atan(Math.exp((1 - 2 * (t.y + o) / n) * Math.PI)) - 90];
			}
			function u(t) {
				return t.map(h);
			}
			let c;
			if (1 === this.type) {
				const t = [];
				for (const s of a) t.push(s[0]);
				const e = u(t);
				c = 1 === t.length ? {
					type: "Point",
					coordinates: e[0]
				} : {
					type: "MultiPoint",
					coordinates: e
				};
			} else if (2 === this.type) {
				const t = a.map(u);
				c = 1 === t.length ? {
					type: "LineString",
					coordinates: t[0]
				} : {
					type: "MultiLineString",
					coordinates: t
				};
			} else {
				if (3 !== this.type) throw new Error("unknown feature type");
				{
					const t = s(a), e = [];
					for (const s of t) e.push(s.map(u));
					c = 1 === e.length ? {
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
				geometry: c,
				properties: this.properties
			};
			return null != this.id && (l.id = this.id), l;
		}
	};
	function s(t) {
		const e = t.length;
		if (e <= 1) return [t];
		const s = [];
		let n, i;
		for (let o = 0; o < e; o++) {
			const e = r(t[o]);
			0 !== e && (void 0 === i && (i = e < 0), i === e < 0 ? (n && s.push(n), n = [t[o]]) : n && n.push(t[o]));
		}
		return n && s.push(n), s;
	}
	function r(t) {
		let e = 0;
		for (let s, r, n = 0, i = t.length, o = i - 1; n < i; o = n++) s = t[n], r = t[o], e += (r.x - s.x) * (s.y + r.y);
		return e;
	}
	e.types = [
		"Unknown",
		"Point",
		"LineString",
		"Polygon"
	];
	var n = class {
		constructor(t, e) {
			for (this.version = 1, this.name = "", this.extent = 4096, this.length = 0, this._pbf = t, this._keys = [], this._values = [], this._features = [], void 0 === e && (e = t.length); t.pos < e;) {
				const e = t.readVarint();
				10 === e ? this.name = t.readString() : 18 === e ? (this._features.push(t.pos), t.skip(e)) : 26 === e ? this._keys.push(t.readString()) : 34 === e ? this._values.push(i(t)) : 40 === e ? this.extent = t.readVarint() : 120 === e ? this.version = t.readVarint() : t.skip(e);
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
	function i(t) {
		let e = null;
		const s = t.readVarint() + t.pos;
		for (; t.pos < s;) {
			const s = t.readVarint();
			e = 10 === s ? t.readString() : 21 === s ? t.readFloat() : 25 === s ? t.readDouble() : 32 === s ? t.readVarint(!0) : 40 === s ? t.readVarint() : 48 === s ? t.readSVarint() : 56 === s ? t.readBoolean() : (t.skip(s), null);
		}
		if (null == e) throw new Error("unknown feature value");
		return e;
	}
	var o = class {
		constructor(t, e = t.length) {
			const s = Object.create(null);
			for (; t.pos < e;) {
				const e = t.readVarint();
				if (26 === e) {
					const e = new n(t, t.readVarint() + t.pos);
					e.length && (s[e.name] = e);
				} else t.skip(e);
			}
			this.layers = s;
		}
	};
	const a = 4294967296, h = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8");
	var u = class {
		constructor(t) {
			this.buf = ArrayBuffer.isView(t) ? t : new Uint8Array(t), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
		}
		readFields(t, e, s = this.length) {
			let r;
			for (; r = this.nextField(s);) t(r, e, this);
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
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * a;
			return this.pos += 8, t;
		}
		readSFixed64() {
			const t = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * a;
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
			let r, n = 127 & s;
			return r = e[this.pos++], n |= (127 & r) << 7, r < 128 ? n : (r = e[this.pos++], n |= (127 & r) << 14, r < 128 ? n : (r = e[this.pos++], n |= (127 & r) << 21, r < 128 ? n : (r = e[this.pos], n |= (15 & r) << 28, function(t, e, s) {
				const r = s.buf;
				let n, i;
				if (i = r[s.pos++], n = (112 & i) >> 4, i < 128) return c(t, n, e);
				if (i = r[s.pos++], n |= (127 & i) << 3, i < 128) return c(t, n, e);
				if (i = r[s.pos++], n |= (127 & i) << 10, i < 128) return c(t, n, e);
				if (i = r[s.pos++], n |= (127 & i) << 17, i < 128) return c(t, n, e);
				if (i = r[s.pos++], n |= (127 & i) << 24, i < 128) return c(t, n, e);
				if (i = r[s.pos++], n |= (1 & i) << 31, i < 128) return c(t, n, e);
				throw new Error("Expected varint not more than 10 bytes");
			}(n, t, this))));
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
				let r = "", n = e;
				for (; n < s;) {
					const e = t[n];
					let i, o, a, h = null, u = e > 239 ? 4 : e > 223 ? 3 : e > 191 ? 2 : 1;
					if (n + u > s) break;
					1 === u ? e < 128 && (h = e) : 2 === u ? (i = t[n + 1], 128 == (192 & i) && (h = (31 & e) << 6 | 63 & i, h <= 127 && (h = null))) : 3 === u ? (i = t[n + 1], o = t[n + 2], 128 == (192 & i) && 128 == (192 & o) && (h = (15 & e) << 12 | (63 & i) << 6 | 63 & o, (h <= 2047 || h >= 55296 && h <= 57343) && (h = null))) : 4 === u && (i = t[n + 1], o = t[n + 2], a = t[n + 3], 128 == (192 & i) && 128 == (192 & o) && 128 == (192 & a) && (h = (15 & e) << 18 | (63 & i) << 12 | (63 & o) << 6 | 63 & a, (h <= 65535 || h >= 1114112) && (h = null))), null === h ? (h = 65533, u = 1) : h > 65535 && (h -= 65536, r += String.fromCharCode(h >>> 10 & 1023 | 55296), h = 56320 | 1023 & h), r += String.fromCharCode(h), n += u;
				}
				return r;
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
	function c(t, e, s) {
		return s ? 4294967296 * e + (t >>> 0) : 4294967296 * (e >>> 0) + (t >>> 0);
	}
	const l = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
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
		for (const r of t.split(" ")) l.set(r, s + 1);
		if (e) for (const r of e.split(" ")) f.set(r, s + 1);
	});
	function d(t) {
		const e = function(t) {
			return l.get(t.class) ?? f.get(t.subtype) ?? 0;
		}(t);
		let s = 0;
		return "hospital" === t.class ? s = 1 : "school" === t.class || "kindergarten" === t.class ? s = 2 : "warehouse" === t.class || "hangar" === t.class ? s = 3 : "industrial" === t.class || !t.class && "industrial" === t.subtype ? s = 4 : 6 === e && "monastery" !== t.class && (s = 5), e | s << 4;
	}
	function p(t, e, s, r = 0) {
		let n = !1;
		for (const i of t) for (let t = 0, o = i.length - 1; t < i.length; o = t++) {
			const a = i[o], h = i[t], u = (e - a.x) * (h.y - a.y) - (s - a.y) * (h.x - a.x);
			if (!u && (e - a.x) * (e - h.x) <= 0 && (s - a.y) * (s - h.y) <= 0) return !0;
			if (r) {
				const t = h.x - a.x, n = h.y - a.y, i = Math.max(0, Math.min(1, ((e - a.x) * t + (s - a.y) * n) / (t * t + n * n || 1)));
				if ((e - a.x - i * t) ** 2 + (s - a.y - i * n) ** 2 <= r ** 2) return !0;
			}
			a.y > s != h.y > s && u < 0 == h.y > a.y && (n = !n);
		}
		return n;
	}
	const y = 256, x = new Map(Object.entries({
		grass: 1,
		forest: 2,
		crop: 3,
		shrub: 4,
		urban: 5,
		barren: 6,
		wetland: 7,
		snow: 9,
		mangrove: 10,
		moss: 11
	})), g = [
		11,
		10,
		4,
		1,
		3,
		7,
		6,
		9,
		2,
		5,
		8,
		15,
		14,
		13,
		12
	], m = /* @__PURE__ */ new Set([
		"paved",
		"asphalt",
		"concrete",
		"paving_stones",
		"cobblestone",
		"sett"
	]), M = /* @__PURE__ */ new Set([
		"unpaved",
		"dirt",
		"earth",
		"ground",
		"gravel",
		"fine_gravel",
		"compacted",
		"sand"
	]);
	function b(t) {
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
		return m.has(e) ? 12 : M.has(e) ? 13 : 14;
	}
	function w(t, e, s, r, n, i) {
		const o = /* @__PURE__ */ new Map();
		for (const a of e) for (let t = 0, e = a.length - 1; t < a.length; e = t++) {
			const s = a[e], h = a[t], u = s.y * r - i, c = h.y * r - i, l = Math.max(0, Math.ceil(Math.min(u, c) - .5)), f = Math.min(y, Math.ceil(Math.max(u, c) - .5));
			for (let t = l; t < f; t++) o.has(t) || o.set(t, []), o.get(t).push((s.x + (h.x - s.x) * (t + .5 - u) / (c - u)) * r - n);
		}
		for (const [a, h] of o) {
			h.sort((t, e) => t - e);
			for (let e = 1; e < h.length; e += 2) {
				const r = Math.max(0, Math.ceil(h[e - 1] - .5)), n = Math.min(y, Math.ceil(h[e] - .5));
				r < n && t.fill(s, a * y + r, a * y + n);
			}
		}
	}
	function _(t, e, s, r, n, i = null) {
		for (const o of e) for (let e = i ? 1 : 0, a = i ? 0 : o.length - 1; e < o.length; a = e++) {
			const h = o[a], u = o[e], c = (u.x - h.x) * s, l = (u.y - h.y) * s, f = Math.abs(l) > Math.abs(c), d = f ? l : c, p = f ? c : l;
			if (!d) continue;
			const x = f ? h.y * s - n : h.x * s - r, g = f ? h.x * s - r : h.y * s - n, m = Math.max(0, Math.floor(Math.min(x, x + d) - 1.5)), M = Math.min(y, Math.ceil(Math.max(x, x + d) + 1.5));
			for (let e = m; e < M; e++) {
				const s = e + .5 - x, r = g + p * Math.max(0, Math.min(1, s / d)), n = Math.min(y, Math.ceil(r + 2.2));
				for (let o = Math.max(0, Math.floor(r - 2.2)); o < n; o++) {
					const r = o + .5 - g, n = Math.max(0, Math.min(1, (s * d + r * p) / (d * d + p * p))), a = (s - n * d) ** 2 + (r - n * p) ** 2;
					if (a >= 2.25) continue;
					const h = f ? e * y + o : o * y + e;
					if (i) {
						if (i[h] && a >= ((128 - (i[h] >> 8)) ** 2 + (128 - (255 & i[h])) ** 2) / 4096) continue;
						const t = Math.round(64 * (n * d - s)) + 128, e = Math.round(64 * (n * p - r)) + 128;
						i[h] = f ? e << 8 | t : t << 8 | e;
					} else t[h] = Math.max(t[h], 255 - Math.round(169 * Math.sqrt(a)));
				}
			}
		}
	}
	function v(t, e, s, r, n, i) {
		const o = Math.max(1, Math.ceil(Math.max(Math.abs(n), Math.abs(i))));
		for (let a = 0; a <= o; a++) {
			const h = Math.floor(s + n * a / o), u = Math.floor(r + i * a / o);
			h >= 0 && h < y && u >= 0 && u < y && (t[u * y + h] = e);
		}
	}
	function V(t, e, s, r, n, i) {
		for (const o of e) for (let e = 1; e < o.length; e++) {
			const a = o[e - 1], h = o[e];
			v(t, s, a.x * r - n, a.y * r - i, (h.x - a.x) * r, (h.y - a.y) * r);
		}
	}
	function k(t, e, r, n, i, o, a) {
		const h = ("string" == typeof (u = r.properties.height) && /^\d+(?:\.\d+)?\s*m?$/i.test(u.trim()) && (u = Number(u.trim().replace(/m$/i, ""))), Number.isFinite(u) && u > 0 ? u : null);
		var u;
		const { caixas: c, pontos: l, alturas: f, andares: p } = t, x = r.extent / n;
		for (const g of s(e)) {
			if (!g.length) continue;
			let e = 1 / 0, s = 1 / 0, n = -1 / 0, u = -1 / 0, m = 0, M = g[0].at(-1);
			for (const t of g[0]) e = Math.min(e, t.x), n = Math.max(n, t.x), s = Math.min(s, t.y), u = Math.max(u, t.y), m += M.x * t.y - M.y * t.x, M = t;
			const b = (e + n) / (2 * x) - i / y, w = (s + u) / (2 * x) - o / y;
			if (!m || b < 0 || w < 0 || b >= 1 || w >= 1) continue;
			const _ = l.length;
			for (const t of g) {
				const e = l.length;
				let s;
				l.push(0);
				for (const n of t) s && n.x === s.x && n.y === s.y || (l.push(n.x, n.y), s = n);
				s && s.x === t[0].x && s.y === t[0].y && (l.length -= 2);
				const r = (l.length - e - 1) / 2;
				r < 3 ? l.length = e : l[e] = r;
			}
			if (_ === l.length) continue;
			const v = t.base?.[Math.floor(w * y) * y + Math.floor(b * y)], V = d(r.properties) || (r.properties.class || r.properties.subtype || !a ? 0 : a.ler(g[0], r.extent));
			t.atributos.push(V << 1 | (5 === v ? 1 : 0)), c.push(e, s, n, u, _, l.length), f.push(h ?? 0);
			const k = Number(r.properties.num_floors);
			p.push(Number.isInteger(k) && k > 0 && k <= 255 ? k : 0);
		}
	}
	const P = new Map(Object.entries({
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
	function S(t) {
		if ("string" == typeof t) try {
			t = JSON.parse(t);
		} catch {
			return [];
		}
		return Array.isArray(t) ? t.filter((t) => t && "object" == typeof t) : [];
	}
	function F(t, e, s, r, n, i, o) {
		const a = "rail" === s.subtype, h = a ? 3.2 : P.get(s.class) ?? 1.6, u = S(s.road_flags), c = S(s.road_surface), l = (t, e) => !t.between || t.between[0] <= e && e < t.between[1];
		for (const f of e) {
			const s = 1 === e.length && f.every((t) => t.x * n > i && t.x * n < i + y && t.y * n > o && t.y * n < o + y), d = s ? [...new Set([...u, ...c].flatMap((t) => t.between ?? []))].filter((t) => t > 0 && t < 1).sort((t, e) => t - e) : [], p = f.reduce((t, e, s) => s ? t + Math.hypot(e.x - f[s - 1].x, e.y - f[s - 1].y) : t, 0);
			let x = 0;
			for (let e = 1; e < f.length; e++) {
				const g = f[e - 1], m = f[e], M = Math.hypot(m.x - g.x, m.y - g.y);
				if (!M) continue;
				const w = g.x * n - i, _ = g.y * n - o, v = (m.x - g.x) * n, V = (m.y - g.y) * n, k = x;
				x += M;
				let P = 0, S = 1;
				for (const [t, e] of [[w, v], [_, V]]) {
					if (!e) {
						(t < 0 || t >= y) && (S = 0);
						continue;
					}
					const s = -t / e, r = (y - t) / e;
					P = Math.max(P, Math.min(s, r)), S = Math.min(S, Math.max(s, r));
				}
				if (P >= S) continue;
				const F = d.map((t) => (t * p - k) / M).filter((t) => t > P && t < S);
				for (const e of [...F, S]) {
					const n = (k + .5 * (P + e) * M) / p, i = (t) => u.some((e) => e.values?.includes(t) && (!e.between || s && l(e, n)));
					if (!i("is_tunnel")) {
						const o = s ? c.find((t) => l(t, n)) : null;
						t.push(w + P * v, _ + P * V, w + e * v, _ + e * V, h, a ? 0 : o ? b(o.value) : r, i("is_bridge") ? 1 : 0);
					}
					P = e;
				}
			}
		}
	}
	self.onmessage = ({ data: { id: t, fontes: e, z: s, x: r, y: n } }) => {
		try {
			for (const t of e) t && (t.mvt = new o(new u(t.bytes)));
			const i = function(t, e, s, r, n = !1) {
				const i = [], o = 14 === e ? {
					caixas: [],
					pontos: [],
					alturas: [],
					andares: [],
					atributos: []
				} : null, a = o && t[2]?.mvt.layers.building_part, h = a?.length ? function() {
					const t = /* @__PURE__ */ new Map(), e = (t, e) => Math.max(-1, Math.min(32, Math.floor(32 * t / e))), s = (t, e) => t + 65536 * e;
					return {
						incluir(r, n, i) {
							if (!(i && r.length && n > 0)) return;
							let o = 1 / 0, a = 1 / 0, h = -1 / 0, u = -1 / 0;
							for (const t of r) for (const e of t) o = Math.min(o, e.x), h = Math.max(h, e.x), a = Math.min(a, e.y), u = Math.max(u, e.y);
							const c = new Set(r[0].map((t) => s(t.x, t.y))), l = {
								aneis: r,
								extent: n,
								uso: i,
								x0: o,
								x1: h,
								y0: a,
								y1: u,
								vertices: c
							};
							for (let f = e(o, n); f <= e(h, n); f++) for (let r = e(a, n); r <= e(u, n); r++) {
								const e = s(f, r);
								t.has(e) || t.set(e, []), t.get(e).push(l);
							}
						},
						ler(r, n) {
							if (!t.size || !r.length) return 0;
							const i = r[0], o = t.get(s(e(i.x, n), e(i.y, n)));
							if (!o) return 0;
							let a = 0;
							for (const t of o) {
								const e = t.extent / n;
								let i = 0, o = 0;
								const h = r.length, u = /* @__PURE__ */ new Set();
								for (const n of r) i += n.x, o += n.y, t.vertices.has(s(n.x * e, n.y * e)) && u.add(s(n.x, n.y));
								const c = u.size >= Math.max(3, h / 2) && p(t.aneis, i * e / h, o * e / h) ? Math.SQRT2 * Math.max(1, e) : 0;
								if (r.every((s, n) => {
									const i = s.x * e, o = s.y * e;
									if (i < t.x0 || i > t.x1 || o < t.y0 || o > t.y1) return !1;
									const a = r[(n + 1) % r.length];
									return p(t.aneis, i, o, c) && p(t.aneis, (i + a.x * e) / 2, (o + a.y * e) / 2, c);
								})) {
									if (a && a !== t.uso) return 0;
									a = t.uso;
								}
							}
							return a;
						}
					};
				}() : null, u = Array.from({ length: 16 }, () => []);
				for (const d of t) {
					if (!d) continue;
					const { mvt: t, camadas: e, fator: s, dx: r, dy: n } = d;
					for (const a of e) {
						const e = t.layers[a];
						if (!e) continue;
						const h = y * s / e.extent;
						for (let t = 0; t < e.length; t++) {
							const s = e.feature(t);
							let c;
							if ("land_cover" === a && 3 === s.type && (c = x.get(s.properties.subtype)), "water" !== a || 2 !== s.type && 3 !== s.type || (c = 8), "building" === a && 3 === s.type && (c = 15), "segment" === a && 2 === s.type && ("rail" === s.properties.subtype && o && F(i, s.loadGeometry(), s.properties, 0, h, r, n), "road" === s.properties.subtype)) {
								if (o) {
									F(i, s.loadGeometry(), s.properties, b(s.properties.road_surface), h, r, n);
									continue;
								}
								S(s.properties.road_flags).some((t) => !t.between && t.values?.includes("is_tunnel")) || (c = b(s.properties.road_surface));
							}
							c && u[c].push({
								f: s,
								escala: h,
								dx: r,
								dy: n
							});
						}
					}
				}
				const c = /* @__PURE__ */ new Uint8Array(65536);
				let l, f, m, M;
				for (const p of g) if (o && 15 === p && (u[15].length || a?.length) && (o.base = c.slice()), o && 14 === p && (l = c.slice()), o && p >= 12 && p <= 14) for (let t = 0; t < i.length; t += 7) {
					if (i[t + 5] !== p) continue;
					const e = i[t], s = i[t + 1];
					v(c, p, e, s, i[t + 2] - e, i[t + 3] - s);
				}
				else {
					for (const { f: s, escala: r, dx: n, dy: i } of u[p]) {
						const a = s.loadGeometry();
						if (o && 8 === p) {
							if (2 === s.type) {
								m ?? (m = /* @__PURE__ */ new Uint16Array(65536)), _(null, a, r, n, i, m);
								continue;
							}
							f ?? (f = /* @__PURE__ */ new Uint8Array(65536)), _(f, a, r, n, i);
						}
						const u = 8 === p && e >= 13 && ("ocean" === s.properties.subtype || "ocean" === s.properties.class);
						(2 === s.type ? V : w)(c, a, u ? 255 : p, r, n, i), o && 15 === p && (h && !0 === s.properties.has_parts ? h.incluir(a, s.extent, d(s.properties)) : k(o, a, s, t[2].fator, n, i));
					}
					if (8 === p && m) {
						M = c.slice();
						for (let t = 0; t < c.length; t++) m[t] && (128 - (m[t] >> 8)) ** 2 + (128 - (255 & m[t])) ** 2 <= 1024 && 255 !== c[t] && (c[t] = 8);
					}
				}
				if (e < 13) return { classes: c };
				const P = { data: /* @__PURE__ */ new Uint8ClampedArray(262144) };
				for (let d = 0; d < c.length; d++) 255 === c[d] && (c[d] = 8, P.data[4 * d + 1] = 255), P.data[4 * d] = c[d], f && c[d] > 0 && c[d] < 15 && (P.data[4 * d + 2] = f[d]), l && c[d] >= 12 && c[d] <= 14 && (P.data[4 * d + 1] = 255 === l[d] ? 8 : l[d]), m?.[d] && c[d] < 12 && 8 !== M[d] && 255 !== M[d] && !f?.[d] && (P.data[4 * d] = M[d], P.data[4 * d + 1] = m[d] >> 8, P.data[4 * d + 2] = 255 & m[d]), P.data[4 * d + 3] = 255;
				const E = {
					classes: c,
					pixels: P.data,
					x: s,
					y: r
				};
				if (o) {
					E.vias = Float32Array.from(i);
					const e = t[2]?.fator ?? 1, s = (t[2]?.mvt.layers.building?.extent ?? 4096) / e;
					if (a?.length) {
						const { dx: e, dy: r } = t[2];
						for (let t = 0; t < a.length; t++) {
							const n = a.feature(t);
							3 === n.type && k(o, n.loadGeometry(), n, n.extent / s, e, r, h);
						}
					}
					E.predios = [
						Int32Array.from(o.caixas),
						Int32Array.from(o.pontos),
						Float64Array.from(o.alturas),
						Uint8Array.from(o.andares),
						Uint8Array.from(o.atributos)
					], E.lado = s, E.fator = e;
				}
				return n ? E : function({ classes: t, pixels: e, x: s, y: r, vias: n, predios: i, lado: o, fator: a }) {
					const h = "function" == typeof OffscreenCanvas ? new OffscreenCanvas(y, y) : document.createElement("canvas");
					h.width = h.height = y;
					const u = h.getContext("2d"), c = u.createImageData(y, y);
					if (c.data.set(e), u.putImageData(c, 0, 0), h.classes = t, i) {
						h.lerVias = function(t, e, s) {
							const r = (t) => 360 * (e + t / y) / 16384 - 180, n = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - (s + t / y) / 8192))) / Math.PI, i = (t) => ((t + 180) / 360 * 16384 - e) * y, o = (t) => (8192 * (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) - s) * y;
							return function(e = -180, s = -90, a = 180, h = 90) {
								const u = i(e), c = o(h), l = i(a), f = o(s), d = [];
								for (let i = 0; i < t.length; i += 7) {
									const e = t[i], s = t[i + 1], o = t[i + 2], a = t[i + 3];
									Math.max(e, o) < u || Math.min(e, o) > l || Math.max(s, a) < c || Math.min(s, a) > f || d.push({
										a: [r(e), n(s)],
										b: [r(o), n(a)],
										largura: t[i + 4],
										classe: t[i + 5],
										ponte: !!t[i + 6]
									});
								}
								return d;
							};
						}(n, s, r);
						const t = function(t, e, s, r, n, i, o, a, h) {
							const u = Math.floor(i / h) * h, c = Math.floor(o / h) * h, l = 16384, f = (t) => 360 * (u + t / a) / l - 180, d = (t) => 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * (c + t / a) / l))) / Math.PI, p = (t) => ((t + 180) / 360 * l - u) * a, y = (t) => (.5 * (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) * l - c) * a;
							function x(i) {
								const o = [];
								let a = t[i + 4];
								for (; a < t[i + 5];) {
									const t = [], s = e[a++];
									for (let r = 0; r < s; r++) t.push([f(e[a++]), d(e[a++])]);
									o.push(t);
								}
								const h = {
									aneis: o,
									altura: s[i / 6] || null
								};
								r[i / 6] && (h.pavimentos = r[i / 6]);
								const u = n[i / 6];
								return 1 & u && (h.urbana = !0), 30 & u && (h.uso = u >> 1 & 15), u >> 5 && (h.perfil = u >> 5), h;
							}
							function g(r = -180, i = -90, o = 180, a = 90, h) {
								const u = p(r), c = y(a), l = p(o), g = y(i), m = [];
								for (let p = 0; p < t.length; p += 6) {
									if (t[p] > l || t[p + 1] > g || t[p + 2] < u || t[p + 3] < c) continue;
									if (!h) {
										m.push(x(p));
										continue;
									}
									const r = t[p + 4] + 1, i = h(f(e[r]), d(e[r + 1]), s[p / 6], 30 & n[p / 6]);
									Number.isFinite(i) && m.push({
										d: i,
										k: p,
										lerPredio: x
									});
								}
								return m;
							}
							return x.indice = [
								t,
								e,
								s,
								r,
								n,
								i,
								o,
								a,
								h
							], g.lerPredio = x, g;
						}(...i, s, r, o, a);
						Object.defineProperties(h, {
							lerPredios: { value: t },
							predios: { get: t }
						});
					}
					return h;
				}(E);
			}(e, s, r, n, !0), a = [
				i.classes,
				i.pixels,
				i.vias,
				...i.predios
			];
			self.postMessage({
				id: t,
				dados: i
			}, a.map((t) => t.buffer));
		} catch {
			self.postMessage({
				id: t,
				dados: null
			});
		}
	};
})();
