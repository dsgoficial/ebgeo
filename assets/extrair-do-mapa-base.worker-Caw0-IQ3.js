(function() {
	var t = Object.create, e = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, o = Object.prototype.hasOwnProperty, s = (t, e) => () => (e || (t((e = { exports: {} }).exports, e, e.exports), t = null), e.exports), a = (t, n) => {
		let r = {};
		for (var i in t) e(r, i, {
			get: t[i],
			enumerable: !0
		});
		return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
	}, u = (t, i, s, a) => {
		if (i && "object" == typeof i || "function" == typeof i) for (var u, l = r(i), c = 0, h = l.length; c < h; c++) u = l[c], o.call(t, u) || u === s || e(t, u, {
			get: ((t) => i[t]).bind(null, u),
			enumerable: !(a = n(i, u)) || a.enumerable
		});
		return t;
	}, l = (n, r, s) => (s = null != n ? t(i(n)) : {}, u(!r && n && n.__esModule && o.call(n, "default") ? s : e(s, "default", {
		value: n,
		enumerable: !0
	}), n)), c = a({
		areaFactors: () => d,
		azimuthToBearing: () => T,
		bearingToAzimuth: () => O,
		convertArea: () => D,
		convertLength: () => A,
		degreesToRadians: () => R,
		earthRadius: () => h,
		factors: () => f,
		feature: () => g,
		featureCollection: () => w,
		geometry: () => p,
		geometryCollection: () => N,
		isNumber: () => F,
		isObject: () => z,
		lengthToDegrees: () => P,
		lengthToRadians: () => L,
		lineString: () => x,
		lineStrings: () => E,
		multiLineString: () => b,
		multiPoint: () => k,
		multiPolygon: () => I,
		point: () => y,
		points: () => v,
		polygon: () => m,
		polygons: () => _,
		radiansToDegrees: () => C,
		radiansToLength: () => S,
		removeBbox: () => q,
		round: () => M,
		validateBBox: () => G,
		validateId: () => B
	}), h = 6371008.8, f = {
		centimeters: 100 * h,
		centimetres: 100 * h,
		cm: 100 * h,
		degrees: 360 / (2 * Math.PI),
		deg: 360 / (2 * Math.PI),
		feet: 3.28084 * h,
		ft: 3.28084 * h,
		inches: 39.37 * h,
		in: 39.37 * h,
		kilometers: h / 1e3,
		kilometres: h / 1e3,
		km: h / 1e3,
		meters: h,
		metres: h,
		m: h,
		miles: h / 1609.344,
		mi: h / 1609.344,
		millimeters: 1e3 * h,
		millimetres: 1e3 * h,
		mm: 1e3 * h,
		nauticalmiles: h / 1852,
		nmi: h / 1852,
		radians: 1,
		rad: 1,
		yards: 1.0936 * h,
		yd: 1.0936 * h
	}, d = {
		acres: 247105e-9,
		ac: 247105e-9,
		centimeters: 1e4,
		centimetres: 1e4,
		cm: 1e4,
		feet: 10.763910417,
		ft: 10.763910417,
		hectares: 1e-4,
		ha: 1e-4,
		inches: 1550.003100006,
		in: 1550.003100006,
		kilometers: 1e-6,
		kilometres: 1e-6,
		km: 1e-6,
		meters: 1,
		metres: 1,
		m: 1,
		miles: 386e-9,
		mi: 386e-9,
		nauticalmiles: 2.9155334959812285e-7,
		nmi: 2.9155334959812285e-7,
		millimeters: 1e6,
		millimetres: 1e6,
		mm: 1e6,
		yards: 1.195990046,
		yd: 1.195990046
	};
	function g(t, e, n = {}) {
		const r = { type: "Feature" };
		return (0 === n.id || n.id) && (r.id = n.id), n.bbox && (r.bbox = n.bbox), r.properties = e || {}, r.geometry = t, r;
	}
	function p(t, e, n = {}) {
		switch (t) {
			case "Point": return y(e).geometry;
			case "LineString": return x(e).geometry;
			case "Polygon": return m(e).geometry;
			case "MultiPoint": return k(e).geometry;
			case "MultiLineString": return b(e).geometry;
			case "MultiPolygon": return I(e).geometry;
			default: throw new Error(t + " is invalid");
		}
	}
	function y(t, e, n = {}) {
		if (!t) throw new Error("coordinates is required");
		if (!Array.isArray(t)) throw new Error("coordinates must be an Array");
		if (t.length < 2) throw new Error("coordinates must be at least 2 numbers long");
		if (!F(t[0]) || !F(t[1])) throw new Error("coordinates must contain numbers");
		return g({
			type: "Point",
			coordinates: t
		}, e, n);
	}
	function v(t, e, n = {}) {
		return w(t.map((t) => y(t, e)), n);
	}
	function m(t, e, n = {}) {
		for (const r of t) {
			if (r.length < 4) throw new Error("Each LinearRing of a Polygon must have 4 or more Positions.");
			if (r[r.length - 1].length !== r[0].length) throw new Error("First and last Position are not equivalent.");
			for (let t = 0; t < r[r.length - 1].length; t++) if (r[r.length - 1][t] !== r[0][t]) throw new Error("First and last Position are not equivalent.");
		}
		return g({
			type: "Polygon",
			coordinates: t
		}, e, n);
	}
	function _(t, e, n = {}) {
		return w(t.map((t) => m(t, e)), n);
	}
	function x(t, e, n = {}) {
		if (t.length < 2) throw new Error("coordinates must be an array of two or more positions");
		return g({
			type: "LineString",
			coordinates: t
		}, e, n);
	}
	function E(t, e, n = {}) {
		return w(t.map((t) => x(t, e)), n);
	}
	function w(t, e = {}) {
		const n = { type: "FeatureCollection" };
		return e.id && (n.id = e.id), e.bbox && (n.bbox = e.bbox), n.features = t, n;
	}
	function b(t, e, n = {}) {
		return g({
			type: "MultiLineString",
			coordinates: t
		}, e, n);
	}
	function k(t, e, n = {}) {
		return g({
			type: "MultiPoint",
			coordinates: t
		}, e, n);
	}
	function I(t, e, n = {}) {
		return g({
			type: "MultiPolygon",
			coordinates: t
		}, e, n);
	}
	function N(t, e, n = {}) {
		return g({
			type: "GeometryCollection",
			geometries: t
		}, e, n);
	}
	function M(t, e = 0) {
		if (e && !(e >= 0)) throw new Error("precision must be a positive number");
		const n = Math.pow(10, e || 0);
		return Math.round(t * n) / n;
	}
	function S(t, e = "kilometers") {
		const n = f[e];
		if (!n) throw new Error(e + " units is invalid");
		return t * n;
	}
	function L(t, e = "kilometers") {
		const n = f[e];
		if (!n) throw new Error(e + " units is invalid");
		return t / n;
	}
	function P(t, e) {
		return C(L(t, e));
	}
	function O(t) {
		let e = t % 360;
		return e < 0 && (e += 360), e;
	}
	function T(t) {
		return (t %= 360) > 180 ? t - 360 : t < -180 ? t + 360 : t;
	}
	function C(t) {
		return t % (2 * Math.PI) * 180 / Math.PI;
	}
	function R(t) {
		return t % 360 * Math.PI / 180;
	}
	function A(t, e = "kilometers", n = "kilometers") {
		if (!(t >= 0)) throw new Error("length must be a positive number");
		return S(L(t, e), n);
	}
	function D(t, e = "meters", n = "kilometers") {
		if (!(t >= 0)) throw new Error("area must be a positive number");
		const r = d[e];
		if (!r) throw new Error("invalid original units");
		const i = d[n];
		if (!i) throw new Error("invalid final units");
		return t / r * i;
	}
	function F(t) {
		return !isNaN(t) && null !== t && !Array.isArray(t);
	}
	function z(t) {
		return null !== t && "object" == typeof t && !Array.isArray(t);
	}
	function q(t) {
		delete t.bbox, "Feature" === t.type ? t.geometry && q(t.geometry) : "FeatureCollection" === t.type ? t.features.forEach(q) : "GeometryCollection" === t.type && t.geometries.forEach(q);
	}
	function G(t) {
		if (!t) throw new Error("bbox is required");
		if (!Array.isArray(t)) throw new Error("bbox must be an Array");
		if (4 !== t.length && 6 !== t.length) throw new Error("bbox must be an Array of 4 or 6 numbers");
		t.forEach((t) => {
			if (!F(t)) throw new Error("bbox must only contain numbers");
		});
	}
	function B(t) {
		if (!t) throw new Error("id is required");
		if (-1 === ["string", "number"].indexOf(typeof t)) throw new Error("id must be a number or a string");
	}
	var Y = a({
		collectionOf: () => Z,
		containsNumber: () => U,
		featureOf: () => H,
		geojsonType: () => V,
		getCoord: () => j,
		getCoords: () => X,
		getGeom: () => W,
		getType: () => $
	});
	function j(t) {
		if (!t) throw new Error("coord is required");
		if (!Array.isArray(t)) {
			if ("Feature" === t.type && null !== t.geometry && "Point" === t.geometry.type) return [...t.geometry.coordinates];
			if ("Point" === t.type) return [...t.coordinates];
		}
		if (Array.isArray(t) && t.length >= 2 && !Array.isArray(t[0]) && !Array.isArray(t[1])) return [...t];
		throw new Error("coord must be GeoJSON Point or an Array of numbers");
	}
	function X(t) {
		if (Array.isArray(t)) return t;
		if ("Feature" === t.type) {
			if (null !== t.geometry) return t.geometry.coordinates;
		} else if (t.coordinates) return t.coordinates;
		throw new Error("coords must be GeoJSON Feature, Geometry Object or an Array");
	}
	function U(t) {
		if (t.length > 1 && F(t[0]) && F(t[1])) return !0;
		if (Array.isArray(t[0]) && t[0].length) return U(t[0]);
		throw new Error("coordinates must only contain numbers");
	}
	function V(t, e, n) {
		if (!e || !n) throw new Error("type and name required");
		if (!t || t.type !== e) throw new Error("Invalid input to " + n + ": must be a " + e + ", given " + t.type);
	}
	function H(t, e, n) {
		if (!t) throw new Error("No feature passed");
		if (!n) throw new Error(".featureOf() requires a name");
		if (!t || "Feature" !== t.type || !t.geometry) throw new Error("Invalid input to " + n + ", Feature with geometry required");
		if (!t.geometry || t.geometry.type !== e) throw new Error("Invalid input to " + n + ": must be a " + e + ", given " + t.geometry.type);
	}
	function Z(t, e, n) {
		if (!t) throw new Error("No featureCollection passed");
		if (!n) throw new Error(".collectionOf() requires a name");
		if (!t || "FeatureCollection" !== t.type) throw new Error("Invalid input to " + n + ", FeatureCollection required");
		for (const r of t.features) {
			if (!r || "Feature" !== r.type || !r.geometry) throw new Error("Invalid input to " + n + ", Feature with geometry required");
			if (!r.geometry || r.geometry.type !== e) throw new Error("Invalid input to " + n + ": must be a " + e + ", given " + r.geometry.type);
		}
	}
	function W(t) {
		return "Feature" === t.type ? t.geometry : t;
	}
	function $(t, e) {
		return "FeatureCollection" === t.type ? "FeatureCollection" : "GeometryCollection" === t.type ? "GeometryCollection" : "Feature" === t.type && null !== t.geometry ? t.geometry.type : t.type;
	}
	function J(t, e, n = {}) {
		if (!0 === n.final) return function(t, e) {
			let n = J(e, t);
			return n = (n + 180) % 360, n > 180 ? n - 360 : n;
		}(t, e);
		const r = j(t), i = j(e), o = R(r[0]), s = R(i[0]), a = R(r[1]), u = R(i[1]), l = Math.sin(s - o) * Math.cos(u), c = Math.cos(a) * Math.sin(u) - Math.sin(a) * Math.cos(u) * Math.cos(s - o);
		return C(Math.atan2(l, c));
	}
	function K(t, e, n, r = {}) {
		const i = j(t), o = R(i[0]), s = R(i[1]), a = R(n), u = L(e, r.units), l = Math.asin(Math.sin(s) * Math.cos(u) + Math.cos(s) * Math.sin(u) * Math.cos(a)), c = C(o + Math.atan2(Math.sin(a) * Math.sin(u) * Math.cos(s), Math.cos(u) - Math.sin(s) * Math.sin(l))), h = C(l);
		return void 0 !== i[2] ? y([
			c,
			h,
			i[2]
		], r.properties) : y([c, h], r.properties);
	}
	function Q(t, e, n = {}) {
		var r = j(t), i = j(e), o = R(i[1] - r[1]), s = R(i[0] - r[0]), a = R(r[1]), u = R(i[1]), l = Math.pow(Math.sin(o / 2), 2) + Math.pow(Math.sin(s / 2), 2) * Math.cos(a) * Math.cos(u);
		return S(2 * Math.atan2(Math.sqrt(l), Math.sqrt(1 - l)), n.units);
	}
	function tt(t, e, n = {}) {
		const r = W(t).coordinates;
		let i = 0;
		for (let o = 0; o < r.length && !(e >= i && o === r.length - 1); o++) {
			if (i >= e) {
				const t = e - i;
				if (t) {
					const e = J(r[o], r[o - 1]) - 180;
					return K(r[o], t, e, n);
				}
				return y(r[o]);
			}
			i += Q(r[o], r[o + 1], n);
		}
		return y(r[r.length - 1]);
	}
	function et(t, e, n = {}) {
		let r;
		return r = n.final ? nt(j(e), j(t)) : nt(j(t), j(e)), r > 180 ? -(360 - r) : r;
	}
	function nt(t, e) {
		const n = R(t[1]), r = R(e[1]);
		let i = R(e[0] - t[0]);
		i > Math.PI && (i -= 2 * Math.PI), i < -Math.PI && (i += 2 * Math.PI);
		const o = Math.log(Math.tan(r / 2 + Math.PI / 4) / Math.tan(n / 2 + Math.PI / 4));
		return (C(Math.atan2(i, o)) + 360) % 360;
	}
	function rt(t, e, n, r = {}) {
		if (!z(r)) throw new Error("options is invalid");
		if (!t) throw new Error("startPoint is required");
		if (!e) throw new Error("midPoint is required");
		if (!n) throw new Error("endPoint is required");
		const i = t, o = e, s = n, a = O(!0 !== r.mercator ? J(o, i) : et(o, i));
		let u = O(!0 !== r.mercator ? J(o, s) : et(o, s));
		u < a && (u += 360);
		const l = u - a;
		return !0 === r.explementary ? 360 - l : l;
	}
	var it = a({
		coordAll: () => ht,
		coordEach: () => ot,
		coordReduce: () => st,
		featureEach: () => lt,
		featureReduce: () => ct,
		findPoint: () => Et,
		findSegment: () => xt,
		flattenEach: () => gt,
		flattenReduce: () => pt,
		geomEach: () => ft,
		geomReduce: () => dt,
		lineEach: () => mt,
		lineReduce: () => _t,
		propEach: () => at,
		propReduce: () => ut,
		segmentEach: () => yt,
		segmentReduce: () => vt
	});
	function ot(t, e, n) {
		if (null !== t) for (var r, i, o, s, a, u, l, c, h = 0, f = 0, d = t.type, g = "FeatureCollection" === d, p = "Feature" === d, y = g ? t.features.length : 1, v = 0; v < y; v++) {
			a = (c = !!(l = g ? t.features[v].geometry : p ? t.geometry : t) && "GeometryCollection" === l.type) ? l.geometries.length : 1;
			for (var m = 0; m < a; m++) {
				var _ = 0, x = 0;
				if (null !== (s = c ? l.geometries[m] : l)) {
					u = s.coordinates;
					var E = s.type;
					switch (h = !n || "Polygon" !== E && "MultiPolygon" !== E ? 0 : 1, E) {
						case null: break;
						case "Point":
							if (!1 === e(u, f, v, _, x)) return !1;
							f++, _++;
							break;
						case "LineString":
						case "MultiPoint":
							for (r = 0; r < u.length; r++) {
								if (!1 === e(u[r], f, v, _, x)) return !1;
								f++, "MultiPoint" === E && _++;
							}
							"LineString" === E && _++;
							break;
						case "Polygon":
						case "MultiLineString":
							for (r = 0; r < u.length; r++) {
								for (i = 0; i < u[r].length - h; i++) {
									if (!1 === e(u[r][i], f, v, _, x)) return !1;
									f++;
								}
								"MultiLineString" === E && _++, "Polygon" === E && x++;
							}
							"Polygon" === E && _++;
							break;
						case "MultiPolygon":
							for (r = 0; r < u.length; r++) {
								for (x = 0, i = 0; i < u[r].length; i++) {
									for (o = 0; o < u[r][i].length - h; o++) {
										if (!1 === e(u[r][i][o], f, v, _, x)) return !1;
										f++;
									}
									x++;
								}
								_++;
							}
							break;
						case "GeometryCollection":
							for (r = 0; r < s.geometries.length; r++) if (!1 === ot(s.geometries[r], e, n)) return !1;
							break;
						default: throw new Error("Unknown Geometry Type");
					}
				}
			}
		}
	}
	function st(t, e, n, r) {
		var i = n;
		return ot(t, function(t, r, o, s, a) {
			i = 0 === r && void 0 === n ? t : e(i, t, r, o, s, a);
		}, r), i;
	}
	function at(t, e) {
		var n;
		switch (t.type) {
			case "FeatureCollection":
				for (n = 0; n < t.features.length && !1 !== e(t.features[n].properties, n); n++);
				break;
			case "Feature": e(t.properties, 0);
		}
	}
	function ut(t, e, n) {
		var r = n;
		return at(t, function(t, i) {
			r = 0 === i && void 0 === n ? t : e(r, t, i);
		}), r;
	}
	function lt(t, e) {
		if ("Feature" === t.type) e(t, 0);
		else if ("FeatureCollection" === t.type) for (var n = 0; n < t.features.length && !1 !== e(t.features[n], n); n++);
	}
	function ct(t, e, n) {
		var r = n;
		return lt(t, function(t, i) {
			r = 0 === i && void 0 === n ? t : e(r, t, i);
		}), r;
	}
	function ht(t) {
		var e = [];
		return ot(t, function(t) {
			e.push(t);
		}), e;
	}
	function ft(t, e) {
		var n, r, i, o, s, a, u, l, c, h, f = 0, d = "FeatureCollection" === t.type, g = "Feature" === t.type, p = d ? t.features.length : 1;
		for (n = 0; n < p; n++) {
			for (a = d ? t.features[n].geometry : g ? t.geometry : t, l = d ? t.features[n].properties : g ? t.properties : {}, c = d ? t.features[n].bbox : g ? t.bbox : void 0, h = d ? t.features[n].id : g ? t.id : void 0, s = (u = !!a && "GeometryCollection" === a.type) ? a.geometries.length : 1, i = 0; i < s; i++) if (null !== (o = u ? a.geometries[i] : a)) switch (o.type) {
				case "Point":
				case "LineString":
				case "MultiPoint":
				case "Polygon":
				case "MultiLineString":
				case "MultiPolygon":
					if (!1 === e(o, f, l, c, h)) return !1;
					break;
				case "GeometryCollection":
					for (r = 0; r < o.geometries.length; r++) if (!1 === e(o.geometries[r], f, l, c, h)) return !1;
					break;
				default: throw new Error("Unknown Geometry Type");
			}
			else if (!1 === e(null, f, l, c, h)) return !1;
			f++;
		}
	}
	function dt(t, e, n) {
		var r = n;
		return ft(t, function(t, i, o, s, a) {
			r = 0 === i && void 0 === n ? t : e(r, t, i, o, s, a);
		}), r;
	}
	function gt(t, e) {
		ft(t, function(t, n, r, i, o) {
			var s, a = null === t ? null : t.type;
			switch (a) {
				case null:
				case "Point":
				case "LineString":
				case "Polygon": return !1 !== e(g(t, r, {
					bbox: i,
					id: o
				}), n, 0) && void 0;
			}
			switch (a) {
				case "MultiPoint":
					s = "Point";
					break;
				case "MultiLineString":
					s = "LineString";
					break;
				case "MultiPolygon": s = "Polygon";
			}
			for (var u = 0; u < t.coordinates.length; u++) {
				var l = t.coordinates[u];
				if (!1 === e(g({
					type: s,
					coordinates: l
				}, r), n, u)) return !1;
			}
		});
	}
	function pt(t, e, n) {
		var r = n;
		return gt(t, function(t, i, o) {
			r = 0 === i && 0 === o && void 0 === n ? t : e(r, t, i, o);
		}), r;
	}
	function yt(t, e) {
		gt(t, function(t, n, r) {
			var i = 0;
			if (t.geometry) {
				var o = t.geometry.type;
				if ("Point" !== o && "MultiPoint" !== o) {
					var s, a = 0, u = 0, l = 0;
					return !1 !== ot(t, function(o, c, h, f, d) {
						return void 0 === s || n > a || f > u || d > l ? (s = o, a = n, u = f, l = d, void (i = 0)) : !1 !== e(x([s, o], t.properties), n, r, d, i) && (i++, void (s = o));
					}) && void 0;
				}
			}
		});
	}
	function vt(t, e, n) {
		var r = n, i = !1;
		return yt(t, function(t, o, s, a, u) {
			r = !1 === i && void 0 === n ? t : e(r, t, o, s, a, u), i = !0;
		}), r;
	}
	function mt(t, e) {
		if (!t) throw new Error("geojson is required");
		gt(t, function(t, n, r) {
			if (null !== t.geometry) {
				var i = t.geometry.type, o = t.geometry.coordinates;
				switch (i) {
					case "LineString":
						if (!1 === e(t, n, r, 0, 0)) return !1;
						break;
					case "Polygon": for (var s = 0; s < o.length; s++) if (!1 === e(x(o[s], t.properties), n, r, s)) return !1;
				}
			}
		});
	}
	function _t(t, e, n) {
		var r = n;
		return mt(t, function(t, i, o, s) {
			r = 0 === i && void 0 === n ? t : e(r, t, i, o, s);
		}), r;
	}
	function xt(t, e) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		var n, r = e.featureIndex || 0, i = e.multiFeatureIndex || 0, o = e.geometryIndex || 0, s = e.segmentIndex || 0, a = e.properties;
		switch (t.type) {
			case "FeatureCollection":
				r < 0 && (r = t.features.length + r), a = a || t.features[r].properties, n = t.features[r].geometry;
				break;
			case "Feature":
				a = a || t.properties, n = t.geometry;
				break;
			case "Point":
			case "MultiPoint": return null;
			case "LineString":
			case "Polygon":
			case "MultiLineString":
			case "MultiPolygon":
				n = t;
				break;
			default: throw new Error("geojson is invalid");
		}
		if (null === n) return null;
		var u = n.coordinates;
		switch (n.type) {
			case "Point":
			case "MultiPoint": return null;
			case "LineString": return s < 0 && (s = u.length + s - 1), x([u[s], u[s + 1]], a, e);
			case "Polygon": return o < 0 && (o = u.length + o), s < 0 && (s = u[o].length + s - 1), x([u[o][s], u[o][s + 1]], a, e);
			case "MultiLineString": return i < 0 && (i = u.length + i), s < 0 && (s = u[i].length + s - 1), x([u[i][s], u[i][s + 1]], a, e);
			case "MultiPolygon": return i < 0 && (i = u.length + i), o < 0 && (o = u[i].length + o), s < 0 && (s = u[i][o].length - s - 1), x([u[i][o][s], u[i][o][s + 1]], a, e);
		}
		throw new Error("geojson is invalid");
	}
	function Et(t, e) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		var n, r = e.featureIndex || 0, i = e.multiFeatureIndex || 0, o = e.geometryIndex || 0, s = e.coordIndex || 0, a = e.properties;
		switch (t.type) {
			case "FeatureCollection":
				r < 0 && (r = t.features.length + r), a = a || t.features[r].properties, n = t.features[r].geometry;
				break;
			case "Feature":
				a = a || t.properties, n = t.geometry;
				break;
			case "Point":
			case "MultiPoint": return null;
			case "LineString":
			case "Polygon":
			case "MultiLineString":
			case "MultiPolygon":
				n = t;
				break;
			default: throw new Error("geojson is invalid");
		}
		if (null === n) return null;
		var u = n.coordinates;
		switch (n.type) {
			case "Point": return y(u, a, e);
			case "MultiPoint": return i < 0 && (i = u.length + i), y(u[i], a, e);
			case "LineString": return s < 0 && (s = u.length + s), y(u[s], a, e);
			case "Polygon": return o < 0 && (o = u.length + o), s < 0 && (s = u[o].length + s), y(u[o][s], a, e);
			case "MultiLineString": return i < 0 && (i = u.length + i), s < 0 && (s = u[i].length + s), y(u[i][s], a, e);
			case "MultiPolygon": return i < 0 && (i = u.length + i), o < 0 && (o = u[i].length + o), s < 0 && (s = u[i][o].length - s), y(u[i][o][s], a, e);
		}
		throw new Error("geojson is invalid");
	}
	function wt(t) {
		return dt(t, (t, e) => t + function(t) {
			let e, n = 0;
			switch (t.type) {
				case "Polygon": return bt(t.coordinates);
				case "MultiPolygon":
					for (e = 0; e < t.coordinates.length; e++) n += bt(t.coordinates[e]);
					return n;
				case "Point":
				case "MultiPoint":
				case "LineString":
				case "MultiLineString": return 0;
			}
			return 0;
		}(e), 0);
	}
	function bt(t) {
		let e = 0;
		if (t && t.length > 0) {
			e += Math.abs(Nt(t[0]));
			for (let n = 1; n < t.length; n++) e -= Math.abs(Nt(t[n]));
		}
		return e;
	}
	var kt = h * h / 2, It = Math.PI / 180;
	function Nt(t) {
		const e = t.length - 1;
		if (e <= 2) return 0;
		let n = 0, r = 0;
		for (; r < e;) {
			const i = t[r], o = t[r + 1 === e ? 0 : r + 1], s = t[r + 2 >= e ? (r + 2) % e : r + 2], a = i[0] * It, u = o[1] * It;
			n += (s[0] * It - a) * Math.sin(u), r++;
		}
		return n * kt;
	}
	function Mt(t, e = {}) {
		if (null != t.bbox && !0 !== e.recompute) return t.bbox;
		const n = [
			1 / 0,
			1 / 0,
			-1 / 0,
			-1 / 0
		];
		return ot(t, (t) => {
			n[0] > t[0] && (n[0] = t[0]), n[1] > t[1] && (n[1] = t[1]), n[2] < t[0] && (n[2] = t[0]), n[3] < t[1] && (n[3] = t[1]);
		}), n;
	}
	function St(t, e) {
		for (var n, r, i, o, s, a, u = 1; u <= 8; u *= 2) {
			for (n = [], i = !(Pt(r = t[t.length - 1], e) & u), o = 0; o < t.length; o++) (a = !(Pt(s = t[o], e) & u)) !== i && n.push(Lt(r, s, u, e)), a && n.push(s), r = s, i = a;
			if (!(t = n).length) break;
		}
		return n;
	}
	function Lt(t, e, n, r) {
		return 8 & n ? [t[0] + (e[0] - t[0]) * (r[3] - t[1]) / (e[1] - t[1]), r[3]] : 4 & n ? [t[0] + (e[0] - t[0]) * (r[1] - t[1]) / (e[1] - t[1]), r[1]] : 2 & n ? [r[2], t[1] + (e[1] - t[1]) * (r[2] - t[0]) / (e[0] - t[0])] : 1 & n ? [r[0], t[1] + (e[1] - t[1]) * (r[0] - t[0]) / (e[0] - t[0])] : null;
	}
	function Pt(t, e) {
		var n = 0;
		return t[0] < e[0] ? n |= 1 : t[0] > e[2] && (n |= 2), t[1] < e[1] ? n |= 4 : t[1] > e[3] && (n |= 8), n;
	}
	function Ot(t, e) {
		const n = W(t), r = n.type, i = "Feature" === t.type ? t.properties : {};
		let o = n.coordinates;
		switch (r) {
			case "LineString":
			case "MultiLineString": {
				const t = [];
				return "LineString" === r && (o = [o]), o.forEach((n) => {
					(function(t, e, n) {
						var r, i, o, s = t.length, a = Pt(t[0], e), u = [];
						let l, c;
						for (n || (n = []), r = 1; r < s; r++) {
							for (l = t[r - 1], c = t[r], i = o = Pt(c, e);;) {
								if (!(a | i)) {
									u.push(l), i !== o ? (u.push(c), r < s - 1 && (n.push(u), u = [])) : r === s - 1 && u.push(c);
									break;
								}
								if (a & i) break;
								a ? (l = Lt(l, c, a, e), a = Pt(l, e)) : (c = Lt(l, c, i, e), i = Pt(c, e));
							}
							a = o;
						}
						u.length && n.push(u);
					})(n, e, t);
				}), 1 === t.length ? x(t[0], i) : b(t, i);
			}
			case "Polygon": return m(Tt(o, e), i);
			case "MultiPolygon": return I(o.map((t) => Tt(t, e)), i);
			default: throw new Error("geometry " + r + " not supported");
		}
	}
	function Tt(t, e) {
		const n = [];
		for (const r of t) {
			const t = St(r, e);
			t.length > 0 && (t[0][0] === t[t.length - 1][0] && t[0][1] === t[t.length - 1][1] || t.push(t[0]), t.length >= 4 && n.push(t));
		}
		return n;
	}
	function Ct(t, e = {}) {
		const n = Number(t[0]), r = Number(t[1]), i = Number(t[2]), o = Number(t[3]);
		if (6 === t.length) throw new Error("@turf/bbox-polygon does not support BBox with 6 positions");
		const s = [n, r];
		return m([[
			s,
			[i, r],
			[i, o],
			[n, o],
			s
		]], e.properties, {
			bbox: t,
			id: e.id
		});
	}
	var Rt = class {
		constructor(t) {
			this.points = t.points || [], this.duration = t.duration || 1e4, this.sharpness = t.sharpness || .85, this.centers = [], this.controls = [], this.stepLength = t.stepLength || 60, this.length = this.points.length, this.delay = 0;
			for (let e = 0; e < this.length; e++) this.points[e].z = this.points[e].z || 0;
			for (let e = 0; e < this.length - 1; e++) {
				const t = this.points[e], n = this.points[e + 1];
				this.centers.push({
					x: (t.x + n.x) / 2,
					y: (t.y + n.y) / 2,
					z: (t.z + n.z) / 2
				});
			}
			this.controls.push([this.points[0], this.points[0]]);
			for (let e = 0; e < this.centers.length - 1; e++) {
				const t = this.points[e + 1].x - (this.centers[e].x + this.centers[e + 1].x) / 2, n = this.points[e + 1].y - (this.centers[e].y + this.centers[e + 1].y) / 2, r = this.points[e + 1].z - (this.centers[e].z + this.centers[e + 1].z) / 2;
				this.controls.push([{
					x: (1 - this.sharpness) * this.points[e + 1].x + this.sharpness * (this.centers[e].x + t),
					y: (1 - this.sharpness) * this.points[e + 1].y + this.sharpness * (this.centers[e].y + n),
					z: (1 - this.sharpness) * this.points[e + 1].z + this.sharpness * (this.centers[e].z + r)
				}, {
					x: (1 - this.sharpness) * this.points[e + 1].x + this.sharpness * (this.centers[e + 1].x + t),
					y: (1 - this.sharpness) * this.points[e + 1].y + this.sharpness * (this.centers[e + 1].y + n),
					z: (1 - this.sharpness) * this.points[e + 1].z + this.sharpness * (this.centers[e + 1].z + r)
				}]);
			}
			return this.controls.push([this.points[this.length - 1], this.points[this.length - 1]]), this.steps = this.cacheSteps(this.stepLength), this;
		}
		cacheSteps(t) {
			const e = [];
			let n = this.pos(0);
			e.push(0);
			for (let r = 0; r < this.duration; r += 10) {
				const i = this.pos(r);
				Math.sqrt((i.x - n.x) * (i.x - n.x) + (i.y - n.y) * (i.y - n.y) + (i.z - n.z) * (i.z - n.z)) > t && (e.push(r), n = i);
			}
			return e;
		}
		vector(t) {
			const e = this.pos(t + 10), n = this.pos(t - 10);
			return {
				angle: 180 * Math.atan2(e.y - n.y, e.x - n.x) / 3.14,
				speed: Math.sqrt((n.x - e.x) * (n.x - e.x) + (n.y - e.y) * (n.y - e.y) + (n.z - e.z) * (n.z - e.z))
			};
		}
		pos(t) {
			let e = t - this.delay;
			e < 0 && (e = 0), e > this.duration && (e = this.duration - 1);
			const n = e / this.duration;
			if (n >= 1) return this.points[this.length - 1];
			const r = Math.floor((this.points.length - 1) * n);
			return function(t, e, n, r, i) {
				const o = function(t) {
					const e = t * t;
					return [
						e * t,
						3 * e * (1 - t),
						3 * t * (1 - t) * (1 - t),
						(1 - t) * (1 - t) * (1 - t)
					];
				}(t);
				return {
					x: i.x * o[0] + r.x * o[1] + n.x * o[2] + e.x * o[3],
					y: i.y * o[0] + r.y * o[1] + n.y * o[2] + e.y * o[3],
					z: i.z * o[0] + r.z * o[1] + n.z * o[2] + e.z * o[3]
				};
			}((this.length - 1) * n - r, this.points[r], this.controls[r][1], this.controls[r + 1][0], this.points[r + 1]);
		}
	};
	function At(t, e = {}) {
		const n = e.resolution || 1e4, r = e.sharpness || .85, i = [], o = new Rt({
			duration: n,
			points: W(t).coordinates.map((t) => ({
				x: t[0],
				y: t[1]
			})),
			sharpness: r
		}), s = (t) => {
			var e = o.pos(t);
			Math.floor(t / 100) % 2 == 0 && i.push([e.x, e.y]);
		};
		for (var a = 0; a < o.duration; a += 10) s(a);
		return s(o.duration), x(i, e.properties);
	}
	function Dt(t) {
		const e = X(t);
		let n, r, i = 0, o = 1;
		for (; o < e.length;) n = r || e[0], r = e[o], i += (r[0] - n[0]) * (r[1] + n[1]), o++;
		return i > 0;
	}
	function Ft(t) {
		const e = W(t).coordinates;
		if (e[0].length <= 4) return !1;
		let n = !1;
		const r = e[0].length - 1;
		for (let i = 0; i < r; i++) {
			const t = e[0][(i + 2) % r][0] - e[0][(i + 1) % r][0], o = e[0][(i + 2) % r][1] - e[0][(i + 1) % r][1], s = e[0][i][0] - e[0][(i + 1) % r][0], a = t * (e[0][i][1] - e[0][(i + 1) % r][1]) - o * s;
			if (0 === i) n = a > 0;
			else if (n !== a > 0) return !0;
		}
		return !1;
	}
	const zt = 134217729;
	function qt(t, e, n, r, i) {
		let o, s, a, u, l = e[0], c = r[0], h = 0, f = 0;
		c > l == c > -l ? (o = l, l = e[++h]) : (o = c, c = r[++f]);
		let d = 0;
		if (h < t && f < n) for (c > l == c > -l ? (s = l + o, a = o - (s - l), l = e[++h]) : (s = c + o, a = o - (s - c), c = r[++f]), o = s, 0 !== a && (i[d++] = a); h < t && f < n;) c > l == c > -l ? (s = o + l, u = s - o, a = o - (s - u) + (l - u), l = e[++h]) : (s = o + c, u = s - o, a = o - (s - u) + (c - u), c = r[++f]), o = s, 0 !== a && (i[d++] = a);
		for (; h < t;) s = o + l, u = s - o, a = o - (s - u) + (l - u), l = e[++h], o = s, 0 !== a && (i[d++] = a);
		for (; f < n;) s = o + c, u = s - o, a = o - (s - u) + (c - u), c = r[++f], o = s, 0 !== a && (i[d++] = a);
		return 0 === o && 0 !== d || (i[d++] = o), d;
	}
	function Gt(t) {
		return new Float64Array(t);
	}
	const Bt = Gt(4), Yt = Gt(8), jt = Gt(12), Xt = Gt(16), Ut = Gt(4);
	function Vt(t, e, n, r, i, o) {
		const s = (e - o) * (n - i), a = (t - i) * (r - o), u = s - a, l = Math.abs(s + a);
		return Math.abs(u) >= 33306690738754716e-32 * l ? u : -function(t, e, n, r, i, o, s) {
			let a, u, l, c, h, f, d, g, p, y, v, m, _, x, E, w, b, k;
			const I = t - i, N = n - i, M = e - o, S = r - o;
			x = I * S, f = zt * I, d = f - (f - I), g = I - d, f = zt * S, p = f - (f - S), y = S - p, E = g * y - (x - d * p - g * p - d * y), w = M * N, f = zt * M, d = f - (f - M), g = M - d, f = zt * N, p = f - (f - N), y = N - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, Bt[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, Bt[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, Bt[2] = m - (k - h) + (v - h), Bt[3] = k;
			let L = function(t, e) {
				let n = e[0];
				for (let r = 1; r < 4; r++) n += e[r];
				return n;
			}(0, Bt), P = 22204460492503146e-32 * s;
			if (L >= P || -L >= P) return L;
			if (h = t - I, a = t - (I + h) + (h - i), h = n - N, l = n - (N + h) + (h - i), h = e - M, u = e - (M + h) + (h - o), h = r - S, c = r - (S + h) + (h - o), 0 === a && 0 === u && 0 === l && 0 === c) return L;
			if (P = 11093356479670487e-47 * s + 33306690738754706e-32 * Math.abs(L), L += I * c + S * a - (M * l + N * u), L >= P || -L >= P) return L;
			x = a * S, f = zt * a, d = f - (f - a), g = a - d, f = zt * S, p = f - (f - S), y = S - p, E = g * y - (x - d * p - g * p - d * y), w = u * N, f = zt * u, d = f - (f - u), g = u - d, f = zt * N, p = f - (f - N), y = N - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, Ut[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, Ut[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, Ut[2] = m - (k - h) + (v - h), Ut[3] = k;
			const O = qt(4, Bt, 4, Ut, Yt);
			x = I * c, f = zt * I, d = f - (f - I), g = I - d, f = zt * c, p = f - (f - c), y = c - p, E = g * y - (x - d * p - g * p - d * y), w = M * l, f = zt * M, d = f - (f - M), g = M - d, f = zt * l, p = f - (f - l), y = l - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, Ut[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, Ut[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, Ut[2] = m - (k - h) + (v - h), Ut[3] = k;
			const T = qt(O, Yt, 4, Ut, jt);
			x = a * c, f = zt * a, d = f - (f - a), g = a - d, f = zt * c, p = f - (f - c), y = c - p, E = g * y - (x - d * p - g * p - d * y), w = u * l, f = zt * u, d = f - (f - u), g = u - d, f = zt * l, p = f - (f - l), y = l - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, Ut[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, Ut[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, Ut[2] = m - (k - h) + (v - h), Ut[3] = k;
			const C = qt(T, jt, 4, Ut, Xt);
			return Xt[C - 1];
		}(t, e, n, r, i, o, l);
	}
	function Ht(t, e) {
		var n, r, i, o, s, a, u, l, c, h = 0, f = t[0], d = t[1], g = e.length;
		for (n = 0; n < g; n++) {
			r = 0;
			var p = e[n], y = p.length - 1;
			if ((l = p[0])[0] !== p[y][0] && l[1] !== p[y][1]) throw new Error("First and last coordinates in a ring must be the same");
			for (o = l[0] - f, s = l[1] - d; r < y; r++) {
				if (a = (c = p[r + 1])[0] - f, u = c[1] - d, 0 === s && 0 === u) {
					if (a <= 0 && o >= 0 || o <= 0 && a >= 0) return 0;
				} else if (u >= 0 && s <= 0 || u <= 0 && s >= 0) {
					if (0 === (i = Vt(o, a, s, u, 0, 0))) return 0;
					(i > 0 && u > 0 && s <= 0 || i < 0 && u <= 0 && s > 0) && h++;
				}
				l = c, s = u, o = a;
			}
		}
		return h % 2 != 0;
	}
	function Zt(t, e, n = {}) {
		if (!t) throw new Error("point is required");
		if (!e) throw new Error("polygon is required");
		const r = j(t), i = W(e), o = i.type, s = e.bbox;
		let a = i.coordinates;
		if (s && !1 === function(t, e) {
			return e[0] <= t[0] && e[1] <= t[1] && e[2] >= t[0] && e[3] >= t[1];
		}(r, s)) return !1;
		"Polygon" === o && (a = [a]);
		for (var u = 0; u < a.length; ++u) {
			const t = Ht(r, a[u]);
			if (0 === t && !n.ignoreBoundary) return !0;
			if (t) return !0;
		}
		return !1;
	}
	function Wt(t, e, n = {}) {
		const r = j(t), i = X(e);
		for (let o = 0; o < i.length - 1; o++) {
			let t = !1;
			if (n.ignoreEndVertices && (0 === o && (t = "start"), o === i.length - 2 && (t = "end"), 0 === o && o + 1 === i.length - 1 && (t = "both")), $t(i[o], i[o + 1], r, t, void 0 === n.epsilon ? null : n.epsilon)) return !0;
		}
		return !1;
	}
	function $t(t, e, n, r, i) {
		const o = n[0], s = n[1], a = t[0], u = t[1], l = e[0], c = e[1], h = l - a, f = c - u, d = (n[0] - a) * f - (n[1] - u) * h;
		if (null !== i) {
			if (Math.abs(d) > i) return !1;
		} else if (0 !== d) return !1;
		return Math.abs(h) === Math.abs(f) && 0 === Math.abs(h) ? !r && n[0] === t[0] && n[1] === t[1] : r ? "start" === r ? Math.abs(h) >= Math.abs(f) ? h > 0 ? a < o && o <= l : l <= o && o < a : f > 0 ? u < s && s <= c : c <= s && s < u : "end" === r ? Math.abs(h) >= Math.abs(f) ? h > 0 ? a <= o && o < l : l < o && o <= a : f > 0 ? u <= s && s < c : c < s && s <= u : "both" === r && (Math.abs(h) >= Math.abs(f) ? h > 0 ? a < o && o < l : l < o && o < a : f > 0 ? u < s && s < c : c < s && s < u) : Math.abs(h) >= Math.abs(f) ? h > 0 ? a <= o && o <= l : l <= o && o <= a : f > 0 ? u <= s && s <= c : c <= s && s <= u;
	}
	Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(8), Gt(8), Gt(8), Gt(4), Gt(8), Gt(8), Gt(16), Gt(12), Gt(192), Gt(192), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(8), Gt(8), Gt(8), Gt(8), Gt(8), Gt(8), Gt(8), Gt(8), Gt(8), Gt(4), Gt(4), Gt(4), Gt(8), Gt(16), Gt(16), Gt(16), Gt(32), Gt(32), Gt(48), Gt(64), Gt(1152), Gt(1152), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(4), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(24), Gt(1152), Gt(1152), Gt(1152), Gt(1152), Gt(1152), Gt(2304), Gt(2304), Gt(3456), Gt(5760), Gt(8), Gt(8), Gt(8), Gt(16), Gt(24), Gt(48), Gt(48), Gt(96), Gt(192), Gt(384), Gt(384), Gt(384), Gt(768), Gt(96), Gt(96), Gt(96), Gt(1152);
	var Jt = s((t, e, n) => {
		var r = n, i = function() {
			"use strict";
			function t(t, r, i, o, s) {
				(function t(n, r, i, o, s) {
					for (; o > i;) {
						if (o - i > 600) {
							var a = o - i + 1, u = r - i + 1, l = Math.log(a), c = .5 * Math.exp(2 * l / 3), h = .5 * Math.sqrt(l * c * (a - c) / a) * (u - a / 2 < 0 ? -1 : 1);
							t(n, r, Math.max(i, Math.floor(r - u * c / a + h)), Math.min(o, Math.floor(r + (a - u) * c / a + h)), s);
						}
						var f = n[r], d = i, g = o;
						for (e(n, i, r), s(n[o], f) > 0 && e(n, i, o); d < g;) {
							for (e(n, d, g), d++, g--; s(n[d], f) < 0;) d++;
							for (; s(n[g], f) > 0;) g--;
						}
						0 === s(n[i], f) ? e(n, i, g) : e(n, ++g, o), g <= r && (i = g + 1), r <= g && (o = g - 1);
					}
				})(t, r, i || 0, o || t.length - 1, s || n);
			}
			function e(t, e, n) {
				var r = t[e];
				t[e] = t[n], t[n] = r;
			}
			function n(t, e) {
				return t < e ? -1 : t > e ? 1 : 0;
			}
			var r = function(t) {
				void 0 === t && (t = 9), this._maxEntries = Math.max(4, t), this._minEntries = Math.max(2, Math.ceil(.4 * this._maxEntries)), this.clear();
			};
			function i(t, e, n) {
				if (!n) return e.indexOf(t);
				for (var r = 0; r < e.length; r++) if (n(t, e[r])) return r;
				return -1;
			}
			function o(t, e) {
				s(t, 0, t.children.length, e, t);
			}
			function s(t, e, n, r, i) {
				i || (i = g(null)), i.minX = 1 / 0, i.minY = 1 / 0, i.maxX = -1 / 0, i.maxY = -1 / 0;
				for (var o = e; o < n; o++) {
					var s = t.children[o];
					a(i, t.leaf ? r(s) : s);
				}
				return i;
			}
			function a(t, e) {
				return t.minX = Math.min(t.minX, e.minX), t.minY = Math.min(t.minY, e.minY), t.maxX = Math.max(t.maxX, e.maxX), t.maxY = Math.max(t.maxY, e.maxY), t;
			}
			function u(t, e) {
				return t.minX - e.minX;
			}
			function l(t, e) {
				return t.minY - e.minY;
			}
			function c(t) {
				return (t.maxX - t.minX) * (t.maxY - t.minY);
			}
			function h(t) {
				return t.maxX - t.minX + (t.maxY - t.minY);
			}
			function f(t, e) {
				return t.minX <= e.minX && t.minY <= e.minY && e.maxX <= t.maxX && e.maxY <= t.maxY;
			}
			function d(t, e) {
				return e.minX <= t.maxX && e.minY <= t.maxY && e.maxX >= t.minX && e.maxY >= t.minY;
			}
			function g(t) {
				return {
					children: t,
					height: 1,
					leaf: !0,
					minX: 1 / 0,
					minY: 1 / 0,
					maxX: -1 / 0,
					maxY: -1 / 0
				};
			}
			function p(e, n, r, i, o) {
				for (var s = [n, r]; s.length;) if (!((r = s.pop()) - (n = s.pop()) <= i)) {
					var a = n + Math.ceil((r - n) / i / 2) * i;
					t(e, a, n, r, o), s.push(n, a, a, r);
				}
			}
			return r.prototype.all = function() {
				return this._all(this.data, []);
			}, r.prototype.search = function(t) {
				var e = this.data, n = [];
				if (!d(t, e)) return n;
				for (var r = this.toBBox, i = []; e;) {
					for (var o = 0; o < e.children.length; o++) {
						var s = e.children[o], a = e.leaf ? r(s) : s;
						d(t, a) && (e.leaf ? n.push(s) : f(t, a) ? this._all(s, n) : i.push(s));
					}
					e = i.pop();
				}
				return n;
			}, r.prototype.collides = function(t) {
				var e = this.data;
				if (!d(t, e)) return !1;
				for (var n = []; e;) {
					for (var r = 0; r < e.children.length; r++) {
						var i = e.children[r], o = e.leaf ? this.toBBox(i) : i;
						if (d(t, o)) {
							if (e.leaf || f(t, o)) return !0;
							n.push(i);
						}
					}
					e = n.pop();
				}
				return !1;
			}, r.prototype.load = function(t) {
				if (!t || !t.length) return this;
				if (t.length < this._minEntries) {
					for (var e = 0; e < t.length; e++) this.insert(t[e]);
					return this;
				}
				var n = this._build(t.slice(), 0, t.length - 1, 0);
				if (this.data.children.length) if (this.data.height === n.height) this._splitRoot(this.data, n);
				else {
					if (this.data.height < n.height) {
						var r = this.data;
						this.data = n, n = r;
					}
					this._insert(n, this.data.height - n.height - 1, !0);
				}
				else this.data = n;
				return this;
			}, r.prototype.insert = function(t) {
				return t && this._insert(t, this.data.height - 1), this;
			}, r.prototype.clear = function() {
				return this.data = g([]), this;
			}, r.prototype.remove = function(t, e) {
				if (!t) return this;
				for (var n, r, o, s = this.data, a = this.toBBox(t), u = [], l = []; s || u.length;) {
					if (s || (s = u.pop(), r = u[u.length - 1], n = l.pop(), o = !0), s.leaf) {
						var c = i(t, s.children, e);
						if (-1 !== c) return s.children.splice(c, 1), u.push(s), this._condense(u), this;
					}
					o || s.leaf || !f(s, a) ? r ? (n++, s = r.children[n], o = !1) : s = null : (u.push(s), l.push(n), n = 0, r = s, s = s.children[0]);
				}
				return this;
			}, r.prototype.toBBox = function(t) {
				return t;
			}, r.prototype.compareMinX = function(t, e) {
				return t.minX - e.minX;
			}, r.prototype.compareMinY = function(t, e) {
				return t.minY - e.minY;
			}, r.prototype.toJSON = function() {
				return this.data;
			}, r.prototype.fromJSON = function(t) {
				return this.data = t, this;
			}, r.prototype._all = function(t, e) {
				for (var n = []; t;) t.leaf ? e.push.apply(e, t.children) : n.push.apply(n, t.children), t = n.pop();
				return e;
			}, r.prototype._build = function(t, e, n, r) {
				var i, s = n - e + 1, a = this._maxEntries;
				if (s <= a) return o(i = g(t.slice(e, n + 1)), this.toBBox), i;
				r || (r = Math.ceil(Math.log(s) / Math.log(a)), a = Math.ceil(s / Math.pow(a, r - 1))), (i = g([])).leaf = !1, i.height = r;
				var u = Math.ceil(s / a), l = u * Math.ceil(Math.sqrt(a));
				p(t, e, n, l, this.compareMinX);
				for (var c = e; c <= n; c += l) {
					var h = Math.min(c + l - 1, n);
					p(t, c, h, u, this.compareMinY);
					for (var f = c; f <= h; f += u) {
						var d = Math.min(f + u - 1, h);
						i.children.push(this._build(t, f, d, r - 1));
					}
				}
				return o(i, this.toBBox), i;
			}, r.prototype._chooseSubtree = function(t, e, n, r) {
				for (; r.push(e), !e.leaf && r.length - 1 !== n;) {
					for (var i = 1 / 0, o = 1 / 0, s = void 0, a = 0; a < e.children.length; a++) {
						var u = e.children[a], l = c(u), h = (f = t, d = u, (Math.max(d.maxX, f.maxX) - Math.min(d.minX, f.minX)) * (Math.max(d.maxY, f.maxY) - Math.min(d.minY, f.minY)) - l);
						h < o ? (o = h, i = l < i ? l : i, s = u) : h === o && l < i && (i = l, s = u);
					}
					e = s || e.children[0];
				}
				var f, d;
				return e;
			}, r.prototype._insert = function(t, e, n) {
				var r = n ? t : this.toBBox(t), i = [], o = this._chooseSubtree(r, this.data, e, i);
				for (o.children.push(t), a(o, r); e >= 0 && i[e].children.length > this._maxEntries;) this._split(i, e), e--;
				this._adjustParentBBoxes(r, i, e);
			}, r.prototype._split = function(t, e) {
				var n = t[e], r = n.children.length, i = this._minEntries;
				this._chooseSplitAxis(n, i, r);
				var s = this._chooseSplitIndex(n, i, r), a = g(n.children.splice(s, n.children.length - s));
				a.height = n.height, a.leaf = n.leaf, o(n, this.toBBox), o(a, this.toBBox), e ? t[e - 1].children.push(a) : this._splitRoot(n, a);
			}, r.prototype._splitRoot = function(t, e) {
				this.data = g([t, e]), this.data.height = t.height + 1, this.data.leaf = !1, o(this.data, this.toBBox);
			}, r.prototype._chooseSplitIndex = function(t, e, n) {
				for (var r, i, o, a, u, l, h, f = 1 / 0, d = 1 / 0, g = e; g <= n - e; g++) {
					var p = s(t, 0, g, this.toBBox), y = s(t, g, n, this.toBBox), v = (i = p, o = y, a = Math.max(i.minX, o.minX), u = Math.max(i.minY, o.minY), l = Math.min(i.maxX, o.maxX), h = Math.min(i.maxY, o.maxY), Math.max(0, l - a) * Math.max(0, h - u)), m = c(p) + c(y);
					v < f ? (f = v, r = g, d = m < d ? m : d) : v === f && m < d && (d = m, r = g);
				}
				return r || n - e;
			}, r.prototype._chooseSplitAxis = function(t, e, n) {
				var r = t.leaf ? this.compareMinX : u, i = t.leaf ? this.compareMinY : l;
				this._allDistMargin(t, e, n, r) < this._allDistMargin(t, e, n, i) && t.children.sort(r);
			}, r.prototype._allDistMargin = function(t, e, n, r) {
				t.children.sort(r);
				for (var i = this.toBBox, o = s(t, 0, e, i), u = s(t, n - e, n, i), l = h(o) + h(u), c = e; c < n - e; c++) {
					var f = t.children[c];
					a(o, t.leaf ? i(f) : f), l += h(o);
				}
				for (var d = n - e - 1; d >= e; d--) {
					var g = t.children[d];
					a(u, t.leaf ? i(g) : g), l += h(u);
				}
				return l;
			}, r.prototype._adjustParentBBoxes = function(t, e, n) {
				for (var r = n; r >= 0; r--) a(e[r], t);
			}, r.prototype._condense = function(t) {
				for (var e = t.length - 1, n = void 0; e >= 0; e--) 0 === t[e].children.length ? e > 0 ? (n = t[e - 1].children).splice(n.indexOf(t[e]), 1) : this.clear() : o(t[e], this.toBBox);
			}, r;
		};
		"object" == typeof t && void 0 !== e ? e.exports = i() : "function" == typeof define && define.amd ? define(i) : (r = r || self).RBush = i();
	}), Kt = l(Jt(), 1);
	function Qt(t) {
		var e;
		if (t.bbox) e = t.bbox;
		else if (Array.isArray(t) && 4 === t.length) e = t;
		else if (Array.isArray(t) && 6 === t.length) e = [
			t[0],
			t[1],
			t[3],
			t[4]
		];
		else if ("Feature" === t.type) e = Mt(t);
		else {
			if ("FeatureCollection" !== t.type) throw new Error("invalid geojson");
			e = Mt(t);
		}
		return {
			minX: e[0],
			minY: e[1],
			maxX: e[2],
			maxY: e[3]
		};
	}
	var te = class {
		constructor(t = 9) {
			this.tree = new Kt.default(t), this.tree.toBBox = Qt;
		}
		insert(t) {
			if ("Feature" !== t.type) throw new Error("invalid feature");
			return t.bbox = t.bbox ? t.bbox : Mt(t), this.tree.insert(t), this;
		}
		load(t) {
			var e = [];
			return Array.isArray(t) ? t.forEach(function(t) {
				if ("Feature" !== t.type) throw new Error("invalid features");
				t.bbox = t.bbox ? t.bbox : Mt(t), e.push(t);
			}) : lt(t, function(t) {
				if ("Feature" !== t.type) throw new Error("invalid features");
				t.bbox = t.bbox ? t.bbox : Mt(t), e.push(t);
			}), this.tree.load(e), this;
		}
		remove(t, e) {
			if ("Feature" !== t.type) throw new Error("invalid feature");
			return t.bbox = t.bbox ? t.bbox : Mt(t), this.tree.remove(t, e), this;
		}
		clear() {
			return this.tree.clear(), this;
		}
		search(t) {
			return w(this.tree.search(Qt(t)));
		}
		collides(t) {
			return this.tree.collides(Qt(t));
		}
		all() {
			return w(this.tree.all());
		}
		toJSON() {
			return this.tree.toJSON();
		}
		fromJSON(t) {
			return this.tree.fromJSON(t), this;
		}
	};
	function ee(t) {
		return new te(t);
	}
	function ne(t, e) {
		if (!z(e = null != e ? e : {})) throw new Error("options is invalid");
		var n = e.precision, r = e.coordinates, i = e.mutate;
		if (n = null == n || isNaN(n) ? 6 : n, r = null == r || isNaN(r) ? 3 : r, !t) throw new Error("<geojson> is required");
		if ("number" != typeof n) throw new Error("<precision> must be a number");
		if ("number" != typeof r) throw new Error("<coordinates> must be a number");
		!1 !== i && void 0 !== i || (t = JSON.parse(JSON.stringify(t)));
		var o = Math.pow(10, n);
		return ot(t, function(t) {
			(function(t, e, n) {
				t.length > n && t.splice(n, t.length);
				for (var r = 0; r < t.length; r++) t[r] = Math.round(t[r] * e) / e;
			})(t, o, r);
		}), t;
	}
	function re(t) {
		if (!t) throw new Error("geojson is required");
		const e = [];
		return gt(t, (t) => {
			(function(t, e) {
				let n = [];
				const r = t.geometry;
				if (null !== r) {
					switch (r.type) {
						case "Polygon":
							n = X(r);
							break;
						case "LineString": n = [X(r)];
					}
					n.forEach((n) => {
						(function(t, e) {
							const n = [];
							return t.reduce((t, r) => {
								const i = x([t, r], e);
								return i.bbox = function(t, e) {
									const n = t[0], r = t[1], i = e[0], o = e[1];
									return [
										n < i ? n : i,
										r < o ? r : o,
										n > i ? n : i,
										r > o ? r : o
									];
								}(t, r), n.push(i), r;
							}), n;
						})(n, t.properties).forEach((t) => {
							t.id = e.length, e.push(t);
						});
					});
				}
			})(t, e);
		}), w(e);
	}
	var ie, oe = a({ default: () => ie });
	function se(t, e) {
		return t < e ? -1 : t > e ? 1 : 0;
	}
	var ae, ue, le, ce = (ae = () => {
		ie = class {
			constructor(t = [], e = se) {
				if (this.data = t, this.length = this.data.length, this.compare = e, this.length > 0) for (let n = (this.length >> 1) - 1; n >= 0; n--) this._down(n);
			}
			push(t) {
				this.data.push(t), this.length++, this._up(this.length - 1);
			}
			pop() {
				if (0 === this.length) return;
				const t = this.data[0], e = this.data.pop();
				return this.length--, this.length > 0 && (this.data[0] = e, this._down(0)), t;
			}
			peek() {
				return this.data[0];
			}
			_up(t) {
				const { data: e, compare: n } = this, r = e[t];
				for (; t > 0;) {
					const i = t - 1 >> 1, o = e[i];
					if (n(r, o) >= 0) break;
					e[t] = o, t = i;
				}
				e[t] = r;
			}
			_down(t) {
				const { data: e, compare: n } = this, r = this.length >> 1, i = e[t];
				for (; t < r;) {
					let r = 1 + (t << 1), o = e[r];
					const s = r + 1;
					if (s < this.length && n(e[s], o) < 0 && (r = s, o = e[s]), n(o, i) >= 0) break;
					e[t] = o, t = r;
				}
				e[t] = i;
			}
		};
	}, () => {
		if (le) throw le[0];
		try {
			return ae && (ue = ae(ae = 0)), ue;
		} catch (t) {
			throw le = [t], t;
		}
	});
	ce();
	const he = 134217729;
	function fe(t, e, n, r, i) {
		let o, s, a, u, l = e[0], c = r[0], h = 0, f = 0;
		c > l == c > -l ? (o = l, l = e[++h]) : (o = c, c = r[++f]);
		let d = 0;
		if (h < t && f < n) for (c > l == c > -l ? (s = l + o, a = o - (s - l), l = e[++h]) : (s = c + o, a = o - (s - c), c = r[++f]), o = s, 0 !== a && (i[d++] = a); h < t && f < n;) c > l == c > -l ? (s = o + l, u = s - o, a = o - (s - u) + (l - u), l = e[++h]) : (s = o + c, u = s - o, a = o - (s - u) + (c - u), c = r[++f]), o = s, 0 !== a && (i[d++] = a);
		for (; h < t;) s = o + l, u = s - o, a = o - (s - u) + (l - u), l = e[++h], o = s, 0 !== a && (i[d++] = a);
		for (; f < n;) s = o + c, u = s - o, a = o - (s - u) + (c - u), c = r[++f], o = s, 0 !== a && (i[d++] = a);
		return 0 === o && 0 !== d || (i[d++] = o), d;
	}
	function de(t) {
		return new Float64Array(t);
	}
	const ge = de(4), pe = de(8), ye = de(12), ve = de(16), me = de(4);
	function _e(t, e, n, r, i, o) {
		const s = (e - o) * (n - i), a = (t - i) * (r - o), u = s - a;
		if (0 === s || 0 === a || s > 0 != a > 0) return u;
		const l = Math.abs(s + a);
		return Math.abs(u) >= 33306690738754716e-32 * l ? u : -function(t, e, n, r, i, o, s) {
			let a, u, l, c, h, f, d, g, p, y, v, m, _, x, E, w, b, k;
			const I = t - i, N = n - i, M = e - o, S = r - o;
			x = I * S, f = he * I, d = f - (f - I), g = I - d, f = he * S, p = f - (f - S), y = S - p, E = g * y - (x - d * p - g * p - d * y), w = M * N, f = he * M, d = f - (f - M), g = M - d, f = he * N, p = f - (f - N), y = N - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, ge[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, ge[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, ge[2] = m - (k - h) + (v - h), ge[3] = k;
			let L = function(t, e) {
				let n = e[0];
				for (let r = 1; r < 4; r++) n += e[r];
				return n;
			}(0, ge), P = 22204460492503146e-32 * s;
			if (L >= P || -L >= P) return L;
			if (h = t - I, a = t - (I + h) + (h - i), h = n - N, l = n - (N + h) + (h - i), h = e - M, u = e - (M + h) + (h - o), h = r - S, c = r - (S + h) + (h - o), 0 === a && 0 === u && 0 === l && 0 === c) return L;
			if (P = 11093356479670487e-47 * s + 33306690738754706e-32 * Math.abs(L), L += I * c + S * a - (M * l + N * u), L >= P || -L >= P) return L;
			x = a * S, f = he * a, d = f - (f - a), g = a - d, f = he * S, p = f - (f - S), y = S - p, E = g * y - (x - d * p - g * p - d * y), w = u * N, f = he * u, d = f - (f - u), g = u - d, f = he * N, p = f - (f - N), y = N - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, me[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, me[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, me[2] = m - (k - h) + (v - h), me[3] = k;
			const O = fe(4, ge, 4, me, pe);
			x = I * c, f = he * I, d = f - (f - I), g = I - d, f = he * c, p = f - (f - c), y = c - p, E = g * y - (x - d * p - g * p - d * y), w = M * l, f = he * M, d = f - (f - M), g = M - d, f = he * l, p = f - (f - l), y = l - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, me[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, me[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, me[2] = m - (k - h) + (v - h), me[3] = k;
			const T = fe(O, pe, 4, me, ye);
			x = a * c, f = he * a, d = f - (f - a), g = a - d, f = he * c, p = f - (f - c), y = c - p, E = g * y - (x - d * p - g * p - d * y), w = u * l, f = he * u, d = f - (f - u), g = u - d, f = he * l, p = f - (f - l), y = l - p, b = g * y - (w - d * p - g * p - d * y), v = E - b, h = E - v, me[0] = E - (v + h) + (h - b), m = x + v, h = m - x, _ = x - (m - h) + (v - h), v = _ - w, h = _ - v, me[1] = _ - (v + h) + (h - w), k = m + v, h = k - m, me[2] = m - (k - h) + (v - h), me[3] = k;
			const C = fe(T, ye, 4, me, ve);
			return ve[C - 1];
		}(t, e, n, r, i, o, l);
	}
	function xe(t, e) {
		return t.p.x > e.p.x ? 1 : t.p.x < e.p.x ? -1 : t.p.x !== e.p.x || t.featureId === e.featureId && t.ringId === e.ringId || !t.isLeftEndpoint || e.isLeftEndpoint ? t.p.y !== e.p.y ? t.p.y > e.p.y ? 1 : -1 : 1 : -1;
	}
	function Ee(t, e) {
		return t.rightSweepEvent.p.x > e.rightSweepEvent.p.x ? 1 : t.rightSweepEvent.p.x < e.rightSweepEvent.p.x ? -1 : t.rightSweepEvent.p.y !== e.rightSweepEvent.p.y ? t.rightSweepEvent.p.y < e.rightSweepEvent.p.y ? 1 : -1 : 1;
	}
	de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(8), de(8), de(8), de(4), de(8), de(8), de(8), de(12), de(192), de(192), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(8), de(8), de(8), de(8), de(8), de(8), de(8), de(8), de(8), de(4), de(4), de(4), de(8), de(16), de(16), de(16), de(32), de(32), de(48), de(64), de(1152), de(1152), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(4), de(24), de(24), de(24), de(24), de(24), de(24), de(24), de(24), de(24), de(24), de(1152), de(1152), de(1152), de(1152), de(1152), de(2304), de(2304), de(3456), de(5760), de(8), de(8), de(8), de(16), de(24), de(48), de(48), de(96), de(192), de(384), de(384), de(384), de(768), de(96), de(96), de(96), de(1152);
	var we = 0, be = 0, ke = 0;
	function Ie(t, e) {
		const n = "Feature" === t.type ? t.geometry : t;
		let r = n.coordinates;
		"Polygon" !== n.type && "MultiLineString" !== n.type || (r = [r]), "LineString" === n.type && (r = [[r]]);
		for (let i = 0; i < r.length; i++) for (let t = 0; t < r[i].length; t++) {
			let n = r[i][t][0], o = null;
			be += 1;
			for (let s = 0; s < r[i][t].length - 1; s++) {
				o = r[i][t][s + 1];
				const a = new Ne(n, we, be, ke), u = new Ne(o, we, be, ke + 1);
				a.otherEvent = u, u.otherEvent = a, xe(a, u) > 0 ? (u.isLeftEndpoint = !0, a.isLeftEndpoint = !1) : (a.isLeftEndpoint = !0, u.isLeftEndpoint = !1), e.push(a), e.push(u), n = o, ke += 1;
			}
		}
		we += 1;
	}
	var Ne = class {
		constructor(t, e, n, r) {
			this.p = {
				x: t[0],
				y: t[1]
			}, this.featureId = e, this.ringId = n, this.eventId = r, this.otherEvent = null, this.isLeftEndpoint = null;
		}
		isSamePoint(t) {
			return this.p.x === t.p.x && this.p.y === t.p.y;
		}
		asNewXY() {
			return [this.p.x, this.p.y];
		}
	}, Me = class {
		constructor(t) {
			this.leftSweepEvent = t, this.rightSweepEvent = t.otherEvent;
		}
	};
	function Se(t, e) {
		if (null === t || null === e) return !1;
		const n = t.leftSweepEvent.p.x, r = t.leftSweepEvent.p.y, i = t.rightSweepEvent.p.x, o = t.rightSweepEvent.p.y, s = e.leftSweepEvent.p.x, a = e.leftSweepEvent.p.y, u = e.rightSweepEvent.p.x, l = e.rightSweepEvent.p.y, c = _e(n, r, i, o, s, a), h = _e(n, r, i, o, u, l);
		if (c > 0 && h > 0) return !1;
		if (c < 0 && h < 0) return !1;
		if (t.leftSweepEvent.ringId === e.leftSweepEvent.ringId) {
			if (t.rightSweepEvent.isSamePoint(e.leftSweepEvent) || t.rightSweepEvent.isSamePoint(e.rightSweepEvent) || t.leftSweepEvent.isSamePoint(e.leftSweepEvent) || t.leftSweepEvent.isSamePoint(e.rightSweepEvent)) return !1;
		} else {
			if (t.rightSweepEvent.isSamePoint(e.leftSweepEvent)) return e.leftSweepEvent.asNewXY();
			if (t.rightSweepEvent.isSamePoint(e.rightSweepEvent)) return e.rightSweepEvent.asNewXY();
			if (t.leftSweepEvent.isSamePoint(e.leftSweepEvent)) return e.leftSweepEvent.asNewXY();
			if (t.leftSweepEvent.isSamePoint(e.rightSweepEvent)) return e.rightSweepEvent.asNewXY();
		}
		const f = (l - a) * (i - n) - (u - s) * (o - r);
		if (0 === f) return !1;
		const d = ((u - s) * (r - a) - (l - a) * (n - s)) / f, g = ((i - n) * (r - a) - (o - r) * (n - s)) / f;
		return d >= 0 && d <= 1 && g >= 0 && g <= 1 && [n + d * (i - n), r + d * (o - r)];
	}
	function Le(t, e, n = {}) {
		const { removeDuplicates: r = !0, ignoreSelfIntersections: i = !0 } = n;
		let o = [];
		"FeatureCollection" === t.type ? o = o.concat(t.features) : "Feature" === t.type ? o.push(t) : "LineString" !== t.type && "Polygon" !== t.type && "MultiLineString" !== t.type && "MultiPolygon" !== t.type || o.push(g(t)), "FeatureCollection" === e.type ? o = o.concat(e.features) : "Feature" === e.type ? o.push(e) : "LineString" !== e.type && "Polygon" !== e.type && "MultiLineString" !== e.type && "MultiPolygon" !== e.type || o.push(g(e));
		const s = function(t, e) {
			const n = new ie([], xe);
			return function(t, e) {
				if ("FeatureCollection" === t.type) {
					const n = t.features;
					for (let t = 0; t < n.length; t++) Ie(n[t], e);
				} else Ie(t, e);
			}(t, n), function(t, e = !1) {
				const n = [], r = new ie([], Ee);
				for (; t.length;) {
					const i = t.pop();
					if (i.isLeftEndpoint) {
						const t = new Me(i);
						for (let o = 0; o < r.data.length; o++) {
							const s = r.data[o];
							if (e && s.leftSweepEvent.featureId === i.featureId) continue;
							const a = Se(t, s);
							!1 !== a && n.push(a);
						}
						r.push(t);
					} else !1 === i.isLeftEndpoint && r.pop();
				}
				return n;
			}(n, e);
		}(w(o), i);
		let a = [];
		if (r) {
			const t = {};
			s.forEach((e) => {
				const n = e.join(",");
				t[n] || (t[n] = !0, a.push(e));
			});
		} else a = s;
		return w(a.map((t) => y(t)));
	}
	var Pe = Object.defineProperty, Oe = Object.defineProperties, Te = Object.getOwnPropertyDescriptors, Ce = Object.getOwnPropertySymbols, Re = Object.prototype.hasOwnProperty, Ae = Object.prototype.propertyIsEnumerable, De = (t, e, n) => e in t ? Pe(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n, Fe = (t, e) => {
		for (var n in e || (e = {})) Re.call(e, n) && De(t, n, e[n]);
		if (Ce) for (var n of Ce(e)) Ae.call(e, n) && De(t, n, e[n]);
		return t;
	}, ze = (t, e) => Oe(t, Te(e));
	function qe(t, e, n = {}) {
		if (!t || !e) throw new Error("lines and inputPoint are required arguments");
		const r = j(e);
		let i = y([1 / 0, 1 / 0], {
			lineStringIndex: -1,
			segmentIndex: -1,
			totalDistance: -1,
			lineDistance: -1,
			segmentDistance: -1,
			pointDistance: 1 / 0,
			multiFeatureIndex: -1,
			index: -1,
			location: -1,
			dist: 1 / 0
		}), o = 0, s = 0, a = -1;
		return gt(t, function(t, u, l) {
			a !== l && (a = l, s = 0);
			const c = X(t);
			for (let a = 0; a < c.length - 1; a++) {
				const t = y(c[a]), u = j(t), h = y(c[a + 1]), f = j(h), d = Q(t, h, n);
				let g, p;
				f[0] === r[0] && f[1] === r[1] ? [g, p] = [f, !0] : u[0] === r[0] && u[1] === r[1] ? [g, p] = [u, !1] : [g, p] = Ue(u, f, r);
				const v = Q(e, g, n);
				if (v < i.properties.pointDistance) {
					const e = Q(t, g, n);
					i = y(g, {
						lineStringIndex: l,
						segmentIndex: p ? a + 1 : a,
						totalDistance: o + e,
						lineDistance: s + e,
						segmentDistance: e,
						pointDistance: v,
						multiFeatureIndex: -1,
						index: -1,
						location: -1,
						dist: 1 / 0
					}), i.properties = ze(Fe({}, i.properties), {
						multiFeatureIndex: i.properties.lineStringIndex,
						index: i.properties.segmentIndex,
						location: i.properties.totalDistance,
						dist: i.properties.pointDistance
					});
				}
				o += d, s += d;
			}
		}), i;
	}
	function Ge(t, e) {
		const [n, r, i] = t, [o, s, a] = e;
		return n * o + r * s + i * a;
	}
	function Be(t, e) {
		const [n, r, i] = t, [o, s, a] = e;
		return [
			r * a - i * s,
			i * o - n * a,
			n * s - r * o
		];
	}
	function Ye(t) {
		const e = function(t) {
			return Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2) + Math.pow(t[2], 2));
		}(t);
		return [
			t[0] / e,
			t[1] / e,
			t[2] / e
		];
	}
	function je(t) {
		const e = R(t[1]), n = R(t[0]);
		return [
			Math.cos(e) * Math.cos(n),
			Math.cos(e) * Math.sin(n),
			Math.sin(e)
		];
	}
	function Xe(t) {
		const [e, n, r] = t, i = C(Math.asin(Math.min(Math.max(r, -1), 1)));
		return [C(Math.atan2(n, e)), i];
	}
	function Ue(t, e, n) {
		const r = je(t), i = je(e), o = je(n), s = Be(r, i);
		if (0 === s[0] && 0 === s[1] && 0 === s[2]) return Ge(r, i) > 0 ? [[...e], !0] : [[...n], !1];
		const a = Be(s, o);
		if (0 === a[0] && 0 === a[1] && 0 === a[2]) return [[...e], !0];
		const u = Ye(Be(a, s)), l = [
			-u[0],
			-u[1],
			-u[2]
		], c = Ge(o, u) > Ge(o, l) ? u : l, h = Ye(s), f = Ge(Be(r, c), h), d = Ge(Be(c, i), h);
		return f >= 0 && d >= 0 ? [Xe(c), !1] : Ge(r, o) > Ge(i, o) ? [[...t], !1] : [[...e], !0];
	}
	function Ve(t, e) {
		if (!t) throw new Error("line is required");
		if (!e) throw new Error("splitter is required");
		const n = $(t), r = $(e);
		if ("LineString" !== n) throw new Error("line must be LineString");
		if ("FeatureCollection" === r) throw new Error("splitter cannot be a FeatureCollection");
		if ("GeometryCollection" === r) throw new Error("splitter cannot be a GeometryCollection");
		var i = ne(e, { precision: 7 });
		switch ("Feature" !== t.type && (t = g(t)), r) {
			case "Point": return Ze(t, i);
			case "MultiPoint": return He(t, i);
			case "LineString":
			case "MultiLineString":
			case "Polygon":
			case "MultiPolygon": return He(t, Le(t, i, { ignoreSelfIntersections: !0 }));
		}
	}
	function He(t, e) {
		var n = [], r = ee();
		return gt(e, function(e) {
			if (n.forEach(function(t, e) {
				t.id = e;
			}), n.length) {
				var i = r.search(e);
				if (i.features.length) {
					var o = We(e, i);
					n = n.filter(function(t) {
						return t.id !== o.id;
					}), r.remove(o), lt(Ze(o, e), function(t) {
						n.push(t), r.insert(t);
					});
				}
			} else n = Ze(t, e).features, r.load(w(n));
		}), w(n);
	}
	function Ze(t, e) {
		var n = [], r = X(t)[0], i = X(t)[t.geometry.coordinates.length - 1];
		if ($e(r, j(e)) || $e(i, j(e))) return w([t]);
		var o = ee(), s = re(t);
		o.load(s);
		var a = o.search(e);
		if (!a.features.length) return w([t]);
		var u = We(e, a), l = ct(s, function(t, r, i) {
			var o = X(r)[1], s = j(e);
			return i === u.id ? (t.push(s), n.push(x(t)), $e(s, o) ? [s] : [s, o]) : (t.push(o), t);
		}, [r]);
		return l.length > 1 && n.push(x(l)), w(n);
	}
	function We(t, e) {
		if (!e.features.length) throw new Error("lines must contain features");
		if (1 === e.features.length) return e.features[0];
		var n, r = 1 / 0;
		return lt(e, function(e) {
			var i = qe(e, t).properties.pointDistance;
			i < r && (n = e, r = i);
		}), n;
	}
	function $e(t, e) {
		return t[0] === e[0] && t[1] === e[1];
	}
	function Je(t, e) {
		const n = W(t), r = W(e), i = n.type, o = r.type, s = n.coordinates, a = r.coordinates;
		switch (i) {
			case "Point":
				if ("Point" === o) return an(s, a);
				throw new Error("feature2 " + o + " geometry not supported");
			case "MultiPoint": switch (o) {
				case "Point": return function(t, e) {
					let n, r = !1;
					for (n = 0; n < t.coordinates.length; n++) if (an(t.coordinates[n], e.coordinates)) {
						r = !0;
						break;
					}
					return r;
				}(n, r);
				case "MultiPoint": return function(t, e) {
					for (const n of e.coordinates) {
						let e = !1;
						for (const r of t.coordinates) if (an(n, r)) {
							e = !0;
							break;
						}
						if (!e) return !1;
					}
					return !0;
				}(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "LineString": switch (o) {
				case "Point": return Wt(r, n, { ignoreEndVertices: !0 });
				case "LineString": return function(t, e) {
					let n = !1;
					const r = e.coordinates;
					for (let i = 0; i < r.length; i++) {
						const e = r[i];
						if (!Wt(e, t)) return !1;
						n || (Wt(e, t, { ignoreEndVertices: !0 }) || i > 0 && Wt([(r[i - 1][0] + e[0]) / 2, (r[i - 1][1] + e[1]) / 2], t, { ignoreEndVertices: !0 })) && (n = !0);
					}
					return n;
				}(n, r);
				case "MultiPoint": return function(t, e) {
					let n = !1;
					for (const r of e.coordinates) {
						if (!Wt(r, t)) return !1;
						!n && Wt(r, t, { ignoreEndVertices: !0 }) && (n = !0);
					}
					return n;
				}(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "Polygon": switch (o) {
				case "Point": return Zt(r, n, { ignoreBoundary: !0 });
				case "LineString": return Qe(n, r);
				case "Polygon": return en(n, r);
				case "MultiPoint": return function(t, e) {
					let n = !1;
					for (const r of e.coordinates) {
						if (!Zt(r, t)) return !1;
						n || (n = Zt(r, t, { ignoreBoundary: !0 }));
					}
					return n;
				}(n, r);
				case "MultiPolygon": return function(t, e) {
					return e.coordinates.every((e) => en(t, {
						type: "Polygon",
						coordinates: e
					}));
				}(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "MultiPolygon": switch (o) {
				case "Point": return function(t, e) {
					return Zt(e, t, { ignoreBoundary: !0 });
				}(n, r);
				case "MultiPoint": return function(t, e) {
					let n = !1;
					for (const r of e.coordinates) {
						if (!Zt(r, t)) return !1;
						n || (n = Zt(r, t, { ignoreBoundary: !0 }));
					}
					return n;
				}(n, r);
				case "LineString": return function(t, e) {
					return t.coordinates.some((t) => Qe({
						type: "Polygon",
						coordinates: t
					}, e));
				}(n, r);
				case "MultiLineString": return function(t, e) {
					let n = !1;
					for (const r of e.coordinates) {
						const e = {
							type: "LineString",
							coordinates: r
						};
						let i = "outside";
						for (const n of t.coordinates) {
							const t = tn({
								type: "Polygon",
								coordinates: n
							}, e);
							if ("interior" === t) {
								i = t;
								break;
							}
							"boundary" === t && (i = t);
						}
						if ("outside" === i) return !1;
						"interior" === i && (n = !0);
					}
					return n;
				}(n, r);
				case "Polygon": return function(t, e) {
					const n = Mt(e);
					return t.coordinates.some((t) => en({
						type: "Polygon",
						coordinates: t
					}, e, n));
				}(n, r);
				case "MultiPolygon": return function(t, e) {
					for (const n of e.coordinates) {
						const e = {
							type: "Polygon",
							coordinates: n
						}, r = Mt(e);
						if (!t.coordinates.some((t) => en({
							type: "Polygon",
							coordinates: t
						}, e, r))) return !1;
					}
					return !0;
				}(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			default: throw new Error("feature1 " + i + " geometry not supported");
		}
	}
	function Ke(t, e) {
		const n = t.coordinates, r = [];
		for (let i = 0; i < n.length - 1; i++) {
			const t = x([n[i], n[i + 1]]), o = Ve(t, g(e));
			0 === o.features.length ? r.push(t) : r.push(...o.features);
		}
		return w(r);
	}
	function Qe(t, e) {
		return "interior" === tn(t, e);
	}
	function tn(t, e) {
		if (!sn(Mt(t), Mt(e))) return "outside";
		for (const i of e.coordinates) if (!Zt(i, t)) return "outside";
		let n = !1;
		const r = Ke(e, t);
		for (const i of r.features) {
			const e = un(i.geometry.coordinates[0], i.geometry.coordinates[1]);
			if (!Zt(e, t)) return "outside";
			!n && Zt(e, t, { ignoreBoundary: !0 }) && (n = !0);
		}
		return n ? "interior" : "boundary";
	}
	function en(t, e, n) {
		if ("Feature" === t.type && null === t.geometry) return !1;
		if ("Feature" === e.type && null === e.geometry) return !1;
		if (!sn(Mt(t), null != n ? n : Mt(e))) return !1;
		const r = W(t), i = W(e).coordinates;
		for (const o of i) {
			for (const n of o) if (!Zt(n, t)) return !1;
			const e = Ke({
				type: "LineString",
				coordinates: o
			}, r);
			for (const n of e.features) {
				const e = un(n.geometry.coordinates[0], n.geometry.coordinates[1]);
				if (!Zt(e, t) && !on(e, r)) return !1;
			}
		}
		return !0;
	}
	var nn = 1e-6;
	function rn(t, e, n) {
		const r = n[0] - e[0], i = n[1] - e[1], o = r * r + i * i;
		let s = 0;
		o > 0 && (s = ((t[0] - e[0]) * r + (t[1] - e[1]) * i) / o, s = Math.max(0, Math.min(1, s)));
		const a = e[0] + s * r, u = e[1] + s * i, l = t[0] - a, c = t[1] - u;
		return Math.sqrt(l * l + c * c);
	}
	function on(t, e) {
		return e.coordinates.some((e) => {
			for (let n = 0; n < e.length - 1; n++) if (rn(t, e[n], e[n + 1]) <= nn) return !0;
			return !1;
		});
	}
	function sn(t, e) {
		return !(t[0] > e[0] || t[2] < e[2] || t[1] > e[1] || t[3] < e[3]);
	}
	function an(t, e) {
		return t[0] === e[0] && t[1] === e[1];
	}
	function un(t, e) {
		return [(t[0] + e[0]) / 2, (t[1] + e[1]) / 2];
	}
	function ln(t, e = {}) {
		const n = W(t);
		switch (e.properties || "Feature" !== t.type || (e.properties = t.properties), n.type) {
			case "Polygon": return function(t, e = {}) {
				return cn(W(t).coordinates, e.properties ? e.properties : "Feature" === t.type ? t.properties : {});
			}(n, e);
			case "MultiPolygon": return function(t, e = {}) {
				const n = W(t).coordinates, r = e.properties ? e.properties : "Feature" === t.type ? t.properties : {}, i = [];
				return n.forEach((t) => {
					i.push(cn(t, r));
				}), w(i);
			}(n, e);
			default: throw new Error("invalid poly");
		}
	}
	function cn(t, e) {
		return t.length > 1 ? b(t, e) : x(t[0], e);
	}
	var hn = Object.defineProperty, fn = (t, e) => hn(t, "name", {
		value: e,
		configurable: !0
	}), dn = class {
		constructor(t) {
			var e, n, r;
			this.direction = !1, this.compareProperties = !0, this.precision = 10 ** -(null != (e = null == t ? void 0 : t.precision) ? e : 17), this.direction = null != (n = null == t ? void 0 : t.direction) && n, this.compareProperties = null == (r = null == t ? void 0 : t.compareProperties) || r;
		}
		compare(t, e) {
			if (t.type !== e.type) return !1;
			if (!pn(t, e)) return !1;
			switch (t.type) {
				case "Point": return this.compareCoord(t.coordinates, e.coordinates);
				case "LineString": return this.compareLine(t.coordinates, e.coordinates);
				case "Polygon": return this.comparePolygon(t, e);
				case "GeometryCollection": return this.compareGeometryCollection(t, e);
				case "Feature": return this.compareFeature(t, e);
				case "FeatureCollection": return this.compareFeatureCollection(t, e);
				default: if (t.type.startsWith("Multi")) {
					const n = yn(t), r = yn(e);
					return n.every((t) => r.some((e) => this.compare(t, e)));
				}
			}
			return !1;
		}
		compareCoord(t, e) {
			return t.length === e.length && t.every((t, n) => Math.abs(t - e[n]) < this.precision);
		}
		compareLine(t, e, n = 0, r = !1) {
			if (!pn(t, e)) return !1;
			const i = t;
			let o = e;
			if (r && !this.compareCoord(i[0], o[0])) {
				const t = this.fixStartIndex(o, i);
				if (!t) return !1;
				o = t;
			}
			const s = this.compareCoord(i[n], o[n]);
			return this.direction || s ? this.comparePath(i, o) : !!this.compareCoord(i[n], o[o.length - (1 + n)]) && this.comparePath(i.slice().reverse(), o);
		}
		fixStartIndex(t, e) {
			let n, r = -1;
			for (let i = 0; i < t.length; i++) if (this.compareCoord(t[i], e[0])) {
				r = i;
				break;
			}
			return r >= 0 && (n = [].concat(t.slice(r, t.length), t.slice(1, r + 1))), n;
		}
		comparePath(t, e) {
			return t.every((t, n) => this.compareCoord(t, e[n]));
		}
		comparePolygon(t, e) {
			if (this.compareLine(t.coordinates[0], e.coordinates[0], 1, !0)) {
				const n = t.coordinates.slice(1, t.coordinates.length), r = e.coordinates.slice(1, e.coordinates.length);
				return n.every((t) => r.some((e) => this.compareLine(t, e, 1, !0)));
			}
			return !1;
		}
		compareGeometryCollection(t, e) {
			return pn(t.geometries, e.geometries) && this.compareBBox(t, e) && t.geometries.every((t, n) => this.compare(t, e.geometries[n]));
		}
		compareFeature(t, e) {
			return t.id === e.id && (!this.compareProperties || mn(t.properties, e.properties)) && this.compareBBox(t, e) && this.compare(t.geometry, e.geometry);
		}
		compareFeatureCollection(t, e) {
			return pn(t.features, e.features) && this.compareBBox(t, e) && t.features.every((t, n) => this.compare(t, e.features[n]));
		}
		compareBBox(t, e) {
			return Boolean(!t.bbox && !e.bbox) || !(!t.bbox || !e.bbox) && this.compareCoord(t.bbox, e.bbox);
		}
	};
	fn(dn, "GeojsonEquality");
	var gn = dn;
	function pn(t, e) {
		return t.coordinates ? t.coordinates.length === e.coordinates.length : t.length === e.length;
	}
	function yn(t) {
		return t.coordinates.map((e) => ({
			type: t.type.replace("Multi", ""),
			coordinates: e
		}));
	}
	function vn(t, e, n) {
		return new gn(n).compare(t, e);
	}
	function mn(t, e) {
		if (null === t && null === e) return !0;
		if (null === t || null === e) return !1;
		const n = Object.keys(t), r = Object.keys(e);
		if (n.length !== r.length) return !1;
		for (var i of n) {
			const n = t[i], r = e[i], o = _n(n) && _n(r);
			if (o && !mn(n, r) || !o && n !== r) return !1;
		}
		return !0;
	}
	fn(pn, "sameLength"), fn(yn, "explode"), fn(vn, "geojsonEquality"), fn(mn, "equal");
	var _n = fn((t) => null != t && "object" == typeof t, "isObject");
	function xn(t, e = {}) {
		var n = "object" == typeof e ? e.mutate : e;
		if (!t) throw new Error("geojson is required");
		var r = $(t), i = [];
		switch (r) {
			case "LineString":
				i = En(t, r);
				break;
			case "MultiLineString":
			case "Polygon":
				X(t).forEach(function(t) {
					i.push(En(t, r));
				});
				break;
			case "MultiPolygon":
				X(t).forEach(function(t) {
					var e = [];
					t.forEach(function(t) {
						e.push(En(t, r));
					}), i.push(e);
				});
				break;
			case "Point": return t;
			case "MultiPoint":
				var o = {};
				X(t).forEach(function(t) {
					var e = t.join("-");
					Object.prototype.hasOwnProperty.call(o, e) || (i.push(t), o[e] = !0);
				});
				break;
			default: throw new Error(r + " geometry not supported");
		}
		return t.coordinates ? !0 === n ? (t.coordinates = i, t) : {
			type: r,
			coordinates: i
		} : !0 === n ? (t.geometry.coordinates = i, t) : g({
			type: r,
			coordinates: i
		}, t.properties, {
			bbox: t.bbox,
			id: t.id
		});
	}
	function En(t, e) {
		const n = X(t);
		if (2 === n.length && !wn(n[0], n[1])) return n;
		const r = [];
		let i = 0, o = 1, s = 2;
		for (r.push(n[i]); s < n.length;) Wt(n[o], x([n[i], n[s]])) ? o = s : (r.push(n[o]), i = o, o++, s = o), s++;
		if (r.push(n[o]), "Polygon" === e || "MultiPolygon" === e) {
			if (Wt(r[0], x([r[1], r[r.length - 2]])) && (r.shift(), r.pop(), r.push(r[0])), r.length < 4) throw new Error("invalid polygon, fewer than 4 points");
			if (!wn(r[0], r[r.length - 1])) throw new Error("invalid polygon, first and last points not equal");
		}
		return r;
	}
	function wn(t, e) {
		return t[0] === e[0] && t[1] === e[1];
	}
	function bn(t, e, n = {}) {
		let r = n.precision;
		if (r = null == r || isNaN(r) ? 6 : r, "number" != typeof r || !(r >= 0)) throw new Error("precision must be a positive number");
		return W(t).type === W(e).type && vn(xn(t), xn(e), { precision: r });
	}
	function kn(t, e) {
		var n = W(t), r = W(e), i = n.type, o = r.type;
		switch (i) {
			case "MultiPoint": switch (o) {
				case "LineString": return In(n, r);
				case "Polygon": return Mn(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "LineString": switch (o) {
				case "MultiPoint": return In(r, n);
				case "LineString": return function(t, e) {
					const n = Le(t, e);
					if (0 === n.features.length) return !1;
					for (const r of n.features) if (!(bn(r, y(t.coordinates[0])) || bn(r, y(t.coordinates[t.coordinates.length - 1])) || bn(r, y(e.coordinates[0])) || bn(r, y(e.coordinates[e.coordinates.length - 1])))) return !0;
					return !1;
				}(n, r);
				case "Polygon": return Nn(n, r);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "Polygon": switch (o) {
				case "MultiPoint": return Mn(r, n);
				case "LineString": return Nn(r, n);
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			default: throw new Error("feature1 " + i + " geometry not supported");
		}
	}
	function In(t, e) {
		for (var n = !1, r = !1, i = t.coordinates.length, o = 0; o < i && (!n || !r); o++) {
			for (var s = !1, a = 0; a < e.coordinates.length - 1; a++) {
				var u = !0;
				if (0 !== a && a !== e.coordinates.length - 2 || (u = !1), Sn(e.coordinates[a], e.coordinates[a + 1], t.coordinates[o], u)) {
					s = !0;
					break;
				}
			}
			s ? n = !0 : r = !0;
		}
		return n && r;
	}
	function Nn(t, e) {
		return Le(t, ln(e)).features.length > 0;
	}
	function Mn(t, e) {
		var n = !1, r = !1, i = t.coordinates.length;
		for (let o = 0; o < i && (!n || !r); o++) Zt(y(t.coordinates[o]), e) ? n = !0 : r = !0;
		return r && n;
	}
	function Sn(t, e, n, r) {
		var i = n[0] - t[0], o = n[1] - t[1], s = e[0] - t[0], a = e[1] - t[1];
		return i * a - o * s === 0 && (r ? Math.abs(s) >= Math.abs(a) ? s > 0 ? t[0] <= n[0] && n[0] <= e[0] : e[0] <= n[0] && n[0] <= t[0] : a > 0 ? t[1] <= n[1] && n[1] <= e[1] : e[1] <= n[1] && n[1] <= t[1] : Math.abs(s) >= Math.abs(a) ? s > 0 ? t[0] < n[0] && n[0] < e[0] : e[0] < n[0] && n[0] < t[0] : a > 0 ? t[1] < n[1] && n[1] < e[1] : e[1] < n[1] && n[1] < t[1]);
	}
	function Ln(t, e, { ignoreSelfIntersections: n = !0 } = { ignoreSelfIntersections: !0 }) {
		let r = !0;
		return gt(t, (t) => {
			gt(e, (e) => {
				if (!1 === r) return !1;
				r = function(t, e, n) {
					switch (t.type) {
						case "Point":
							switch (e.type) {
								case "Point": return r = t.coordinates, i = e.coordinates, !(r[0] === i[0] && r[1] === i[1]);
								case "LineString": return !Pn(e, t);
								case "Polygon": return !Zt(t, e);
							}
							break;
						case "LineString":
							switch (e.type) {
								case "Point": return !Pn(t, e);
								case "LineString": return !function(t, e, n) {
									if (Le(t, e, { ignoreSelfIntersections: n }).features.length > 0) return !0;
									for (const r of t.coordinates) if (Pn(e, {
										type: "Point",
										coordinates: r
									})) return !0;
									for (const r of e.coordinates) if (Pn(t, {
										type: "Point",
										coordinates: r
									})) return !0;
									return !1;
								}(t, e, n);
								case "Polygon": return !On(e, t, n);
							}
							break;
						case "Polygon": switch (e.type) {
							case "Point": return !Zt(e, t);
							case "LineString": return !On(t, e, n);
							case "Polygon": return !function(t, e, n) {
								for (const r of t.coordinates[0]) if (Zt(r, e)) return !0;
								for (const r of e.coordinates[0]) if (Zt(r, t)) return !0;
								return Le(ln(t), ln(e), { ignoreSelfIntersections: n }).features.length > 0;
							}(e, t, n);
						}
					}
					var r, i;
					return !1;
				}(t.geometry, e.geometry, n);
			});
		}), r;
	}
	function Pn(t, e) {
		for (let n = 0; n < t.coordinates.length - 1; n++) if (Tn(t.coordinates[n], t.coordinates[n + 1], e.coordinates)) return !0;
		return !1;
	}
	function On(t, e, n) {
		for (const r of e.coordinates) if (Zt(r, t)) return !0;
		return Le(e, ln(t), { ignoreSelfIntersections: n }).features.length > 0;
	}
	function Tn(t, e, n) {
		const r = n[0] - t[0], i = n[1] - t[1], o = e[0] - t[0], s = e[1] - t[1];
		return r * s - i * o === 0 && (Math.abs(o) >= Math.abs(s) ? o > 0 ? t[0] <= n[0] && n[0] <= e[0] : e[0] <= n[0] && n[0] <= t[0] : s > 0 ? t[1] <= n[1] && n[1] <= e[1] : e[1] <= n[1] && n[1] <= t[1]);
	}
	function Cn(t, e, { ignoreSelfIntersections: n = !0 } = {}) {
		return !Ln(t, e, { ignoreSelfIntersections: n });
	}
	var An = l(s((t, e) => {
		e.exports = function t(e, n) {
			if (e === n) return !0;
			if (e && n && "object" == typeof e && "object" == typeof n) {
				if (e.constructor !== n.constructor) return !1;
				var r, i, o;
				if (Array.isArray(e)) {
					if ((r = e.length) != n.length) return !1;
					for (i = r; 0 !== i--;) if (!t(e[i], n[i])) return !1;
					return !0;
				}
				if (e.constructor === RegExp) return e.source === n.source && e.flags === n.flags;
				if (e.valueOf !== Object.prototype.valueOf) return e.valueOf() === n.valueOf();
				if (e.toString !== Object.prototype.toString) return e.toString() === n.toString();
				if ((r = (o = Object.keys(e)).length) !== Object.keys(n).length) return !1;
				for (i = r; 0 !== i--;) if (!Object.prototype.hasOwnProperty.call(n, o[i])) return !1;
				for (i = r; 0 !== i--;) {
					var s = o[i];
					if (!t(e[s], n[s])) return !1;
				}
				return !0;
			}
			return e != e && n != n;
		};
	})(), 1);
	function Dn(t, e, n = {}) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		var r = n.tolerance || 0, i = [], o = ee();
		const s = re(t);
		var a;
		o.load(s);
		let u = [];
		return yt(e, function(t) {
			var e = !1;
			if (!t) return;
			let n = t;
			if (0 !== r) {
				const e = P(r, "kilometers"), i = Mt(t);
				n = [
					i[0] - e,
					i[1] - e,
					i[2] + e,
					i[3] + e
				];
			}
			lt(o.search(n), function(n) {
				if (!1 === e) {
					var i = X(t).sort(), o = X(n).sort();
					if ((0, An.default)(i, o)) e = !0, a = a ? Fn(a, t) || a : t;
					else if (0 === r ? Wt(i[0], n) && Wt(i[1], n) : qe(n, i[0]).properties.pointDistance <= r && qe(n, i[1]).properties.pointDistance <= r) e = !0, a = a ? Fn(a, t) || a : t;
					else if (0 === r ? Wt(o[0], t) && Wt(o[1], t) : qe(t, o[0]).properties.pointDistance <= r && qe(t, o[1]).properties.pointDistance <= r) if (a) {
						const t = Fn(a, n);
						t ? a = t : u.push(n);
					} else a = n;
				}
			}), !1 === e && a && (i.push(a), u.length && (i = i.concat(u), u = []), a = void 0);
		}), a && i.push(a), w(i);
	}
	function Fn(t, e) {
		var n = X(e), r = X(t), i = r[0], o = r[r.length - 1], s = t.geometry.coordinates;
		if ((0, An.default)(n[0], i)) s.unshift(n[1]);
		else if ((0, An.default)(n[0], o)) s.push(n[1]);
		else if ((0, An.default)(n[1], i)) s.unshift(n[0]);
		else {
			if (!(0, An.default)(n[1], o)) return;
			s.push(n[0]);
		}
		return t;
	}
	function zn(t, e) {
		const n = W(t), r = W(e), i = n.type, o = r.type;
		if ("MultiPoint" === i && "MultiPoint" !== o || ("LineString" === i || "MultiLineString" === i) && "LineString" !== o && "MultiLineString" !== o || ("Polygon" === i || "MultiPolygon" === i) && "Polygon" !== o && "MultiPolygon" !== o) throw new Error("features must be of the same type");
		if ("Point" === i) throw new Error("Point geometry not supported");
		if (vn(t, e, { precision: 6 })) return !1;
		let s = 0;
		switch (i) {
			case "MultiPoint":
				for (var a = 0; a < n.coordinates.length; a++) for (var u = 0; u < r.coordinates.length; u++) {
					var l = n.coordinates[a], c = r.coordinates[u];
					if (l[0] === c[0] && l[1] === c[1]) return !0;
				}
				return !1;
			case "LineString":
			case "MultiLineString":
				yt(t, (t) => {
					yt(e, (e) => {
						Dn(t, e).features.length && s++;
					});
				});
				break;
			case "Polygon":
			case "MultiPolygon": yt(t, (t) => {
				yt(e, (e) => {
					Le(t, e).features.length && s++;
				});
			});
		}
		return s > 0;
	}
	function qn(t, e) {
		if (!t) throw new Error("line1 is required");
		if (!e) throw new Error("line2 is required");
		if ("LineString" !== Bn(t, "line1")) throw new Error("line1 must be a LineString");
		if ("LineString" !== Bn(e, "line2")) throw new Error("line2 must be a LineString");
		for (var n = re(xn(t)).features, r = re(xn(e)).features, i = 0; i < n.length; i++) {
			var o = n[i].geometry.coordinates;
			if (!r[i]) break;
			if (!Gn(o, r[i].geometry.coordinates)) return !1;
		}
		return !0;
	}
	function Gn(t, e) {
		var n = O(et(t[0], t[1])), r = O(et(e[0], e[1]));
		return n === r || (r - n) % 180 == 0;
	}
	function Bn(t, e) {
		if (t.geometry && t.geometry.type) return t.geometry.type;
		if (t.type) return t.type;
		throw new Error("Invalid GeoJSON object for " + e);
	}
	function Yn(t, e) {
		var n = W(t), r = W(e), i = n.type, o = r.type;
		switch (i) {
			case "Point": switch (o) {
				case "LineString": return jn(n, r);
				case "MultiLineString":
					for (var s = !1, a = 0; a < r.coordinates.length; a++) jn(n, {
						type: "LineString",
						coordinates: r.coordinates[a]
					}) && (s = !0);
					return s;
				case "Polygon":
					for (var u = 0; u < r.coordinates.length; u++) if (Wt(n, {
						type: "LineString",
						coordinates: r.coordinates[u]
					})) return !0;
					return !1;
				case "MultiPolygon":
					for (u = 0; u < r.coordinates.length; u++) for (a = 0; a < r.coordinates[u].length; a++) if (Wt(n, {
						type: "LineString",
						coordinates: r.coordinates[u][a]
					})) return !0;
					return !1;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "MultiPoint": switch (o) {
				case "LineString":
					for (s = !1, u = 0; u < n.coordinates.length; u++) if (s || jn({
						type: "Point",
						coordinates: n.coordinates[u]
					}, r) && (s = !0), Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, r, { ignoreEndVertices: !0 })) return !1;
					return s;
				case "MultiLineString":
					for (s = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < r.coordinates.length; a++) if (s || jn({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[a]
					}) && (s = !0), Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[a]
					}, { ignoreEndVertices: !0 })) return !1;
					return s;
				case "Polygon":
					for (s = !1, u = 0; u < n.coordinates.length; u++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, r, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiPolygon":
					for (s = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < r.coordinates.length; a++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[a][0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "Polygon",
						coordinates: r.coordinates[a]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "LineString": switch (o) {
				case "Point": return jn(r, n);
				case "MultiPoint":
					for (s = !1, u = 0; u < r.coordinates.length; u++) if (s || jn({
						type: "Point",
						coordinates: r.coordinates[u]
					}, n) && (s = !0), Wt({
						type: "Point",
						coordinates: r.coordinates[u]
					}, n, { ignoreEndVertices: !0 })) return !1;
					return s;
				case "LineString":
					var l = !1;
					if (jn({
						type: "Point",
						coordinates: n.coordinates[0]
					}, r) && (l = !0), jn({
						type: "Point",
						coordinates: n.coordinates[n.coordinates.length - 1]
					}, r) && (l = !0), !1 === l) return !1;
					for (u = 0; u < n.coordinates.length; u++) if (Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, r, { ignoreEndVertices: !0 })) return !1;
					return l;
				case "MultiLineString":
					for (l = !1, u = 0; u < r.coordinates.length; u++) for (jn({
						type: "Point",
						coordinates: n.coordinates[0]
					}, {
						type: "LineString",
						coordinates: r.coordinates[u]
					}) && (l = !0), jn({
						type: "Point",
						coordinates: n.coordinates[n.coordinates.length - 1]
					}, {
						type: "LineString",
						coordinates: r.coordinates[u]
					}) && (l = !0), a = 0; a < n.coordinates[u].length; a++) if (Wt({
						type: "Point",
						coordinates: n.coordinates[a]
					}, {
						type: "LineString",
						coordinates: r.coordinates[u]
					}, { ignoreEndVertices: !0 })) return !1;
					return l;
				case "Polygon":
					for (s = !1, u = 0; u < n.coordinates.length; u++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[u]
					}, r, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiPolygon":
					for (s = !1, u = 0; u < n.coordinates.length; u++) {
						for (a = 0; a < r.coordinates.length; a++) s || Wt({
							type: "Point",
							coordinates: n.coordinates[u]
						}, {
							type: "LineString",
							coordinates: r.coordinates[a][0]
						}) && (s = !0);
						if (Zt({
							type: "Point",
							coordinates: n.coordinates[u]
						}, r, { ignoreBoundary: !0 })) return !1;
					}
					return s;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "MultiLineString": switch (o) {
				case "Point":
					for (u = 0; u < n.coordinates.length; u++) if (jn(r, {
						type: "LineString",
						coordinates: n.coordinates[u]
					})) return !0;
					return !1;
				case "MultiPoint":
					for (s = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < r.coordinates.length; a++) if (s || jn({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[a]
					}) && (s = !0), Wt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[a]
					}, { ignoreEndVertices: !0 })) return !1;
					return s;
				case "LineString":
					for (l = !1, u = 0; u < n.coordinates.length; u++) for (jn({
						type: "Point",
						coordinates: n.coordinates[u][0]
					}, r) && (l = !0), jn({
						type: "Point",
						coordinates: n.coordinates[u][n.coordinates[u].length - 1]
					}, r) && (l = !0), a = 0; a < r.coordinates.length; a++) if (Wt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[u]
					}, { ignoreEndVertices: !0 })) return !1;
					return l;
				case "MultiLineString":
					for (l = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < r.coordinates.length; a++) {
						jn({
							type: "Point",
							coordinates: n.coordinates[u][0]
						}, {
							type: "LineString",
							coordinates: r.coordinates[a]
						}) && (l = !0), jn({
							type: "Point",
							coordinates: n.coordinates[u][n.coordinates[u].length - 1]
						}, {
							type: "LineString",
							coordinates: r.coordinates[a]
						}) && (l = !0);
						for (var c = 0; c < n.coordinates[u].length; c++) if (Wt({
							type: "Point",
							coordinates: n.coordinates[u][c]
						}, {
							type: "LineString",
							coordinates: r.coordinates[a]
						}, { ignoreEndVertices: !0 })) return !1;
					}
					return l;
				case "Polygon":
					for (s = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < n.coordinates.length; a++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[u][a]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[u][a]
					}, r, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiPolygon":
					for (s = !1, u = 0; u < r.coordinates[0].length; u++) for (a = 0; a < n.coordinates.length; a++) for (c = 0; c < n.coordinates[a].length; c++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[a][c]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0][u]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[a][c]
					}, {
						type: "Polygon",
						coordinates: [r.coordinates[0][u]]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "Polygon": switch (o) {
				case "Point":
					for (u = 0; u < n.coordinates.length; u++) if (Wt(r, {
						type: "LineString",
						coordinates: n.coordinates[u]
					})) return !0;
					return !1;
				case "MultiPoint":
					for (s = !1, u = 0; u < r.coordinates.length; u++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[u]
					}, {
						type: "LineString",
						coordinates: n.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[u]
					}, n, { ignoreBoundary: !0 })) return !1;
					return s;
				case "LineString":
					for (s = !1, u = 0; u < r.coordinates.length; u++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[u]
					}, {
						type: "LineString",
						coordinates: n.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[u]
					}, n, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiLineString":
					for (s = !1, u = 0; u < r.coordinates.length; u++) for (a = 0; a < r.coordinates[u].length; a++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[u][a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[u][a]
					}, n, { ignoreBoundary: !0 })) return !1;
					return s;
				case "Polygon":
					for (s = !1, u = 0; u < n.coordinates[0].length; u++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[0][u]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[0][u]
					}, r, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiPolygon":
					for (s = !1, u = 0; u < r.coordinates[0].length; u++) for (a = 0; a < n.coordinates[0].length; a++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[0][a]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0][u]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[0][a]
					}, {
						type: "Polygon",
						coordinates: r.coordinates[0][u]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			case "MultiPolygon": switch (o) {
				case "Point":
					for (u = 0; u < n.coordinates[0].length; u++) if (Wt(r, {
						type: "LineString",
						coordinates: n.coordinates[0][u]
					})) return !0;
					return !1;
				case "MultiPoint":
					for (s = !1, u = 0; u < n.coordinates[0].length; u++) for (a = 0; a < r.coordinates.length; a++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[0][u]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "Polygon",
						coordinates: n.coordinates[0][u]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				case "LineString":
					for (s = !1, u = 0; u < n.coordinates[0].length; u++) for (a = 0; a < r.coordinates.length; a++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "LineString",
						coordinates: n.coordinates[0][u]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[a]
					}, {
						type: "Polygon",
						coordinates: n.coordinates[0][u]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiLineString":
					for (s = !1, u = 0; u < n.coordinates.length; u++) for (a = 0; a < r.coordinates.length; a++) for (c = 0; c < r.coordinates[a].length; c++) if (s || Wt({
						type: "Point",
						coordinates: r.coordinates[a][c]
					}, {
						type: "LineString",
						coordinates: n.coordinates[u][0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: r.coordinates[a][c]
					}, {
						type: "Polygon",
						coordinates: [n.coordinates[u][0]]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				case "Polygon":
					for (s = !1, u = 0; u < n.coordinates[0].length; u++) for (a = 0; a < n.coordinates[0][u].length; a++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[0][u][a]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[0][u][a]
					}, r, { ignoreBoundary: !0 })) return !1;
					return s;
				case "MultiPolygon":
					for (s = !1, u = 0; u < n.coordinates[0].length; u++) for (a = 0; a < r.coordinates[0].length; a++) for (c = 0; c < n.coordinates[0].length; c++) if (s || Wt({
						type: "Point",
						coordinates: n.coordinates[0][u][c]
					}, {
						type: "LineString",
						coordinates: r.coordinates[0][a]
					}) && (s = !0), Zt({
						type: "Point",
						coordinates: n.coordinates[0][u][c]
					}, {
						type: "Polygon",
						coordinates: r.coordinates[0][a]
					}, { ignoreBoundary: !0 })) return !1;
					return s;
				default: throw new Error("feature2 " + o + " geometry not supported");
			}
			default: throw new Error("feature1 " + i + " geometry not supported");
		}
	}
	function jn(t, e) {
		return !!Xn(e.coordinates[0], t.coordinates) || !!Xn(e.coordinates[e.coordinates.length - 1], t.coordinates);
	}
	function Xn(t, e) {
		return t[0] === e[0] && t[1] === e[1];
	}
	var Un = /* @__PURE__ */ new Set([
		"Point",
		"LineString",
		"MultiLineString",
		"MultiPoint",
		"Polygon",
		"MultiPolygon"
	]);
	function Vn(t) {
		if (!t.type) return !1;
		const e = W(t), n = e.type, r = e.coordinates;
		switch (n) {
			case "Point": return r.length > 1;
			case "MultiPoint":
				for (var i = 0; i < r.length; i++) if (r[i].length < 2) return !1;
				return !0;
			case "LineString":
				if (r.length < 2) return !1;
				for (i = 0; i < r.length; i++) if (r[i].length < 2) return !1;
				return !0;
			case "MultiLineString":
				if (r.length < 1) return !1;
				for (i = 0; i < r.length; i++) if (r[i].length < 2) return !1;
				return !0;
			case "Polygon":
				for (i = 0; i < e.coordinates.length; i++) {
					if (r[i].length < 4) return !1;
					if (!Hn(r[i])) return !1;
					if (Zn(r[i])) return !1;
					if (i > 0 && Le(m([r[0]]), m([r[i]])).features.length > 1) return !1;
				}
				return !0;
			case "MultiPolygon":
				for (i = 0; i < e.coordinates.length; i++) for (var o = e.coordinates[i], s = 0; s < o.length; s++) {
					if (o[s].length < 4) return !1;
					if (!Hn(o[s])) return !1;
					if (Zn(o[s])) return !1;
					if (0 === s && !Wn(o, e.coordinates, i)) return !1;
					if (s > 0 && Le(m([o[0]]), m([o[s]])).features.length > 1) return !1;
				}
				return !0;
			case "GeometryCollection": return !!e.geometries && Array.isArray(e.geometries) && e.geometries.length > 0 && e.geometries.every((t) => Un.has(t.type) && Vn(t));
			default: return !1;
		}
	}
	function Hn(t) {
		return t[0][0] === t[t.length - 1][0] && t[0][1] === t[t.length - 1][1];
	}
	function Zn(t) {
		for (var e = 0; e < t.length - 1; e++) for (var n = t[e], r = e + 1; r < t.length - 2; r++) if (Wt(n, x([t[r], t[r + 1]]))) return !0;
		return !1;
	}
	function Wn(t, e, n) {
		for (var r = m(t), i = n + 1; i < e.length; i++) if (!Ln(r, m(e[i])) && kn(r, x(e[i][0]))) return !1;
		return !0;
	}
	function $n(t, e) {
		return Je(e, t);
	}
	function Jn(t, e = {}) {
		const n = Mt(t);
		return y([(n[0] + n[2]) / 2, (n[1] + n[3]) / 2], e.properties, e);
	}
	var Kn = s((t, e, n) => {
		var r = n, i = function() {
			"use strict";
			function t(t, e) {
				(null == e || e > t.length) && (e = t.length);
				for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
				return r;
			}
			function e(t, e, n) {
				return e = u(e), function(t, e) {
					if (e && ("object" == typeof e || "function" == typeof e)) return e;
					if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
					return function(t) {
						if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
						return t;
					}(t);
				}(t, c() ? Reflect.construct(e, n || [], u(t).constructor) : e.apply(t, n));
			}
			function n(t, e) {
				if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
			}
			function r(t, e, n) {
				if (c()) return Reflect.construct.apply(null, arguments);
				var r = [null];
				r.push.apply(r, e);
				var i = new (t.bind.apply(t, r))();
				return n && h(i, n.prototype), i;
			}
			function i(t, e) {
				for (var n = 0; n < e.length; n++) {
					var r = e[n];
					r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, g(r.key), r);
				}
			}
			function o(t, e, n) {
				return e && i(t.prototype, e), n && i(t, n), Object.defineProperty(t, "prototype", { writable: !1 }), t;
			}
			function s(t, e) {
				var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
				if (!n) {
					if (Array.isArray(t) || (n = p(t)) || e) {
						n && (t = n);
						var r = 0, i = function() {};
						return {
							s: i,
							n: function() {
								return r >= t.length ? { done: !0 } : {
									done: !1,
									value: t[r++]
								};
							},
							e: function(t) {
								throw t;
							},
							f: i
						};
					}
					throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
				}
				var o, s = !0, a = !1;
				return {
					s: function() {
						n = n.call(t);
					},
					n: function() {
						var t = n.next();
						return s = t.done, t;
					},
					e: function(t) {
						a = !0, o = t;
					},
					f: function() {
						try {
							s || null == n.return || n.return();
						} finally {
							if (a) throw o;
						}
					}
				};
			}
			function a() {
				return a = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(t, e, n) {
					var r = function(t, e) {
						for (; !{}.hasOwnProperty.call(t, e) && null !== (t = u(t)););
						return t;
					}(t, e);
					if (r) {
						var i = Object.getOwnPropertyDescriptor(r, e);
						return i.get ? i.get.call(arguments.length < 3 ? t : n) : i.value;
					}
				}, a.apply(null, arguments);
			}
			function u(t) {
				return u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
					return t.__proto__ || Object.getPrototypeOf(t);
				}, u(t);
			}
			function l(t, e) {
				if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
				t.prototype = Object.create(e && e.prototype, { constructor: {
					value: t,
					writable: !0,
					configurable: !0
				} }), Object.defineProperty(t, "prototype", { writable: !1 }), e && h(t, e);
			}
			function c() {
				try {
					var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
				} catch (t) {}
				return (c = function() {
					return !!t;
				})();
			}
			function h(t, e) {
				return h = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
					return t.__proto__ = e, t;
				}, h(t, e);
			}
			function f(t, e, n, r) {
				var i = a(u(1 & r ? t.prototype : t), e, n);
				return 2 & r && "function" == typeof i ? function(t) {
					return i.apply(n, t);
				} : i;
			}
			function d(e) {
				return function(e) {
					if (Array.isArray(e)) return t(e);
				}(e) || function(t) {
					if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t);
				}(e) || p(e) || function() {
					throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
				}();
			}
			function g(t) {
				var e = function(t) {
					if ("object" != typeof t || !t) return t;
					var e = t[Symbol.toPrimitive];
					if (void 0 !== e) {
						var n = e.call(t, "string");
						if ("object" != typeof n) return n;
						throw new TypeError("@@toPrimitive must return a primitive value.");
					}
					return String(t);
				}(t);
				return "symbol" == typeof e ? e : e + "";
			}
			function p(e, n) {
				if (e) {
					if ("string" == typeof e) return t(e, n);
					var r = {}.toString.call(e).slice(8, -1);
					return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? t(e, n) : void 0;
				}
			}
			function y(t) {
				var e = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
				return y = function(t) {
					if (null === t || !function(t) {
						try {
							return -1 !== Function.toString.call(t).indexOf("[native code]");
						} catch (e) {
							return "function" == typeof t;
						}
					}(t)) return t;
					if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
					if (void 0 !== e) {
						if (e.has(t)) return e.get(t);
						e.set(t, n);
					}
					function n() {
						return r(t, arguments, u(this).constructor);
					}
					return n.prototype = Object.create(t.prototype, { constructor: {
						value: n,
						enumerable: !1,
						writable: !0,
						configurable: !0
					} }), h(n, t);
				}, y(t);
			}
			var v = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getEndCapStyle",
						value: function() {
							return this._endCapStyle;
						}
					},
					{
						key: "isSingleSided",
						value: function() {
							return this._isSingleSided;
						}
					},
					{
						key: "setQuadrantSegments",
						value: function(e) {
							this._quadrantSegments = e, 0 === this._quadrantSegments && (this._joinStyle = t.JOIN_BEVEL), this._quadrantSegments < 0 && (this._joinStyle = t.JOIN_MITRE, this._mitreLimit = Math.abs(this._quadrantSegments)), e <= 0 && (this._quadrantSegments = 1), this._joinStyle !== t.JOIN_ROUND && (this._quadrantSegments = t.DEFAULT_QUADRANT_SEGMENTS);
						}
					},
					{
						key: "getJoinStyle",
						value: function() {
							return this._joinStyle;
						}
					},
					{
						key: "setJoinStyle",
						value: function(t) {
							this._joinStyle = t;
						}
					},
					{
						key: "setSimplifyFactor",
						value: function(t) {
							this._simplifyFactor = t < 0 ? 0 : t;
						}
					},
					{
						key: "getSimplifyFactor",
						value: function() {
							return this._simplifyFactor;
						}
					},
					{
						key: "getQuadrantSegments",
						value: function() {
							return this._quadrantSegments;
						}
					},
					{
						key: "setEndCapStyle",
						value: function(t) {
							this._endCapStyle = t;
						}
					},
					{
						key: "getMitreLimit",
						value: function() {
							return this._mitreLimit;
						}
					},
					{
						key: "setMitreLimit",
						value: function(t) {
							this._mitreLimit = t;
						}
					},
					{
						key: "setSingleSided",
						value: function(t) {
							this._isSingleSided = t;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._quadrantSegments = t.DEFAULT_QUADRANT_SEGMENTS, this._endCapStyle = t.CAP_ROUND, this._joinStyle = t.JOIN_ROUND, this._mitreLimit = t.DEFAULT_MITRE_LIMIT, this._isSingleSided = !1, this._simplifyFactor = t.DEFAULT_SIMPLIFY_FACTOR, 0 === arguments.length);
						else if (1 === arguments.length) {
							var e = arguments[0];
							this.setQuadrantSegments(e);
						} else if (2 === arguments.length) {
							var n = arguments[0], r = arguments[1];
							this.setQuadrantSegments(n), this.setEndCapStyle(r);
						} else if (4 === arguments.length) {
							var i = arguments[0], o = arguments[1], s = arguments[2], a = arguments[3];
							this.setQuadrantSegments(i), this.setEndCapStyle(o), this.setJoinStyle(s), this.setMitreLimit(a);
						}
					}
				}, {
					key: "bufferDistanceError",
					value: function(t) {
						var e = Math.PI / 2 / t;
						return 1 - Math.cos(e / 2);
					}
				}]);
			}();
			v.CAP_ROUND = 1, v.CAP_FLAT = 2, v.CAP_SQUARE = 3, v.JOIN_ROUND = 1, v.JOIN_MITRE = 2, v.JOIN_BEVEL = 3, v.DEFAULT_QUADRANT_SEGMENTS = 8, v.DEFAULT_MITRE_LIMIT = 5, v.DEFAULT_SIMPLIFY_FACTOR = .01;
			var m = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ Exception: r })[0], i;
				}
				return l(r, t), o(r, [{
					key: "toString",
					value: function() {
						return this.message;
					}
				}]);
			}(y(Error)), _ = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ IllegalArgumentException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), x = o(function t() {
				n(this, t);
			}, [{
				key: "filter",
				value: function(t) {}
			}]);
			function E() {}
			function w() {}
			function b() {}
			var k, I, N, M, S, L, P, O = o(function t() {
				n(this, t);
			}, null, [{
				key: "equalsWithTolerance",
				value: function(t, e, n) {
					return Math.abs(t - e) <= n;
				}
			}]), T = o(function t(e, r) {
				n(this, t), this.low = r || 0, this.high = e || 0;
			}, null, [{
				key: "toBinaryString",
				value: function(t) {
					var e, n = "";
					for (e = 2147483648; e > 0; e >>>= 1) n += (t.high & e) === e ? "1" : "0";
					for (e = 2147483648; e > 0; e >>>= 1) n += (t.low & e) === e ? "1" : "0";
					return n;
				}
			}]);
			function C() {}
			function R() {}
			C.NaN = NaN, C.isNaN = function(t) {
				return Number.isNaN(t);
			}, C.isInfinite = function(t) {
				return !Number.isFinite(t);
			}, C.MAX_VALUE = Number.MAX_VALUE, C.POSITIVE_INFINITY = Number.POSITIVE_INFINITY, C.NEGATIVE_INFINITY = Number.NEGATIVE_INFINITY, "function" == typeof Float64Array && "function" == typeof Int32Array ? (S = 2146435072, L = /* @__PURE__ */ new Float64Array(1), P = new Int32Array(L.buffer), C.doubleToLongBits = function(t) {
				L[0] = t;
				var e = 0 | P[0], n = 0 | P[1];
				return (n & S) === S && 1048575 & n && 0 !== e && (e = 0, n = 2146959360), new T(n, e);
			}, C.longBitsToDouble = function(t) {
				return P[0] = t.low, P[1] = t.high, L[0];
			}) : (k = Math.log2, I = Math.floor, N = Math.pow, M = function() {
				for (var t = 53; t > 0; t--) {
					var e = N(2, t) - 1;
					if (I(k(e)) + 1 === t) return e;
				}
				return 0;
			}(), C.doubleToLongBits = function(t) {
				var e, n, r, i, o, s, a, u, l;
				if (t < 0 || 1 / t === Number.NEGATIVE_INFINITY ? (s = 1 << 31, t = -t) : s = 0, 0 === t) return new T(u = s, l = 0);
				if (t === 1 / 0) return new T(u = 2146435072 | s, l = 0);
				if (t != t) return new T(u = 2146959360, l = 0);
				if (i = 0, l = 0, (e = I(t)) > 1) if (e <= M) (i = I(k(e))) <= 20 ? (l = 0, u = e << 20 - i & 1048575) : (l = e % (n = N(2, r = i - 20)) << 32 - r, u = e / n & 1048575);
				else for (r = e, l = 0; 0 !== (r = I(n = r / 2));) i++, l >>>= 1, l |= (1 & u) << 31, u >>>= 1, n !== r && (u |= 524288);
				if (a = i + 1023, o = 0 === e, e = t - e, i < 52 && 0 !== e) for (r = 0;;) {
					if ((n = 2 * e) >= 1 ? (e = n - 1, o ? (a--, o = !1) : (r <<= 1, r |= 1, i++)) : (e = n, o ? 0 == --a && (i++, o = !1) : (r <<= 1, i++)), 20 === i) u |= r, r = 0;
					else if (52 === i) {
						l |= r;
						break;
					}
					if (1 === n) {
						i < 20 ? u |= r << 20 - i : i < 52 && (l |= r << 52 - i);
						break;
					}
				}
				return u |= a << 20, new T(u |= s, l);
			}, C.longBitsToDouble = function(t) {
				var e, n, r, i, o = t.high, s = t.low, a = o & 1 << 31 ? -1 : 1;
				for (r = ((2146435072 & o) >> 20) - 1023, i = 0, n = 1 << 19, e = 1; e <= 20; e++) o & n && (i += N(2, -e)), n >>>= 1;
				for (n = 1 << 31, e = 21; e <= 52; e++) s & n && (i += N(2, -e)), n >>>= 1;
				if (-1023 === r) {
					if (0 === i) return 0 * a;
					r = -1022;
				} else {
					if (1024 === r) return 0 === i ? a / 0 : NaN;
					i += 1;
				}
				return a * i * N(2, r);
			});
			var A = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ RuntimeException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), D = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, null, [{
					key: "constructor_",
					value: function() {
						if (0 === arguments.length) A.constructor_.call(this);
						else if (1 === arguments.length) {
							var t = arguments[0];
							A.constructor_.call(this, t);
						}
					}
				}]);
			}(A), F = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "shouldNeverReachHere",
						value: function() {
							if (0 === arguments.length) t.shouldNeverReachHere(null);
							else if (1 === arguments.length) {
								var e = arguments[0];
								throw new D("Should never reach here" + (null !== e ? ": " + e : ""));
							}
						}
					},
					{
						key: "isTrue",
						value: function() {
							if (1 === arguments.length) {
								var e = arguments[0];
								t.isTrue(e, null);
							} else if (2 === arguments.length) {
								var n = arguments[1];
								if (!arguments[0]) throw null === n ? new D() : new D(n);
							}
						}
					},
					{
						key: "equals",
						value: function() {
							if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								t.equals(e, n, null);
							} else if (3 === arguments.length) {
								var r = arguments[0], i = arguments[1], o = arguments[2];
								if (!i.equals(r)) throw new D("Expected " + r + " but encountered " + i + (null !== o ? ": " + o : ""));
							}
						}
					}
				]);
			}(), z = /* @__PURE__ */ new ArrayBuffer(8), q = new Float64Array(z), G = new Int32Array(z), B = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getM",
						value: function() {
							return C.NaN;
						}
					},
					{
						key: "setOrdinate",
						value: function(e, n) {
							switch (e) {
								case t.X:
									this.x = n;
									break;
								case t.Y:
									this.y = n;
									break;
								case t.Z:
									this.setZ(n);
									break;
								default: throw new _("Invalid ordinate index: " + e);
							}
						}
					},
					{
						key: "equals2D",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return this.x === t.x && this.y === t.y;
							}
							if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								return !!O.equalsWithTolerance(this.x, e.x, n) && !!O.equalsWithTolerance(this.y, e.y, n);
							}
						}
					},
					{
						key: "setM",
						value: function(e) {
							throw new _("Invalid ordinate index: " + t.M);
						}
					},
					{
						key: "getZ",
						value: function() {
							return this.z;
						}
					},
					{
						key: "getOrdinate",
						value: function(e) {
							switch (e) {
								case t.X: return this.x;
								case t.Y: return this.y;
								case t.Z: return this.getZ();
							}
							throw new _("Invalid ordinate index: " + e);
						}
					},
					{
						key: "equals3D",
						value: function(t) {
							return this.x === t.x && this.y === t.y && (this.getZ() === t.getZ() || C.isNaN(this.getZ()) && C.isNaN(t.getZ()));
						}
					},
					{
						key: "equals",
						value: function(e) {
							return e instanceof t && this.equals2D(e);
						}
					},
					{
						key: "equalInZ",
						value: function(t, e) {
							return O.equalsWithTolerance(this.getZ(), t.getZ(), e);
						}
					},
					{
						key: "setX",
						value: function(t) {
							this.x = t;
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t;
							return this.x < e.x ? -1 : this.x > e.x ? 1 : this.y < e.y ? -1 : this.y > e.y ? 1 : 0;
						}
					},
					{
						key: "getX",
						value: function() {
							return this.x;
						}
					},
					{
						key: "setZ",
						value: function(t) {
							this.z = t;
						}
					},
					{
						key: "clone",
						value: function() {
							try {
								return null;
							} catch (t) {
								if (t instanceof CloneNotSupportedException) return F.shouldNeverReachHere("this shouldn't happen because this class is Cloneable"), null;
								throw t;
							}
						}
					},
					{
						key: "copy",
						value: function() {
							return new t(this);
						}
					},
					{
						key: "toString",
						value: function() {
							return "(" + this.x + ", " + this.y + ", " + this.getZ() + ")";
						}
					},
					{
						key: "distance3D",
						value: function(t) {
							var e = this.x - t.x, n = this.y - t.y, r = this.getZ() - t.getZ();
							return Math.sqrt(e * e + n * n + r * r);
						}
					},
					{
						key: "getY",
						value: function() {
							return this.y;
						}
					},
					{
						key: "setY",
						value: function(t) {
							this.y = t;
						}
					},
					{
						key: "distance",
						value: function(t) {
							var e = this.x - t.x, n = this.y - t.y;
							return Math.sqrt(e * e + n * n);
						}
					},
					{
						key: "hashCode",
						value: function() {
							var e = 17;
							return 37 * (e = 37 * e + t.hashCode(this.x)) + t.hashCode(this.y);
						}
					},
					{
						key: "setCoordinate",
						value: function(t) {
							this.x = t.x, this.y = t.y, this.z = t.getZ();
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [
								E,
								w,
								b
							];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.x = null, this.y = null, this.z = null, 0 === arguments.length) t.constructor_.call(this, 0, 0);
						else if (1 === arguments.length) {
							var e = arguments[0];
							t.constructor_.call(this, e.x, e.y, e.getZ());
						} else if (2 === arguments.length) {
							var n = arguments[0], r = arguments[1];
							t.constructor_.call(this, n, r, t.NULL_ORDINATE);
						} else if (3 === arguments.length) {
							var i = arguments[0], o = arguments[1], s = arguments[2];
							this.x = i, this.y = o, this.z = s;
						}
					}
				}, {
					key: "hashCode",
					value: function(t) {
						return q[0] = t, G[0] ^ G[1];
					}
				}]);
			}();
			B.DimensionalComparator = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [{
					key: "compare",
					value: function(e, n) {
						var r = t.compare(e.x, n.x);
						if (0 !== r) return r;
						var i = t.compare(e.y, n.y);
						return 0 !== i ? i : this._dimensionsToTest <= 2 ? 0 : t.compare(e.getZ(), n.getZ());
					}
				}, {
					key: "interfaces_",
					get: function() {
						return [R];
					}
				}], [{
					key: "constructor_",
					value: function() {
						if (this._dimensionsToTest = 2, 0 === arguments.length) t.constructor_.call(this, 2);
						else if (1 === arguments.length) {
							var e = arguments[0];
							if (2 !== e && 3 !== e) throw new _("only 2 or 3 dimensions may be specified");
							this._dimensionsToTest = e;
						}
					}
				}, {
					key: "compare",
					value: function(t, e) {
						return t < e ? -1 : t > e ? 1 : C.isNaN(t) ? C.isNaN(e) ? 0 : -1 : C.isNaN(e) ? 1 : 0;
					}
				}]);
			}(), B.NULL_ORDINATE = C.NaN, B.X = 0, B.Y = 1, B.Z = 2, B.M = 3;
			var Y = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getArea",
						value: function() {
							return this.getWidth() * this.getHeight();
						}
					},
					{
						key: "equals",
						value: function(e) {
							if (!(e instanceof t)) return !1;
							var n = e;
							return this.isNull() ? n.isNull() : this._maxx === n.getMaxX() && this._maxy === n.getMaxY() && this._minx === n.getMinX() && this._miny === n.getMinY();
						}
					},
					{
						key: "intersection",
						value: function(e) {
							if (this.isNull() || e.isNull() || !this.intersects(e)) return new t();
							var n = this._minx > e._minx ? this._minx : e._minx, r = this._miny > e._miny ? this._miny : e._miny;
							return new t(n, this._maxx < e._maxx ? this._maxx : e._maxx, r, this._maxy < e._maxy ? this._maxy : e._maxy);
						}
					},
					{
						key: "isNull",
						value: function() {
							return this._maxx < this._minx;
						}
					},
					{
						key: "getMaxX",
						value: function() {
							return this._maxx;
						}
					},
					{
						key: "covers",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof B) {
									var e = arguments[0];
									return this.covers(e.x, e.y);
								}
								if (arguments[0] instanceof t) {
									var n = arguments[0];
									return !this.isNull() && !n.isNull() && n.getMinX() >= this._minx && n.getMaxX() <= this._maxx && n.getMinY() >= this._miny && n.getMaxY() <= this._maxy;
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								return !this.isNull() && r >= this._minx && r <= this._maxx && i >= this._miny && i <= this._maxy;
							}
						}
					},
					{
						key: "intersects",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof t) {
									var e = arguments[0];
									return !this.isNull() && !e.isNull() && !(e._minx > this._maxx || e._maxx < this._minx || e._miny > this._maxy || e._maxy < this._miny);
								}
								if (arguments[0] instanceof B) {
									var n = arguments[0];
									return this.intersects(n.x, n.y);
								}
							} else if (2 === arguments.length) {
								if (arguments[0] instanceof B && arguments[1] instanceof B) {
									var r = arguments[0], i = arguments[1];
									return !(this.isNull() || (r.x < i.x ? r.x : i.x) > this._maxx || (r.x > i.x ? r.x : i.x) < this._minx || (r.y < i.y ? r.y : i.y) > this._maxy || (r.y > i.y ? r.y : i.y) < this._miny);
								}
								if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
									var o = arguments[0], s = arguments[1];
									return !this.isNull() && !(o > this._maxx || o < this._minx || s > this._maxy || s < this._miny);
								}
							}
						}
					},
					{
						key: "getMinY",
						value: function() {
							return this._miny;
						}
					},
					{
						key: "getDiameter",
						value: function() {
							if (this.isNull()) return 0;
							var t = this.getWidth(), e = this.getHeight();
							return Math.sqrt(t * t + e * e);
						}
					},
					{
						key: "getMinX",
						value: function() {
							return this._minx;
						}
					},
					{
						key: "expandToInclude",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof B) {
									var e = arguments[0];
									this.expandToInclude(e.x, e.y);
								} else if (arguments[0] instanceof t) {
									var n = arguments[0];
									if (n.isNull()) return null;
									this.isNull() ? (this._minx = n.getMinX(), this._maxx = n.getMaxX(), this._miny = n.getMinY(), this._maxy = n.getMaxY()) : (n._minx < this._minx && (this._minx = n._minx), n._maxx > this._maxx && (this._maxx = n._maxx), n._miny < this._miny && (this._miny = n._miny), n._maxy > this._maxy && (this._maxy = n._maxy));
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								this.isNull() ? (this._minx = r, this._maxx = r, this._miny = i, this._maxy = i) : (r < this._minx && (this._minx = r), r > this._maxx && (this._maxx = r), i < this._miny && (this._miny = i), i > this._maxy && (this._maxy = i));
							}
						}
					},
					{
						key: "minExtent",
						value: function() {
							if (this.isNull()) return 0;
							var t = this.getWidth(), e = this.getHeight();
							return t < e ? t : e;
						}
					},
					{
						key: "getWidth",
						value: function() {
							return this.isNull() ? 0 : this._maxx - this._minx;
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t;
							return this.isNull() ? e.isNull() ? 0 : -1 : e.isNull() ? 1 : this._minx < e._minx ? -1 : this._minx > e._minx ? 1 : this._miny < e._miny ? -1 : this._miny > e._miny ? 1 : this._maxx < e._maxx ? -1 : this._maxx > e._maxx ? 1 : this._maxy < e._maxy ? -1 : this._maxy > e._maxy ? 1 : 0;
						}
					},
					{
						key: "translate",
						value: function(t, e) {
							if (this.isNull()) return null;
							this.init(this.getMinX() + t, this.getMaxX() + t, this.getMinY() + e, this.getMaxY() + e);
						}
					},
					{
						key: "copy",
						value: function() {
							return new t(this);
						}
					},
					{
						key: "toString",
						value: function() {
							return "Env[" + this._minx + " : " + this._maxx + ", " + this._miny + " : " + this._maxy + "]";
						}
					},
					{
						key: "setToNull",
						value: function() {
							this._minx = 0, this._maxx = -1, this._miny = 0, this._maxy = -1;
						}
					},
					{
						key: "disjoint",
						value: function(t) {
							return !(!this.isNull() && !t.isNull()) || t._minx > this._maxx || t._maxx < this._minx || t._miny > this._maxy || t._maxy < this._miny;
						}
					},
					{
						key: "getHeight",
						value: function() {
							return this.isNull() ? 0 : this._maxy - this._miny;
						}
					},
					{
						key: "maxExtent",
						value: function() {
							if (this.isNull()) return 0;
							var t = this.getWidth(), e = this.getHeight();
							return t > e ? t : e;
						}
					},
					{
						key: "expandBy",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.expandBy(t, t);
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								if (this.isNull()) return null;
								this._minx -= e, this._maxx += e, this._miny -= n, this._maxy += n, (this._minx > this._maxx || this._miny > this._maxy) && this.setToNull();
							}
						}
					},
					{
						key: "contains",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof t) {
									var e = arguments[0];
									return this.covers(e);
								}
								if (arguments[0] instanceof B) {
									var n = arguments[0];
									return this.covers(n);
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								return this.covers(r, i);
							}
						}
					},
					{
						key: "centre",
						value: function() {
							return this.isNull() ? null : new B((this.getMinX() + this.getMaxX()) / 2, (this.getMinY() + this.getMaxY()) / 2);
						}
					},
					{
						key: "init",
						value: function() {
							if (0 === arguments.length) this.setToNull();
							else if (1 === arguments.length) {
								if (arguments[0] instanceof B) {
									var e = arguments[0];
									this.init(e.x, e.x, e.y, e.y);
								} else if (arguments[0] instanceof t) {
									var n = arguments[0];
									this._minx = n._minx, this._maxx = n._maxx, this._miny = n._miny, this._maxy = n._maxy;
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								this.init(r.x, i.x, r.y, i.y);
							} else if (4 === arguments.length) {
								var o = arguments[0], s = arguments[1], a = arguments[2], u = arguments[3];
								o < s ? (this._minx = o, this._maxx = s) : (this._minx = s, this._maxx = o), a < u ? (this._miny = a, this._maxy = u) : (this._miny = u, this._maxy = a);
							}
						}
					},
					{
						key: "getMaxY",
						value: function() {
							return this._maxy;
						}
					},
					{
						key: "distance",
						value: function(t) {
							if (this.intersects(t)) return 0;
							var e = 0;
							this._maxx < t._minx ? e = t._minx - this._maxx : this._minx > t._maxx && (e = this._minx - t._maxx);
							var n = 0;
							return this._maxy < t._miny ? n = t._miny - this._maxy : this._miny > t._maxy && (n = this._miny - t._maxy), 0 === e ? n : 0 === n ? e : Math.sqrt(e * e + n * n);
						}
					},
					{
						key: "hashCode",
						value: function() {
							var t = 17;
							return 37 * (t = 37 * (t = 37 * (t = 37 * t + B.hashCode(this._minx)) + B.hashCode(this._maxx)) + B.hashCode(this._miny)) + B.hashCode(this._maxy);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [E, b];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._minx = null, this._maxx = null, this._miny = null, this._maxy = null, 0 === arguments.length) this.init();
						else if (1 === arguments.length) {
							if (arguments[0] instanceof B) {
								var e = arguments[0];
								this.init(e.x, e.x, e.y, e.y);
							} else if (arguments[0] instanceof t) {
								var n = arguments[0];
								this.init(n);
							}
						} else if (2 === arguments.length) {
							var r = arguments[0], i = arguments[1];
							this.init(r.x, i.x, r.y, i.y);
						} else if (4 === arguments.length) {
							var o = arguments[0], s = arguments[1], a = arguments[2], u = arguments[3];
							this.init(o, s, a, u);
						}
					}
				}, {
					key: "intersects",
					value: function() {
						if (3 === arguments.length) {
							var t = arguments[0], e = arguments[1], n = arguments[2];
							return n.x >= (t.x < e.x ? t.x : e.x) && n.x <= (t.x > e.x ? t.x : e.x) && n.y >= (t.y < e.y ? t.y : e.y) && n.y <= (t.y > e.y ? t.y : e.y);
						}
						if (4 === arguments.length) {
							var r = arguments[0], i = arguments[1], o = arguments[2], s = arguments[3], a = Math.min(o.x, s.x), u = Math.max(o.x, s.x), l = Math.min(r.x, i.x), c = Math.max(r.x, i.x);
							return !(l > u || c < a || (a = Math.min(o.y, s.y), u = Math.max(o.y, s.y), l = Math.min(r.y, i.y), c = Math.max(r.y, i.y), l > u || c < a));
						}
					}
				}]);
			}(), j = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "isGeometryCollection",
						value: function() {
							return this.getTypeCode() === t.TYPECODE_GEOMETRYCOLLECTION;
						}
					},
					{
						key: "getFactory",
						value: function() {
							return this._factory;
						}
					},
					{
						key: "getGeometryN",
						value: function(t) {
							return this;
						}
					},
					{
						key: "getArea",
						value: function() {
							return 0;
						}
					},
					{
						key: "isRectangle",
						value: function() {
							return !1;
						}
					},
					{
						key: "equalsExact",
						value: function(t) {
							return this === t || this.equalsExact(t, 0);
						}
					},
					{
						key: "geometryChanged",
						value: function() {
							this.apply(t.geometryChangedFilter);
						}
					},
					{
						key: "geometryChangedAction",
						value: function() {
							this._envelope = null;
						}
					},
					{
						key: "equalsNorm",
						value: function(t) {
							return null !== t && this.norm().equalsExact(t.norm());
						}
					},
					{
						key: "getLength",
						value: function() {
							return 0;
						}
					},
					{
						key: "getNumGeometries",
						value: function() {
							return 1;
						}
					},
					{
						key: "compareTo",
						value: function() {
							var t;
							if (1 === arguments.length) {
								var e = arguments[0];
								return t = e, this.getTypeCode() !== t.getTypeCode() ? this.getTypeCode() - t.getTypeCode() : this.isEmpty() && t.isEmpty() ? 0 : this.isEmpty() ? -1 : t.isEmpty() ? 1 : this.compareToSameClass(e);
							}
							if (2 === arguments.length) {
								var n = arguments[0], r = arguments[1];
								return t = n, this.getTypeCode() !== t.getTypeCode() ? this.getTypeCode() - t.getTypeCode() : this.isEmpty() && t.isEmpty() ? 0 : this.isEmpty() ? -1 : t.isEmpty() ? 1 : this.compareToSameClass(n, r);
							}
						}
					},
					{
						key: "getUserData",
						value: function() {
							return this._userData;
						}
					},
					{
						key: "getSRID",
						value: function() {
							return this._SRID;
						}
					},
					{
						key: "getEnvelope",
						value: function() {
							return this.getFactory().toGeometry(this.getEnvelopeInternal());
						}
					},
					{
						key: "checkNotGeometryCollection",
						value: function(e) {
							if (e.getTypeCode() === t.TYPECODE_GEOMETRYCOLLECTION) throw new _("This method does not support GeometryCollection arguments");
						}
					},
					{
						key: "equal",
						value: function(t, e, n) {
							return 0 === n ? t.equals(e) : t.distance(e) <= n;
						}
					},
					{
						key: "norm",
						value: function() {
							var t = this.copy();
							return t.normalize(), t;
						}
					},
					{
						key: "reverse",
						value: function() {
							var t = this.reverseInternal();
							return null != this.envelope && (t.envelope = this.envelope.copy()), t.setSRID(this.getSRID()), t;
						}
					},
					{
						key: "copy",
						value: function() {
							var t = this.copyInternal();
							return t.envelope = null == this._envelope ? null : this._envelope.copy(), t._SRID = this._SRID, t._userData = this._userData, t;
						}
					},
					{
						key: "getPrecisionModel",
						value: function() {
							return this._factory.getPrecisionModel();
						}
					},
					{
						key: "getEnvelopeInternal",
						value: function() {
							return null === this._envelope && (this._envelope = this.computeEnvelopeInternal()), new Y(this._envelope);
						}
					},
					{
						key: "setSRID",
						value: function(t) {
							this._SRID = t;
						}
					},
					{
						key: "setUserData",
						value: function(t) {
							this._userData = t;
						}
					},
					{
						key: "compare",
						value: function(t, e) {
							for (var n = t.iterator(), r = e.iterator(); n.hasNext() && r.hasNext();) {
								var i = n.next(), o = r.next(), s = i.compareTo(o);
								if (0 !== s) return s;
							}
							return n.hasNext() ? 1 : r.hasNext() ? -1 : 0;
						}
					},
					{
						key: "hashCode",
						value: function() {
							return this.getEnvelopeInternal().hashCode();
						}
					},
					{
						key: "isEquivalentClass",
						value: function(t) {
							return this.getClass() === t.getClass();
						}
					},
					{
						key: "isGeometryCollectionOrDerived",
						value: function() {
							return this.getTypeCode() === t.TYPECODE_GEOMETRYCOLLECTION || this.getTypeCode() === t.TYPECODE_MULTIPOINT || this.getTypeCode() === t.TYPECODE_MULTILINESTRING || this.getTypeCode() === t.TYPECODE_MULTIPOLYGON;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [
								w,
								E,
								b
							];
						}
					},
					{
						key: "getClass",
						value: function() {
							return t;
						}
					}
				], [{
					key: "hasNonEmptyElements",
					value: function(t) {
						for (var e = 0; e < t.length; e++) if (!t[e].isEmpty()) return !0;
						return !1;
					}
				}, {
					key: "hasNullElements",
					value: function(t) {
						for (var e = 0; e < t.length; e++) if (null === t[e]) return !0;
						return !1;
					}
				}]);
			}();
			j.constructor_ = function(t) {
				t && (this._envelope = null, this._userData = null, this._factory = t, this._SRID = t.getSRID());
			}, j.TYPECODE_POINT = 0, j.TYPECODE_MULTIPOINT = 1, j.TYPECODE_LINESTRING = 2, j.TYPECODE_LINEARRING = 3, j.TYPECODE_MULTILINESTRING = 4, j.TYPECODE_POLYGON = 5, j.TYPECODE_MULTIPOLYGON = 6, j.TYPECODE_GEOMETRYCOLLECTION = 7, j.TYPENAME_POINT = "Point", j.TYPENAME_MULTIPOINT = "MultiPoint", j.TYPENAME_LINESTRING = "LineString", j.TYPENAME_LINEARRING = "LinearRing", j.TYPENAME_MULTILINESTRING = "MultiLineString", j.TYPENAME_POLYGON = "Polygon", j.TYPENAME_MULTIPOLYGON = "MultiPolygon", j.TYPENAME_GEOMETRYCOLLECTION = "GeometryCollection", j.geometryChangedFilter = {
				get interfaces_() {
					return [x];
				},
				filter: function(t) {
					t.geometryChangedAction();
				}
			};
			var X = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "toLocationSymbol",
					value: function(e) {
						switch (e) {
							case t.EXTERIOR: return "e";
							case t.BOUNDARY: return "b";
							case t.INTERIOR: return "i";
							case t.NONE: return "-";
						}
						throw new _("Unknown location value: " + e);
					}
				}]);
			}();
			X.INTERIOR = 0, X.BOUNDARY = 1, X.EXTERIOR = 2, X.NONE = -1;
			var U = o(function t() {
				n(this, t);
			}, [
				{
					key: "add",
					value: function() {}
				},
				{
					key: "addAll",
					value: function() {}
				},
				{
					key: "isEmpty",
					value: function() {}
				},
				{
					key: "iterator",
					value: function() {}
				},
				{
					key: "size",
					value: function() {}
				},
				{
					key: "toArray",
					value: function() {}
				},
				{
					key: "remove",
					value: function() {}
				}
			]), V = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ NoSuchElementException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), H = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ UnsupportedOperationException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), Z = function(t) {
				function r() {
					return n(this, r), e(this, r, arguments);
				}
				return l(r, t), o(r, [{
					key: "contains",
					value: function() {}
				}]);
			}(U), W = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r)).map = /* @__PURE__ */ new Map(), t instanceof U && i.addAll(t), i;
				}
				return l(r, t), o(r, [
					{
						key: "contains",
						value: function(t) {
							var e = t.hashCode ? t.hashCode() : t;
							return !!this.map.has(e);
						}
					},
					{
						key: "add",
						value: function(t) {
							var e = t.hashCode ? t.hashCode() : t;
							return !this.map.has(e) && !!this.map.set(e, t);
						}
					},
					{
						key: "addAll",
						value: function(t) {
							var e, n = s(t);
							try {
								for (n.s(); !(e = n.n()).done;) {
									var r = e.value;
									this.add(r);
								}
							} catch (t) {
								n.e(t);
							} finally {
								n.f();
							}
							return !0;
						}
					},
					{
						key: "remove",
						value: function() {
							throw new H();
						}
					},
					{
						key: "size",
						value: function() {
							return this.map.size;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return 0 === this.map.size;
						}
					},
					{
						key: "toArray",
						value: function() {
							return Array.from(this.map.values());
						}
					},
					{
						key: "iterator",
						value: function() {
							return new $(this.map);
						}
					},
					{
						key: Symbol.iterator,
						value: function() {
							return this.map;
						}
					}
				]);
			}(Z), $ = o(function t(e) {
				n(this, t), this.iterator = e.values();
				var r = this.iterator.next(), i = r.done, o = r.value;
				this.done = i, this.value = o;
			}, [
				{
					key: "next",
					value: function() {
						if (this.done) throw new V();
						var t = this.value, e = this.iterator.next(), n = e.done, r = e.value;
						return this.done = n, this.value = r, t;
					}
				},
				{
					key: "hasNext",
					value: function() {
						return !this.done;
					}
				},
				{
					key: "remove",
					value: function() {
						throw new H();
					}
				}
			]), J = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "opposite",
					value: function(e) {
						return e === t.LEFT ? t.RIGHT : e === t.RIGHT ? t.LEFT : e;
					}
				}]);
			}();
			J.ON = 0, J.LEFT = 1, J.RIGHT = 2;
			var K = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ EmptyStackException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), Q = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r, [t])).name = Object.keys({ IndexOutOfBoundsException: r })[0], i;
				}
				return l(r, t), o(r);
			}(m), tt = function(t) {
				function r() {
					return n(this, r), e(this, r, arguments);
				}
				return l(r, t), o(r, [
					{
						key: "get",
						value: function() {}
					},
					{
						key: "set",
						value: function() {}
					},
					{
						key: "isEmpty",
						value: function() {}
					}
				]);
			}(U), et = function(t) {
				function r() {
					var t;
					return n(this, r), (t = e(this, r)).array = [], t;
				}
				return l(r, t), o(r, [
					{
						key: "add",
						value: function(t) {
							return this.array.push(t), !0;
						}
					},
					{
						key: "get",
						value: function(t) {
							if (t < 0 || t >= this.size()) throw new Q();
							return this.array[t];
						}
					},
					{
						key: "push",
						value: function(t) {
							return this.array.push(t), t;
						}
					},
					{
						key: "pop",
						value: function() {
							if (0 === this.array.length) throw new K();
							return this.array.pop();
						}
					},
					{
						key: "peek",
						value: function() {
							if (0 === this.array.length) throw new K();
							return this.array[this.array.length - 1];
						}
					},
					{
						key: "empty",
						value: function() {
							return 0 === this.array.length;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return this.empty();
						}
					},
					{
						key: "search",
						value: function(t) {
							return this.array.indexOf(t);
						}
					},
					{
						key: "size",
						value: function() {
							return this.array.length;
						}
					},
					{
						key: "toArray",
						value: function() {
							return this.array.slice();
						}
					}
				]);
			}(tt);
			function nt(t, e) {
				return t.interfaces_ && t.interfaces_.indexOf(e) > -1;
			}
			var rt = o(function t(e) {
				n(this, t), this.str = e;
			}, [
				{
					key: "append",
					value: function(t) {
						this.str += t;
					}
				},
				{
					key: "setCharAt",
					value: function(t, e) {
						this.str = this.str.substr(0, t) + e + this.str.substr(t + 1);
					}
				},
				{
					key: "toString",
					value: function() {
						return this.str;
					}
				}
			]), it = function() {
				function t(e) {
					n(this, t), this.value = e;
				}
				return o(t, [{
					key: "intValue",
					value: function() {
						return this.value;
					}
				}, {
					key: "compareTo",
					value: function(t) {
						return this.value < t ? -1 : this.value > t ? 1 : 0;
					}
				}], [
					{
						key: "compare",
						value: function(t, e) {
							return t < e ? -1 : t > e ? 1 : 0;
						}
					},
					{
						key: "isNan",
						value: function(t) {
							return Number.isNaN(t);
						}
					},
					{
						key: "valueOf",
						value: function(e) {
							return new t(e);
						}
					}
				]);
			}(), ot = o(function t() {
				n(this, t);
			}, null, [{
				key: "isWhitespace",
				value: function(t) {
					return t <= 32 && t >= 0 || 127 === t;
				}
			}, {
				key: "toUpperCase",
				value: function(t) {
					return t.toUpperCase();
				}
			}]), st = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "le",
						value: function(t) {
							return this._hi < t._hi || this._hi === t._hi && this._lo <= t._lo;
						}
					},
					{
						key: "extractSignificantDigits",
						value: function(e, n) {
							var r = this.abs(), i = t.magnitude(r._hi), o = t.TEN.pow(i);
							(r = r.divide(o)).gt(t.TEN) ? (r = r.divide(t.TEN), i += 1) : r.lt(t.ONE) && (r = r.multiply(t.TEN), i -= 1);
							for (var s = i + 1, a = new rt(), u = t.MAX_PRINT_DIGITS - 1, l = 0; l <= u; l++) {
								e && l === s && a.append(".");
								var c = Math.trunc(r._hi);
								if (c < 0) break;
								var h = !1, f = 0;
								c > 9 ? (h = !0, f = "9") : f = "0" + c, a.append(f), r = r.subtract(t.valueOf(c)).multiply(t.TEN), h && r.selfAdd(t.TEN);
								var d = !0, g = t.magnitude(r._hi);
								if (g < 0 && Math.abs(g) >= u - l && (d = !1), !d) break;
							}
							return n[0] = i, a.toString();
						}
					},
					{
						key: "sqr",
						value: function() {
							return this.multiply(this);
						}
					},
					{
						key: "doubleValue",
						value: function() {
							return this._hi + this._lo;
						}
					},
					{
						key: "subtract",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return this.add(e.negate());
							}
							if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								return this.add(-n);
							}
						}
					},
					{
						key: "equals",
						value: function() {
							if (1 === arguments.length && arguments[0] instanceof t) {
								var e = arguments[0];
								return this._hi === e._hi && this._lo === e._lo;
							}
						}
					},
					{
						key: "isZero",
						value: function() {
							return 0 === this._hi && 0 === this._lo;
						}
					},
					{
						key: "selfSubtract",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return this.isNaN() ? this : this.selfAdd(-e._hi, -e._lo);
							}
							if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								return this.isNaN() ? this : this.selfAdd(-n, 0);
							}
						}
					},
					{
						key: "getSpecialNumberString",
						value: function() {
							return this.isZero() ? "0.0" : this.isNaN() ? "NaN " : null;
						}
					},
					{
						key: "min",
						value: function(t) {
							return this.le(t) ? this : t;
						}
					},
					{
						key: "selfDivide",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof t) {
									var e = arguments[0];
									return this.selfDivide(e._hi, e._lo);
								}
								if ("number" == typeof arguments[0]) {
									var n = arguments[0];
									return this.selfDivide(n, 0);
								}
							} else if (2 === arguments.length) {
								var r, i, o, s, a = arguments[0], u = arguments[1], l = null, c = null, h = null, f = null;
								return o = this._hi / a, f = (l = (h = t.SPLIT * o) - (l = h - o)) * (c = (f = t.SPLIT * a) - (c = f - a)) - (s = o * a) + l * (i = a - c) + (r = o - l) * c + r * i, f = o + (h = (this._hi - s - f + this._lo - o * u) / a), this._hi = f, this._lo = o - f + h, this;
							}
						}
					},
					{
						key: "dump",
						value: function() {
							return "DD<" + this._hi + ", " + this._lo + ">";
						}
					},
					{
						key: "divide",
						value: function() {
							if (arguments[0] instanceof t) {
								var e, n, r, i, o = arguments[0], s = null, a = null, u = null, l = null;
								return e = (r = this._hi / o._hi) - (s = (u = t.SPLIT * r) - (s = u - r)), l = s * (a = (l = t.SPLIT * o._hi) - (a = l - o._hi)) - (i = r * o._hi) + s * (n = o._hi - a) + e * a + e * n, new t(l = r + (u = (this._hi - i - l + this._lo - r * o._lo) / o._hi), r - l + u);
							}
							if ("number" == typeof arguments[0]) {
								var c = arguments[0];
								return C.isNaN(c) ? t.createNaN() : t.copy(this).selfDivide(c, 0);
							}
						}
					},
					{
						key: "ge",
						value: function(t) {
							return this._hi > t._hi || this._hi === t._hi && this._lo >= t._lo;
						}
					},
					{
						key: "pow",
						value: function(e) {
							if (0 === e) return t.valueOf(1);
							var n = new t(this), r = t.valueOf(1), i = Math.abs(e);
							if (i > 1) for (; i > 0;) i % 2 == 1 && r.selfMultiply(n), (i /= 2) > 0 && (n = n.sqr());
							else r = n;
							return e < 0 ? r.reciprocal() : r;
						}
					},
					{
						key: "ceil",
						value: function() {
							if (this.isNaN()) return t.NaN;
							var e = Math.ceil(this._hi), n = 0;
							return e === this._hi && (n = Math.ceil(this._lo)), new t(e, n);
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t;
							return this._hi < e._hi ? -1 : this._hi > e._hi ? 1 : this._lo < e._lo ? -1 : this._lo > e._lo ? 1 : 0;
						}
					},
					{
						key: "rint",
						value: function() {
							return this.isNaN() ? this : this.add(.5).floor();
						}
					},
					{
						key: "setValue",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return this.init(e), this;
							}
							if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								return this.init(n), this;
							}
						}
					},
					{
						key: "max",
						value: function(t) {
							return this.ge(t) ? this : t;
						}
					},
					{
						key: "sqrt",
						value: function() {
							if (this.isZero()) return t.valueOf(0);
							if (this.isNegative()) return t.NaN;
							var e = 1 / Math.sqrt(this._hi), n = this._hi * e, r = t.valueOf(n), i = this.subtract(r.sqr())._hi * (.5 * e);
							return r.add(i);
						}
					},
					{
						key: "selfAdd",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof t) {
									var e = arguments[0];
									return this.selfAdd(e._hi, e._lo);
								}
								if ("number" == typeof arguments[0]) {
									var n, r, i, o, s, a = arguments[0], u = null;
									return u = (i = this._hi + a) - (o = i - this._hi), r = (s = (u = a - o + (this._hi - u)) + this._lo) + (i - (n = i + s)), this._hi = n + r, this._lo = r + (n - this._hi), this;
								}
							} else if (2 === arguments.length) {
								var l, c, h, f, d = arguments[0], g = arguments[1], p = null, y = null, v = null;
								h = this._hi + d, c = this._lo + g, y = h - (v = h - this._hi), p = c - (f = c - this._lo);
								var m = (l = h + (v = (y = d - v + (this._hi - y)) + c)) + (v = (p = g - f + (this._lo - p)) + (v + (h - l))), _ = v + (l - m);
								return this._hi = m, this._lo = _, this;
							}
						}
					},
					{
						key: "selfMultiply",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof t) {
									var e = arguments[0];
									return this.selfMultiply(e._hi, e._lo);
								}
								if ("number" == typeof arguments[0]) {
									var n = arguments[0];
									return this.selfMultiply(n, 0);
								}
							} else if (2 === arguments.length) {
								var r, i, o = arguments[0], s = arguments[1], a = null, u = null, l = null, c = null;
								a = (l = t.SPLIT * this._hi) - this._hi, c = t.SPLIT * o, a = l - a, r = this._hi - a, u = c - o;
								var h = (l = this._hi * o) + (c = a * (u = c - u) - l + a * (i = o - u) + r * u + r * i + (this._hi * s + this._lo * o)), f = c + (a = l - h);
								return this._hi = h, this._lo = f, this;
							}
						}
					},
					{
						key: "selfSqr",
						value: function() {
							return this.selfMultiply(this);
						}
					},
					{
						key: "floor",
						value: function() {
							if (this.isNaN()) return t.NaN;
							var e = Math.floor(this._hi), n = 0;
							return e === this._hi && (n = Math.floor(this._lo)), new t(e, n);
						}
					},
					{
						key: "negate",
						value: function() {
							return this.isNaN() ? this : new t(-this._hi, -this._lo);
						}
					},
					{
						key: "clone",
						value: function() {
							try {
								return null;
							} catch (t) {
								if (t instanceof CloneNotSupportedException) return null;
								throw t;
							}
						}
					},
					{
						key: "multiply",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return e.isNaN() ? t.createNaN() : t.copy(this).selfMultiply(e);
							}
							if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								return C.isNaN(n) ? t.createNaN() : t.copy(this).selfMultiply(n, 0);
							}
						}
					},
					{
						key: "isNaN",
						value: function() {
							return C.isNaN(this._hi);
						}
					},
					{
						key: "intValue",
						value: function() {
							return Math.trunc(this._hi);
						}
					},
					{
						key: "toString",
						value: function() {
							var e = t.magnitude(this._hi);
							return e >= -3 && e <= 20 ? this.toStandardNotation() : this.toSciNotation();
						}
					},
					{
						key: "toStandardNotation",
						value: function() {
							var e = this.getSpecialNumberString();
							if (null !== e) return e;
							var n = new Array(1).fill(null), r = this.extractSignificantDigits(!0, n), i = n[0] + 1, o = r;
							if ("." === r.charAt(0)) o = "0" + r;
							else if (i < 0) o = "0." + t.stringOfChar("0", -i) + r;
							else if (-1 === r.indexOf(".")) {
								var s = i - r.length;
								o = r + t.stringOfChar("0", s) + ".0";
							}
							return this.isNegative() ? "-" + o : o;
						}
					},
					{
						key: "reciprocal",
						value: function() {
							var e, n, r, i, o = null, s = null, a = null, u = null;
							e = (r = 1 / this._hi) - (o = (a = t.SPLIT * r) - (o = a - r)), s = (u = t.SPLIT * this._hi) - this._hi;
							var l = r + (a = (1 - (i = r * this._hi) - (u = o * (s = u - s) - i + o * (n = this._hi - s) + e * s + e * n) - r * this._lo) / this._hi);
							return new t(l, r - l + a);
						}
					},
					{
						key: "toSciNotation",
						value: function() {
							if (this.isZero()) return t.SCI_NOT_ZERO;
							var e = this.getSpecialNumberString();
							if (null !== e) return e;
							var n = new Array(1).fill(null), r = this.extractSignificantDigits(!1, n), i = t.SCI_NOT_EXPONENT_CHAR + n[0];
							if ("0" === r.charAt(0)) throw new IllegalStateException("Found leading zero: " + r);
							var o = "";
							r.length > 1 && (o = r.substring(1));
							var s = r.charAt(0) + "." + o;
							return this.isNegative() ? "-" + s + i : s + i;
						}
					},
					{
						key: "abs",
						value: function() {
							return this.isNaN() ? t.NaN : this.isNegative() ? this.negate() : new t(this);
						}
					},
					{
						key: "isPositive",
						value: function() {
							return this._hi > 0 || 0 === this._hi && this._lo > 0;
						}
					},
					{
						key: "lt",
						value: function(t) {
							return this._hi < t._hi || this._hi === t._hi && this._lo < t._lo;
						}
					},
					{
						key: "add",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return t.copy(this).selfAdd(e);
							}
							if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								return t.copy(this).selfAdd(n);
							}
						}
					},
					{
						key: "init",
						value: function() {
							if (1 === arguments.length) {
								if ("number" == typeof arguments[0]) {
									var e = arguments[0];
									this._hi = e, this._lo = 0;
								} else if (arguments[0] instanceof t) {
									var n = arguments[0];
									this._hi = n._hi, this._lo = n._lo;
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								this._hi = r, this._lo = i;
							}
						}
					},
					{
						key: "gt",
						value: function(t) {
							return this._hi > t._hi || this._hi === t._hi && this._lo > t._lo;
						}
					},
					{
						key: "isNegative",
						value: function() {
							return this._hi < 0 || 0 === this._hi && this._lo < 0;
						}
					},
					{
						key: "trunc",
						value: function() {
							return this.isNaN() ? t.NaN : this.isPositive() ? this.floor() : this.ceil();
						}
					},
					{
						key: "signum",
						value: function() {
							return this._hi > 0 ? 1 : this._hi < 0 ? -1 : this._lo > 0 ? 1 : this._lo < 0 ? -1 : 0;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [
								b,
								E,
								w
							];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							if (this._hi = 0, this._lo = 0, 0 === arguments.length) this.init(0);
							else if (1 === arguments.length) {
								if ("number" == typeof arguments[0]) {
									var e = arguments[0];
									this.init(e);
								} else if (arguments[0] instanceof t) {
									var n = arguments[0];
									this.init(n);
								} else if ("string" == typeof arguments[0]) {
									var r = arguments[0];
									t.constructor_.call(this, t.parse(r));
								}
							} else if (2 === arguments.length) {
								var i = arguments[0], o = arguments[1];
								this.init(i, o);
							}
						}
					},
					{
						key: "determinant",
						value: function() {
							if ("number" == typeof arguments[3] && "number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
								var e = arguments[0], n = arguments[1], r = arguments[2], i = arguments[3];
								return t.determinant(t.valueOf(e), t.valueOf(n), t.valueOf(r), t.valueOf(i));
							}
							if (arguments[3] instanceof t && arguments[2] instanceof t && arguments[0] instanceof t && arguments[1] instanceof t) {
								var o = arguments[1], s = arguments[2], a = arguments[3];
								return arguments[0].multiply(a).selfSubtract(o.multiply(s));
							}
						}
					},
					{
						key: "sqr",
						value: function(e) {
							return t.valueOf(e).selfMultiply(e);
						}
					},
					{
						key: "valueOf",
						value: function() {
							if ("string" == typeof arguments[0]) {
								var e = arguments[0];
								return t.parse(e);
							}
							if ("number" == typeof arguments[0]) return new t(arguments[0]);
						}
					},
					{
						key: "sqrt",
						value: function(e) {
							return t.valueOf(e).sqrt();
						}
					},
					{
						key: "parse",
						value: function(e) {
							for (var n = 0, r = e.length; ot.isWhitespace(e.charAt(n));) n++;
							var i = !1;
							if (n < r) {
								var o = e.charAt(n);
								"-" !== o && "+" !== o || (n++, "-" === o && (i = !0));
							}
							for (var s = new t(), a = 0, u = 0, l = 0, c = !1; !(n >= r);) {
								var h = e.charAt(n);
								if (n++, ot.isDigit(h)) {
									var f = h - "0";
									s.selfMultiply(t.TEN), s.selfAdd(f), a++;
								} else {
									if ("." !== h) {
										if ("e" === h || "E" === h) {
											var d = e.substring(n);
											try {
												l = it.parseInt(d);
											} catch (t) {
												throw t instanceof NumberFormatException ? new NumberFormatException("Invalid exponent " + d + " in string " + e) : t;
											}
											break;
										}
										throw new NumberFormatException("Unexpected character '" + h + "' at position " + n + " in string " + e);
									}
									u = a, c = !0;
								}
							}
							var g = s;
							c || (u = a);
							var p = a - u - l;
							if (0 === p) g = s;
							else if (p > 0) {
								var y = t.TEN.pow(p);
								g = s.divide(y);
							} else if (p < 0) {
								var v = t.TEN.pow(-p);
								g = s.multiply(v);
							}
							return i ? g.negate() : g;
						}
					},
					{
						key: "createNaN",
						value: function() {
							return new t(C.NaN, C.NaN);
						}
					},
					{
						key: "copy",
						value: function(e) {
							return new t(e);
						}
					},
					{
						key: "magnitude",
						value: function(t) {
							var e = Math.abs(t), n = Math.log(e) / Math.log(10), r = Math.trunc(Math.floor(n));
							return 10 * Math.pow(10, r) <= e && (r += 1), r;
						}
					},
					{
						key: "stringOfChar",
						value: function(t, e) {
							for (var n = new rt(), r = 0; r < e; r++) n.append(t);
							return n.toString();
						}
					}
				]);
			}();
			st.PI = new st(3.141592653589793, 12246467991473532e-32), st.TWO_PI = new st(6.283185307179586, 24492935982947064e-32), st.PI_2 = new st(1.5707963267948966, 6123233995736766e-32), st.E = new st(2.718281828459045, 14456468917292502e-32), st.NaN = new st(C.NaN, C.NaN), st.EPS = 123259516440783e-46, st.SPLIT = 134217729, st.MAX_PRINT_DIGITS = 32, st.TEN = st.valueOf(10), st.ONE = st.valueOf(1), st.SCI_NOT_EXPONENT_CHAR = "E", st.SCI_NOT_ZERO = "0.0E0";
			var at = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "orientationIndex",
						value: function(e, n, r) {
							var i = t.orientationIndexFilter(e, n, r);
							if (i <= 1) return i;
							var o = st.valueOf(n.x).selfAdd(-e.x), s = st.valueOf(n.y).selfAdd(-e.y), a = st.valueOf(r.x).selfAdd(-n.x), u = st.valueOf(r.y).selfAdd(-n.y);
							return o.selfMultiply(u).selfSubtract(s.selfMultiply(a)).signum();
						}
					},
					{
						key: "signOfDet2x2",
						value: function() {
							if (arguments[3] instanceof st && arguments[2] instanceof st && arguments[0] instanceof st && arguments[1] instanceof st) {
								var t = arguments[1], e = arguments[2], n = arguments[3];
								return arguments[0].multiply(n).selfSubtract(t.multiply(e)).signum();
							}
							if ("number" == typeof arguments[3] && "number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
								var r = arguments[0], i = arguments[1], o = arguments[2], s = arguments[3], a = st.valueOf(r), u = st.valueOf(i), l = st.valueOf(o), c = st.valueOf(s);
								return a.multiply(c).selfSubtract(u.multiply(l)).signum();
							}
						}
					},
					{
						key: "intersection",
						value: function(t, e, n, r) {
							var i = new st(t.y).selfSubtract(e.y), o = new st(e.x).selfSubtract(t.x), s = new st(t.x).selfMultiply(e.y).selfSubtract(new st(e.x).selfMultiply(t.y)), a = new st(n.y).selfSubtract(r.y), u = new st(r.x).selfSubtract(n.x), l = new st(n.x).selfMultiply(r.y).selfSubtract(new st(r.x).selfMultiply(n.y)), c = o.multiply(l).selfSubtract(u.multiply(s)), h = a.multiply(s).selfSubtract(i.multiply(l)), f = i.multiply(u).selfSubtract(a.multiply(o)), d = c.selfDivide(f).doubleValue(), g = h.selfDivide(f).doubleValue();
							return C.isNaN(d) || C.isInfinite(d) || C.isNaN(g) || C.isInfinite(g) ? null : new B(d, g);
						}
					},
					{
						key: "orientationIndexFilter",
						value: function(e, n, r) {
							var i = null, o = (e.x - r.x) * (n.y - r.y), s = (e.y - r.y) * (n.x - r.x), a = o - s;
							if (o > 0) {
								if (s <= 0) return t.signum(a);
								i = o + s;
							} else {
								if (!(o < 0)) return t.signum(a);
								if (s >= 0) return t.signum(a);
								i = -o - s;
							}
							var u = t.DP_SAFE_EPSILON * i;
							return a >= u || -a >= u ? t.signum(a) : 2;
						}
					},
					{
						key: "signum",
						value: function(t) {
							return t > 0 ? 1 : t < 0 ? -1 : 0;
						}
					}
				]);
			}();
			at.DP_SAFE_EPSILON = 1e-15;
			var ut = o(function t() {
				n(this, t);
			}, [
				{
					key: "getM",
					value: function(t) {
						if (this.hasM()) {
							var e = this.getDimension() - this.getMeasures();
							return this.getOrdinate(t, e);
						}
						return C.NaN;
					}
				},
				{
					key: "setOrdinate",
					value: function(t, e, n) {}
				},
				{
					key: "getZ",
					value: function(t) {
						return this.hasZ() ? this.getOrdinate(t, 2) : C.NaN;
					}
				},
				{
					key: "size",
					value: function() {}
				},
				{
					key: "getOrdinate",
					value: function(t, e) {}
				},
				{
					key: "getCoordinate",
					value: function() {}
				},
				{
					key: "getCoordinateCopy",
					value: function(t) {}
				},
				{
					key: "createCoordinate",
					value: function() {}
				},
				{
					key: "getDimension",
					value: function() {}
				},
				{
					key: "hasM",
					value: function() {
						return this.getMeasures() > 0;
					}
				},
				{
					key: "getX",
					value: function(t) {}
				},
				{
					key: "hasZ",
					value: function() {
						return this.getDimension() - this.getMeasures() > 2;
					}
				},
				{
					key: "getMeasures",
					value: function() {
						return 0;
					}
				},
				{
					key: "expandEnvelope",
					value: function(t) {}
				},
				{
					key: "copy",
					value: function() {}
				},
				{
					key: "getY",
					value: function(t) {}
				},
				{
					key: "toCoordinateArray",
					value: function() {}
				},
				{
					key: "interfaces_",
					get: function() {
						return [w];
					}
				}
			]);
			ut.X = 0, ut.Y = 1, ut.Z = 2, ut.M = 3;
			var lt = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "index",
					value: function(t, e, n) {
						return at.orientationIndex(t, e, n);
					}
				}, {
					key: "isCCW",
					value: function() {
						if (arguments[0] instanceof Array) {
							var e = arguments[0], n = e.length - 1;
							if (n < 3) throw new _("Ring has fewer than 4 points, so orientation cannot be determined");
							for (var r = e[0], i = 0, o = 1; o <= n; o++) {
								var s = e[o];
								s.y > r.y && (r = s, i = o);
							}
							var a = i;
							do
								(a -= 1) < 0 && (a = n);
							while (e[a].equals2D(r) && a !== i);
							var u = i;
							do
								u = (u + 1) % n;
							while (e[u].equals2D(r) && u !== i);
							var l = e[a], c = e[u];
							if (l.equals2D(r) || c.equals2D(r) || l.equals2D(c)) return !1;
							var h = t.index(l, r, c);
							return 0 === h ? l.x > c.x : h > 0;
						}
						if (nt(arguments[0], ut)) {
							var f = arguments[0], d = f.size() - 1;
							if (d < 3) throw new _("Ring has fewer than 4 points, so orientation cannot be determined");
							for (var g = f.getCoordinate(0), p = 0, y = 1; y <= d; y++) {
								var v = f.getCoordinate(y);
								v.y > g.y && (g = v, p = y);
							}
							var m = null, x = p;
							do
								(x -= 1) < 0 && (x = d), m = f.getCoordinate(x);
							while (m.equals2D(g) && x !== p);
							var E = null, w = p;
							do
								w = (w + 1) % d, E = f.getCoordinate(w);
							while (E.equals2D(g) && w !== p);
							if (m.equals2D(g) || E.equals2D(g) || m.equals2D(E)) return !1;
							var b = t.index(m, g, E);
							return 0 === b ? m.x > E.x : b > 0;
						}
					}
				}]);
			}();
			lt.CLOCKWISE = -1, lt.RIGHT = lt.CLOCKWISE, lt.COUNTERCLOCKWISE = 1, lt.LEFT = lt.COUNTERCLOCKWISE, lt.COLLINEAR = 0, lt.STRAIGHT = lt.COLLINEAR;
			var ct = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getCoordinate",
					value: function() {
						return this._minCoord;
					}
				},
				{
					key: "getRightmostSide",
					value: function(t, e) {
						var n = this.getRightmostSideOfSegment(t, e);
						return n < 0 && (n = this.getRightmostSideOfSegment(t, e - 1)), n < 0 && (this._minCoord = null, this.checkForRightmostCoordinate(t)), n;
					}
				},
				{
					key: "findRightmostEdgeAtVertex",
					value: function() {
						var t = this._minDe.getEdge().getCoordinates();
						F.isTrue(this._minIndex > 0 && this._minIndex < t.length, "rightmost point expected to be interior vertex of edge");
						var e = t[this._minIndex - 1], n = t[this._minIndex + 1], r = lt.index(this._minCoord, n, e), i = !1;
						(e.y < this._minCoord.y && n.y < this._minCoord.y && r === lt.COUNTERCLOCKWISE || e.y > this._minCoord.y && n.y > this._minCoord.y && r === lt.CLOCKWISE) && (i = !0), i && (this._minIndex = this._minIndex - 1);
					}
				},
				{
					key: "getRightmostSideOfSegment",
					value: function(t, e) {
						var n = t.getEdge().getCoordinates();
						if (e < 0 || e + 1 >= n.length) return -1;
						if (n[e].y === n[e + 1].y) return -1;
						var r = J.LEFT;
						return n[e].y < n[e + 1].y && (r = J.RIGHT), r;
					}
				},
				{
					key: "getEdge",
					value: function() {
						return this._orientedDe;
					}
				},
				{
					key: "checkForRightmostCoordinate",
					value: function(t) {
						for (var e = t.getEdge().getCoordinates(), n = 0; n < e.length - 1; n++) (null === this._minCoord || e[n].x > this._minCoord.x) && (this._minDe = t, this._minIndex = n, this._minCoord = e[n]);
					}
				},
				{
					key: "findRightmostEdgeAtNode",
					value: function() {
						var t = this._minDe.getNode().getEdges();
						this._minDe = t.getRightmostEdge(), this._minDe.isForward() || (this._minDe = this._minDe.getSym(), this._minIndex = this._minDe.getEdge().getCoordinates().length - 1);
					}
				},
				{
					key: "findEdge",
					value: function(t) {
						for (var e = t.iterator(); e.hasNext();) {
							var n = e.next();
							n.isForward() && this.checkForRightmostCoordinate(n);
						}
						F.isTrue(0 !== this._minIndex || this._minCoord.equals(this._minDe.getCoordinate()), "inconsistency in rightmost processing"), 0 === this._minIndex ? this.findRightmostEdgeAtNode() : this.findRightmostEdgeAtVertex(), this._orientedDe = this._minDe, this.getRightmostSide(this._minDe, this._minIndex) === J.LEFT && (this._orientedDe = this._minDe.getSym());
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._minIndex = -1, this._minCoord = null, this._minDe = null, this._orientedDe = null;
				}
			}]), ht = function(t) {
				function r(t, i) {
					var o;
					return n(this, r), (o = e(this, r, [i ? t + " [ " + i + " ]" : t])).pt = i ? new B(i) : void 0, o.name = Object.keys({ TopologyException: r })[0], o;
				}
				return l(r, t), o(r, [{
					key: "getCoordinate",
					value: function() {
						return this.pt;
					}
				}]);
			}(A), ft = o(function t() {
				n(this, t), this.array = [];
			}, [
				{
					key: "addLast",
					value: function(t) {
						this.array.push(t);
					}
				},
				{
					key: "removeFirst",
					value: function() {
						return this.array.shift();
					}
				},
				{
					key: "isEmpty",
					value: function() {
						return 0 === this.array.length;
					}
				}
			]), dt = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r)).array = [], t instanceof U && i.addAll(t), i;
				}
				return l(r, t), o(r, [
					{
						key: "interfaces_",
						get: function() {
							return [tt, U];
						}
					},
					{
						key: "ensureCapacity",
						value: function() {}
					},
					{
						key: "add",
						value: function(t) {
							return 1 === arguments.length ? this.array.push(t) : this.array.splice(arguments[0], 0, arguments[1]), !0;
						}
					},
					{
						key: "clear",
						value: function() {
							this.array = [];
						}
					},
					{
						key: "addAll",
						value: function(t) {
							var e, n = s(t);
							try {
								for (n.s(); !(e = n.n()).done;) {
									var r = e.value;
									this.array.push(r);
								}
							} catch (t) {
								n.e(t);
							} finally {
								n.f();
							}
						}
					},
					{
						key: "set",
						value: function(t, e) {
							var n = this.array[t];
							return this.array[t] = e, n;
						}
					},
					{
						key: "iterator",
						value: function() {
							return new gt(this);
						}
					},
					{
						key: "get",
						value: function(t) {
							if (t < 0 || t >= this.size()) throw new Q();
							return this.array[t];
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return 0 === this.array.length;
						}
					},
					{
						key: "sort",
						value: function(t) {
							t ? this.array.sort(function(e, n) {
								return t.compare(e, n);
							}) : this.array.sort();
						}
					},
					{
						key: "size",
						value: function() {
							return this.array.length;
						}
					},
					{
						key: "toArray",
						value: function() {
							return this.array.slice();
						}
					},
					{
						key: "remove",
						value: function(t) {
							for (var e = 0, n = this.array.length; e < n; e++) if (this.array[e] === t) return !!this.array.splice(e, 1);
							return !1;
						}
					},
					{
						key: Symbol.iterator,
						value: function() {
							return this.array.values();
						}
					}
				]);
			}(tt), gt = o(function t(e) {
				n(this, t), this.arrayList = e, this.position = 0;
			}, [
				{
					key: "next",
					value: function() {
						if (this.position === this.arrayList.size()) throw new V();
						return this.arrayList.get(this.position++);
					}
				},
				{
					key: "hasNext",
					value: function() {
						return this.position < this.arrayList.size();
					}
				},
				{
					key: "set",
					value: function(t) {
						return this.arrayList.set(this.position - 1, t);
					}
				},
				{
					key: "remove",
					value: function() {
						this.arrayList.remove(this.arrayList.get(this.position));
					}
				}
			]), pt = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "clearVisitedEdges",
					value: function() {
						for (var t = this._dirEdgeList.iterator(); t.hasNext();) t.next().setVisited(!1);
					}
				},
				{
					key: "getRightmostCoordinate",
					value: function() {
						return this._rightMostCoord;
					}
				},
				{
					key: "computeNodeDepth",
					value: function(t) {
						for (var e = null, n = t.getEdges().iterator(); n.hasNext();) {
							var r = n.next();
							if (r.isVisited() || r.getSym().isVisited()) {
								e = r;
								break;
							}
						}
						if (null === e) throw new ht("unable to find edge to compute depths at " + t.getCoordinate());
						t.getEdges().computeDepths(e);
						for (var i = t.getEdges().iterator(); i.hasNext();) {
							var o = i.next();
							o.setVisited(!0), this.copySymDepths(o);
						}
					}
				},
				{
					key: "computeDepth",
					value: function(t) {
						this.clearVisitedEdges();
						var e = this._finder.getEdge();
						e.getNode(), e.getLabel(), e.setEdgeDepths(J.RIGHT, t), this.copySymDepths(e), this.computeDepths(e);
					}
				},
				{
					key: "create",
					value: function(t) {
						this.addReachable(t), this._finder.findEdge(this._dirEdgeList), this._rightMostCoord = this._finder.getCoordinate();
					}
				},
				{
					key: "findResultEdges",
					value: function() {
						for (var t = this._dirEdgeList.iterator(); t.hasNext();) {
							var e = t.next();
							e.getDepth(J.RIGHT) >= 1 && e.getDepth(J.LEFT) <= 0 && !e.isInteriorAreaEdge() && e.setInResult(!0);
						}
					}
				},
				{
					key: "computeDepths",
					value: function(t) {
						var e = new W(), n = new ft(), r = t.getNode();
						for (n.addLast(r), e.add(r), t.setVisited(!0); !n.isEmpty();) {
							var i = n.removeFirst();
							e.add(i), this.computeNodeDepth(i);
							for (var o = i.getEdges().iterator(); o.hasNext();) {
								var s = o.next().getSym();
								if (!s.isVisited()) {
									var a = s.getNode();
									e.contains(a) || (n.addLast(a), e.add(a));
								}
							}
						}
					}
				},
				{
					key: "compareTo",
					value: function(t) {
						var e = t;
						return this._rightMostCoord.x < e._rightMostCoord.x ? -1 : this._rightMostCoord.x > e._rightMostCoord.x ? 1 : 0;
					}
				},
				{
					key: "getEnvelope",
					value: function() {
						if (null === this._env) {
							for (var t = new Y(), e = this._dirEdgeList.iterator(); e.hasNext();) for (var n = e.next().getEdge().getCoordinates(), r = 0; r < n.length - 1; r++) t.expandToInclude(n[r]);
							this._env = t;
						}
						return this._env;
					}
				},
				{
					key: "addReachable",
					value: function(t) {
						var e = new et();
						for (e.add(t); !e.empty();) {
							var n = e.pop();
							this.add(n, e);
						}
					}
				},
				{
					key: "copySymDepths",
					value: function(t) {
						var e = t.getSym();
						e.setDepth(J.LEFT, t.getDepth(J.RIGHT)), e.setDepth(J.RIGHT, t.getDepth(J.LEFT));
					}
				},
				{
					key: "add",
					value: function(t, e) {
						t.setVisited(!0), this._nodes.add(t);
						for (var n = t.getEdges().iterator(); n.hasNext();) {
							var r = n.next();
							this._dirEdgeList.add(r);
							var i = r.getSym().getNode();
							i.isVisited() || e.push(i);
						}
					}
				},
				{
					key: "getNodes",
					value: function() {
						return this._nodes;
					}
				},
				{
					key: "getDirectedEdges",
					value: function() {
						return this._dirEdgeList;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [E];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._finder = null, this._dirEdgeList = new dt(), this._nodes = new dt(), this._rightMostCoord = null, this._env = null, this._finder = new ct();
				}
			}]), yt = o(function t() {
				n(this, t);
			}, null, [{
				key: "intersection",
				value: function(t, e, n, r) {
					var i = t.x < e.x ? t.x : e.x, o = t.y < e.y ? t.y : e.y, s = t.x > e.x ? t.x : e.x, a = t.y > e.y ? t.y : e.y, u = n.x < r.x ? n.x : r.x, l = n.y < r.y ? n.y : r.y, c = n.x > r.x ? n.x : r.x, h = n.y > r.y ? n.y : r.y, f = ((i > u ? i : u) + (s < c ? s : c)) / 2, d = ((o > l ? o : l) + (a < h ? a : h)) / 2, g = t.x - f, p = t.y - d, y = e.x - f, v = e.y - d, m = n.x - f, _ = n.y - d, x = r.x - f, E = r.y - d, w = p - v, b = y - g, k = g * v - y * p, I = _ - E, N = x - m, M = m * E - x * _, S = w * N - I * b, L = (b * M - N * k) / S, P = (I * k - w * M) / S;
					return C.isNaN(L) || C.isInfinite(L) || C.isNaN(P) || C.isInfinite(P) ? null : new B(L + f, P + d);
				}
			}]), vt = o(function t() {
				n(this, t);
			}, null, [{
				key: "arraycopy",
				value: function(t, e, n, r, i) {
					for (var o = 0, s = e; s < e + i; s++) n[r + o] = t[s], o++;
				}
			}, {
				key: "getProperty",
				value: function(t) {
					return { "line.separator": "\n" }[t];
				}
			}]), mt = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "log10",
						value: function(e) {
							var n = Math.log(e);
							return C.isInfinite(n) || C.isNaN(n) ? n : n / t.LOG_10;
						}
					},
					{
						key: "min",
						value: function(t, e, n, r) {
							var i = t;
							return e < i && (i = e), n < i && (i = n), r < i && (i = r), i;
						}
					},
					{
						key: "clamp",
						value: function() {
							if ("number" == typeof arguments[2] && "number" == typeof arguments[0] && "number" == typeof arguments[1]) {
								var t = arguments[0], e = arguments[1], n = arguments[2];
								return t < e ? e : t > n ? n : t;
							}
							if (Number.isInteger(arguments[2]) && Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
								var r = arguments[0], i = arguments[1], o = arguments[2];
								return r < i ? i : r > o ? o : r;
							}
						}
					},
					{
						key: "wrap",
						value: function(t, e) {
							return t < 0 ? e - -t % e : t % e;
						}
					},
					{
						key: "max",
						value: function() {
							if (3 === arguments.length) {
								var t = arguments[1], e = arguments[2], n = arguments[0];
								return t > n && (n = t), e > n && (n = e), n;
							}
							if (4 === arguments.length) {
								var r = arguments[1], i = arguments[2], o = arguments[3], s = arguments[0];
								return r > s && (s = r), i > s && (s = i), o > s && (s = o), s;
							}
						}
					},
					{
						key: "average",
						value: function(t, e) {
							return (t + e) / 2;
						}
					}
				]);
			}();
			mt.LOG_10 = Math.log(10);
			var _t = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "segmentToSegment",
						value: function(e, n, r, i) {
							if (e.equals(n)) return t.pointToSegment(e, r, i);
							if (r.equals(i)) return t.pointToSegment(i, e, n);
							var o = !1;
							if (Y.intersects(e, n, r, i)) {
								var s = (n.x - e.x) * (i.y - r.y) - (n.y - e.y) * (i.x - r.x);
								if (0 === s) o = !0;
								else {
									var a = (e.y - r.y) * (i.x - r.x) - (e.x - r.x) * (i.y - r.y), u = ((e.y - r.y) * (n.x - e.x) - (e.x - r.x) * (n.y - e.y)) / s, l = a / s;
									(l < 0 || l > 1 || u < 0 || u > 1) && (o = !0);
								}
							} else o = !0;
							return o ? mt.min(t.pointToSegment(e, r, i), t.pointToSegment(n, r, i), t.pointToSegment(r, e, n), t.pointToSegment(i, e, n)) : 0;
						}
					},
					{
						key: "pointToSegment",
						value: function(t, e, n) {
							if (e.x === n.x && e.y === n.y) return t.distance(e);
							var r = (n.x - e.x) * (n.x - e.x) + (n.y - e.y) * (n.y - e.y), i = ((t.x - e.x) * (n.x - e.x) + (t.y - e.y) * (n.y - e.y)) / r;
							if (i <= 0) return t.distance(e);
							if (i >= 1) return t.distance(n);
							var o = ((e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y)) / r;
							return Math.abs(o) * Math.sqrt(r);
						}
					},
					{
						key: "pointToLinePerpendicular",
						value: function(t, e, n) {
							var r = (n.x - e.x) * (n.x - e.x) + (n.y - e.y) * (n.y - e.y), i = ((e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y)) / r;
							return Math.abs(i) * Math.sqrt(r);
						}
					},
					{
						key: "pointToSegmentString",
						value: function(e, n) {
							if (0 === n.length) throw new _("Line array must contain at least one vertex");
							for (var r = e.distance(n[0]), i = 0; i < n.length - 1; i++) {
								var o = t.pointToSegment(e, n[i], n[i + 1]);
								o < r && (r = o);
							}
							return r;
						}
					}
				]);
			}(), xt = o(function t() {
				n(this, t);
			}, [{
				key: "create",
				value: function() {
					if (1 === arguments.length) arguments[0] instanceof Array || nt(arguments[0], ut);
					else if (2 === arguments.length);
					else if (3 === arguments.length) {
						var t = arguments[0], e = arguments[1];
						return this.create(t, e);
					}
				}
			}]), Et = o(function t() {
				n(this, t);
			}, [{
				key: "filter",
				value: function(t) {}
			}]), wt = o(function t() {
				n(this, t);
			}, null, [{
				key: "ofLine",
				value: function(t) {
					var e = t.size();
					if (e <= 1) return 0;
					var n = 0, r = new B();
					t.getCoordinate(0, r);
					for (var i = r.x, o = r.y, s = 1; s < e; s++) {
						t.getCoordinate(s, r);
						var a = r.x, u = r.y, l = a - i, c = u - o;
						n += Math.sqrt(l * l + c * c), i = a, o = u;
					}
					return n;
				}
			}]), bt = o(function t() {
				n(this, t);
			}), kt = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "copyCoord",
						value: function(t, e, n, r) {
							for (var i = Math.min(t.getDimension(), n.getDimension()), o = 0; o < i; o++) n.setOrdinate(r, o, t.getOrdinate(e, o));
						}
					},
					{
						key: "isRing",
						value: function(t) {
							var e = t.size();
							return 0 === e || !(e <= 3) && t.getOrdinate(0, ut.X) === t.getOrdinate(e - 1, ut.X) && t.getOrdinate(0, ut.Y) === t.getOrdinate(e - 1, ut.Y);
						}
					},
					{
						key: "scroll",
						value: function() {
							if (2 === arguments.length) {
								if (nt(arguments[0], ut) && Number.isInteger(arguments[1])) {
									var e = arguments[0], n = arguments[1];
									t.scroll(e, n, t.isRing(e));
								} else if (nt(arguments[0], ut) && arguments[1] instanceof B) {
									var r = arguments[0], i = arguments[1], o = t.indexOf(i, r);
									if (o <= 0) return null;
									t.scroll(r, o);
								}
							} else if (3 === arguments.length) {
								var s = arguments[0], a = arguments[1], u = arguments[2];
								if (a <= 0) return null;
								for (var l = s.copy(), c = u ? s.size() - 1 : s.size(), h = 0; h < c; h++) for (var f = 0; f < s.getDimension(); f++) s.setOrdinate(h, f, l.getOrdinate((a + h) % c, f));
								if (u) for (var d = 0; d < s.getDimension(); d++) s.setOrdinate(c, d, s.getOrdinate(0, d));
							}
						}
					},
					{
						key: "isEqual",
						value: function(t, e) {
							var n = t.size();
							if (n !== e.size()) return !1;
							for (var r = Math.min(t.getDimension(), e.getDimension()), i = 0; i < n; i++) for (var o = 0; o < r; o++) {
								var s = t.getOrdinate(i, o), a = e.getOrdinate(i, o);
								if (!(t.getOrdinate(i, o) === e.getOrdinate(i, o) || C.isNaN(s) && C.isNaN(a))) return !1;
							}
							return !0;
						}
					},
					{
						key: "minCoordinateIndex",
						value: function() {
							if (1 === arguments.length) {
								var e = arguments[0];
								return t.minCoordinateIndex(e, 0, e.size() - 1);
							}
							if (3 === arguments.length) {
								for (var n = arguments[0], r = arguments[2], i = -1, o = null, s = arguments[1]; s <= r; s++) {
									var a = n.getCoordinate(s);
									(null === o || o.compareTo(a) > 0) && (o = a, i = s);
								}
								return i;
							}
						}
					},
					{
						key: "extend",
						value: function(e, n, r) {
							var i = e.create(r, n.getDimension()), o = n.size();
							if (t.copy(n, 0, i, 0, o), o > 0) for (var s = o; s < r; s++) t.copy(n, o - 1, i, s, 1);
							return i;
						}
					},
					{
						key: "reverse",
						value: function(e) {
							for (var n = e.size() - 1, r = Math.trunc(n / 2), i = 0; i <= r; i++) t.swap(e, i, n - i);
						}
					},
					{
						key: "swap",
						value: function(t, e, n) {
							if (e === n) return null;
							for (var r = 0; r < t.getDimension(); r++) {
								var i = t.getOrdinate(e, r);
								t.setOrdinate(e, r, t.getOrdinate(n, r)), t.setOrdinate(n, r, i);
							}
						}
					},
					{
						key: "copy",
						value: function(e, n, r, i, o) {
							for (var s = 0; s < o; s++) t.copyCoord(e, n + s, r, i + s);
						}
					},
					{
						key: "ensureValidRing",
						value: function(e, n) {
							var r = n.size();
							return 0 === r ? n : r <= 3 ? t.createClosedRing(e, n, 4) : n.getOrdinate(0, ut.X) === n.getOrdinate(r - 1, ut.X) && n.getOrdinate(0, ut.Y) === n.getOrdinate(r - 1, ut.Y) ? n : t.createClosedRing(e, n, r + 1);
						}
					},
					{
						key: "indexOf",
						value: function(t, e) {
							for (var n = 0; n < e.size(); n++) if (t.x === e.getOrdinate(n, ut.X) && t.y === e.getOrdinate(n, ut.Y)) return n;
							return -1;
						}
					},
					{
						key: "createClosedRing",
						value: function(e, n, r) {
							var i = e.create(r, n.getDimension()), o = n.size();
							t.copy(n, 0, i, 0, o);
							for (var s = o; s < r; s++) t.copy(n, 0, i, s, 1);
							return i;
						}
					},
					{
						key: "minCoordinate",
						value: function(t) {
							for (var e = null, n = 0; n < t.size(); n++) {
								var r = t.getCoordinate(n);
								(null === e || e.compareTo(r) > 0) && (e = r);
							}
							return e;
						}
					}
				]);
			}(), It = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "toDimensionSymbol",
					value: function(e) {
						switch (e) {
							case t.FALSE: return t.SYM_FALSE;
							case t.TRUE: return t.SYM_TRUE;
							case t.DONTCARE: return t.SYM_DONTCARE;
							case t.P: return t.SYM_P;
							case t.L: return t.SYM_L;
							case t.A: return t.SYM_A;
						}
						throw new _("Unknown dimension value: " + e);
					}
				}, {
					key: "toDimensionValue",
					value: function(e) {
						switch (ot.toUpperCase(e)) {
							case t.SYM_FALSE: return t.FALSE;
							case t.SYM_TRUE: return t.TRUE;
							case t.SYM_DONTCARE: return t.DONTCARE;
							case t.SYM_P: return t.P;
							case t.SYM_L: return t.L;
							case t.SYM_A: return t.A;
						}
						throw new _("Unknown dimension symbol: " + e);
					}
				}]);
			}();
			It.P = 0, It.L = 1, It.A = 2, It.FALSE = -1, It.TRUE = -2, It.DONTCARE = -3, It.SYM_FALSE = "F", It.SYM_TRUE = "T", It.SYM_DONTCARE = "*", It.SYM_P = "0", It.SYM_L = "1", It.SYM_A = "2";
			var Nt = o(function t() {
				n(this, t);
			}, [{
				key: "filter",
				value: function(t) {}
			}]), Mt = o(function t() {
				n(this, t);
			}, [
				{
					key: "filter",
					value: function(t, e) {}
				},
				{
					key: "isDone",
					value: function() {}
				},
				{
					key: "isGeometryChanged",
					value: function() {}
				}
			]), St = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "computeEnvelopeInternal",
						value: function() {
							return this.isEmpty() ? new Y() : this._points.expandEnvelope(new Y());
						}
					},
					{
						key: "isRing",
						value: function() {
							return this.isClosed() && this.isSimple();
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							return this._points.toCoordinateArray();
						}
					},
					{
						key: "copyInternal",
						value: function() {
							return new r(this._points.copy(), this._factory);
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								if (!this.isEquivalentClass(t)) return !1;
								var n = t;
								if (this._points.size() !== n._points.size()) return !1;
								for (var i = 0; i < this._points.size(); i++) if (!this.equal(this._points.getCoordinate(i), n._points.getCoordinate(i), e)) return !1;
								return !0;
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "normalize",
						value: function() {
							for (var t = 0; t < Math.trunc(this._points.size() / 2); t++) {
								var e = this._points.size() - 1 - t;
								if (!this._points.getCoordinate(t).equals(this._points.getCoordinate(e))) {
									if (this._points.getCoordinate(t).compareTo(this._points.getCoordinate(e)) > 0) {
										var n = this._points.copy();
										kt.reverse(n), this._points = n;
									}
									return null;
								}
							}
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this.isEmpty() ? null : this._points.getCoordinate(0);
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return this.isClosed() ? It.FALSE : 0;
						}
					},
					{
						key: "isClosed",
						value: function() {
							return !this.isEmpty() && this.getCoordinateN(0).equals2D(this.getCoordinateN(this.getNumPoints() - 1));
						}
					},
					{
						key: "reverseInternal",
						value: function() {
							var t = this._points.copy();
							return kt.reverse(t), this.getFactory().createLineString(t);
						}
					},
					{
						key: "getEndPoint",
						value: function() {
							return this.isEmpty() ? null : this.getPointN(this.getNumPoints() - 1);
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_LINESTRING;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 1;
						}
					},
					{
						key: "getLength",
						value: function() {
							return wt.ofLine(this._points);
						}
					},
					{
						key: "getNumPoints",
						value: function() {
							return this._points.size();
						}
					},
					{
						key: "compareToSameClass",
						value: function() {
							if (1 === arguments.length) {
								for (var t = arguments[0], e = 0, n = 0; e < this._points.size() && n < t._points.size();) {
									var r = this._points.getCoordinate(e).compareTo(t._points.getCoordinate(n));
									if (0 !== r) return r;
									e++, n++;
								}
								return e < this._points.size() ? 1 : n < t._points.size() ? -1 : 0;
							}
							if (2 === arguments.length) {
								var i = arguments[0];
								return arguments[1].compare(this._points, i._points);
							}
						}
					},
					{
						key: "apply",
						value: function() {
							if (nt(arguments[0], Et)) for (var t = arguments[0], e = 0; e < this._points.size(); e++) t.filter(this._points.getCoordinate(e));
							else if (nt(arguments[0], Mt)) {
								var n = arguments[0];
								if (0 === this._points.size()) return null;
								for (var r = 0; r < this._points.size() && (n.filter(this._points, r), !n.isDone()); r++);
								n.isGeometryChanged() && this.geometryChanged();
							} else (nt(arguments[0], Nt) || nt(arguments[0], x)) && arguments[0].filter(this);
						}
					},
					{
						key: "getBoundary",
						value: function() {
							throw new H();
						}
					},
					{
						key: "isEquivalentClass",
						value: function(t) {
							return t instanceof r;
						}
					},
					{
						key: "getCoordinateN",
						value: function(t) {
							return this._points.getCoordinate(t);
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_LINESTRING;
						}
					},
					{
						key: "getCoordinateSequence",
						value: function() {
							return this._points;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return 0 === this._points.size();
						}
					},
					{
						key: "init",
						value: function(t) {
							if (null === t && (t = this.getFactory().getCoordinateSequenceFactory().create([])), 1 === t.size()) throw new _("Invalid number of points in LineString (found " + t.size() + " - must be 0 or >= 2)");
							this._points = t;
						}
					},
					{
						key: "isCoordinate",
						value: function(t) {
							for (var e = 0; e < this._points.size(); e++) if (this._points.getCoordinate(e).equals(t)) return !0;
							return !1;
						}
					},
					{
						key: "getStartPoint",
						value: function() {
							return this.isEmpty() ? null : this.getPointN(0);
						}
					},
					{
						key: "getPointN",
						value: function(t) {
							return this.getFactory().createPoint(this._points.getCoordinate(t));
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [bt];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._points = null, 0 === arguments.length);
						else if (2 === arguments.length) {
							var t = arguments[0], e = arguments[1];
							j.constructor_.call(this, e), this.init(t);
						}
					}
				}]);
			}(j), Lt = o(function t() {
				n(this, t);
			}), Pt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "computeEnvelopeInternal",
						value: function() {
							if (this.isEmpty()) return new Y();
							var t = new Y();
							return t.expandToInclude(this._coordinates.getX(0), this._coordinates.getY(0)), t;
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							return this.isEmpty() ? [] : [this.getCoordinate()];
						}
					},
					{
						key: "copyInternal",
						value: function() {
							return new r(this._coordinates.copy(), this._factory);
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								return !!this.isEquivalentClass(t) && (!(!this.isEmpty() || !t.isEmpty()) || this.isEmpty() === t.isEmpty() && this.equal(t.getCoordinate(), this.getCoordinate(), e));
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "normalize",
						value: function() {}
					},
					{
						key: "getCoordinate",
						value: function() {
							return 0 !== this._coordinates.size() ? this._coordinates.getCoordinate(0) : null;
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return It.FALSE;
						}
					},
					{
						key: "reverseInternal",
						value: function() {
							return this.getFactory().createPoint(this._coordinates.copy());
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_POINT;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 0;
						}
					},
					{
						key: "getNumPoints",
						value: function() {
							return this.isEmpty() ? 0 : 1;
						}
					},
					{
						key: "getX",
						value: function() {
							if (null === this.getCoordinate()) throw new IllegalStateException("getX called on empty Point");
							return this.getCoordinate().x;
						}
					},
					{
						key: "compareToSameClass",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return this.getCoordinate().compareTo(t.getCoordinate());
							}
							if (2 === arguments.length) {
								var e = arguments[0];
								return arguments[1].compare(this._coordinates, e._coordinates);
							}
						}
					},
					{
						key: "apply",
						value: function() {
							if (nt(arguments[0], Et)) {
								var t = arguments[0];
								if (this.isEmpty()) return null;
								t.filter(this.getCoordinate());
							} else if (nt(arguments[0], Mt)) {
								var e = arguments[0];
								if (this.isEmpty()) return null;
								e.filter(this._coordinates, 0), e.isGeometryChanged() && this.geometryChanged();
							} else (nt(arguments[0], Nt) || nt(arguments[0], x)) && arguments[0].filter(this);
						}
					},
					{
						key: "getBoundary",
						value: function() {
							return this.getFactory().createGeometryCollection();
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_POINT;
						}
					},
					{
						key: "getCoordinateSequence",
						value: function() {
							return this._coordinates;
						}
					},
					{
						key: "getY",
						value: function() {
							if (null === this.getCoordinate()) throw new IllegalStateException("getY called on empty Point");
							return this.getCoordinate().y;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return 0 === this._coordinates.size();
						}
					},
					{
						key: "init",
						value: function(t) {
							null === t && (t = this.getFactory().getCoordinateSequenceFactory().create([])), F.isTrue(t.size() <= 1), this._coordinates = t;
						}
					},
					{
						key: "isSimple",
						value: function() {
							return !0;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Lt];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._coordinates = null;
						var t = arguments[0], e = arguments[1];
						j.constructor_.call(this, e), this.init(t);
					}
				}]);
			}(j), Ot = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "ofRing",
					value: function() {
						if (arguments[0] instanceof Array) {
							var e = arguments[0];
							return Math.abs(t.ofRingSigned(e));
						}
						if (nt(arguments[0], ut)) {
							var n = arguments[0];
							return Math.abs(t.ofRingSigned(n));
						}
					}
				}, {
					key: "ofRingSigned",
					value: function() {
						if (arguments[0] instanceof Array) {
							var t = arguments[0];
							if (t.length < 3) return 0;
							for (var e = 0, n = t[0].x, r = 1; r < t.length - 1; r++) {
								var i = t[r].x - n, o = t[r + 1].y;
								e += i * (t[r - 1].y - o);
							}
							return e / 2;
						}
						if (nt(arguments[0], ut)) {
							var s = arguments[0], a = s.size();
							if (a < 3) return 0;
							var u = new B(), l = new B(), c = new B();
							s.getCoordinate(0, l), s.getCoordinate(1, c);
							var h = l.x;
							c.x -= h;
							for (var f = 0, d = 1; d < a - 1; d++) u.y = l.y, l.x = c.x, l.y = c.y, s.getCoordinate(d + 1, c), c.x -= h, f += l.x * (u.y - c.y);
							return f / 2;
						}
					}
				}]);
			}(), Tt = o(function t() {
				n(this, t);
			}, null, [
				{
					key: "sort",
					value: function() {
						var t = arguments, e = arguments[0];
						if (1 === arguments.length) e.sort(function(t, e) {
							return t.compareTo(e);
						});
						else if (2 === arguments.length) e.sort(function(e, n) {
							return t[1].compare(e, n);
						});
						else if (3 === arguments.length) {
							var n = e.slice(arguments[1], arguments[2]);
							n.sort();
							var r = e.slice(0, arguments[1]).concat(n, e.slice(arguments[2], e.length));
							e.splice(0, e.length);
							var i, o = s(r);
							try {
								for (o.s(); !(i = o.n()).done;) {
									var a = i.value;
									e.push(a);
								}
							} catch (t) {
								o.e(t);
							} finally {
								o.f();
							}
						} else if (4 === arguments.length) {
							var u = e.slice(arguments[1], arguments[2]);
							u.sort(function(e, n) {
								return t[3].compare(e, n);
							});
							var l = e.slice(0, arguments[1]).concat(u, e.slice(arguments[2], e.length));
							e.splice(0, e.length);
							var c, h = s(l);
							try {
								for (h.s(); !(c = h.n()).done;) {
									var f = c.value;
									e.push(f);
								}
							} catch (t) {
								h.e(t);
							} finally {
								h.f();
							}
						}
					}
				},
				{
					key: "asList",
					value: function(t) {
						var e, n = new dt(), r = s(t);
						try {
							for (r.s(); !(e = r.n()).done;) {
								var i = e.value;
								n.add(i);
							}
						} catch (t) {
							r.e(t);
						} finally {
							r.f();
						}
						return n;
					}
				},
				{
					key: "copyOf",
					value: function(t, e) {
						return t.slice(0, e);
					}
				}
			]), Ct = o(function t() {
				n(this, t);
			}), Rt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "computeEnvelopeInternal",
						value: function() {
							return this._shell.getEnvelopeInternal();
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							if (this.isEmpty()) return [];
							for (var t = new Array(this.getNumPoints()).fill(null), e = -1, n = this._shell.getCoordinates(), r = 0; r < n.length; r++) t[++e] = n[r];
							for (var i = 0; i < this._holes.length; i++) for (var o = this._holes[i].getCoordinates(), s = 0; s < o.length; s++) t[++e] = o[s];
							return t;
						}
					},
					{
						key: "getArea",
						value: function() {
							var t = 0;
							t += Ot.ofRing(this._shell.getCoordinateSequence());
							for (var e = 0; e < this._holes.length; e++) t -= Ot.ofRing(this._holes[e].getCoordinateSequence());
							return t;
						}
					},
					{
						key: "copyInternal",
						value: function() {
							for (var t = this._shell.copy(), e = new Array(this._holes.length).fill(null), n = 0; n < this._holes.length; n++) e[n] = this._holes[n].copy();
							return new r(t, e, this._factory);
						}
					},
					{
						key: "isRectangle",
						value: function() {
							if (0 !== this.getNumInteriorRing()) return !1;
							if (null === this._shell) return !1;
							if (5 !== this._shell.getNumPoints()) return !1;
							for (var t = this._shell.getCoordinateSequence(), e = this.getEnvelopeInternal(), n = 0; n < 5; n++) {
								var r = t.getX(n);
								if (r !== e.getMinX() && r !== e.getMaxX()) return !1;
								var i = t.getY(n);
								if (i !== e.getMinY() && i !== e.getMaxY()) return !1;
							}
							for (var o = t.getX(0), s = t.getY(0), a = 1; a <= 4; a++) {
								var u = t.getX(a), l = t.getY(a);
								if (u !== o == (l !== s)) return !1;
								o = u, s = l;
							}
							return !0;
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								if (!this.isEquivalentClass(t)) return !1;
								var n = t, i = this._shell, o = n._shell;
								if (!i.equalsExact(o, e)) return !1;
								if (this._holes.length !== n._holes.length) return !1;
								for (var s = 0; s < this._holes.length; s++) if (!this._holes[s].equalsExact(n._holes[s], e)) return !1;
								return !0;
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "normalize",
						value: function() {
							if (0 === arguments.length) {
								this._shell = this.normalized(this._shell, !0);
								for (var t = 0; t < this._holes.length; t++) this._holes[t] = this.normalized(this._holes[t], !1);
								Tt.sort(this._holes);
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								if (e.isEmpty()) return null;
								var r = e.getCoordinateSequence(), i = kt.minCoordinateIndex(r, 0, r.size() - 2);
								kt.scroll(r, i, !0), lt.isCCW(r) === n && kt.reverse(r);
							}
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this._shell.getCoordinate();
						}
					},
					{
						key: "getNumInteriorRing",
						value: function() {
							return this._holes.length;
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return 1;
						}
					},
					{
						key: "reverseInternal",
						value: function() {
							for (var t = this.getExteriorRing().reverse(), e = new Array(this.getNumInteriorRing()).fill(null), n = 0; n < e.length; n++) e[n] = this.getInteriorRingN(n).reverse();
							return this.getFactory().createPolygon(t, e);
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_POLYGON;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 2;
						}
					},
					{
						key: "getLength",
						value: function() {
							var t = 0;
							t += this._shell.getLength();
							for (var e = 0; e < this._holes.length; e++) t += this._holes[e].getLength();
							return t;
						}
					},
					{
						key: "getNumPoints",
						value: function() {
							for (var t = this._shell.getNumPoints(), e = 0; e < this._holes.length; e++) t += this._holes[e].getNumPoints();
							return t;
						}
					},
					{
						key: "convexHull",
						value: function() {
							return this.getExteriorRing().convexHull();
						}
					},
					{
						key: "normalized",
						value: function(t, e) {
							var n = t.copy();
							return this.normalize(n, e), n;
						}
					},
					{
						key: "compareToSameClass",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0], e = this._shell, n = t._shell;
								return e.compareToSameClass(n);
							}
							if (2 === arguments.length) {
								var r = arguments[1], i = arguments[0], o = this._shell, s = i._shell, a = o.compareToSameClass(s, r);
								if (0 !== a) return a;
								for (var u = this.getNumInteriorRing(), l = i.getNumInteriorRing(), c = 0; c < u && c < l;) {
									var h = this.getInteriorRingN(c), f = i.getInteriorRingN(c), d = h.compareToSameClass(f, r);
									if (0 !== d) return d;
									c++;
								}
								return c < u ? 1 : c < l ? -1 : 0;
							}
						}
					},
					{
						key: "apply",
						value: function() {
							if (nt(arguments[0], Et)) {
								var t = arguments[0];
								this._shell.apply(t);
								for (var e = 0; e < this._holes.length; e++) this._holes[e].apply(t);
							} else if (nt(arguments[0], Mt)) {
								var n = arguments[0];
								if (this._shell.apply(n), !n.isDone()) for (var r = 0; r < this._holes.length && (this._holes[r].apply(n), !n.isDone()); r++);
								n.isGeometryChanged() && this.geometryChanged();
							} else if (nt(arguments[0], Nt)) arguments[0].filter(this);
							else if (nt(arguments[0], x)) {
								var i = arguments[0];
								i.filter(this), this._shell.apply(i);
								for (var o = 0; o < this._holes.length; o++) this._holes[o].apply(i);
							}
						}
					},
					{
						key: "getBoundary",
						value: function() {
							if (this.isEmpty()) return this.getFactory().createMultiLineString();
							var t = new Array(this._holes.length + 1).fill(null);
							t[0] = this._shell;
							for (var e = 0; e < this._holes.length; e++) t[e + 1] = this._holes[e];
							return t.length <= 1 ? this.getFactory().createLinearRing(t[0].getCoordinateSequence()) : this.getFactory().createMultiLineString(t);
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_POLYGON;
						}
					},
					{
						key: "getExteriorRing",
						value: function() {
							return this._shell;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return this._shell.isEmpty();
						}
					},
					{
						key: "getInteriorRingN",
						value: function(t) {
							return this._holes[t];
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Ct];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._shell = null, this._holes = null;
						var t = arguments[0], e = arguments[1], n = arguments[2];
						if (j.constructor_.call(this, n), null === t && (t = this.getFactory().createLinearRing()), null === e && (e = []), j.hasNullElements(e)) throw new _("holes must not contain null elements");
						if (t.isEmpty() && j.hasNonEmptyElements(e)) throw new _("shell is empty but holes are not");
						this._shell = t, this._holes = e;
					}
				}]);
			}(j), At = function(t) {
				function r(t) {
					var i;
					return n(this, r), (i = e(this, r)).array = [], t instanceof U && i.addAll(t), i;
				}
				return l(r, t), o(r, [
					{
						key: "contains",
						value: function(t) {
							var e, n = s(this.array);
							try {
								for (n.s(); !(e = n.n()).done;) if (0 === e.value.compareTo(t)) return !0;
							} catch (t) {
								n.e(t);
							} finally {
								n.f();
							}
							return !1;
						}
					},
					{
						key: "add",
						value: function(t) {
							if (this.contains(t)) return !1;
							for (var e = 0, n = this.array.length; e < n; e++) if (1 === this.array[e].compareTo(t)) return !!this.array.splice(e, 0, t);
							return this.array.push(t), !0;
						}
					},
					{
						key: "addAll",
						value: function(t) {
							var e, n = s(t);
							try {
								for (n.s(); !(e = n.n()).done;) {
									var r = e.value;
									this.add(r);
								}
							} catch (t) {
								n.e(t);
							} finally {
								n.f();
							}
							return !0;
						}
					},
					{
						key: "remove",
						value: function() {
							throw new H();
						}
					},
					{
						key: "size",
						value: function() {
							return this.array.length;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return 0 === this.array.length;
						}
					},
					{
						key: "toArray",
						value: function() {
							return this.array.slice();
						}
					},
					{
						key: "iterator",
						value: function() {
							return new Dt(this.array);
						}
					}
				]);
			}(function(t) {
				function r() {
					return n(this, r), e(this, r, arguments);
				}
				return l(r, t), o(r);
			}(Z)), Dt = o(function t(e) {
				n(this, t), this.array = e, this.position = 0;
			}, [
				{
					key: "next",
					value: function() {
						if (this.position === this.array.length) throw new V();
						return this.array[this.position++];
					}
				},
				{
					key: "hasNext",
					value: function() {
						return this.position < this.array.length;
					}
				},
				{
					key: "remove",
					value: function() {
						throw new H();
					}
				}
			]), Ft = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "computeEnvelopeInternal",
						value: function() {
							for (var t = new Y(), e = 0; e < this._geometries.length; e++) t.expandToInclude(this._geometries[e].getEnvelopeInternal());
							return t;
						}
					},
					{
						key: "getGeometryN",
						value: function(t) {
							return this._geometries[t];
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							for (var t = new Array(this.getNumPoints()).fill(null), e = -1, n = 0; n < this._geometries.length; n++) for (var r = this._geometries[n].getCoordinates(), i = 0; i < r.length; i++) t[++e] = r[i];
							return t;
						}
					},
					{
						key: "getArea",
						value: function() {
							for (var t = 0, e = 0; e < this._geometries.length; e++) t += this._geometries[e].getArea();
							return t;
						}
					},
					{
						key: "copyInternal",
						value: function() {
							for (var t = new Array(this._geometries.length).fill(null), e = 0; e < t.length; e++) t[e] = this._geometries[e].copy();
							return new r(t, this._factory);
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								if (!this.isEquivalentClass(t)) return !1;
								var n = t;
								if (this._geometries.length !== n._geometries.length) return !1;
								for (var i = 0; i < this._geometries.length; i++) if (!this._geometries[i].equalsExact(n._geometries[i], e)) return !1;
								return !0;
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "normalize",
						value: function() {
							for (var t = 0; t < this._geometries.length; t++) this._geometries[t].normalize();
							Tt.sort(this._geometries);
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this.isEmpty() ? null : this._geometries[0].getCoordinate();
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							for (var t = It.FALSE, e = 0; e < this._geometries.length; e++) t = Math.max(t, this._geometries[e].getBoundaryDimension());
							return t;
						}
					},
					{
						key: "reverseInternal",
						value: function() {
							for (var t = this._geometries.length, e = new dt(t), n = 0; n < t; n++) e.add(this._geometries[n].reverse());
							return this.getFactory().buildGeometry(e);
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_GEOMETRYCOLLECTION;
						}
					},
					{
						key: "getDimension",
						value: function() {
							for (var t = It.FALSE, e = 0; e < this._geometries.length; e++) t = Math.max(t, this._geometries[e].getDimension());
							return t;
						}
					},
					{
						key: "getLength",
						value: function() {
							for (var t = 0, e = 0; e < this._geometries.length; e++) t += this._geometries[e].getLength();
							return t;
						}
					},
					{
						key: "getNumPoints",
						value: function() {
							for (var t = 0, e = 0; e < this._geometries.length; e++) t += this._geometries[e].getNumPoints();
							return t;
						}
					},
					{
						key: "getNumGeometries",
						value: function() {
							return this._geometries.length;
						}
					},
					{
						key: "compareToSameClass",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0], e = new At(Tt.asList(this._geometries)), n = new At(Tt.asList(t._geometries));
								return this.compare(e, n);
							}
							if (2 === arguments.length) {
								for (var r = arguments[1], i = arguments[0], o = this.getNumGeometries(), s = i.getNumGeometries(), a = 0; a < o && a < s;) {
									var u = this.getGeometryN(a), l = i.getGeometryN(a), c = u.compareToSameClass(l, r);
									if (0 !== c) return c;
									a++;
								}
								return a < o ? 1 : a < s ? -1 : 0;
							}
						}
					},
					{
						key: "apply",
						value: function() {
							if (nt(arguments[0], Et)) for (var t = arguments[0], e = 0; e < this._geometries.length; e++) this._geometries[e].apply(t);
							else if (nt(arguments[0], Mt)) {
								var n = arguments[0];
								if (0 === this._geometries.length) return null;
								for (var r = 0; r < this._geometries.length && (this._geometries[r].apply(n), !n.isDone()); r++);
								n.isGeometryChanged() && this.geometryChanged();
							} else if (nt(arguments[0], Nt)) {
								var i = arguments[0];
								i.filter(this);
								for (var o = 0; o < this._geometries.length; o++) this._geometries[o].apply(i);
							} else if (nt(arguments[0], x)) {
								var s = arguments[0];
								s.filter(this);
								for (var a = 0; a < this._geometries.length; a++) this._geometries[a].apply(s);
							}
						}
					},
					{
						key: "getBoundary",
						value: function() {
							return j.checkNotGeometryCollection(this), F.shouldNeverReachHere(), null;
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_GEOMETRYCOLLECTION;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							for (var t = 0; t < this._geometries.length; t++) if (!this._geometries[t].isEmpty()) return !1;
							return !0;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._geometries = null, 0 === arguments.length);
						else if (2 === arguments.length) {
							var t = arguments[0], e = arguments[1];
							if (j.constructor_.call(this, e), null === t && (t = []), j.hasNullElements(t)) throw new _("geometries must not contain null elements");
							this._geometries = t;
						}
					}
				}]);
			}(j), zt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "copyInternal",
						value: function() {
							for (var t = new Array(this._geometries.length).fill(null), e = 0; e < t.length; e++) t[e] = this._geometries[e].copy();
							return new r(t, this._factory);
						}
					},
					{
						key: "isValid",
						value: function() {
							return !0;
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								return !!this.isEquivalentClass(t) && f(r, "equalsExact", this, 1).call(this, t, e);
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							if (1 === arguments.length && Number.isInteger(arguments[0])) {
								var t = arguments[0];
								return this._geometries[t].getCoordinate();
							}
							return f(r, "getCoordinate", this, 1).apply(this, arguments);
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return It.FALSE;
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_MULTIPOINT;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 0;
						}
					},
					{
						key: "getBoundary",
						value: function() {
							return this.getFactory().createGeometryCollection();
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_MULTIPOINT;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Lt];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						Ft.constructor_.call(this, t, e);
					}
				}]);
			}(Ft), qt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "copyInternal",
						value: function() {
							return new r(this._points.copy(), this._factory);
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return It.FALSE;
						}
					},
					{
						key: "isClosed",
						value: function() {
							return !!this.isEmpty() || f(r, "isClosed", this, 1).call(this);
						}
					},
					{
						key: "reverseInternal",
						value: function() {
							var t = this._points.copy();
							return kt.reverse(t), this.getFactory().createLinearRing(t);
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_LINEARRING;
						}
					},
					{
						key: "validateConstruction",
						value: function() {
							if (!this.isEmpty() && !f(r, "isClosed", this, 1).call(this)) throw new _("Points of LinearRing do not form a closed linestring");
							if (this.getCoordinateSequence().size() >= 1 && this.getCoordinateSequence().size() < r.MINIMUM_VALID_SIZE) throw new _("Invalid number of points in LinearRing (found " + this.getCoordinateSequence().size() + " - must be 0 or >= 4)");
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_LINEARRING;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						St.constructor_.call(this, t, e), this.validateConstruction();
					}
				}]);
			}(St);
			qt.MINIMUM_VALID_SIZE = 4;
			var Gt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "setOrdinate",
						value: function(t, e) {
							switch (t) {
								case r.X:
									this.x = e;
									break;
								case r.Y:
									this.y = e;
									break;
								default: throw new _("Invalid ordinate index: " + t);
							}
						}
					},
					{
						key: "getZ",
						value: function() {
							return B.NULL_ORDINATE;
						}
					},
					{
						key: "getOrdinate",
						value: function(t) {
							switch (t) {
								case r.X: return this.x;
								case r.Y: return this.y;
							}
							throw new _("Invalid ordinate index: " + t);
						}
					},
					{
						key: "setZ",
						value: function(t) {
							throw new _("CoordinateXY dimension 2 does not support z-ordinate");
						}
					},
					{
						key: "copy",
						value: function() {
							return new r(this);
						}
					},
					{
						key: "toString",
						value: function() {
							return "(" + this.x + ", " + this.y + ")";
						}
					},
					{
						key: "setCoordinate",
						value: function(t) {
							this.x = t.x, this.y = t.y, this.z = t.getZ();
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (0 === arguments.length) B.constructor_.call(this);
						else if (1 === arguments.length) {
							if (arguments[0] instanceof r) {
								var t = arguments[0];
								B.constructor_.call(this, t.x, t.y);
							} else if (arguments[0] instanceof B) {
								var e = arguments[0];
								B.constructor_.call(this, e.x, e.y);
							}
						} else if (2 === arguments.length) {
							var n = arguments[0], i = arguments[1];
							B.constructor_.call(this, n, i, B.NULL_ORDINATE);
						}
					}
				}]);
			}(B);
			Gt.X = 0, Gt.Y = 1, Gt.Z = -1, Gt.M = -1;
			var Bt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getM",
						value: function() {
							return this._m;
						}
					},
					{
						key: "setOrdinate",
						value: function(t, e) {
							switch (t) {
								case r.X:
									this.x = e;
									break;
								case r.Y:
									this.y = e;
									break;
								case r.M:
									this._m = e;
									break;
								default: throw new _("Invalid ordinate index: " + t);
							}
						}
					},
					{
						key: "setM",
						value: function(t) {
							this._m = t;
						}
					},
					{
						key: "getZ",
						value: function() {
							return B.NULL_ORDINATE;
						}
					},
					{
						key: "getOrdinate",
						value: function(t) {
							switch (t) {
								case r.X: return this.x;
								case r.Y: return this.y;
								case r.M: return this._m;
							}
							throw new _("Invalid ordinate index: " + t);
						}
					},
					{
						key: "setZ",
						value: function(t) {
							throw new _("CoordinateXY dimension 2 does not support z-ordinate");
						}
					},
					{
						key: "copy",
						value: function() {
							return new r(this);
						}
					},
					{
						key: "toString",
						value: function() {
							return "(" + this.x + ", " + this.y + " m=" + this.getM() + ")";
						}
					},
					{
						key: "setCoordinate",
						value: function(t) {
							this.x = t.x, this.y = t.y, this.z = t.getZ(), this._m = t.getM();
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._m = null, 0 === arguments.length) B.constructor_.call(this), this._m = 0;
						else if (1 === arguments.length) {
							if (arguments[0] instanceof r) {
								var t = arguments[0];
								B.constructor_.call(this, t.x, t.y), this._m = t._m;
							} else if (arguments[0] instanceof B) {
								var e = arguments[0];
								B.constructor_.call(this, e.x, e.y), this._m = this.getM();
							}
						} else if (3 === arguments.length) {
							var n = arguments[0], i = arguments[1], o = arguments[2];
							B.constructor_.call(this, n, i, B.NULL_ORDINATE), this._m = o;
						}
					}
				}]);
			}(B);
			Bt.X = 0, Bt.Y = 1, Bt.Z = -1, Bt.M = 2;
			var Yt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getM",
						value: function() {
							return this._m;
						}
					},
					{
						key: "setOrdinate",
						value: function(t, e) {
							switch (t) {
								case B.X:
									this.x = e;
									break;
								case B.Y:
									this.y = e;
									break;
								case B.Z:
									this.z = e;
									break;
								case B.M:
									this._m = e;
									break;
								default: throw new _("Invalid ordinate index: " + t);
							}
						}
					},
					{
						key: "setM",
						value: function(t) {
							this._m = t;
						}
					},
					{
						key: "getOrdinate",
						value: function(t) {
							switch (t) {
								case B.X: return this.x;
								case B.Y: return this.y;
								case B.Z: return this.getZ();
								case B.M: return this.getM();
							}
							throw new _("Invalid ordinate index: " + t);
						}
					},
					{
						key: "copy",
						value: function() {
							return new r(this);
						}
					},
					{
						key: "toString",
						value: function() {
							return "(" + this.x + ", " + this.y + ", " + this.getZ() + " m=" + this.getM() + ")";
						}
					},
					{
						key: "setCoordinate",
						value: function(t) {
							this.x = t.x, this.y = t.y, this.z = t.getZ(), this._m = t.getM();
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._m = null, 0 === arguments.length) B.constructor_.call(this), this._m = 0;
						else if (1 === arguments.length) {
							if (arguments[0] instanceof r) {
								var t = arguments[0];
								B.constructor_.call(this, t), this._m = t._m;
							} else if (arguments[0] instanceof B) {
								var e = arguments[0];
								B.constructor_.call(this, e), this._m = this.getM();
							}
						} else if (4 === arguments.length) {
							var n = arguments[0], i = arguments[1], o = arguments[2], s = arguments[3];
							B.constructor_.call(this, n, i, o), this._m = s;
						}
					}
				}]);
			}(B), jt = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "measures",
						value: function(t) {
							return t instanceof Gt ? 0 : t instanceof Bt || t instanceof Yt ? 1 : 0;
						}
					},
					{
						key: "dimension",
						value: function(t) {
							return t instanceof Gt ? 2 : t instanceof Bt ? 3 : t instanceof Yt ? 4 : 3;
						}
					},
					{
						key: "create",
						value: function() {
							if (1 === arguments.length) {
								var e = arguments[0];
								return t.create(e, 0);
							}
							if (2 === arguments.length) {
								var n = arguments[0], r = arguments[1];
								return 2 === n ? new Gt() : 3 === n && 0 === r ? new B() : 3 === n && 1 === r ? new Bt() : 4 === n && 1 === r ? new Yt() : new B();
							}
						}
					}
				]);
			}(), Xt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getCoordinate",
						value: function(t) {
							return this.get(t);
						}
					},
					{
						key: "addAll",
						value: function() {
							if (2 === arguments.length && "boolean" == typeof arguments[1] && nt(arguments[0], U)) {
								for (var t = arguments[1], e = !1, n = arguments[0].iterator(); n.hasNext();) this.add(n.next(), t), e = !0;
								return e;
							}
							return f(r, "addAll", this, 1).apply(this, arguments);
						}
					},
					{
						key: "clone",
						value: function() {
							for (var t = f(r, "clone", this, 1).call(this), e = 0; e < this.size(); e++) t.add(e, this.get(e).clone());
							return t;
						}
					},
					{
						key: "toCoordinateArray",
						value: function() {
							if (0 === arguments.length) return this.toArray(r.coordArrayType);
							if (1 === arguments.length) {
								if (arguments[0]) return this.toArray(r.coordArrayType);
								for (var t = this.size(), e = new Array(t).fill(null), n = 0; n < t; n++) e[n] = this.get(t - n - 1);
								return e;
							}
						}
					},
					{
						key: "add",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return f(r, "add", this, 1).call(this, t);
							}
							if (2 === arguments.length) {
								if (arguments[0] instanceof Array && "boolean" == typeof arguments[1]) {
									var e = arguments[0], n = arguments[1];
									return this.add(e, n, !0), !0;
								}
								if (arguments[0] instanceof B && "boolean" == typeof arguments[1]) {
									var i = arguments[0];
									if (!arguments[1] && this.size() >= 1 && this.get(this.size() - 1).equals2D(i)) return null;
									f(r, "add", this, 1).call(this, i);
								} else if (arguments[0] instanceof Object && "boolean" == typeof arguments[1]) {
									var o = arguments[0], s = arguments[1];
									return this.add(o, s), !0;
								}
							} else if (3 === arguments.length) {
								if ("boolean" == typeof arguments[2] && arguments[0] instanceof Array && "boolean" == typeof arguments[1]) {
									var a = arguments[0], u = arguments[1];
									if (arguments[2]) for (var l = 0; l < a.length; l++) this.add(a[l], u);
									else for (var c = a.length - 1; c >= 0; c--) this.add(a[c], u);
									return !0;
								}
								if ("boolean" == typeof arguments[2] && Number.isInteger(arguments[0]) && arguments[1] instanceof B) {
									var h = arguments[0], d = arguments[1];
									if (!arguments[2]) {
										var g = this.size();
										if (g > 0) {
											if (h > 0 && this.get(h - 1).equals2D(d)) return null;
											if (h < g && this.get(h).equals2D(d)) return null;
										}
									}
									f(r, "add", this, 1).call(this, h, d);
								}
							} else if (4 === arguments.length) {
								var p = arguments[0], y = arguments[1], v = arguments[2], m = arguments[3], _ = 1;
								v > m && (_ = -1);
								for (var x = v; x !== m; x += _) this.add(p[x], y);
								return !0;
							}
						}
					},
					{
						key: "closeRing",
						value: function() {
							if (this.size() > 0) {
								var t = this.get(0).copy();
								this.add(t, !1);
							}
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (0 === arguments.length);
						else if (1 === arguments.length) {
							var t = arguments[0];
							this.ensureCapacity(t.length), this.add(t, !0);
						} else if (2 === arguments.length) {
							var e = arguments[0], n = arguments[1];
							this.ensureCapacity(e.length), this.add(e, n);
						}
					}
				}]);
			}(dt);
			Xt.coordArrayType = new Array(0).fill(null);
			var Ut = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "isRing",
						value: function(t) {
							return !(t.length < 4 || !t[0].equals2D(t[t.length - 1]));
						}
					},
					{
						key: "ptNotInList",
						value: function(e, n) {
							for (var r = 0; r < e.length; r++) {
								var i = e[r];
								if (t.indexOf(i, n) < 0) return i;
							}
							return null;
						}
					},
					{
						key: "scroll",
						value: function(e, n) {
							var r = t.indexOf(n, e);
							if (r < 0) return null;
							var i = new Array(e.length).fill(null);
							vt.arraycopy(e, r, i, 0, e.length - r), vt.arraycopy(e, 0, i, e.length - r, r), vt.arraycopy(i, 0, e, 0, e.length);
						}
					},
					{
						key: "equals",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1];
								if (t === e) return !0;
								if (null === t || null === e) return !1;
								if (t.length !== e.length) return !1;
								for (var n = 0; n < t.length; n++) if (!t[n].equals(e[n])) return !1;
								return !0;
							}
							if (3 === arguments.length) {
								var r = arguments[0], i = arguments[1], o = arguments[2];
								if (r === i) return !0;
								if (null === r || null === i) return !1;
								if (r.length !== i.length) return !1;
								for (var s = 0; s < r.length; s++) if (0 !== o.compare(r[s], i[s])) return !1;
								return !0;
							}
						}
					},
					{
						key: "intersection",
						value: function(t, e) {
							for (var n = new Xt(), r = 0; r < t.length; r++) e.intersects(t[r]) && n.add(t[r], !0);
							return n.toCoordinateArray();
						}
					},
					{
						key: "measures",
						value: function(t) {
							if (null === t || 0 === t.length) return 0;
							var e, n = 0, r = s(t);
							try {
								for (r.s(); !(e = r.n()).done;) {
									var i = e.value;
									n = Math.max(n, jt.measures(i));
								}
							} catch (t) {
								r.e(t);
							} finally {
								r.f();
							}
							return n;
						}
					},
					{
						key: "hasRepeatedPoints",
						value: function(t) {
							for (var e = 1; e < t.length; e++) if (t[e - 1].equals(t[e])) return !0;
							return !1;
						}
					},
					{
						key: "removeRepeatedPoints",
						value: function(e) {
							return t.hasRepeatedPoints(e) ? new Xt(e, !1).toCoordinateArray() : e;
						}
					},
					{
						key: "reverse",
						value: function(t) {
							for (var e = t.length - 1, n = Math.trunc(e / 2), r = 0; r <= n; r++) {
								var i = t[r];
								t[r] = t[e - r], t[e - r] = i;
							}
						}
					},
					{
						key: "removeNull",
						value: function(t) {
							for (var e = 0, n = 0; n < t.length; n++) null !== t[n] && e++;
							var r = new Array(e).fill(null);
							if (0 === e) return r;
							for (var i = 0, o = 0; o < t.length; o++) null !== t[o] && (r[i++] = t[o]);
							return r;
						}
					},
					{
						key: "copyDeep",
						value: function() {
							if (1 === arguments.length) {
								for (var t = arguments[0], e = new Array(t.length).fill(null), n = 0; n < t.length; n++) e[n] = t[n].copy();
								return e;
							}
							if (5 === arguments.length) for (var r = arguments[0], i = arguments[1], o = arguments[2], s = arguments[3], a = arguments[4], u = 0; u < a; u++) o[s + u] = r[i + u].copy();
						}
					},
					{
						key: "isEqualReversed",
						value: function(t, e) {
							for (var n = 0; n < t.length; n++) {
								var r = t[n], i = e[t.length - n - 1];
								if (0 !== r.compareTo(i)) return !1;
							}
							return !0;
						}
					},
					{
						key: "envelope",
						value: function(t) {
							for (var e = new Y(), n = 0; n < t.length; n++) e.expandToInclude(t[n]);
							return e;
						}
					},
					{
						key: "toCoordinateArray",
						value: function(e) {
							return e.toArray(t.coordArrayType);
						}
					},
					{
						key: "dimension",
						value: function(t) {
							if (null === t || 0 === t.length) return 3;
							var e, n = 0, r = s(t);
							try {
								for (r.s(); !(e = r.n()).done;) {
									var i = e.value;
									n = Math.max(n, jt.dimension(i));
								}
							} catch (t) {
								r.e(t);
							} finally {
								r.f();
							}
							return n;
						}
					},
					{
						key: "atLeastNCoordinatesOrNothing",
						value: function(t, e) {
							return e.length >= t ? e : [];
						}
					},
					{
						key: "indexOf",
						value: function(t, e) {
							for (var n = 0; n < e.length; n++) if (t.equals(e[n])) return n;
							return -1;
						}
					},
					{
						key: "increasingDirection",
						value: function(t) {
							for (var e = 0; e < Math.trunc(t.length / 2); e++) {
								var n = t.length - 1 - e, r = t[e].compareTo(t[n]);
								if (0 !== r) return r;
							}
							return 1;
						}
					},
					{
						key: "compare",
						value: function(t, e) {
							for (var n = 0; n < t.length && n < e.length;) {
								var r = t[n].compareTo(e[n]);
								if (0 !== r) return r;
								n++;
							}
							return n < e.length ? -1 : n < t.length ? 1 : 0;
						}
					},
					{
						key: "minCoordinate",
						value: function(t) {
							for (var e = null, n = 0; n < t.length; n++) (null === e || e.compareTo(t[n]) > 0) && (e = t[n]);
							return e;
						}
					},
					{
						key: "extract",
						value: function(t, e, n) {
							e = mt.clamp(e, 0, t.length);
							var r = (n = mt.clamp(n, -1, t.length)) - e + 1;
							n < 0 && (r = 0), e >= t.length && (r = 0), n < e && (r = 0);
							var i = new Array(r).fill(null);
							if (0 === r) return i;
							for (var o = 0, s = e; s <= n; s++) i[o++] = t[s];
							return i;
						}
					}
				]);
			}(), Vt = o(function t() {
				n(this, t);
			}, [{
				key: "compare",
				value: function(t, e) {
					var n = t, r = e;
					return Ut.compare(n, r);
				}
			}, {
				key: "interfaces_",
				get: function() {
					return [R];
				}
			}]), Ht = o(function t() {
				n(this, t);
			}, [
				{
					key: "compare",
					value: function(t, e) {
						var n = t, r = e;
						if (n.length < r.length) return -1;
						if (n.length > r.length) return 1;
						if (0 === n.length) return 0;
						var i = Ut.compare(n, r);
						return Ut.isEqualReversed(n, r) ? 0 : i;
					}
				},
				{
					key: "OLDcompare",
					value: function(t, e) {
						var n = t, r = e;
						if (n.length < r.length) return -1;
						if (n.length > r.length) return 1;
						if (0 === n.length) return 0;
						for (var i = Ut.increasingDirection(n), o = Ut.increasingDirection(r), s = i > 0 ? 0 : n.length - 1, a = o > 0 ? 0 : n.length - 1, u = 0; u < n.length; u++) {
							var l = n[s].compareTo(r[a]);
							if (0 !== l) return l;
							s += i, a += o;
						}
						return 0;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [R];
					}
				}
			]);
			Ut.ForwardComparator = Vt, Ut.BidirectionalComparator = Ht, Ut.coordArrayType = new Array(0).fill(null);
			var Zt = o(function t(e) {
				n(this, t), this.str = e;
			}, [
				{
					key: "append",
					value: function(t) {
						this.str += t;
					}
				},
				{
					key: "setCharAt",
					value: function(t, e) {
						this.str = this.str.substr(0, t) + e + this.str.substr(t + 1);
					}
				},
				{
					key: "toString",
					value: function() {
						return this.str;
					}
				}
			]), Wt = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getM",
						value: function(t) {
							return this.hasM() ? this._coordinates[t].getM() : C.NaN;
						}
					},
					{
						key: "setOrdinate",
						value: function(t, e, n) {
							switch (e) {
								case ut.X:
									this._coordinates[t].x = n;
									break;
								case ut.Y:
									this._coordinates[t].y = n;
									break;
								default: this._coordinates[t].setOrdinate(e, n);
							}
						}
					},
					{
						key: "getZ",
						value: function(t) {
							return this.hasZ() ? this._coordinates[t].getZ() : C.NaN;
						}
					},
					{
						key: "size",
						value: function() {
							return this._coordinates.length;
						}
					},
					{
						key: "getOrdinate",
						value: function(t, e) {
							switch (e) {
								case ut.X: return this._coordinates[t].x;
								case ut.Y: return this._coordinates[t].y;
								default: return this._coordinates[t].getOrdinate(e);
							}
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return this._coordinates[t];
							}
							if (2 === arguments.length) {
								var e = arguments[0];
								arguments[1].setCoordinate(this._coordinates[e]);
							}
						}
					},
					{
						key: "getCoordinateCopy",
						value: function(t) {
							var e = this.createCoordinate();
							return e.setCoordinate(this._coordinates[t]), e;
						}
					},
					{
						key: "createCoordinate",
						value: function() {
							return jt.create(this.getDimension(), this.getMeasures());
						}
					},
					{
						key: "getDimension",
						value: function() {
							return this._dimension;
						}
					},
					{
						key: "getX",
						value: function(t) {
							return this._coordinates[t].x;
						}
					},
					{
						key: "getMeasures",
						value: function() {
							return this._measures;
						}
					},
					{
						key: "expandEnvelope",
						value: function(t) {
							for (var e = 0; e < this._coordinates.length; e++) t.expandToInclude(this._coordinates[e]);
							return t;
						}
					},
					{
						key: "copy",
						value: function() {
							for (var e = new Array(this.size()).fill(null), n = 0; n < this._coordinates.length; n++) {
								var r = this.createCoordinate();
								r.setCoordinate(this._coordinates[n]), e[n] = r;
							}
							return new t(e, this._dimension, this._measures);
						}
					},
					{
						key: "toString",
						value: function() {
							if (this._coordinates.length > 0) {
								var t = new Zt(17 * this._coordinates.length);
								t.append("("), t.append(this._coordinates[0]);
								for (var e = 1; e < this._coordinates.length; e++) t.append(", "), t.append(this._coordinates[e]);
								return t.append(")"), t.toString();
							}
							return "()";
						}
					},
					{
						key: "getY",
						value: function(t) {
							return this._coordinates[t].y;
						}
					},
					{
						key: "toCoordinateArray",
						value: function() {
							return this._coordinates;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [ut, b];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._dimension = 3, this._measures = 0, this._coordinates = null, 1 === arguments.length) {
							if (arguments[0] instanceof Array) {
								var e = arguments[0];
								t.constructor_.call(this, e, Ut.dimension(e), Ut.measures(e));
							} else if (Number.isInteger(arguments[0])) {
								var n = arguments[0];
								this._coordinates = new Array(n).fill(null);
								for (var r = 0; r < n; r++) this._coordinates[r] = new B();
							} else if (nt(arguments[0], ut)) {
								var i = arguments[0];
								if (null === i) return this._coordinates = new Array(0).fill(null), null;
								this._dimension = i.getDimension(), this._measures = i.getMeasures(), this._coordinates = new Array(i.size()).fill(null);
								for (var o = 0; o < this._coordinates.length; o++) this._coordinates[o] = i.getCoordinateCopy(o);
							}
						} else if (2 === arguments.length) {
							if (arguments[0] instanceof Array && Number.isInteger(arguments[1])) {
								var s = arguments[0], a = arguments[1];
								t.constructor_.call(this, s, a, Ut.measures(s));
							} else if (Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
								var u = arguments[0], l = arguments[1];
								this._coordinates = new Array(u).fill(null), this._dimension = l;
								for (var c = 0; c < u; c++) this._coordinates[c] = jt.create(l);
							}
						} else if (3 === arguments.length) {
							if (Number.isInteger(arguments[2]) && arguments[0] instanceof Array && Number.isInteger(arguments[1])) {
								var h = arguments[0], f = arguments[1], d = arguments[2];
								this._dimension = f, this._measures = d, this._coordinates = null === h ? new Array(0).fill(null) : h;
							} else if (Number.isInteger(arguments[2]) && Number.isInteger(arguments[0]) && Number.isInteger(arguments[1])) {
								var g = arguments[0], p = arguments[1], y = arguments[2];
								this._coordinates = new Array(g).fill(null), this._dimension = p, this._measures = y;
								for (var v = 0; v < g; v++) this._coordinates[v] = this.createCoordinate();
							}
						}
					}
				}]);
			}(), $t = function() {
				function t() {
					n(this, t);
				}
				return o(t, [
					{
						key: "readResolve",
						value: function() {
							return t.instance();
						}
					},
					{
						key: "create",
						value: function() {
							if (1 === arguments.length) {
								if (arguments[0] instanceof Array) return new Wt(arguments[0]);
								if (nt(arguments[0], ut)) return new Wt(arguments[0]);
							} else {
								if (2 === arguments.length) {
									var t = arguments[1];
									return t > 3 && (t = 3), t < 2 && (t = 2), new Wt(arguments[0], t);
								}
								if (3 === arguments.length) {
									var e = arguments[2], n = arguments[1] - e;
									return e > 1 && (e = 1), n > 3 && (n = 3), n < 2 && (n = 2), new Wt(arguments[0], n + e, e);
								}
							}
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [xt, b];
						}
					}
				], [{
					key: "instance",
					value: function() {
						return t.instanceObject;
					}
				}]);
			}();
			$t.instanceObject = new $t();
			var Jt = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "copyInternal",
						value: function() {
							for (var t = new Array(this._geometries.length).fill(null), e = 0; e < t.length; e++) t[e] = this._geometries[e].copy();
							return new r(t, this._factory);
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								return !!this.isEquivalentClass(t) && f(r, "equalsExact", this, 1).call(this, t, e);
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return 1;
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_MULTIPOLYGON;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 2;
						}
					},
					{
						key: "getBoundary",
						value: function() {
							if (this.isEmpty()) return this.getFactory().createMultiLineString();
							for (var t = new dt(), e = 0; e < this._geometries.length; e++) for (var n = this._geometries[e].getBoundary(), r = 0; r < n.getNumGeometries(); r++) t.add(n.getGeometryN(r));
							var i = new Array(t.size()).fill(null);
							return this.getFactory().createMultiLineString(t.toArray(i));
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_MULTIPOLYGON;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Ct];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						Ft.constructor_.call(this, t, e);
					}
				}]);
			}(Ft), Kt = o(function t() {
				n(this, t);
			}, [
				{
					key: "get",
					value: function() {}
				},
				{
					key: "put",
					value: function() {}
				},
				{
					key: "size",
					value: function() {}
				},
				{
					key: "values",
					value: function() {}
				},
				{
					key: "entrySet",
					value: function() {}
				}
			]), Qt = function(t) {
				function r() {
					var t;
					return n(this, r), (t = e(this, r)).map = /* @__PURE__ */ new Map(), t;
				}
				return l(r, t), o(r, [
					{
						key: "get",
						value: function(t) {
							return this.map.get(t) || null;
						}
					},
					{
						key: "put",
						value: function(t, e) {
							return this.map.set(t, e), e;
						}
					},
					{
						key: "values",
						value: function() {
							for (var t = new dt(), e = this.map.values(), n = e.next(); !n.done;) t.add(n.value), n = e.next();
							return t;
						}
					},
					{
						key: "entrySet",
						value: function() {
							var t = new W();
							return this.map.entries().forEach(function(e) {
								return t.add(e);
							}), t;
						}
					},
					{
						key: "size",
						value: function() {
							return this.map.size();
						}
					}
				]);
			}(Kt), te = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "equals",
						value: function(e) {
							if (!(e instanceof t)) return !1;
							var n = e;
							return this._modelType === n._modelType && this._scale === n._scale;
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t, n = this.getMaximumSignificantDigits(), r = e.getMaximumSignificantDigits();
							return it.compare(n, r);
						}
					},
					{
						key: "getScale",
						value: function() {
							return this._scale;
						}
					},
					{
						key: "isFloating",
						value: function() {
							return this._modelType === t.FLOATING || this._modelType === t.FLOATING_SINGLE;
						}
					},
					{
						key: "getType",
						value: function() {
							return this._modelType;
						}
					},
					{
						key: "toString",
						value: function() {
							var e = "UNKNOWN";
							return this._modelType === t.FLOATING ? e = "Floating" : this._modelType === t.FLOATING_SINGLE ? e = "Floating-Single" : this._modelType === t.FIXED && (e = "Fixed (Scale=" + this.getScale() + ")"), e;
						}
					},
					{
						key: "makePrecise",
						value: function() {
							if ("number" == typeof arguments[0]) {
								var e = arguments[0];
								return C.isNaN(e) || this._modelType === t.FLOATING_SINGLE ? e : this._modelType === t.FIXED ? Math.round(e * this._scale) / this._scale : e;
							}
							if (arguments[0] instanceof B) {
								var n = arguments[0];
								if (this._modelType === t.FLOATING) return null;
								n.x = this.makePrecise(n.x), n.y = this.makePrecise(n.y);
							}
						}
					},
					{
						key: "getMaximumSignificantDigits",
						value: function() {
							var e = 16;
							return this._modelType === t.FLOATING ? e = 16 : this._modelType === t.FLOATING_SINGLE ? e = 6 : this._modelType === t.FIXED && (e = 1 + Math.trunc(Math.ceil(Math.log(this.getScale()) / Math.log(10)))), e;
						}
					},
					{
						key: "setScale",
						value: function(t) {
							this._scale = Math.abs(t);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [b, E];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._modelType = null, this._scale = null, 0 === arguments.length) this._modelType = t.FLOATING;
						else if (1 === arguments.length) {
							if (arguments[0] instanceof ee) {
								var e = arguments[0];
								this._modelType = e, e === t.FIXED && this.setScale(1);
							} else if ("number" == typeof arguments[0]) {
								var n = arguments[0];
								this._modelType = t.FIXED, this.setScale(n);
							} else if (arguments[0] instanceof t) {
								var r = arguments[0];
								this._modelType = r._modelType, this._scale = r._scale;
							}
						}
					}
				}, {
					key: "mostPrecise",
					value: function(t, e) {
						return t.compareTo(e) >= 0 ? t : e;
					}
				}]);
			}(), ee = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "readResolve",
						value: function() {
							return t.nameToTypeMap.get(this._name);
						}
					},
					{
						key: "toString",
						value: function() {
							return this._name;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [b];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._name = null;
						var e = arguments[0];
						this._name = e, t.nameToTypeMap.put(e, this);
					}
				}]);
			}();
			ee.nameToTypeMap = new Qt(), te.Type = ee, te.FIXED = new ee("FIXED"), te.FLOATING = new ee("FLOATING"), te.FLOATING_SINGLE = new ee("FLOATING SINGLE"), te.maximumPreciseValue = 9007199254740992;
			var ne = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "copyInternal",
						value: function() {
							for (var t = new Array(this._geometries.length).fill(null), e = 0; e < t.length; e++) t[e] = this._geometries[e].copy();
							return new r(t, this._factory);
						}
					},
					{
						key: "equalsExact",
						value: function() {
							if (2 === arguments.length && "number" == typeof arguments[1] && arguments[0] instanceof j) {
								var t = arguments[0], e = arguments[1];
								return !!this.isEquivalentClass(t) && f(r, "equalsExact", this, 1).call(this, t, e);
							}
							return f(r, "equalsExact", this, 1).apply(this, arguments);
						}
					},
					{
						key: "getBoundaryDimension",
						value: function() {
							return this.isClosed() ? It.FALSE : 0;
						}
					},
					{
						key: "isClosed",
						value: function() {
							if (this.isEmpty()) return !1;
							for (var t = 0; t < this._geometries.length; t++) if (!this._geometries[t].isClosed()) return !1;
							return !0;
						}
					},
					{
						key: "getTypeCode",
						value: function() {
							return j.TYPECODE_MULTILINESTRING;
						}
					},
					{
						key: "getDimension",
						value: function() {
							return 1;
						}
					},
					{
						key: "getBoundary",
						value: function() {
							throw new H();
						}
					},
					{
						key: "getGeometryType",
						value: function() {
							return j.TYPENAME_MULTILINESTRING;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [bt];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						Ft.constructor_.call(this, t, e);
					}
				}]);
			}(Ft), re = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "createEmpty",
						value: function(t) {
							switch (t) {
								case -1: return this.createGeometryCollection();
								case 0: return this.createPoint();
								case 1: return this.createLineString();
								case 2: return this.createPolygon();
								default: throw new _("Invalid dimension: " + t);
							}
						}
					},
					{
						key: "toGeometry",
						value: function(t) {
							return t.isNull() ? this.createPoint() : t.getMinX() === t.getMaxX() && t.getMinY() === t.getMaxY() ? this.createPoint(new B(t.getMinX(), t.getMinY())) : t.getMinX() === t.getMaxX() || t.getMinY() === t.getMaxY() ? this.createLineString([new B(t.getMinX(), t.getMinY()), new B(t.getMaxX(), t.getMaxY())]) : this.createPolygon(this.createLinearRing([
								new B(t.getMinX(), t.getMinY()),
								new B(t.getMinX(), t.getMaxY()),
								new B(t.getMaxX(), t.getMaxY()),
								new B(t.getMaxX(), t.getMinY()),
								new B(t.getMinX(), t.getMinY())
							]), null);
						}
					},
					{
						key: "createLineString",
						value: function() {
							if (0 === arguments.length) return this.createLineString(this.getCoordinateSequenceFactory().create([]));
							if (1 === arguments.length) {
								if (arguments[0] instanceof Array) {
									var t = arguments[0];
									return this.createLineString(null !== t ? this.getCoordinateSequenceFactory().create(t) : null);
								}
								if (nt(arguments[0], ut)) return new St(arguments[0], this);
							}
						}
					},
					{
						key: "createMultiLineString",
						value: function() {
							return 0 === arguments.length ? new ne(null, this) : 1 === arguments.length ? new ne(arguments[0], this) : void 0;
						}
					},
					{
						key: "buildGeometry",
						value: function(e) {
							for (var n = null, r = !1, i = !1, o = e.iterator(); o.hasNext();) {
								var s = o.next(), a = s.getTypeCode();
								null === n && (n = a), a !== n && (r = !0), s instanceof Ft && (i = !0);
							}
							if (null === n) return this.createGeometryCollection();
							if (r || i) return this.createGeometryCollection(t.toGeometryArray(e));
							var u = e.iterator().next();
							if (e.size() > 1) {
								if (u instanceof Rt) return this.createMultiPolygon(t.toPolygonArray(e));
								if (u instanceof St) return this.createMultiLineString(t.toLineStringArray(e));
								if (u instanceof Pt) return this.createMultiPoint(t.toPointArray(e));
								F.shouldNeverReachHere("Unhandled geometry type: " + u.getGeometryType());
							}
							return u;
						}
					},
					{
						key: "createMultiPointFromCoords",
						value: function(t) {
							return this.createMultiPoint(null !== t ? this.getCoordinateSequenceFactory().create(t) : null);
						}
					},
					{
						key: "createPoint",
						value: function() {
							if (0 === arguments.length) return this.createPoint(this.getCoordinateSequenceFactory().create([]));
							if (1 === arguments.length) {
								if (arguments[0] instanceof B) {
									var t = arguments[0];
									return this.createPoint(null !== t ? this.getCoordinateSequenceFactory().create([t]) : null);
								}
								if (nt(arguments[0], ut)) return new Pt(arguments[0], this);
							}
						}
					},
					{
						key: "getCoordinateSequenceFactory",
						value: function() {
							return this._coordinateSequenceFactory;
						}
					},
					{
						key: "createPolygon",
						value: function() {
							if (0 === arguments.length) return this.createPolygon(null, null);
							if (1 === arguments.length) {
								if (nt(arguments[0], ut)) {
									var t = arguments[0];
									return this.createPolygon(this.createLinearRing(t));
								}
								if (arguments[0] instanceof Array) {
									var e = arguments[0];
									return this.createPolygon(this.createLinearRing(e));
								}
								if (arguments[0] instanceof qt) {
									var n = arguments[0];
									return this.createPolygon(n, null);
								}
							} else if (2 === arguments.length) return new Rt(arguments[0], arguments[1], this);
						}
					},
					{
						key: "getSRID",
						value: function() {
							return this._SRID;
						}
					},
					{
						key: "createGeometryCollection",
						value: function() {
							return 0 === arguments.length ? new Ft(null, this) : 1 === arguments.length ? new Ft(arguments[0], this) : void 0;
						}
					},
					{
						key: "getPrecisionModel",
						value: function() {
							return this._precisionModel;
						}
					},
					{
						key: "createLinearRing",
						value: function() {
							if (0 === arguments.length) return this.createLinearRing(this.getCoordinateSequenceFactory().create([]));
							if (1 === arguments.length) {
								if (arguments[0] instanceof Array) {
									var t = arguments[0];
									return this.createLinearRing(null !== t ? this.getCoordinateSequenceFactory().create(t) : null);
								}
								if (nt(arguments[0], ut)) return new qt(arguments[0], this);
							}
						}
					},
					{
						key: "createMultiPolygon",
						value: function() {
							return 0 === arguments.length ? new Jt(null, this) : 1 === arguments.length ? new Jt(arguments[0], this) : void 0;
						}
					},
					{
						key: "createMultiPoint",
						value: function() {
							if (0 === arguments.length) return new zt(null, this);
							if (1 === arguments.length) {
								if (arguments[0] instanceof Array) return new zt(arguments[0], this);
								if (nt(arguments[0], ut)) {
									var t = arguments[0];
									if (null === t) return this.createMultiPoint(new Array(0).fill(null));
									for (var e = new Array(t.size()).fill(null), n = 0; n < t.size(); n++) {
										var r = this.getCoordinateSequenceFactory().create(1, t.getDimension(), t.getMeasures());
										kt.copy(t, n, r, 0, 1), e[n] = this.createPoint(r);
									}
									return this.createMultiPoint(e);
								}
							}
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [b];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							if (this._precisionModel = null, this._coordinateSequenceFactory = null, this._SRID = null, 0 === arguments.length) t.constructor_.call(this, new te(), 0);
							else if (1 === arguments.length) {
								if (nt(arguments[0], xt)) {
									var e = arguments[0];
									t.constructor_.call(this, new te(), 0, e);
								} else if (arguments[0] instanceof te) {
									var n = arguments[0];
									t.constructor_.call(this, n, 0, t.getDefaultCoordinateSequenceFactory());
								}
							} else if (2 === arguments.length) {
								var r = arguments[0], i = arguments[1];
								t.constructor_.call(this, r, i, t.getDefaultCoordinateSequenceFactory());
							} else if (3 === arguments.length) {
								var o = arguments[0], s = arguments[1], a = arguments[2];
								this._precisionModel = o, this._coordinateSequenceFactory = a, this._SRID = s;
							}
						}
					},
					{
						key: "toMultiPolygonArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toGeometryArray",
						value: function(t) {
							if (null === t) return null;
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "getDefaultCoordinateSequenceFactory",
						value: function() {
							return $t.instance();
						}
					},
					{
						key: "toMultiLineStringArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toLineStringArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toMultiPointArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toLinearRingArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toPointArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "toPolygonArray",
						value: function(t) {
							var e = new Array(t.size()).fill(null);
							return t.toArray(e);
						}
					},
					{
						key: "createPointFromInternalCoord",
						value: function(t, e) {
							return e.getPrecisionModel().makePrecise(t), e.getFactory().createPoint(t);
						}
					}
				]);
			}(), ie = "XY", oe = {
				POINT: "Point",
				LINE_STRING: "LineString",
				LINEAR_RING: "LinearRing",
				POLYGON: "Polygon",
				MULTI_POINT: "MultiPoint",
				MULTI_LINE_STRING: "MultiLineString",
				MULTI_POLYGON: "MultiPolygon",
				GEOMETRY_COLLECTION: "GeometryCollection",
				CIRCLE: "Circle"
			}, se = "EMPTY";
			for (var ae in oe) oe[ae].toUpperCase();
			var ue = o(function t(e) {
				n(this, t), this.wkt = e, this.index_ = -1;
			}, [
				{
					key: "isAlpha_",
					value: function(t) {
						return t >= "a" && t <= "z" || t >= "A" && t <= "Z";
					}
				},
				{
					key: "isNumeric_",
					value: function(t, e) {
						return t >= "0" && t <= "9" || "." == t && !(void 0 !== e && e);
					}
				},
				{
					key: "isWhiteSpace_",
					value: function(t) {
						return " " == t || "	" == t || "\r" == t || "\n" == t;
					}
				},
				{
					key: "nextChar_",
					value: function() {
						return this.wkt.charAt(++this.index_);
					}
				},
				{
					key: "nextToken",
					value: function() {
						var t, e = this.nextChar_(), n = this.index_, r = e;
						if ("(" == e) t = 2;
						else if ("," == e) t = 5;
						else if (")" == e) t = 3;
						else if (this.isNumeric_(e) || "-" == e) t = 4, r = this.readNumber_();
						else if (this.isAlpha_(e)) t = 1, r = this.readText_();
						else {
							if (this.isWhiteSpace_(e)) return this.nextToken();
							if ("" !== e) throw new Error("Unexpected character: " + e);
							t = 6;
						}
						return {
							position: n,
							value: r,
							type: t
						};
					}
				},
				{
					key: "readNumber_",
					value: function() {
						var t, e = this.index_, n = !1, r = !1;
						do
							"." == t ? n = !0 : "e" != t && "E" != t || (r = !0), t = this.nextChar_();
						while (this.isNumeric_(t, n) || !r && ("e" == t || "E" == t) || r && ("-" == t || "+" == t));
						return parseFloat(this.wkt.substring(e, this.index_--));
					}
				},
				{
					key: "readText_",
					value: function() {
						var t, e = this.index_;
						do
							t = this.nextChar_();
						while (this.isAlpha_(t));
						return this.wkt.substring(e, this.index_--).toUpperCase();
					}
				}
			]), le = o(function t(e, r) {
				n(this, t), this.lexer_ = e, this.token_, this.layout_ = ie, this.factory = r;
			}, [
				{
					key: "consume_",
					value: function() {
						this.token_ = this.lexer_.nextToken();
					}
				},
				{
					key: "isTokenType",
					value: function(t) {
						return this.token_.type == t;
					}
				},
				{
					key: "match",
					value: function(t) {
						var e = this.isTokenType(t);
						return e && this.consume_(), e;
					}
				},
				{
					key: "parse",
					value: function() {
						return this.consume_(), this.parseGeometry_();
					}
				},
				{
					key: "parseGeometryLayout_",
					value: function() {
						var t = ie, e = this.token_;
						if (this.isTokenType(1)) {
							var n = e.value;
							"Z" === n ? t = "XYZ" : "M" === n ? t = "XYM" : "ZM" === n && (t = "XYZM"), t !== ie && this.consume_();
						}
						return t;
					}
				},
				{
					key: "parseGeometryCollectionText_",
					value: function() {
						if (this.match(2)) {
							var t = [];
							do
								t.push(this.parseGeometry_());
							while (this.match(5));
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parsePointText_",
					value: function() {
						if (this.match(2)) {
							var t = this.parsePoint_();
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return null;
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parseLineStringText_",
					value: function() {
						if (this.match(2)) {
							var t = this.parsePointList_();
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parsePolygonText_",
					value: function() {
						if (this.match(2)) {
							var t = this.parseLineStringTextList_();
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parseMultiPointText_",
					value: function() {
						var t;
						if (this.match(2)) {
							if (t = 2 == this.token_.type ? this.parsePointTextList_() : this.parsePointList_(), this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parseMultiLineStringText_",
					value: function() {
						if (this.match(2)) {
							var t = this.parseLineStringTextList_();
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parseMultiPolygonText_",
					value: function() {
						if (this.match(2)) {
							var t = this.parsePolygonTextList_();
							if (this.match(3)) return t;
						} else if (this.isEmptyGeometry_()) return [];
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parsePoint_",
					value: function() {
						for (var t = [], e = this.layout_.length, n = 0; n < e; ++n) {
							var r = this.token_;
							if (!this.match(4)) break;
							t.push(r.value);
						}
						if (t.length == e) return t;
						throw new Error(this.formatErrorMessage_());
					}
				},
				{
					key: "parsePointList_",
					value: function() {
						for (var t = [this.parsePoint_()]; this.match(5);) t.push(this.parsePoint_());
						return t;
					}
				},
				{
					key: "parsePointTextList_",
					value: function() {
						for (var t = [this.parsePointText_()]; this.match(5);) t.push(this.parsePointText_());
						return t;
					}
				},
				{
					key: "parseLineStringTextList_",
					value: function() {
						for (var t = [this.parseLineStringText_()]; this.match(5);) t.push(this.parseLineStringText_());
						return t;
					}
				},
				{
					key: "parsePolygonTextList_",
					value: function() {
						for (var t = [this.parsePolygonText_()]; this.match(5);) t.push(this.parsePolygonText_());
						return t;
					}
				},
				{
					key: "isEmptyGeometry_",
					value: function() {
						var t = this.isTokenType(1) && this.token_.value == se;
						return t && this.consume_(), t;
					}
				},
				{
					key: "formatErrorMessage_",
					value: function() {
						return "Unexpected `" + this.token_.value + "` at position " + this.token_.position + " in `" + this.lexer_.wkt + "`";
					}
				},
				{
					key: "parseGeometry_",
					value: function() {
						var t = this.factory, e = function(t) {
							return r(B, d(t));
						}, n = function(n) {
							var r = n.map(function(n) {
								return t.createLinearRing(n.map(e));
							});
							return r.length > 1 ? t.createPolygon(r[0], r.slice(1)) : t.createPolygon(r[0]);
						}, i = this.token_;
						if (this.match(1)) {
							var o = i.value;
							if (this.layout_ = this.parseGeometryLayout_(), "GEOMETRYCOLLECTION" == o) {
								var s = this.parseGeometryCollectionText_();
								return t.createGeometryCollection(s);
							}
							switch (o) {
								case "POINT":
									var a = this.parsePointText_();
									return a ? t.createPoint(r(B, d(a))) : t.createPoint();
								case "LINESTRING":
									var u = this.parseLineStringText_().map(e);
									return t.createLineString(u);
								case "LINEARRING":
									var l = this.parseLineStringText_().map(e);
									return t.createLinearRing(l);
								case "POLYGON":
									var c = this.parsePolygonText_();
									return c && 0 !== c.length ? n(c) : t.createPolygon();
								case "MULTIPOINT":
									var h = this.parseMultiPointText_();
									if (!h || 0 === h.length) return t.createMultiPoint();
									var f = h.map(e).map(function(e) {
										return t.createPoint(e);
									});
									return t.createMultiPoint(f);
								case "MULTILINESTRING":
									var g = this.parseMultiLineStringText_().map(function(n) {
										return t.createLineString(n.map(e));
									});
									return t.createMultiLineString(g);
								case "MULTIPOLYGON":
									var p = this.parseMultiPolygonText_();
									if (!p || 0 === p.length) return t.createMultiPolygon();
									var y = p.map(n);
									return t.createMultiPolygon(y);
								default: throw new Error("Invalid geometry type: " + o);
							}
						}
						throw new Error(this.formatErrorMessage_());
					}
				}
			]);
			function ce(t) {
				if (t.isEmpty()) return "";
				var e = t.getCoordinate(), n = [e.x, e.y];
				return void 0 === e.z || Number.isNaN(e.z) || n.push(e.z), void 0 === e.m || Number.isNaN(e.m) || n.push(e.m), n.join(" ");
			}
			function he(t) {
				for (var e = t.getCoordinates().map(function(t) {
					var e = [t.x, t.y];
					return void 0 === t.z || Number.isNaN(t.z) || e.push(t.z), void 0 === t.m || Number.isNaN(t.m) || e.push(t.m), e;
				}), n = [], r = 0, i = e.length; r < i; ++r) n.push(e[r].join(" "));
				return n.join(", ");
			}
			function fe(t) {
				var e = [];
				e.push("(" + he(t.getExteriorRing()) + ")");
				for (var n = 0, r = t.getNumInteriorRing(); n < r; ++n) e.push("(" + he(t.getInteriorRingN(n)) + ")");
				return e.join(", ");
			}
			var de = {
				Point: ce,
				LineString: he,
				LinearRing: he,
				Polygon: fe,
				MultiPoint: function(t) {
					for (var e = [], n = 0, r = t.getNumGeometries(); n < r; ++n) e.push("(" + ce(t.getGeometryN(n)) + ")");
					return e.join(", ");
				},
				MultiLineString: function(t) {
					for (var e = [], n = 0, r = t.getNumGeometries(); n < r; ++n) e.push("(" + he(t.getGeometryN(n)) + ")");
					return e.join(", ");
				},
				MultiPolygon: function(t) {
					for (var e = [], n = 0, r = t.getNumGeometries(); n < r; ++n) e.push("(" + fe(t.getGeometryN(n)) + ")");
					return e.join(", ");
				},
				GeometryCollection: function(t) {
					for (var e = [], n = 0, r = t.getNumGeometries(); n < r; ++n) e.push(ge(t.getGeometryN(n)));
					return e.join(", ");
				}
			};
			function ge(t) {
				var e = t.getGeometryType(), n = de[e];
				e = e.toUpperCase();
				var r = function(t) {
					var e = "";
					if (t.isEmpty()) return e;
					var n = t.getCoordinate();
					return void 0 === n.z || Number.isNaN(n.z) || (e += "Z"), void 0 === n.m || Number.isNaN(n.m) || (e += "M"), e;
				}(t);
				return r.length > 0 && (e += " " + r), t.isEmpty() ? e + " " + se : e + " (" + n(t) + ")";
			}
			var pe = o(function t(e) {
				n(this, t), this.geometryFactory = e || new re(), this.precisionModel = this.geometryFactory.getPrecisionModel();
			}, [{
				key: "read",
				value: function(t) {
					return new le(new ue(t), this.geometryFactory).parse();
				}
			}, {
				key: "write",
				value: function(t) {
					return ge(t);
				}
			}]), ye = o(function t(e) {
				n(this, t), this.parser = new pe(e);
			}, [{
				key: "write",
				value: function(t) {
					return this.parser.write(t);
				}
			}], [{
				key: "toLineString",
				value: function(t, e) {
					if (2 !== arguments.length) throw new Error("Not implemented");
					return "LINESTRING ( " + t.x + " " + t.y + ", " + e.x + " " + e.y + " )";
				}
			}]), ve = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getIndexAlongSegment",
						value: function(t, e) {
							return this.computeIntLineIndex(), this._intLineIndex[t][e];
						}
					},
					{
						key: "getTopologySummary",
						value: function() {
							var t = new Zt();
							return this.isEndPoint() && t.append(" endpoint"), this._isProper && t.append(" proper"), this.isCollinear() && t.append(" collinear"), t.toString();
						}
					},
					{
						key: "computeIntersection",
						value: function(t, e, n, r) {
							this._inputLines[0][0] = t, this._inputLines[0][1] = e, this._inputLines[1][0] = n, this._inputLines[1][1] = r, this._result = this.computeIntersect(t, e, n, r);
						}
					},
					{
						key: "getIntersectionNum",
						value: function() {
							return this._result;
						}
					},
					{
						key: "computeIntLineIndex",
						value: function() {
							if (0 === arguments.length) null === this._intLineIndex && (this._intLineIndex = Array(2).fill().map(function() {
								return Array(2);
							}), this.computeIntLineIndex(0), this.computeIntLineIndex(1));
							else if (1 === arguments.length) {
								var t = arguments[0];
								this.getEdgeDistance(t, 0) > this.getEdgeDistance(t, 1) ? (this._intLineIndex[t][0] = 0, this._intLineIndex[t][1] = 1) : (this._intLineIndex[t][0] = 1, this._intLineIndex[t][1] = 0);
							}
						}
					},
					{
						key: "isProper",
						value: function() {
							return this.hasIntersection() && this._isProper;
						}
					},
					{
						key: "setPrecisionModel",
						value: function(t) {
							this._precisionModel = t;
						}
					},
					{
						key: "isInteriorIntersection",
						value: function() {
							if (0 === arguments.length) return !!this.isInteriorIntersection(0) || !!this.isInteriorIntersection(1);
							if (1 === arguments.length) {
								for (var t = arguments[0], e = 0; e < this._result; e++) if (!this._intPt[e].equals2D(this._inputLines[t][0]) && !this._intPt[e].equals2D(this._inputLines[t][1])) return !0;
								return !1;
							}
						}
					},
					{
						key: "getIntersection",
						value: function(t) {
							return this._intPt[t];
						}
					},
					{
						key: "isEndPoint",
						value: function() {
							return this.hasIntersection() && !this._isProper;
						}
					},
					{
						key: "hasIntersection",
						value: function() {
							return this._result !== t.NO_INTERSECTION;
						}
					},
					{
						key: "getEdgeDistance",
						value: function(e, n) {
							return t.computeEdgeDistance(this._intPt[n], this._inputLines[e][0], this._inputLines[e][1]);
						}
					},
					{
						key: "isCollinear",
						value: function() {
							return this._result === t.COLLINEAR_INTERSECTION;
						}
					},
					{
						key: "toString",
						value: function() {
							return ye.toLineString(this._inputLines[0][0], this._inputLines[0][1]) + " - " + ye.toLineString(this._inputLines[1][0], this._inputLines[1][1]) + this.getTopologySummary();
						}
					},
					{
						key: "getEndpoint",
						value: function(t, e) {
							return this._inputLines[t][e];
						}
					},
					{
						key: "isIntersection",
						value: function(t) {
							for (var e = 0; e < this._result; e++) if (this._intPt[e].equals2D(t)) return !0;
							return !1;
						}
					},
					{
						key: "getIntersectionAlongSegment",
						value: function(t, e) {
							return this.computeIntLineIndex(), this._intPt[this._intLineIndex[t][e]];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							this._result = null, this._inputLines = Array(2).fill().map(function() {
								return Array(2);
							}), this._intPt = new Array(2).fill(null), this._intLineIndex = null, this._isProper = null, this._pa = null, this._pb = null, this._precisionModel = null, this._intPt[0] = new B(), this._intPt[1] = new B(), this._pa = this._intPt[0], this._pb = this._intPt[1], this._result = 0;
						}
					},
					{
						key: "computeEdgeDistance",
						value: function(t, e, n) {
							var r = Math.abs(n.x - e.x), i = Math.abs(n.y - e.y), o = -1;
							if (t.equals(e)) o = 0;
							else if (t.equals(n)) o = r > i ? r : i;
							else {
								var s = Math.abs(t.x - e.x), a = Math.abs(t.y - e.y);
								0 !== (o = r > i ? s : a) || t.equals(e) || (o = Math.max(s, a));
							}
							return F.isTrue(!(0 === o && !t.equals(e)), "Bad distance calculation"), o;
						}
					},
					{
						key: "nonRobustComputeEdgeDistance",
						value: function(t, e, n) {
							var r = t.x - e.x, i = t.y - e.y, o = Math.sqrt(r * r + i * i);
							return F.isTrue(!(0 === o && !t.equals(e)), "Invalid distance calculation"), o;
						}
					}
				]);
			}();
			ve.DONT_INTERSECT = 0, ve.DO_INTERSECT = 1, ve.COLLINEAR = 2, ve.NO_INTERSECTION = 0, ve.POINT_INTERSECTION = 1, ve.COLLINEAR_INTERSECTION = 2;
			var me = function(t) {
				function r() {
					return n(this, r), e(this, r);
				}
				return l(r, t), o(r, [
					{
						key: "isInSegmentEnvelopes",
						value: function(t) {
							var e = new Y(this._inputLines[0][0], this._inputLines[0][1]), n = new Y(this._inputLines[1][0], this._inputLines[1][1]);
							return e.contains(t) && n.contains(t);
						}
					},
					{
						key: "computeIntersection",
						value: function() {
							if (3 !== arguments.length) return f(r, "computeIntersection", this, 1).apply(this, arguments);
							var t = arguments[0], e = arguments[1], n = arguments[2];
							if (this._isProper = !1, Y.intersects(e, n, t) && 0 === lt.index(e, n, t) && 0 === lt.index(n, e, t)) return this._isProper = !0, (t.equals(e) || t.equals(n)) && (this._isProper = !1), this._result = ve.POINT_INTERSECTION, null;
							this._result = ve.NO_INTERSECTION;
						}
					},
					{
						key: "intersection",
						value: function(t, e, n, i) {
							var o = this.intersectionSafe(t, e, n, i);
							return this.isInSegmentEnvelopes(o) || (o = new B(r.nearestEndpoint(t, e, n, i))), null !== this._precisionModel && this._precisionModel.makePrecise(o), o;
						}
					},
					{
						key: "checkDD",
						value: function(t, e, n, r, i) {
							var o = at.intersection(t, e, n, r), s = this.isInSegmentEnvelopes(o);
							vt.out.println("DD in env = " + s + "  --------------------- " + o), i.distance(o) > 1e-4 && vt.out.println("Distance = " + i.distance(o));
						}
					},
					{
						key: "intersectionSafe",
						value: function(t, e, n, i) {
							var o = yt.intersection(t, e, n, i);
							return null === o && (o = r.nearestEndpoint(t, e, n, i)), o;
						}
					},
					{
						key: "computeCollinearIntersection",
						value: function(t, e, n, r) {
							var i = Y.intersects(t, e, n), o = Y.intersects(t, e, r), s = Y.intersects(n, r, t), a = Y.intersects(n, r, e);
							return i && o ? (this._intPt[0] = n, this._intPt[1] = r, ve.COLLINEAR_INTERSECTION) : s && a ? (this._intPt[0] = t, this._intPt[1] = e, ve.COLLINEAR_INTERSECTION) : i && s ? (this._intPt[0] = n, this._intPt[1] = t, !n.equals(t) || o || a ? ve.COLLINEAR_INTERSECTION : ve.POINT_INTERSECTION) : i && a ? (this._intPt[0] = n, this._intPt[1] = e, !n.equals(e) || o || s ? ve.COLLINEAR_INTERSECTION : ve.POINT_INTERSECTION) : o && s ? (this._intPt[0] = r, this._intPt[1] = t, !r.equals(t) || i || a ? ve.COLLINEAR_INTERSECTION : ve.POINT_INTERSECTION) : o && a ? (this._intPt[0] = r, this._intPt[1] = e, !r.equals(e) || i || s ? ve.COLLINEAR_INTERSECTION : ve.POINT_INTERSECTION) : ve.NO_INTERSECTION;
						}
					},
					{
						key: "computeIntersect",
						value: function(t, e, n, r) {
							if (this._isProper = !1, !Y.intersects(t, e, n, r)) return ve.NO_INTERSECTION;
							var i = lt.index(t, e, n), o = lt.index(t, e, r);
							if (i > 0 && o > 0 || i < 0 && o < 0) return ve.NO_INTERSECTION;
							var s = lt.index(n, r, t), a = lt.index(n, r, e);
							return s > 0 && a > 0 || s < 0 && a < 0 ? ve.NO_INTERSECTION : 0 === i && 0 === o && 0 === s && 0 === a ? this.computeCollinearIntersection(t, e, n, r) : (0 === i || 0 === o || 0 === s || 0 === a ? (this._isProper = !1, t.equals2D(n) || t.equals2D(r) ? this._intPt[0] = t : e.equals2D(n) || e.equals2D(r) ? this._intPt[0] = e : 0 === i ? this._intPt[0] = new B(n) : 0 === o ? this._intPt[0] = new B(r) : 0 === s ? this._intPt[0] = new B(t) : 0 === a && (this._intPt[0] = new B(e))) : (this._isProper = !0, this._intPt[0] = this.intersection(t, e, n, r)), ve.POINT_INTERSECTION);
						}
					}
				], [{
					key: "nearestEndpoint",
					value: function(t, e, n, r) {
						var i = t, o = _t.pointToSegment(t, n, r), s = _t.pointToSegment(e, n, r);
						return s < o && (o = s, i = e), (s = _t.pointToSegment(n, t, e)) < o && (o = s, i = n), (s = _t.pointToSegment(r, t, e)) < o && (o = s, i = r), i;
					}
				}]);
			}(ve), _e = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "countSegment",
						value: function(t, e) {
							if (t.x < this._p.x && e.x < this._p.x) return null;
							if (this._p.x === e.x && this._p.y === e.y) return this._isPointOnSegment = !0, null;
							if (t.y === this._p.y && e.y === this._p.y) {
								var n = t.x, r = e.x;
								return n > r && (n = e.x, r = t.x), this._p.x >= n && this._p.x <= r && (this._isPointOnSegment = !0), null;
							}
							if (t.y > this._p.y && e.y <= this._p.y || e.y > this._p.y && t.y <= this._p.y) {
								var i = lt.index(t, e, this._p);
								if (i === lt.COLLINEAR) return this._isPointOnSegment = !0, null;
								e.y < t.y && (i = -i), i === lt.LEFT && this._crossingCount++;
							}
						}
					},
					{
						key: "isPointInPolygon",
						value: function() {
							return this.getLocation() !== X.EXTERIOR;
						}
					},
					{
						key: "getLocation",
						value: function() {
							return this._isPointOnSegment ? X.BOUNDARY : this._crossingCount % 2 == 1 ? X.INTERIOR : X.EXTERIOR;
						}
					},
					{
						key: "isOnSegment",
						value: function() {
							return this._isPointOnSegment;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._p = null, this._crossingCount = 0, this._isPointOnSegment = !1;
						var t = arguments[0];
						this._p = t;
					}
				}, {
					key: "locatePointInRing",
					value: function() {
						if (arguments[0] instanceof B && nt(arguments[1], ut)) {
							for (var e = arguments[1], n = new t(arguments[0]), r = new B(), i = new B(), o = 1; o < e.size(); o++) if (e.getCoordinate(o, r), e.getCoordinate(o - 1, i), n.countSegment(r, i), n.isOnSegment()) return n.getLocation();
							return n.getLocation();
						}
						if (arguments[0] instanceof B && arguments[1] instanceof Array) {
							for (var s = arguments[1], a = new t(arguments[0]), u = 1; u < s.length; u++) {
								var l = s[u], c = s[u - 1];
								if (a.countSegment(l, c), a.isOnSegment()) return a.getLocation();
							}
							return a.getLocation();
						}
					}
				}]);
			}(), xe = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "isOnLine",
						value: function() {
							if (arguments[0] instanceof B && nt(arguments[1], ut)) {
								for (var t = arguments[0], e = arguments[1], n = new me(), r = new B(), i = new B(), o = e.size(), s = 1; s < o; s++) if (e.getCoordinate(s - 1, r), e.getCoordinate(s, i), n.computeIntersection(t, r, i), n.hasIntersection()) return !0;
								return !1;
							}
							if (arguments[0] instanceof B && arguments[1] instanceof Array) {
								for (var a = arguments[0], u = arguments[1], l = new me(), c = 1; c < u.length; c++) {
									var h = u[c - 1], f = u[c];
									if (l.computeIntersection(a, h, f), l.hasIntersection()) return !0;
								}
								return !1;
							}
						}
					},
					{
						key: "locateInRing",
						value: function(t, e) {
							return _e.locatePointInRing(t, e);
						}
					},
					{
						key: "isInRing",
						value: function(e, n) {
							return t.locateInRing(e, n) !== X.EXTERIOR;
						}
					}
				]);
			}(), Ee = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "setAllLocations",
						value: function(t) {
							for (var e = 0; e < this.location.length; e++) this.location[e] = t;
						}
					},
					{
						key: "isNull",
						value: function() {
							for (var t = 0; t < this.location.length; t++) if (this.location[t] !== X.NONE) return !1;
							return !0;
						}
					},
					{
						key: "setAllLocationsIfNull",
						value: function(t) {
							for (var e = 0; e < this.location.length; e++) this.location[e] === X.NONE && (this.location[e] = t);
						}
					},
					{
						key: "isLine",
						value: function() {
							return 1 === this.location.length;
						}
					},
					{
						key: "merge",
						value: function(t) {
							if (t.location.length > this.location.length) {
								var e = new Array(3).fill(null);
								e[J.ON] = this.location[J.ON], e[J.LEFT] = X.NONE, e[J.RIGHT] = X.NONE, this.location = e;
							}
							for (var n = 0; n < this.location.length; n++) this.location[n] === X.NONE && n < t.location.length && (this.location[n] = t.location[n]);
						}
					},
					{
						key: "getLocations",
						value: function() {
							return this.location;
						}
					},
					{
						key: "flip",
						value: function() {
							if (this.location.length <= 1) return null;
							var t = this.location[J.LEFT];
							this.location[J.LEFT] = this.location[J.RIGHT], this.location[J.RIGHT] = t;
						}
					},
					{
						key: "toString",
						value: function() {
							var t = new rt();
							return this.location.length > 1 && t.append(X.toLocationSymbol(this.location[J.LEFT])), t.append(X.toLocationSymbol(this.location[J.ON])), this.location.length > 1 && t.append(X.toLocationSymbol(this.location[J.RIGHT])), t.toString();
						}
					},
					{
						key: "setLocations",
						value: function(t, e, n) {
							this.location[J.ON] = t, this.location[J.LEFT] = e, this.location[J.RIGHT] = n;
						}
					},
					{
						key: "get",
						value: function(t) {
							return t < this.location.length ? this.location[t] : X.NONE;
						}
					},
					{
						key: "isArea",
						value: function() {
							return this.location.length > 1;
						}
					},
					{
						key: "isAnyNull",
						value: function() {
							for (var t = 0; t < this.location.length; t++) if (this.location[t] === X.NONE) return !0;
							return !1;
						}
					},
					{
						key: "setLocation",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.setLocation(J.ON, t);
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								this.location[e] = n;
							}
						}
					},
					{
						key: "init",
						value: function(t) {
							this.location = new Array(t).fill(null), this.setAllLocations(X.NONE);
						}
					},
					{
						key: "isEqualOnSide",
						value: function(t, e) {
							return this.location[e] === t.location[e];
						}
					},
					{
						key: "allPositionsEqual",
						value: function(t) {
							for (var e = 0; e < this.location.length; e++) if (this.location[e] !== t) return !1;
							return !0;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.location = null, 1 === arguments.length) {
							if (arguments[0] instanceof Array) {
								var e = arguments[0];
								this.init(e.length);
							} else if (Number.isInteger(arguments[0])) {
								var n = arguments[0];
								this.init(1), this.location[J.ON] = n;
							} else if (arguments[0] instanceof t) {
								var r = arguments[0];
								if (this.init(r.location.length), null !== r) for (var i = 0; i < this.location.length; i++) this.location[i] = r.location[i];
							}
						} else if (3 === arguments.length) {
							var o = arguments[0], s = arguments[1], a = arguments[2];
							this.init(3), this.location[J.ON] = o, this.location[J.LEFT] = s, this.location[J.RIGHT] = a;
						}
					}
				}]);
			}(), we = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getGeometryCount",
						value: function() {
							var t = 0;
							return this.elt[0].isNull() || t++, this.elt[1].isNull() || t++, t;
						}
					},
					{
						key: "setAllLocations",
						value: function(t, e) {
							this.elt[t].setAllLocations(e);
						}
					},
					{
						key: "isNull",
						value: function(t) {
							return this.elt[t].isNull();
						}
					},
					{
						key: "setAllLocationsIfNull",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.setAllLocationsIfNull(0, t), this.setAllLocationsIfNull(1, t);
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								this.elt[e].setAllLocationsIfNull(n);
							}
						}
					},
					{
						key: "isLine",
						value: function(t) {
							return this.elt[t].isLine();
						}
					},
					{
						key: "merge",
						value: function(t) {
							for (var e = 0; e < 2; e++) null === this.elt[e] && null !== t.elt[e] ? this.elt[e] = new Ee(t.elt[e]) : this.elt[e].merge(t.elt[e]);
						}
					},
					{
						key: "flip",
						value: function() {
							this.elt[0].flip(), this.elt[1].flip();
						}
					},
					{
						key: "getLocation",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return this.elt[t].get(J.ON);
							}
							if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								return this.elt[e].get(n);
							}
						}
					},
					{
						key: "toString",
						value: function() {
							var t = new rt();
							return null !== this.elt[0] && (t.append("A:"), t.append(this.elt[0].toString())), null !== this.elt[1] && (t.append(" B:"), t.append(this.elt[1].toString())), t.toString();
						}
					},
					{
						key: "isArea",
						value: function() {
							if (0 === arguments.length) return this.elt[0].isArea() || this.elt[1].isArea();
							if (1 === arguments.length) {
								var t = arguments[0];
								return this.elt[t].isArea();
							}
						}
					},
					{
						key: "isAnyNull",
						value: function(t) {
							return this.elt[t].isAnyNull();
						}
					},
					{
						key: "setLocation",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1];
								this.elt[t].setLocation(J.ON, e);
							} else if (3 === arguments.length) {
								var n = arguments[0], r = arguments[1], i = arguments[2];
								this.elt[n].setLocation(r, i);
							}
						}
					},
					{
						key: "isEqualOnSide",
						value: function(t, e) {
							return this.elt[0].isEqualOnSide(t.elt[0], e) && this.elt[1].isEqualOnSide(t.elt[1], e);
						}
					},
					{
						key: "allPositionsEqual",
						value: function(t, e) {
							return this.elt[t].allPositionsEqual(e);
						}
					},
					{
						key: "toLine",
						value: function(t) {
							this.elt[t].isArea() && (this.elt[t] = new Ee(this.elt[t].location[0]));
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.elt = new Array(2).fill(null), 1 === arguments.length) {
							if (Number.isInteger(arguments[0])) {
								var e = arguments[0];
								this.elt[0] = new Ee(e), this.elt[1] = new Ee(e);
							} else if (arguments[0] instanceof t) {
								var n = arguments[0];
								this.elt[0] = new Ee(n.elt[0]), this.elt[1] = new Ee(n.elt[1]);
							}
						} else if (2 === arguments.length) {
							var r = arguments[0], i = arguments[1];
							this.elt[0] = new Ee(X.NONE), this.elt[1] = new Ee(X.NONE), this.elt[r].setLocation(i);
						} else if (3 === arguments.length) {
							var o = arguments[0], s = arguments[1], a = arguments[2];
							this.elt[0] = new Ee(o, s, a), this.elt[1] = new Ee(o, s, a);
						} else if (4 === arguments.length) {
							var u = arguments[0], l = arguments[1], c = arguments[2], h = arguments[3];
							this.elt[0] = new Ee(X.NONE, X.NONE, X.NONE), this.elt[1] = new Ee(X.NONE, X.NONE, X.NONE), this.elt[u].setLocations(l, c, h);
						}
					}
				}, {
					key: "toLineLabel",
					value: function(e) {
						for (var n = new t(X.NONE), r = 0; r < 2; r++) n.setLocation(r, e.getLocation(r));
						return n;
					}
				}]);
			}(), be = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "computeRing",
					value: function() {
						if (null !== this._ring) return null;
						for (var t = new Array(this._pts.size()).fill(null), e = 0; e < this._pts.size(); e++) t[e] = this._pts.get(e);
						this._ring = this._geometryFactory.createLinearRing(t), this._isHole = lt.isCCW(this._ring.getCoordinates());
					}
				},
				{
					key: "isIsolated",
					value: function() {
						return 1 === this._label.getGeometryCount();
					}
				},
				{
					key: "computePoints",
					value: function(t) {
						this._startDe = t;
						var e = t, n = !0;
						do {
							if (null === e) throw new ht("Found null DirectedEdge");
							if (e.getEdgeRing() === this) throw new ht("Directed Edge visited twice during ring-building at " + e.getCoordinate());
							this._edges.add(e);
							var r = e.getLabel();
							F.isTrue(r.isArea()), this.mergeLabel(r), this.addPoints(e.getEdge(), e.isForward(), n), n = !1, this.setEdgeRing(e, this), e = this.getNext(e);
						} while (e !== this._startDe);
					}
				},
				{
					key: "getLinearRing",
					value: function() {
						return this._ring;
					}
				},
				{
					key: "getCoordinate",
					value: function(t) {
						return this._pts.get(t);
					}
				},
				{
					key: "computeMaxNodeDegree",
					value: function() {
						this._maxNodeDegree = 0;
						var t = this._startDe;
						do {
							var e = t.getNode().getEdges().getOutgoingDegree(this);
							e > this._maxNodeDegree && (this._maxNodeDegree = e), t = this.getNext(t);
						} while (t !== this._startDe);
						this._maxNodeDegree *= 2;
					}
				},
				{
					key: "addPoints",
					value: function(t, e, n) {
						var r = t.getCoordinates();
						if (e) {
							var i = 1;
							n && (i = 0);
							for (var o = i; o < r.length; o++) this._pts.add(r[o]);
						} else {
							var s = r.length - 2;
							n && (s = r.length - 1);
							for (var a = s; a >= 0; a--) this._pts.add(r[a]);
						}
					}
				},
				{
					key: "isHole",
					value: function() {
						return this._isHole;
					}
				},
				{
					key: "setInResult",
					value: function() {
						var t = this._startDe;
						do
							t.getEdge().setInResult(!0), t = t.getNext();
						while (t !== this._startDe);
					}
				},
				{
					key: "containsPoint",
					value: function(t) {
						var e = this.getLinearRing();
						if (!e.getEnvelopeInternal().contains(t)) return !1;
						if (!xe.isInRing(t, e.getCoordinates())) return !1;
						for (var n = this._holes.iterator(); n.hasNext();) if (n.next().containsPoint(t)) return !1;
						return !0;
					}
				},
				{
					key: "addHole",
					value: function(t) {
						this._holes.add(t);
					}
				},
				{
					key: "isShell",
					value: function() {
						return null === this._shell;
					}
				},
				{
					key: "getLabel",
					value: function() {
						return this._label;
					}
				},
				{
					key: "getEdges",
					value: function() {
						return this._edges;
					}
				},
				{
					key: "getMaxNodeDegree",
					value: function() {
						return this._maxNodeDegree < 0 && this.computeMaxNodeDegree(), this._maxNodeDegree;
					}
				},
				{
					key: "getShell",
					value: function() {
						return this._shell;
					}
				},
				{
					key: "mergeLabel",
					value: function() {
						if (1 === arguments.length) {
							var t = arguments[0];
							this.mergeLabel(t, 0), this.mergeLabel(t, 1);
						} else if (2 === arguments.length) {
							var e = arguments[1], n = arguments[0].getLocation(e, J.RIGHT);
							if (n === X.NONE) return null;
							if (this._label.getLocation(e) === X.NONE) return this._label.setLocation(e, n), null;
						}
					}
				},
				{
					key: "setShell",
					value: function(t) {
						this._shell = t, null !== t && t.addHole(this);
					}
				},
				{
					key: "toPolygon",
					value: function(t) {
						for (var e = new Array(this._holes.size()).fill(null), n = 0; n < this._holes.size(); n++) e[n] = this._holes.get(n).getLinearRing();
						return t.createPolygon(this.getLinearRing(), e);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					if (this._startDe = null, this._maxNodeDegree = -1, this._edges = new dt(), this._pts = new dt(), this._label = new we(X.NONE), this._ring = null, this._isHole = null, this._shell = null, this._holes = new dt(), this._geometryFactory = null, 0 === arguments.length);
					else if (2 === arguments.length) {
						var t = arguments[0], e = arguments[1];
						this._geometryFactory = e, this.computePoints(t), this.computeRing();
					}
				}
			}]), ke = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [{
					key: "setEdgeRing",
					value: function(t, e) {
						t.setMinEdgeRing(e);
					}
				}, {
					key: "getNext",
					value: function(t) {
						return t.getNextMin();
					}
				}], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						be.constructor_.call(this, t, e);
					}
				}]);
			}(be), Ie = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "buildMinimalRings",
						value: function() {
							var t = new dt(), e = this._startDe;
							do {
								if (null === e.getMinEdgeRing()) {
									var n = new ke(e, this._geometryFactory);
									t.add(n);
								}
								e = e.getNext();
							} while (e !== this._startDe);
							return t;
						}
					},
					{
						key: "setEdgeRing",
						value: function(t, e) {
							t.setEdgeRing(e);
						}
					},
					{
						key: "linkDirectedEdgesForMinimalEdgeRings",
						value: function() {
							var t = this._startDe;
							do
								t.getNode().getEdges().linkMinimalDirectedEdges(this), t = t.getNext();
							while (t !== this._startDe);
						}
					},
					{
						key: "getNext",
						value: function(t) {
							return t.getNext();
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0], e = arguments[1];
						be.constructor_.call(this, t, e);
					}
				}]);
			}(be), Ne = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "setVisited",
					value: function(t) {
						this._isVisited = t;
					}
				},
				{
					key: "setInResult",
					value: function(t) {
						this._isInResult = t;
					}
				},
				{
					key: "isCovered",
					value: function() {
						return this._isCovered;
					}
				},
				{
					key: "isCoveredSet",
					value: function() {
						return this._isCoveredSet;
					}
				},
				{
					key: "setLabel",
					value: function(t) {
						this._label = t;
					}
				},
				{
					key: "getLabel",
					value: function() {
						return this._label;
					}
				},
				{
					key: "setCovered",
					value: function(t) {
						this._isCovered = t, this._isCoveredSet = !0;
					}
				},
				{
					key: "updateIM",
					value: function(t) {
						F.isTrue(this._label.getGeometryCount() >= 2, "found partial label"), this.computeIM(t);
					}
				},
				{
					key: "isInResult",
					value: function() {
						return this._isInResult;
					}
				},
				{
					key: "isVisited",
					value: function() {
						return this._isVisited;
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					if (this._label = null, this._isInResult = !1, this._isCovered = !1, this._isCoveredSet = !1, this._isVisited = !1, 0 === arguments.length);
					else if (1 === arguments.length) {
						var t = arguments[0];
						this._label = t;
					}
				}
			}]), Me = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "isIncidentEdgeInResult",
						value: function() {
							for (var t = this.getEdges().getEdges().iterator(); t.hasNext();) if (t.next().getEdge().isInResult()) return !0;
							return !1;
						}
					},
					{
						key: "isIsolated",
						value: function() {
							return 1 === this._label.getGeometryCount();
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this._coord;
						}
					},
					{
						key: "print",
						value: function(t) {
							t.println("node " + this._coord + " lbl: " + this._label);
						}
					},
					{
						key: "computeIM",
						value: function(t) {}
					},
					{
						key: "computeMergedLocation",
						value: function(t, e) {
							var n = X.NONE;
							if (n = this._label.getLocation(e), !t.isNull(e)) {
								var r = t.getLocation(e);
								n !== X.BOUNDARY && (n = r);
							}
							return n;
						}
					},
					{
						key: "setLabel",
						value: function() {
							if (2 !== arguments.length || !Number.isInteger(arguments[1]) || !Number.isInteger(arguments[0])) return f(r, "setLabel", this, 1).apply(this, arguments);
							var t = arguments[0], e = arguments[1];
							null === this._label ? this._label = new we(t, e) : this._label.setLocation(t, e);
						}
					},
					{
						key: "getEdges",
						value: function() {
							return this._edges;
						}
					},
					{
						key: "mergeLabel",
						value: function() {
							if (arguments[0] instanceof r) {
								var t = arguments[0];
								this.mergeLabel(t._label);
							} else if (arguments[0] instanceof we) for (var e = arguments[0], n = 0; n < 2; n++) {
								var i = this.computeMergedLocation(e, n);
								this._label.getLocation(n) === X.NONE && this._label.setLocation(n, i);
							}
						}
					},
					{
						key: "add",
						value: function(t) {
							this._edges.insert(t), t.setNode(this);
						}
					},
					{
						key: "setLabelBoundary",
						value: function(t) {
							if (null === this._label) return null;
							var e = X.NONE;
							null !== this._label && (e = this._label.getLocation(t));
							var n = null;
							switch (e) {
								case X.BOUNDARY:
									n = X.INTERIOR;
									break;
								case X.INTERIOR:
								default: n = X.BOUNDARY;
							}
							this._label.setLocation(t, n);
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._coord = null, this._edges = null;
						var t = arguments[0], e = arguments[1];
						this._coord = t, this._edges = e, this._label = new we(0, X.NONE);
					}
				}]);
			}(Ne), Se = function(t) {
				function r() {
					return n(this, r), e(this, r, arguments);
				}
				return l(r, t), o(r);
			}(Kt);
			function Le(t) {
				return null == t ? 0 : t.color;
			}
			function Pe(t) {
				return null == t ? null : t.parent;
			}
			function Oe(t, e) {
				null !== t && (t.color = e);
			}
			function Te(t) {
				return null == t ? null : t.left;
			}
			function Ce(t) {
				return null == t ? null : t.right;
			}
			var Re = function(t) {
				function r() {
					var t;
					return n(this, r), (t = e(this, r)).root_ = null, t.size_ = 0, t;
				}
				return l(r, t), o(r, [
					{
						key: "get",
						value: function(t) {
							for (var e = this.root_; null !== e;) {
								var n = t.compareTo(e.key);
								if (n < 0) e = e.left;
								else {
									if (!(n > 0)) return e.value;
									e = e.right;
								}
							}
							return null;
						}
					},
					{
						key: "put",
						value: function(t, e) {
							if (null === this.root_) return this.root_ = {
								key: t,
								value: e,
								left: null,
								right: null,
								parent: null,
								color: 0,
								getValue: function() {
									return this.value;
								},
								getKey: function() {
									return this.key;
								}
							}, this.size_ = 1, null;
							var n, r, i = this.root_;
							do
								if (n = i, (r = t.compareTo(i.key)) < 0) i = i.left;
								else {
									if (!(r > 0)) {
										var o = i.value;
										return i.value = e, o;
									}
									i = i.right;
								}
							while (null !== i);
							var s = {
								key: t,
								left: null,
								right: null,
								value: e,
								parent: n,
								color: 0,
								getValue: function() {
									return this.value;
								},
								getKey: function() {
									return this.key;
								}
							};
							return r < 0 ? n.left = s : n.right = s, this.fixAfterInsertion(s), this.size_++, null;
						}
					},
					{
						key: "fixAfterInsertion",
						value: function(t) {
							var e;
							for (t.color = 1; null != t && t !== this.root_ && 1 === t.parent.color;) Pe(t) === Te(Pe(Pe(t))) ? 1 === Le(e = Ce(Pe(Pe(t)))) ? (Oe(Pe(t), 0), Oe(e, 0), Oe(Pe(Pe(t)), 1), t = Pe(Pe(t))) : (t === Ce(Pe(t)) && (t = Pe(t), this.rotateLeft(t)), Oe(Pe(t), 0), Oe(Pe(Pe(t)), 1), this.rotateRight(Pe(Pe(t)))) : 1 === Le(e = Te(Pe(Pe(t)))) ? (Oe(Pe(t), 0), Oe(e, 0), Oe(Pe(Pe(t)), 1), t = Pe(Pe(t))) : (t === Te(Pe(t)) && (t = Pe(t), this.rotateRight(t)), Oe(Pe(t), 0), Oe(Pe(Pe(t)), 1), this.rotateLeft(Pe(Pe(t))));
							this.root_.color = 0;
						}
					},
					{
						key: "values",
						value: function() {
							var t = new dt(), e = this.getFirstEntry();
							if (null !== e) for (t.add(e.value); null !== (e = r.successor(e));) t.add(e.value);
							return t;
						}
					},
					{
						key: "entrySet",
						value: function() {
							var t = new W(), e = this.getFirstEntry();
							if (null !== e) for (t.add(e); null !== (e = r.successor(e));) t.add(e);
							return t;
						}
					},
					{
						key: "rotateLeft",
						value: function(t) {
							if (null != t) {
								var e = t.right;
								t.right = e.left, null != e.left && (e.left.parent = t), e.parent = t.parent, null == t.parent ? this.root_ = e : t.parent.left === t ? t.parent.left = e : t.parent.right = e, e.left = t, t.parent = e;
							}
						}
					},
					{
						key: "rotateRight",
						value: function(t) {
							if (null != t) {
								var e = t.left;
								t.left = e.right, null != e.right && (e.right.parent = t), e.parent = t.parent, null == t.parent ? this.root_ = e : t.parent.right === t ? t.parent.right = e : t.parent.left = e, e.right = t, t.parent = e;
							}
						}
					},
					{
						key: "getFirstEntry",
						value: function() {
							var t = this.root_;
							if (null != t) for (; null != t.left;) t = t.left;
							return t;
						}
					},
					{
						key: "size",
						value: function() {
							return this.size_;
						}
					},
					{
						key: "containsKey",
						value: function(t) {
							for (var e = this.root_; null !== e;) {
								var n = t.compareTo(e.key);
								if (n < 0) e = e.left;
								else {
									if (!(n > 0)) return !0;
									e = e.right;
								}
							}
							return !1;
						}
					}
				], [{
					key: "successor",
					value: function(t) {
						var e;
						if (null === t) return null;
						if (null !== t.right) {
							for (e = t.right; null !== e.left;) e = e.left;
							return e;
						}
						e = t.parent;
						for (var n = t; null !== e && n === e.right;) n = e, e = e.parent;
						return e;
					}
				}]);
			}(Se), Ae = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "find",
					value: function(t) {
						return this.nodeMap.get(t);
					}
				},
				{
					key: "addNode",
					value: function() {
						if (arguments[0] instanceof B) {
							var t = arguments[0], e = this.nodeMap.get(t);
							return null === e && (e = this.nodeFact.createNode(t), this.nodeMap.put(t, e)), e;
						}
						if (arguments[0] instanceof Me) {
							var n = arguments[0], r = this.nodeMap.get(n.getCoordinate());
							return null === r ? (this.nodeMap.put(n.getCoordinate(), n), n) : (r.mergeLabel(n), r);
						}
					}
				},
				{
					key: "print",
					value: function(t) {
						for (var e = this.iterator(); e.hasNext();) e.next().print(t);
					}
				},
				{
					key: "iterator",
					value: function() {
						return this.nodeMap.values().iterator();
					}
				},
				{
					key: "values",
					value: function() {
						return this.nodeMap.values();
					}
				},
				{
					key: "getBoundaryNodes",
					value: function(t) {
						for (var e = new dt(), n = this.iterator(); n.hasNext();) {
							var r = n.next();
							r.getLabel().getLocation(t) === X.BOUNDARY && e.add(r);
						}
						return e;
					}
				},
				{
					key: "add",
					value: function(t) {
						var e = t.getCoordinate();
						this.addNode(e).add(t);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this.nodeMap = new Re(), this.nodeFact = null;
					var t = arguments[0];
					this.nodeFact = t;
				}
			}]), De = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "isNorthern",
						value: function(e) {
							return e === t.NE || e === t.NW;
						}
					},
					{
						key: "isOpposite",
						value: function(t, e) {
							return t !== e && 2 == (t - e + 4) % 4;
						}
					},
					{
						key: "commonHalfPlane",
						value: function(t, e) {
							if (t === e) return t;
							if (2 == (t - e + 4) % 4) return -1;
							var n = t < e ? t : e;
							return 0 === n && 3 === (t > e ? t : e) ? 3 : n;
						}
					},
					{
						key: "isInHalfPlane",
						value: function(e, n) {
							return n === t.SE ? e === t.SE || e === t.SW : e === n || e === n + 1;
						}
					},
					{
						key: "quadrant",
						value: function() {
							if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
								var e = arguments[0], n = arguments[1];
								if (0 === e && 0 === n) throw new _("Cannot compute the quadrant for point ( " + e + ", " + n + " )");
								return e >= 0 ? n >= 0 ? t.NE : t.SE : n >= 0 ? t.NW : t.SW;
							}
							if (arguments[0] instanceof B && arguments[1] instanceof B) {
								var r = arguments[0], i = arguments[1];
								if (i.x === r.x && i.y === r.y) throw new _("Cannot compute the quadrant for two identical points " + r);
								return i.x >= r.x ? i.y >= r.y ? t.NE : t.SE : i.y >= r.y ? t.NW : t.SW;
							}
						}
					}
				]);
			}();
			De.NE = 0, De.NW = 1, De.SW = 2, De.SE = 3;
			var Fe = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "compareDirection",
						value: function(t) {
							return this._dx === t._dx && this._dy === t._dy ? 0 : this._quadrant > t._quadrant ? 1 : this._quadrant < t._quadrant ? -1 : lt.index(t._p0, t._p1, this._p1);
						}
					},
					{
						key: "getDy",
						value: function() {
							return this._dy;
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this._p0;
						}
					},
					{
						key: "setNode",
						value: function(t) {
							this._node = t;
						}
					},
					{
						key: "print",
						value: function(t) {
							var e = Math.atan2(this._dy, this._dx), n = this.getClass().getName(), r = n.lastIndexOf("."), i = n.substring(r + 1);
							t.print("  " + i + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + e + "   " + this._label);
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t;
							return this.compareDirection(e);
						}
					},
					{
						key: "getDirectedCoordinate",
						value: function() {
							return this._p1;
						}
					},
					{
						key: "getDx",
						value: function() {
							return this._dx;
						}
					},
					{
						key: "getLabel",
						value: function() {
							return this._label;
						}
					},
					{
						key: "getEdge",
						value: function() {
							return this._edge;
						}
					},
					{
						key: "getQuadrant",
						value: function() {
							return this._quadrant;
						}
					},
					{
						key: "getNode",
						value: function() {
							return this._node;
						}
					},
					{
						key: "toString",
						value: function() {
							var t = Math.atan2(this._dy, this._dx), e = this.getClass().getName(), n = e.lastIndexOf(".");
							return "  " + e.substring(n + 1) + ": " + this._p0 + " - " + this._p1 + " " + this._quadrant + ":" + t + "   " + this._label;
						}
					},
					{
						key: "computeLabel",
						value: function(t) {}
					},
					{
						key: "init",
						value: function(t, e) {
							this._p0 = t, this._p1 = e, this._dx = e.x - t.x, this._dy = e.y - t.y, this._quadrant = De.quadrant(this._dx, this._dy), F.isTrue(!(0 === this._dx && 0 === this._dy), "EdgeEnd with identical endpoints found");
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [E];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._edge = null, this._label = null, this._node = null, this._p0 = null, this._p1 = null, this._dx = null, this._dy = null, this._quadrant = null, 1 === arguments.length) {
							var e = arguments[0];
							this._edge = e;
						} else if (3 === arguments.length) {
							var n = arguments[0], r = arguments[1], i = arguments[2];
							t.constructor_.call(this, n, r, i, null);
						} else if (4 === arguments.length) {
							var o = arguments[0], s = arguments[1], a = arguments[2], u = arguments[3];
							t.constructor_.call(this, o), this.init(s, a), this._label = u;
						}
					}
				}]);
			}(), ze = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getNextMin",
						value: function() {
							return this._nextMin;
						}
					},
					{
						key: "getDepth",
						value: function(t) {
							return this._depth[t];
						}
					},
					{
						key: "setVisited",
						value: function(t) {
							this._isVisited = t;
						}
					},
					{
						key: "computeDirectedLabel",
						value: function() {
							this._label = new we(this._edge.getLabel()), this._isForward || this._label.flip();
						}
					},
					{
						key: "getNext",
						value: function() {
							return this._next;
						}
					},
					{
						key: "setDepth",
						value: function(t, e) {
							if (-999 !== this._depth[t] && this._depth[t] !== e) throw new ht("assigned depths do not match", this.getCoordinate());
							this._depth[t] = e;
						}
					},
					{
						key: "isInteriorAreaEdge",
						value: function() {
							for (var t = !0, e = 0; e < 2; e++) this._label.isArea(e) && this._label.getLocation(e, J.LEFT) === X.INTERIOR && this._label.getLocation(e, J.RIGHT) === X.INTERIOR || (t = !1);
							return t;
						}
					},
					{
						key: "setNextMin",
						value: function(t) {
							this._nextMin = t;
						}
					},
					{
						key: "print",
						value: function(t) {
							f(r, "print", this, 1).call(this, t), t.print(" " + this._depth[J.LEFT] + "/" + this._depth[J.RIGHT]), t.print(" (" + this.getDepthDelta() + ")"), this._isInResult && t.print(" inResult");
						}
					},
					{
						key: "setMinEdgeRing",
						value: function(t) {
							this._minEdgeRing = t;
						}
					},
					{
						key: "isLineEdge",
						value: function() {
							var t = this._label.isLine(0) || this._label.isLine(1), e = !this._label.isArea(0) || this._label.allPositionsEqual(0, X.EXTERIOR), n = !this._label.isArea(1) || this._label.allPositionsEqual(1, X.EXTERIOR);
							return t && e && n;
						}
					},
					{
						key: "setEdgeRing",
						value: function(t) {
							this._edgeRing = t;
						}
					},
					{
						key: "getMinEdgeRing",
						value: function() {
							return this._minEdgeRing;
						}
					},
					{
						key: "getDepthDelta",
						value: function() {
							var t = this._edge.getDepthDelta();
							return this._isForward || (t = -t), t;
						}
					},
					{
						key: "setInResult",
						value: function(t) {
							this._isInResult = t;
						}
					},
					{
						key: "getSym",
						value: function() {
							return this._sym;
						}
					},
					{
						key: "isForward",
						value: function() {
							return this._isForward;
						}
					},
					{
						key: "getEdge",
						value: function() {
							return this._edge;
						}
					},
					{
						key: "printEdge",
						value: function(t) {
							this.print(t), t.print(" "), this._isForward ? this._edge.print(t) : this._edge.printReverse(t);
						}
					},
					{
						key: "setSym",
						value: function(t) {
							this._sym = t;
						}
					},
					{
						key: "setVisitedEdge",
						value: function(t) {
							this.setVisited(t), this._sym.setVisited(t);
						}
					},
					{
						key: "setEdgeDepths",
						value: function(t, e) {
							var n = this.getEdge().getDepthDelta();
							this._isForward || (n = -n);
							var r = 1;
							t === J.LEFT && (r = -1);
							var i = J.opposite(t), o = e + n * r;
							this.setDepth(t, e), this.setDepth(i, o);
						}
					},
					{
						key: "getEdgeRing",
						value: function() {
							return this._edgeRing;
						}
					},
					{
						key: "isInResult",
						value: function() {
							return this._isInResult;
						}
					},
					{
						key: "setNext",
						value: function(t) {
							this._next = t;
						}
					},
					{
						key: "isVisited",
						value: function() {
							return this._isVisited;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._isForward = null, this._isInResult = !1, this._isVisited = !1, this._sym = null, this._next = null, this._nextMin = null, this._edgeRing = null, this._minEdgeRing = null, this._depth = [
							0,
							-999,
							-999
						];
						var t = arguments[0], e = arguments[1];
						if (Fe.constructor_.call(this, t), this._isForward = e, e) this.init(t.getCoordinate(0), t.getCoordinate(1));
						else {
							var n = t.getNumPoints() - 1;
							this.init(t.getCoordinate(n), t.getCoordinate(n - 1));
						}
						this.computeDirectedLabel();
					}
				}, {
					key: "depthFactor",
					value: function(t, e) {
						return t === X.EXTERIOR && e === X.INTERIOR ? 1 : t === X.INTERIOR && e === X.EXTERIOR ? -1 : 0;
					}
				}]);
			}(Fe), qe = o(function t() {
				n(this, t);
			}, [{
				key: "createNode",
				value: function(t) {
					return new Me(t, null);
				}
			}]), Ge = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "printEdges",
					value: function(t) {
						t.println("Edges:");
						for (var e = 0; e < this._edges.size(); e++) {
							t.println("edge " + e + ":");
							var n = this._edges.get(e);
							n.print(t), n.eiList.print(t);
						}
					}
				},
				{
					key: "find",
					value: function(t) {
						return this._nodes.find(t);
					}
				},
				{
					key: "addNode",
					value: function() {
						if (arguments[0] instanceof Me) {
							var t = arguments[0];
							return this._nodes.addNode(t);
						}
						if (arguments[0] instanceof B) {
							var e = arguments[0];
							return this._nodes.addNode(e);
						}
					}
				},
				{
					key: "getNodeIterator",
					value: function() {
						return this._nodes.iterator();
					}
				},
				{
					key: "linkResultDirectedEdges",
					value: function() {
						for (var t = this._nodes.iterator(); t.hasNext();) t.next().getEdges().linkResultDirectedEdges();
					}
				},
				{
					key: "debugPrintln",
					value: function(t) {
						vt.out.println(t);
					}
				},
				{
					key: "isBoundaryNode",
					value: function(t, e) {
						var n = this._nodes.find(e);
						if (null === n) return !1;
						var r = n.getLabel();
						return null !== r && r.getLocation(t) === X.BOUNDARY;
					}
				},
				{
					key: "linkAllDirectedEdges",
					value: function() {
						for (var t = this._nodes.iterator(); t.hasNext();) t.next().getEdges().linkAllDirectedEdges();
					}
				},
				{
					key: "matchInSameDirection",
					value: function(t, e, n, r) {
						return !!t.equals(n) && lt.index(t, e, r) === lt.COLLINEAR && De.quadrant(t, e) === De.quadrant(n, r);
					}
				},
				{
					key: "getEdgeEnds",
					value: function() {
						return this._edgeEndList;
					}
				},
				{
					key: "debugPrint",
					value: function(t) {
						vt.out.print(t);
					}
				},
				{
					key: "getEdgeIterator",
					value: function() {
						return this._edges.iterator();
					}
				},
				{
					key: "findEdgeInSameDirection",
					value: function(t, e) {
						for (var n = 0; n < this._edges.size(); n++) {
							var r = this._edges.get(n), i = r.getCoordinates();
							if (this.matchInSameDirection(t, e, i[0], i[1])) return r;
							if (this.matchInSameDirection(t, e, i[i.length - 1], i[i.length - 2])) return r;
						}
						return null;
					}
				},
				{
					key: "insertEdge",
					value: function(t) {
						this._edges.add(t);
					}
				},
				{
					key: "findEdgeEnd",
					value: function(t) {
						for (var e = this.getEdgeEnds().iterator(); e.hasNext();) {
							var n = e.next();
							if (n.getEdge() === t) return n;
						}
						return null;
					}
				},
				{
					key: "addEdges",
					value: function(t) {
						for (var e = t.iterator(); e.hasNext();) {
							var n = e.next();
							this._edges.add(n);
							var r = new ze(n, !0), i = new ze(n, !1);
							r.setSym(i), i.setSym(r), this.add(r), this.add(i);
						}
					}
				},
				{
					key: "add",
					value: function(t) {
						this._nodes.add(t), this._edgeEndList.add(t);
					}
				},
				{
					key: "getNodes",
					value: function() {
						return this._nodes.values();
					}
				},
				{
					key: "findEdge",
					value: function(t, e) {
						for (var n = 0; n < this._edges.size(); n++) {
							var r = this._edges.get(n), i = r.getCoordinates();
							if (t.equals(i[0]) && e.equals(i[1])) return r;
						}
						return null;
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					if (this._edges = new dt(), this._nodes = null, this._edgeEndList = new dt(), 0 === arguments.length) this._nodes = new Ae(new qe());
					else if (1 === arguments.length) {
						var t = arguments[0];
						this._nodes = new Ae(t);
					}
				}
			}, {
				key: "linkResultDirectedEdges",
				value: function(t) {
					for (var e = t.iterator(); e.hasNext();) e.next().getEdges().linkResultDirectedEdges();
				}
			}]), Be = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "sortShellsAndHoles",
						value: function(t, e, n) {
							for (var r = t.iterator(); r.hasNext();) {
								var i = r.next();
								i.isHole() ? n.add(i) : e.add(i);
							}
						}
					},
					{
						key: "computePolygons",
						value: function(t) {
							for (var e = new dt(), n = t.iterator(); n.hasNext();) {
								var r = n.next().toPolygon(this._geometryFactory);
								e.add(r);
							}
							return e;
						}
					},
					{
						key: "placeFreeHoles",
						value: function(e, n) {
							for (var r = n.iterator(); r.hasNext();) {
								var i = r.next();
								if (null === i.getShell()) {
									var o = t.findEdgeRingContaining(i, e);
									if (null === o) throw new ht("unable to assign hole to a shell", i.getCoordinate(0));
									i.setShell(o);
								}
							}
						}
					},
					{
						key: "buildMinimalEdgeRings",
						value: function(t, e, n) {
							for (var r = new dt(), i = t.iterator(); i.hasNext();) {
								var o = i.next();
								if (o.getMaxNodeDegree() > 2) {
									o.linkDirectedEdgesForMinimalEdgeRings();
									var s = o.buildMinimalRings(), a = this.findShell(s);
									null !== a ? (this.placePolygonHoles(a, s), e.add(a)) : n.addAll(s);
								} else r.add(o);
							}
							return r;
						}
					},
					{
						key: "buildMaximalEdgeRings",
						value: function(t) {
							for (var e = new dt(), n = t.iterator(); n.hasNext();) {
								var r = n.next();
								if (r.isInResult() && r.getLabel().isArea() && null === r.getEdgeRing()) {
									var i = new Ie(r, this._geometryFactory);
									e.add(i), i.setInResult();
								}
							}
							return e;
						}
					},
					{
						key: "placePolygonHoles",
						value: function(t, e) {
							for (var n = e.iterator(); n.hasNext();) {
								var r = n.next();
								r.isHole() && r.setShell(t);
							}
						}
					},
					{
						key: "getPolygons",
						value: function() {
							return this.computePolygons(this._shellList);
						}
					},
					{
						key: "findShell",
						value: function(t) {
							for (var e = 0, n = null, r = t.iterator(); r.hasNext();) {
								var i = r.next();
								i.isHole() || (n = i, e++);
							}
							return F.isTrue(e <= 1, "found two shells in MinimalEdgeRing list"), n;
						}
					},
					{
						key: "add",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.add(t.getEdgeEnds(), t.getNodes());
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								Ge.linkResultDirectedEdges(n);
								var r = this.buildMaximalEdgeRings(e), i = new dt(), o = this.buildMinimalEdgeRings(r, this._shellList, i);
								this.sortShellsAndHoles(o, this._shellList, i), this.placeFreeHoles(this._shellList, i);
							}
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._geometryFactory = null, this._shellList = new dt();
						var t = arguments[0];
						this._geometryFactory = t;
					}
				}, {
					key: "findEdgeRingContaining",
					value: function(t, e) {
						for (var n = t.getLinearRing(), r = n.getEnvelopeInternal(), i = n.getCoordinateN(0), o = null, s = null, a = e.iterator(); a.hasNext();) {
							var u = a.next(), l = u.getLinearRing(), c = l.getEnvelopeInternal();
							if (!c.equals(r) && c.contains(r)) {
								i = Ut.ptNotInList(n.getCoordinates(), l.getCoordinates());
								var h = !1;
								xe.isInRing(i, l.getCoordinates()) && (h = !0), h && (null === o || s.contains(c)) && (s = (o = u).getLinearRing().getEnvelopeInternal());
							}
						}
						return o;
					}
				}]);
			}(), Ye = o(function t() {
				n(this, t);
			}, [{
				key: "getBounds",
				value: function() {}
			}]), je = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getItem",
					value: function() {
						return this._item;
					}
				},
				{
					key: "getBounds",
					value: function() {
						return this._bounds;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [Ye, b];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._bounds = null, this._item = null;
					var t = arguments[0], e = arguments[1];
					this._bounds = t, this._item = e;
				}
			}]), Xe = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "poll",
					value: function() {
						if (this.isEmpty()) return null;
						var t = this._items.get(1);
						return this._items.set(1, this._items.get(this._size)), this._size -= 1, this.reorder(1), t;
					}
				},
				{
					key: "size",
					value: function() {
						return this._size;
					}
				},
				{
					key: "reorder",
					value: function(t) {
						for (var e = null, n = this._items.get(t); 2 * t <= this._size && ((e = 2 * t) !== this._size && this._items.get(e + 1).compareTo(this._items.get(e)) < 0 && e++, this._items.get(e).compareTo(n) < 0); t = e) this._items.set(t, this._items.get(e));
						this._items.set(t, n);
					}
				},
				{
					key: "clear",
					value: function() {
						this._size = 0, this._items.clear();
					}
				},
				{
					key: "peek",
					value: function() {
						return this.isEmpty() ? null : this._items.get(1);
					}
				},
				{
					key: "isEmpty",
					value: function() {
						return 0 === this._size;
					}
				},
				{
					key: "add",
					value: function(t) {
						this._items.add(null), this._size += 1;
						var e = this._size;
						for (this._items.set(0, t); t.compareTo(this._items.get(Math.trunc(e / 2))) < 0; e /= 2) this._items.set(e, this._items.get(Math.trunc(e / 2)));
						this._items.set(e, t);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._size = null, this._items = null, this._size = 0, this._items = new dt(), this._items.add(null);
				}
			}]), Ue = o(function t() {
				n(this, t);
			}, [
				{
					key: "insert",
					value: function(t, e) {}
				},
				{
					key: "remove",
					value: function(t, e) {}
				},
				{
					key: "query",
					value: function() {}
				}
			]), Ve = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getLevel",
					value: function() {
						return this._level;
					}
				},
				{
					key: "size",
					value: function() {
						return this._childBoundables.size();
					}
				},
				{
					key: "getChildBoundables",
					value: function() {
						return this._childBoundables;
					}
				},
				{
					key: "addChildBoundable",
					value: function(t) {
						F.isTrue(null === this._bounds), this._childBoundables.add(t);
					}
				},
				{
					key: "isEmpty",
					value: function() {
						return this._childBoundables.isEmpty();
					}
				},
				{
					key: "getBounds",
					value: function() {
						return null === this._bounds && (this._bounds = this.computeBounds()), this._bounds;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [Ye, b];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					if (this._childBoundables = new dt(), this._bounds = null, this._level = null, 0 === arguments.length);
					else if (1 === arguments.length) {
						var t = arguments[0];
						this._level = t;
					}
				}
			}]), He = {
				reverseOrder: function() {
					return { compare: function(t, e) {
						return e.compareTo(t);
					} };
				},
				min: function(t) {
					return He.sort(t), t.get(0);
				},
				sort: function(t, e) {
					var n = t.toArray();
					e ? Tt.sort(n, e) : Tt.sort(n);
					for (var r = t.iterator(), i = 0, o = n.length; i < o; i++) r.next(), r.set(n[i]);
				},
				singletonList: function(t) {
					var e = new dt();
					return e.add(t), e;
				}
			}, Ze = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "maxDistance",
						value: function(e, n, r, i, o, s, a, u) {
							var l = t.distance(e, n, o, s);
							return l = Math.max(l, t.distance(e, n, a, u)), l = Math.max(l, t.distance(r, i, o, s)), Math.max(l, t.distance(r, i, a, u));
						}
					},
					{
						key: "distance",
						value: function(t, e, n, r) {
							var i = n - t, o = r - e;
							return Math.sqrt(i * i + o * o);
						}
					},
					{
						key: "maximumDistance",
						value: function(e, n) {
							var r = Math.min(e.getMinX(), n.getMinX()), i = Math.min(e.getMinY(), n.getMinY()), o = Math.max(e.getMaxX(), n.getMaxX()), s = Math.max(e.getMaxY(), n.getMaxY());
							return t.distance(r, i, o, s);
						}
					},
					{
						key: "minMaxDistance",
						value: function(e, n) {
							var r = e.getMinX(), i = e.getMinY(), o = e.getMaxX(), s = e.getMaxY(), a = n.getMinX(), u = n.getMinY(), l = n.getMaxX(), c = n.getMaxY(), h = t.maxDistance(r, i, r, s, a, u, a, c);
							return h = Math.min(h, t.maxDistance(r, i, r, s, a, u, l, u)), h = Math.min(h, t.maxDistance(r, i, r, s, l, c, a, c)), h = Math.min(h, t.maxDistance(r, i, r, s, l, c, l, u)), h = Math.min(h, t.maxDistance(r, i, o, i, a, u, a, c)), h = Math.min(h, t.maxDistance(r, i, o, i, a, u, l, u)), h = Math.min(h, t.maxDistance(r, i, o, i, l, c, a, c)), h = Math.min(h, t.maxDistance(r, i, o, i, l, c, l, u)), h = Math.min(h, t.maxDistance(o, s, r, s, a, u, a, c)), h = Math.min(h, t.maxDistance(o, s, r, s, a, u, l, u)), h = Math.min(h, t.maxDistance(o, s, r, s, l, c, a, c)), h = Math.min(h, t.maxDistance(o, s, r, s, l, c, l, u)), h = Math.min(h, t.maxDistance(o, s, o, i, a, u, a, c)), h = Math.min(h, t.maxDistance(o, s, o, i, a, u, l, u)), h = Math.min(h, t.maxDistance(o, s, o, i, l, c, a, c)), Math.min(h, t.maxDistance(o, s, o, i, l, c, l, u));
						}
					}
				]);
			}(), We = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "maximumDistance",
						value: function() {
							return Ze.maximumDistance(this._boundable1.getBounds(), this._boundable2.getBounds());
						}
					},
					{
						key: "expandToQueue",
						value: function(e, n) {
							var r = t.isComposite(this._boundable1), i = t.isComposite(this._boundable2);
							if (r && i) return t.area(this._boundable1) > t.area(this._boundable2) ? (this.expand(this._boundable1, this._boundable2, !1, e, n), null) : (this.expand(this._boundable2, this._boundable1, !0, e, n), null);
							if (r) return this.expand(this._boundable1, this._boundable2, !1, e, n), null;
							if (i) return this.expand(this._boundable2, this._boundable1, !0, e, n), null;
							throw new _("neither boundable is composite");
						}
					},
					{
						key: "isLeaves",
						value: function() {
							return !(t.isComposite(this._boundable1) || t.isComposite(this._boundable2));
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t;
							return this._distance < e._distance ? -1 : this._distance > e._distance ? 1 : 0;
						}
					},
					{
						key: "expand",
						value: function(e, n, r, i, o) {
							for (var s = e.getChildBoundables().iterator(); s.hasNext();) {
								var a = s.next(), u = null;
								(u = r ? new t(n, a, this._itemDistance) : new t(a, n, this._itemDistance)).getDistance() < o && i.add(u);
							}
						}
					},
					{
						key: "getBoundable",
						value: function(t) {
							return 0 === t ? this._boundable1 : this._boundable2;
						}
					},
					{
						key: "getDistance",
						value: function() {
							return this._distance;
						}
					},
					{
						key: "distance",
						value: function() {
							return this.isLeaves() ? this._itemDistance.distance(this._boundable1, this._boundable2) : this._boundable1.getBounds().distance(this._boundable2.getBounds());
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [E];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							this._boundable1 = null, this._boundable2 = null, this._distance = null, this._itemDistance = null;
							var t = arguments[0], e = arguments[1], n = arguments[2];
							this._boundable1 = t, this._boundable2 = e, this._itemDistance = n, this._distance = this.distance();
						}
					},
					{
						key: "area",
						value: function(t) {
							return t.getBounds().getArea();
						}
					},
					{
						key: "isComposite",
						value: function(t) {
							return t instanceof Ve;
						}
					}
				]);
			}(), $e = o(function t() {
				n(this, t);
			}, [{
				key: "visitItem",
				value: function(t) {}
			}]), Je = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "queryInternal",
						value: function() {
							if (nt(arguments[2], $e) && arguments[0] instanceof Object && arguments[1] instanceof Ve) for (var t = arguments[0], e = arguments[2], n = arguments[1].getChildBoundables(), r = 0; r < n.size(); r++) {
								var i = n.get(r);
								this.getIntersectsOp().intersects(i.getBounds(), t) && (i instanceof Ve ? this.queryInternal(t, i, e) : i instanceof je ? e.visitItem(i.getItem()) : F.shouldNeverReachHere());
							}
							else if (nt(arguments[2], tt) && arguments[0] instanceof Object && arguments[1] instanceof Ve) for (var o = arguments[0], s = arguments[2], a = arguments[1].getChildBoundables(), u = 0; u < a.size(); u++) {
								var l = a.get(u);
								this.getIntersectsOp().intersects(l.getBounds(), o) && (l instanceof Ve ? this.queryInternal(o, l, s) : l instanceof je ? s.add(l.getItem()) : F.shouldNeverReachHere());
							}
						}
					},
					{
						key: "getNodeCapacity",
						value: function() {
							return this._nodeCapacity;
						}
					},
					{
						key: "lastNode",
						value: function(t) {
							return t.get(t.size() - 1);
						}
					},
					{
						key: "size",
						value: function() {
							if (0 === arguments.length) return this.isEmpty() ? 0 : (this.build(), this.size(this._root));
							if (1 === arguments.length) {
								for (var t = 0, e = arguments[0].getChildBoundables().iterator(); e.hasNext();) {
									var n = e.next();
									n instanceof Ve ? t += this.size(n) : n instanceof je && (t += 1);
								}
								return t;
							}
						}
					},
					{
						key: "removeItem",
						value: function(t, e) {
							for (var n = null, r = t.getChildBoundables().iterator(); r.hasNext();) {
								var i = r.next();
								i instanceof je && i.getItem() === e && (n = i);
							}
							return null !== n && (t.getChildBoundables().remove(n), !0);
						}
					},
					{
						key: "itemsTree",
						value: function() {
							if (0 === arguments.length) {
								this.build();
								var t = this.itemsTree(this._root);
								return null === t ? new dt() : t;
							}
							if (1 === arguments.length) {
								for (var e = arguments[0], n = new dt(), r = e.getChildBoundables().iterator(); r.hasNext();) {
									var i = r.next();
									if (i instanceof Ve) {
										var o = this.itemsTree(i);
										null !== o && n.add(o);
									} else i instanceof je ? n.add(i.getItem()) : F.shouldNeverReachHere();
								}
								return n.size() <= 0 ? null : n;
							}
						}
					},
					{
						key: "insert",
						value: function(t, e) {
							F.isTrue(!this._built, "Cannot insert items into an STR packed R-tree after it has been built."), this._itemBoundables.add(new je(t, e));
						}
					},
					{
						key: "boundablesAtLevel",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0], e = new dt();
								return this.boundablesAtLevel(t, this._root, e), e;
							}
							if (3 === arguments.length) {
								var n = arguments[0], r = arguments[1], i = arguments[2];
								if (F.isTrue(n > -2), r.getLevel() === n) return i.add(r), null;
								for (var o = r.getChildBoundables().iterator(); o.hasNext();) {
									var s = o.next();
									s instanceof Ve ? this.boundablesAtLevel(n, s, i) : (F.isTrue(s instanceof je), -1 === n && i.add(s));
								}
								return null;
							}
						}
					},
					{
						key: "query",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.build();
								var e = new dt();
								return this.isEmpty() || this.getIntersectsOp().intersects(this._root.getBounds(), t) && this.queryInternal(t, this._root, e), e;
							}
							if (2 === arguments.length) {
								var n = arguments[0], r = arguments[1];
								if (this.build(), this.isEmpty()) return null;
								this.getIntersectsOp().intersects(this._root.getBounds(), n) && this.queryInternal(n, this._root, r);
							}
						}
					},
					{
						key: "build",
						value: function() {
							if (this._built) return null;
							this._root = this._itemBoundables.isEmpty() ? this.createNode(0) : this.createHigherLevels(this._itemBoundables, -1), this._itemBoundables = null, this._built = !0;
						}
					},
					{
						key: "getRoot",
						value: function() {
							return this.build(), this._root;
						}
					},
					{
						key: "remove",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1];
								return this.build(), !!this.getIntersectsOp().intersects(this._root.getBounds(), t) && this.remove(t, this._root, e);
							}
							if (3 === arguments.length) {
								var n = arguments[0], r = arguments[1], i = arguments[2], o = this.removeItem(r, i);
								if (o) return !0;
								for (var s = null, a = r.getChildBoundables().iterator(); a.hasNext();) {
									var u = a.next();
									if (this.getIntersectsOp().intersects(u.getBounds(), n) && u instanceof Ve && (o = this.remove(n, u, i))) {
										s = u;
										break;
									}
								}
								return null !== s && s.getChildBoundables().isEmpty() && r.getChildBoundables().remove(s), o;
							}
						}
					},
					{
						key: "createHigherLevels",
						value: function(t, e) {
							F.isTrue(!t.isEmpty());
							var n = this.createParentBoundables(t, e + 1);
							return 1 === n.size() ? n.get(0) : this.createHigherLevels(n, e + 1);
						}
					},
					{
						key: "depth",
						value: function() {
							if (0 === arguments.length) return this.isEmpty() ? 0 : (this.build(), this.depth(this._root));
							if (1 === arguments.length) {
								for (var t = 0, e = arguments[0].getChildBoundables().iterator(); e.hasNext();) {
									var n = e.next();
									if (n instanceof Ve) {
										var r = this.depth(n);
										r > t && (t = r);
									}
								}
								return t + 1;
							}
						}
					},
					{
						key: "createParentBoundables",
						value: function(t, e) {
							F.isTrue(!t.isEmpty());
							var n = new dt();
							n.add(this.createNode(e));
							var r = new dt(t);
							He.sort(r, this.getComparator());
							for (var i = r.iterator(); i.hasNext();) {
								var o = i.next();
								this.lastNode(n).getChildBoundables().size() === this.getNodeCapacity() && n.add(this.createNode(e)), this.lastNode(n).addChildBoundable(o);
							}
							return n;
						}
					},
					{
						key: "isEmpty",
						value: function() {
							return this._built ? this._root.isEmpty() : this._itemBoundables.isEmpty();
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [b];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._root = null, this._built = !1, this._itemBoundables = new dt(), this._nodeCapacity = null, 0 === arguments.length) t.constructor_.call(this, t.DEFAULT_NODE_CAPACITY);
						else if (1 === arguments.length) {
							var e = arguments[0];
							F.isTrue(e > 1, "Node capacity must be greater than 1"), this._nodeCapacity = e;
						}
					}
				}, {
					key: "compareDoubles",
					value: function(t, e) {
						return t > e ? 1 : t < e ? -1 : 0;
					}
				}]);
			}();
			Je.IntersectsOp = function() {}, Je.DEFAULT_NODE_CAPACITY = 10;
			var Ke = o(function t() {
				n(this, t);
			}, [{
				key: "distance",
				value: function(t, e) {}
			}]), Qe = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "createParentBoundablesFromVerticalSlices",
						value: function(t, e) {
							F.isTrue(t.length > 0);
							for (var n = new dt(), r = 0; r < t.length; r++) n.addAll(this.createParentBoundablesFromVerticalSlice(t[r], e));
							return n;
						}
					},
					{
						key: "nearestNeighbourK",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1];
								return this.nearestNeighbourK(t, C.POSITIVE_INFINITY, e);
							}
							if (3 === arguments.length) {
								var n = arguments[0], i = arguments[2], o = arguments[1], s = new Xe();
								s.add(n);
								for (var a = new Xe(); !s.isEmpty() && o >= 0;) {
									var u = s.poll(), l = u.getDistance();
									if (l >= o) break;
									u.isLeaves() ? a.size() < i ? a.add(u) : (a.peek().getDistance() > l && (a.poll(), a.add(u)), o = a.peek().getDistance()) : u.expandToQueue(s, o);
								}
								return r.getItems(a);
							}
						}
					},
					{
						key: "createNode",
						value: function(t) {
							return new tn(t);
						}
					},
					{
						key: "size",
						value: function() {
							return 0 === arguments.length ? f(r, "size", this, 1).call(this) : f(r, "size", this, 1).apply(this, arguments);
						}
					},
					{
						key: "insert",
						value: function() {
							if (!(2 === arguments.length && arguments[1] instanceof Object && arguments[0] instanceof Y)) return f(r, "insert", this, 1).apply(this, arguments);
							var t = arguments[0], e = arguments[1];
							if (t.isNull()) return null;
							f(r, "insert", this, 1).call(this, t, e);
						}
					},
					{
						key: "getIntersectsOp",
						value: function() {
							return r.intersectsOp;
						}
					},
					{
						key: "verticalSlices",
						value: function(t, e) {
							for (var n = Math.trunc(Math.ceil(t.size() / e)), r = new Array(e).fill(null), i = t.iterator(), o = 0; o < e; o++) {
								r[o] = new dt();
								for (var s = 0; i.hasNext() && s < n;) {
									var a = i.next();
									r[o].add(a), s++;
								}
							}
							return r;
						}
					},
					{
						key: "query",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return f(r, "query", this, 1).call(this, t);
							}
							if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								f(r, "query", this, 1).call(this, e, n);
							}
						}
					},
					{
						key: "getComparator",
						value: function() {
							return r.yComparator;
						}
					},
					{
						key: "createParentBoundablesFromVerticalSlice",
						value: function(t, e) {
							return f(r, "createParentBoundables", this, 1).call(this, t, e);
						}
					},
					{
						key: "remove",
						value: function() {
							if (2 === arguments.length && arguments[1] instanceof Object && arguments[0] instanceof Y) {
								var t = arguments[0], e = arguments[1];
								return f(r, "remove", this, 1).call(this, t, e);
							}
							return f(r, "remove", this, 1).apply(this, arguments);
						}
					},
					{
						key: "depth",
						value: function() {
							return 0 === arguments.length ? f(r, "depth", this, 1).call(this) : f(r, "depth", this, 1).apply(this, arguments);
						}
					},
					{
						key: "createParentBoundables",
						value: function(t, e) {
							F.isTrue(!t.isEmpty());
							var n = Math.trunc(Math.ceil(t.size() / this.getNodeCapacity())), i = new dt(t);
							He.sort(i, r.xComparator);
							var o = this.verticalSlices(i, Math.trunc(Math.ceil(Math.sqrt(n))));
							return this.createParentBoundablesFromVerticalSlices(o, e);
						}
					},
					{
						key: "nearestNeighbour",
						value: function() {
							if (1 === arguments.length) {
								if (nt(arguments[0], Ke)) {
									var t = arguments[0];
									if (this.isEmpty()) return null;
									var e = new We(this.getRoot(), this.getRoot(), t);
									return this.nearestNeighbour(e);
								}
								if (arguments[0] instanceof We) {
									var n = arguments[0], r = C.POSITIVE_INFINITY, i = null, o = new Xe();
									for (o.add(n); !o.isEmpty() && r > 0;) {
										var s = o.poll(), a = s.getDistance();
										if (a >= r) break;
										s.isLeaves() ? (r = a, i = s) : s.expandToQueue(o, r);
									}
									return null === i ? null : [i.getBoundable(0).getItem(), i.getBoundable(1).getItem()];
								}
							} else {
								if (2 === arguments.length) {
									var u = arguments[0], l = arguments[1];
									if (this.isEmpty() || u.isEmpty()) return null;
									var c = new We(this.getRoot(), u.getRoot(), l);
									return this.nearestNeighbour(c);
								}
								if (3 === arguments.length) {
									var h = arguments[2], f = new je(arguments[0], arguments[1]), d = new We(this.getRoot(), f, h);
									return this.nearestNeighbour(d)[0];
								}
								if (4 === arguments.length) {
									var g = arguments[2], p = arguments[3], y = new je(arguments[0], arguments[1]), v = new We(this.getRoot(), y, g);
									return this.nearestNeighbourK(v, p);
								}
							}
						}
					},
					{
						key: "isWithinDistance",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1], n = C.POSITIVE_INFINITY, r = new Xe();
								for (r.add(t); !r.isEmpty();) {
									var i = r.poll(), o = i.getDistance();
									if (o > e) return !1;
									if (i.maximumDistance() <= e) return !0;
									if (i.isLeaves()) {
										if ((n = o) <= e) return !0;
									} else i.expandToQueue(r, n);
								}
								return !1;
							}
							if (3 === arguments.length) {
								var s = arguments[0], a = arguments[1], u = arguments[2], l = new We(this.getRoot(), s.getRoot(), a);
								return this.isWithinDistance(l, u);
							}
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Ue, b];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							if (0 === arguments.length) r.constructor_.call(this, r.DEFAULT_NODE_CAPACITY);
							else if (1 === arguments.length) {
								var t = arguments[0];
								Je.constructor_.call(this, t);
							}
						}
					},
					{
						key: "centreX",
						value: function(t) {
							return r.avg(t.getMinX(), t.getMaxX());
						}
					},
					{
						key: "avg",
						value: function(t, e) {
							return (t + e) / 2;
						}
					},
					{
						key: "getItems",
						value: function(t) {
							for (var e = new Array(t.size()).fill(null), n = 0; !t.isEmpty();) {
								var r = t.poll();
								e[n] = r.getBoundable(0).getItem(), n++;
							}
							return e;
						}
					},
					{
						key: "centreY",
						value: function(t) {
							return r.avg(t.getMinY(), t.getMaxY());
						}
					}
				]);
			}(Je), tn = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [{
					key: "computeBounds",
					value: function() {
						for (var t = null, e = this.getChildBoundables().iterator(); e.hasNext();) {
							var n = e.next();
							null === t ? t = new Y(n.getBounds()) : t.expandToInclude(n.getBounds());
						}
						return t;
					}
				}], [{
					key: "constructor_",
					value: function() {
						var t = arguments[0];
						Ve.constructor_.call(this, t);
					}
				}]);
			}(Ve);
			Qe.STRtreeNode = tn, Qe.xComparator = new (o(function t() {
				n(this, t);
			}, [{
				key: "interfaces_",
				get: function() {
					return [R];
				}
			}, {
				key: "compare",
				value: function(t, e) {
					return Je.compareDoubles(Qe.centreX(t.getBounds()), Qe.centreX(e.getBounds()));
				}
			}]))(), Qe.yComparator = new (o(function t() {
				n(this, t);
			}, [{
				key: "interfaces_",
				get: function() {
					return [R];
				}
			}, {
				key: "compare",
				value: function(t, e) {
					return Je.compareDoubles(Qe.centreY(t.getBounds()), Qe.centreY(e.getBounds()));
				}
			}]))(), Qe.intersectsOp = new (o(function t() {
				n(this, t);
			}, [{
				key: "interfaces_",
				get: function() {
					return [IntersectsOp];
				}
			}, {
				key: "intersects",
				value: function(t, e) {
					return t.intersects(e);
				}
			}]))(), Qe.DEFAULT_NODE_CAPACITY = 10;
			var en = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "relativeSign",
						value: function(t, e) {
							return t < e ? -1 : t > e ? 1 : 0;
						}
					},
					{
						key: "compare",
						value: function(e, n, r) {
							if (n.equals2D(r)) return 0;
							var i = t.relativeSign(n.x, r.x), o = t.relativeSign(n.y, r.y);
							switch (e) {
								case 0: return t.compareValue(i, o);
								case 1: return t.compareValue(o, i);
								case 2: return t.compareValue(o, -i);
								case 3: return t.compareValue(-i, o);
								case 4: return t.compareValue(-i, -o);
								case 5: return t.compareValue(-o, -i);
								case 6: return t.compareValue(-o, i);
								case 7: return t.compareValue(i, -o);
							}
							return F.shouldNeverReachHere("invalid octant value"), 0;
						}
					},
					{
						key: "compareValue",
						value: function(t, e) {
							return t < 0 ? -1 : t > 0 ? 1 : e < 0 ? -1 : e > 0 ? 1 : 0;
						}
					}
				]);
			}(), nn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getCoordinate",
					value: function() {
						return this.coord;
					}
				},
				{
					key: "print",
					value: function(t) {
						t.print(this.coord), t.print(" seg # = " + this.segmentIndex);
					}
				},
				{
					key: "compareTo",
					value: function(t) {
						var e = t;
						return this.segmentIndex < e.segmentIndex ? -1 : this.segmentIndex > e.segmentIndex ? 1 : this.coord.equals2D(e.coord) ? 0 : this._isInterior ? e._isInterior ? en.compare(this._segmentOctant, this.coord, e.coord) : 1 : -1;
					}
				},
				{
					key: "isEndPoint",
					value: function(t) {
						return 0 === this.segmentIndex && !this._isInterior || this.segmentIndex === t;
					}
				},
				{
					key: "toString",
					value: function() {
						return this.segmentIndex + ":" + this.coord.toString();
					}
				},
				{
					key: "isInterior",
					value: function() {
						return this._isInterior;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [E];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._segString = null, this.coord = null, this.segmentIndex = null, this._segmentOctant = null, this._isInterior = null;
					var t = arguments[0], e = arguments[1], n = arguments[2], r = arguments[3];
					this._segString = t, this.coord = new B(e), this.segmentIndex = n, this._segmentOctant = r, this._isInterior = !e.equals2D(t.getCoordinate(n));
				}
			}]), rn = o(function t() {
				n(this, t);
			}, [
				{
					key: "hasNext",
					value: function() {}
				},
				{
					key: "next",
					value: function() {}
				},
				{
					key: "remove",
					value: function() {}
				}
			]), on = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getSplitCoordinates",
					value: function() {
						var t = new Xt();
						this.addEndpoints();
						for (var e = this.iterator(), n = e.next(); e.hasNext();) {
							var r = e.next();
							this.addEdgeCoordinates(n, r, t), n = r;
						}
						return t.toCoordinateArray();
					}
				},
				{
					key: "addCollapsedNodes",
					value: function() {
						var t = new dt();
						this.findCollapsesFromInsertedNodes(t), this.findCollapsesFromExistingVertices(t);
						for (var e = t.iterator(); e.hasNext();) {
							var n = e.next().intValue();
							this.add(this._edge.getCoordinate(n), n);
						}
					}
				},
				{
					key: "createSplitEdgePts",
					value: function(t, e) {
						var n = e.segmentIndex - t.segmentIndex + 2;
						if (2 === n) return [new B(t.coord), new B(e.coord)];
						var r = this._edge.getCoordinate(e.segmentIndex), i = e.isInterior() || !e.coord.equals2D(r);
						i || n--;
						var o = new Array(n).fill(null), s = 0;
						o[s++] = new B(t.coord);
						for (var a = t.segmentIndex + 1; a <= e.segmentIndex; a++) o[s++] = this._edge.getCoordinate(a);
						return i && (o[s] = new B(e.coord)), o;
					}
				},
				{
					key: "print",
					value: function(t) {
						t.println("Intersections:");
						for (var e = this.iterator(); e.hasNext();) e.next().print(t);
					}
				},
				{
					key: "findCollapsesFromExistingVertices",
					value: function(t) {
						for (var e = 0; e < this._edge.size() - 2; e++) {
							var n = this._edge.getCoordinate(e);
							this._edge.getCoordinate(e + 1);
							var r = this._edge.getCoordinate(e + 2);
							n.equals2D(r) && t.add(it.valueOf(e + 1));
						}
					}
				},
				{
					key: "addEdgeCoordinates",
					value: function(t, e, n) {
						var r = this.createSplitEdgePts(t, e);
						n.add(r, !1);
					}
				},
				{
					key: "iterator",
					value: function() {
						return this._nodeMap.values().iterator();
					}
				},
				{
					key: "addSplitEdges",
					value: function(t) {
						this.addEndpoints(), this.addCollapsedNodes();
						for (var e = this.iterator(), n = e.next(); e.hasNext();) {
							var r = e.next(), i = this.createSplitEdge(n, r);
							t.add(i), n = r;
						}
					}
				},
				{
					key: "findCollapseIndex",
					value: function(t, e, n) {
						if (!t.coord.equals2D(e.coord)) return !1;
						var r = e.segmentIndex - t.segmentIndex;
						return e.isInterior() || r--, 1 === r && (n[0] = t.segmentIndex + 1, !0);
					}
				},
				{
					key: "findCollapsesFromInsertedNodes",
					value: function(t) {
						for (var e = new Array(1).fill(null), n = this.iterator(), r = n.next(); n.hasNext();) {
							var i = n.next();
							this.findCollapseIndex(r, i, e) && t.add(it.valueOf(e[0])), r = i;
						}
					}
				},
				{
					key: "getEdge",
					value: function() {
						return this._edge;
					}
				},
				{
					key: "addEndpoints",
					value: function() {
						var t = this._edge.size() - 1;
						this.add(this._edge.getCoordinate(0), 0), this.add(this._edge.getCoordinate(t), t);
					}
				},
				{
					key: "createSplitEdge",
					value: function(t, e) {
						return new ln(this.createSplitEdgePts(t, e), this._edge.getData());
					}
				},
				{
					key: "add",
					value: function(t, e) {
						var n = new nn(this._edge, t, e, this._edge.getSegmentOctant(e)), r = this._nodeMap.get(n);
						return null !== r ? (F.isTrue(r.coord.equals2D(t), "Found equal nodes with different coordinates"), r) : (this._nodeMap.put(n, n), n);
					}
				},
				{
					key: "checkSplitEdgesCorrectness",
					value: function(t) {
						var e = this._edge.getCoordinates(), n = t.get(0).getCoordinate(0);
						if (!n.equals2D(e[0])) throw new A("bad split edge start point at " + n);
						var r = t.get(t.size() - 1).getCoordinates(), i = r[r.length - 1];
						if (!i.equals2D(e[e.length - 1])) throw new A("bad split edge end point at " + i);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._nodeMap = new Re(), this._edge = null;
					var t = arguments[0];
					this._edge = t;
				}
			}]), sn = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "octant",
					value: function() {
						if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
							var e = arguments[0], n = arguments[1];
							if (0 === e && 0 === n) throw new _("Cannot compute the octant for point ( " + e + ", " + n + " )");
							var r = Math.abs(e), i = Math.abs(n);
							return e >= 0 ? n >= 0 ? r >= i ? 0 : 1 : r >= i ? 7 : 6 : n >= 0 ? r >= i ? 3 : 2 : r >= i ? 4 : 5;
						}
						if (arguments[0] instanceof B && arguments[1] instanceof B) {
							var o = arguments[0], s = arguments[1], a = s.x - o.x, u = s.y - o.y;
							if (0 === a && 0 === u) throw new _("Cannot compute the octant for two identical points " + o);
							return t.octant(a, u);
						}
					}
				}]);
			}(), an = o(function t() {
				n(this, t);
			}, [
				{
					key: "getCoordinates",
					value: function() {}
				},
				{
					key: "size",
					value: function() {}
				},
				{
					key: "getCoordinate",
					value: function(t) {}
				},
				{
					key: "isClosed",
					value: function() {}
				},
				{
					key: "setData",
					value: function(t) {}
				},
				{
					key: "getData",
					value: function() {}
				}
			]), un = o(function t() {
				n(this, t);
			}, [{
				key: "addIntersection",
				value: function(t, e) {}
			}, {
				key: "interfaces_",
				get: function() {
					return [an];
				}
			}]), ln = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getCoordinates",
						value: function() {
							return this._pts;
						}
					},
					{
						key: "size",
						value: function() {
							return this._pts.length;
						}
					},
					{
						key: "getCoordinate",
						value: function(t) {
							return this._pts[t];
						}
					},
					{
						key: "isClosed",
						value: function() {
							return this._pts[0].equals(this._pts[this._pts.length - 1]);
						}
					},
					{
						key: "getSegmentOctant",
						value: function(t) {
							return t === this._pts.length - 1 ? -1 : this.safeOctant(this.getCoordinate(t), this.getCoordinate(t + 1));
						}
					},
					{
						key: "setData",
						value: function(t) {
							this._data = t;
						}
					},
					{
						key: "safeOctant",
						value: function(t, e) {
							return t.equals2D(e) ? 0 : sn.octant(t, e);
						}
					},
					{
						key: "getData",
						value: function() {
							return this._data;
						}
					},
					{
						key: "addIntersection",
						value: function() {
							if (2 === arguments.length) {
								var t = arguments[0], e = arguments[1];
								this.addIntersectionNode(t, e);
							} else if (4 === arguments.length) {
								var n = arguments[1], r = arguments[3], i = new B(arguments[0].getIntersection(r));
								this.addIntersection(i, n);
							}
						}
					},
					{
						key: "toString",
						value: function() {
							return ye.toLineString(new Wt(this._pts));
						}
					},
					{
						key: "getNodeList",
						value: function() {
							return this._nodeList;
						}
					},
					{
						key: "addIntersectionNode",
						value: function(t, e) {
							var n = e, r = n + 1;
							if (r < this._pts.length) {
								var i = this._pts[r];
								t.equals2D(i) && (n = r);
							}
							return this._nodeList.add(t, n);
						}
					},
					{
						key: "addIntersections",
						value: function(t, e, n) {
							for (var r = 0; r < t.getIntersectionNum(); r++) this.addIntersection(t, e, n, r);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [un];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._nodeList = new on(this), this._pts = null, this._data = null;
						var t = arguments[0], e = arguments[1];
						this._pts = t, this._data = e;
					}
				}, {
					key: "getNodedSubstrings",
					value: function() {
						if (1 === arguments.length) {
							var e = arguments[0], n = new dt();
							return t.getNodedSubstrings(e, n), n;
						}
						if (2 === arguments.length) for (var r = arguments[1], i = arguments[0].iterator(); i.hasNext();) i.next().getNodeList().addSplitEdges(r);
					}
				}]);
			}(), cn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "minX",
						value: function() {
							return Math.min(this.p0.x, this.p1.x);
						}
					},
					{
						key: "orientationIndex",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0], n = lt.index(this.p0, this.p1, e.p0), r = lt.index(this.p0, this.p1, e.p1);
								return n >= 0 && r >= 0 || n <= 0 && r <= 0 ? Math.max(n, r) : 0;
							}
							if (arguments[0] instanceof B) {
								var i = arguments[0];
								return lt.index(this.p0, this.p1, i);
							}
						}
					},
					{
						key: "toGeometry",
						value: function(t) {
							return t.createLineString([this.p0, this.p1]);
						}
					},
					{
						key: "isVertical",
						value: function() {
							return this.p0.x === this.p1.x;
						}
					},
					{
						key: "equals",
						value: function(e) {
							if (!(e instanceof t)) return !1;
							var n = e;
							return this.p0.equals(n.p0) && this.p1.equals(n.p1);
						}
					},
					{
						key: "intersection",
						value: function(t) {
							var e = new me();
							return e.computeIntersection(this.p0, this.p1, t.p0, t.p1), e.hasIntersection() ? e.getIntersection(0) : null;
						}
					},
					{
						key: "project",
						value: function() {
							if (arguments[0] instanceof B) {
								var e = arguments[0];
								if (e.equals(this.p0) || e.equals(this.p1)) return new B(e);
								var n = this.projectionFactor(e), r = new B();
								return r.x = this.p0.x + n * (this.p1.x - this.p0.x), r.y = this.p0.y + n * (this.p1.y - this.p0.y), r;
							}
							if (arguments[0] instanceof t) {
								var i = arguments[0], o = this.projectionFactor(i.p0), s = this.projectionFactor(i.p1);
								if (o >= 1 && s >= 1) return null;
								if (o <= 0 && s <= 0) return null;
								var a = this.project(i.p0);
								o < 0 && (a = this.p0), o > 1 && (a = this.p1);
								var u = this.project(i.p1);
								return s < 0 && (u = this.p0), s > 1 && (u = this.p1), new t(a, u);
							}
						}
					},
					{
						key: "normalize",
						value: function() {
							this.p1.compareTo(this.p0) < 0 && this.reverse();
						}
					},
					{
						key: "angle",
						value: function() {
							return Math.atan2(this.p1.y - this.p0.y, this.p1.x - this.p0.x);
						}
					},
					{
						key: "getCoordinate",
						value: function(t) {
							return 0 === t ? this.p0 : this.p1;
						}
					},
					{
						key: "distancePerpendicular",
						value: function(t) {
							return _t.pointToLinePerpendicular(t, this.p0, this.p1);
						}
					},
					{
						key: "minY",
						value: function() {
							return Math.min(this.p0.y, this.p1.y);
						}
					},
					{
						key: "midPoint",
						value: function() {
							return t.midPoint(this.p0, this.p1);
						}
					},
					{
						key: "projectionFactor",
						value: function(t) {
							if (t.equals(this.p0)) return 0;
							if (t.equals(this.p1)) return 1;
							var e = this.p1.x - this.p0.x, n = this.p1.y - this.p0.y, r = e * e + n * n;
							return r <= 0 ? C.NaN : ((t.x - this.p0.x) * e + (t.y - this.p0.y) * n) / r;
						}
					},
					{
						key: "closestPoints",
						value: function(t) {
							var e = this.intersection(t);
							if (null !== e) return [e, e];
							var n = new Array(2).fill(null), r = C.MAX_VALUE, i = null, o = this.closestPoint(t.p0);
							r = o.distance(t.p0), n[0] = o, n[1] = t.p0;
							var s = this.closestPoint(t.p1);
							(i = s.distance(t.p1)) < r && (r = i, n[0] = s, n[1] = t.p1);
							var a = t.closestPoint(this.p0);
							(i = a.distance(this.p0)) < r && (r = i, n[0] = this.p0, n[1] = a);
							var u = t.closestPoint(this.p1);
							return (i = u.distance(this.p1)) < r && (r = i, n[0] = this.p1, n[1] = u), n;
						}
					},
					{
						key: "closestPoint",
						value: function(t) {
							var e = this.projectionFactor(t);
							return e > 0 && e < 1 ? this.project(t) : this.p0.distance(t) < this.p1.distance(t) ? this.p0 : this.p1;
						}
					},
					{
						key: "maxX",
						value: function() {
							return Math.max(this.p0.x, this.p1.x);
						}
					},
					{
						key: "getLength",
						value: function() {
							return this.p0.distance(this.p1);
						}
					},
					{
						key: "compareTo",
						value: function(t) {
							var e = t, n = this.p0.compareTo(e.p0);
							return 0 !== n ? n : this.p1.compareTo(e.p1);
						}
					},
					{
						key: "reverse",
						value: function() {
							var t = this.p0;
							this.p0 = this.p1, this.p1 = t;
						}
					},
					{
						key: "equalsTopo",
						value: function(t) {
							return this.p0.equals(t.p0) && this.p1.equals(t.p1) || this.p0.equals(t.p1) && this.p1.equals(t.p0);
						}
					},
					{
						key: "lineIntersection",
						value: function(t) {
							return yt.intersection(this.p0, this.p1, t.p0, t.p1);
						}
					},
					{
						key: "maxY",
						value: function() {
							return Math.max(this.p0.y, this.p1.y);
						}
					},
					{
						key: "pointAlongOffset",
						value: function(t, e) {
							var n = this.p0.x + t * (this.p1.x - this.p0.x), r = this.p0.y + t * (this.p1.y - this.p0.y), i = this.p1.x - this.p0.x, o = this.p1.y - this.p0.y, s = Math.sqrt(i * i + o * o), a = 0, u = 0;
							if (0 !== e) {
								if (s <= 0) throw new IllegalStateException("Cannot compute offset from zero-length line segment");
								a = e * i / s, u = e * o / s;
							}
							return new B(n - u, r + a);
						}
					},
					{
						key: "setCoordinates",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								this.setCoordinates(t.p0, t.p1);
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								this.p0.x = e.x, this.p0.y = e.y, this.p1.x = n.x, this.p1.y = n.y;
							}
						}
					},
					{
						key: "segmentFraction",
						value: function(t) {
							var e = this.projectionFactor(t);
							return e < 0 ? e = 0 : (e > 1 || C.isNaN(e)) && (e = 1), e;
						}
					},
					{
						key: "toString",
						value: function() {
							return "LINESTRING( " + this.p0.x + " " + this.p0.y + ", " + this.p1.x + " " + this.p1.y + ")";
						}
					},
					{
						key: "isHorizontal",
						value: function() {
							return this.p0.y === this.p1.y;
						}
					},
					{
						key: "reflect",
						value: function(t) {
							var e = this.p1.getY() - this.p0.getY(), n = this.p0.getX() - this.p1.getX(), r = this.p0.getY() * (this.p1.getX() - this.p0.getX()) - this.p0.getX() * (this.p1.getY() - this.p0.getY()), i = e * e + n * n, o = e * e - n * n, s = t.getX(), a = t.getY();
							return new B((-o * s - 2 * e * n * a - 2 * e * r) / i, (o * a - 2 * e * n * s - 2 * n * r) / i);
						}
					},
					{
						key: "distance",
						value: function() {
							if (arguments[0] instanceof t) {
								var e = arguments[0];
								return _t.segmentToSegment(this.p0, this.p1, e.p0, e.p1);
							}
							if (arguments[0] instanceof B) {
								var n = arguments[0];
								return _t.pointToSegment(n, this.p0, this.p1);
							}
						}
					},
					{
						key: "pointAlong",
						value: function(t) {
							var e = new B();
							return e.x = this.p0.x + t * (this.p1.x - this.p0.x), e.y = this.p0.y + t * (this.p1.y - this.p0.y), e;
						}
					},
					{
						key: "hashCode",
						value: function() {
							var t = C.doubleToLongBits(this.p0.x);
							t ^= 31 * C.doubleToLongBits(this.p0.y);
							var e = Math.trunc(t) ^ Math.trunc(t >> 32), n = C.doubleToLongBits(this.p1.x);
							return n ^= 31 * C.doubleToLongBits(this.p1.y), e ^ Math.trunc(n) ^ Math.trunc(n >> 32);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [E, b];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.p0 = null, this.p1 = null, 0 === arguments.length) t.constructor_.call(this, new B(), new B());
						else if (1 === arguments.length) {
							var e = arguments[0];
							t.constructor_.call(this, e.p0, e.p1);
						} else if (2 === arguments.length) {
							var n = arguments[0], r = arguments[1];
							this.p0 = n, this.p1 = r;
						} else if (4 === arguments.length) {
							var i = arguments[0], o = arguments[1], s = arguments[2], a = arguments[3];
							t.constructor_.call(this, new B(i, o), new B(s, a));
						}
					}
				}, {
					key: "midPoint",
					value: function(t, e) {
						return new B((t.x + e.x) / 2, (t.y + e.y) / 2);
					}
				}]);
			}(), hn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [{
				key: "overlap",
				value: function() {
					if (2 === arguments.length);
					else if (4 === arguments.length) {
						var t = arguments[1], e = arguments[2], n = arguments[3];
						arguments[0].getLineSegment(t, this._overlapSeg1), e.getLineSegment(n, this._overlapSeg2), this.overlap(this._overlapSeg1, this._overlapSeg2);
					}
				}
			}], [{
				key: "constructor_",
				value: function() {
					this._overlapSeg1 = new cn(), this._overlapSeg2 = new cn();
				}
			}]), fn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getLineSegment",
					value: function(t, e) {
						e.p0 = this._pts[t], e.p1 = this._pts[t + 1];
					}
				},
				{
					key: "computeSelect",
					value: function(t, e, n, r) {
						var i = this._pts[e], o = this._pts[n];
						if (n - e == 1) return r.select(this, e), null;
						if (!t.intersects(i, o)) return null;
						var s = Math.trunc((e + n) / 2);
						e < s && this.computeSelect(t, e, s, r), s < n && this.computeSelect(t, s, n, r);
					}
				},
				{
					key: "getCoordinates",
					value: function() {
						for (var t = new Array(this._end - this._start + 1).fill(null), e = 0, n = this._start; n <= this._end; n++) t[e++] = this._pts[n];
						return t;
					}
				},
				{
					key: "computeOverlaps",
					value: function() {
						if (2 === arguments.length) {
							var t = arguments[0], e = arguments[1];
							this.computeOverlaps(this._start, this._end, t, t._start, t._end, e);
						} else if (6 === arguments.length) {
							var n = arguments[0], r = arguments[1], i = arguments[2], o = arguments[3], s = arguments[4], a = arguments[5];
							if (r - n == 1 && s - o == 1) return a.overlap(this, n, i, o), null;
							if (!this.overlaps(n, r, i, o, s)) return null;
							var u = Math.trunc((n + r) / 2), l = Math.trunc((o + s) / 2);
							n < u && (o < l && this.computeOverlaps(n, u, i, o, l, a), l < s && this.computeOverlaps(n, u, i, l, s, a)), u < r && (o < l && this.computeOverlaps(u, r, i, o, l, a), l < s && this.computeOverlaps(u, r, i, l, s, a));
						}
					}
				},
				{
					key: "setId",
					value: function(t) {
						this._id = t;
					}
				},
				{
					key: "select",
					value: function(t, e) {
						this.computeSelect(t, this._start, this._end, e);
					}
				},
				{
					key: "getEnvelope",
					value: function() {
						if (null === this._env) {
							var t = this._pts[this._start], e = this._pts[this._end];
							this._env = new Y(t, e);
						}
						return this._env;
					}
				},
				{
					key: "overlaps",
					value: function(t, e, n, r, i) {
						return Y.intersects(this._pts[t], this._pts[e], n._pts[r], n._pts[i]);
					}
				},
				{
					key: "getEndIndex",
					value: function() {
						return this._end;
					}
				},
				{
					key: "getStartIndex",
					value: function() {
						return this._start;
					}
				},
				{
					key: "getContext",
					value: function() {
						return this._context;
					}
				},
				{
					key: "getId",
					value: function() {
						return this._id;
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._pts = null, this._start = null, this._end = null, this._env = null, this._context = null, this._id = null;
					var t = arguments[0], e = arguments[1], n = arguments[2], r = arguments[3];
					this._pts = t, this._start = e, this._end = n, this._context = r;
				}
			}]), dn = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [{
					key: "findChainEnd",
					value: function(t, e) {
						for (var n = e; n < t.length - 1 && t[n].equals2D(t[n + 1]);) n++;
						if (n >= t.length - 1) return t.length - 1;
						for (var r = De.quadrant(t[n], t[n + 1]), i = e + 1; i < t.length && (t[i - 1].equals2D(t[i]) || De.quadrant(t[i - 1], t[i]) === r);) i++;
						return i - 1;
					}
				}, {
					key: "getChains",
					value: function() {
						if (1 === arguments.length) {
							var e = arguments[0];
							return t.getChains(e, null);
						}
						if (2 === arguments.length) {
							var n = arguments[0], r = arguments[1], i = new dt(), o = 0;
							do {
								var s = t.findChainEnd(n, o), a = new fn(n, o, s, r);
								i.add(a), o = s;
							} while (o < n.length - 1);
							return i;
						}
					}
				}]);
			}(), gn = o(function t() {
				n(this, t);
			}, [{
				key: "computeNodes",
				value: function(t) {}
			}, {
				key: "getNodedSubstrings",
				value: function() {}
			}]), pn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [{
				key: "setSegmentIntersector",
				value: function(t) {
					this._segInt = t;
				}
			}, {
				key: "interfaces_",
				get: function() {
					return [gn];
				}
			}], [{
				key: "constructor_",
				value: function() {
					if (this._segInt = null, 0 === arguments.length);
					else if (1 === arguments.length) {
						var t = arguments[0];
						this.setSegmentIntersector(t);
					}
				}
			}]), yn = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getMonotoneChains",
						value: function() {
							return this._monoChains;
						}
					},
					{
						key: "getNodedSubstrings",
						value: function() {
							return ln.getNodedSubstrings(this._nodedSegStrings);
						}
					},
					{
						key: "getIndex",
						value: function() {
							return this._index;
						}
					},
					{
						key: "add",
						value: function(t) {
							for (var e = dn.getChains(t.getCoordinates(), t).iterator(); e.hasNext();) {
								var n = e.next();
								n.setId(this._idCounter++), this._index.insert(n.getEnvelope(), n), this._monoChains.add(n);
							}
						}
					},
					{
						key: "computeNodes",
						value: function(t) {
							this._nodedSegStrings = t;
							for (var e = t.iterator(); e.hasNext();) this.add(e.next());
							this.intersectChains();
						}
					},
					{
						key: "intersectChains",
						value: function() {
							for (var t = new vn(this._segInt), e = this._monoChains.iterator(); e.hasNext();) for (var n = e.next(), r = this._index.query(n.getEnvelope()).iterator(); r.hasNext();) {
								var i = r.next();
								if (i.getId() > n.getId() && (n.computeOverlaps(i, t), this._nOverlaps++), this._segInt.isDone()) return null;
							}
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._monoChains = new dt(), this._index = new Qe(), this._idCounter = 0, this._nodedSegStrings = null, this._nOverlaps = 0, 0 === arguments.length);
						else if (1 === arguments.length) {
							var t = arguments[0];
							pn.constructor_.call(this, t);
						}
					}
				}]);
			}(pn), vn = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [{
					key: "overlap",
					value: function() {
						if (4 !== arguments.length) return f(r, "overlap", this, 1).apply(this, arguments);
						var t = arguments[1], e = arguments[2], n = arguments[3], i = arguments[0].getContext(), o = e.getContext();
						this._si.processIntersections(i, t, o, n);
					}
				}], [{
					key: "constructor_",
					value: function() {
						this._si = null;
						var t = arguments[0];
						this._si = t;
					}
				}]);
			}(hn);
			yn.SegmentOverlapAction = vn;
			var mn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "isDeletable",
						value: function(t, e, n, r) {
							var i = this._inputLine[t], o = this._inputLine[e], s = this._inputLine[n];
							return !!this.isConcave(i, o, s) && !!this.isShallow(i, o, s, r) && this.isShallowSampled(i, o, t, n, r);
						}
					},
					{
						key: "deleteShallowConcavities",
						value: function() {
							for (var e = 1, n = this.findNextNonDeletedIndex(e), r = this.findNextNonDeletedIndex(n), i = !1; r < this._inputLine.length;) {
								var o = !1;
								this.isDeletable(e, n, r, this._distanceTol) && (this._isDeleted[n] = t.DELETE, o = !0, i = !0), e = o ? r : n, n = this.findNextNonDeletedIndex(e), r = this.findNextNonDeletedIndex(n);
							}
							return i;
						}
					},
					{
						key: "isShallowConcavity",
						value: function(t, e, n, r) {
							return lt.index(t, e, n) === this._angleOrientation && _t.pointToSegment(e, t, n) < r;
						}
					},
					{
						key: "isShallowSampled",
						value: function(e, n, r, i, o) {
							var s = Math.trunc((i - r) / t.NUM_PTS_TO_CHECK);
							s <= 0 && (s = 1);
							for (var a = r; a < i; a += s) if (!this.isShallow(e, n, this._inputLine[a], o)) return !1;
							return !0;
						}
					},
					{
						key: "isConcave",
						value: function(t, e, n) {
							return lt.index(t, e, n) === this._angleOrientation;
						}
					},
					{
						key: "simplify",
						value: function(t) {
							this._distanceTol = Math.abs(t), t < 0 && (this._angleOrientation = lt.CLOCKWISE), this._isDeleted = new Array(this._inputLine.length).fill(null);
							var e = !1;
							do
								e = this.deleteShallowConcavities();
							while (e);
							return this.collapseLine();
						}
					},
					{
						key: "findNextNonDeletedIndex",
						value: function(e) {
							for (var n = e + 1; n < this._inputLine.length && this._isDeleted[n] === t.DELETE;) n++;
							return n;
						}
					},
					{
						key: "isShallow",
						value: function(t, e, n, r) {
							return _t.pointToSegment(e, t, n) < r;
						}
					},
					{
						key: "collapseLine",
						value: function() {
							for (var e = new Xt(), n = 0; n < this._inputLine.length; n++) this._isDeleted[n] !== t.DELETE && e.add(this._inputLine[n]);
							return e.toCoordinateArray();
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._inputLine = null, this._distanceTol = null, this._isDeleted = null, this._angleOrientation = lt.COUNTERCLOCKWISE;
						var t = arguments[0];
						this._inputLine = t;
					}
				}, {
					key: "simplify",
					value: function(e, n) {
						return new t(e).simplify(n);
					}
				}]);
			}();
			mn.INIT = 0, mn.DELETE = 1, mn.KEEP = 1, mn.NUM_PTS_TO_CHECK = 10;
			var _n = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getCoordinates",
						value: function() {
							return this._ptList.toArray(t.COORDINATE_ARRAY_TYPE);
						}
					},
					{
						key: "setPrecisionModel",
						value: function(t) {
							this._precisionModel = t;
						}
					},
					{
						key: "addPt",
						value: function(t) {
							var e = new B(t);
							if (this._precisionModel.makePrecise(e), this.isRedundant(e)) return null;
							this._ptList.add(e);
						}
					},
					{
						key: "reverse",
						value: function() {}
					},
					{
						key: "addPts",
						value: function(t, e) {
							if (e) for (var n = 0; n < t.length; n++) this.addPt(t[n]);
							else for (var r = t.length - 1; r >= 0; r--) this.addPt(t[r]);
						}
					},
					{
						key: "isRedundant",
						value: function(t) {
							if (this._ptList.size() < 1) return !1;
							var e = this._ptList.get(this._ptList.size() - 1);
							return t.distance(e) < this._minimimVertexDistance;
						}
					},
					{
						key: "toString",
						value: function() {
							return new re().createLineString(this.getCoordinates()).toString();
						}
					},
					{
						key: "closeRing",
						value: function() {
							if (this._ptList.size() < 1) return null;
							var t = new B(this._ptList.get(0)), e = this._ptList.get(this._ptList.size() - 1);
							if (t.equals(e)) return null;
							this._ptList.add(t);
						}
					},
					{
						key: "setMinimumVertexDistance",
						value: function(t) {
							this._minimimVertexDistance = t;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._ptList = null, this._precisionModel = null, this._minimimVertexDistance = 0, this._ptList = new dt();
					}
				}]);
			}();
			_n.COORDINATE_ARRAY_TYPE = new Array(0).fill(null);
			var xn = function() {
				function t() {
					n(this, t);
				}
				return o(t, null, [
					{
						key: "toDegrees",
						value: function(t) {
							return 180 * t / Math.PI;
						}
					},
					{
						key: "normalize",
						value: function(e) {
							for (; e > Math.PI;) e -= t.PI_TIMES_2;
							for (; e <= -Math.PI;) e += t.PI_TIMES_2;
							return e;
						}
					},
					{
						key: "angle",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0];
								return Math.atan2(t.y, t.x);
							}
							if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1], r = n.x - e.x, i = n.y - e.y;
								return Math.atan2(i, r);
							}
						}
					},
					{
						key: "isAcute",
						value: function(t, e, n) {
							var r = t.x - e.x, i = t.y - e.y;
							return r * (n.x - e.x) + i * (n.y - e.y) > 0;
						}
					},
					{
						key: "isObtuse",
						value: function(t, e, n) {
							var r = t.x - e.x, i = t.y - e.y;
							return r * (n.x - e.x) + i * (n.y - e.y) < 0;
						}
					},
					{
						key: "interiorAngle",
						value: function(e, n, r) {
							var i = t.angle(n, e), o = t.angle(n, r);
							return Math.abs(o - i);
						}
					},
					{
						key: "normalizePositive",
						value: function(e) {
							if (e < 0) {
								for (; e < 0;) e += t.PI_TIMES_2;
								e >= t.PI_TIMES_2 && (e = 0);
							} else {
								for (; e >= t.PI_TIMES_2;) e -= t.PI_TIMES_2;
								e < 0 && (e = 0);
							}
							return e;
						}
					},
					{
						key: "angleBetween",
						value: function(e, n, r) {
							var i = t.angle(n, e), o = t.angle(n, r);
							return t.diff(i, o);
						}
					},
					{
						key: "diff",
						value: function(t, e) {
							var n = null;
							return (n = t < e ? e - t : t - e) > Math.PI && (n = 2 * Math.PI - n), n;
						}
					},
					{
						key: "toRadians",
						value: function(t) {
							return t * Math.PI / 180;
						}
					},
					{
						key: "getTurn",
						value: function(e, n) {
							var r = Math.sin(n - e);
							return r > 0 ? t.COUNTERCLOCKWISE : r < 0 ? t.CLOCKWISE : t.NONE;
						}
					},
					{
						key: "angleBetweenOriented",
						value: function(e, n, r) {
							var i = t.angle(n, e), o = t.angle(n, r) - i;
							return o <= -Math.PI ? o + t.PI_TIMES_2 : o > Math.PI ? o - t.PI_TIMES_2 : o;
						}
					}
				]);
			}();
			xn.PI_TIMES_2 = 2 * Math.PI, xn.PI_OVER_2 = Math.PI / 2, xn.PI_OVER_4 = Math.PI / 4, xn.COUNTERCLOCKWISE = lt.COUNTERCLOCKWISE, xn.CLOCKWISE = lt.CLOCKWISE, xn.NONE = lt.COLLINEAR;
			var En = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "addNextSegment",
						value: function(t, e) {
							if (this._s0 = this._s1, this._s1 = this._s2, this._s2 = t, this._seg0.setCoordinates(this._s0, this._s1), this.computeOffsetSegment(this._seg0, this._side, this._distance, this._offset0), this._seg1.setCoordinates(this._s1, this._s2), this.computeOffsetSegment(this._seg1, this._side, this._distance, this._offset1), this._s1.equals(this._s2)) return null;
							var n = lt.index(this._s0, this._s1, this._s2), r = n === lt.CLOCKWISE && this._side === J.LEFT || n === lt.COUNTERCLOCKWISE && this._side === J.RIGHT;
							0 === n ? this.addCollinear(e) : r ? this.addOutsideTurn(n, e) : this.addInsideTurn(n, e);
						}
					},
					{
						key: "addLineEndCap",
						value: function(t, e) {
							var n = new cn(t, e), r = new cn();
							this.computeOffsetSegment(n, J.LEFT, this._distance, r);
							var i = new cn();
							this.computeOffsetSegment(n, J.RIGHT, this._distance, i);
							var o = e.x - t.x, s = e.y - t.y, a = Math.atan2(s, o);
							switch (this._bufParams.getEndCapStyle()) {
								case v.CAP_ROUND:
									this._segList.addPt(r.p1), this.addDirectedFillet(e, a + Math.PI / 2, a - Math.PI / 2, lt.CLOCKWISE, this._distance), this._segList.addPt(i.p1);
									break;
								case v.CAP_FLAT:
									this._segList.addPt(r.p1), this._segList.addPt(i.p1);
									break;
								case v.CAP_SQUARE:
									var u = new B();
									u.x = Math.abs(this._distance) * Math.cos(a), u.y = Math.abs(this._distance) * Math.sin(a);
									var l = new B(r.p1.x + u.x, r.p1.y + u.y), c = new B(i.p1.x + u.x, i.p1.y + u.y);
									this._segList.addPt(l), this._segList.addPt(c);
							}
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							return this._segList.getCoordinates();
						}
					},
					{
						key: "addMitreJoin",
						value: function(t, e, n, r) {
							var i = yt.intersection(e.p0, e.p1, n.p0, n.p1);
							if (null !== i && (r <= 0 ? 1 : i.distance(t) / Math.abs(r)) <= this._bufParams.getMitreLimit()) return this._segList.addPt(i), null;
							this.addLimitedMitreJoin(e, n, r, this._bufParams.getMitreLimit());
						}
					},
					{
						key: "addOutsideTurn",
						value: function(e, n) {
							if (this._offset0.p1.distance(this._offset1.p0) < this._distance * t.OFFSET_SEGMENT_SEPARATION_FACTOR) return this._segList.addPt(this._offset0.p1), null;
							this._bufParams.getJoinStyle() === v.JOIN_MITRE ? this.addMitreJoin(this._s1, this._offset0, this._offset1, this._distance) : this._bufParams.getJoinStyle() === v.JOIN_BEVEL ? this.addBevelJoin(this._offset0, this._offset1) : (n && this._segList.addPt(this._offset0.p1), this.addCornerFillet(this._s1, this._offset0.p1, this._offset1.p0, e, this._distance), this._segList.addPt(this._offset1.p0));
						}
					},
					{
						key: "createSquare",
						value: function(t) {
							this._segList.addPt(new B(t.x + this._distance, t.y + this._distance)), this._segList.addPt(new B(t.x + this._distance, t.y - this._distance)), this._segList.addPt(new B(t.x - this._distance, t.y - this._distance)), this._segList.addPt(new B(t.x - this._distance, t.y + this._distance)), this._segList.closeRing();
						}
					},
					{
						key: "addSegments",
						value: function(t, e) {
							this._segList.addPts(t, e);
						}
					},
					{
						key: "addFirstSegment",
						value: function() {
							this._segList.addPt(this._offset1.p0);
						}
					},
					{
						key: "addCornerFillet",
						value: function(t, e, n, r, i) {
							var o = e.x - t.x, s = e.y - t.y, a = Math.atan2(s, o), u = n.x - t.x, l = n.y - t.y, c = Math.atan2(l, u);
							r === lt.CLOCKWISE ? a <= c && (a += 2 * Math.PI) : a >= c && (a -= 2 * Math.PI), this._segList.addPt(e), this.addDirectedFillet(t, a, c, r, i), this._segList.addPt(n);
						}
					},
					{
						key: "addLastSegment",
						value: function() {
							this._segList.addPt(this._offset1.p1);
						}
					},
					{
						key: "initSideSegments",
						value: function(t, e, n) {
							this._s1 = t, this._s2 = e, this._side = n, this._seg1.setCoordinates(t, e), this.computeOffsetSegment(this._seg1, n, this._distance, this._offset1);
						}
					},
					{
						key: "addLimitedMitreJoin",
						value: function(t, e, n, r) {
							var i = this._seg0.p1, o = xn.angle(i, this._seg0.p0), s = xn.angleBetweenOriented(this._seg0.p0, i, this._seg1.p1) / 2, a = xn.normalize(o + s), u = xn.normalize(a + Math.PI), l = r * n, c = n - l * Math.abs(Math.sin(s)), h = new cn(i, new B(i.x + l * Math.cos(u), i.y + l * Math.sin(u))), f = h.pointAlongOffset(1, c), d = h.pointAlongOffset(1, -c);
							this._side === J.LEFT ? (this._segList.addPt(f), this._segList.addPt(d)) : (this._segList.addPt(d), this._segList.addPt(f));
						}
					},
					{
						key: "addDirectedFillet",
						value: function(t, e, n, r, i) {
							var o = r === lt.CLOCKWISE ? -1 : 1, s = Math.abs(e - n), a = Math.trunc(s / this._filletAngleQuantum + .5);
							if (a < 1) return null;
							for (var u = s / a, l = new B(), c = 0; c < a; c++) {
								var h = e + o * c * u;
								l.x = t.x + i * Math.cos(h), l.y = t.y + i * Math.sin(h), this._segList.addPt(l);
							}
						}
					},
					{
						key: "computeOffsetSegment",
						value: function(t, e, n, r) {
							var i = e === J.LEFT ? 1 : -1, o = t.p1.x - t.p0.x, s = t.p1.y - t.p0.y, a = Math.sqrt(o * o + s * s), u = i * n * o / a, l = i * n * s / a;
							r.p0.x = t.p0.x - l, r.p0.y = t.p0.y + u, r.p1.x = t.p1.x - l, r.p1.y = t.p1.y + u;
						}
					},
					{
						key: "addInsideTurn",
						value: function(e, n) {
							if (this._li.computeIntersection(this._offset0.p0, this._offset0.p1, this._offset1.p0, this._offset1.p1), this._li.hasIntersection()) this._segList.addPt(this._li.getIntersection(0));
							else if (this._hasNarrowConcaveAngle = !0, this._offset0.p1.distance(this._offset1.p0) < this._distance * t.INSIDE_TURN_VERTEX_SNAP_DISTANCE_FACTOR) this._segList.addPt(this._offset0.p1);
							else {
								if (this._segList.addPt(this._offset0.p1), this._closingSegLengthFactor > 0) {
									var r = new B((this._closingSegLengthFactor * this._offset0.p1.x + this._s1.x) / (this._closingSegLengthFactor + 1), (this._closingSegLengthFactor * this._offset0.p1.y + this._s1.y) / (this._closingSegLengthFactor + 1));
									this._segList.addPt(r);
									var i = new B((this._closingSegLengthFactor * this._offset1.p0.x + this._s1.x) / (this._closingSegLengthFactor + 1), (this._closingSegLengthFactor * this._offset1.p0.y + this._s1.y) / (this._closingSegLengthFactor + 1));
									this._segList.addPt(i);
								} else this._segList.addPt(this._s1);
								this._segList.addPt(this._offset1.p0);
							}
						}
					},
					{
						key: "createCircle",
						value: function(t) {
							var e = new B(t.x + this._distance, t.y);
							this._segList.addPt(e), this.addDirectedFillet(t, 0, 2 * Math.PI, -1, this._distance), this._segList.closeRing();
						}
					},
					{
						key: "addBevelJoin",
						value: function(t, e) {
							this._segList.addPt(t.p1), this._segList.addPt(e.p0);
						}
					},
					{
						key: "init",
						value: function(e) {
							this._distance = e, this._maxCurveSegmentError = e * (1 - Math.cos(this._filletAngleQuantum / 2)), this._segList = new _n(), this._segList.setPrecisionModel(this._precisionModel), this._segList.setMinimumVertexDistance(e * t.CURVE_VERTEX_SNAP_DISTANCE_FACTOR);
						}
					},
					{
						key: "addCollinear",
						value: function(t) {
							this._li.computeIntersection(this._s0, this._s1, this._s1, this._s2), this._li.getIntersectionNum() >= 2 && (this._bufParams.getJoinStyle() === v.JOIN_BEVEL || this._bufParams.getJoinStyle() === v.JOIN_MITRE ? (t && this._segList.addPt(this._offset0.p1), this._segList.addPt(this._offset1.p0)) : this.addCornerFillet(this._s1, this._offset0.p1, this._offset1.p0, lt.CLOCKWISE, this._distance));
						}
					},
					{
						key: "closeRing",
						value: function() {
							this._segList.closeRing();
						}
					},
					{
						key: "hasNarrowConcaveAngle",
						value: function() {
							return this._hasNarrowConcaveAngle;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._maxCurveSegmentError = 0, this._filletAngleQuantum = null, this._closingSegLengthFactor = 1, this._segList = null, this._distance = 0, this._precisionModel = null, this._bufParams = null, this._li = null, this._s0 = null, this._s1 = null, this._s2 = null, this._seg0 = new cn(), this._seg1 = new cn(), this._offset0 = new cn(), this._offset1 = new cn(), this._side = 0, this._hasNarrowConcaveAngle = !1;
						var e = arguments[0], n = arguments[1], r = arguments[2];
						this._precisionModel = e, this._bufParams = n, this._li = new me(), this._filletAngleQuantum = Math.PI / 2 / n.getQuadrantSegments(), n.getQuadrantSegments() >= 8 && n.getJoinStyle() === v.JOIN_ROUND && (this._closingSegLengthFactor = t.MAX_CLOSING_SEG_LEN_FACTOR), this.init(r);
					}
				}]);
			}();
			En.OFFSET_SEGMENT_SEPARATION_FACTOR = .001, En.INSIDE_TURN_VERTEX_SNAP_DISTANCE_FACTOR = .001, En.CURVE_VERTEX_SNAP_DISTANCE_FACTOR = 1e-6, En.MAX_CLOSING_SEG_LEN_FACTOR = 80;
			var wn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getOffsetCurve",
						value: function(t, e) {
							if (this._distance = e, 0 === e) return null;
							var n = e < 0, r = Math.abs(e), i = this.getSegGen(r);
							t.length <= 1 ? this.computePointCurve(t[0], i) : this.computeOffsetCurve(t, n, i);
							var o = i.getCoordinates();
							return n && Ut.reverse(o), o;
						}
					},
					{
						key: "computeSingleSidedBufferCurve",
						value: function(t, e, n) {
							var r = this.simplifyTolerance(this._distance);
							if (e) {
								n.addSegments(t, !0);
								var i = mn.simplify(t, -r), o = i.length - 1;
								n.initSideSegments(i[o], i[o - 1], J.LEFT), n.addFirstSegment();
								for (var s = o - 2; s >= 0; s--) n.addNextSegment(i[s], !0);
							} else {
								n.addSegments(t, !1);
								var a = mn.simplify(t, r), u = a.length - 1;
								n.initSideSegments(a[0], a[1], J.LEFT), n.addFirstSegment();
								for (var l = 2; l <= u; l++) n.addNextSegment(a[l], !0);
							}
							n.addLastSegment(), n.closeRing();
						}
					},
					{
						key: "computeRingBufferCurve",
						value: function(t, e, n) {
							var r = this.simplifyTolerance(this._distance);
							e === J.RIGHT && (r = -r);
							var i = mn.simplify(t, r), o = i.length - 1;
							n.initSideSegments(i[o - 1], i[0], e);
							for (var s = 1; s <= o; s++) {
								var a = 1 !== s;
								n.addNextSegment(i[s], a);
							}
							n.closeRing();
						}
					},
					{
						key: "computeLineBufferCurve",
						value: function(t, e) {
							var n = this.simplifyTolerance(this._distance), r = mn.simplify(t, n), i = r.length - 1;
							e.initSideSegments(r[0], r[1], J.LEFT);
							for (var o = 2; o <= i; o++) e.addNextSegment(r[o], !0);
							e.addLastSegment(), e.addLineEndCap(r[i - 1], r[i]);
							var s = mn.simplify(t, -n), a = s.length - 1;
							e.initSideSegments(s[a], s[a - 1], J.LEFT);
							for (var u = a - 2; u >= 0; u--) e.addNextSegment(s[u], !0);
							e.addLastSegment(), e.addLineEndCap(s[1], s[0]), e.closeRing();
						}
					},
					{
						key: "computePointCurve",
						value: function(t, e) {
							switch (this._bufParams.getEndCapStyle()) {
								case v.CAP_ROUND:
									e.createCircle(t);
									break;
								case v.CAP_SQUARE: e.createSquare(t);
							}
						}
					},
					{
						key: "getLineCurve",
						value: function(t, e) {
							if (this._distance = e, this.isLineOffsetEmpty(e)) return null;
							var n = Math.abs(e), r = this.getSegGen(n);
							if (t.length <= 1) this.computePointCurve(t[0], r);
							else if (this._bufParams.isSingleSided()) {
								var i = e < 0;
								this.computeSingleSidedBufferCurve(t, i, r);
							} else this.computeLineBufferCurve(t, r);
							return r.getCoordinates();
						}
					},
					{
						key: "getBufferParameters",
						value: function() {
							return this._bufParams;
						}
					},
					{
						key: "simplifyTolerance",
						value: function(t) {
							return t * this._bufParams.getSimplifyFactor();
						}
					},
					{
						key: "getRingCurve",
						value: function(e, n, r) {
							if (this._distance = r, e.length <= 2) return this.getLineCurve(e, r);
							if (0 === r) return t.copyCoordinates(e);
							var i = this.getSegGen(r);
							return this.computeRingBufferCurve(e, n, i), i.getCoordinates();
						}
					},
					{
						key: "computeOffsetCurve",
						value: function(t, e, n) {
							var r = this.simplifyTolerance(this._distance);
							if (e) {
								var i = mn.simplify(t, -r), o = i.length - 1;
								n.initSideSegments(i[o], i[o - 1], J.LEFT), n.addFirstSegment();
								for (var s = o - 2; s >= 0; s--) n.addNextSegment(i[s], !0);
							} else {
								var a = mn.simplify(t, r), u = a.length - 1;
								n.initSideSegments(a[0], a[1], J.LEFT), n.addFirstSegment();
								for (var l = 2; l <= u; l++) n.addNextSegment(a[l], !0);
							}
							n.addLastSegment();
						}
					},
					{
						key: "isLineOffsetEmpty",
						value: function(t) {
							return 0 === t || t < 0 && !this._bufParams.isSingleSided();
						}
					},
					{
						key: "getSegGen",
						value: function(t) {
							return new En(this._precisionModel, this._bufParams, t);
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._distance = 0, this._precisionModel = null, this._bufParams = null;
						var t = arguments[0], e = arguments[1];
						this._precisionModel = t, this._bufParams = e;
					}
				}, {
					key: "copyCoordinates",
					value: function(t) {
						for (var e = new Array(t.length).fill(null), n = 0; n < e.length; n++) e[n] = new B(t[n]);
						return e;
					}
				}]);
			}(), bn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [{
				key: "findStabbedSegments",
				value: function() {
					if (1 === arguments.length) {
						for (var t = arguments[0], e = new dt(), n = this._subgraphs.iterator(); n.hasNext();) {
							var r = n.next(), i = r.getEnvelope();
							t.y < i.getMinY() || t.y > i.getMaxY() || this.findStabbedSegments(t, r.getDirectedEdges(), e);
						}
						return e;
					}
					if (3 === arguments.length) {
						if (nt(arguments[2], tt) && arguments[0] instanceof B && arguments[1] instanceof ze) {
							for (var o = arguments[0], s = arguments[1], a = arguments[2], u = s.getEdge().getCoordinates(), l = 0; l < u.length - 1; l++) if (this._seg.p0 = u[l], this._seg.p1 = u[l + 1], this._seg.p0.y > this._seg.p1.y && this._seg.reverse(), !(Math.max(this._seg.p0.x, this._seg.p1.x) < o.x || this._seg.isHorizontal() || o.y < this._seg.p0.y || o.y > this._seg.p1.y || lt.index(this._seg.p0, this._seg.p1, o) === lt.RIGHT)) {
								var c = s.getDepth(J.LEFT);
								this._seg.p0.equals(u[l]) || (c = s.getDepth(J.RIGHT));
								var h = new kn(this._seg, c);
								a.add(h);
							}
						} else if (nt(arguments[2], tt) && arguments[0] instanceof B && nt(arguments[1], tt)) for (var f = arguments[0], d = arguments[2], g = arguments[1].iterator(); g.hasNext();) {
							var p = g.next();
							p.isForward() && this.findStabbedSegments(f, p, d);
						}
					}
				}
			}, {
				key: "getDepth",
				value: function(t) {
					var e = this.findStabbedSegments(t);
					return 0 === e.size() ? 0 : He.min(e)._leftDepth;
				}
			}], [{
				key: "constructor_",
				value: function() {
					this._subgraphs = null, this._seg = new cn();
					var t = arguments[0];
					this._subgraphs = t;
				}
			}]), kn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "compareTo",
					value: function(t) {
						var e = t;
						if (this._upwardSeg.minX() >= e._upwardSeg.maxX()) return 1;
						if (this._upwardSeg.maxX() <= e._upwardSeg.minX()) return -1;
						var n = this._upwardSeg.orientationIndex(e._upwardSeg);
						return 0 !== n || 0 != (n = -1 * e._upwardSeg.orientationIndex(this._upwardSeg)) ? n : this._upwardSeg.compareTo(e._upwardSeg);
					}
				},
				{
					key: "compareX",
					value: function(t, e) {
						var n = t.p0.compareTo(e.p0);
						return 0 !== n ? n : t.p1.compareTo(e.p1);
					}
				},
				{
					key: "toString",
					value: function() {
						return this._upwardSeg.toString();
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [E];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._upwardSeg = null, this._leftDepth = null;
					var t = arguments[0], e = arguments[1];
					this._upwardSeg = new cn(t), this._leftDepth = e;
				}
			}]);
			bn.DepthSegment = kn;
			var In = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, null, [{
					key: "constructor_",
					value: function() {
						m.constructor_.call(this, "Projective point not representable on the Cartesian plane.");
					}
				}]);
			}(m), Nn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getY",
						value: function() {
							var t = this.y / this.w;
							if (C.isNaN(t) || C.isInfinite(t)) throw new In();
							return t;
						}
					},
					{
						key: "getX",
						value: function() {
							var t = this.x / this.w;
							if (C.isNaN(t) || C.isInfinite(t)) throw new In();
							return t;
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							var t = new B();
							return t.x = this.getX(), t.y = this.getY(), t;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.x = null, this.y = null, this.w = null, 0 === arguments.length) this.x = 0, this.y = 0, this.w = 1;
						else if (1 === arguments.length) {
							var e = arguments[0];
							this.x = e.x, this.y = e.y, this.w = 1;
						} else if (2 === arguments.length) {
							if ("number" == typeof arguments[0] && "number" == typeof arguments[1]) {
								var n = arguments[0], r = arguments[1];
								this.x = n, this.y = r, this.w = 1;
							} else if (arguments[0] instanceof t && arguments[1] instanceof t) {
								var i = arguments[0], o = arguments[1];
								this.x = i.y * o.w - o.y * i.w, this.y = o.x * i.w - i.x * o.w, this.w = i.x * o.y - o.x * i.y;
							} else if (arguments[0] instanceof B && arguments[1] instanceof B) {
								var s = arguments[0], a = arguments[1];
								this.x = s.y - a.y, this.y = a.x - s.x, this.w = s.x * a.y - a.x * s.y;
							}
						} else if (3 === arguments.length) {
							var u = arguments[0], l = arguments[1], c = arguments[2];
							this.x = u, this.y = l, this.w = c;
						} else if (4 === arguments.length) {
							var h = arguments[0], f = arguments[1], d = arguments[2], g = arguments[3], p = h.y - f.y, y = f.x - h.x, v = h.x * f.y - f.x * h.y, m = d.y - g.y, _ = g.x - d.x, x = d.x * g.y - g.x * d.y;
							this.x = y * x - _ * v, this.y = m * v - p * x, this.w = p * _ - m * y;
						}
					}
				}]);
			}(), Mn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "area",
						value: function() {
							return t.area(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "signedArea",
						value: function() {
							return t.signedArea(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "interpolateZ",
						value: function(e) {
							if (null === e) throw new _("Supplied point is null.");
							return t.interpolateZ(e, this.p0, this.p1, this.p2);
						}
					},
					{
						key: "longestSideLength",
						value: function() {
							return t.longestSideLength(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "isAcute",
						value: function() {
							return t.isAcute(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "circumcentre",
						value: function() {
							return t.circumcentre(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "area3D",
						value: function() {
							return t.area3D(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "centroid",
						value: function() {
							return t.centroid(this.p0, this.p1, this.p2);
						}
					},
					{
						key: "inCentre",
						value: function() {
							return t.inCentre(this.p0, this.p1, this.p2);
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							this.p0 = null, this.p1 = null, this.p2 = null;
							var t = arguments[0], e = arguments[1], n = arguments[2];
							this.p0 = t, this.p1 = e, this.p2 = n;
						}
					},
					{
						key: "area",
						value: function(t, e, n) {
							return Math.abs(((n.x - t.x) * (e.y - t.y) - (e.x - t.x) * (n.y - t.y)) / 2);
						}
					},
					{
						key: "signedArea",
						value: function(t, e, n) {
							return ((n.x - t.x) * (e.y - t.y) - (e.x - t.x) * (n.y - t.y)) / 2;
						}
					},
					{
						key: "det",
						value: function(t, e, n, r) {
							return t * r - e * n;
						}
					},
					{
						key: "interpolateZ",
						value: function(t, e, n, r) {
							var i = e.x, o = e.y, s = n.x - i, a = r.x - i, u = n.y - o, l = r.y - o, c = s * l - a * u, h = t.x - i, f = t.y - o, d = (l * h - a * f) / c, g = (-u * h + s * f) / c;
							return e.getZ() + d * (n.getZ() - e.getZ()) + g * (r.getZ() - e.getZ());
						}
					},
					{
						key: "longestSideLength",
						value: function(t, e, n) {
							var r = t.distance(e), i = e.distance(n), o = n.distance(t), s = r;
							return i > s && (s = i), o > s && (s = o), s;
						}
					},
					{
						key: "circumcentreDD",
						value: function(t, e, n) {
							var r = st.valueOf(t.x).subtract(n.x), i = st.valueOf(t.y).subtract(n.y), o = st.valueOf(e.x).subtract(n.x), s = st.valueOf(e.y).subtract(n.y), a = st.determinant(r, i, o, s).multiply(2), u = r.sqr().add(i.sqr()), l = o.sqr().add(s.sqr()), c = st.determinant(i, u, s, l), h = st.determinant(r, u, o, l);
							return new B(st.valueOf(n.x).subtract(c.divide(a)).doubleValue(), st.valueOf(n.y).add(h.divide(a)).doubleValue());
						}
					},
					{
						key: "isAcute",
						value: function(t, e, n) {
							return !!xn.isAcute(t, e, n) && !!xn.isAcute(e, n, t) && !!xn.isAcute(n, t, e);
						}
					},
					{
						key: "circumcentre",
						value: function(e, n, r) {
							var i = r.x, o = r.y, s = e.x - i, a = e.y - o, u = n.x - i, l = n.y - o, c = 2 * t.det(s, a, u, l), h = t.det(a, s * s + a * a, l, u * u + l * l), f = t.det(s, s * s + a * a, u, u * u + l * l);
							return new B(i - h / c, o + f / c);
						}
					},
					{
						key: "perpendicularBisector",
						value: function(t, e) {
							var n = e.x - t.x, r = e.y - t.y;
							return new Nn(new Nn(t.x + n / 2, t.y + r / 2, 1), new Nn(t.x - r + n / 2, t.y + n + r / 2, 1));
						}
					},
					{
						key: "angleBisector",
						value: function(t, e, n) {
							var r = e.distance(t), i = r / (r + e.distance(n)), o = n.x - t.x, s = n.y - t.y;
							return new B(t.x + i * o, t.y + i * s);
						}
					},
					{
						key: "area3D",
						value: function(t, e, n) {
							var r = e.x - t.x, i = e.y - t.y, o = e.getZ() - t.getZ(), s = n.x - t.x, a = n.y - t.y, u = n.getZ() - t.getZ(), l = i * u - o * a, c = o * s - r * u, h = r * a - i * s, f = l * l + c * c + h * h;
							return Math.sqrt(f) / 2;
						}
					},
					{
						key: "centroid",
						value: function(t, e, n) {
							return new B((t.x + e.x + n.x) / 3, (t.y + e.y + n.y) / 3);
						}
					},
					{
						key: "inCentre",
						value: function(t, e, n) {
							var r = e.distance(n), i = t.distance(n), o = t.distance(e), s = r + i + o;
							return new B((r * t.x + i * e.x + o * n.x) / s, (r * t.y + i * e.y + o * n.y) / s);
						}
					}
				]);
			}(), Sn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "addRingSide",
					value: function(t, e, n, r, i) {
						if (0 === e && t.length < qt.MINIMUM_VALID_SIZE) return null;
						var o = r, s = i;
						t.length >= qt.MINIMUM_VALID_SIZE && lt.isCCW(t) && (o = i, s = r, n = J.opposite(n));
						var a = this._curveBuilder.getRingCurve(t, n, e);
						this.addCurve(a, o, s);
					}
				},
				{
					key: "addRingBothSides",
					value: function(t, e) {
						this.addRingSide(t, e, J.LEFT, X.EXTERIOR, X.INTERIOR), this.addRingSide(t, e, J.RIGHT, X.INTERIOR, X.EXTERIOR);
					}
				},
				{
					key: "addPoint",
					value: function(t) {
						if (this._distance <= 0) return null;
						var e = t.getCoordinates(), n = this._curveBuilder.getLineCurve(e, this._distance);
						this.addCurve(n, X.EXTERIOR, X.INTERIOR);
					}
				},
				{
					key: "addPolygon",
					value: function(t) {
						var e = this._distance, n = J.LEFT;
						this._distance < 0 && (e = -this._distance, n = J.RIGHT);
						var r = t.getExteriorRing(), i = Ut.removeRepeatedPoints(r.getCoordinates());
						if (this._distance < 0 && this.isErodedCompletely(r, this._distance)) return null;
						if (this._distance <= 0 && i.length < 3) return null;
						this.addRingSide(i, e, n, X.EXTERIOR, X.INTERIOR);
						for (var o = 0; o < t.getNumInteriorRing(); o++) {
							var s = t.getInteriorRingN(o), a = Ut.removeRepeatedPoints(s.getCoordinates());
							this._distance > 0 && this.isErodedCompletely(s, -this._distance) || this.addRingSide(a, e, J.opposite(n), X.INTERIOR, X.EXTERIOR);
						}
					}
				},
				{
					key: "isTriangleErodedCompletely",
					value: function(t, e) {
						var n = new Mn(t[0], t[1], t[2]), r = n.inCentre();
						return _t.pointToSegment(r, n.p0, n.p1) < Math.abs(e);
					}
				},
				{
					key: "addLineString",
					value: function(t) {
						if (this._curveBuilder.isLineOffsetEmpty(this._distance)) return null;
						var e = Ut.removeRepeatedPoints(t.getCoordinates());
						if (Ut.isRing(e) && !this._curveBuilder.getBufferParameters().isSingleSided()) this.addRingBothSides(e, this._distance);
						else {
							var n = this._curveBuilder.getLineCurve(e, this._distance);
							this.addCurve(n, X.EXTERIOR, X.INTERIOR);
						}
					}
				},
				{
					key: "addCurve",
					value: function(t, e, n) {
						if (null === t || t.length < 2) return null;
						var r = new ln(t, new we(0, X.BOUNDARY, e, n));
						this._curveList.add(r);
					}
				},
				{
					key: "getCurves",
					value: function() {
						return this.add(this._inputGeom), this._curveList;
					}
				},
				{
					key: "add",
					value: function(t) {
						if (t.isEmpty()) return null;
						if (t instanceof Rt) this.addPolygon(t);
						else if (t instanceof St) this.addLineString(t);
						else if (t instanceof Pt) this.addPoint(t);
						else if (t instanceof zt) this.addCollection(t);
						else if (t instanceof ne) this.addCollection(t);
						else if (t instanceof Jt) this.addCollection(t);
						else {
							if (!(t instanceof Ft)) throw new H(t.getGeometryType());
							this.addCollection(t);
						}
					}
				},
				{
					key: "isErodedCompletely",
					value: function(t, e) {
						var n = t.getCoordinates();
						if (n.length < 4) return e < 0;
						if (4 === n.length) return this.isTriangleErodedCompletely(n, e);
						var r = t.getEnvelopeInternal(), i = Math.min(r.getHeight(), r.getWidth());
						return e < 0 && 2 * Math.abs(e) > i;
					}
				},
				{
					key: "addCollection",
					value: function(t) {
						for (var e = 0; e < t.getNumGeometries(); e++) {
							var n = t.getGeometryN(e);
							this.add(n);
						}
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._inputGeom = null, this._distance = null, this._curveBuilder = null, this._curveList = new dt();
					var t = arguments[0], e = arguments[1], n = arguments[2];
					this._inputGeom = t, this._distance = e, this._curveBuilder = n;
				}
			}]), Ln = o(function t() {
				n(this, t);
			}, [{
				key: "locate",
				value: function(t) {}
			}]), Pn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "next",
						value: function() {
							if (this._atStart) return this._atStart = !1, t.isAtomic(this._parent) && this._index++, this._parent;
							if (null !== this._subcollectionIterator) {
								if (this._subcollectionIterator.hasNext()) return this._subcollectionIterator.next();
								this._subcollectionIterator = null;
							}
							if (this._index >= this._max) throw new V();
							var e = this._parent.getGeometryN(this._index++);
							return e instanceof Ft ? (this._subcollectionIterator = new t(e), this._subcollectionIterator.next()) : e;
						}
					},
					{
						key: "remove",
						value: function() {
							throw new H(this.getClass().getName());
						}
					},
					{
						key: "hasNext",
						value: function() {
							if (this._atStart) return !0;
							if (null !== this._subcollectionIterator) {
								if (this._subcollectionIterator.hasNext()) return !0;
								this._subcollectionIterator = null;
							}
							return !(this._index >= this._max);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [rn];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._parent = null, this._atStart = null, this._max = null, this._index = null, this._subcollectionIterator = null;
						var t = arguments[0];
						this._parent = t, this._atStart = !0, this._index = 0, this._max = t.getNumGeometries();
					}
				}, {
					key: "isAtomic",
					value: function(t) {
						return !(t instanceof Ft);
					}
				}]);
			}(), On = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [{
					key: "locate",
					value: function(e) {
						return t.locate(e, this._geom);
					}
				}, {
					key: "interfaces_",
					get: function() {
						return [Ln];
					}
				}], [
					{
						key: "constructor_",
						value: function() {
							this._geom = null;
							var t = arguments[0];
							this._geom = t;
						}
					},
					{
						key: "locatePointInPolygon",
						value: function(e, n) {
							if (n.isEmpty()) return X.EXTERIOR;
							var r = n.getExteriorRing(), i = t.locatePointInRing(e, r);
							if (i !== X.INTERIOR) return i;
							for (var o = 0; o < n.getNumInteriorRing(); o++) {
								var s = n.getInteriorRingN(o), a = t.locatePointInRing(e, s);
								if (a === X.BOUNDARY) return X.BOUNDARY;
								if (a === X.INTERIOR) return X.EXTERIOR;
							}
							return X.INTERIOR;
						}
					},
					{
						key: "locatePointInRing",
						value: function(t, e) {
							return e.getEnvelopeInternal().intersects(t) ? xe.locateInRing(t, e.getCoordinates()) : X.EXTERIOR;
						}
					},
					{
						key: "containsPointInPolygon",
						value: function(e, n) {
							return X.EXTERIOR !== t.locatePointInPolygon(e, n);
						}
					},
					{
						key: "locateInGeometry",
						value: function(e, n) {
							if (n instanceof Rt) return t.locatePointInPolygon(e, n);
							if (n instanceof Ft) for (var r = new Pn(n); r.hasNext();) {
								var i = r.next();
								if (i !== n) {
									var o = t.locateInGeometry(e, i);
									if (o !== X.EXTERIOR) return o;
								}
							}
							return X.EXTERIOR;
						}
					},
					{
						key: "isContained",
						value: function(e, n) {
							return X.EXTERIOR !== t.locate(e, n);
						}
					},
					{
						key: "locate",
						value: function(e, n) {
							return n.isEmpty() ? X.EXTERIOR : n.getEnvelopeInternal().intersects(e) ? t.locateInGeometry(e, n) : X.EXTERIOR;
						}
					}
				]);
			}(), Tn = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "linkResultDirectedEdges",
						value: function() {
							this.getResultAreaEdges();
							for (var t = null, e = null, n = this._SCANNING_FOR_INCOMING, r = 0; r < this._resultAreaEdgeList.size(); r++) {
								var i = this._resultAreaEdgeList.get(r), o = i.getSym();
								if (i.getLabel().isArea()) switch (null === t && i.isInResult() && (t = i), n) {
									case this._SCANNING_FOR_INCOMING:
										if (!o.isInResult()) continue;
										e = o, n = this._LINKING_TO_OUTGOING;
										break;
									case this._LINKING_TO_OUTGOING:
										if (!i.isInResult()) continue;
										e.setNext(i), n = this._SCANNING_FOR_INCOMING;
								}
							}
							if (n === this._LINKING_TO_OUTGOING) {
								if (null === t) throw new ht("no outgoing dirEdge found", this.getCoordinate());
								F.isTrue(t.isInResult(), "unable to link last incoming dirEdge"), e.setNext(t);
							}
						}
					},
					{
						key: "insert",
						value: function(t) {
							var e = t;
							this.insertEdgeEnd(e, e);
						}
					},
					{
						key: "getRightmostEdge",
						value: function() {
							var t = this.getEdges(), e = t.size();
							if (e < 1) return null;
							var n = t.get(0);
							if (1 === e) return n;
							var r = t.get(e - 1), i = n.getQuadrant(), o = r.getQuadrant();
							return De.isNorthern(i) && De.isNorthern(o) ? n : De.isNorthern(i) || De.isNorthern(o) ? 0 !== n.getDy() ? n : 0 !== r.getDy() ? r : (F.shouldNeverReachHere("found two horizontal edges incident on node"), null) : r;
						}
					},
					{
						key: "print",
						value: function(t) {
							vt.out.println("DirectedEdgeStar: " + this.getCoordinate());
							for (var e = this.iterator(); e.hasNext();) {
								var n = e.next();
								t.print("out "), n.print(t), t.println(), t.print("in "), n.getSym().print(t), t.println();
							}
						}
					},
					{
						key: "getResultAreaEdges",
						value: function() {
							if (null !== this._resultAreaEdgeList) return this._resultAreaEdgeList;
							this._resultAreaEdgeList = new dt();
							for (var t = this.iterator(); t.hasNext();) {
								var e = t.next();
								(e.isInResult() || e.getSym().isInResult()) && this._resultAreaEdgeList.add(e);
							}
							return this._resultAreaEdgeList;
						}
					},
					{
						key: "updateLabelling",
						value: function(t) {
							for (var e = this.iterator(); e.hasNext();) {
								var n = e.next().getLabel();
								n.setAllLocationsIfNull(0, t.getLocation(0)), n.setAllLocationsIfNull(1, t.getLocation(1));
							}
						}
					},
					{
						key: "linkAllDirectedEdges",
						value: function() {
							this.getEdges();
							for (var t = null, e = null, n = this._edgeList.size() - 1; n >= 0; n--) {
								var r = this._edgeList.get(n), i = r.getSym();
								null === e && (e = i), null !== t && i.setNext(t), t = r;
							}
							e.setNext(t);
						}
					},
					{
						key: "computeDepths",
						value: function() {
							if (1 === arguments.length) {
								var t = arguments[0], e = this.findIndex(t), n = t.getDepth(J.LEFT), r = t.getDepth(J.RIGHT), i = this.computeDepths(e + 1, this._edgeList.size(), n);
								if (this.computeDepths(0, e, i) !== r) throw new ht("depth mismatch at " + t.getCoordinate());
							} else if (3 === arguments.length) {
								for (var o = arguments[1], s = arguments[2], a = arguments[0]; a < o; a++) {
									var u = this._edgeList.get(a);
									u.setEdgeDepths(J.RIGHT, s), s = u.getDepth(J.LEFT);
								}
								return s;
							}
						}
					},
					{
						key: "mergeSymLabels",
						value: function() {
							for (var t = this.iterator(); t.hasNext();) {
								var e = t.next();
								e.getLabel().merge(e.getSym().getLabel());
							}
						}
					},
					{
						key: "linkMinimalDirectedEdges",
						value: function(t) {
							for (var e = null, n = null, r = this._SCANNING_FOR_INCOMING, i = this._resultAreaEdgeList.size() - 1; i >= 0; i--) {
								var o = this._resultAreaEdgeList.get(i), s = o.getSym();
								switch (null === e && o.getEdgeRing() === t && (e = o), r) {
									case this._SCANNING_FOR_INCOMING:
										if (s.getEdgeRing() !== t) continue;
										n = s, r = this._LINKING_TO_OUTGOING;
										break;
									case this._LINKING_TO_OUTGOING:
										if (o.getEdgeRing() !== t) continue;
										n.setNextMin(o), r = this._SCANNING_FOR_INCOMING;
								}
							}
							r === this._LINKING_TO_OUTGOING && (F.isTrue(null !== e, "found null for first outgoing dirEdge"), F.isTrue(e.getEdgeRing() === t, "unable to link last incoming dirEdge"), n.setNextMin(e));
						}
					},
					{
						key: "getOutgoingDegree",
						value: function() {
							if (0 === arguments.length) {
								for (var t = 0, e = this.iterator(); e.hasNext();) e.next().isInResult() && t++;
								return t;
							}
							if (1 === arguments.length) {
								for (var n = arguments[0], r = 0, i = this.iterator(); i.hasNext();) i.next().getEdgeRing() === n && r++;
								return r;
							}
						}
					},
					{
						key: "getLabel",
						value: function() {
							return this._label;
						}
					},
					{
						key: "findCoveredLineEdges",
						value: function() {
							for (var t = X.NONE, e = this.iterator(); e.hasNext();) {
								var n = e.next(), r = n.getSym();
								if (!n.isLineEdge()) {
									if (n.isInResult()) {
										t = X.INTERIOR;
										break;
									}
									if (r.isInResult()) {
										t = X.EXTERIOR;
										break;
									}
								}
							}
							if (t === X.NONE) return null;
							for (var i = t, o = this.iterator(); o.hasNext();) {
								var s = o.next(), a = s.getSym();
								s.isLineEdge() ? s.getEdge().setCovered(i === X.INTERIOR) : (s.isInResult() && (i = X.EXTERIOR), a.isInResult() && (i = X.INTERIOR));
							}
						}
					},
					{
						key: "computeLabelling",
						value: function(t) {
							f(r, "computeLabelling", this, 1).call(this, t), this._label = new we(X.NONE);
							for (var e = this.iterator(); e.hasNext();) for (var n = e.next().getEdge().getLabel(), i = 0; i < 2; i++) {
								var o = n.getLocation(i);
								o !== X.INTERIOR && o !== X.BOUNDARY || this._label.setLocation(i, X.INTERIOR);
							}
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._resultAreaEdgeList = null, this._label = null, this._SCANNING_FOR_INCOMING = 1, this._LINKING_TO_OUTGOING = 2;
					}
				}]);
			}(o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getNextCW",
					value: function(t) {
						this.getEdges();
						var e = this._edgeList.indexOf(t), n = e - 1;
						return 0 === e && (n = this._edgeList.size() - 1), this._edgeList.get(n);
					}
				},
				{
					key: "propagateSideLabels",
					value: function(t) {
						for (var e = X.NONE, n = this.iterator(); n.hasNext();) {
							var r = n.next().getLabel();
							r.isArea(t) && r.getLocation(t, J.LEFT) !== X.NONE && (e = r.getLocation(t, J.LEFT));
						}
						if (e === X.NONE) return null;
						for (var i = e, o = this.iterator(); o.hasNext();) {
							var s = o.next(), a = s.getLabel();
							if (a.getLocation(t, J.ON) === X.NONE && a.setLocation(t, J.ON, i), a.isArea(t)) {
								var u = a.getLocation(t, J.LEFT), l = a.getLocation(t, J.RIGHT);
								if (l !== X.NONE) {
									if (l !== i) throw new ht("side location conflict", s.getCoordinate());
									u === X.NONE && F.shouldNeverReachHere("found single null side (at " + s.getCoordinate() + ")"), i = u;
								} else F.isTrue(a.getLocation(t, J.LEFT) === X.NONE, "found single null side"), a.setLocation(t, J.RIGHT, i), a.setLocation(t, J.LEFT, i);
							}
						}
					}
				},
				{
					key: "getCoordinate",
					value: function() {
						var t = this.iterator();
						return t.hasNext() ? t.next().getCoordinate() : null;
					}
				},
				{
					key: "print",
					value: function(t) {
						vt.out.println("EdgeEndStar:   " + this.getCoordinate());
						for (var e = this.iterator(); e.hasNext();) e.next().print(t);
					}
				},
				{
					key: "isAreaLabelsConsistent",
					value: function(t) {
						return this.computeEdgeEndLabels(t.getBoundaryNodeRule()), this.checkAreaLabelsConsistent(0);
					}
				},
				{
					key: "checkAreaLabelsConsistent",
					value: function(t) {
						var e = this.getEdges();
						if (e.size() <= 0) return !0;
						var n = e.size() - 1, r = e.get(n).getLabel().getLocation(t, J.LEFT);
						F.isTrue(r !== X.NONE, "Found unlabelled area edge");
						for (var i = r, o = this.iterator(); o.hasNext();) {
							var s = o.next().getLabel();
							F.isTrue(s.isArea(t), "Found non-area edge");
							var a = s.getLocation(t, J.LEFT), u = s.getLocation(t, J.RIGHT);
							if (a === u) return !1;
							if (u !== i) return !1;
							i = a;
						}
						return !0;
					}
				},
				{
					key: "findIndex",
					value: function(t) {
						this.iterator();
						for (var e = 0; e < this._edgeList.size(); e++) if (this._edgeList.get(e) === t) return e;
						return -1;
					}
				},
				{
					key: "iterator",
					value: function() {
						return this.getEdges().iterator();
					}
				},
				{
					key: "getEdges",
					value: function() {
						return null === this._edgeList && (this._edgeList = new dt(this._edgeMap.values())), this._edgeList;
					}
				},
				{
					key: "getLocation",
					value: function(t, e, n) {
						return this._ptInAreaLocation[t] === X.NONE && (this._ptInAreaLocation[t] = On.locate(e, n[t].getGeometry())), this._ptInAreaLocation[t];
					}
				},
				{
					key: "toString",
					value: function() {
						var t = new rt();
						t.append("EdgeEndStar:   " + this.getCoordinate()), t.append("\n");
						for (var e = this.iterator(); e.hasNext();) {
							var n = e.next();
							t.append(n), t.append("\n");
						}
						return t.toString();
					}
				},
				{
					key: "computeEdgeEndLabels",
					value: function(t) {
						for (var e = this.iterator(); e.hasNext();) e.next().computeLabel(t);
					}
				},
				{
					key: "computeLabelling",
					value: function(t) {
						this.computeEdgeEndLabels(t[0].getBoundaryNodeRule()), this.propagateSideLabels(0), this.propagateSideLabels(1);
						for (var e = [!1, !1], n = this.iterator(); n.hasNext();) for (var r = n.next().getLabel(), i = 0; i < 2; i++) r.isLine(i) && r.getLocation(i) === X.BOUNDARY && (e[i] = !0);
						for (var o = this.iterator(); o.hasNext();) for (var s = o.next(), a = s.getLabel(), u = 0; u < 2; u++) if (a.isAnyNull(u)) {
							var l = X.NONE;
							if (e[u]) l = X.EXTERIOR;
							else {
								var c = s.getCoordinate();
								l = this.getLocation(u, c, t);
							}
							a.setAllLocationsIfNull(u, l);
						}
					}
				},
				{
					key: "getDegree",
					value: function() {
						return this._edgeMap.size();
					}
				},
				{
					key: "insertEdgeEnd",
					value: function(t, e) {
						this._edgeMap.put(t, e), this._edgeList = null;
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._edgeMap = new Re(), this._edgeList = null, this._ptInAreaLocation = [X.NONE, X.NONE];
				}
			}])), Cn = function(t) {
				function r() {
					return n(this, r), e(this, r);
				}
				return l(r, t), o(r, [{
					key: "createNode",
					value: function(t) {
						return new Me(t, new Tn());
					}
				}]);
			}(qe), Rn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [{
					key: "compareTo",
					value: function(e) {
						var n = e;
						return t.compareOriented(this._pts, this._orientation, n._pts, n._orientation);
					}
				}, {
					key: "interfaces_",
					get: function() {
						return [E];
					}
				}], [
					{
						key: "constructor_",
						value: function() {
							this._pts = null, this._orientation = null;
							var e = arguments[0];
							this._pts = e, this._orientation = t.orientation(e);
						}
					},
					{
						key: "orientation",
						value: function(t) {
							return 1 === Ut.increasingDirection(t);
						}
					},
					{
						key: "compareOriented",
						value: function(t, e, n, r) {
							for (var i = e ? 1 : -1, o = r ? 1 : -1, s = e ? t.length : -1, a = r ? n.length : -1, u = e ? 0 : t.length - 1, l = r ? 0 : n.length - 1;;) {
								var c = t[u].compareTo(n[l]);
								if (0 !== c) return c;
								var h = (u += i) === s, f = (l += o) === a;
								if (h && !f) return -1;
								if (!h && f) return 1;
								if (h && f) return 0;
							}
						}
					}
				]);
			}(), An = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "print",
					value: function(t) {
						t.print("MULTILINESTRING ( ");
						for (var e = 0; e < this._edges.size(); e++) {
							var n = this._edges.get(e);
							e > 0 && t.print(","), t.print("(");
							for (var r = n.getCoordinates(), i = 0; i < r.length; i++) i > 0 && t.print(","), t.print(r[i].x + " " + r[i].y);
							t.println(")");
						}
						t.print(")  ");
					}
				},
				{
					key: "addAll",
					value: function(t) {
						for (var e = t.iterator(); e.hasNext();) this.add(e.next());
					}
				},
				{
					key: "findEdgeIndex",
					value: function(t) {
						for (var e = 0; e < this._edges.size(); e++) if (this._edges.get(e).equals(t)) return e;
						return -1;
					}
				},
				{
					key: "iterator",
					value: function() {
						return this._edges.iterator();
					}
				},
				{
					key: "getEdges",
					value: function() {
						return this._edges;
					}
				},
				{
					key: "get",
					value: function(t) {
						return this._edges.get(t);
					}
				},
				{
					key: "findEqualEdge",
					value: function(t) {
						var e = new Rn(t.getCoordinates());
						return this._ocaMap.get(e);
					}
				},
				{
					key: "add",
					value: function(t) {
						this._edges.add(t);
						var e = new Rn(t.getCoordinates());
						this._ocaMap.put(e, t);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._edges = new dt(), this._ocaMap = new Re();
				}
			}]), Dn = o(function t() {
				n(this, t);
			}, [{
				key: "processIntersections",
				value: function(t, e, n, r) {}
			}, {
				key: "isDone",
				value: function() {}
			}]), Fn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "isTrivialIntersection",
						value: function(e, n, r, i) {
							if (e === r && 1 === this._li.getIntersectionNum()) {
								if (t.isAdjacentSegments(n, i)) return !0;
								if (e.isClosed()) {
									var o = e.size() - 1;
									if (0 === n && i === o || 0 === i && n === o) return !0;
								}
							}
							return !1;
						}
					},
					{
						key: "getProperIntersectionPoint",
						value: function() {
							return this._properIntersectionPoint;
						}
					},
					{
						key: "hasProperInteriorIntersection",
						value: function() {
							return this._hasProperInterior;
						}
					},
					{
						key: "getLineIntersector",
						value: function() {
							return this._li;
						}
					},
					{
						key: "hasProperIntersection",
						value: function() {
							return this._hasProper;
						}
					},
					{
						key: "processIntersections",
						value: function(t, e, n, r) {
							if (t === n && e === r) return null;
							this.numTests++;
							var i = t.getCoordinates()[e], o = t.getCoordinates()[e + 1], s = n.getCoordinates()[r], a = n.getCoordinates()[r + 1];
							this._li.computeIntersection(i, o, s, a), this._li.hasIntersection() && (this.numIntersections++, this._li.isInteriorIntersection() && (this.numInteriorIntersections++, this._hasInterior = !0), this.isTrivialIntersection(t, e, n, r) || (this._hasIntersection = !0, t.addIntersections(this._li, e, 0), n.addIntersections(this._li, r, 1), this._li.isProper() && (this.numProperIntersections++, this._hasProper = !0, this._hasProperInterior = !0)));
						}
					},
					{
						key: "hasIntersection",
						value: function() {
							return this._hasIntersection;
						}
					},
					{
						key: "isDone",
						value: function() {
							return !1;
						}
					},
					{
						key: "hasInteriorIntersection",
						value: function() {
							return this._hasInterior;
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [Dn];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._hasIntersection = !1, this._hasProper = !1, this._hasProperInterior = !1, this._hasInterior = !1, this._properIntersectionPoint = null, this._li = null, this._isSelfIntersection = null, this.numIntersections = 0, this.numInteriorIntersections = 0, this.numProperIntersections = 0, this.numTests = 0;
						var t = arguments[0];
						this._li = t;
					}
				}, {
					key: "isAdjacentSegments",
					value: function(t, e) {
						return 1 === Math.abs(t - e);
					}
				}]);
			}(), zn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getSegmentIndex",
					value: function() {
						return this.segmentIndex;
					}
				},
				{
					key: "getCoordinate",
					value: function() {
						return this.coord;
					}
				},
				{
					key: "print",
					value: function(t) {
						t.print(this.coord), t.print(" seg # = " + this.segmentIndex), t.println(" dist = " + this.dist);
					}
				},
				{
					key: "compareTo",
					value: function(t) {
						var e = t;
						return this.compare(e.segmentIndex, e.dist);
					}
				},
				{
					key: "isEndPoint",
					value: function(t) {
						return 0 === this.segmentIndex && 0 === this.dist || this.segmentIndex === t;
					}
				},
				{
					key: "toString",
					value: function() {
						return this.coord + " seg # = " + this.segmentIndex + " dist = " + this.dist;
					}
				},
				{
					key: "getDistance",
					value: function() {
						return this.dist;
					}
				},
				{
					key: "compare",
					value: function(t, e) {
						return this.segmentIndex < t ? -1 : this.segmentIndex > t ? 1 : this.dist < e ? -1 : this.dist > e ? 1 : 0;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [E];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this.coord = null, this.segmentIndex = null, this.dist = null;
					var t = arguments[0], e = arguments[1], n = arguments[2];
					this.coord = new B(t), this.segmentIndex = e, this.dist = n;
				}
			}]), qn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "print",
					value: function(t) {
						t.println("Intersections:");
						for (var e = this.iterator(); e.hasNext();) e.next().print(t);
					}
				},
				{
					key: "iterator",
					value: function() {
						return this._nodeMap.values().iterator();
					}
				},
				{
					key: "addSplitEdges",
					value: function(t) {
						this.addEndpoints();
						for (var e = this.iterator(), n = e.next(); e.hasNext();) {
							var r = e.next(), i = this.createSplitEdge(n, r);
							t.add(i), n = r;
						}
					}
				},
				{
					key: "addEndpoints",
					value: function() {
						var t = this.edge.pts.length - 1;
						this.add(this.edge.pts[0], 0, 0), this.add(this.edge.pts[t], t, 0);
					}
				},
				{
					key: "createSplitEdge",
					value: function(t, e) {
						var n = e.segmentIndex - t.segmentIndex + 2, r = this.edge.pts[e.segmentIndex], i = e.dist > 0 || !e.coord.equals2D(r);
						i || n--;
						var o = new Array(n).fill(null), s = 0;
						o[s++] = new B(t.coord);
						for (var a = t.segmentIndex + 1; a <= e.segmentIndex; a++) o[s++] = this.edge.pts[a];
						return i && (o[s] = e.coord), new Un(o, new we(this.edge._label));
					}
				},
				{
					key: "add",
					value: function(t, e, n) {
						var r = new zn(t, e, n), i = this._nodeMap.get(r);
						return null !== i ? i : (this._nodeMap.put(r, r), r);
					}
				},
				{
					key: "isIntersection",
					value: function(t) {
						for (var e = this.iterator(); e.hasNext();) if (e.next().coord.equals(t)) return !0;
						return !1;
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._nodeMap = new Re(), this.edge = null;
					var t = arguments[0];
					this.edge = t;
				}
			}]), Gn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "isIntersects",
						value: function() {
							return !this.isDisjoint();
						}
					},
					{
						key: "isCovers",
						value: function() {
							return (t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) || t.isTrue(this._matrix[X.INTERIOR][X.BOUNDARY]) || t.isTrue(this._matrix[X.BOUNDARY][X.INTERIOR]) || t.isTrue(this._matrix[X.BOUNDARY][X.BOUNDARY])) && this._matrix[X.EXTERIOR][X.INTERIOR] === It.FALSE && this._matrix[X.EXTERIOR][X.BOUNDARY] === It.FALSE;
						}
					},
					{
						key: "isCoveredBy",
						value: function() {
							return (t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) || t.isTrue(this._matrix[X.INTERIOR][X.BOUNDARY]) || t.isTrue(this._matrix[X.BOUNDARY][X.INTERIOR]) || t.isTrue(this._matrix[X.BOUNDARY][X.BOUNDARY])) && this._matrix[X.INTERIOR][X.EXTERIOR] === It.FALSE && this._matrix[X.BOUNDARY][X.EXTERIOR] === It.FALSE;
						}
					},
					{
						key: "set",
						value: function() {
							if (1 === arguments.length) for (var t = arguments[0], e = 0; e < t.length; e++) {
								var n = Math.trunc(e / 3), r = e % 3;
								this._matrix[n][r] = It.toDimensionValue(t.charAt(e));
							}
							else if (3 === arguments.length) {
								var i = arguments[0], o = arguments[1], s = arguments[2];
								this._matrix[i][o] = s;
							}
						}
					},
					{
						key: "isContains",
						value: function() {
							return t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && this._matrix[X.EXTERIOR][X.INTERIOR] === It.FALSE && this._matrix[X.EXTERIOR][X.BOUNDARY] === It.FALSE;
						}
					},
					{
						key: "setAtLeast",
						value: function() {
							if (1 === arguments.length) for (var t = arguments[0], e = 0; e < t.length; e++) {
								var n = Math.trunc(e / 3), r = e % 3;
								this.setAtLeast(n, r, It.toDimensionValue(t.charAt(e)));
							}
							else if (3 === arguments.length) {
								var i = arguments[0], o = arguments[1], s = arguments[2];
								this._matrix[i][o] < s && (this._matrix[i][o] = s);
							}
						}
					},
					{
						key: "setAtLeastIfValid",
						value: function(t, e, n) {
							t >= 0 && e >= 0 && this.setAtLeast(t, e, n);
						}
					},
					{
						key: "isWithin",
						value: function() {
							return t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && this._matrix[X.INTERIOR][X.EXTERIOR] === It.FALSE && this._matrix[X.BOUNDARY][X.EXTERIOR] === It.FALSE;
						}
					},
					{
						key: "isTouches",
						value: function(e, n) {
							return e > n ? this.isTouches(n, e) : (e === It.A && n === It.A || e === It.L && n === It.L || e === It.L && n === It.A || e === It.P && n === It.A || e === It.P && n === It.L) && this._matrix[X.INTERIOR][X.INTERIOR] === It.FALSE && (t.isTrue(this._matrix[X.INTERIOR][X.BOUNDARY]) || t.isTrue(this._matrix[X.BOUNDARY][X.INTERIOR]) || t.isTrue(this._matrix[X.BOUNDARY][X.BOUNDARY]));
						}
					},
					{
						key: "isOverlaps",
						value: function(e, n) {
							return e === It.P && n === It.P || e === It.A && n === It.A ? t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && t.isTrue(this._matrix[X.INTERIOR][X.EXTERIOR]) && t.isTrue(this._matrix[X.EXTERIOR][X.INTERIOR]) : e === It.L && n === It.L && 1 === this._matrix[X.INTERIOR][X.INTERIOR] && t.isTrue(this._matrix[X.INTERIOR][X.EXTERIOR]) && t.isTrue(this._matrix[X.EXTERIOR][X.INTERIOR]);
						}
					},
					{
						key: "isEquals",
						value: function(e, n) {
							return e === n && t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && this._matrix[X.INTERIOR][X.EXTERIOR] === It.FALSE && this._matrix[X.BOUNDARY][X.EXTERIOR] === It.FALSE && this._matrix[X.EXTERIOR][X.INTERIOR] === It.FALSE && this._matrix[X.EXTERIOR][X.BOUNDARY] === It.FALSE;
						}
					},
					{
						key: "toString",
						value: function() {
							for (var t = new Zt("123456789"), e = 0; e < 3; e++) for (var n = 0; n < 3; n++) t.setCharAt(3 * e + n, It.toDimensionSymbol(this._matrix[e][n]));
							return t.toString();
						}
					},
					{
						key: "setAll",
						value: function(t) {
							for (var e = 0; e < 3; e++) for (var n = 0; n < 3; n++) this._matrix[e][n] = t;
						}
					},
					{
						key: "get",
						value: function(t, e) {
							return this._matrix[t][e];
						}
					},
					{
						key: "transpose",
						value: function() {
							var t = this._matrix[1][0];
							return this._matrix[1][0] = this._matrix[0][1], this._matrix[0][1] = t, t = this._matrix[2][0], this._matrix[2][0] = this._matrix[0][2], this._matrix[0][2] = t, t = this._matrix[2][1], this._matrix[2][1] = this._matrix[1][2], this._matrix[1][2] = t, this;
						}
					},
					{
						key: "matches",
						value: function(e) {
							if (9 !== e.length) throw new _("Should be length 9: " + e);
							for (var n = 0; n < 3; n++) for (var r = 0; r < 3; r++) if (!t.matches(this._matrix[n][r], e.charAt(3 * n + r))) return !1;
							return !0;
						}
					},
					{
						key: "add",
						value: function(t) {
							for (var e = 0; e < 3; e++) for (var n = 0; n < 3; n++) this.setAtLeast(e, n, t.get(e, n));
						}
					},
					{
						key: "isDisjoint",
						value: function() {
							return this._matrix[X.INTERIOR][X.INTERIOR] === It.FALSE && this._matrix[X.INTERIOR][X.BOUNDARY] === It.FALSE && this._matrix[X.BOUNDARY][X.INTERIOR] === It.FALSE && this._matrix[X.BOUNDARY][X.BOUNDARY] === It.FALSE;
						}
					},
					{
						key: "isCrosses",
						value: function(e, n) {
							return e === It.P && n === It.L || e === It.P && n === It.A || e === It.L && n === It.A ? t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && t.isTrue(this._matrix[X.INTERIOR][X.EXTERIOR]) : e === It.L && n === It.P || e === It.A && n === It.P || e === It.A && n === It.L ? t.isTrue(this._matrix[X.INTERIOR][X.INTERIOR]) && t.isTrue(this._matrix[X.EXTERIOR][X.INTERIOR]) : e === It.L && n === It.L && 0 === this._matrix[X.INTERIOR][X.INTERIOR];
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [w];
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							if (this._matrix = null, 0 === arguments.length) this._matrix = Array(3).fill().map(function() {
								return Array(3);
							}), this.setAll(It.FALSE);
							else if (1 === arguments.length) {
								if ("string" == typeof arguments[0]) {
									var e = arguments[0];
									t.constructor_.call(this), this.set(e);
								} else if (arguments[0] instanceof t) {
									var n = arguments[0];
									t.constructor_.call(this), this._matrix[X.INTERIOR][X.INTERIOR] = n._matrix[X.INTERIOR][X.INTERIOR], this._matrix[X.INTERIOR][X.BOUNDARY] = n._matrix[X.INTERIOR][X.BOUNDARY], this._matrix[X.INTERIOR][X.EXTERIOR] = n._matrix[X.INTERIOR][X.EXTERIOR], this._matrix[X.BOUNDARY][X.INTERIOR] = n._matrix[X.BOUNDARY][X.INTERIOR], this._matrix[X.BOUNDARY][X.BOUNDARY] = n._matrix[X.BOUNDARY][X.BOUNDARY], this._matrix[X.BOUNDARY][X.EXTERIOR] = n._matrix[X.BOUNDARY][X.EXTERIOR], this._matrix[X.EXTERIOR][X.INTERIOR] = n._matrix[X.EXTERIOR][X.INTERIOR], this._matrix[X.EXTERIOR][X.BOUNDARY] = n._matrix[X.EXTERIOR][X.BOUNDARY], this._matrix[X.EXTERIOR][X.EXTERIOR] = n._matrix[X.EXTERIOR][X.EXTERIOR];
								}
							}
						}
					},
					{
						key: "matches",
						value: function() {
							if (Number.isInteger(arguments[0]) && "string" == typeof arguments[1]) {
								var e = arguments[0], n = arguments[1];
								return n === It.SYM_DONTCARE || n === It.SYM_TRUE && (e >= 0 || e === It.TRUE) || n === It.SYM_FALSE && e === It.FALSE || n === It.SYM_P && e === It.P || n === It.SYM_L && e === It.L || n === It.SYM_A && e === It.A;
							}
							if ("string" == typeof arguments[0] && "string" == typeof arguments[1]) {
								var r = arguments[1];
								return new t(arguments[0]).matches(r);
							}
						}
					},
					{
						key: "isTrue",
						value: function(t) {
							return t >= 0 || t === It.TRUE;
						}
					}
				]);
			}(), Bn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "size",
						value: function() {
							return this._size;
						}
					},
					{
						key: "addAll",
						value: function(t) {
							return null === t || 0 === t.length ? null : (this.ensureCapacity(this._size + t.length), vt.arraycopy(t, 0, this._data, this._size, t.length), void (this._size += t.length));
						}
					},
					{
						key: "ensureCapacity",
						value: function(t) {
							if (t <= this._data.length) return null;
							var e = Math.max(t, 2 * this._data.length);
							this._data = Tt.copyOf(this._data, e);
						}
					},
					{
						key: "toArray",
						value: function() {
							var t = new Array(this._size).fill(null);
							return vt.arraycopy(this._data, 0, t, 0, this._size), t;
						}
					},
					{
						key: "add",
						value: function(t) {
							this.ensureCapacity(this._size + 1), this._data[this._size] = t, ++this._size;
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._data = null, this._size = 0, 0 === arguments.length) t.constructor_.call(this, 10);
						else if (1 === arguments.length) {
							var e = arguments[0];
							this._data = new Array(e).fill(null);
						}
					}
				}]);
			}(), Yn = function() {
				function t() {
					n(this, t);
				}
				return o(t, [
					{
						key: "getChainStartIndices",
						value: function(t) {
							var e = 0, n = new Bn(Math.trunc(t.length / 2));
							n.add(e);
							do {
								var r = this.findChainEnd(t, e);
								n.add(r), e = r;
							} while (e < t.length - 1);
							return n.toArray();
						}
					},
					{
						key: "findChainEnd",
						value: function(t, e) {
							for (var n = De.quadrant(t[e], t[e + 1]), r = e + 1; r < t.length && De.quadrant(t[r - 1], t[r]) === n;) r++;
							return r - 1;
						}
					},
					{
						key: "OLDgetChainStartIndices",
						value: function(e) {
							var n = 0, r = new dt();
							r.add(n);
							do {
								var i = this.findChainEnd(e, n);
								r.add(i), n = i;
							} while (n < e.length - 1);
							return t.toIntArray(r);
						}
					}
				], [{
					key: "toIntArray",
					value: function(t) {
						for (var e = new Array(t.size()).fill(null), n = 0; n < e.length; n++) e[n] = t.get(n).intValue();
						return e;
					}
				}]);
			}(), jn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "getCoordinates",
					value: function() {
						return this.pts;
					}
				},
				{
					key: "getMaxX",
					value: function(t) {
						var e = this.pts[this.startIndex[t]].x, n = this.pts[this.startIndex[t + 1]].x;
						return e > n ? e : n;
					}
				},
				{
					key: "getMinX",
					value: function(t) {
						var e = this.pts[this.startIndex[t]].x, n = this.pts[this.startIndex[t + 1]].x;
						return e < n ? e : n;
					}
				},
				{
					key: "computeIntersectsForChain",
					value: function() {
						if (4 === arguments.length) {
							var t = arguments[0], e = arguments[1], n = arguments[2], r = arguments[3];
							this.computeIntersectsForChain(this.startIndex[t], this.startIndex[t + 1], e, e.startIndex[n], e.startIndex[n + 1], r);
						} else if (6 === arguments.length) {
							var i = arguments[0], o = arguments[1], s = arguments[2], a = arguments[3], u = arguments[4], l = arguments[5];
							if (o - i == 1 && u - a == 1) return l.addIntersections(this.e, i, s.e, a), null;
							if (!this.overlaps(i, o, s, a, u)) return null;
							var c = Math.trunc((i + o) / 2), h = Math.trunc((a + u) / 2);
							i < c && (a < h && this.computeIntersectsForChain(i, c, s, a, h, l), h < u && this.computeIntersectsForChain(i, c, s, h, u, l)), c < o && (a < h && this.computeIntersectsForChain(c, o, s, a, h, l), h < u && this.computeIntersectsForChain(c, o, s, h, u, l));
						}
					}
				},
				{
					key: "overlaps",
					value: function(t, e, n, r, i) {
						return Y.intersects(this.pts[t], this.pts[e], n.pts[r], n.pts[i]);
					}
				},
				{
					key: "getStartIndexes",
					value: function() {
						return this.startIndex;
					}
				},
				{
					key: "computeIntersects",
					value: function(t, e) {
						for (var n = 0; n < this.startIndex.length - 1; n++) for (var r = 0; r < t.startIndex.length - 1; r++) this.computeIntersectsForChain(n, t, r, e);
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this.e = null, this.pts = null, this.startIndex = null;
					var t = arguments[0];
					this.e = t, this.pts = t.getCoordinates();
					var e = new Yn();
					this.startIndex = e.getChainStartIndices(this.pts);
				}
			}]), Xn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "getDepth",
						value: function(t, e) {
							return this._depth[t][e];
						}
					},
					{
						key: "setDepth",
						value: function(t, e, n) {
							this._depth[t][e] = n;
						}
					},
					{
						key: "isNull",
						value: function() {
							if (0 === arguments.length) {
								for (var e = 0; e < 2; e++) for (var n = 0; n < 3; n++) if (this._depth[e][n] !== t.NULL_VALUE) return !1;
								return !0;
							}
							if (1 === arguments.length) {
								var r = arguments[0];
								return this._depth[r][1] === t.NULL_VALUE;
							}
							if (2 === arguments.length) {
								var i = arguments[0], o = arguments[1];
								return this._depth[i][o] === t.NULL_VALUE;
							}
						}
					},
					{
						key: "normalize",
						value: function() {
							for (var t = 0; t < 2; t++) if (!this.isNull(t)) {
								var e = this._depth[t][1];
								this._depth[t][2] < e && (e = this._depth[t][2]), e < 0 && (e = 0);
								for (var n = 1; n < 3; n++) {
									var r = 0;
									this._depth[t][n] > e && (r = 1), this._depth[t][n] = r;
								}
							}
						}
					},
					{
						key: "getDelta",
						value: function(t) {
							return this._depth[t][J.RIGHT] - this._depth[t][J.LEFT];
						}
					},
					{
						key: "getLocation",
						value: function(t, e) {
							return this._depth[t][e] <= 0 ? X.EXTERIOR : X.INTERIOR;
						}
					},
					{
						key: "toString",
						value: function() {
							return "A: " + this._depth[0][1] + "," + this._depth[0][2] + " B: " + this._depth[1][1] + "," + this._depth[1][2];
						}
					},
					{
						key: "add",
						value: function() {
							if (1 === arguments.length) for (var e = arguments[0], n = 0; n < 2; n++) for (var r = 1; r < 3; r++) {
								var i = e.getLocation(n, r);
								i !== X.EXTERIOR && i !== X.INTERIOR || (this.isNull(n, r) ? this._depth[n][r] = t.depthAtLocation(i) : this._depth[n][r] += t.depthAtLocation(i));
							}
							else if (3 === arguments.length) {
								var o = arguments[0], s = arguments[1];
								arguments[2] === X.INTERIOR && this._depth[o][s]++;
							}
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._depth = Array(2).fill().map(function() {
							return Array(3);
						});
						for (var e = 0; e < 2; e++) for (var n = 0; n < 3; n++) this._depth[e][n] = t.NULL_VALUE;
					}
				}, {
					key: "depthAtLocation",
					value: function(e) {
						return e === X.EXTERIOR ? 0 : e === X.INTERIOR ? 1 : t.NULL_VALUE;
					}
				}]);
			}();
			Xn.NULL_VALUE = -1;
			var Un = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [
					{
						key: "getDepth",
						value: function() {
							return this._depth;
						}
					},
					{
						key: "getCollapsedEdge",
						value: function() {
							var t = new Array(2).fill(null);
							return t[0] = this.pts[0], t[1] = this.pts[1], new r(t, we.toLineLabel(this._label));
						}
					},
					{
						key: "isIsolated",
						value: function() {
							return this._isIsolated;
						}
					},
					{
						key: "getCoordinates",
						value: function() {
							return this.pts;
						}
					},
					{
						key: "setIsolated",
						value: function(t) {
							this._isIsolated = t;
						}
					},
					{
						key: "setName",
						value: function(t) {
							this._name = t;
						}
					},
					{
						key: "equals",
						value: function(t) {
							if (!(t instanceof r)) return !1;
							var e = t;
							if (this.pts.length !== e.pts.length) return !1;
							for (var n = !0, i = !0, o = this.pts.length, s = 0; s < this.pts.length; s++) if (this.pts[s].equals2D(e.pts[s]) || (n = !1), this.pts[s].equals2D(e.pts[--o]) || (i = !1), !n && !i) return !1;
							return !0;
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							if (0 === arguments.length) return this.pts.length > 0 ? this.pts[0] : null;
							if (1 === arguments.length) {
								var t = arguments[0];
								return this.pts[t];
							}
						}
					},
					{
						key: "print",
						value: function(t) {
							t.print("edge " + this._name + ": "), t.print("LINESTRING (");
							for (var e = 0; e < this.pts.length; e++) e > 0 && t.print(","), t.print(this.pts[e].x + " " + this.pts[e].y);
							t.print(")  " + this._label + " " + this._depthDelta);
						}
					},
					{
						key: "computeIM",
						value: function(t) {
							r.updateIM(this._label, t);
						}
					},
					{
						key: "isCollapsed",
						value: function() {
							return !!this._label.isArea() && 3 === this.pts.length && !!this.pts[0].equals(this.pts[2]);
						}
					},
					{
						key: "isClosed",
						value: function() {
							return this.pts[0].equals(this.pts[this.pts.length - 1]);
						}
					},
					{
						key: "getMaximumSegmentIndex",
						value: function() {
							return this.pts.length - 1;
						}
					},
					{
						key: "getDepthDelta",
						value: function() {
							return this._depthDelta;
						}
					},
					{
						key: "getNumPoints",
						value: function() {
							return this.pts.length;
						}
					},
					{
						key: "printReverse",
						value: function(t) {
							t.print("edge " + this._name + ": ");
							for (var e = this.pts.length - 1; e >= 0; e--) t.print(this.pts[e] + " ");
							t.println("");
						}
					},
					{
						key: "getMonotoneChainEdge",
						value: function() {
							return null === this._mce && (this._mce = new jn(this)), this._mce;
						}
					},
					{
						key: "getEnvelope",
						value: function() {
							if (null === this._env) {
								this._env = new Y();
								for (var t = 0; t < this.pts.length; t++) this._env.expandToInclude(this.pts[t]);
							}
							return this._env;
						}
					},
					{
						key: "addIntersection",
						value: function(t, e, n, r) {
							var i = new B(t.getIntersection(r)), o = e, s = t.getEdgeDistance(n, r), a = o + 1;
							if (a < this.pts.length) {
								var u = this.pts[a];
								i.equals2D(u) && (o = a, s = 0);
							}
							this.eiList.add(i, o, s);
						}
					},
					{
						key: "toString",
						value: function() {
							var t = new Zt();
							t.append("edge " + this._name + ": "), t.append("LINESTRING (");
							for (var e = 0; e < this.pts.length; e++) e > 0 && t.append(","), t.append(this.pts[e].x + " " + this.pts[e].y);
							return t.append(")  " + this._label + " " + this._depthDelta), t.toString();
						}
					},
					{
						key: "isPointwiseEqual",
						value: function(t) {
							if (this.pts.length !== t.pts.length) return !1;
							for (var e = 0; e < this.pts.length; e++) if (!this.pts[e].equals2D(t.pts[e])) return !1;
							return !0;
						}
					},
					{
						key: "setDepthDelta",
						value: function(t) {
							this._depthDelta = t;
						}
					},
					{
						key: "getEdgeIntersectionList",
						value: function() {
							return this.eiList;
						}
					},
					{
						key: "addIntersections",
						value: function(t, e, n) {
							for (var r = 0; r < t.getIntersectionNum(); r++) this.addIntersection(t, e, n, r);
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this.pts = null, this._env = null, this.eiList = new qn(this), this._name = null, this._mce = null, this._isIsolated = !0, this._depth = new Xn(), this._depthDelta = 0, 1 === arguments.length) {
							var t = arguments[0];
							r.constructor_.call(this, t, null);
						} else if (2 === arguments.length) {
							var e = arguments[0], n = arguments[1];
							this.pts = e, this._label = n;
						}
					}
				}, {
					key: "updateIM",
					value: function() {
						if (!(2 === arguments.length && arguments[1] instanceof Gn && arguments[0] instanceof we)) return f(r, "updateIM", this).apply(this, arguments);
						var t = arguments[0], e = arguments[1];
						e.setAtLeastIfValid(t.getLocation(0, J.ON), t.getLocation(1, J.ON), 1), t.isArea() && (e.setAtLeastIfValid(t.getLocation(0, J.LEFT), t.getLocation(1, J.LEFT), 2), e.setAtLeastIfValid(t.getLocation(0, J.RIGHT), t.getLocation(1, J.RIGHT), 2));
					}
				}]);
			}(Ne), Vn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "setWorkingPrecisionModel",
						value: function(t) {
							this._workingPrecisionModel = t;
						}
					},
					{
						key: "insertUniqueEdge",
						value: function(e) {
							var n = this._edgeList.findEqualEdge(e);
							if (null !== n) {
								var r = n.getLabel(), i = e.getLabel();
								n.isPointwiseEqual(e) || (i = new we(e.getLabel())).flip(), r.merge(i);
								var o = t.depthDelta(i), s = n.getDepthDelta() + o;
								n.setDepthDelta(s);
							} else this._edgeList.add(e), e.setDepthDelta(t.depthDelta(e.getLabel()));
						}
					},
					{
						key: "buildSubgraphs",
						value: function(t, e) {
							for (var n = new dt(), r = t.iterator(); r.hasNext();) {
								var i = r.next(), o = i.getRightmostCoordinate(), s = new bn(n).getDepth(o);
								i.computeDepth(s), i.findResultEdges(), n.add(i), e.add(i.getDirectedEdges(), i.getNodes());
							}
						}
					},
					{
						key: "createSubgraphs",
						value: function(t) {
							for (var e = new dt(), n = t.getNodes().iterator(); n.hasNext();) {
								var r = n.next();
								if (!r.isVisited()) {
									var i = new pt();
									i.create(r), e.add(i);
								}
							}
							return He.sort(e, He.reverseOrder()), e;
						}
					},
					{
						key: "createEmptyResultGeometry",
						value: function() {
							return this._geomFact.createPolygon();
						}
					},
					{
						key: "getNoder",
						value: function(t) {
							if (null !== this._workingNoder) return this._workingNoder;
							var e = new yn(), n = new me();
							return n.setPrecisionModel(t), e.setSegmentIntersector(new Fn(n)), e;
						}
					},
					{
						key: "buffer",
						value: function(t, e) {
							var n = this._workingPrecisionModel;
							null === n && (n = t.getPrecisionModel()), this._geomFact = t.getFactory();
							var r = new Sn(t, e, new wn(n, this._bufParams)).getCurves();
							if (r.size() <= 0) return this.createEmptyResultGeometry();
							this.computeNodedEdges(r, n), this._graph = new Ge(new Cn()), this._graph.addEdges(this._edgeList.getEdges());
							var i = this.createSubgraphs(this._graph), o = new Be(this._geomFact);
							this.buildSubgraphs(i, o);
							var s = o.getPolygons();
							return s.size() <= 0 ? this.createEmptyResultGeometry() : this._geomFact.buildGeometry(s);
						}
					},
					{
						key: "computeNodedEdges",
						value: function(t, e) {
							var n = this.getNoder(e);
							n.computeNodes(t);
							for (var r = n.getNodedSubstrings().iterator(); r.hasNext();) {
								var i = r.next(), o = i.getCoordinates();
								if (2 !== o.length || !o[0].equals2D(o[1])) {
									var s = i.getData(), a = new Un(i.getCoordinates(), new we(s));
									this.insertUniqueEdge(a);
								}
							}
						}
					},
					{
						key: "setNoder",
						value: function(t) {
							this._workingNoder = t;
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							this._bufParams = null, this._workingPrecisionModel = null, this._workingNoder = null, this._geomFact = null, this._graph = null, this._edgeList = new An();
							var t = arguments[0];
							this._bufParams = t;
						}
					},
					{
						key: "depthDelta",
						value: function(t) {
							var e = t.getLocation(0, J.LEFT), n = t.getLocation(0, J.RIGHT);
							return e === X.INTERIOR && n === X.EXTERIOR ? 1 : e === X.EXTERIOR && n === X.INTERIOR ? -1 : 0;
						}
					},
					{
						key: "convertSegStrings",
						value: function(t) {
							for (var e = new re(), n = new dt(); t.hasNext();) {
								var r = t.next(), i = e.createLineString(r.getCoordinates());
								n.add(i);
							}
							return e.buildGeometry(n);
						}
					}
				]);
			}(), Hn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "rescale",
						value: function() {
							if (nt(arguments[0], U)) for (var t = arguments[0].iterator(); t.hasNext();) {
								var e = t.next();
								this.rescale(e.getCoordinates());
							}
							else if (arguments[0] instanceof Array) {
								for (var n = arguments[0], r = 0; r < n.length; r++) n[r].x = n[r].x / this._scaleFactor + this._offsetX, n[r].y = n[r].y / this._scaleFactor + this._offsetY;
								2 === n.length && n[0].equals2D(n[1]) && vt.out.println(n);
							}
						}
					},
					{
						key: "scale",
						value: function() {
							if (nt(arguments[0], U)) {
								for (var t = arguments[0], e = new dt(t.size()), n = t.iterator(); n.hasNext();) {
									var r = n.next();
									e.add(new ln(this.scale(r.getCoordinates()), r.getData()));
								}
								return e;
							}
							if (arguments[0] instanceof Array) {
								for (var i = arguments[0], o = new Array(i.length).fill(null), s = 0; s < i.length; s++) o[s] = new B(Math.round((i[s].x - this._offsetX) * this._scaleFactor), Math.round((i[s].y - this._offsetY) * this._scaleFactor), i[s].getZ());
								return Ut.removeRepeatedPoints(o);
							}
						}
					},
					{
						key: "isIntegerPrecision",
						value: function() {
							return 1 === this._scaleFactor;
						}
					},
					{
						key: "getNodedSubstrings",
						value: function() {
							var t = this._noder.getNodedSubstrings();
							return this._isScaled && this.rescale(t), t;
						}
					},
					{
						key: "computeNodes",
						value: function(t) {
							var e = t;
							this._isScaled && (e = this.scale(t)), this._noder.computeNodes(e);
						}
					},
					{
						key: "interfaces_",
						get: function() {
							return [gn];
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						if (this._noder = null, this._scaleFactor = null, this._offsetX = null, this._offsetY = null, this._isScaled = !1, 2 === arguments.length) {
							var e = arguments[0], n = arguments[1];
							t.constructor_.call(this, e, n, 0, 0);
						} else if (4 === arguments.length) {
							var r = arguments[0], i = arguments[1];
							this._noder = r, this._scaleFactor = i, this._isScaled = !this.isIntegerPrecision();
						}
					}
				}]);
			}(), Zn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "checkEndPtVertexIntersections",
						value: function() {
							if (0 === arguments.length) for (var t = this._segStrings.iterator(); t.hasNext();) {
								var e = t.next().getCoordinates();
								this.checkEndPtVertexIntersections(e[0], this._segStrings), this.checkEndPtVertexIntersections(e[e.length - 1], this._segStrings);
							}
							else if (2 === arguments.length) {
								for (var n = arguments[0], r = arguments[1].iterator(); r.hasNext();) for (var i = r.next().getCoordinates(), o = 1; o < i.length - 1; o++) if (i[o].equals(n)) throw new A("found endpt/interior pt intersection at index " + o + " :pt " + n);
							}
						}
					},
					{
						key: "checkInteriorIntersections",
						value: function() {
							if (0 === arguments.length) for (var t = this._segStrings.iterator(); t.hasNext();) for (var e = t.next(), n = this._segStrings.iterator(); n.hasNext();) {
								var r = n.next();
								this.checkInteriorIntersections(e, r);
							}
							else if (2 === arguments.length) for (var i = arguments[0], o = arguments[1], s = i.getCoordinates(), a = o.getCoordinates(), u = 0; u < s.length - 1; u++) for (var l = 0; l < a.length - 1; l++) this.checkInteriorIntersections(i, u, o, l);
							else if (4 === arguments.length) {
								var c = arguments[0], h = arguments[1], f = arguments[2], d = arguments[3];
								if (c === f && h === d) return null;
								var g = c.getCoordinates()[h], p = c.getCoordinates()[h + 1], y = f.getCoordinates()[d], v = f.getCoordinates()[d + 1];
								if (this._li.computeIntersection(g, p, y, v), this._li.hasIntersection() && (this._li.isProper() || this.hasInteriorIntersection(this._li, g, p) || this.hasInteriorIntersection(this._li, y, v))) throw new A("found non-noded intersection at " + g + "-" + p + " and " + y + "-" + v);
							}
						}
					},
					{
						key: "checkValid",
						value: function() {
							this.checkEndPtVertexIntersections(), this.checkInteriorIntersections(), this.checkCollapses();
						}
					},
					{
						key: "checkCollapses",
						value: function() {
							if (0 === arguments.length) for (var t = this._segStrings.iterator(); t.hasNext();) {
								var e = t.next();
								this.checkCollapses(e);
							}
							else if (1 === arguments.length) for (var n = arguments[0].getCoordinates(), r = 0; r < n.length - 2; r++) this.checkCollapse(n[r], n[r + 1], n[r + 2]);
						}
					},
					{
						key: "hasInteriorIntersection",
						value: function(t, e, n) {
							for (var r = 0; r < t.getIntersectionNum(); r++) {
								var i = t.getIntersection(r);
								if (!i.equals(e) && !i.equals(n)) return !0;
							}
							return !1;
						}
					},
					{
						key: "checkCollapse",
						value: function(e, n, r) {
							if (e.equals(r)) throw new A("found non-noded collapse at " + t.fact.createLineString([
								e,
								n,
								r
							]));
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._li = new me(), this._segStrings = null;
						var t = arguments[0];
						this._segStrings = t;
					}
				}]);
			}();
			Zn.fact = new re();
			var Wn = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "intersectsScaled",
						value: function(t, e) {
							var n = Math.min(t.x, e.x), r = Math.max(t.x, e.x), i = Math.min(t.y, e.y), o = Math.max(t.y, e.y), s = this._maxx < n || this._minx > r || this._maxy < i || this._miny > o;
							if (s) return !1;
							var a = this.intersectsToleranceSquare(t, e);
							return F.isTrue(!(s && a), "Found bad envelope test"), a;
						}
					},
					{
						key: "initCorners",
						value: function(t) {
							var e = .5;
							this._minx = t.x - e, this._maxx = t.x + e, this._miny = t.y - e, this._maxy = t.y + e, this._corner[0] = new B(this._maxx, this._maxy), this._corner[1] = new B(this._minx, this._maxy), this._corner[2] = new B(this._minx, this._miny), this._corner[3] = new B(this._maxx, this._miny);
						}
					},
					{
						key: "intersects",
						value: function(t, e) {
							return 1 === this._scaleFactor ? this.intersectsScaled(t, e) : (this.copyScaled(t, this._p0Scaled), this.copyScaled(e, this._p1Scaled), this.intersectsScaled(this._p0Scaled, this._p1Scaled));
						}
					},
					{
						key: "scale",
						value: function(t) {
							return Math.round(t * this._scaleFactor);
						}
					},
					{
						key: "getCoordinate",
						value: function() {
							return this._originalPt;
						}
					},
					{
						key: "copyScaled",
						value: function(t, e) {
							e.x = this.scale(t.x), e.y = this.scale(t.y);
						}
					},
					{
						key: "getSafeEnvelope",
						value: function() {
							if (null === this._safeEnv) {
								var e = t.SAFE_ENV_EXPANSION_FACTOR / this._scaleFactor;
								this._safeEnv = new Y(this._originalPt.x - e, this._originalPt.x + e, this._originalPt.y - e, this._originalPt.y + e);
							}
							return this._safeEnv;
						}
					},
					{
						key: "intersectsPixelClosure",
						value: function(t, e) {
							return this._li.computeIntersection(t, e, this._corner[0], this._corner[1]), !!(this._li.hasIntersection() || (this._li.computeIntersection(t, e, this._corner[1], this._corner[2]), this._li.hasIntersection() || (this._li.computeIntersection(t, e, this._corner[2], this._corner[3]), this._li.hasIntersection() || (this._li.computeIntersection(t, e, this._corner[3], this._corner[0]), this._li.hasIntersection()))));
						}
					},
					{
						key: "intersectsToleranceSquare",
						value: function(t, e) {
							var n = !1, r = !1;
							return this._li.computeIntersection(t, e, this._corner[0], this._corner[1]), !!(this._li.isProper() || (this._li.computeIntersection(t, e, this._corner[1], this._corner[2]), this._li.isProper() || (this._li.hasIntersection() && (n = !0), this._li.computeIntersection(t, e, this._corner[2], this._corner[3]), this._li.isProper() || (this._li.hasIntersection() && (r = !0), this._li.computeIntersection(t, e, this._corner[3], this._corner[0]), this._li.isProper() || n && r || t.equals(this._pt) || e.equals(this._pt)))));
						}
					},
					{
						key: "addSnappedNode",
						value: function(t, e) {
							var n = t.getCoordinate(e), r = t.getCoordinate(e + 1);
							return !!this.intersects(n, r) && (t.addIntersection(this.getCoordinate(), e), !0);
						}
					}
				], [{
					key: "constructor_",
					value: function() {
						this._li = null, this._pt = null, this._originalPt = null, this._ptScaled = null, this._p0Scaled = null, this._p1Scaled = null, this._scaleFactor = null, this._minx = null, this._maxx = null, this._miny = null, this._maxy = null, this._corner = new Array(4).fill(null), this._safeEnv = null;
						var t = arguments[0], e = arguments[1], n = arguments[2];
						if (this._originalPt = t, this._pt = t, this._scaleFactor = e, this._li = n, e <= 0) throw new _("Scale factor must be non-zero");
						1 !== e && (this._pt = new B(this.scale(t.x), this.scale(t.y)), this._p0Scaled = new B(), this._p1Scaled = new B()), this.initCorners(this._pt);
					}
				}]);
			}();
			Wn.SAFE_ENV_EXPANSION_FACTOR = .75;
			var $n = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [{
				key: "select",
				value: function() {
					if (1 === arguments.length);
					else if (2 === arguments.length) {
						var t = arguments[1];
						arguments[0].getLineSegment(t, this.selectedSegment), this.select(this.selectedSegment);
					}
				}
			}], [{
				key: "constructor_",
				value: function() {
					this.selectedSegment = new cn();
				}
			}]), Jn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [{
				key: "snap",
				value: function() {
					if (1 === arguments.length) {
						var t = arguments[0];
						return this.snap(t, null, -1);
					}
					if (3 === arguments.length) {
						var e = arguments[0], r = arguments[1], i = arguments[2], s = e.getSafeEnvelope(), a = new Kn(e, r, i);
						return this._index.query(s, new (o(function t() {
							n(this, t);
						}, [{
							key: "interfaces_",
							get: function() {
								return [$e];
							}
						}, {
							key: "visitItem",
							value: function(t) {
								t.select(s, a);
							}
						}]))()), a.isNodeAdded();
					}
				}
			}], [{
				key: "constructor_",
				value: function() {
					this._index = null;
					var t = arguments[0];
					this._index = t;
				}
			}]), Kn = function(t) {
				function r() {
					var t;
					return n(this, r), t = e(this, r), r.constructor_.apply(t, arguments), t;
				}
				return l(r, t), o(r, [{
					key: "isNodeAdded",
					value: function() {
						return this._isNodeAdded;
					}
				}, {
					key: "select",
					value: function() {
						if (!(2 === arguments.length && Number.isInteger(arguments[1]) && arguments[0] instanceof fn)) return f(r, "select", this, 1).apply(this, arguments);
						var t = arguments[1], e = arguments[0].getContext();
						if (this._parentEdge === e && (t === this._hotPixelVertexIndex || t + 1 === this._hotPixelVertexIndex)) return null;
						this._isNodeAdded |= this._hotPixel.addSnappedNode(e, t);
					}
				}], [{
					key: "constructor_",
					value: function() {
						this._hotPixel = null, this._parentEdge = null, this._hotPixelVertexIndex = null, this._isNodeAdded = !1;
						var t = arguments[0], e = arguments[1], n = arguments[2];
						this._hotPixel = t, this._parentEdge = e, this._hotPixelVertexIndex = n;
					}
				}]);
			}($n);
			Jn.HotPixelSnapAction = Kn;
			var Qn = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "processIntersections",
					value: function(t, e, n, r) {
						if (t === n && e === r) return null;
						var i = t.getCoordinates()[e], o = t.getCoordinates()[e + 1], s = n.getCoordinates()[r], a = n.getCoordinates()[r + 1];
						if (this._li.computeIntersection(i, o, s, a), this._li.hasIntersection() && this._li.isInteriorIntersection()) {
							for (var u = 0; u < this._li.getIntersectionNum(); u++) this._interiorIntersections.add(this._li.getIntersection(u));
							t.addIntersections(this._li, e, 0), n.addIntersections(this._li, r, 1);
						}
					}
				},
				{
					key: "isDone",
					value: function() {
						return !1;
					}
				},
				{
					key: "getInteriorIntersections",
					value: function() {
						return this._interiorIntersections;
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [Dn];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._li = null, this._interiorIntersections = null;
					var t = arguments[0];
					this._li = t, this._interiorIntersections = new dt();
				}
			}]), tr = o(function t() {
				n(this, t), t.constructor_.apply(this, arguments);
			}, [
				{
					key: "checkCorrectness",
					value: function(t) {
						var e = new Zn(ln.getNodedSubstrings(t));
						try {
							e.checkValid();
						} catch (t) {
							if (!(t instanceof m)) throw t;
							t.printStackTrace();
						}
					}
				},
				{
					key: "getNodedSubstrings",
					value: function() {
						return ln.getNodedSubstrings(this._nodedSegStrings);
					}
				},
				{
					key: "snapRound",
					value: function(t, e) {
						var n = this.findInteriorIntersections(t, e);
						this.computeIntersectionSnaps(n), this.computeVertexSnaps(t);
					}
				},
				{
					key: "findInteriorIntersections",
					value: function(t, e) {
						var n = new Qn(e);
						return this._noder.setSegmentIntersector(n), this._noder.computeNodes(t), n.getInteriorIntersections();
					}
				},
				{
					key: "computeVertexSnaps",
					value: function() {
						if (nt(arguments[0], U)) for (var t = arguments[0].iterator(); t.hasNext();) {
							var e = t.next();
							this.computeVertexSnaps(e);
						}
						else if (arguments[0] instanceof ln) for (var n = arguments[0], r = n.getCoordinates(), i = 0; i < r.length; i++) {
							var o = new Wn(r[i], this._scaleFactor, this._li);
							this._pointSnapper.snap(o, n, i) && n.addIntersection(r[i], i);
						}
					}
				},
				{
					key: "computeNodes",
					value: function(t) {
						this._nodedSegStrings = t, this._noder = new yn(), this._pointSnapper = new Jn(this._noder.getIndex()), this.snapRound(t, this._li);
					}
				},
				{
					key: "computeIntersectionSnaps",
					value: function(t) {
						for (var e = t.iterator(); e.hasNext();) {
							var n = new Wn(e.next(), this._scaleFactor, this._li);
							this._pointSnapper.snap(n);
						}
					}
				},
				{
					key: "interfaces_",
					get: function() {
						return [gn];
					}
				}
			], [{
				key: "constructor_",
				value: function() {
					this._pm = null, this._li = null, this._scaleFactor = null, this._noder = null, this._pointSnapper = null, this._nodedSegStrings = null;
					var t = arguments[0];
					this._pm = t, this._li = new me(), this._li.setPrecisionModel(t), this._scaleFactor = t.getScale();
				}
			}]), er = function() {
				function t() {
					n(this, t), t.constructor_.apply(this, arguments);
				}
				return o(t, [
					{
						key: "bufferFixedPrecision",
						value: function(t) {
							var e = new Hn(new tr(new te(1)), t.getScale()), n = new Vn(this._bufParams);
							n.setWorkingPrecisionModel(t), n.setNoder(e), this._resultGeometry = n.buffer(this._argGeom, this._distance);
						}
					},
					{
						key: "bufferReducedPrecision",
						value: function() {
							if (0 === arguments.length) {
								for (var e = t.MAX_PRECISION_DIGITS; e >= 0; e--) {
									try {
										this.bufferReducedPrecision(e);
									} catch (t) {
										if (!(t instanceof ht)) throw t;
										this._saveException = t;
									}
									if (null !== this._resultGeometry) return null;
								}
								throw this._saveException;
							}
							if (1 === arguments.length) {
								var n = arguments[0], r = new te(t.precisionScaleFactor(this._argGeom, this._distance, n));
								this.bufferFixedPrecision(r);
							}
						}
					},
					{
						key: "computeGeometry",
						value: function() {
							if (this.bufferOriginalPrecision(), null !== this._resultGeometry) return null;
							var t = this._argGeom.getFactory().getPrecisionModel();
							t.getType() === te.FIXED ? this.bufferFixedPrecision(t) : this.bufferReducedPrecision();
						}
					},
					{
						key: "setQuadrantSegments",
						value: function(t) {
							this._bufParams.setQuadrantSegments(t);
						}
					},
					{
						key: "bufferOriginalPrecision",
						value: function() {
							try {
								var t = new Vn(this._bufParams);
								this._resultGeometry = t.buffer(this._argGeom, this._distance);
							} catch (t) {
								if (!(t instanceof A)) throw t;
								this._saveException = t;
							}
						}
					},
					{
						key: "getResultGeometry",
						value: function(t) {
							return this._distance = t, this.computeGeometry(), this._resultGeometry;
						}
					},
					{
						key: "setEndCapStyle",
						value: function(t) {
							this._bufParams.setEndCapStyle(t);
						}
					}
				], [
					{
						key: "constructor_",
						value: function() {
							if (this._argGeom = null, this._distance = null, this._bufParams = new v(), this._resultGeometry = null, this._saveException = null, 1 === arguments.length) {
								var t = arguments[0];
								this._argGeom = t;
							} else if (2 === arguments.length) {
								var e = arguments[0], n = arguments[1];
								this._argGeom = e, this._bufParams = n;
							}
						}
					},
					{
						key: "bufferOp",
						value: function() {
							if (2 === arguments.length) {
								var e = arguments[1];
								return new t(arguments[0]).getResultGeometry(e);
							}
							if (3 === arguments.length) {
								if (Number.isInteger(arguments[2]) && arguments[0] instanceof j && "number" == typeof arguments[1]) {
									var n = arguments[1], r = arguments[2], i = new t(arguments[0]);
									return i.setQuadrantSegments(r), i.getResultGeometry(n);
								}
								if (arguments[2] instanceof v && arguments[0] instanceof j && "number" == typeof arguments[1]) {
									var o = arguments[1];
									return new t(arguments[0], arguments[2]).getResultGeometry(o);
								}
							} else if (4 === arguments.length) {
								var s = arguments[1], a = arguments[2], u = arguments[3], l = new t(arguments[0]);
								return l.setQuadrantSegments(a), l.setEndCapStyle(u), l.getResultGeometry(s);
							}
						}
					},
					{
						key: "precisionScaleFactor",
						value: function(t, e, n) {
							var r = t.getEnvelopeInternal(), i = mt.max(Math.abs(r.getMaxX()), Math.abs(r.getMaxY()), Math.abs(r.getMinX()), Math.abs(r.getMinY())) + 2 * (e > 0 ? e : 0), o = n - Math.trunc(Math.log(i) / Math.log(10) + 1);
							return Math.pow(10, o);
						}
					}
				]);
			}();
			er.CAP_ROUND = v.CAP_ROUND, er.CAP_BUTT = v.CAP_FLAT, er.CAP_FLAT = v.CAP_FLAT, er.CAP_SQUARE = v.CAP_SQUARE, er.MAX_PRECISION_DIGITS = 12;
			var nr = [
				"Point",
				"MultiPoint",
				"LineString",
				"MultiLineString",
				"Polygon",
				"MultiPolygon"
			], rr = o(function t(e) {
				n(this, t), this.geometryFactory = e || new re();
			}, [{
				key: "read",
				value: function(t) {
					var e, n = (e = "string" == typeof t ? JSON.parse(t) : t).type;
					if (!ir[n]) throw new Error("Unknown GeoJSON type: " + e.type);
					return -1 !== nr.indexOf(n) ? ir[n].call(this, e.coordinates) : "GeometryCollection" === n ? ir[n].call(this, e.geometries) : ir[n].call(this, e);
				}
			}, {
				key: "write",
				value: function(t) {
					var e = t.getGeometryType();
					if (!or[e]) throw new Error("Geometry is not supported");
					return or[e].call(this, t);
				}
			}]), ir = {
				Feature: function(t) {
					var e = {};
					for (var n in t) e[n] = t[n];
					if (t.geometry) {
						if (!ir[t.geometry.type]) throw new Error("Unknown GeoJSON type: " + t.type);
						e.geometry = this.read(t.geometry);
					}
					return t.bbox && (e.bbox = ir.bbox.call(this, t.bbox)), e;
				},
				FeatureCollection: function(t) {
					var e = {};
					if (t.features) {
						e.features = [];
						for (var n = 0; n < t.features.length; ++n) e.features.push(this.read(t.features[n]));
					}
					return t.bbox && (e.bbox = this.parse.bbox.call(this, t.bbox)), e;
				},
				coordinates: function(t) {
					for (var e = [], n = 0; n < t.length; ++n) {
						var i = t[n];
						e.push(r(B, d(i)));
					}
					return e;
				},
				bbox: function(t) {
					return this.geometryFactory.createLinearRing([
						new B(t[0], t[1]),
						new B(t[2], t[1]),
						new B(t[2], t[3]),
						new B(t[0], t[3]),
						new B(t[0], t[1])
					]);
				},
				Point: function(t) {
					var e = r(B, d(t));
					return this.geometryFactory.createPoint(e);
				},
				MultiPoint: function(t) {
					for (var e = [], n = 0; n < t.length; ++n) e.push(ir.Point.call(this, t[n]));
					return this.geometryFactory.createMultiPoint(e);
				},
				LineString: function(t) {
					var e = ir.coordinates.call(this, t);
					return this.geometryFactory.createLineString(e);
				},
				MultiLineString: function(t) {
					for (var e = [], n = 0; n < t.length; ++n) e.push(ir.LineString.call(this, t[n]));
					return this.geometryFactory.createMultiLineString(e);
				},
				Polygon: function(t) {
					for (var e = ir.coordinates.call(this, t[0]), n = this.geometryFactory.createLinearRing(e), r = [], i = 1; i < t.length; ++i) {
						var o = t[i], s = ir.coordinates.call(this, o), a = this.geometryFactory.createLinearRing(s);
						r.push(a);
					}
					return this.geometryFactory.createPolygon(n, r);
				},
				MultiPolygon: function(t) {
					for (var e = [], n = 0; n < t.length; ++n) {
						var r = t[n];
						e.push(ir.Polygon.call(this, r));
					}
					return this.geometryFactory.createMultiPolygon(e);
				},
				GeometryCollection: function(t) {
					for (var e = [], n = 0; n < t.length; ++n) {
						var r = t[n];
						e.push(this.read(r));
					}
					return this.geometryFactory.createGeometryCollection(e);
				}
			}, or = {
				coordinate: function(t) {
					var e = [t.x, t.y];
					return t.z && e.push(t.z), t.m && e.push(t.m), e;
				},
				Point: function(t) {
					return {
						type: "Point",
						coordinates: or.coordinate.call(this, t.getCoordinate())
					};
				},
				MultiPoint: function(t) {
					for (var e = [], n = 0; n < t._geometries.length; ++n) {
						var r = t._geometries[n], i = or.Point.call(this, r);
						e.push(i.coordinates);
					}
					return {
						type: "MultiPoint",
						coordinates: e
					};
				},
				LineString: function(t) {
					for (var e = [], n = t.getCoordinates(), r = 0; r < n.length; ++r) {
						var i = n[r];
						e.push(or.coordinate.call(this, i));
					}
					return {
						type: "LineString",
						coordinates: e
					};
				},
				MultiLineString: function(t) {
					for (var e = [], n = 0; n < t._geometries.length; ++n) {
						var r = t._geometries[n], i = or.LineString.call(this, r);
						e.push(i.coordinates);
					}
					return {
						type: "MultiLineString",
						coordinates: e
					};
				},
				Polygon: function(t) {
					var e = [], n = or.LineString.call(this, t._shell);
					e.push(n.coordinates);
					for (var r = 0; r < t._holes.length; ++r) {
						var i = t._holes[r], o = or.LineString.call(this, i);
						e.push(o.coordinates);
					}
					return {
						type: "Polygon",
						coordinates: e
					};
				},
				MultiPolygon: function(t) {
					for (var e = [], n = 0; n < t._geometries.length; ++n) {
						var r = t._geometries[n], i = or.Polygon.call(this, r);
						e.push(i.coordinates);
					}
					return {
						type: "MultiPolygon",
						coordinates: e
					};
				},
				GeometryCollection: function(t) {
					for (var e = [], n = 0; n < t._geometries.length; ++n) {
						var r = t._geometries[n], i = r.getGeometryType();
						e.push(or[i].call(this, r));
					}
					return {
						type: "GeometryCollection",
						geometries: e
					};
				}
			};
			return {
				BufferOp: er,
				GeoJSONReader: o(function t(e) {
					n(this, t), this.parser = new rr(e || new re());
				}, [{
					key: "read",
					value: function(t) {
						return this.parser.read(t);
					}
				}]),
				GeoJSONWriter: o(function t() {
					n(this, t), this.parser = new rr(this.geometryFactory);
				}, [{
					key: "write",
					value: function(t) {
						return this.parser.write(t);
					}
				}])
			};
		};
		"object" == typeof t && void 0 !== e ? e.exports = i() : "function" == typeof define && define.amd ? define(i) : (r = "undefined" != typeof globalThis ? globalThis : r || self).jsts = i();
	}), Qn = class {
		constructor() {
			this._partials = /* @__PURE__ */ new Float64Array(32), this._n = 0;
		}
		add(t) {
			const e = this._partials;
			let n = 0;
			for (let r = 0; r < this._n && r < 32; r++) {
				const i = e[r], o = t + i, s = Math.abs(t) < Math.abs(i) ? t - (o - i) : i - (o - t);
				s && (e[n++] = s), t = o;
			}
			return e[n] = t, this._n = n + 1, this;
		}
		valueOf() {
			const t = this._partials;
			let e, n, r, i = this._n, o = 0;
			if (i > 0) {
				for (o = t[--i]; i > 0 && (e = o, n = t[--i], o = e + n, r = n - (o - e), !r););
				i > 0 && (r < 0 && t[i - 1] < 0 || r > 0 && t[i - 1] > 0) && (n = 2 * r, e = o + n, n == e - o && (o = e));
			}
			return o;
		}
	};
	function tr(t) {
		return Array.from(function* (t) {
			for (const e of t) yield* e;
		}(t));
	}
	var er = 1e-6, nr = Math.PI, rr = nr / 2, ir = nr / 4, or = 2 * nr, sr = 180 / nr, ar = nr / 180, ur = Math.abs, lr = Math.atan, cr = Math.atan2, hr = Math.cos, fr = Math.sin, dr = Math.sign || function(t) {
		return t > 0 ? 1 : t < 0 ? -1 : 0;
	}, gr = Math.sqrt;
	function pr(t) {
		return t > 1 ? 0 : t < -1 ? nr : Math.acos(t);
	}
	function yr(t) {
		return t > 1 ? rr : t < -1 ? -rr : Math.asin(t);
	}
	function vr() {}
	function mr(t, e) {
		t && xr.hasOwnProperty(t.type) && xr[t.type](t, e);
	}
	var _r = {
		Feature: function(t, e) {
			mr(t.geometry, e);
		},
		FeatureCollection: function(t, e) {
			for (var n = t.features, r = -1, i = n.length; ++r < i;) mr(n[r].geometry, e);
		}
	}, xr = {
		Sphere: function(t, e) {
			e.sphere();
		},
		Point: function(t, e) {
			t = t.coordinates, e.point(t[0], t[1], t[2]);
		},
		MultiPoint: function(t, e) {
			for (var n = t.coordinates, r = -1, i = n.length; ++r < i;) t = n[r], e.point(t[0], t[1], t[2]);
		},
		LineString: function(t, e) {
			Er(t.coordinates, e, 0);
		},
		MultiLineString: function(t, e) {
			for (var n = t.coordinates, r = -1, i = n.length; ++r < i;) Er(n[r], e, 0);
		},
		Polygon: function(t, e) {
			wr(t.coordinates, e);
		},
		MultiPolygon: function(t, e) {
			for (var n = t.coordinates, r = -1, i = n.length; ++r < i;) wr(n[r], e);
		},
		GeometryCollection: function(t, e) {
			for (var n = t.geometries, r = -1, i = n.length; ++r < i;) mr(n[r], e);
		}
	};
	function Er(t, e, n) {
		var r, i = -1, o = t.length - n;
		for (e.lineStart(); ++i < o;) r = t[i], e.point(r[0], r[1], r[2]);
		e.lineEnd();
	}
	function wr(t, e) {
		var n = -1, r = t.length;
		for (e.polygonStart(); ++n < r;) Er(t[n], e, 1);
		e.polygonEnd();
	}
	function br(t) {
		return [cr(t[1], t[0]), yr(t[2])];
	}
	function kr(t) {
		var e = t[0], n = t[1], r = hr(n);
		return [
			r * hr(e),
			r * fr(e),
			fr(n)
		];
	}
	function Ir(t, e) {
		return t[0] * e[0] + t[1] * e[1] + t[2] * e[2];
	}
	function Nr(t, e) {
		return [
			t[1] * e[2] - t[2] * e[1],
			t[2] * e[0] - t[0] * e[2],
			t[0] * e[1] - t[1] * e[0]
		];
	}
	function Mr(t, e) {
		t[0] += e[0], t[1] += e[1], t[2] += e[2];
	}
	function Sr(t, e) {
		return [
			t[0] * e,
			t[1] * e,
			t[2] * e
		];
	}
	function Lr(t) {
		var e = gr(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
		t[0] /= e, t[1] /= e, t[2] /= e;
	}
	function Pr(t, e) {
		function n(n, r) {
			return n = t(n, r), e(n[0], n[1]);
		}
		return t.invert && e.invert && (n.invert = function(n, r) {
			return (n = e.invert(n, r)) && t.invert(n[0], n[1]);
		}), n;
	}
	function Or(t, e) {
		return [ur(t) > nr ? t + Math.round(-t / or) * or : t, e];
	}
	function Tr(t) {
		return function(e, n) {
			return [(e += t) > nr ? e - or : e < -nr ? e + or : e, n];
		};
	}
	function Cr(t) {
		var e = Tr(t);
		return e.invert = Tr(-t), e;
	}
	function Rr(t, e) {
		var n = hr(t), r = fr(t), i = hr(e), o = fr(e);
		function s(t, e) {
			var s = hr(e), a = hr(t) * s, u = fr(t) * s, l = fr(e), c = l * n + a * r;
			return [cr(u * i - c * o, a * n - l * r), yr(c * i + u * o)];
		}
		return s.invert = function(t, e) {
			var s = hr(e), a = hr(t) * s, u = fr(t) * s, l = fr(e), c = l * i - u * o;
			return [cr(u * i + l * o, a * n + c * r), yr(c * n - a * r)];
		}, s;
	}
	function Ar(t, e) {
		(e = kr(e))[0] -= t, Lr(e);
		var n = pr(-e[1]);
		return ((-e[2] < 0 ? -n : n) + or - er) % or;
	}
	function Dr() {
		var t, e = [];
		return {
			point: function(e, n, r) {
				t.push([
					e,
					n,
					r
				]);
			},
			lineStart: function() {
				e.push(t = []);
			},
			lineEnd: vr,
			rejoin: function() {
				e.length > 1 && e.push(e.pop().concat(e.shift()));
			},
			result: function() {
				var n = e;
				return e = [], t = null, n;
			}
		};
	}
	function Fr(t, e) {
		return ur(t[0] - e[0]) < 1e-6 && ur(t[1] - e[1]) < 1e-6;
	}
	function zr(t, e, n, r) {
		this.x = t, this.z = e, this.o = n, this.e = r, this.v = !1, this.n = this.p = null;
	}
	function qr(t, e, n, r, i) {
		var o, s, a = [], u = [];
		if (t.forEach(function(t) {
			if (!((e = t.length - 1) <= 0)) {
				var e, n, r = t[0], s = t[e];
				if (Fr(r, s)) {
					if (!r[2] && !s[2]) {
						for (i.lineStart(), o = 0; o < e; ++o) i.point((r = t[o])[0], r[1]);
						i.lineEnd();
						return;
					}
					s[0] += 2e-6;
				}
				a.push(n = new zr(r, t, null, !0)), u.push(n.o = new zr(r, null, n, !1)), a.push(n = new zr(s, t, null, !1)), u.push(n.o = new zr(s, null, n, !0));
			}
		}), a.length) {
			for (u.sort(e), Gr(a), Gr(u), o = 0, s = u.length; o < s; ++o) u[o].e = n = !n;
			for (var l, c, h = a[0];;) {
				for (var f = h, d = !0; f.v;) if ((f = f.n) === h) return;
				l = f.z, i.lineStart();
				do {
					if (f.v = f.o.v = !0, f.e) {
						if (d) for (o = 0, s = l.length; o < s; ++o) i.point((c = l[o])[0], c[1]);
						else r(f.x, f.n.x, 1, i);
						f = f.n;
					} else {
						if (d) for (l = f.p.z, o = l.length - 1; o >= 0; --o) i.point((c = l[o])[0], c[1]);
						else r(f.x, f.p.x, -1, i);
						f = f.p;
					}
					l = (f = f.o).z, d = !d;
				} while (!f.v);
				i.lineEnd();
			}
		}
	}
	function Gr(t) {
		if (e = t.length) {
			for (var e, n, r = 0, i = t[0]; ++r < e;) i.n = n = t[r], n.p = i, i = n;
			i.n = n = t[0], n.p = i;
		}
	}
	function Br(t) {
		return ur(t[0]) <= nr ? t[0] : dr(t[0]) * ((ur(t[0]) + nr) % or - nr);
	}
	function Yr(t, e, n, r) {
		return function(i) {
			var o, s, a, u = e(i), l = Dr(), c = e(l), h = !1, f = {
				point: d,
				lineStart: p,
				lineEnd: y,
				polygonStart: function() {
					f.point = v, f.lineStart = m, f.lineEnd = _, s = [], o = [];
				},
				polygonEnd: function() {
					f.point = d, f.lineStart = p, f.lineEnd = y, s = tr(s);
					var t = function(t, e) {
						var n = Br(e), r = e[1], i = fr(r), o = [
							fr(n),
							-hr(n),
							0
						], s = 0, a = 0, u = new Qn();
						1 === i ? r = rr + er : -1 === i && (r = -rr - er);
						for (var l = 0, c = t.length; l < c; ++l) if (f = (h = t[l]).length) for (var h, f, d = h[f - 1], g = Br(d), p = d[1] / 2 + ir, y = fr(p), v = hr(p), m = 0; m < f; ++m, g = x, y = w, v = b, d = _) {
							var _ = h[m], x = Br(_), E = _[1] / 2 + ir, w = fr(E), b = hr(E), k = x - g, I = k >= 0 ? 1 : -1, N = I * k, M = N > nr, S = y * w;
							if (u.add(cr(S * I * fr(N), v * b + S * hr(N))), s += M ? k + I * or : k, M ^ g >= n ^ x >= n) {
								var L = Nr(kr(d), kr(_));
								Lr(L);
								var P = Nr(o, L);
								Lr(P);
								var O = (M ^ k >= 0 ? -1 : 1) * yr(P[2]);
								(r > O || r === O && (L[0] || L[1])) && (a += M ^ k >= 0 ? 1 : -1);
							}
						}
						return (s < -1e-6 || s < 1e-6 && u < -1e-12) ^ 1 & a;
					}(o, r);
					s.length ? (h || (i.polygonStart(), h = !0), qr(s, Xr, t, n, i)) : t && (h || (i.polygonStart(), h = !0), i.lineStart(), n(null, null, 1, i), i.lineEnd()), h && (i.polygonEnd(), h = !1), s = o = null;
				},
				sphere: function() {
					i.polygonStart(), i.lineStart(), n(null, null, 1, i), i.lineEnd(), i.polygonEnd();
				}
			};
			function d(e, n) {
				t(e, n) && i.point(e, n);
			}
			function g(t, e) {
				u.point(t, e);
			}
			function p() {
				f.point = g, u.lineStart();
			}
			function y() {
				f.point = d, u.lineEnd();
			}
			function v(t, e) {
				a.push([t, e]), c.point(t, e);
			}
			function m() {
				c.lineStart(), a = [];
			}
			function _() {
				v(a[0][0], a[0][1]), c.lineEnd();
				var t, e, n, r, u = c.clean(), f = l.result(), d = f.length;
				if (a.pop(), o.push(a), a = null, d) if (1 & u) {
					if ((e = (n = f[0]).length - 1) > 0) {
						for (h || (i.polygonStart(), h = !0), i.lineStart(), t = 0; t < e; ++t) i.point((r = n[t])[0], r[1]);
						i.lineEnd();
					}
				} else d > 1 && 2 & u && f.push(f.pop().concat(f.shift())), s.push(f.filter(jr));
			}
			return f;
		};
	}
	function jr(t) {
		return t.length > 1;
	}
	function Xr(t, e) {
		return ((t = t.x)[0] < 0 ? t[1] - rr - er : rr - t[1]) - ((e = e.x)[0] < 0 ? e[1] - rr - er : rr - e[1]);
	}
	Or.invert = Or;
	var Ur = Yr(function() {
		return !0;
	}, function(t) {
		var e, n = NaN, r = NaN, i = NaN;
		return {
			lineStart: function() {
				t.lineStart(), e = 1;
			},
			point: function(o, s) {
				var a = o > 0 ? nr : -nr, u = ur(o - n);
				ur(u - nr) < 1e-6 ? (t.point(n, r = (r + s) / 2 > 0 ? rr : -rr), t.point(i, r), t.lineEnd(), t.lineStart(), t.point(a, r), t.point(o, r), e = 0) : i !== a && u >= nr && (ur(n - i) < 1e-6 && (n -= i * er), ur(o - a) < 1e-6 && (o -= a * er), r = function(t, e, n, r) {
					var i, o, s = fr(t - n);
					return ur(s) > 1e-6 ? lr((fr(e) * (o = hr(r)) * fr(n) - fr(r) * (i = hr(e)) * fr(t)) / (i * o * s)) : (e + r) / 2;
				}(n, r, o, s), t.point(i, r), t.lineEnd(), t.lineStart(), t.point(a, r), e = 0), t.point(n = o, r = s), i = a;
			},
			lineEnd: function() {
				t.lineEnd(), n = r = NaN;
			},
			clean: function() {
				return 2 - e;
			}
		};
	}, function(t, e, n, r) {
		var i;
		if (null == t) i = n * rr, r.point(-nr, i), r.point(0, i), r.point(nr, i), r.point(nr, 0), r.point(nr, -i), r.point(0, -i), r.point(-nr, -i), r.point(-nr, 0), r.point(-nr, i);
		else if (ur(t[0] - e[0]) > 1e-6) {
			var o = t[0] < e[0] ? nr : -nr;
			i = n * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
		} else r.point(e[0], e[1]);
	}, [-nr, -rr]);
	var Vr = 1e9, Hr = -Vr;
	var Zr = (t) => t, Wr = 1 / 0, $r = Wr, Jr = -Wr, Kr = Jr, Qr = {
		point: function(t, e) {
			t < Wr && (Wr = t), t > Jr && (Jr = t), e < $r && ($r = e), e > Kr && (Kr = e);
		},
		lineStart: vr,
		lineEnd: vr,
		polygonStart: vr,
		polygonEnd: vr,
		result: function() {
			var t = [[Wr, $r], [Jr, Kr]];
			return Jr = Kr = -($r = Wr = 1 / 0), t;
		}
	};
	function ti(t) {
		return function(e) {
			var n = new ei();
			for (var r in t) n[r] = t[r];
			return n.stream = e, n;
		};
	}
	function ei() {}
	function ni(t, e, n) {
		var r = t.clipExtent && t.clipExtent();
		return t.scale(150).translate([0, 0]), null != r && t.clipExtent(null), function(t, e) {
			t && _r.hasOwnProperty(t.type) ? _r[t.type](t, e) : mr(t, e);
		}(n, t.stream(Qr)), e(Qr.result()), null != r && t.clipExtent(r), t;
	}
	function ri(t, e, n) {
		return ni(t, function(n) {
			var r = e[1][0] - e[0][0], i = e[1][1] - e[0][1], o = Math.min(r / (n[1][0] - n[0][0]), i / (n[1][1] - n[0][1])), s = +e[0][0] + (r - o * (n[1][0] + n[0][0])) / 2, a = +e[0][1] + (i - o * (n[1][1] + n[0][1])) / 2;
			t.scale(150 * o).translate([s, a]);
		}, n);
	}
	ei.prototype = {
		constructor: ei,
		point: function(t, e) {
			this.stream.point(t, e);
		},
		sphere: function() {
			this.stream.sphere();
		},
		lineStart: function() {
			this.stream.lineStart();
		},
		lineEnd: function() {
			this.stream.lineEnd();
		},
		polygonStart: function() {
			this.stream.polygonStart();
		},
		polygonEnd: function() {
			this.stream.polygonEnd();
		}
	};
	var ii = hr(30 * ar);
	function oi(t, e) {
		return +e ? function(t, e) {
			function n(r, i, o, s, a, u, l, c, h, f, d, g, p, y) {
				var v = l - r, m = c - i, _ = v * v + m * m;
				if (_ > 4 * e && p--) {
					var x = s + f, E = a + d, w = u + g, b = gr(x * x + E * E + w * w), k = yr(w /= b), I = ur(ur(w) - 1) < 1e-6 || ur(o - h) < 1e-6 ? (o + h) / 2 : cr(E, x), N = t(I, k), M = N[0], S = N[1], L = M - r, P = S - i, O = m * L - v * P;
					(O * O / _ > e || ur((v * L + m * P) / _ - .5) > .3 || s * f + a * d + u * g < ii) && (n(r, i, o, s, a, u, M, S, I, x /= b, E /= b, w, p, y), y.point(M, S), n(M, S, I, x, E, w, l, c, h, f, d, g, p, y));
				}
			}
			return function(e) {
				var r, i, o, s, a, u, l, c, h, f, d, g, p = {
					point: y,
					lineStart: v,
					lineEnd: _,
					polygonStart: function() {
						e.polygonStart(), p.lineStart = x;
					},
					polygonEnd: function() {
						e.polygonEnd(), p.lineStart = v;
					}
				};
				function y(n, r) {
					n = t(n, r), e.point(n[0], n[1]);
				}
				function v() {
					c = NaN, p.point = m, e.lineStart();
				}
				function m(r, i) {
					var o = kr([r, i]), s = t(r, i);
					n(c, h, l, f, d, g, c = s[0], h = s[1], l = r, f = o[0], d = o[1], g = o[2], 16, e), e.point(c, h);
				}
				function _() {
					p.point = y, e.lineEnd();
				}
				function x() {
					v(), p.point = E, p.lineEnd = w;
				}
				function E(t, e) {
					m(r = t, e), i = c, o = h, s = f, a = d, u = g, p.point = m;
				}
				function w() {
					n(c, h, l, f, d, g, i, o, r, s, a, u, 16, e), p.lineEnd = _, _();
				}
				return p;
			};
		}(t, e) : function(t) {
			return ti({ point: function(e, n) {
				e = t(e, n), this.stream.point(e[0], e[1]);
			} });
		}(t);
	}
	var si = ti({ point: function(t, e) {
		this.stream.point(t * ar, e * ar);
	} });
	function ai(t, e, n, r, i, o) {
		if (!o) return function(t, e, n, r, i) {
			function o(o, s) {
				return [e + t * (o *= r), n - t * (s *= i)];
			}
			return o.invert = function(o, s) {
				return [(o - e) / t * r, (n - s) / t * i];
			}, o;
		}(t, e, n, r, i);
		var s = hr(o), a = fr(o), u = s * t, l = a * t, c = s / t, h = a / t, f = (a * n - s * e) / t, d = (a * e + s * n) / t;
		function g(t, o) {
			return [u * (t *= r) - l * (o *= i) + e, n - l * t - u * o];
		}
		return g.invert = function(t, e) {
			return [r * (c * t - h * e + f), i * (d - h * t - c * e)];
		}, g;
	}
	function ui(t) {
		return function(t) {
			var e, n, r, i, o, s, a, u, l, c, h = 150, f = 480, d = 250, g = 0, p = 0, y = 0, v = 0, m = 0, _ = 0, x = 1, E = 1, w = null, b = Ur, k = null, I = Zr, N = .5;
			function M(t) {
				return u(t[0] * ar, t[1] * ar);
			}
			function S(t) {
				return (t = u.invert(t[0], t[1])) && [t[0] * sr, t[1] * sr];
			}
			function L() {
				var t = ai(h, 0, 0, x, E, _).apply(null, e(g, p)), r = ai(h, f - t[0], d - t[1], x, E, _);
				return n = function(t, e, n) {
					return (t %= or) ? e || n ? Pr(Cr(t), Rr(e, n)) : Cr(t) : e || n ? Rr(e, n) : Or;
				}(y, v, m), a = Pr(e, r), u = Pr(n, a), s = oi(a, N), P();
			}
			function P() {
				return l = c = null, M;
			}
			return M.stream = function(t) {
				return l && c === t ? l : l = si(function(t) {
					return ti({ point: function(e, n) {
						var r = t(e, n);
						return this.stream.point(r[0], r[1]);
					} });
				}(n)(b(s(I(c = t)))));
			}, M.preclip = function(t) {
				return arguments.length ? (b = t, w = void 0, P()) : b;
			}, M.postclip = function(t) {
				return arguments.length ? (I = t, k = r = i = o = null, P()) : I;
			}, M.clipAngle = function(t) {
				return arguments.length ? (b = +t ? function(t) {
					var e = hr(t), n = 6 * ar, r = e > 0, i = ur(e) > er;
					function o(t, n) {
						return hr(t) * hr(n) > e;
					}
					function s(t, n, r) {
						var i = [
							1,
							0,
							0
						], o = Nr(kr(t), kr(n)), s = Ir(o, o), a = o[0], u = s - a * a;
						if (!u) return !r && t;
						var l = e * s / u, c = -e * a / u, h = Nr(i, o), f = Sr(i, l);
						Mr(f, Sr(o, c));
						var d = h, g = Ir(f, d), p = Ir(d, d), y = g * g - p * (Ir(f, f) - 1);
						if (!(y < 0)) {
							var v = gr(y), m = Sr(d, (-g - v) / p);
							if (Mr(m, f), m = br(m), !r) return m;
							var _, x = t[0], E = n[0], w = t[1], b = n[1];
							E < x && (_ = x, x = E, E = _);
							var k = E - x, I = ur(k - nr) < er;
							if (!I && b < w && (_ = w, w = b, b = _), I || k < 1e-6 ? I ? w + b > 0 ^ m[1] < (ur(m[0] - x) < 1e-6 ? w : b) : w <= m[1] && m[1] <= b : k > nr ^ (x <= m[0] && m[0] <= E)) {
								var N = Sr(d, (-g + v) / p);
								return Mr(N, f), [m, br(N)];
							}
						}
					}
					function a(e, n) {
						var i = r ? t : nr - t, o = 0;
						return e < -i ? o |= 1 : e > i && (o |= 2), n < -i ? o |= 4 : n > i && (o |= 8), o;
					}
					return Yr(o, function(t) {
						var e, n, u, l, c;
						return {
							lineStart: function() {
								l = u = !1, c = 1;
							},
							point: function(h, f) {
								var d, g = [h, f], p = o(h, f), y = r ? p ? 0 : a(h, f) : p ? a(h + (h < 0 ? nr : -nr), f) : 0;
								if (!e && (l = u = p) && t.lineStart(), p !== u && (!(d = s(e, g)) || Fr(e, d) || Fr(g, d)) && (g[2] = 1), p !== u) c = 0, p ? (t.lineStart(), d = s(g, e), t.point(d[0], d[1])) : (d = s(e, g), t.point(d[0], d[1], 2), t.lineEnd()), e = d;
								else if (i && e && r ^ p) {
									var v;
									y & n || !(v = s(g, e, !0)) || (c = 0, r ? (t.lineStart(), t.point(v[0][0], v[0][1]), t.point(v[1][0], v[1][1]), t.lineEnd()) : (t.point(v[1][0], v[1][1]), t.lineEnd(), t.lineStart(), t.point(v[0][0], v[0][1], 3)));
								}
								!p || e && Fr(e, g) || t.point(g[0], g[1]), e = g, u = p, n = y;
							},
							lineEnd: function() {
								u && t.lineEnd(), e = null;
							},
							clean: function() {
								return c | (l && u) << 1;
							}
						};
					}, function(e, r, i, o) {
						(function(t, e, n, r, i, o) {
							if (n) {
								var s = hr(e), a = fr(e), u = r * n;
								null == i ? (i = e + r * or, o = e - u / 2) : (i = Ar(s, i), o = Ar(s, o), (r > 0 ? i < o : i > o) && (i += r * or));
								for (var l, c = i; r > 0 ? c > o : c < o; c -= u) l = br([
									s,
									-a * hr(c),
									-a * fr(c)
								]), t.point(l[0], l[1]);
							}
						})(o, t, n, i, e, r);
					}, r ? [0, -t] : [-nr, t - nr]);
				}(w = t * ar) : (w = null, Ur), P()) : w * sr;
			}, M.clipExtent = function(t) {
				return arguments.length ? (I = null == t ? (k = r = i = o = null, Zr) : function(t, e, n, r) {
					function i(i, o) {
						return t <= i && i <= n && e <= o && o <= r;
					}
					function o(i, o, a, l) {
						var c = 0, h = 0;
						if (null == i || (c = s(i, a)) !== (h = s(o, a)) || u(i, o) < 0 ^ a > 0) do
							l.point(0 === c || 3 === c ? t : n, c > 1 ? r : e);
						while ((c = (c + a + 4) % 4) !== h);
						else l.point(o[0], o[1]);
					}
					function s(r, i) {
						return ur(r[0] - t) < 1e-6 ? i > 0 ? 0 : 3 : ur(r[0] - n) < 1e-6 ? i > 0 ? 2 : 1 : ur(r[1] - e) < 1e-6 ? i > 0 ? 1 : 0 : i > 0 ? 3 : 2;
					}
					function a(t, e) {
						return u(t.x, e.x);
					}
					function u(t, e) {
						var n = s(t, 1), r = s(e, 1);
						return n !== r ? n - r : 0 === n ? e[1] - t[1] : 1 === n ? t[0] - e[0] : 2 === n ? t[1] - e[1] : e[0] - t[0];
					}
					return function(s) {
						var u, l, c, h, f, d, g, p, y, v, m, _ = s, x = Dr(), E = {
							point: w,
							lineStart: function() {
								E.point = b, l && l.push(c = []), v = !0, y = !1, g = p = NaN;
							},
							lineEnd: function() {
								u && (b(h, f), d && y && x.rejoin(), u.push(x.result())), E.point = w, y && _.lineEnd();
							},
							polygonStart: function() {
								_ = x, u = [], l = [], m = !0;
							},
							polygonEnd: function() {
								var e = function() {
									for (var e = 0, n = 0, i = l.length; n < i; ++n) for (var o, s, a = l[n], u = 1, c = a.length, h = a[0], f = h[0], d = h[1]; u < c; ++u) o = f, s = d, f = (h = a[u])[0], d = h[1], s <= r ? d > r && (f - o) * (r - s) > (d - s) * (t - o) && ++e : d <= r && (f - o) * (r - s) < (d - s) * (t - o) && --e;
									return e;
								}(), n = m && e, i = (u = tr(u)).length;
								(n || i) && (s.polygonStart(), n && (s.lineStart(), o(null, null, 1, s), s.lineEnd()), i && qr(u, a, e, o, s), s.polygonEnd()), _ = s, u = l = c = null;
							}
						};
						function w(t, e) {
							i(t, e) && _.point(t, e);
						}
						function b(o, s) {
							var a = i(o, s);
							if (l && c.push([o, s]), v) h = o, f = s, d = a, v = !1, a && (_.lineStart(), _.point(o, s));
							else if (a && y) _.point(o, s);
							else {
								var u = [g = Math.max(Hr, Math.min(Vr, g)), p = Math.max(Hr, Math.min(Vr, p))], x = [o = Math.max(Hr, Math.min(Vr, o)), s = Math.max(Hr, Math.min(Vr, s))];
								!function(t, e, n, r, i, o) {
									var s = t[0], a = t[1], u = 0, l = 1, c = e[0] - s, h = e[1] - a, f = n - s;
									if (c || !(f > 0)) {
										if (f /= c, c < 0) {
											if (f < u) return;
											f < l && (l = f);
										} else if (c > 0) {
											if (f > l) return;
											f > u && (u = f);
										}
										if (f = i - s, c || !(f < 0)) {
											if (f /= c, c < 0) {
												if (f > l) return;
												f > u && (u = f);
											} else if (c > 0) {
												if (f < u) return;
												f < l && (l = f);
											}
											if (f = r - a, h || !(f > 0)) {
												if (f /= h, h < 0) {
													if (f < u) return;
													f < l && (l = f);
												} else if (h > 0) {
													if (f > l) return;
													f > u && (u = f);
												}
												if (f = o - a, h || !(f < 0)) {
													if (f /= h, h < 0) {
														if (f > l) return;
														f > u && (u = f);
													} else if (h > 0) {
														if (f < u) return;
														f < l && (l = f);
													}
													return u > 0 && (t[0] = s + u * c, t[1] = a + u * h), l < 1 && (e[0] = s + l * c, e[1] = a + l * h), !0;
												}
											}
										}
									}
								}(u, x, t, e, n, r) ? a && (_.lineStart(), _.point(o, s), m = !1) : (y || (_.lineStart(), _.point(u[0], u[1])), _.point(x[0], x[1]), a || _.lineEnd(), m = !1);
							}
							g = o, p = s, y = a;
						}
						return E;
					};
				}(k = +t[0][0], r = +t[0][1], i = +t[1][0], o = +t[1][1]), P()) : null == k ? null : [[k, r], [i, o]];
			}, M.scale = function(t) {
				return arguments.length ? (h = +t, L()) : h;
			}, M.translate = function(t) {
				return arguments.length ? (f = +t[0], d = +t[1], L()) : [f, d];
			}, M.center = function(t) {
				return arguments.length ? (g = t[0] % 360 * ar, p = t[1] % 360 * ar, L()) : [g * sr, p * sr];
			}, M.rotate = function(t) {
				return arguments.length ? (y = t[0] % 360 * ar, v = t[1] % 360 * ar, m = t.length > 2 ? t[2] % 360 * ar : 0, L()) : [
					y * sr,
					v * sr,
					m * sr
				];
			}, M.angle = function(t) {
				return arguments.length ? (_ = t % 360 * ar, L()) : _ * sr;
			}, M.reflectX = function(t) {
				return arguments.length ? (x = t ? -1 : 1, L()) : x < 0;
			}, M.reflectY = function(t) {
				return arguments.length ? (E = t ? -1 : 1, L()) : E < 0;
			}, M.precision = function(t) {
				return arguments.length ? (s = oi(a, N = t * t), P()) : gr(N);
			}, M.fitExtent = function(t, e) {
				return ri(M, t, e);
			}, M.fitSize = function(t, e) {
				return function(t, e, n) {
					return ri(t, [[0, 0], e], n);
				}(M, t, e);
			}, M.fitWidth = function(t, e) {
				return function(t, e, n) {
					return ni(t, function(n) {
						var r = +e, i = r / (n[1][0] - n[0][0]), o = (r - i * (n[1][0] + n[0][0])) / 2, s = -i * n[0][1];
						t.scale(150 * i).translate([o, s]);
					}, n);
				}(M, t, e);
			}, M.fitHeight = function(t, e) {
				return function(t, e, n) {
					return ni(t, function(n) {
						var r = +e, i = r / (n[1][1] - n[0][1]), o = -i * n[0][0], s = (r - i * (n[1][1] + n[0][1])) / 2;
						t.scale(150 * i).translate([o, s]);
					}, n);
				}(M, t, e);
			}, function() {
				return e = t.apply(this, arguments), M.invert = e.invert && S, L();
			};
		}(function() {
			return t;
		})();
	}
	var li = function(t, e) {
		var n, r = hr(t), i = hr(e), o = (n = pr(n = r * i)) && n / fr(n);
		return o === 1 / 0 ? [2, 0] : [o * i * fr(t), o * fr(e)];
	};
	function ci() {
		return ui(li).scale(79.4188).clipAngle(179.999);
	}
	li.invert = function(t, e) {
		var n = gr(t * t + e * e), r = n, i = fr(r), o = hr(r);
		return [cr(t * i, n * o), yr(n && e * i / n)];
	};
	var { BufferOp: fi, GeoJSONReader: di, GeoJSONWriter: gi } = l(Kn(), 1).default;
	function pi(t, e, n) {
		var r = (n = n || {}).units || "kilometers", i = n.steps || 8;
		if (!t) throw new Error("geojson is required");
		if ("object" != typeof n) throw new Error("options must be an object");
		if ("number" != typeof i) throw new Error("steps must be an number");
		if (void 0 === e) throw new Error("radius is required");
		if (i <= 0) throw new Error("steps must be greater than 0");
		var o = [];
		switch (t.type) {
			case "GeometryCollection": return ft(t, function(t) {
				var n = yi(t, e, r, i);
				n && o.push(n);
			}), w(o);
			case "FeatureCollection": return lt(t, function(t) {
				var n = yi(t, e, r, i);
				n && lt(n, function(t) {
					t && o.push(t);
				});
			}), w(o);
		}
		return yi(t, e, r, i);
	}
	function yi(t, e, n, r) {
		var i = t.properties || {}, o = "Feature" === t.type ? t.geometry : t;
		if ("GeometryCollection" === o.type) {
			var s = [];
			return ft(t, function(t) {
				var i = yi(t, e, n, r);
				i && s.push(i);
			}), w(s);
		}
		var a = function(t) {
			var e = Jn(t).geometry.coordinates, n = [-e[0], -e[1]];
			return ci().rotate(n).scale(h);
		}(o), u = {
			type: o.type,
			coordinates: mi(o.coordinates, a)
		}, l = new di().read(u), c = S(L(e, n), "meters"), f = fi.bufferOp(l, c, r);
		if (!vi((f = new gi().write(f)).coordinates)) return g({
			type: f.type,
			coordinates: _i(f.coordinates, a)
		}, i);
	}
	function vi(t) {
		return Array.isArray(t[0]) ? vi(t[0]) : isNaN(t[0]);
	}
	function mi(t, e) {
		return "object" != typeof t[0] ? e(t) : t.map(function(t) {
			return mi(t, e);
		});
	}
	function _i(t, e) {
		return "object" != typeof t[0] ? e.invert(t) : t.map(function(t) {
			return _i(t, e);
		});
	}
	function xi(t, e = {}) {
		let n = 0, r = 0, i = 0;
		return ft(t, function(t, o, s) {
			let a = e.weight ? null == s ? void 0 : s[e.weight] : void 0;
			if (a = null == a ? 1 : a, !F(a)) throw new Error("weight value must be a number for feature index " + o);
			a = Number(a), a > 0 && ot(t, function(t) {
				n += t[0] * a, r += t[1] * a, i += a;
			});
		}), y([n / i, r / i], e.properties, e);
	}
	function Ei(t, e = {}) {
		let n = 0, r = 0, i = 0;
		return ot(t, function(t) {
			n += t[0], r += t[1], i++;
		}, !0), y([n / i, r / i], e.properties);
	}
	function wi(t, e = {}) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		var n = e.counter || 10;
		if (!F(n)) throw new Error("counter must be a number");
		var r = e.weight, i = xi(t, { weight: e.weight }), o = w([]);
		lt(t, function(t) {
			var e;
			o.features.push(Ei(t, { properties: { weight: null == (e = t.properties) ? void 0 : e[r] } }));
		});
		const s = {
			tolerance: e.tolerance,
			medianCandidates: []
		};
		return bi(i.geometry.coordinates, [0, 0], o, s, n);
	}
	function bi(t, e, n, r, i) {
		var o = r.tolerance || .001, s = 0, a = 0, u = 0, l = 0;
		if (lt(n, function(e) {
			var n, r = null == (n = e.properties) ? void 0 : n.weight, i = null == r ? 1 : r;
			if (!F(i = Number(i))) throw new Error("weight value must be a number");
			if (i > 0) {
				l += 1;
				var o = i * Q(e, t);
				0 === o && (o = 1);
				var c = i / o;
				s += e.geometry.coordinates[0] * c, a += e.geometry.coordinates[1] * c, u += c;
			}
		}), l < 1) throw new Error("no features to measure");
		var c = s / u, h = a / u;
		return 1 === l || 0 === i || Math.abs(c - e[0]) < o && Math.abs(h - e[1]) < o ? y([c, h], { medianCandidates: r.medianCandidates }) : (r.medianCandidates.push([c, h]), bi([c, h], t, n, r, i - 1));
	}
	var ki = s((t, e) => {
		e.exports = function(t, e, n, r) {
			var i = t[0], o = t[1], s = !1;
			void 0 === n && (n = 0), void 0 === r && (r = e.length);
			for (var a = (r - n) / 2, u = 0, l = a - 1; u < a; l = u++) {
				var c = e[n + 2 * u + 0], h = e[n + 2 * u + 1], f = e[n + 2 * l + 0], d = e[n + 2 * l + 1];
				h > o != d > o && i < (f - c) * (o - h) / (d - h) + c && (s = !s);
			}
			return s;
		};
	}), Ii = s((t, e) => {
		e.exports = function(t, e, n, r) {
			var i = t[0], o = t[1], s = !1;
			void 0 === n && (n = 0), void 0 === r && (r = e.length);
			for (var a = r - n, u = 0, l = a - 1; u < a; l = u++) {
				var c = e[u + n][0], h = e[u + n][1], f = e[l + n][0], d = e[l + n][1];
				h > o != d > o && i < (f - c) * (o - h) / (d - h) + c && (s = !s);
			}
			return s;
		};
	}), Ni = s((t, e) => {
		var n = ki(), r = Ii();
		e.exports = function(t, e, i, o) {
			return e.length > 0 && Array.isArray(e[0]) ? r(t, e, i, o) : n(t, e, i, o);
		}, e.exports.nested = r, e.exports.flat = n;
	}), Mi = s((t, e, n) => {
		var r = n, i = function(t) {
			"use strict";
			const e = 134217729;
			function n(t, e, n, r, i) {
				let o, s, a, u, l = e[0], c = r[0], h = 0, f = 0;
				c > l == c > -l ? (o = l, l = e[++h]) : (o = c, c = r[++f]);
				let d = 0;
				if (h < t && f < n) for (c > l == c > -l ? (a = o - ((s = l + o) - l), l = e[++h]) : (a = o - ((s = c + o) - c), c = r[++f]), o = s, 0 !== a && (i[d++] = a); h < t && f < n;) c > l == c > -l ? (a = o - ((s = o + l) - (u = s - o)) + (l - u), l = e[++h]) : (a = o - ((s = o + c) - (u = s - o)) + (c - u), c = r[++f]), o = s, 0 !== a && (i[d++] = a);
				for (; h < t;) a = o - ((s = o + l) - (u = s - o)) + (l - u), l = e[++h], o = s, 0 !== a && (i[d++] = a);
				for (; f < n;) a = o - ((s = o + c) - (u = s - o)) + (c - u), c = r[++f], o = s, 0 !== a && (i[d++] = a);
				return 0 === o && 0 !== d || (i[d++] = o), d;
			}
			function r(t) {
				return new Float64Array(t);
			}
			const i = r(4), o = r(8), s = r(12), a = r(16), u = r(4);
			t.orient2d = function(t, r, l, c, h, f) {
				const d = (r - f) * (l - h), g = (t - h) * (c - f), p = d - g;
				if (0 === d || 0 === g || d > 0 != g > 0) return p;
				const y = Math.abs(d + g);
				return Math.abs(p) >= 33306690738754716e-32 * y ? p : -function(t, r, l, c, h, f, d) {
					let g, p, y, v, m, _, x, E, w, b, k, I, N, M, S, L, P, O;
					const T = t - h, C = l - h, R = r - f, A = c - f;
					m = (S = (E = T - (x = (_ = e * T) - (_ - T))) * (b = A - (w = (_ = e * A) - (_ - A))) - ((M = T * A) - x * w - E * w - x * b)) - (k = S - (P = (E = R - (x = (_ = e * R) - (_ - R))) * (b = C - (w = (_ = e * C) - (_ - C))) - ((L = R * C) - x * w - E * w - x * b))), i[0] = S - (k + m) + (m - P), m = (N = M - ((I = M + k) - (m = I - M)) + (k - m)) - (k = N - L), i[1] = N - (k + m) + (m - L), m = (O = I + k) - I, i[2] = I - (O - m) + (k - m), i[3] = O;
					let D = function(t, e) {
						let n = e[0];
						for (let r = 1; r < 4; r++) n += e[r];
						return n;
					}(0, i), F = 22204460492503146e-32 * d;
					if (D >= F || -D >= F) return D;
					if (g = t - (T + (m = t - T)) + (m - h), y = l - (C + (m = l - C)) + (m - h), p = r - (R + (m = r - R)) + (m - f), v = c - (A + (m = c - A)) + (m - f), 0 === g && 0 === p && 0 === y && 0 === v) return D;
					if (F = 11093356479670487e-47 * d + 33306690738754706e-32 * Math.abs(D), (D += T * v + A * g - (R * y + C * p)) >= F || -D >= F) return D;
					m = (S = (E = g - (x = (_ = e * g) - (_ - g))) * (b = A - (w = (_ = e * A) - (_ - A))) - ((M = g * A) - x * w - E * w - x * b)) - (k = S - (P = (E = p - (x = (_ = e * p) - (_ - p))) * (b = C - (w = (_ = e * C) - (_ - C))) - ((L = p * C) - x * w - E * w - x * b))), u[0] = S - (k + m) + (m - P), m = (N = M - ((I = M + k) - (m = I - M)) + (k - m)) - (k = N - L), u[1] = N - (k + m) + (m - L), m = (O = I + k) - I, u[2] = I - (O - m) + (k - m), u[3] = O;
					const z = n(4, i, 4, u, o);
					m = (S = (E = T - (x = (_ = e * T) - (_ - T))) * (b = v - (w = (_ = e * v) - (_ - v))) - ((M = T * v) - x * w - E * w - x * b)) - (k = S - (P = (E = R - (x = (_ = e * R) - (_ - R))) * (b = y - (w = (_ = e * y) - (_ - y))) - ((L = R * y) - x * w - E * w - x * b))), u[0] = S - (k + m) + (m - P), m = (N = M - ((I = M + k) - (m = I - M)) + (k - m)) - (k = N - L), u[1] = N - (k + m) + (m - L), m = (O = I + k) - I, u[2] = I - (O - m) + (k - m), u[3] = O;
					const q = n(z, o, 4, u, s);
					m = (S = (E = g - (x = (_ = e * g) - (_ - g))) * (b = v - (w = (_ = e * v) - (_ - v))) - ((M = g * v) - x * w - E * w - x * b)) - (k = S - (P = (E = p - (x = (_ = e * p) - (_ - p))) * (b = y - (w = (_ = e * y) - (_ - y))) - ((L = p * y) - x * w - E * w - x * b))), u[0] = S - (k + m) + (m - P), m = (N = M - ((I = M + k) - (m = I - M)) + (k - m)) - (k = N - L), u[1] = N - (k + m) + (m - L), m = (O = I + k) - I, u[2] = I - (O - m) + (k - m), u[3] = O;
					const G = n(q, s, 4, u, a);
					return a[G - 1];
				}(t, r, l, c, h, f, y);
			}, t.orient2dfast = function(t, e, n, r, i, o) {
				return (e - o) * (n - i) - (t - i) * (r - o);
			}, Object.defineProperty(t, "__esModule", { value: !0 });
		};
		"object" == typeof t && void 0 !== e ? i(t) : "function" == typeof define && define.amd ? define(["exports"], i) : i((r = r || self).predicates = {});
	}), Li = l(s((t, n) => {
		var r, i = Jt(), s = (ce(), r = oe, o.call(r, "module.exports") ? r["module.exports"] : u(e({}, "__esModule", { value: !0 }), r)), a = Ni(), l = Mi().orient2d;
		function c(t, e, n) {
			e = Math.max(0, void 0 === e ? 2 : e), n = n || 0;
			var r = function(t) {
				for (var e = t[0], n = t[0], r = t[0], i = t[0], o = 0; o < t.length; o++) {
					var s = t[o];
					s[0] < e[0] && (e = s), s[0] > r[0] && (r = s), s[1] < n[1] && (n = s), s[1] > i[1] && (i = s);
				}
				var u = [
					e,
					n,
					r,
					i
				], l = u.slice();
				for (o = 0; o < t.length; o++) a(t[o], u) || l.push(t[o]);
				return function(t) {
					t.sort(b);
					for (var e = [], n = 0; n < t.length; n++) {
						for (; e.length >= 2 && y(e[e.length - 2], e[e.length - 1], t[n]) <= 0;) e.pop();
						e.push(t[n]);
					}
					for (var r = [], i = t.length - 1; i >= 0; i--) {
						for (; r.length >= 2 && y(r[r.length - 2], r[r.length - 1], t[i]) <= 0;) r.pop();
						r.push(t[i]);
					}
					return r.pop(), e.pop(), e.concat(r);
				}(l);
			}(t), o = new i(16);
			o.toBBox = function(t) {
				return {
					minX: t[0],
					minY: t[1],
					maxX: t[0],
					maxY: t[1]
				};
			}, o.compareMinX = function(t, e) {
				return t[0] - e[0];
			}, o.compareMinY = function(t, e) {
				return t[1] - e[1];
			}, o.load(t);
			for (var s, u = [], l = 0; l < r.length; l++) {
				var c = r[l];
				o.remove(c), s = _(c, s), u.push(s);
			}
			var f = new i(16);
			for (l = 0; l < u.length; l++) f.insert(m(u[l]));
			for (var d = e * e, g = n * n; u.length;) {
				var p = u.shift(), v = p.p, E = p.next.p, w = x(v, E);
				if (!(w < g)) {
					var k = w / d;
					(c = h(o, p.prev.p, v, E, p.next.next.p, k, f)) && Math.min(x(c, v), x(c, E)) <= k && (u.push(p), u.push(_(c, p)), o.remove(c), f.remove(p), f.insert(m(p)), f.insert(m(p.next)));
				}
			}
			p = s;
			var I = [];
			do
				I.push(p.p), p = p.next;
			while (p !== s);
			return I.push(p.p), I;
		}
		function h(t, e, n, r, i, o, a) {
			for (var u = new s([], f), l = t.data; l;) {
				for (var c = 0; c < l.children.length; c++) {
					var h = l.children[c], g = l.leaf ? E(h, n, r) : d(n, r, h);
					g > o || u.push({
						node: h,
						dist: g
					});
				}
				for (; u.length && !u.peek().node.children;) {
					var y = u.pop(), v = y.node, m = E(v, e, n), _ = E(v, r, i);
					if (y.dist < m && y.dist < _ && p(n, v, a) && p(r, v, a)) return v;
				}
				(l = u.pop()) && (l = l.node);
			}
			return null;
		}
		function f(t, e) {
			return t.dist - e.dist;
		}
		function d(t, e, n) {
			if (g(t, n) || g(e, n)) return 0;
			var r = w(t[0], t[1], e[0], e[1], n.minX, n.minY, n.maxX, n.minY);
			if (0 === r) return 0;
			var i = w(t[0], t[1], e[0], e[1], n.minX, n.minY, n.minX, n.maxY);
			if (0 === i) return 0;
			var o = w(t[0], t[1], e[0], e[1], n.maxX, n.minY, n.maxX, n.maxY);
			if (0 === o) return 0;
			var s = w(t[0], t[1], e[0], e[1], n.minX, n.maxY, n.maxX, n.maxY);
			return 0 === s ? 0 : Math.min(r, i, o, s);
		}
		function g(t, e) {
			return t[0] >= e.minX && t[0] <= e.maxX && t[1] >= e.minY && t[1] <= e.maxY;
		}
		function p(t, e, n) {
			for (var r = Math.min(t[0], e[0]), i = Math.min(t[1], e[1]), o = Math.max(t[0], e[0]), s = Math.max(t[1], e[1]), a = n.search({
				minX: r,
				minY: i,
				maxX: o,
				maxY: s
			}), u = 0; u < a.length; u++) if (v(a[u].p, a[u].next.p, t, e)) return !1;
			return !0;
		}
		function y(t, e, n) {
			return l(t[0], t[1], e[0], e[1], n[0], n[1]);
		}
		function v(t, e, n, r) {
			return t !== r && e !== n && y(t, e, n) > 0 != y(t, e, r) > 0 && y(n, r, t) > 0 != y(n, r, e) > 0;
		}
		function m(t) {
			var e = t.p, n = t.next.p;
			return t.minX = Math.min(e[0], n[0]), t.minY = Math.min(e[1], n[1]), t.maxX = Math.max(e[0], n[0]), t.maxY = Math.max(e[1], n[1]), t;
		}
		function _(t, e) {
			var n = {
				p: t,
				prev: null,
				next: null,
				minX: 0,
				minY: 0,
				maxX: 0,
				maxY: 0
			};
			return e ? (n.next = e.next, n.prev = e, e.next.prev = n, e.next = n) : (n.prev = n, n.next = n), n;
		}
		function x(t, e) {
			var n = t[0] - e[0], r = t[1] - e[1];
			return n * n + r * r;
		}
		function E(t, e, n) {
			var r = e[0], i = e[1], o = n[0] - r, s = n[1] - i;
			if (0 !== o || 0 !== s) {
				var a = ((t[0] - r) * o + (t[1] - i) * s) / (o * o + s * s);
				a > 1 ? (r = n[0], i = n[1]) : a > 0 && (r += o * a, i += s * a);
			}
			return (o = t[0] - r) * o + (s = t[1] - i) * s;
		}
		function w(t, e, n, r, i, o, s, a) {
			var u, l, c, h, f = n - t, d = r - e, g = s - i, p = a - o, y = t - i, v = e - o, m = f * f + d * d, _ = f * g + d * p, x = g * g + p * p, E = f * y + d * v, w = g * y + p * v, b = m * x - _ * _, k = b, I = b;
			0 === b ? (l = 0, k = 1, h = w, I = x) : (h = m * w - _ * E, (l = _ * w - x * E) < 0 ? (l = 0, h = w, I = x) : l > k && (l = k, h = w + _, I = x)), h < 0 ? (h = 0, -E < 0 ? l = 0 : -E > m ? l = k : (l = -E, k = m)) : h > I && (h = I, -E + _ < 0 ? l = 0 : -E + _ > m ? l = k : (l = -E + _, k = m));
			var N = (1 - (c = 0 === h ? 0 : h / I)) * i + c * s - ((1 - (u = 0 === l ? 0 : l / k)) * t + u * n), M = (1 - c) * o + c * a - ((1 - u) * e + u * r);
			return N * N + M * M;
		}
		function b(t, e) {
			return t[0] === e[0] ? t[1] - e[1] : t[0] - e[0];
		}
		s.default && (s = s.default), n.exports = c, n.exports.default = c;
	})(), 1);
	function Pi(t, e = {}) {
		e.concavity = e.concavity || 1 / 0;
		const n = [];
		if (ot(t, (t) => {
			n.push([t[0], t[1]]);
		}), !n.length) return null;
		const r = (0, Li.default)(n, e.concavity);
		return r.length > 3 ? m([r], e.properties) : null;
	}
	function Oi(t, e = {}) {
		switch ($(t)) {
			case "Point": return y(j(t), e.properties);
			case "Polygon":
				var n = [];
				ot(t, function(t) {
					n.push(t);
				});
				var r, i, o, s, a, u, l, c, h = Ei(t, { properties: e.properties }), f = h.geometry.coordinates, d = 0, g = 0, p = 0, v = n.map(function(t) {
					return [t[0] - f[0], t[1] - f[1]];
				});
				for (r = 0; r < n.length - 1; r++) s = (i = v[r])[0], u = i[1], a = (o = v[r + 1])[0], p += c = s * (l = o[1]) - a * u, d += (s + a) * c, g += (u + l) * c;
				if (0 === p) return h;
				var m = 1 / (.5 * p * 6);
				return y([f[0] + m * d, f[1] + m * g], e.properties);
			default:
				var _ = Pi(t);
				return _ ? Oi(_, { properties: e.properties }) : Ei(t, { properties: e.properties });
		}
	}
	function Ti(t, e, n = {}) {
		const r = n.steps || 64, i = n.properties ? n.properties : !Array.isArray(t) && "Feature" === t.type && t.properties ? t.properties : {}, o = [];
		for (let s = 0; s < r; s++) o.push(K(t, e, -360 * s / r, n).geometry.coordinates);
		return o.push(o[0]), m([o], i);
	}
	function Ci(t) {
		if (!t) throw new Error("geojson is required");
		switch (t.type) {
			case "Feature": return Ri(t);
			case "FeatureCollection": return function(t) {
				const e = { type: "FeatureCollection" };
				return Object.keys(t).forEach((n) => {
					switch (n) {
						case "type":
						case "features": return;
						default: e[n] = t[n];
					}
				}), e.features = t.features.map((t) => Ri(t)), e;
			}(t);
			case "Point":
			case "LineString":
			case "Polygon":
			case "MultiPoint":
			case "MultiLineString":
			case "MultiPolygon":
			case "GeometryCollection": return Di(t);
			default: throw new Error("unknown GeoJSON type");
		}
	}
	function Ri(t) {
		const e = { type: "Feature" };
		return Object.keys(t).forEach((n) => {
			switch (n) {
				case "type":
				case "properties":
				case "geometry": return;
				default: e[n] = t[n];
			}
		}), e.properties = Ai(t.properties), null == t.geometry ? e.geometry = null : e.geometry = Di(t.geometry), e;
	}
	function Ai(t) {
		const e = {};
		return t ? (Object.keys(t).forEach((n) => {
			const r = t[n];
			"object" == typeof r ? null === r ? e[n] = null : Array.isArray(r) ? e[n] = r.map((t) => t) : e[n] = Ai(r) : e[n] = r;
		}), e) : e;
	}
	function Di(t) {
		const e = { type: t.type };
		return t.bbox && (e.bbox = t.bbox), "GeometryCollection" === t.type ? (e.geometries = t.geometries.map((t) => Di(t)), e) : (e.coordinates = Fi(t.coordinates), e);
	}
	function Fi(t) {
		const e = t;
		return "object" != typeof e[0] ? e.slice() : e.map((t) => Fi(t));
	}
	var zi = a({
		applyFilter: () => ji,
		clusterEach: () => Gi,
		clusterReduce: () => Bi,
		createBins: () => Yi,
		filterProperties: () => Ui,
		getCluster: () => qi,
		propertiesContainsFilter: () => Xi
	});
	function qi(t, e) {
		if (!t) throw new Error("geojson is required");
		if ("FeatureCollection" !== t.type) throw new Error("geojson must be a FeatureCollection");
		if (null == e) throw new Error("filter is required");
		var n = [];
		return lt(t, function(t) {
			ji(t.properties, e) && n.push(t);
		}), w(n);
	}
	function Gi(t, e, n) {
		if (!t) throw new Error("geojson is required");
		if ("FeatureCollection" !== t.type) throw new Error("geojson must be a FeatureCollection");
		if (null == e) throw new Error("property is required");
		for (var r = Yi(t, e), i = Object.keys(r), o = 0; o < i.length; o++) {
			for (var s = i[o], a = r[s], u = [], l = 0; l < a.length; l++) u.push(t.features[a[l]]);
			n(w(u), s, o);
		}
	}
	function Bi(t, e, n, r) {
		var i = r;
		return Gi(t, e, function(t, e, o) {
			i = 0 === o && void 0 === r ? t : n(i, t, e, o);
		}), i;
	}
	function Yi(t, e) {
		var n = {};
		return lt(t, function(t, r) {
			var i = t.properties || {};
			if (Object.prototype.hasOwnProperty.call(i, String(e))) {
				var o = i[e];
				Object.prototype.hasOwnProperty.call(n, o) ? n[o].push(r) : n[o] = [r];
			}
		}), n;
	}
	function ji(t, e) {
		if (void 0 === t) return !1;
		var n = typeof e;
		if ("number" === n || "string" === n) return Object.prototype.hasOwnProperty.call(t, e);
		if (Array.isArray(e)) {
			for (var r = 0; r < e.length; r++) if (!ji(t, e[r])) return !1;
			return !0;
		}
		return Xi(t, e);
	}
	function Xi(t, e) {
		for (var n = Object.keys(e), r = 0; r < n.length; r++) {
			var i = n[r];
			if (t[i] !== e[i]) return !1;
		}
		return !0;
	}
	function Ui(t, e) {
		if (!e) return {};
		if (!e.length) return {};
		for (var n = {}, r = 0; r < e.length; r++) {
			var i = e[r];
			Object.prototype.hasOwnProperty.call(t, i) && (n[i] = t[i]);
		}
		return n;
	}
	function Vi(t, e, n = {}) {
		!0 !== n.mutate && (t = Ci(t));
		const r = n.minPoints || 3, i = P(e, n.units);
		var o = new Kt.default(t.features.length), s = t.features.map((t) => !1), a = t.features.map((t) => !1), u = t.features.map((t) => !1), l = t.features.map((t) => -1);
		o.load(t.features.map((t, e) => {
			var [n, r] = t.geometry.coordinates;
			return {
				minX: n,
				minY: r,
				maxX: n,
				maxY: r,
				index: e
			};
		}));
		const c = (r) => {
			const s = t.features[r], [a, u] = s.geometry.coordinates, l = Math.max(u - i, -90), c = Math.min(u + i, 90), h = l < 0 && c > 0 ? i : Math.abs(l) < Math.abs(c) ? i / Math.cos(R(c)) : i / Math.cos(R(l)), f = {
				minX: Math.max(a - h, -360),
				minY: l,
				maxX: Math.min(a + h, 360),
				maxY: c
			};
			return o.search(f).filter((r) => {
				const i = r.index, o = t.features[i];
				return Q(s, o, { units: n.units }) <= e;
			});
		};
		var h = 0;
		return t.features.forEach((t, e) => {
			if (s[e]) return;
			const n = c(e);
			if (n.length >= r) {
				const t = h;
				h++, s[e] = !0, ((t, e) => {
					for (var n = 0; n < e.length; n++) {
						const i = e[n].index;
						if (!s[i]) {
							s[i] = !0;
							const t = c(i);
							t.length >= r && e.push(...t);
						}
						a[i] || (a[i] = !0, l[i] = t);
					}
				})(t, n);
			} else u[e] = !0;
		}), t.features.forEach((e, n) => {
			var r = t.features[n];
			r.properties || (r.properties = {}), l[n] >= 0 ? (r.properties.dbscan = u[n] ? "edge" : "core", r.properties.cluster = l[n]) : r.properties.dbscan = "noise";
		}), t;
	}
	var Hi = s((t, e) => {
		e.exports = {
			eudist: function(t, e, n) {
				for (var r = t.length, i = 0, o = 0; o < r; o++) {
					var s = (t[o] || 0) - (e[o] || 0);
					i += s * s;
				}
				return n ? Math.sqrt(i) : i;
			},
			mandist: function(t, e, n) {
				for (var r = t.length, i = 0, o = 0; o < r; o++) i += Math.abs((t[o] || 0) - (e[o] || 0));
				return n ? Math.sqrt(i) : i;
			},
			dist: function(t, e, n) {
				var r = Math.abs(t - e);
				return n ? r : r * r;
			}
		};
	}), Zi = s((t, e) => {
		var n = Hi(), r = n.eudist, i = n.dist;
		e.exports = {
			kmrand: function(t, e) {
				for (var n = {}, r = [], i = e << 2, o = t.length, s = t[0].length > 0; r.length < e && i-- > 0;) {
					var a = t[Math.floor(Math.random() * o)], u = s ? a.join("_") : "" + a;
					n[u] || (n[u] = !0, r.push(a));
				}
				if (r.length < e) throw new Error("Error initializating clusters");
				return r;
			},
			kmpp: function(t, e) {
				var n = t[0].length ? r : i, o = [], s = t.length, a = t[0].length > 0, u = t[Math.floor(Math.random() * s)];
				for (a && u.join("_"), o.push(u); o.length < e;) {
					for (var l = [], c = o.length, h = 0, f = [], d = 0; d < s; d++) {
						for (var g = 1 / 0, p = 0; p < c; p++) {
							var y = n(t[d], o[p]);
							y <= g && (g = y);
						}
						l[d] = g;
					}
					for (var v = 0; v < s; v++) h += l[v];
					for (var m = 0; m < s; m++) f[m] = {
						i: m,
						v: t[m],
						pr: l[m] / h,
						cs: 0
					};
					f.sort(function(t, e) {
						return t.pr - e.pr;
					}), f[0].cs = f[0].pr;
					for (var _ = 1; _ < s; _++) f[_].cs = f[_ - 1].cs + f[_].pr;
					for (var x = Math.random(), E = 0; E < s - 1 && f[E++].cs < x;);
					o.push(f[E - 1].v);
				}
				return o;
			}
		};
	}), $i = l(s((t, e) => {
		var n = Hi(), r = Zi(), i = n.eudist;
		n.mandist, n.dist;
		var o = r.kmrand, s = r.kmpp;
		function a(t, e, n) {
			n = n || [];
			for (var r = 0; r < t; r++) n[r] = e;
			return n;
		}
		e.exports = function(t, e, n, r) {
			var u = [], l = [], c = [], h = [], f = !1, d = r || 1e4, g = t.length, p = t[0].length, y = p > 0, v = [];
			if (n) u = "kmrand" == n ? o(t, e) : "kmpp" == n ? s(t, e) : n;
			else for (var m = {}; u.length < e;) {
				var _ = Math.floor(Math.random() * g);
				m[_] || (m[_] = !0, u.push(t[_]));
			}
			do {
				a(e, 0, v);
				for (var x = 0; x < g; x++) {
					for (var E = 1 / 0, w = 0, b = 0; b < e; b++) (h = y ? i(t[x], u[b]) : Math.abs(t[x] - u[b])) <= E && (E = h, w = b);
					c[x] = w, v[w]++;
				}
				for (var k = [], I = (l = [], 0); I < e; I++) k[I] = y ? a(p, 0, k[I]) : 0, l[I] = u[I];
				if (y) {
					for (var N = 0; N < e; N++) u[N] = [];
					for (var M = 0; M < g; M++) for (var S = k[c[M]], L = t[M], P = 0; P < p; P++) S[P] += L[P];
					f = !0;
					for (var O = 0; O < e; O++) {
						for (var T = u[O], C = k[O], R = l[O], A = v[O], D = 0; D < p; D++) T[D] = C[D] / A || 0;
						if (f) {
							for (var F = 0; F < p; F++) if (R[F] != T[F]) {
								f = !1;
								break;
							}
						}
					}
				} else {
					for (var z = 0; z < g; z++) k[c[z]] += t[z];
					for (var q = 0; q < e; q++) u[q] = k[q] / v[q] || 0;
					f = !0;
					for (var G = 0; G < e; G++) if (l[G] != u[G]) {
						f = !1;
						break;
					}
				}
				f = f || --d <= 0;
			} while (!f);
			return {
				it: 1e4 - d,
				k: e,
				idxs: c,
				centroids: u
			};
		};
	})(), 1);
	function Ji(t, e = {}) {
		var n = t.features.length;
		e.numberOfClusters = e.numberOfClusters || Math.round(Math.sqrt(n / 2)), e.numberOfClusters > n && (e.numberOfClusters = n), !0 !== e.mutate && (t = Ci(t));
		var r = ht(t), i = r.slice(0, e.numberOfClusters), o = (0, $i.default)(r, e.numberOfClusters, i), s = {};
		return o.centroids.forEach(function(t, e) {
			s[e] = t;
		}), lt(t, function(t, e) {
			var n = o.idxs[e];
			t.properties.cluster = n, t.properties.centroid = s[n];
		}), t;
	}
	function Ki(t, e, n, r) {
		var i = new Kt.default(6), o = e.features.map(function(t) {
			var e;
			return {
				minX: t.geometry.coordinates[0],
				minY: t.geometry.coordinates[1],
				maxX: t.geometry.coordinates[0],
				maxY: t.geometry.coordinates[1],
				property: null == (e = t.properties) ? void 0 : e[n]
			};
		});
		return i.load(o), t.features.forEach(function(t) {
			t.properties || (t.properties = {});
			var e = Mt(t), n = i.search({
				minX: e[0],
				minY: e[1],
				maxX: e[2],
				maxY: e[3]
			}), o = [];
			n.forEach(function(e) {
				Zt([e.minX, e.minY], t) && o.push(e.property);
			}), t.properties[r] = o;
		}), t;
	}
	function Qi(t) {
		var e = {
			MultiPoint: {
				coordinates: [],
				properties: []
			},
			MultiLineString: {
				coordinates: [],
				properties: []
			},
			MultiPolygon: {
				coordinates: [],
				properties: []
			}
		};
		return lt(t, (t) => {
			var n;
			switch (null == (n = t.geometry) ? void 0 : n.type) {
				case "Point":
					e.MultiPoint.coordinates.push(t.geometry.coordinates), e.MultiPoint.properties.push(t.properties);
					break;
				case "MultiPoint":
					e.MultiPoint.coordinates.push(...t.geometry.coordinates), e.MultiPoint.properties.push(t.properties);
					break;
				case "LineString":
					e.MultiLineString.coordinates.push(t.geometry.coordinates), e.MultiLineString.properties.push(t.properties);
					break;
				case "MultiLineString":
					e.MultiLineString.coordinates.push(...t.geometry.coordinates), e.MultiLineString.properties.push(t.properties);
					break;
				case "Polygon":
					e.MultiPolygon.coordinates.push(t.geometry.coordinates), e.MultiPolygon.properties.push(t.properties);
					break;
				case "MultiPolygon": e.MultiPolygon.coordinates.push(...t.geometry.coordinates), e.MultiPolygon.properties.push(t.properties);
			}
		}), w(Object.keys(e).filter(function(t) {
			return e[t].coordinates.length;
		}).sort().map(function(t) {
			return g({
				type: t,
				coordinates: e[t].coordinates
			}, { collectedProperties: e[t].properties });
		}));
	}
	function to(t, e) {
		let n = !1;
		return w(function(t) {
			if (t.length < 3) return [];
			t.sort(no);
			let e = t.length - 1;
			const n = t[e].x, r = t[0].x;
			let i = t[e].y, o = i;
			let s, a, u, l, c, h;
			for (; e--;) t[e].y < i && (i = t[e].y), t[e].y > o && (o = t[e].y);
			let f = r - n, d = o - i;
			const g = f > d ? f : d, p = .5 * (r + n), y = .5 * (o + i), v = [new eo({
				__sentinel: !0,
				x: p - 20 * g,
				y: y - g
			}, {
				__sentinel: !0,
				x: p,
				y: y + 20 * g
			}, {
				__sentinel: !0,
				x: p + 20 * g,
				y: y - g
			})], m = [], _ = [];
			let x;
			for (e = t.length; e--;) {
				for (_.length = 0, x = v.length; x--;) f = t[e].x - v[x].x, f > 0 && f * f > v[x].r ? (m.push(v[x]), v.splice(x, 1)) : (d = t[e].y - v[x].y, f * f + d * d > v[x].r || (_.push(v[x].a, v[x].b, v[x].b, v[x].c, v[x].c, v[x].a), v.splice(x, 1)));
				for (ro(_), x = _.length; x;) a = _[--x], s = _[--x], u = t[e], l = a.x - s.x, c = a.y - s.y, h = 2 * (l * (u.y - a.y) - c * (u.x - a.x)), Math.abs(h) > 1e-12 && v.push(new eo(s, a, u));
			}
			for (Array.prototype.push.apply(m, v), e = m.length; e--;) (m[e].a.__sentinel || m[e].b.__sentinel || m[e].c.__sentinel) && m.splice(e, 1);
			return m;
		}(t.features.map((t) => {
			const r = {
				x: t.geometry.coordinates[0],
				y: t.geometry.coordinates[1]
			};
			return e ? r.z = t.properties[e] : 3 === t.geometry.coordinates.length && (n = !0, r.z = t.geometry.coordinates[2]), r;
		})).map((t) => {
			const e = [t.a.x, t.a.y], r = [t.b.x, t.b.y], i = [t.c.x, t.c.y];
			let o = {};
			return n ? (e.push(t.a.z), r.push(t.b.z), i.push(t.c.z)) : o = {
				a: t.a.z,
				b: t.b.z,
				c: t.c.z
			}, m([[
				e,
				r,
				i,
				e
			]], o);
		}));
	}
	var eo = class {
		constructor(t, e, n) {
			this.a = t, this.b = e, this.c = n;
			const r = e.x - t.x, i = e.y - t.y, o = n.x - t.x, s = n.y - t.y, a = r * (t.x + e.x) + i * (t.y + e.y), u = o * (t.x + n.x) + s * (t.y + n.y), l = 2 * (r * (n.y - e.y) - i * (n.x - e.x));
			let c, h;
			this.x = (s * a - i * u) / l, this.y = (r * u - o * a) / l, c = this.x - t.x, h = this.y - t.y, this.r = c * c + h * h;
		}
	};
	function no(t, e) {
		return e.x - t.x;
	}
	function ro(t) {
		let e, n, r, i, o, s = t.length;
		t: for (; s;) for (n = t[--s], e = t[--s], r = s; r;) if (o = t[--r], i = t[--r], e === i && n === o || e === o && n === i) {
			t.splice(s, 2), t.splice(r, 2), s -= 2;
			continue t;
		}
	}
	function io(t) {
		return t;
	}
	function oo(t, e) {
		var n = function(t) {
			if (null == t) return io;
			var e, n, r = t.scale[0], i = t.scale[1], o = t.translate[0], s = t.translate[1];
			return function(t, a) {
				a || (e = n = 0);
				var u = 2, l = t.length, c = new Array(l);
				for (c[0] = (e += t[0]) * r + o, c[1] = (n += t[1]) * i + s; u < l;) c[u] = t[u], ++u;
				return c;
			};
		}(t.transform), r = t.arcs;
		function i(t, e) {
			e.length && e.pop();
			for (var i = r[t < 0 ? ~t : t], o = 0, s = i.length; o < s; ++o) e.push(n(i[o], o));
			t < 0 && function(t, e) {
				for (var n, r = t.length, i = r - e; i < --r;) n = t[i], t[i++] = t[r], t[r] = n;
			}(e, s);
		}
		function o(t) {
			return n(t);
		}
		function s(t) {
			for (var e = [], n = 0, r = t.length; n < r; ++n) i(t[n], e);
			return e.length < 2 && e.push(e[0]), e;
		}
		function a(t) {
			for (var e = s(t); e.length < 4;) e.push(e[0]);
			return e;
		}
		function u(t) {
			return t.map(a);
		}
		return function t(e) {
			var n, r = e.type;
			switch (r) {
				case "GeometryCollection": return {
					type: r,
					geometries: e.geometries.map(t)
				};
				case "Point":
					n = o(e.coordinates);
					break;
				case "MultiPoint":
					n = e.coordinates.map(o);
					break;
				case "LineString":
					n = s(e.arcs);
					break;
				case "MultiLineString":
					n = e.arcs.map(s);
					break;
				case "Polygon":
					n = u(e.arcs);
					break;
				case "MultiPolygon":
					n = e.arcs.map(u);
					break;
				default: return null;
			}
			return {
				type: r,
				coordinates: n
			};
		}(e);
	}
	function so(t) {
		return oo(t, ao.apply(this, arguments));
	}
	function ao(t, e) {
		var n = {}, r = [], i = [];
		function o(t) {
			t.forEach(function(e) {
				e.forEach(function(e) {
					(n[e = e < 0 ? ~e : e] || (n[e] = [])).push(t);
				});
			}), r.push(t);
		}
		function s(e) {
			return function(t) {
				for (var e, n = -1, r = t.length, i = t[r - 1], o = 0; ++n < r;) e = i, i = t[n], o += e[0] * i[1] - e[1] * i[0];
				return Math.abs(o);
			}(oo(t, {
				type: "Polygon",
				arcs: [e]
			}).coordinates[0]);
		}
		return e.forEach(function t(e) {
			switch (e.type) {
				case "GeometryCollection":
					e.geometries.forEach(t);
					break;
				case "Polygon":
					o(e.arcs);
					break;
				case "MultiPolygon": e.arcs.forEach(o);
			}
		}), r.forEach(function(t) {
			if (!t._) {
				var e = [], r = [t];
				for (t._ = 1, i.push(e); t = r.pop();) e.push(t), t.forEach(function(t) {
					t.forEach(function(t) {
						n[t < 0 ? ~t : t].forEach(function(t) {
							t._ || (t._ = 1, r.push(t));
						});
					});
				});
			}
		}), r.forEach(function(t) {
			delete t._;
		}), {
			type: "MultiPolygon",
			arcs: i.map(function(e) {
				var r, i = [];
				if (e.forEach(function(t) {
					t.forEach(function(t) {
						t.forEach(function(t) {
							n[t < 0 ? ~t : t].length < 2 && i.push(t);
						});
					});
				}), (r = (i = function(t, e) {
					var n = {}, r = {}, i = {}, o = [], s = -1;
					function a(t, e) {
						for (var r in t) {
							var i = t[r];
							delete e[i.start], delete i.start, delete i.end, i.forEach(function(t) {
								n[t < 0 ? ~t : t] = 1;
							}), o.push(i);
						}
					}
					return e.forEach(function(n, r) {
						var i, o = t.arcs[n < 0 ? ~n : n];
						o.length < 3 && !o[1][0] && !o[1][1] && (i = e[++s], e[s] = n, e[r] = i);
					}), e.forEach(function(e) {
						var n, o, s = function(e) {
							var n, r = t.arcs[e < 0 ? ~e : e], i = r[0];
							return t.transform ? (n = [0, 0], r.forEach(function(t) {
								n[0] += t[0], n[1] += t[1];
							})) : n = r[r.length - 1], e < 0 ? [n, i] : [i, n];
						}(e), a = s[0], u = s[1];
						if (n = i[a]) if (delete i[n.end], n.push(e), n.end = u, o = r[u]) {
							delete r[o.start];
							var l = o === n ? n : n.concat(o);
							r[l.start = n.start] = i[l.end = o.end] = l;
						} else r[n.start] = i[n.end] = n;
						else if (n = r[u]) if (delete r[n.start], n.unshift(e), n.start = a, o = i[a]) {
							delete i[o.end];
							var c = o === n ? n : o.concat(n);
							r[c.start = o.start] = i[c.end = n.end] = c;
						} else r[n.start] = i[n.end] = n;
						else r[(n = [e]).start = a] = i[n.end = u] = n;
					}), a(i, r), a(r, i), e.forEach(function(t) {
						n[t < 0 ? ~t : t] || o.push([t]);
					}), o;
				}(t, i)).length) > 1) for (var o, a, u = 1, l = s(i[0]); u < r; ++u) (o = s(i[u])) > l && (a = i[0], i[0] = i[u], i[u] = a, l = o);
				return i;
			}).filter(function(t) {
				return t.length > 0;
			})
		};
	}
	var uo = Object.prototype.hasOwnProperty;
	function lo(t, e, n, r, i, o) {
		3 === arguments.length && (r = o = Array, i = null);
		for (var s = new r(t = 1 << Math.max(4, Math.ceil(Math.log(t) / Math.LN2))), a = new o(t), u = t - 1, l = 0; l < t; ++l) s[l] = i;
		return {
			set: function(r, o) {
				for (var l = e(r) & u, c = s[l], h = 0; c != i;) {
					if (n(c, r)) return a[l] = o;
					if (++h >= t) throw new Error("full hashmap");
					c = s[l = l + 1 & u];
				}
				return s[l] = r, a[l] = o, o;
			},
			maybeSet: function(r, o) {
				for (var l = e(r) & u, c = s[l], h = 0; c != i;) {
					if (n(c, r)) return a[l];
					if (++h >= t) throw new Error("full hashmap");
					c = s[l = l + 1 & u];
				}
				return s[l] = r, a[l] = o, o;
			},
			get: function(r, o) {
				for (var l = e(r) & u, c = s[l], h = 0; c != i;) {
					if (n(c, r)) return a[l];
					if (++h >= t) break;
					c = s[l = l + 1 & u];
				}
				return o;
			},
			keys: function() {
				for (var t = [], e = 0, n = s.length; e < n; ++e) {
					var r = s[e];
					r != i && t.push(r);
				}
				return t;
			}
		};
	}
	function co(t, e) {
		return t[0] === e[0] && t[1] === e[1];
	}
	var ho = /* @__PURE__ */ new ArrayBuffer(16), fo = new Float64Array(ho), go = new Uint32Array(ho);
	function po(t) {
		fo[0] = t[0], fo[1] = t[1];
		var e = go[0] ^ go[1];
		return 2147483647 & (e << 5 ^ e >> 7 ^ go[2] ^ go[3]);
	}
	function yo(t, e, n, r) {
		vo(t, e, n), vo(t, e, e + r), vo(t, e + r, n);
	}
	function vo(t, e, n) {
		for (var r, i = e + (n-- - e >> 1); e < i; ++e, --n) r = t[e], t[e] = t[n], t[n] = r;
	}
	function mo(t) {
		return null == t ? { type: null } : ("FeatureCollection" === t.type ? _o : "Feature" === t.type ? xo : Eo)(t);
	}
	function _o(t) {
		var e = {
			type: "GeometryCollection",
			geometries: t.features.map(xo)
		};
		return null != t.bbox && (e.bbox = t.bbox), e;
	}
	function xo(t) {
		var e, n = Eo(t.geometry);
		for (e in null != t.id && (n.id = t.id), null != t.bbox && (n.bbox = t.bbox), t.properties) {
			n.properties = t.properties;
			break;
		}
		return n;
	}
	function Eo(t) {
		if (null == t) return { type: null };
		var e = "GeometryCollection" === t.type ? {
			type: "GeometryCollection",
			geometries: t.geometries.map(Eo)
		} : "Point" === t.type || "MultiPoint" === t.type ? {
			type: t.type,
			coordinates: t.coordinates
		} : {
			type: t.type,
			arcs: t.coordinates
		};
		return null != t.bbox && (e.bbox = t.bbox), e;
	}
	function wo(t, e) {
		var n = function(t) {
			var e = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0;
			function o(t) {
				null != t && uo.call(s, t.type) && s[t.type](t);
			}
			var s = {
				GeometryCollection: function(t) {
					t.geometries.forEach(o);
				},
				Point: function(t) {
					a(t.coordinates);
				},
				MultiPoint: function(t) {
					t.coordinates.forEach(a);
				},
				LineString: function(t) {
					u(t.arcs);
				},
				MultiLineString: function(t) {
					t.arcs.forEach(u);
				},
				Polygon: function(t) {
					t.arcs.forEach(u);
				},
				MultiPolygon: function(t) {
					t.arcs.forEach(l);
				}
			};
			function a(t) {
				var o = t[0], s = t[1];
				o < e && (e = o), o > r && (r = o), s < n && (n = s), s > i && (i = s);
			}
			function u(t) {
				t.forEach(a);
			}
			function l(t) {
				t.forEach(u);
			}
			for (var c in t) o(t[c]);
			return r >= e && i >= n ? [
				e,
				n,
				r,
				i
			] : void 0;
		}(t = function(t) {
			var e, n = {};
			for (e in t) n[e] = mo(t[e]);
			return n;
		}(t)), r = e > 0 && n && function(t, e, n) {
			var r = e[0], i = e[1], o = e[2], s = e[3], a = o - r ? (n - 1) / (o - r) : 1, u = s - i ? (n - 1) / (s - i) : 1;
			function l(t) {
				return [Math.round((t[0] - r) * a), Math.round((t[1] - i) * u)];
			}
			function c(t, e) {
				for (var n, o, s, l, c, h = -1, f = 0, d = t.length, g = new Array(d); ++h < d;) n = t[h], l = Math.round((n[0] - r) * a), c = Math.round((n[1] - i) * u), l === o && c === s || (g[f++] = [o = l, s = c]);
				for (g.length = f; f < e;) f = g.push([g[0][0], g[0][1]]);
				return g;
			}
			function h(t) {
				return c(t, 2);
			}
			function f(t) {
				return c(t, 4);
			}
			function d(t) {
				return t.map(f);
			}
			function g(t) {
				null != t && uo.call(p, t.type) && p[t.type](t);
			}
			var p = {
				GeometryCollection: function(t) {
					t.geometries.forEach(g);
				},
				Point: function(t) {
					t.coordinates = l(t.coordinates);
				},
				MultiPoint: function(t) {
					t.coordinates = t.coordinates.map(l);
				},
				LineString: function(t) {
					t.arcs = h(t.arcs);
				},
				MultiLineString: function(t) {
					t.arcs = t.arcs.map(h);
				},
				Polygon: function(t) {
					t.arcs = d(t.arcs);
				},
				MultiPolygon: function(t) {
					t.arcs = t.arcs.map(d);
				}
			};
			for (var y in t) g(t[y]);
			return {
				scale: [1 / a, 1 / u],
				translate: [r, i]
			};
		}(t, n, e), i = function(t) {
			var e, n, r, i, o = t.coordinates, s = t.lines, a = t.rings, u = s.length + a.length;
			for (delete t.lines, delete t.rings, r = 0, i = s.length; r < i; ++r) for (e = s[r]; e = e.next;) ++u;
			for (r = 0, i = a.length; r < i; ++r) for (n = a[r]; n = n.next;) ++u;
			var l = lo(2 * u * 1.4, po, co), c = t.arcs = [];
			for (r = 0, i = s.length; r < i; ++r) {
				e = s[r];
				do
					h(e);
				while (e = e.next);
			}
			for (r = 0, i = a.length; r < i; ++r) if ((n = a[r]).next) do
				h(n);
			while (n = n.next);
			else f(n);
			function h(t) {
				var e, n, r, i, s, a, u, h;
				if (r = l.get(e = o[t[0]])) {
					for (u = 0, h = r.length; u < h; ++u) if (d(i = r[u], t)) return t[0] = i[0], void (t[1] = i[1]);
				}
				if (s = l.get(n = o[t[1]])) {
					for (u = 0, h = s.length; u < h; ++u) if (g(a = s[u], t)) return t[1] = a[0], void (t[0] = a[1]);
				}
				r ? r.push(t) : l.set(e, [t]), s ? s.push(t) : l.set(n, [t]), c.push(t);
			}
			function f(t) {
				var e, n, r, i, s;
				if (n = l.get(o[t[0]])) for (i = 0, s = n.length; i < s; ++i) {
					if (p(r = n[i], t)) return t[0] = r[0], void (t[1] = r[1]);
					if (y(r, t)) return t[0] = r[1], void (t[1] = r[0]);
				}
				if (n = l.get(e = o[t[0] + v(t)])) for (i = 0, s = n.length; i < s; ++i) {
					if (p(r = n[i], t)) return t[0] = r[0], void (t[1] = r[1]);
					if (y(r, t)) return t[0] = r[1], void (t[1] = r[0]);
				}
				n ? n.push(t) : l.set(e, [t]), c.push(t);
			}
			function d(t, e) {
				var n = t[0], r = e[0], i = t[1];
				if (n - i !== r - e[1]) return !1;
				for (; n <= i; ++n, ++r) if (!co(o[n], o[r])) return !1;
				return !0;
			}
			function g(t, e) {
				var n = t[0], r = e[0], i = t[1], s = e[1];
				if (n - i !== r - s) return !1;
				for (; n <= i; ++n, --s) if (!co(o[n], o[s])) return !1;
				return !0;
			}
			function p(t, e) {
				var n = t[0], r = e[0], i = t[1] - n;
				if (i !== e[1] - r) return !1;
				for (var s = v(t), a = v(e), u = 0; u < i; ++u) if (!co(o[n + (u + s) % i], o[r + (u + a) % i])) return !1;
				return !0;
			}
			function y(t, e) {
				var n = t[0], r = e[0], i = t[1], s = e[1], a = i - n;
				if (a !== s - r) return !1;
				for (var u = v(t), l = a - v(e), c = 0; c < a; ++c) if (!co(o[n + (c + u) % a], o[s - (c + l) % a])) return !1;
				return !0;
			}
			function v(t) {
				for (var e = t[0], n = t[1], r = e, i = r, s = o[r]; ++r < n;) {
					var a = o[r];
					(a[0] < s[0] || a[0] === s[0] && a[1] < s[1]) && (i = r, s = a);
				}
				return i - e;
			}
			return t;
		}(function(t) {
			for (var e, n = function(t) {
				for (var e, n, r = t.coordinates, i = t.lines, o = t.rings, s = function() {
					for (var t = lo(1.4 * r.length, E, w, Int32Array, -1, Int32Array), e = new Int32Array(r.length), n = 0, i = r.length; n < i; ++n) e[n] = t.maybeSet(n, n);
					return e;
				}(), a = new Int32Array(r.length), u = new Int32Array(r.length), l = new Int32Array(r.length), c = new Int8Array(r.length), h = 0, f = 0, d = r.length; f < d; ++f) a[f] = u[f] = l[f] = -1;
				for (f = 0, d = i.length; f < d; ++f) {
					var g = i[f], p = g[0], y = g[1];
					for (e = s[p], n = s[++p], ++h, c[e] = 1; ++p <= y;) x(f, e, e = n, n = s[p]);
					++h, c[n] = 1;
				}
				for (f = 0, d = r.length; f < d; ++f) a[f] = -1;
				for (f = 0, d = o.length; f < d; ++f) {
					var v = o[f], m = v[0] + 1, _ = v[1];
					for (x(f, s[_ - 1], e = s[m - 1], n = s[m]); ++m <= _;) x(f, e, e = n, n = s[m]);
				}
				function x(t, e, n, r) {
					if (a[n] !== t) {
						a[n] = t;
						var i = u[n];
						if (i >= 0) {
							var o = l[n];
							i === e && o === r || i === r && o === e || (++h, c[n] = 1);
						} else u[n] = e, l[n] = r;
					}
				}
				function E(t) {
					return po(r[t]);
				}
				function w(t, e) {
					return co(r[t], r[e]);
				}
				a = u = l = null;
				var b, k = function(t, e, n, r, i) {
					3 === arguments.length && (r = Array, i = null);
					for (var o = new r(t = 1 << Math.max(4, Math.ceil(Math.log(t) / Math.LN2))), s = t - 1, a = 0; a < t; ++a) o[a] = i;
					return {
						add: function(r) {
							for (var a = e(r) & s, u = o[a], l = 0; u != i;) {
								if (n(u, r)) return !0;
								if (++l >= t) throw new Error("full hashset");
								u = o[a = a + 1 & s];
							}
							return o[a] = r, !0;
						},
						has: function(r) {
							for (var a = e(r) & s, u = o[a], l = 0; u != i;) {
								if (n(u, r)) return !0;
								if (++l >= t) break;
								u = o[a = a + 1 & s];
							}
							return !1;
						},
						values: function() {
							for (var t = [], e = 0, n = o.length; e < n; ++e) {
								var r = o[e];
								r != i && t.push(r);
							}
							return t;
						}
					};
				}(1.4 * h, po, co);
				for (f = 0, d = r.length; f < d; ++f) c[b = s[f]] && k.add(r[b]);
				return k;
			}(t), r = t.coordinates, i = t.lines, o = t.rings, s = 0, a = i.length; s < a; ++s) for (var u = i[s], l = u[0], c = u[1]; ++l < c;) n.has(r[l]) && (e = {
				0: l,
				1: u[1]
			}, u[1] = l, u = u.next = e);
			for (s = 0, a = o.length; s < a; ++s) for (var h = o[s], f = h[0], d = f, g = h[1], p = n.has(r[f]); ++d < g;) n.has(r[d]) && (p ? (e = {
				0: d,
				1: h[1]
			}, h[1] = d, h = h.next = e) : (yo(r, f, g, g - d), r[g] = r[f], p = !0, d = f));
			return t;
		}(function(t) {
			var e = -1, n = [], r = [], i = [];
			function o(t) {
				t && uo.call(s, t.type) && s[t.type](t);
			}
			var s = {
				GeometryCollection: function(t) {
					t.geometries.forEach(o);
				},
				LineString: function(t) {
					t.arcs = a(t.arcs);
				},
				MultiLineString: function(t) {
					t.arcs = t.arcs.map(a);
				},
				Polygon: function(t) {
					t.arcs = t.arcs.map(u);
				},
				MultiPolygon: function(t) {
					t.arcs = t.arcs.map(l);
				}
			};
			function a(t) {
				for (var r = 0, o = t.length; r < o; ++r) i[++e] = t[r];
				var s = {
					0: e - o + 1,
					1: e
				};
				return n.push(s), s;
			}
			function u(t) {
				for (var n = 0, o = t.length; n < o; ++n) i[++e] = t[n];
				var s = {
					0: e - o + 1,
					1: e
				};
				return r.push(s), s;
			}
			function l(t) {
				return t.map(u);
			}
			for (var c in t) o(t[c]);
			return {
				type: "Topology",
				coordinates: i,
				lines: n,
				rings: r,
				objects: t
			};
		}(t))), o = i.coordinates, s = lo(1.4 * i.arcs.length, bo, ko);
		function a(t) {
			t && uo.call(u, t.type) && u[t.type](t);
		}
		t = i.objects, i.bbox = n, i.arcs = i.arcs.map(function(t, e) {
			return s.set(t, e), o.slice(t[0], t[1] + 1);
		}), delete i.coordinates, o = null;
		var u = {
			GeometryCollection: function(t) {
				t.geometries.forEach(a);
			},
			LineString: function(t) {
				t.arcs = l(t.arcs);
			},
			MultiLineString: function(t) {
				t.arcs = t.arcs.map(l);
			},
			Polygon: function(t) {
				t.arcs = t.arcs.map(l);
			},
			MultiPolygon: function(t) {
				t.arcs = t.arcs.map(c);
			}
		};
		function l(t) {
			var e = [];
			do {
				var n = s.get(t);
				e.push(t[0] < t[1] ? n : ~n);
			} while (t = t.next);
			return e;
		}
		function c(t) {
			return t.map(l);
		}
		for (var h in t) a(t[h]);
		return r && (i.transform = r, i.arcs = function(t) {
			for (var e = -1, n = t.length; ++e < n;) {
				for (var r, i, o = t[e], s = 0, a = 1, u = o.length, l = o[0], c = l[0], h = l[1]; ++s < u;) r = (l = o[s])[0], i = l[1], r === c && i === h || (o[a++] = [r - c, i - h], c = r, h = i);
				1 === a && (o[a++] = [0, 0]), o.length = a;
			}
			return t;
		}(i.arcs)), i;
	}
	function bo(t) {
		var e, n = t[0], r = t[1];
		return r < n && (e = n, n = r, r = e), n + 31 * r;
	}
	function ko(t, e) {
		var n, r = t[0], i = t[1], o = e[0], s = e[1];
		return i < r && (n = r, r = i, i = n), s < o && (n = o, o = s, s = n), r === o && i === s;
	}
	function Io(t) {
		return t[0].toString() + "," + t[1].toString();
	}
	function No(t, e = {}) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		const n = e.mutate;
		if ("FeatureCollection" !== $(t)) throw new Error("geojson must be a FeatureCollection");
		if (!t.features.length) throw new Error("geojson is empty");
		!1 !== n && void 0 !== n || (t = Ci(t));
		const r = function(t) {
			const e = {};
			gt(t, (t) => {
				e[t.geometry.type] = !0;
			});
			const n = Object.keys(e);
			return 1 === n.length ? n[0] : null;
		}(t);
		if (!r) throw new Error("geojson must be homogenous");
		const i = t;
		switch (r) {
			case "LineString": return function(t, e = {}) {
				if (!z(e = e || {})) throw new Error("options is invalid");
				const n = e.mutate;
				if ("FeatureCollection" !== $(t)) throw new Error("geojson must be a FeatureCollection");
				if (!t.features.length) throw new Error("geojson is empty");
				!1 !== n && void 0 !== n || (t = Ci(t));
				const r = [], i = _t(t, (t, e) => function(t, e) {
					const n = t.geometry.coordinates, r = e.geometry.coordinates, i = Io(n[0]), o = Io(n[n.length - 1]), s = Io(r[0]), a = Io(r[r.length - 1]);
					let u;
					if (i === a) u = r.concat(n.slice(1));
					else if (s === o) u = n.concat(r.slice(1));
					else if (i === s) u = n.slice(1).reverse().concat(r);
					else {
						if (o !== a) return null;
						u = n.concat(r.reverse().slice(1));
					}
					return x(u);
				}(t, e) || (r.push(t), e));
				return i && r.push(i), r.length ? 1 === r.length ? r[0] : b(r.map((t) => t.coordinates)) : null;
			}(i, e);
			case "Polygon": return function(t, e = {}) {
				if ("FeatureCollection" !== $(t)) throw new Error("geojson must be a FeatureCollection");
				if (!t.features.length) throw new Error("geojson is empty");
				!1 !== e.mutate && void 0 !== e.mutate || (t = Ci(t));
				const n = [];
				gt(t, (t) => {
					n.push(t.geometry);
				});
				const r = wo({ geoms: N(n).geometry });
				return so(r, r.objects.geoms.geometries);
			}(i, e);
			default: throw new Error(r + " is not supported");
		}
	}
	function Mo(t, e = {}) {
		const n = e.maxEdge || 1 / 0, i = to(function(t) {
			const e = [], n = {};
			return lt(t, (t) => {
				if (!t.geometry) return;
				const r = t.geometry.coordinates.join("-");
				Object.prototype.hasOwnProperty.call(n, r) || (e.push(t), n[r] = !0);
			}), w(e);
		}(t));
		if (i.features = i.features.filter((t) => {
			const r = t.geometry.coordinates[0][0], i = t.geometry.coordinates[0][1], o = t.geometry.coordinates[0][2], s = Q(r, i, e), a = Q(i, o, e), u = Q(r, o, e);
			return s <= n && a <= n && u <= n;
		}), i.features.length < 1) return null;
		const o = No(i);
		return 1 === o.coordinates.length && (o.coordinates = o.coordinates[0], o.type = "Polygon"), g(o);
	}
	var So = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, Lo = Math.ceil, Po = Math.floor, Oo = "[BigNumber Error] ", To = Oo + "Number primitive has more than 15 significant digits: ", Co = 0x5af3107a4000, Ro = 14, Ao = 9007199254740991, Do = [
		1,
		10,
		100,
		1e3,
		1e4,
		1e5,
		1e6,
		1e7,
		1e8,
		1e9,
		1e10,
		1e11,
		0xe8d4a51000,
		0x9184e72a000
	], Fo = 1e7, zo = 1e9;
	function qo(t) {
		var e = 0 | t;
		return t > 0 || t === e ? e : e - 1;
	}
	function Go(t) {
		for (var e, n, r = 1, i = t.length, o = t[0] + ""; r < i;) {
			for (e = t[r++] + "", n = Ro - e.length; n--; e = "0" + e);
			o += e;
		}
		for (i = o.length; 48 === o.charCodeAt(--i););
		return o.slice(0, i + 1 || 1);
	}
	function Bo(t, e) {
		var n, r, i = t.c, o = e.c, s = t.s, a = e.s, u = t.e, l = e.e;
		if (!s || !a) return null;
		if (n = i && !i[0], r = o && !o[0], n || r) return n ? r ? 0 : -a : s;
		if (s != a) return s;
		if (n = s < 0, r = u == l, !i || !o) return r ? 0 : !i ^ n ? 1 : -1;
		if (!r) return u > l ^ n ? 1 : -1;
		for (a = (u = i.length) < (l = o.length) ? u : l, s = 0; s < a; s++) if (i[s] != o[s]) return i[s] > o[s] ^ n ? 1 : -1;
		return u == l ? 0 : u > l ^ n ? 1 : -1;
	}
	function Yo(t, e, n, r) {
		if (t < e || t > n || t !== Po(t)) throw Error(Oo + (r || "Argument") + ("number" == typeof t ? t < e || t > n ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(t));
	}
	function jo(t) {
		var e = t.c.length - 1;
		return qo(t.e / Ro) == e && t.c[e] % 2 != 0;
	}
	function Xo(t, e) {
		return (t.length > 1 ? t.charAt(0) + "." + t.slice(1) : t) + (e < 0 ? "e" : "e+") + e;
	}
	function Uo(t, e, n) {
		var r, i;
		if (e < 0) {
			for (i = n + "."; ++e; i += n);
			t = i + t;
		} else if (++e > (r = t.length)) {
			for (i = n, e -= r; --e; i += n);
			t += i;
		} else e < r && (t = t.slice(0, e) + "." + t.slice(e));
		return t;
	}
	var Vo = function t(e) {
		var n, r, i, o, s, a, u, l, c, h, f = N.prototype = {
			constructor: N,
			toString: null,
			valueOf: null
		}, d = new N(1), g = 20, p = 4, y = -7, v = 21, m = -1e7, _ = 1e7, x = !1, E = 1, w = 0, b = {
			prefix: "",
			groupSize: 3,
			secondaryGroupSize: 0,
			groupSeparator: ",",
			decimalSeparator: ".",
			fractionGroupSize: 0,
			fractionGroupSeparator: "\xA0",
			suffix: ""
		}, k = "0123456789abcdefghijklmnopqrstuvwxyz", I = !0;
		function N(t, e) {
			var n, o, s, a, u, l, c, h, f = this;
			if (!(f instanceof N)) return new N(t, e);
			if (null == e) {
				if (t && !0 === t._isBigNumber) return f.s = t.s, void (!t.c || t.e > _ ? f.c = f.e = null : t.e < m ? f.c = [f.e = 0] : (f.e = t.e, f.c = t.c.slice()));
				if ((l = "number" == typeof t) && 0 * t == 0) {
					if (f.s = 1 / t < 0 ? (t = -t, -1) : 1, t === ~~t) {
						for (a = 0, u = t; u >= 10; u /= 10, a++);
						a > _ ? f.c = f.e = null : (f.e = a, f.c = [t]);
						return;
					}
					h = String(t);
				} else {
					if (!So.test(h = String(t))) return i(f, h, l);
					f.s = 45 == h.charCodeAt(0) ? (h = h.slice(1), -1) : 1;
				}
				(a = h.indexOf(".")) > -1 && (h = h.replace(".", "")), (u = h.search(/e/i)) > 0 ? (a < 0 && (a = u), a += +h.slice(u + 1), h = h.substring(0, u)) : a < 0 && (a = h.length);
			} else {
				if (Yo(e, 2, k.length, "Base"), 10 == e && I) return P(f = new N(t), g + f.e + 1, p);
				if (h = String(t), l = "number" == typeof t) {
					if (0 * t != 0) return i(f, h, l, e);
					if (f.s = 1 / t < 0 ? (h = h.slice(1), -1) : 1, N.DEBUG && h.replace(/^0\.0*|\./, "").length > 15) throw Error(To + t);
				} else f.s = 45 === h.charCodeAt(0) ? (h = h.slice(1), -1) : 1;
				for (n = k.slice(0, e), a = u = 0, c = h.length; u < c; u++) if (n.indexOf(o = h.charAt(u)) < 0) {
					if ("." == o) {
						if (u > a) {
							a = c;
							continue;
						}
					} else if (!s && (h == h.toUpperCase() && (h = h.toLowerCase()) || h == h.toLowerCase() && (h = h.toUpperCase()))) {
						s = !0, u = -1, a = 0;
						continue;
					}
					return i(f, String(t), l, e);
				}
				l = !1, (a = (h = r(h, e, 10, f.s)).indexOf(".")) > -1 ? h = h.replace(".", "") : a = h.length;
			}
			for (u = 0; 48 === h.charCodeAt(u); u++);
			for (c = h.length; 48 === h.charCodeAt(--c););
			if (h = h.slice(u, ++c)) {
				if (c -= u, l && N.DEBUG && c > 15 && (t > Ao || t !== Po(t))) throw Error(To + f.s * t);
				if ((a = a - u - 1) > _) f.c = f.e = null;
				else if (a < m) f.c = [f.e = 0];
				else {
					if (f.e = a, f.c = [], u = (a + 1) % Ro, a < 0 && (u += Ro), u < c) {
						for (u && f.c.push(+h.slice(0, u)), c -= Ro; u < c;) f.c.push(+h.slice(u, u += Ro));
						u = Ro - (h = h.slice(u)).length;
					} else u -= c;
					for (; u--; h += "0");
					f.c.push(+h);
				}
			} else f.c = [f.e = 0];
		}
		function M(t, e, n, r) {
			var i, o, s, a, u;
			if (null == n ? n = p : Yo(n, 0, 8), !t.c) return t.toString();
			if (i = t.c[0], s = t.e, null == e) u = Go(t.c), u = 1 == r || 2 == r && (s <= y || s >= v) ? Xo(u, s) : Uo(u, s, "0");
			else if (o = (t = P(new N(t), e, n)).e, a = (u = Go(t.c)).length, 1 == r || 2 == r && (e <= o || o <= y)) {
				for (; a < e; u += "0", a++);
				u = Xo(u, o);
			} else if (e -= s + (2 === r && o > s), u = Uo(u, o, "0"), o + 1 > a) {
				if (--e > 0) for (u += "."; e--; u += "0");
			} else if ((e += o - a) > 0) for (o + 1 == a && (u += "."); e--; u += "0");
			return t.s < 0 && i ? "-" + u : u;
		}
		function S(t, e) {
			for (var n, r, i = 1, o = new N(t[0]); i < t.length; i++) (!(r = new N(t[i])).s || (n = Bo(o, r)) === e || 0 === n && o.s === e) && (o = r);
			return o;
		}
		function L(t, e, n) {
			for (var r = 1, i = e.length; !e[--i]; e.pop());
			for (i = e[0]; i >= 10; i /= 10, r++);
			return (n = r + n * Ro - 1) > _ ? t.c = t.e = null : n < m ? t.c = [t.e = 0] : (t.e = n, t.c = e), t;
		}
		function P(t, e, n, r) {
			var i, o, s, a, u, l, c, h = t.c, f = Do;
			if (h) {
				t: {
					for (i = 1, a = h[0]; a >= 10; a /= 10, i++);
					if ((o = e - i) < 0) o += Ro, s = e, u = h[l = 0], c = Po(u / f[i - s - 1] % 10);
					else if ((l = Lo((o + 1) / Ro)) >= h.length) {
						if (!r) break t;
						for (; h.length <= l; h.push(0));
						u = c = 0, i = 1, s = (o %= Ro) - Ro + 1;
					} else {
						for (u = a = h[l], i = 1; a >= 10; a /= 10, i++);
						c = (s = (o %= Ro) - Ro + i) < 0 ? 0 : Po(u / f[i - s - 1] % 10);
					}
					if (r = r || e < 0 || null != h[l + 1] || (s < 0 ? u : u % f[i - s - 1]), r = n < 4 ? (c || r) && (0 == n || n == (t.s < 0 ? 3 : 2)) : c > 5 || 5 == c && (4 == n || r || 6 == n && (o > 0 ? s > 0 ? u / f[i - s] : 0 : h[l - 1]) % 10 & 1 || n == (t.s < 0 ? 8 : 7)), e < 1 || !h[0]) return h.length = 0, r ? (e -= t.e + 1, h[0] = f[(Ro - e % Ro) % Ro], t.e = -e || 0) : h[0] = t.e = 0, t;
					if (0 == o ? (h.length = l, a = 1, l--) : (h.length = l + 1, a = f[Ro - o], h[l] = s > 0 ? Po(u / f[i - s] % f[s]) * a : 0), r) for (;;) {
						if (0 == l) {
							for (o = 1, s = h[0]; s >= 10; s /= 10, o++);
							for (s = h[0] += a, a = 1; s >= 10; s /= 10, a++);
							o != a && (t.e++, h[0] == Co && (h[0] = 1));
							break;
						}
						if (h[l] += a, h[l] != Co) break;
						h[l--] = 0, a = 1;
					}
					for (o = h.length; 0 === h[--o]; h.pop());
				}
				t.e > _ ? t.c = t.e = null : t.e < m && (t.c = [t.e = 0]);
			}
			return t;
		}
		function O(t) {
			var e, n = t.e;
			return null === n ? t.toString() : (e = Go(t.c), e = n <= y || n >= v ? Xo(e, n) : Uo(e, n, "0"), t.s < 0 ? "-" + e : e);
		}
		return N.clone = t, N.ROUND_UP = 0, N.ROUND_DOWN = 1, N.ROUND_CEIL = 2, N.ROUND_FLOOR = 3, N.ROUND_HALF_UP = 4, N.ROUND_HALF_DOWN = 5, N.ROUND_HALF_EVEN = 6, N.ROUND_HALF_CEIL = 7, N.ROUND_HALF_FLOOR = 8, N.EUCLID = 9, N.config = N.set = function(t) {
			var e, n;
			if (null != t) {
				if ("object" != typeof t) throw Error(Oo + "Object expected: " + t);
				if (t.hasOwnProperty(e = "DECIMAL_PLACES") && (Yo(n = t[e], 0, zo, e), g = n), t.hasOwnProperty(e = "ROUNDING_MODE") && (Yo(n = t[e], 0, 8, e), p = n), t.hasOwnProperty(e = "EXPONENTIAL_AT") && ((n = t[e]) && n.pop ? (Yo(n[0], -zo, 0, e), Yo(n[1], 0, zo, e), y = n[0], v = n[1]) : (Yo(n, -zo, zo, e), y = -(v = n < 0 ? -n : n))), t.hasOwnProperty(e = "RANGE")) if ((n = t[e]) && n.pop) Yo(n[0], -zo, -1, e), Yo(n[1], 1, zo, e), m = n[0], _ = n[1];
				else {
					if (Yo(n, -zo, zo, e), !n) throw Error(Oo + e + " cannot be zero: " + n);
					m = -(_ = n < 0 ? -n : n);
				}
				if (t.hasOwnProperty(e = "CRYPTO")) {
					if ((n = t[e]) !== !!n) throw Error(Oo + e + " not true or false: " + n);
					if (n) {
						if ("undefined" == typeof crypto || !crypto || !crypto.getRandomValues && !crypto.randomBytes) throw x = !n, Error(Oo + "crypto unavailable");
						x = n;
					} else x = n;
				}
				if (t.hasOwnProperty(e = "MODULO_MODE") && (Yo(n = t[e], 0, 9, e), E = n), t.hasOwnProperty(e = "POW_PRECISION") && (Yo(n = t[e], 0, zo, e), w = n), t.hasOwnProperty(e = "FORMAT")) {
					if ("object" != typeof (n = t[e])) throw Error(Oo + e + " not an object: " + n);
					b = n;
				}
				if (t.hasOwnProperty(e = "ALPHABET")) {
					if ("string" != typeof (n = t[e]) || /^.?$|[+\-.\s]|(.).*\1/.test(n)) throw Error(Oo + e + " invalid: " + n);
					I = "0123456789" == n.slice(0, 10), k = n;
				}
			}
			return {
				DECIMAL_PLACES: g,
				ROUNDING_MODE: p,
				EXPONENTIAL_AT: [y, v],
				RANGE: [m, _],
				CRYPTO: x,
				MODULO_MODE: E,
				POW_PRECISION: w,
				FORMAT: b,
				ALPHABET: k
			};
		}, N.isBigNumber = function(t) {
			if (!t || !0 !== t._isBigNumber) return !1;
			if (!N.DEBUG) return !0;
			var e, n, r = t.c, i = t.e, o = t.s;
			t: if ("[object Array]" == {}.toString.call(r)) {
				if ((1 === o || -1 === o) && i >= -zo && i <= zo && i === Po(i)) {
					if (0 === r[0]) {
						if (0 === i && 1 === r.length) return !0;
						break t;
					}
					if ((e = (i + 1) % Ro) < 1 && (e += Ro), String(r[0]).length == e) {
						for (e = 0; e < r.length; e++) if ((n = r[e]) < 0 || n >= Co || n !== Po(n)) break t;
						if (0 !== n) return !0;
					}
				}
			} else if (null === r && null === i && (null === o || 1 === o || -1 === o)) return !0;
			throw Error(Oo + "Invalid BigNumber: " + t);
		}, N.maximum = N.max = function() {
			return S(arguments, -1);
		}, N.minimum = N.min = function() {
			return S(arguments, 1);
		}, N.random = (o = 9007199254740992, s = Math.random() * o & 2097151 ? function() {
			return Po(Math.random() * o);
		} : function() {
			return 8388608 * (1073741824 * Math.random() | 0) + (8388608 * Math.random() | 0);
		}, function(t) {
			var e, n, r, i, o, a = 0, u = [], l = new N(d);
			if (null == t ? t = g : Yo(t, 0, zo), i = Lo(t / Ro), x) if (crypto.getRandomValues) {
				for (e = crypto.getRandomValues(new Uint32Array(i *= 2)); a < i;) (o = 131072 * e[a] + (e[a + 1] >>> 11)) >= 9e15 ? (n = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2)), e[a] = n[0], e[a + 1] = n[1]) : (u.push(o % 0x5af3107a4000), a += 2);
				a = i / 2;
			} else {
				if (!crypto.randomBytes) throw x = !1, Error(Oo + "crypto unavailable");
				for (e = crypto.randomBytes(i *= 7); a < i;) (o = 281474976710656 * (31 & e[a]) + 1099511627776 * e[a + 1] + 4294967296 * e[a + 2] + 16777216 * e[a + 3] + (e[a + 4] << 16) + (e[a + 5] << 8) + e[a + 6]) >= 9e15 ? crypto.randomBytes(7).copy(e, a) : (u.push(o % 0x5af3107a4000), a += 7);
				a = i / 7;
			}
			if (!x) for (; a < i;) (o = s()) < 9e15 && (u[a++] = o % 0x5af3107a4000);
			for (i = u[--a], t %= Ro, i && t && (o = Do[Ro - t], u[a] = Po(i / o) * o); 0 === u[a]; u.pop(), a--);
			if (a < 0) u = [r = 0];
			else {
				for (r = -1; 0 === u[0]; u.splice(0, 1), r -= Ro);
				for (a = 1, o = u[0]; o >= 10; o /= 10, a++);
				a < Ro && (r -= Ro - a);
			}
			return l.e = r, l.c = u, l;
		}), N.sum = function() {
			for (var t = 1, e = arguments, n = new N(e[0]); t < e.length;) n = n.plus(e[t++]);
			return n;
		}, r = function() {
			var t = "0123456789";
			function e(t, e, n, r) {
				for (var i, o, s = [0], a = 0, u = t.length; a < u;) {
					for (o = s.length; o--; s[o] *= e);
					for (s[0] += r.indexOf(t.charAt(a++)), i = 0; i < s.length; i++) s[i] > n - 1 && (null == s[i + 1] && (s[i + 1] = 0), s[i + 1] += s[i] / n | 0, s[i] %= n);
				}
				return s.reverse();
			}
			return function(r, i, o, s, a) {
				var u, l, c, h, f, d, y, v, m = r.indexOf("."), _ = g, x = p;
				for (m >= 0 && (h = w, w = 0, r = r.replace(".", ""), d = (v = new N(i)).pow(r.length - m), w = h, v.c = e(Uo(Go(d.c), d.e, "0"), 10, o, t), v.e = v.c.length), c = h = (y = e(r, i, o, a ? (u = k, t) : (u = t, k))).length; 0 == y[--h]; y.pop());
				if (!y[0]) return u.charAt(0);
				if (m < 0 ? --c : (d.c = y, d.e = c, d.s = s, y = (d = n(d, v, _, x, o)).c, f = d.r, c = d.e), m = y[l = c + _ + 1], h = o / 2, f = f || l < 0 || null != y[l + 1], f = x < 4 ? (null != m || f) && (0 == x || x == (d.s < 0 ? 3 : 2)) : m > h || m == h && (4 == x || f || 6 == x && 1 & y[l - 1] || x == (d.s < 0 ? 8 : 7)), l < 1 || !y[0]) r = f ? Uo(u.charAt(1), -_, u.charAt(0)) : u.charAt(0);
				else {
					if (y.length = l, f) for (--o; ++y[--l] > o;) y[l] = 0, l || (++c, y = [1].concat(y));
					for (h = y.length; !y[--h];);
					for (m = 0, r = ""; m <= h; r += u.charAt(y[m++]));
					r = Uo(r, c, u.charAt(0));
				}
				return r;
			};
		}(), n = function() {
			function t(t, e, n) {
				var r, i, o, s, a = 0, u = t.length, l = e % Fo, c = e / Fo | 0;
				for (t = t.slice(); u--;) a = ((i = l * (o = t[u] % Fo) + (r = c * o + (s = t[u] / Fo | 0) * l) % Fo * Fo + a) / n | 0) + (r / Fo | 0) + c * s, t[u] = i % n;
				return a && (t = [a].concat(t)), t;
			}
			function e(t, e, n, r) {
				var i, o;
				if (n != r) o = n > r ? 1 : -1;
				else for (i = o = 0; i < n; i++) if (t[i] != e[i]) {
					o = t[i] > e[i] ? 1 : -1;
					break;
				}
				return o;
			}
			function n(t, e, n, r) {
				for (var i = 0; n--;) t[n] -= i, i = t[n] < e[n] ? 1 : 0, t[n] = i * r + t[n] - e[n];
				for (; !t[0] && t.length > 1; t.splice(0, 1));
			}
			return function(r, i, o, s, a) {
				var u, l, c, h, f, d, g, p, y, v, m, _, x, E, w, b, k, I = r.s == i.s ? 1 : -1, M = r.c, S = i.c;
				if (!(M && M[0] && S && S[0])) return new N(r.s && i.s && (M ? !S || M[0] != S[0] : S) ? M && 0 == M[0] || !S ? 0 * I : I / 0 : NaN);
				for (y = (p = new N(I)).c = [], I = o + (l = r.e - i.e) + 1, a || (a = Co, l = qo(r.e / Ro) - qo(i.e / Ro), I = I / Ro | 0), c = 0; S[c] == (M[c] || 0); c++);
				if (S[c] > (M[c] || 0) && l--, I < 0) y.push(1), h = !0;
				else {
					for (E = M.length, b = S.length, c = 0, I += 2, (f = Po(a / (S[0] + 1))) > 1 && (S = t(S, f, a), M = t(M, f, a), b = S.length, E = M.length), x = b, m = (v = M.slice(0, b)).length; m < b; v[m++] = 0);
					k = S.slice(), k = [0].concat(k), w = S[0], S[1] >= a / 2 && w++;
					do {
						if (f = 0, (u = e(S, v, b, m)) < 0) {
							if (_ = v[0], b != m && (_ = _ * a + (v[1] || 0)), (f = Po(_ / w)) > 1) for (f >= a && (f = a - 1), g = (d = t(S, f, a)).length, m = v.length; 1 == e(d, v, g, m);) f--, n(d, b < g ? k : S, g, a), g = d.length, u = 1;
							else 0 == f && (u = f = 1), g = (d = S.slice()).length;
							if (g < m && (d = [0].concat(d)), n(v, d, m, a), m = v.length, -1 == u) for (; e(S, v, b, m) < 1;) f++, n(v, b < m ? k : S, m, a), m = v.length;
						} else 0 === u && (f++, v = [0]);
						y[c++] = f, v[0] ? v[m++] = M[x] || 0 : (v = [M[x]], m = 1);
					} while ((x++ < E || null != v[0]) && I--);
					h = null != v[0], y[0] || y.splice(0, 1);
				}
				if (a == Co) {
					for (c = 1, I = y[0]; I >= 10; I /= 10, c++);
					P(p, o + (p.e = c + l * Ro - 1) + 1, s, h);
				} else p.e = l, p.r = +h;
				return p;
			};
		}(), a = /^(-?)0([xbo])(?=\w[\w.]*$)/i, u = /^([^.]+)\.$/, l = /^\.([^.]+)$/, c = /^-?(Infinity|NaN)$/, h = /^\s*\+(?=[\w.])|^\s+|\s+$/g, i = function(t, e, n, r) {
			var i, o = n ? e : e.replace(h, "");
			if (c.test(o)) t.s = isNaN(o) ? null : o < 0 ? -1 : 1;
			else {
				if (!n && (o = o.replace(a, function(t, e, n) {
					return i = "x" == (n = n.toLowerCase()) ? 16 : "b" == n ? 2 : 8, r && r != i ? t : e;
				}), r && (i = r, o = o.replace(u, "$1").replace(l, "0.$1")), e != o)) return new N(o, i);
				if (N.DEBUG) throw Error(Oo + "Not a" + (r ? " base " + r : "") + " number: " + e);
				t.s = null;
			}
			t.c = t.e = null;
		}, f.absoluteValue = f.abs = function() {
			var t = new N(this);
			return t.s < 0 && (t.s = 1), t;
		}, f.comparedTo = function(t, e) {
			return Bo(this, new N(t, e));
		}, f.decimalPlaces = f.dp = function(t, e) {
			var n, r, i, o = this;
			if (null != t) return Yo(t, 0, zo), null == e ? e = p : Yo(e, 0, 8), P(new N(o), t + o.e + 1, e);
			if (!(n = o.c)) return null;
			if (r = ((i = n.length - 1) - qo(this.e / Ro)) * Ro, i = n[i]) for (; i % 10 == 0; i /= 10, r--);
			return r < 0 && (r = 0), r;
		}, f.dividedBy = f.div = function(t, e) {
			return n(this, new N(t, e), g, p);
		}, f.dividedToIntegerBy = f.idiv = function(t, e) {
			return n(this, new N(t, e), 0, 1);
		}, f.exponentiatedBy = f.pow = function(t, e) {
			var n, r, i, o, s, a, u, l, c = this;
			if ((t = new N(t)).c && !t.isInteger()) throw Error(Oo + "Exponent not an integer: " + O(t));
			if (null != e && (e = new N(e)), s = t.e > 14, !c.c || !c.c[0] || 1 == c.c[0] && !c.e && 1 == c.c.length || !t.c || !t.c[0]) return l = new N(Math.pow(+O(c), s ? t.s * (2 - jo(t)) : +O(t))), e ? l.mod(e) : l;
			if (a = t.s < 0, e) {
				if (e.c ? !e.c[0] : !e.s) return new N(NaN);
				(r = !a && c.isInteger() && e.isInteger()) && (c = c.mod(e));
			} else {
				if (t.e > 9 && (c.e > 0 || c.e < -1 || (0 == c.e ? c.c[0] > 1 || s && c.c[1] >= 24e7 : c.c[0] < 8e13 || s && c.c[0] <= 9999975e7))) return o = c.s < 0 && jo(t) ? -0 : 0, c.e > -1 && (o = 1 / o), new N(a ? 1 / o : o);
				w && (o = Lo(w / Ro + 2));
			}
			for (s ? (n = new N(.5), a && (t.s = 1), u = jo(t)) : u = (i = Math.abs(+O(t))) % 2, l = new N(d);;) {
				if (u) {
					if (!(l = l.times(c)).c) break;
					o ? l.c.length > o && (l.c.length = o) : r && (l = l.mod(e));
				}
				if (i) {
					if (0 === (i = Po(i / 2))) break;
					u = i % 2;
				} else if (P(t = t.times(n), t.e + 1, 1), t.e > 14) u = jo(t);
				else {
					if (0 === (i = +O(t))) break;
					u = i % 2;
				}
				c = c.times(c), o ? c.c && c.c.length > o && (c.c.length = o) : r && (c = c.mod(e));
			}
			return r ? l : (a && (l = d.div(l)), e ? l.mod(e) : o ? P(l, w, p, void 0) : l);
		}, f.integerValue = function(t) {
			var e = new N(this);
			return null == t ? t = p : Yo(t, 0, 8), P(e, e.e + 1, t);
		}, f.isEqualTo = f.eq = function(t, e) {
			return 0 === Bo(this, new N(t, e));
		}, f.isFinite = function() {
			return !!this.c;
		}, f.isGreaterThan = f.gt = function(t, e) {
			return Bo(this, new N(t, e)) > 0;
		}, f.isGreaterThanOrEqualTo = f.gte = function(t, e) {
			return 1 === (e = Bo(this, new N(t, e))) || 0 === e;
		}, f.isInteger = function() {
			return !!this.c && qo(this.e / Ro) > this.c.length - 2;
		}, f.isLessThan = f.lt = function(t, e) {
			return Bo(this, new N(t, e)) < 0;
		}, f.isLessThanOrEqualTo = f.lte = function(t, e) {
			return -1 === (e = Bo(this, new N(t, e))) || 0 === e;
		}, f.isNaN = function() {
			return !this.s;
		}, f.isNegative = function() {
			return this.s < 0;
		}, f.isPositive = function() {
			return this.s > 0;
		}, f.isZero = function() {
			return !!this.c && 0 == this.c[0];
		}, f.minus = function(t, e) {
			var n, r, i, o, s = this, a = s.s;
			if (e = (t = new N(t, e)).s, !a || !e) return new N(NaN);
			if (a != e) return t.s = -e, s.plus(t);
			var u = s.e / Ro, l = t.e / Ro, c = s.c, h = t.c;
			if (!u || !l) {
				if (!c || !h) return c ? (t.s = -e, t) : new N(h ? s : NaN);
				if (!c[0] || !h[0]) return h[0] ? (t.s = -e, t) : new N(c[0] ? s : 3 == p ? -0 : 0);
			}
			if (u = qo(u), l = qo(l), c = c.slice(), a = u - l) {
				for ((o = a < 0) ? (a = -a, i = c) : (l = u, i = h), i.reverse(), e = a; e--; i.push(0));
				i.reverse();
			} else for (r = (o = (a = c.length) < (e = h.length)) ? a : e, a = e = 0; e < r; e++) if (c[e] != h[e]) {
				o = c[e] < h[e];
				break;
			}
			if (o && (i = c, c = h, h = i, t.s = -t.s), (e = (r = h.length) - (n = c.length)) > 0) for (; e--; c[n++] = 0);
			for (e = Co - 1; r > a;) {
				if (c[--r] < h[r]) {
					for (n = r; n && !c[--n]; c[n] = e);
					--c[n], c[r] += Co;
				}
				c[r] -= h[r];
			}
			for (; 0 == c[0]; c.splice(0, 1), --l);
			return c[0] ? L(t, c, l) : (t.s = 3 == p ? -1 : 1, t.c = [t.e = 0], t);
		}, f.modulo = f.mod = function(t, e) {
			var r, i, o = this;
			return t = new N(t, e), !o.c || !t.s || t.c && !t.c[0] ? new N(NaN) : !t.c || o.c && !o.c[0] ? new N(o) : (9 == E ? (i = t.s, t.s = 1, r = n(o, t, 0, 3), t.s = i, r.s *= i) : r = n(o, t, 0, E), (t = o.minus(r.times(t))).c[0] || 1 != E || (t.s = o.s), t);
		}, f.multipliedBy = f.times = function(t, e) {
			var n, r, i, o, s, a, u, l, c, h, f, d, g, p, y, v = this, m = v.c, _ = (t = new N(t, e)).c;
			if (!(m && _ && m[0] && _[0])) return !v.s || !t.s || m && !m[0] && !_ || _ && !_[0] && !m ? t.c = t.e = t.s = null : (t.s *= v.s, m && _ ? (t.c = [0], t.e = 0) : t.c = t.e = null), t;
			for (r = qo(v.e / Ro) + qo(t.e / Ro), t.s *= v.s, (u = m.length) < (h = _.length) && (g = m, m = _, _ = g, i = u, u = h, h = i), i = u + h, g = []; i--; g.push(0));
			for (p = Co, y = Fo, i = h; --i >= 0;) {
				for (n = 0, f = _[i] % y, d = _[i] / y | 0, o = i + (s = u); o > i;) n = ((l = f * (l = m[--s] % y) + (a = d * l + (c = m[s] / y | 0) * f) % y * y + g[o] + n) / p | 0) + (a / y | 0) + d * c, g[o--] = l % p;
				g[o] = n;
			}
			return n ? ++r : g.splice(0, 1), L(t, g, r);
		}, f.negated = function() {
			var t = new N(this);
			return t.s = -t.s || null, t;
		}, f.plus = function(t, e) {
			var n, r = this, i = r.s;
			if (e = (t = new N(t, e)).s, !i || !e) return new N(NaN);
			if (i != e) return t.s = -e, r.minus(t);
			var o = r.e / Ro, s = t.e / Ro, a = r.c, u = t.c;
			if (!o || !s) {
				if (!a || !u) return new N(i / 0);
				if (!a[0] || !u[0]) return u[0] ? t : new N(a[0] ? r : 0 * i);
			}
			if (o = qo(o), s = qo(s), a = a.slice(), i = o - s) {
				for (i > 0 ? (s = o, n = u) : (i = -i, n = a), n.reverse(); i--; n.push(0));
				n.reverse();
			}
			for ((i = a.length) - (e = u.length) < 0 && (n = u, u = a, a = n, e = i), i = 0; e;) i = (a[--e] = a[e] + u[e] + i) / Co | 0, a[e] = Co === a[e] ? 0 : a[e] % Co;
			return i && (a = [i].concat(a), ++s), L(t, a, s);
		}, f.precision = f.sd = function(t, e) {
			var n, r, i, o = this;
			if (null != t && t !== !!t) return Yo(t, 1, zo), null == e ? e = p : Yo(e, 0, 8), P(new N(o), t, e);
			if (!(n = o.c)) return null;
			if (r = (i = n.length - 1) * Ro + 1, i = n[i]) {
				for (; i % 10 == 0; i /= 10, r--);
				for (i = n[0]; i >= 10; i /= 10, r++);
			}
			return t && o.e + 1 > r && (r = o.e + 1), r;
		}, f.shiftedBy = function(t) {
			return Yo(t, -9007199254740991, Ao), this.times("1e" + t);
		}, f.squareRoot = f.sqrt = function() {
			var t, e, r, i, o, s = this, a = s.c, u = s.s, l = s.e, c = g + 4, h = new N("0.5");
			if (1 !== u || !a || !a[0]) return new N(!u || u < 0 && (!a || a[0]) ? NaN : a ? s : 1 / 0);
			if (0 == (u = Math.sqrt(+O(s))) || u == 1 / 0 ? (((e = Go(a)).length + l) % 2 == 0 && (e += "0"), u = Math.sqrt(+e), l = qo((l + 1) / 2) - (l < 0 || l % 2), r = new N(e = u == 1 / 0 ? "5e" + l : (e = u.toExponential()).slice(0, e.indexOf("e") + 1) + l)) : r = new N(u + ""), r.c[0]) {
				for ((u = (l = r.e) + c) < 3 && (u = 0);;) if (o = r, r = h.times(o.plus(n(s, o, c, 1))), Go(o.c).slice(0, u) === (e = Go(r.c)).slice(0, u)) {
					if (r.e < l && --u, "9999" != (e = e.slice(u - 3, u + 1)) && (i || "4999" != e)) {
						+e && (+e.slice(1) || "5" != e.charAt(0)) || (P(r, r.e + g + 2, 1), t = !r.times(r).eq(s));
						break;
					}
					if (!i && (P(o, o.e + g + 2, 0), o.times(o).eq(s))) {
						r = o;
						break;
					}
					c += 4, u += 4, i = 1;
				}
			}
			return P(r, r.e + g + 1, p, t);
		}, f.toExponential = function(t, e) {
			return null != t && (Yo(t, 0, zo), t++), M(this, t, e, 1);
		}, f.toFixed = function(t, e) {
			return null != t && (Yo(t, 0, zo), t = t + this.e + 1), M(this, t, e);
		}, f.toFormat = function(t, e, n) {
			var r, i = this;
			if (null == n) null != t && e && "object" == typeof e ? (n = e, e = null) : t && "object" == typeof t ? (n = t, t = e = null) : n = b;
			else if ("object" != typeof n) throw Error(Oo + "Argument not an object: " + n);
			if (r = i.toFixed(t, e), i.c) {
				var o, s = r.split("."), a = +n.groupSize, u = +n.secondaryGroupSize, l = n.groupSeparator || "", c = s[0], h = s[1], f = i.s < 0, d = f ? c.slice(1) : c, g = d.length;
				if (u && (o = a, a = u, u = o, g -= o), a > 0 && g > 0) {
					for (o = g % a || a, c = d.substr(0, o); o < g; o += a) c += l + d.substr(o, a);
					u > 0 && (c += l + d.slice(o)), f && (c = "-" + c);
				}
				r = h ? c + (n.decimalSeparator || "") + ((u = +n.fractionGroupSize) ? h.replace(new RegExp("\\d{" + u + "}\\B", "g"), "$&" + (n.fractionGroupSeparator || "")) : h) : c;
			}
			return (n.prefix || "") + r + (n.suffix || "");
		}, f.toFraction = function(t) {
			var e, r, i, o, s, a, u, l, c, h, f, g, y = this, v = y.c;
			if (null != t && (!(u = new N(t)).isInteger() && (u.c || 1 !== u.s) || u.lt(d))) throw Error(Oo + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + O(u));
			if (!v) return new N(y);
			for (e = new N(d), c = r = new N(d), i = l = new N(d), g = Go(v), s = e.e = g.length - y.e - 1, e.c[0] = Do[(a = s % Ro) < 0 ? Ro + a : a], t = !t || u.comparedTo(e) > 0 ? s > 0 ? e : c : u, a = _, _ = 1 / 0, u = new N(g), l.c[0] = 0; h = n(u, e, 0, 1), 1 != (o = r.plus(h.times(i))).comparedTo(t);) r = i, i = o, c = l.plus(h.times(o = c)), l = o, e = u.minus(h.times(o = e)), u = o;
			return o = n(t.minus(r), i, 0, 1), l = l.plus(o.times(c)), r = r.plus(o.times(i)), l.s = c.s = y.s, f = n(c, i, s *= 2, p).minus(y).abs().comparedTo(n(l, r, s, p).minus(y).abs()) < 1 ? [c, i] : [l, r], _ = a, f;
		}, f.toNumber = function() {
			return +O(this);
		}, f.toPrecision = function(t, e) {
			return null != t && Yo(t, 1, zo), M(this, t, e, 2);
		}, f.toString = function(t) {
			var e, n = this, i = n.s, o = n.e;
			return null === o ? i ? (e = "Infinity", i < 0 && (e = "-" + e)) : e = "NaN" : (null == t ? e = o <= y || o >= v ? Xo(Go(n.c), o) : Uo(Go(n.c), o, "0") : 10 === t && I ? e = Uo(Go((n = P(new N(n), g + o + 1, p)).c), n.e, "0") : (Yo(t, 2, k.length, "Base"), e = r(Uo(Go(n.c), o, "0"), 10, t, i, !0)), i < 0 && n.c[0] && (e = "-" + e)), e;
		}, f.valueOf = f.toJSON = function() {
			return O(this);
		}, f._isBigNumber = !0, f[Symbol.toStringTag] = "BigNumber", f[Symbol.for("nodejs.util.inspect.custom")] = f.valueOf, null != e && N.set(e), N;
	}();
	function Ho(t) {
		return Ho = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
			return typeof t;
		} : function(t) {
			return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
		}, Ho(t);
	}
	function Zo(t, e, n) {
		return (e = function(t) {
			var e = function(t) {
				if ("object" != Ho(t) || !t) return t;
				var e = t[Symbol.toPrimitive];
				if (void 0 !== e) {
					var n = e.call(t, "string");
					if ("object" != Ho(n)) return n;
					throw new TypeError("@@toPrimitive must return a primitive value.");
				}
				return String(t);
			}(t);
			return "symbol" == Ho(e) ? e : e + "";
		}(e)) in t ? Object.defineProperty(t, e, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : t[e] = n, t;
	}
	let Jo, Ko, Qo;
	var ts = class {
		constructor(t) {
			Zo(this, "key", void 0), Zo(this, "left", null), Zo(this, "right", null), this.key = t;
		}
	}, es = class extends ts {
		constructor(t) {
			super(t);
		}
	}, ns = class {
		constructor() {
			Zo(this, "size", 0), Zo(this, "modificationCount", 0), Zo(this, "splayCount", 0);
		}
		splay(t) {
			const e = this.root;
			if (null == e) return this.compare(t, t), -1;
			let n = null, r = null, i = null, o = null, s = e;
			const a = this.compare;
			let u;
			for (;;) if (u = a(s.key, t), u > 0) {
				let e = s.left;
				if (null == e) break;
				if (u = a(e.key, t), u > 0 && (s.left = e.right, e.right = s, s = e, e = s.left, null == e)) break;
				null == n ? r = s : n.left = s, n = s, s = e;
			} else {
				if (!(u < 0)) break;
				{
					let e = s.right;
					if (null == e) break;
					if (u = a(e.key, t), u < 0 && (s.right = e.left, e.left = s, s = e, e = s.right, null == e)) break;
					null == i ? o = s : i.right = s, i = s, s = e;
				}
			}
			return null != i && (i.right = s.left, s.left = o), null != n && (n.left = s.right, s.right = r), this.root !== s && (this.root = s, this.splayCount++), u;
		}
		splayMin(t) {
			let e = t, n = e.left;
			for (; null != n;) {
				const t = n;
				e.left = t.right, t.right = e, e = t, n = e.left;
			}
			return e;
		}
		splayMax(t) {
			let e = t, n = e.right;
			for (; null != n;) {
				const t = n;
				e.right = t.left, t.left = e, e = t, n = e.right;
			}
			return e;
		}
		_delete(t) {
			if (null == this.root) return null;
			if (0 != this.splay(t)) return null;
			let e = this.root;
			const n = e, r = e.left;
			if (this.size--, null == r) this.root = e.right;
			else {
				const t = e.right;
				e = this.splayMax(r), e.right = t, this.root = e;
			}
			return this.modificationCount++, n;
		}
		addNewRoot(t, e) {
			this.size++, this.modificationCount++;
			const n = this.root;
			null != n ? (e < 0 ? (t.left = n, t.right = n.right, n.right = null) : (t.right = n, t.left = n.left, n.left = null), this.root = t) : this.root = t;
		}
		_first() {
			const t = this.root;
			return null == t ? null : (this.root = this.splayMin(t), this.root);
		}
		_last() {
			const t = this.root;
			return null == t ? null : (this.root = this.splayMax(t), this.root);
		}
		clear() {
			this.root = null, this.size = 0, this.modificationCount++;
		}
		has(t) {
			return this.validKey(t) && 0 == this.splay(t);
		}
		defaultCompare() {
			return (t, e) => t < e ? -1 : t > e ? 1 : 0;
		}
		wrap() {
			return {
				getRoot: () => this.root,
				setRoot: (t) => {
					this.root = t;
				},
				getSize: () => this.size,
				getModificationCount: () => this.modificationCount,
				getSplayCount: () => this.splayCount,
				setSplayCount: (t) => {
					this.splayCount = t;
				},
				splay: (t) => this.splay(t),
				has: (t) => this.has(t)
			};
		}
	}, rs = (Ko = Symbol.iterator, Jo = Symbol.toStringTag, class t extends ns {
		constructor(t, e) {
			super(), Zo(this, "root", null), Zo(this, "compare", void 0), Zo(this, "validKey", void 0), Zo(this, Jo, "[object Set]"), this.compare = t ?? this.defaultCompare(), this.validKey = e ?? ((t) => null != t && null != t);
		}
		delete(t) {
			return !!this.validKey(t) && null != this._delete(t);
		}
		deleteAll(t) {
			for (const e of t) this.delete(e);
		}
		forEach(t) {
			const e = this[Symbol.iterator]();
			let n;
			for (; n = e.next(), !n.done;) t(n.value, n.value, this);
		}
		add(t) {
			const e = this.splay(t);
			return 0 != e && this.addNewRoot(new es(t), e), this;
		}
		addAndReturn(t) {
			const e = this.splay(t);
			return 0 != e && this.addNewRoot(new es(t), e), this.root.key;
		}
		addAll(t) {
			for (const e of t) this.add(e);
		}
		isEmpty() {
			return null == this.root;
		}
		isNotEmpty() {
			return null != this.root;
		}
		single() {
			if (0 == this.size) throw "Bad state: No element";
			if (this.size > 1) throw "Bad state: Too many element";
			return this.root.key;
		}
		first() {
			if (0 == this.size) throw "Bad state: No element";
			return this._first().key;
		}
		last() {
			if (0 == this.size) throw "Bad state: No element";
			return this._last().key;
		}
		lastBefore(t) {
			if (null == t) throw "Invalid arguments(s)";
			if (null == this.root) return null;
			if (this.splay(t) < 0) return this.root.key;
			let e = this.root.left;
			if (null == e) return null;
			let n = e.right;
			for (; null != n;) e = n, n = e.right;
			return e.key;
		}
		firstAfter(t) {
			if (null == t) throw "Invalid arguments(s)";
			if (null == this.root) return null;
			if (this.splay(t) > 0) return this.root.key;
			let e = this.root.right;
			if (null == e) return null;
			let n = e.left;
			for (; null != n;) e = n, n = e.left;
			return e.key;
		}
		retainAll(e) {
			const n = new t(this.compare, this.validKey), r = this.modificationCount;
			for (const t of e) {
				if (r != this.modificationCount) throw "Concurrent modification during iteration.";
				this.validKey(t) && 0 == this.splay(t) && n.add(this.root.key);
			}
			n.size != this.size && (this.root = n.root, this.size = n.size, this.modificationCount++);
		}
		lookup(t) {
			return this.validKey(t) ? 0 != this.splay(t) ? null : this.root.key : null;
		}
		intersection(e) {
			const n = new t(this.compare, this.validKey);
			for (const t of this) e.has(t) && n.add(t);
			return n;
		}
		difference(e) {
			const n = new t(this.compare, this.validKey);
			for (const t of this) e.has(t) || n.add(t);
			return n;
		}
		union(t) {
			const e = this.clone();
			return e.addAll(t), e;
		}
		clone() {
			const e = new t(this.compare, this.validKey);
			return e.size = this.size, e.root = this.copyNode(this.root), e;
		}
		copyNode(t) {
			if (null == t) return null;
			const e = new es(t.key);
			return function t(e, n) {
				let r, i;
				do {
					if (r = e.left, i = e.right, null != r) {
						const e = new es(r.key);
						n.left = e, t(r, e);
					}
					if (null != i) {
						const t = new es(i.key);
						n.right = t, e = i, n = t;
					}
				} while (null != i);
			}(t, e), e;
		}
		toSet() {
			return this.clone();
		}
		entries() {
			return new ss(this.wrap());
		}
		keys() {
			return this[Symbol.iterator]();
		}
		values() {
			return this[Symbol.iterator]();
		}
		[Ko]() {
			return new os(this.wrap());
		}
	}), is = (Qo = Symbol.iterator, class {
		constructor(t) {
			Zo(this, "tree", void 0), Zo(this, "path", new Array()), Zo(this, "modificationCount", null), Zo(this, "splayCount", void 0), this.tree = t, this.splayCount = t.getSplayCount();
		}
		[Qo]() {
			return this;
		}
		next() {
			return this.moveNext() ? {
				done: !1,
				value: this.current()
			} : {
				done: !0,
				value: null
			};
		}
		current() {
			if (!this.path.length) return null;
			const t = this.path[this.path.length - 1];
			return this.getValue(t);
		}
		rebuildPath(t) {
			this.path.splice(0, this.path.length), this.tree.splay(t), this.path.push(this.tree.getRoot()), this.splayCount = this.tree.getSplayCount();
		}
		findLeftMostDescendent(t) {
			for (; null != t;) this.path.push(t), t = t.left;
		}
		moveNext() {
			if (this.modificationCount != this.tree.getModificationCount()) {
				if (null == this.modificationCount) {
					this.modificationCount = this.tree.getModificationCount();
					let t = this.tree.getRoot();
					for (; null != t;) this.path.push(t), t = t.left;
					return this.path.length > 0;
				}
				throw "Concurrent modification during iteration.";
			}
			if (!this.path.length) return !1;
			this.splayCount != this.tree.getSplayCount() && this.rebuildPath(this.path[this.path.length - 1].key);
			let t = this.path[this.path.length - 1], e = t.right;
			if (null != e) {
				for (; null != e;) this.path.push(e), e = e.left;
				return !0;
			}
			for (this.path.pop(); this.path.length && this.path[this.path.length - 1].right === t;) t = this.path.pop();
			return this.path.length > 0;
		}
	}), os = class extends is {
		getValue(t) {
			return t.key;
		}
	}, ss = class extends is {
		getValue(t) {
			return [t.key, t.key];
		}
	}, as = a({
		difference: () => qs,
		intersection: () => Fs,
		setPrecision: () => Gs,
		union: () => Ds,
		xor: () => zs
	}), us = (t) => () => t, ls = (t) => {
		const e = t ? (e, n) => n.minus(e).abs().isLessThanOrEqualTo(t) : us(!1);
		return (t, n) => e(t, n) ? 0 : t.comparedTo(n);
	};
	function cs(t) {
		const e = t ? (e, n, r, i, o) => e.exponentiatedBy(2).isLessThanOrEqualTo(i.minus(n).exponentiatedBy(2).plus(o.minus(r).exponentiatedBy(2)).times(t)) : us(!1);
		return (t, n, r) => {
			const i = t.x, o = t.y, s = r.x, a = r.y, u = o.minus(a).times(n.x.minus(s)).minus(i.minus(s).times(n.y.minus(a)));
			return e(u, i, o, s, a) ? 0 : u.comparedTo(0);
		};
	}
	var hs = (t) => t, fs = (t) => {
		if (t) {
			const e = new rs(ls(t)), n = new rs(ls(t)), r = (t, e) => e.addAndReturn(t), i = (t) => ({
				x: r(t.x, e),
				y: r(t.y, n)
			});
			return i({
				x: new Vo(0),
				y: new Vo(0)
			}), i;
		}
		return hs;
	}, ds = (t) => ({
		set: (t) => {
			gs = ds(t);
		},
		reset: () => ds(t),
		compare: ls(t),
		snap: fs(t),
		orient: cs(t)
	}), gs = ds(), ps = (t, e) => t.ll.x.isLessThanOrEqualTo(e.x) && e.x.isLessThanOrEqualTo(t.ur.x) && t.ll.y.isLessThanOrEqualTo(e.y) && e.y.isLessThanOrEqualTo(t.ur.y), ys = (t, e) => {
		if (e.ur.x.isLessThan(t.ll.x) || t.ur.x.isLessThan(e.ll.x) || e.ur.y.isLessThan(t.ll.y) || t.ur.y.isLessThan(e.ll.y)) return null;
		const n = t.ll.x.isLessThan(e.ll.x) ? e.ll.x : t.ll.x, r = t.ur.x.isLessThan(e.ur.x) ? t.ur.x : e.ur.x;
		return {
			ll: {
				x: n,
				y: t.ll.y.isLessThan(e.ll.y) ? e.ll.y : t.ll.y
			},
			ur: {
				x: r,
				y: t.ur.y.isLessThan(e.ur.y) ? t.ur.y : e.ur.y
			}
		};
	}, vs = (t, e) => t.x.times(e.y).minus(t.y.times(e.x)), ms = (t, e) => t.x.times(e.x).plus(t.y.times(e.y)), _s = (t) => ms(t, t).sqrt(), xs = (t, e, n) => {
		const r = {
			x: e.x.minus(t.x),
			y: e.y.minus(t.y)
		}, i = {
			x: n.x.minus(t.x),
			y: n.y.minus(t.y)
		};
		return vs(i, r).div(_s(i)).div(_s(r));
	}, Es = (t, e, n) => {
		const r = {
			x: e.x.minus(t.x),
			y: e.y.minus(t.y)
		}, i = {
			x: n.x.minus(t.x),
			y: n.y.minus(t.y)
		};
		return ms(i, r).div(_s(i)).div(_s(r));
	}, ws = (t, e, n) => e.y.isZero() ? null : {
		x: t.x.plus(e.x.div(e.y).times(n.minus(t.y))),
		y: n
	}, bs = (t, e, n) => e.x.isZero() ? null : {
		x: n,
		y: t.y.plus(e.y.div(e.x).times(n.minus(t.x)))
	}, ks = class t {
		static compare(e, n) {
			const r = t.comparePoints(e.point, n.point);
			return 0 !== r ? r : (e.point !== n.point && e.link(n), e.isLeft !== n.isLeft ? e.isLeft ? 1 : -1 : Ts.compare(e.segment, n.segment));
		}
		static comparePoints(t, e) {
			return t.x.isLessThan(e.x) ? -1 : t.x.isGreaterThan(e.x) ? 1 : t.y.isLessThan(e.y) ? -1 : t.y.isGreaterThan(e.y) ? 1 : 0;
		}
		constructor(t, e) {
			Zo(this, "point", void 0), Zo(this, "isLeft", void 0), Zo(this, "segment", void 0), Zo(this, "otherSE", void 0), Zo(this, "consumedBy", void 0), void 0 === t.events ? t.events = [this] : t.events.push(this), this.point = t, this.isLeft = e;
		}
		link(t) {
			if (t.point === this.point) throw new Error("Tried to link already linked events");
			const e = t.point.events;
			for (let n = 0, r = e.length; n < r; n++) {
				const t = e[n];
				this.point.events.push(t), t.point = this.point;
			}
			this.checkForConsuming();
		}
		checkForConsuming() {
			const t = this.point.events.length;
			for (let e = 0; e < t; e++) {
				const n = this.point.events[e];
				if (void 0 === n.segment.consumedBy) for (let r = e + 1; r < t; r++) {
					const t = this.point.events[r];
					void 0 === t.consumedBy && n.otherSE.point.events === t.otherSE.point.events && n.segment.consume(t.segment);
				}
			}
		}
		getAvailableLinkedEvents() {
			const t = [];
			for (let e = 0, n = this.point.events.length; e < n; e++) {
				const n = this.point.events[e];
				n !== this && !n.segment.ringOut && n.segment.isInResult() && t.push(n);
			}
			return t;
		}
		getLeftmostComparator(t) {
			const e = /* @__PURE__ */ new Map(), n = (n) => {
				const r = n.otherSE;
				e.set(n, {
					sine: xs(this.point, t.point, r.point),
					cosine: Es(this.point, t.point, r.point)
				});
			};
			return (t, r) => {
				e.has(t) || n(t), e.has(r) || n(r);
				const { sine: i, cosine: o } = e.get(t), { sine: s, cosine: a } = e.get(r);
				return i.isGreaterThanOrEqualTo(0) && s.isGreaterThanOrEqualTo(0) ? o.isLessThan(a) ? 1 : o.isGreaterThan(a) ? -1 : 0 : i.isLessThan(0) && s.isLessThan(0) ? o.isLessThan(a) ? -1 : o.isGreaterThan(a) ? 1 : 0 : s.isLessThan(i) ? -1 : s.isGreaterThan(i) ? 1 : 0;
			};
		}
	}, Is = class t {
		static factory(e) {
			const n = [];
			for (let r = 0, i = e.length; r < i; r++) {
				const i = e[r];
				if (!i.isInResult() || i.ringOut) continue;
				let o = null, s = i.leftSE, a = i.rightSE;
				const u = [s], l = s.point, c = [];
				for (; o = s, s = a, u.push(s), s.point !== l;) for (;;) {
					const e = s.getAvailableLinkedEvents();
					if (0 === e.length) {
						const t = u[0].point, e = u[u.length - 1].point;
						throw new Error(`Unable to complete output ring starting at [${t.x}, ${t.y}]. Last matching segment found ends at [${e.x}, ${e.y}].`);
					}
					if (1 === e.length) {
						a = e[0].otherSE;
						break;
					}
					let r = null;
					for (let t = 0, n = c.length; t < n; t++) if (c[t].point === s.point) {
						r = t;
						break;
					}
					if (null !== r) {
						const e = c.splice(r)[0], i = u.splice(e.index);
						i.unshift(i[0].otherSE), n.push(new t(i.reverse()));
						continue;
					}
					c.push({
						index: u.length,
						point: s.point
					});
					const i = s.getLeftmostComparator(o);
					a = e.sort(i)[0].otherSE;
					break;
				}
				n.push(new t(u));
			}
			return n;
		}
		constructor(t) {
			Zo(this, "events", void 0), Zo(this, "poly", void 0), Zo(this, "_isExteriorRing", void 0), Zo(this, "_enclosingRing", void 0), this.events = t;
			for (let e = 0, n = t.length; e < n; e++) t[e].segment.ringOut = this;
			this.poly = null;
		}
		getGeom() {
			let t = this.events[0].point;
			const e = [t];
			for (let u = 1, l = this.events.length - 1; u < l; u++) {
				const n = this.events[u].point, r = this.events[u + 1].point;
				0 !== gs.orient(n, t, r) && (e.push(n), t = n);
			}
			if (1 === e.length) return null;
			const n = e[0], r = e[1];
			0 === gs.orient(n, t, r) && e.shift(), e.push(e[0]);
			const i = this.isExteriorRing() ? 1 : -1, o = this.isExteriorRing() ? 0 : e.length - 1, s = this.isExteriorRing() ? e.length : -1, a = [];
			for (let u = o; u != s; u += i) a.push([e[u].x.toNumber(), e[u].y.toNumber()]);
			return a;
		}
		isExteriorRing() {
			if (void 0 === this._isExteriorRing) {
				const t = this.enclosingRing();
				this._isExteriorRing = !t || !t.isExteriorRing();
			}
			return this._isExteriorRing;
		}
		enclosingRing() {
			return void 0 === this._enclosingRing && (this._enclosingRing = this._calcEnclosingRing()), this._enclosingRing;
		}
		_calcEnclosingRing() {
			let t = this.events[0];
			for (let r = 1, i = this.events.length; r < i; r++) {
				const e = this.events[r];
				ks.compare(t, e) > 0 && (t = e);
			}
			let e = t.segment.prevInResult(), n = e ? e.prevInResult() : null;
			for (;;) {
				if (!e) return null;
				if (!n) return e.ringOut;
				if (n.ringOut !== e.ringOut) return n.ringOut?.enclosingRing() !== e.ringOut ? e.ringOut : e.ringOut?.enclosingRing();
				e = n.prevInResult(), n = e ? e.prevInResult() : null;
			}
		}
	}, Ns = class {
		constructor(t) {
			Zo(this, "exteriorRing", void 0), Zo(this, "interiorRings", void 0), this.exteriorRing = t, t.poly = this, this.interiorRings = [];
		}
		addInterior(t) {
			this.interiorRings.push(t), t.poly = this;
		}
		getGeom() {
			const t = this.exteriorRing.getGeom();
			if (null === t) return null;
			const e = [t];
			for (let n = 0, r = this.interiorRings.length; n < r; n++) {
				const t = this.interiorRings[n].getGeom();
				null !== t && e.push(t);
			}
			return e;
		}
	}, Ms = class {
		constructor(t) {
			Zo(this, "rings", void 0), Zo(this, "polys", void 0), this.rings = t, this.polys = this._composePolys(t);
		}
		getGeom() {
			const t = [];
			for (let e = 0, n = this.polys.length; e < n; e++) {
				const n = this.polys[e].getGeom();
				null !== n && t.push(n);
			}
			return t;
		}
		_composePolys(t) {
			const e = [];
			for (let n = 0, r = t.length; n < r; n++) {
				const r = t[n];
				if (!r.poly) if (r.isExteriorRing()) e.push(new Ns(r));
				else {
					const t = r.enclosingRing();
					t?.poly || e.push(new Ns(t)), t?.poly?.addInterior(r);
				}
			}
			return e;
		}
	}, Ss = class {
		constructor(t, e = Ts.compare) {
			Zo(this, "queue", void 0), Zo(this, "tree", void 0), Zo(this, "segments", void 0), this.queue = t, this.tree = new rs(e), this.segments = [];
		}
		process(t) {
			const e = t.segment, n = [];
			if (t.consumedBy) return t.isLeft ? this.queue.delete(t.otherSE) : this.tree.delete(e), n;
			t.isLeft && this.tree.add(e);
			let r = e, i = e;
			do
				r = this.tree.lastBefore(r);
			while (null != r && null != r.consumedBy);
			do
				i = this.tree.firstAfter(i);
			while (null != i && null != i.consumedBy);
			if (t.isLeft) {
				let o = null;
				if (r) {
					const t = r.getIntersection(e);
					if (null !== t && (e.isAnEndpoint(t) || (o = t), !r.isAnEndpoint(t))) {
						const e = this._splitSafely(r, t);
						for (let t = 0, r = e.length; t < r; t++) n.push(e[t]);
					}
				}
				let s = null;
				if (i) {
					const t = i.getIntersection(e);
					if (null !== t && (e.isAnEndpoint(t) || (s = t), !i.isAnEndpoint(t))) {
						const e = this._splitSafely(i, t);
						for (let t = 0, r = e.length; t < r; t++) n.push(e[t]);
					}
				}
				if (null !== o || null !== s) {
					let t = null;
					t = null === o ? s : null === s || ks.comparePoints(o, s) <= 0 ? o : s, this.queue.delete(e.rightSE), n.push(e.rightSE);
					const r = e.split(t);
					for (let e = 0, i = r.length; e < i; e++) n.push(r[e]);
				}
				n.length > 0 ? (this.tree.delete(e), n.push(t)) : (this.segments.push(e), e.prev = r);
			} else {
				if (r && i) {
					const t = r.getIntersection(i);
					if (null !== t) {
						if (!r.isAnEndpoint(t)) {
							const e = this._splitSafely(r, t);
							for (let t = 0, r = e.length; t < r; t++) n.push(e[t]);
						}
						if (!i.isAnEndpoint(t)) {
							const e = this._splitSafely(i, t);
							for (let t = 0, r = e.length; t < r; t++) n.push(e[t]);
						}
					}
				}
				this.tree.delete(e);
			}
			return n;
		}
		_splitSafely(t, e) {
			this.tree.delete(t);
			const n = t.rightSE;
			this.queue.delete(n);
			const r = t.split(e);
			return r.push(n), void 0 === t.consumedBy && this.tree.add(t), r;
		}
	}, Ls = new class {
		constructor() {
			Zo(this, "type", void 0), Zo(this, "numMultiPolys", void 0);
		}
		run(t, e, n) {
			Ls.type = t;
			const r = [new As(e, !0)];
			for (let a = 0, u = n.length; a < u; a++) r.push(new As(n[a], !1));
			if (Ls.numMultiPolys = r.length, "difference" === Ls.type) {
				const t = r[0];
				let e = 1;
				for (; e < r.length;) null !== ys(r[e].bbox, t.bbox) ? e++ : r.splice(e, 1);
			}
			if ("intersection" === Ls.type) for (let a = 0, u = r.length; a < u; a++) {
				const t = r[a];
				for (let e = a + 1, n = r.length; e < n; e++) if (null === ys(t.bbox, r[e].bbox)) return [];
			}
			const i = new rs(ks.compare);
			for (let a = 0, u = r.length; a < u; a++) {
				const t = r[a].getSweepEvents();
				for (let e = 0, n = t.length; e < n; e++) i.add(t[e]);
			}
			const o = new Ss(i);
			let s = null;
			for (0 != i.size && (s = i.first(), i.delete(s)); s;) {
				const t = o.process(s);
				for (let e = 0, n = t.length; e < n; e++) {
					const n = t[e];
					void 0 === n.consumedBy && i.add(n);
				}
				0 != i.size ? (s = i.first(), i.delete(s)) : s = null;
			}
			return gs.reset(), new Ms(Is.factory(o.segments)).getGeom();
		}
	}(), Ps = Ls, Os = 0, Ts = class t {
		static compare(t, e) {
			const n = t.leftSE.point.x, r = e.leftSE.point.x, i = t.rightSE.point.x, o = e.rightSE.point.x;
			if (o.isLessThan(n)) return 1;
			if (i.isLessThan(r)) return -1;
			const s = t.leftSE.point.y, a = e.leftSE.point.y, u = t.rightSE.point.y, l = e.rightSE.point.y;
			if (n.isLessThan(r)) {
				if (a.isLessThan(s) && a.isLessThan(u)) return 1;
				if (a.isGreaterThan(s) && a.isGreaterThan(u)) return -1;
				const n = t.comparePoint(e.leftSE.point);
				if (n < 0) return 1;
				if (n > 0) return -1;
				const r = e.comparePoint(t.rightSE.point);
				return 0 !== r ? r : -1;
			}
			if (n.isGreaterThan(r)) {
				if (s.isLessThan(a) && s.isLessThan(l)) return -1;
				if (s.isGreaterThan(a) && s.isGreaterThan(l)) return 1;
				const n = e.comparePoint(t.leftSE.point);
				if (0 !== n) return n;
				const r = t.comparePoint(e.rightSE.point);
				return r < 0 ? 1 : r > 0 ? -1 : 1;
			}
			if (s.isLessThan(a)) return -1;
			if (s.isGreaterThan(a)) return 1;
			if (i.isLessThan(o)) {
				const n = e.comparePoint(t.rightSE.point);
				if (0 !== n) return n;
			}
			if (i.isGreaterThan(o)) {
				const n = t.comparePoint(e.rightSE.point);
				if (n < 0) return 1;
				if (n > 0) return -1;
			}
			if (!i.eq(o)) {
				const t = u.minus(s), e = i.minus(n), c = l.minus(a), h = o.minus(r);
				if (t.isGreaterThan(e) && c.isLessThan(h)) return 1;
				if (t.isLessThan(e) && c.isGreaterThan(h)) return -1;
			}
			return i.isGreaterThan(o) ? 1 : i.isLessThan(o) || u.isLessThan(l) ? -1 : u.isGreaterThan(l) ? 1 : t.id < e.id ? -1 : t.id > e.id ? 1 : 0;
		}
		constructor(t, e, n, r) {
			Zo(this, "id", void 0), Zo(this, "leftSE", void 0), Zo(this, "rightSE", void 0), Zo(this, "rings", void 0), Zo(this, "windings", void 0), Zo(this, "ringOut", void 0), Zo(this, "consumedBy", void 0), Zo(this, "prev", void 0), Zo(this, "_prevInResult", void 0), Zo(this, "_beforeState", void 0), Zo(this, "_afterState", void 0), Zo(this, "_isInResult", void 0), this.id = ++Os, this.leftSE = t, t.segment = this, t.otherSE = e, this.rightSE = e, e.segment = this, e.otherSE = t, this.rings = n, this.windings = r;
		}
		static fromRing(e, n, r) {
			let i, o, s;
			const a = ks.comparePoints(e, n);
			if (a < 0) i = e, o = n, s = 1;
			else {
				if (!(a > 0)) throw new Error(`Tried to create degenerate segment at [${e.x}, ${e.y}]`);
				i = n, o = e, s = -1;
			}
			const u = new ks(i, !0), l = new ks(o, !1);
			return new t(u, l, [r], [s]);
		}
		replaceRightSE(t) {
			this.rightSE = t, this.rightSE.segment = this, this.rightSE.otherSE = this.leftSE, this.leftSE.otherSE = this.rightSE;
		}
		bbox() {
			const t = this.leftSE.point.y, e = this.rightSE.point.y;
			return {
				ll: {
					x: this.leftSE.point.x,
					y: t.isLessThan(e) ? t : e
				},
				ur: {
					x: this.rightSE.point.x,
					y: t.isGreaterThan(e) ? t : e
				}
			};
		}
		vector() {
			return {
				x: this.rightSE.point.x.minus(this.leftSE.point.x),
				y: this.rightSE.point.y.minus(this.leftSE.point.y)
			};
		}
		isAnEndpoint(t) {
			return t.x.eq(this.leftSE.point.x) && t.y.eq(this.leftSE.point.y) || t.x.eq(this.rightSE.point.x) && t.y.eq(this.rightSE.point.y);
		}
		comparePoint(t) {
			return gs.orient(this.leftSE.point, t, this.rightSE.point);
		}
		getIntersection(t) {
			const e = this.bbox(), n = t.bbox(), r = ys(e, n);
			if (null === r) return null;
			const i = this.leftSE.point, o = this.rightSE.point, s = t.leftSE.point, a = t.rightSE.point, u = ps(e, s) && 0 === this.comparePoint(s), l = ps(n, i) && 0 === t.comparePoint(i), c = ps(e, a) && 0 === this.comparePoint(a), h = ps(n, o) && 0 === t.comparePoint(o);
			if (l && u) return h && !c ? o : !h && c ? a : null;
			if (l) return c && i.x.eq(a.x) && i.y.eq(a.y) ? null : i;
			if (u) return h && o.x.eq(s.x) && o.y.eq(s.y) ? null : s;
			if (h && c) return null;
			if (h) return o;
			if (c) return a;
			const f = ((t, e, n, r) => {
				if (e.x.isZero()) return bs(n, r, t.x);
				if (r.x.isZero()) return bs(t, e, n.x);
				if (e.y.isZero()) return ws(n, r, t.y);
				if (r.y.isZero()) return ws(t, e, n.y);
				const i = vs(e, r);
				if (i.isZero()) return null;
				const o = {
					x: n.x.minus(t.x),
					y: n.y.minus(t.y)
				}, s = vs(o, e).div(i), a = vs(o, r).div(i), u = t.x.plus(a.times(e.x)), l = n.x.plus(s.times(r.x)), c = t.y.plus(a.times(e.y)), h = n.y.plus(s.times(r.y));
				return {
					x: u.plus(l).div(2),
					y: c.plus(h).div(2)
				};
			})(i, this.vector(), s, t.vector());
			return null === f ? null : ps(r, f) ? gs.snap(f) : null;
		}
		split(e) {
			const n = [], r = void 0 !== e.events, i = new ks(e, !0), o = new ks(e, !1), s = this.rightSE;
			this.replaceRightSE(o), n.push(o), n.push(i);
			const a = new t(i, s, this.rings.slice(), this.windings.slice());
			return ks.comparePoints(a.leftSE.point, a.rightSE.point) > 0 && a.swapEvents(), ks.comparePoints(this.leftSE.point, this.rightSE.point) > 0 && this.swapEvents(), r && (i.checkForConsuming(), o.checkForConsuming()), n;
		}
		swapEvents() {
			const t = this.rightSE;
			this.rightSE = this.leftSE, this.leftSE = t, this.leftSE.isLeft = !0, this.rightSE.isLeft = !1;
			for (let e = 0, n = this.windings.length; e < n; e++) this.windings[e] *= -1;
		}
		consume(e) {
			let n = this, r = e;
			for (; n.consumedBy;) n = n.consumedBy;
			for (; r.consumedBy;) r = r.consumedBy;
			const i = t.compare(n, r);
			if (0 !== i) {
				if (i > 0) {
					const t = n;
					n = r, r = t;
				}
				if (n.prev === r) {
					const t = n;
					n = r, r = t;
				}
				for (let t = 0, e = r.rings.length; t < e; t++) {
					const e = r.rings[t], i = r.windings[t], o = n.rings.indexOf(e);
					-1 === o ? (n.rings.push(e), n.windings.push(i)) : n.windings[o] += i;
				}
				r.rings = null, r.windings = null, r.consumedBy = n, r.leftSE.consumedBy = n.leftSE, r.rightSE.consumedBy = n.rightSE;
			}
		}
		prevInResult() {
			return void 0 !== this._prevInResult || (this.prev ? this.prev.isInResult() ? this._prevInResult = this.prev : this._prevInResult = this.prev.prevInResult() : this._prevInResult = null), this._prevInResult;
		}
		beforeState() {
			if (void 0 !== this._beforeState) return this._beforeState;
			if (this.prev) {
				const t = this.prev.consumedBy || this.prev;
				this._beforeState = t.afterState();
			} else this._beforeState = {
				rings: [],
				windings: [],
				multiPolys: []
			};
			return this._beforeState;
		}
		afterState() {
			if (void 0 !== this._afterState) return this._afterState;
			const t = this.beforeState();
			this._afterState = {
				rings: t.rings.slice(0),
				windings: t.windings.slice(0),
				multiPolys: []
			};
			const e = this._afterState.rings, n = this._afterState.windings, r = this._afterState.multiPolys;
			for (let s = 0, a = this.rings.length; s < a; s++) {
				const t = this.rings[s], r = this.windings[s], i = e.indexOf(t);
				-1 === i ? (e.push(t), n.push(r)) : n[i] += r;
			}
			const i = [], o = [];
			for (let s = 0, a = e.length; s < a; s++) {
				if (0 === n[s]) continue;
				const t = e[s], r = t.poly;
				if (-1 === o.indexOf(r)) if (t.isExterior) i.push(r);
				else {
					-1 === o.indexOf(r) && o.push(r);
					const e = i.indexOf(t.poly);
					-1 !== e && i.splice(e, 1);
				}
			}
			for (let s = 0, a = i.length; s < a; s++) {
				const t = i[s].multiPoly;
				-1 === r.indexOf(t) && r.push(t);
			}
			return this._afterState;
		}
		isInResult() {
			if (this.consumedBy) return !1;
			if (void 0 !== this._isInResult) return this._isInResult;
			const t = this.beforeState().multiPolys, e = this.afterState().multiPolys;
			switch (Ps.type) {
				case "union": {
					const n = 0 === t.length, r = 0 === e.length;
					this._isInResult = n !== r;
					break;
				}
				case "intersection": {
					let n, r;
					t.length < e.length ? (n = t.length, r = e.length) : (n = e.length, r = t.length), this._isInResult = r === Ps.numMultiPolys && n < r;
					break;
				}
				case "xor": {
					const n = Math.abs(t.length - e.length);
					this._isInResult = n % 2 == 1;
					break;
				}
				case "difference": {
					const n = (t) => 1 === t.length && t[0].isSubject;
					this._isInResult = n(t) !== n(e);
					break;
				}
			}
			return this._isInResult;
		}
	}, Cs = class {
		constructor(t, e, n) {
			if (Zo(this, "poly", void 0), Zo(this, "isExterior", void 0), Zo(this, "segments", void 0), Zo(this, "bbox", void 0), !Array.isArray(t) || 0 === t.length) throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
			if (this.poly = e, this.isExterior = n, this.segments = [], "number" != typeof t[0][0] || "number" != typeof t[0][1]) throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
			const r = gs.snap({
				x: new Vo(t[0][0]),
				y: new Vo(t[0][1])
			});
			this.bbox = {
				ll: {
					x: r.x,
					y: r.y
				},
				ur: {
					x: r.x,
					y: r.y
				}
			};
			let i = r;
			for (let o = 1, s = t.length; o < s; o++) {
				if ("number" != typeof t[o][0] || "number" != typeof t[o][1]) throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
				const e = gs.snap({
					x: new Vo(t[o][0]),
					y: new Vo(t[o][1])
				});
				e.x.eq(i.x) && e.y.eq(i.y) || (this.segments.push(Ts.fromRing(i, e, this)), e.x.isLessThan(this.bbox.ll.x) && (this.bbox.ll.x = e.x), e.y.isLessThan(this.bbox.ll.y) && (this.bbox.ll.y = e.y), e.x.isGreaterThan(this.bbox.ur.x) && (this.bbox.ur.x = e.x), e.y.isGreaterThan(this.bbox.ur.y) && (this.bbox.ur.y = e.y), i = e);
			}
			r.x.eq(i.x) && r.y.eq(i.y) || this.segments.push(Ts.fromRing(i, r, this));
		}
		getSweepEvents() {
			const t = [];
			for (let e = 0, n = this.segments.length; e < n; e++) {
				const n = this.segments[e];
				t.push(n.leftSE), t.push(n.rightSE);
			}
			return t;
		}
	}, Rs = class {
		constructor(t, e) {
			if (Zo(this, "multiPoly", void 0), Zo(this, "exteriorRing", void 0), Zo(this, "interiorRings", void 0), Zo(this, "bbox", void 0), !Array.isArray(t)) throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
			this.exteriorRing = new Cs(t[0], this, !0), this.bbox = {
				ll: {
					x: this.exteriorRing.bbox.ll.x,
					y: this.exteriorRing.bbox.ll.y
				},
				ur: {
					x: this.exteriorRing.bbox.ur.x,
					y: this.exteriorRing.bbox.ur.y
				}
			}, this.interiorRings = [];
			for (let n = 1, r = t.length; n < r; n++) {
				const e = new Cs(t[n], this, !1);
				e.bbox.ll.x.isLessThan(this.bbox.ll.x) && (this.bbox.ll.x = e.bbox.ll.x), e.bbox.ll.y.isLessThan(this.bbox.ll.y) && (this.bbox.ll.y = e.bbox.ll.y), e.bbox.ur.x.isGreaterThan(this.bbox.ur.x) && (this.bbox.ur.x = e.bbox.ur.x), e.bbox.ur.y.isGreaterThan(this.bbox.ur.y) && (this.bbox.ur.y = e.bbox.ur.y), this.interiorRings.push(e);
			}
			this.multiPoly = e;
		}
		getSweepEvents() {
			const t = this.exteriorRing.getSweepEvents();
			for (let e = 0, n = this.interiorRings.length; e < n; e++) {
				const n = this.interiorRings[e].getSweepEvents();
				for (let e = 0, r = n.length; e < r; e++) t.push(n[e]);
			}
			return t;
		}
	}, As = class {
		constructor(t, e) {
			if (Zo(this, "isSubject", void 0), Zo(this, "polys", void 0), Zo(this, "bbox", void 0), !Array.isArray(t)) throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
			try {
				"number" == typeof t[0][0][0] && (t = [t]);
			} catch (n) {}
			this.polys = [], this.bbox = {
				ll: {
					x: new Vo(Number.POSITIVE_INFINITY),
					y: new Vo(Number.POSITIVE_INFINITY)
				},
				ur: {
					x: new Vo(Number.NEGATIVE_INFINITY),
					y: new Vo(Number.NEGATIVE_INFINITY)
				}
			};
			for (let r = 0, i = t.length; r < i; r++) {
				const e = new Rs(t[r], this);
				e.bbox.ll.x.isLessThan(this.bbox.ll.x) && (this.bbox.ll.x = e.bbox.ll.x), e.bbox.ll.y.isLessThan(this.bbox.ll.y) && (this.bbox.ll.y = e.bbox.ll.y), e.bbox.ur.x.isGreaterThan(this.bbox.ur.x) && (this.bbox.ur.x = e.bbox.ur.x), e.bbox.ur.y.isGreaterThan(this.bbox.ur.y) && (this.bbox.ur.y = e.bbox.ur.y), this.polys.push(e);
			}
			this.isSubject = e;
		}
		getSweepEvents() {
			const t = [];
			for (let e = 0, n = this.polys.length; e < n; e++) {
				const n = this.polys[e].getSweepEvents();
				for (let e = 0, r = n.length; e < r; e++) t.push(n[e]);
			}
			return t;
		}
	}, Ds = (t, ...e) => Ps.run("union", t, e), Fs = (t, ...e) => Ps.run("intersection", t, e), zs = (t, ...e) => Ps.run("xor", t, e), qs = (t, ...e) => Ps.run("difference", t, e), Gs = gs.set;
	function Bs(t) {
		const e = [];
		if (ft(t, (t) => {
			e.push(t.coordinates);
		}), e.length < 2) throw new Error("Must have at least two features");
		const n = t.features[0].properties || {}, r = qs(e[0], ...e.slice(1));
		return 0 === r.length ? null : 1 === r.length ? m(r[0], n) : I(r, n);
	}
	function Ys(t) {
		if (!t) throw new Error("geojson is required");
		var e = [];
		return gt(t, function(t) {
			e.push(t);
		}), w(e);
	}
	function js(t, e = {}) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		const { propertyName: n } = e;
		Z(t, "Polygon", "dissolve");
		const r = [];
		if (!n) return Ys(I(Ds.apply(null, t.features.map(function(t) {
			return t.geometry.coordinates;
		}))));
		{
			const e = {};
			lt(t, function(t) {
				t.properties && (Object.prototype.hasOwnProperty.call(e, t.properties[n]) || (e[t.properties[n]] = []), e[t.properties[n]].push(t));
			});
			const i = Object.keys(e);
			for (let t = 0; t < i.length; t++) {
				const o = I(Ds.apply(null, e[i[t]].map(function(t) {
					return t.geometry.coordinates;
				})));
				o && o.properties && (o.properties[n] = i[t], r.push(o));
			}
		}
		return Ys(w(r));
	}
	function Xs(t, e, n = 2) {
		const r = j(t), i = j(e), o = r[0] - i[0], s = r[1] - i[1];
		return 1 === n ? Math.abs(o) + Math.abs(s) : Math.pow(Math.pow(o, n) + Math.pow(s, n), 1 / n);
	}
	function Us(t, e) {
		var n, r;
		const i = (e = e || {}).threshold || 1e4, o = e.p || 2, s = null != (n = e.binary) && n, a = e.alpha || -1, u = null != (r = e.standardization) && r, l = [];
		lt(t, (t) => {
			l.push(Ei(t));
		});
		const c = [];
		for (let h = 0; h < l.length; h++) c[h] = [];
		for (let h = 0; h < l.length; h++) for (let t = h; t < l.length; t++) {
			h === t && (c[h][t] = 0);
			const e = Xs(l[h], l[t], o);
			c[h][t] = e, c[t][h] = e;
		}
		for (let h = 0; h < l.length; h++) for (let t = 0; t < l.length; t++) {
			const e = c[h][t];
			0 !== e && (c[h][t] = s ? e <= i ? 1 : 0 : e <= i ? Math.pow(e, a) : 0);
		}
		if (u) for (let h = 0; h < l.length; h++) {
			const t = c[h].reduce((t, e) => t + e, 0);
			for (let e = 0; e < l.length; e++) c[h][e] = c[h][e] / t;
		}
		return c;
	}
	function Vs(t, e, n = {}) {
		const r = j(t), i = j(e);
		i[0] += i[0] - r[0] > 180 ? -360 : r[0] - i[0] > 180 ? 360 : 0;
		return A(function(t, e, n) {
			const r = n = void 0 === n ? h : Number(n), i = t[1] * Math.PI / 180, o = e[1] * Math.PI / 180, s = o - i;
			let a = Math.abs(e[0] - t[0]) * Math.PI / 180;
			a > Math.PI && (a -= 2 * Math.PI);
			const u = Math.log(Math.tan(o / 2 + Math.PI / 4) / Math.tan(i / 2 + Math.PI / 4)), l = Math.abs(u) > 1e-11 ? s / u : Math.cos(i);
			return Math.sqrt(s * s + l * l * a * a) * r;
		}(r, i), "meters", n.units);
	}
	function Hs(t, e, n, r = {}) {
		const i = e < 0;
		let o = A(Math.abs(e), r.units, "meters");
		i && (o = -Math.abs(o));
		const s = j(t), a = function(t, e, n, r) {
			const i = e / (r = void 0 === r ? h : Number(r)), o = t[0] * Math.PI / 180, s = R(t[1]), a = R(n), u = i * Math.cos(a);
			let l = s + u;
			Math.abs(l) > Math.PI / 2 && (l = l > 0 ? Math.PI - l : -Math.PI - l);
			const c = Math.log(Math.tan(l / 2 + Math.PI / 4) / Math.tan(s / 2 + Math.PI / 4)), f = Math.abs(c) > 1e-11 ? u / c : Math.cos(s);
			return [(180 * (o + i * Math.sin(a) / f) / Math.PI + 540) % 360 - 180, 180 * l / Math.PI];
		}(s, o, n);
		return a[0] += a[0] - s[0] > 180 ? -360 : s[0] - a[0] > 180 ? 360 : 0, y(a, r.properties);
	}
	function Zs(t, e, n) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		const r = n.pivot, i = n.mutate;
		if (!t) throw new Error("geojson is required");
		if (null == e || isNaN(e)) throw new Error("angle is required");
		if (0 === e) return t;
		const o = null != r ? r : Ei(t);
		return !1 !== i && void 0 !== i || (t = Ci(t)), ot(t, function(t) {
			const n = et(o, t) + e, r = Vs(o, t), i = X(Hs(o, r, n));
			t[0] = i[0], t[1] = i[1];
		}), q(t), t;
	}
	function Ws(t, e, n, r) {
		let i = (r = r || {}).steps || 64;
		const o = r.units || "kilometers";
		let s = r.angle || 0;
		const a = r.pivot || t, u = r.properties || {};
		if (!t) throw new Error("center is required");
		if (!e) throw new Error("xSemiAxis is required");
		if (!n) throw new Error("ySemiAxis is required");
		if (!z(r)) throw new Error("options must be an object");
		if (!F(i)) throw new Error("steps must be a number");
		if (!F(s)) throw new Error("angle must be a number");
		const l = j(Zs(y(j(t)), s, { pivot: a }));
		s = -90 + s, i = Math.ceil(i / 4);
		let c = [], h = [];
		const f = e, d = n, g = d, p = (f - d) / (Math.PI / 2), v = (f + d) * Math.PI / 4, _ = i;
		let x = 0, E = 0;
		for (let y = 0; y < i; y++) E += x, x = 0 === p ? v / _ / g : (-(p * E + g) + Math.sqrt(Math.pow(p * E + g, 2) - .5 * p * 4 * (-v / _))) / (.5 * p * 2), 0 != E && c.push(E);
		h.push(0);
		for (let y = 0; y < c.length; y++) h.push(c[y]);
		h.push(Math.PI / 2);
		for (let y = 0; y < c.length; y++) h.push(Math.PI - c[c.length - y - 1]);
		h.push(Math.PI);
		for (let y = 0; y < c.length; y++) h.push(Math.PI + c[y]);
		h.push(3 * Math.PI / 2);
		for (let y = 0; y < c.length; y++) h.push(2 * Math.PI - c[c.length - y - 1]);
		h.push(0);
		const w = [];
		for (const y of h) {
			const t = Math.atan2(d * Math.sin(y), f * Math.cos(y)), e = Math.sqrt(Math.pow(f, 2) * Math.pow(d, 2) / (Math.pow(f * Math.sin(t), 2) + Math.pow(d * Math.cos(t), 2)));
			w.push(K(l, e, s + C(t), { units: o }).geometry.coordinates);
		}
		return m([w], u);
	}
	function $s(t) {
		return Ct(Mt(t));
	}
	function Js(t) {
		const e = [];
		return "FeatureCollection" === t.type ? lt(t, function(t) {
			ot(t, function(n) {
				e.push(y(n, t.properties));
			});
		}) : "Feature" === t.type ? ot(t, function(n) {
			e.push(y(n, t.properties));
		}) : ot(t, function(t) {
			e.push(y(t));
		}), w(e);
	}
	function Ks(t, e) {
		var n;
		if (!z(e = e || {})) throw new Error("options is invalid");
		const r = null != (n = e.mutate) && n;
		if (!t) throw new Error("geojson is required");
		return !1 !== r && void 0 !== r || (t = Ci(t)), ot(t, function(t) {
			var e = t[0];
			t[0] = t[1], t[1] = e;
		}), t;
	}
	function Qs(t) {
		const e = Math.pow(10, 6), n = [];
		for (let r = 0; r < t.length; r++) {
			const i = t[r];
			void 0 !== i && (n[r] = Math.round((i + Number.EPSILON) * e) / e);
		}
		return n;
	}
	const ta = Math.PI / 180, ea = 180 / Math.PI;
	var na = class t {
		constructor(t, e) {
			Zo(this, "lon", void 0), Zo(this, "lat", void 0), Zo(this, "x", void 0), Zo(this, "y", void 0), this.lon = t, this.lat = e, this.x = ta * t, this.y = ta * e;
		}
		view() {
			return String(this.lon).slice(0, 4) + "," + String(this.lat).slice(0, 4);
		}
		antipode() {
			const e = -1 * this.lat, n = this.lon < 0 ? 180 + this.lon : -1 * (180 - this.lon);
			return new t(n, e);
		}
	}, ra = class {
		constructor(t) {
			Zo(this, "properties", {}), Zo(this, "geometries", []), t && (this.properties = t);
		}
		json() {
			if (0 === this.geometries.length) return {
				type: "Feature",
				geometry: {
					type: "LineString",
					coordinates: null
				},
				properties: this.properties
			};
			if (1 === this.geometries.length) {
				const t = this.geometries[0];
				return t ? {
					type: "Feature",
					geometry: {
						type: "LineString",
						coordinates: t.coords
					},
					properties: this.properties
				} : {
					type: "Feature",
					geometry: {
						type: "LineString",
						coordinates: []
					},
					properties: this.properties
				};
			}
			return {
				type: "Feature",
				geometry: {
					type: "MultiLineString",
					coordinates: this.geometries.filter((t) => void 0 !== t).map((t) => t.coords)
				},
				properties: this.properties
			};
		}
		wkt() {
			if (0 === this.geometries.length) return "";
			let t = [];
			for (const e of this.geometries) {
				if (!e || 0 === e.coords.length) {
					t.push("LINESTRING EMPTY");
					continue;
				}
				const n = e.coords.filter((t) => void 0 !== t).map((t) => `${t[0] ?? 0} ${t[1] ?? 0}`);
				0 === n.length ? t.push("LINESTRING EMPTY") : t.push(`LINESTRING(${n.join(",")})`);
			}
			return t.join("; ");
		}
	}, ia = class {
		constructor() {
			Zo(this, "coords", []), Zo(this, "length", 0);
		}
		move_to(t) {
			this.length++, this.coords.push(t);
		}
	}, oa = class {
		constructor(t, e, n) {
			if (Zo(this, "start", void 0), Zo(this, "end", void 0), Zo(this, "properties", void 0), Zo(this, "g", void 0), !t || void 0 === t.x || void 0 === t.y) throw new Error("GreatCircle constructor expects two args: start and end objects with x and y properties");
			if (!e || void 0 === e.x || void 0 === e.y) throw new Error("GreatCircle constructor expects two args: start and end objects with x and y properties");
			this.start = new na(t.x, t.y), this.end = new na(e.x, e.y), this.properties = n || {};
			const r = this.start.x - this.end.x, i = this.start.y - this.end.y, o = Math.pow(Math.sin(i / 2), 2) + Math.cos(this.start.y) * Math.cos(this.end.y) * Math.pow(Math.sin(r / 2), 2);
			if (this.g = 2 * Math.asin(Math.sqrt(o)), this.g === Math.PI) throw new Error("it appears " + this.start.view() + " and " + this.end.view() + " are 'antipodal', e.g diametrically opposite, thus there is no single route but rather infinite");
			if (isNaN(this.g)) throw new Error("could not calculate great circle between " + t + " and " + e);
		}
		interpolate(t) {
			const e = Math.sin((1 - t) * this.g) / Math.sin(this.g), n = Math.sin(t * this.g) / Math.sin(this.g), r = e * Math.cos(this.start.y) * Math.cos(this.start.x) + n * Math.cos(this.end.y) * Math.cos(this.end.x), i = e * Math.cos(this.start.y) * Math.sin(this.start.x) + n * Math.cos(this.end.y) * Math.sin(this.end.x), o = e * Math.sin(this.start.y) + n * Math.sin(this.end.y), s = ea * Math.atan2(o, Math.sqrt(Math.pow(r, 2) + Math.pow(i, 2)));
			return [ea * Math.atan2(i, r), s];
		}
		Arc(t, e) {
			let n = [];
			if (!t || t <= 2) n.push([this.start.lon, this.start.lat]), n.push([this.end.lon, this.end.lat]);
			else {
				const e = 1 / (t - 1);
				for (let r = 0; r < t; ++r) {
					const t = e * r, i = this.interpolate(t);
					n.push(i);
				}
			}
			let r = !1, i = 0;
			const o = e?.offset ?? 10, s = 180 - o, a = -180 + o, u = 360 - o;
			for (let h = 1; h < n.length; ++h) {
				const t = n[h - 1]?.[0] ?? 0, e = n[h]?.[0] ?? 0, o = Math.abs(e - t);
				o > u && (e > s && t < a || t > s && e < a) ? r = !0 : o > i && (i = o);
			}
			const l = [];
			if (r && i < o) {
				let t = [];
				l.push(t);
				for (let e = 0; e < n.length; ++e) {
					const r = parseFloat((n[e]?.[0] ?? 0).toString());
					if (e > 0 && Math.abs(r - (n[e - 1]?.[0] ?? 0)) > u) {
						const i = parseFloat((n[e - 1]?.[0] ?? 0).toString()), o = parseFloat((n[e - 1]?.[1] ?? 0).toString()), u = parseFloat((n[e]?.[0] ?? 0).toString()), c = parseFloat((n[e]?.[1] ?? 0).toString());
						if (i > -180 && i < a && 180 === u && e + 1 < n.length && (n[e - 1]?.[0] ?? 0) > -180 && (n[e - 1]?.[0] ?? 0) < a) {
							t.push([-180, n[e]?.[1] ?? 0]), e++, t.push([n[e]?.[0] ?? 0, n[e]?.[1] ?? 0]);
							continue;
						}
						if (i > s && i < 180 && -180 === u && e + 1 < n.length && (n[e - 1]?.[0] ?? 0) > s && (n[e - 1]?.[0] ?? 0) < 180) {
							t.push([180, n[e]?.[1] ?? 0]), e++, t.push([n[e]?.[0] ?? 0, n[e]?.[1] ?? 0]);
							continue;
						}
						if (i <= 180 && u >= 180 && i < u) {
							const r = (180 - i) / (u - i), a = r * c + (1 - r) * o;
							t.push([(n[e - 1]?.[0] ?? 0) > s ? 180 : -180, a]), t = [], t.push([(n[e - 1]?.[0] ?? 0) > s ? -180 : 180, a]), l.push(t);
						} else t = [], l.push(t);
						t.push([r, n[e]?.[1] ?? 0]);
					} else t.push([n[e]?.[0] ?? 0, n[e]?.[1] ?? 0]);
				}
			} else {
				const t = [];
				l.push(t);
				for (let e = 0; e < n.length; ++e) t.push([n[e]?.[0] ?? 0, n[e]?.[1] ?? 0]);
			}
			const c = new ra(this.properties);
			for (let h = 0; h < l.length; ++h) {
				const t = new ia();
				c.geometries.push(t);
				const e = l[h];
				if (e) for (let n = 0; n < e.length; ++n) {
					const r = e[n];
					r && t.move_to(Qs([r[0], r[1]]));
				}
			}
			return c;
		}
	};
	function sa(t, e, n = {}) {
		if ("object" != typeof n) throw new Error("options is invalid");
		const { properties: r = {}, npoints: i = 100, offset: o = 10 } = n, s = j(t), a = j(e);
		return s[0] === a[0] && s[1] === a[1] ? x(Array(i).fill([s[0], s[1]]), r) : new oa({
			x: s[0],
			y: s[1]
		}, {
			x: a[0],
			y: a[1]
		}, r || {}).Arc(i, { offset: o }).json();
	}
	function aa(t, e = {}) {
		const n = [];
		if (ft(t, (t) => {
			n.push(t.coordinates);
		}), n.length < 2) throw new Error("Must specify at least 2 geometries");
		const r = Fs(n[0], ...n.slice(1));
		return 0 === r.length ? null : 1 === r.length ? m(r[0], e.properties) : I(r, e.properties);
	}
	function ua(t, e, n = {}) {
		const r = JSON.stringify(n.properties || {}), [i, o, s, a] = t, u = (o + a) / 2, l = (i + s) / 2, c = 2 * e / Q([i, u], [s, u], n) * (s - i), h = 2 * e / Q([l, o], [l, a], n) * (a - o), f = c / 2, d = 2 * f, g = Math.sqrt(3) / 2 * h, p = s - i, y = a - o, v = 3 / 4 * d, m = g, _ = (p - d) / (d - f / 2), x = Math.floor(_), E = (x * v - f / 2 - p) / 2 - f / 2 + v / 2, b = Math.floor((y - g) / g);
		let k = (y - b * g) / 2;
		const I = b * g - y > g / 2;
		I && (k -= g / 4);
		const N = [], M = [];
		for (let w = 0; w < 6; w++) {
			const t = 2 * Math.PI / 6 * w;
			N.push(Math.cos(t)), M.push(Math.sin(t));
		}
		const S = [];
		for (let L = 0; L <= x; L++) for (let t = 0; t <= b; t++) {
			const e = L % 2 == 1;
			if (0 === t && e) continue;
			if (0 === t && I) continue;
			const s = L * v + i - E;
			let a = t * m + o + k;
			if (e && (a -= g / 2), !0 === n.triangles) ca([s, a], c / 2, h / 2, JSON.parse(r), N, M).forEach(function(t) {
				n.mask ? aa(w([n.mask, t])) && S.push(t) : S.push(t);
			});
			else {
				const t = la([s, a], c / 2, h / 2, JSON.parse(r), N, M);
				n.mask ? aa(w([n.mask, t])) && S.push(t) : S.push(t);
			}
		}
		return w(S);
	}
	function la(t, e, n, r, i, o) {
		const s = [];
		for (let a = 0; a < 6; a++) {
			const r = t[0] + e * i[a], u = t[1] + n * o[a];
			s.push([r, u]);
		}
		return s.push(s[0].slice()), m([s], r);
	}
	function ca(t, e, n, r, i, o) {
		const s = [];
		for (let a = 0; a < 6; a++) {
			const u = [];
			u.push(t), u.push([t[0] + e * i[a], t[1] + n * o[a]]), u.push([t[0] + e * i[(a + 1) % 6], t[1] + n * o[(a + 1) % 6]]), u.push(t), s.push(m([u], r));
		}
		return s;
	}
	function ha(t, e, n = {}) {
		n.mask && !n.units && (n.units = "kilometers");
		for (var r = [], i = t[0], o = t[1], s = t[2], a = t[3], u = e / Q([i, o], [s, o], n) * (s - i), l = e / Q([i, o], [i, a], n) * (a - o), c = s - i, h = a - o, f = Math.floor(c / u), d = (h - Math.floor(h / l) * l) / 2, g = i + (c - f * u) / 2; g <= s;) {
			for (var p = o + d; p <= a;) {
				var v = y([g, p], n.properties);
				n.mask ? $n(v, n.mask) && r.push(v) : r.push(v), p += l;
			}
			g += u;
		}
		return w(r);
	}
	function fa(t, e, n, r = {}) {
		const i = [], o = t[0], s = t[1], a = t[2], u = t[3], l = a - o, c = A(e, r.units, "degrees"), h = u - s, f = A(n, r.units, "degrees"), d = Math.floor(Math.abs(l) / c), g = Math.floor(Math.abs(h) / f), p = (h - g * f) / 2;
		let y = o + (l - d * c) / 2;
		for (let v = 0; v < d; v++) {
			let t = s + p;
			for (let e = 0; e < g; e++) {
				const e = m([[
					[y, t],
					[y, t + f],
					[y + c, t + f],
					[y + c, t],
					[y, t]
				]], r.properties);
				r.mask ? Cn(r.mask, e) && i.push(e) : i.push(e), t += f;
			}
			y += c;
		}
		return w(i);
	}
	function da(t, e, n = {}) {
		return fa(t, e, e, n);
	}
	function ga(t, e, n = {}) {
		for (var r = [], i = e / Q([t[0], t[1]], [t[2], t[1]], n) * (t[2] - t[0]), o = e / Q([t[0], t[1]], [t[0], t[3]], n) * (t[3] - t[1]), s = 0, a = t[0]; a <= t[2];) {
			for (var u = 0, l = t[1]; l <= t[3];) {
				var c = null, h = null;
				s % 2 == 0 && u % 2 == 0 ? (c = m([[
					[a, l],
					[a, l + o],
					[a + i, l],
					[a, l]
				]], n.properties), h = m([[
					[a, l + o],
					[a + i, l + o],
					[a + i, l],
					[a, l + o]
				]], n.properties)) : s % 2 == 0 && u % 2 == 1 ? (c = m([[
					[a, l],
					[a + i, l + o],
					[a + i, l],
					[a, l]
				]], n.properties), h = m([[
					[a, l],
					[a, l + o],
					[a + i, l + o],
					[a, l]
				]], n.properties)) : u % 2 == 0 && s % 2 == 1 ? (c = m([[
					[a, l],
					[a, l + o],
					[a + i, l + o],
					[a, l]
				]], n.properties), h = m([[
					[a, l],
					[a + i, l + o],
					[a + i, l],
					[a, l]
				]], n.properties)) : u % 2 == 1 && s % 2 == 1 && (c = m([[
					[a, l],
					[a, l + o],
					[a + i, l],
					[a, l]
				]], n.properties), h = m([[
					[a, l + o],
					[a + i, l + o],
					[a + i, l],
					[a, l + o]
				]], n.properties)), n.mask ? (aa(w([n.mask, c])) && r.push(c), aa(w([n.mask, h])) && r.push(h)) : (r.push(c), r.push(h)), l += o, u++;
			}
			s++, a += i;
		}
		return w(r);
	}
	function pa(t, e, n) {
		var r, i, o, s;
		if ("object" != typeof (n = n || {})) throw new Error("options is invalid");
		if (!t) throw new Error("points is required");
		if (Z(t, "Point", "input must contain Points"), !e) throw new Error("cellSize is required");
		var a, u = null != (r = n.gridType) ? r : "square", l = null != (i = n.property) ? i : "elevation", c = null != (o = n.weight) ? o : 1, h = null != (s = n.bbox) ? s : Mt(t);
		if (void 0 !== c && "number" != typeof c) throw new Error("weight must be a number");
		switch (G(h), u) {
			case "point":
			case "points":
				a = ha(h, e, n);
				break;
			case "square":
			case "squares":
				a = da(h, e, n);
				break;
			case "hex":
			case "hexes":
				a = ua(h, e, n);
				break;
			case "triangle":
			case "triangles":
				a = ga(h, e, n);
				break;
			default: throw new Error("invalid gridType");
		}
		var f = [];
		return lt(a, function(e) {
			var r = 0, i = 0;
			lt(t, function(t) {
				var o, s, a = Q("point" === u ? e : Ei(e), t, n);
				if (void 0 !== l && (s = null == (o = t.properties) ? void 0 : o[l]), void 0 === s && (s = t.geometry.coordinates[2]), void 0 === s) throw new Error("zValue is missing");
				0 === a && (r = s);
				var h = 1 / Math.pow(a, c);
				i += h, r += h * s;
			});
			var o = Ci(e);
			o.properties ?? (o.properties = {}), o.properties[l] = r / i, f.push(o);
		}), w(f);
	}
	var ya = Object.defineProperty, va = Object.getOwnPropertySymbols, ma = Object.prototype.hasOwnProperty, _a = Object.prototype.propertyIsEnumerable, xa = (t, e, n) => e in t ? ya(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n, Ea = (t, e) => {
		for (var n in e || (e = {})) ma.call(e, n) && xa(t, n, e[n]);
		if (va) for (var n of va(e)) _a.call(e, n) && xa(t, n, e[n]);
		return t;
	};
	function wa(t, e, n) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		const r = n.zProperty || "elevation", i = n.commonProperties || {}, o = n.breaksProperties || [];
		if (Z(t, "Point", "Input must contain Points"), !e) throw new Error("breaks is required");
		if (!Array.isArray(e)) throw new Error("breaks is not an Array");
		if (!z(i)) throw new Error("commonProperties is not an Object");
		if (!Array.isArray(o)) throw new Error("breaksProperties is not an Array");
		const s = function(t, e = {}) {
			if (!z(e)) throw new Error("options is invalid");
			const { zProperty: n = "elevation", flip: r = !1, flags: i = !1 } = e;
			Z(t, "Point", "input must contain Points");
			for (var o = function(t, e) {
				var n = {};
				lt(t, (t) => {
					var e = X(t)[1];
					n[e] || (n[e] = []), n[e].push(t);
				});
				const r = [];
				for (const i of Object.values(n)) r.push(i.sort((t, e) => X(t)[0] - X(e)[0]));
				return r.sort(e ? (t, e) => X(t[0])[1] - X(e[0])[1] : (t, e) => X(e[0])[1] - X(t[0])[1]), r;
			}(t, r), s = [], a = 0; a < o.length; a++) {
				for (var u = o[a], l = [], c = 0; c < u.length; c++) {
					var h = u[c];
					null == h.properties && (h.properties = {}), h.properties[n] ? l.push(h.properties[n]) : l.push(0), !0 === i && (h.properties.matrixPosition = [a, c]);
				}
				s.push(l);
			}
			return s;
		}(t, {
			zProperty: r,
			flip: !0
		}), a = s[0].length;
		if (s.length < 2 || a < 2) throw new Error("Matrix of points must be at least 2x2");
		for (let l = 1; l < s.length; l++) if (s[l].length !== a) throw new Error("Matrix of points is not uniform in the x dimension");
		let u = function(t, e, n) {
			const r = [];
			let i;
			for (let o = 1; o < e.length; o++) {
				1 === o && (i = ba(t, +e[0]));
				const s = +e[o], a = +e[o - 1], u = ba(t, s), l = u.map((t) => t.map((t) => [t[0], t[1]]).reverse()), c = Na(Ia(ka(i.concat(l), t)));
				if (0 === c.length && t[0][0] < s && t[0][0] >= a) {
					const e = t[0].length, n = t.length;
					c.push([[
						[0, 0],
						[e - 1, 0],
						[e - 1, n - 1],
						[0, n - 1],
						[0, 0]
					]]);
				}
				r.push({
					groupedRings: c,
					[n]: a + "-" + s
				}), i = u;
			}
			return r;
		}(s, e, r);
		return u = function(t, e, n) {
			const r = Mt(n), i = r[2] - r[0], o = r[3] - r[1], s = r[0], a = r[1], u = e[0].length - 1, l = e.length - 1, c = i / u, h = o / l;
			return t.map(function(t) {
				return t.groupedRings = t.groupedRings.map(function(t) {
					return t.map(function(t) {
						return t.map((t) => [t[0] * c + s, t[1] * h + a]);
					});
				}), t;
			});
		}(u, s, t), w(u.map((t, e) => {
			if (o[e] && !z(o[e])) throw new Error("Each mappedProperty is required to be an Object");
			const n = Ea(Ea({}, i), o[e]);
			return n[r] = t[r], I(t.groupedRings, n);
		}));
	}
	function ba(t, e) {
		const n = [], r = t[0].length, i = t.length;
		for (let s = 0; s < i - 1; s++) for (let i = 0; i < r - 1; i++) {
			const r = t[s + 1][i + 1], a = t[s][i + 1], u = t[s][i], l = t[s + 1][i];
			switch ((l >= e ? 8 : 0) | (r >= e ? 4 : 0) | (a >= e ? 2 : 0) | (u >= e ? 1 : 0)) {
				case 0:
				case 15: continue;
				case 1:
					n.push([[i + o(u, a), s], [i, s + o(u, l)]]);
					break;
				case 2:
					n.push([[i + 1, s + o(a, r)], [i + o(u, a), s]]);
					break;
				case 3:
					n.push([[i + 1, s + o(a, r)], [i, s + o(u, l)]]);
					break;
				case 4:
					n.push([[i + o(l, r), s + 1], [i + 1, s + o(a, r)]]);
					break;
				case 5:
					(l + r + a + u) / 4 >= e ? n.push([[i + o(l, r), s + 1], [i, s + o(u, l)]], [[i + o(u, a), s], [i + 1, s + o(a, r)]]) : n.push([[i + o(l, r), s + 1], [i + 1, s + o(a, r)]], [[i + o(u, a), s], [i, s + o(u, l)]]);
					break;
				case 6:
					n.push([[i + o(l, r), s + 1], [i + o(u, a), s]]);
					break;
				case 7:
					n.push([[i + o(l, r), s + 1], [i, s + o(u, l)]]);
					break;
				case 8:
					n.push([[i, s + o(u, l)], [i + o(l, r), s + 1]]);
					break;
				case 9:
					n.push([[i + o(u, a), s], [i + o(l, r), s + 1]]);
					break;
				case 10:
					(l + r + a + u) / 4 >= e ? n.push([[i, s + o(u, l)], [i + o(u, a), s]], [[i + 1, s + o(a, r)], [i + o(l, r), s + 1]]) : n.push([[i, s + o(u, l)], [i + o(l, r), s + 1]], [[i + 1, s + o(a, r)], [i + o(u, a), s]]);
					break;
				case 11:
					n.push([[i + 1, s + o(a, r)], [i + o(l, r), s + 1]]);
					break;
				case 12:
					n.push([[i, s + o(u, l)], [i + 1, s + o(a, r)]]);
					break;
				case 13:
					n.push([[i + o(u, a), s], [i + 1, s + o(a, r)]]);
					break;
				case 14: n.push([[i, s + o(u, l)], [i + o(u, a), s]]);
			}
		}
		return n;
		function o(t, n) {
			if (t === n) return .5;
			let r = (e - t) / (n - t);
			return r > 1 ? 1 : r < 0 ? 0 : r;
		}
	}
	function ka(t, e) {
		const n = e.length, r = e[0].length, i = [], o = [];
		for (; t.length > 0;) {
			const e = [...t.shift()];
			let n;
			i.push(e);
			do {
				n = !1;
				for (let r = 0; r < t.length; r++) {
					const i = t[r];
					if (i[0][0] === e[e.length - 1][0] && i[0][1] === e[e.length - 1][1]) {
						n = !0, e.push(i[1]), t.splice(r, 1);
						break;
					}
					if (i[1][0] === e[0][0] && i[1][1] === e[0][1]) {
						n = !0, e.unshift(i[0]), t.splice(r, 1);
						break;
					}
				}
			} while (n);
		}
		for (; i.length > 0;) {
			const t = i[0];
			if (t[0][0] === t[t.length - 1][0] && t[0][1] === t[t.length - 1][1]) {
				o.push(t), i.shift();
				continue;
			}
			const e = t[t.length - 1];
			let s, a;
			if (0 === e[0] && 0 !== e[1]) s = La(i, (t) => 0 === t[0][0] && t[0][1] < e[1], (t, e) => e[0][1] - t[0][1]), a = [0, 0];
			else if (0 === e[1] && e[0] !== r - 1) s = La(i, (t) => 0 === t[0][1] && t[0][0] > e[0], (t, e) => t[0][0] - e[0][0]), a = [r - 1, 0];
			else if (e[0] === r - 1 && e[1] !== n - 1) s = La(i, (t) => t[0][0] === r - 1 && t[0][1] > e[1], (t, e) => t[0][1] - e[0][1]), a = [r - 1, n - 1];
			else {
				if (e[1] !== n - 1 || 0 === e[0]) throw new Error("Contour not closed but is not along an edge");
				s = La(i, (t) => t[0][1] === n - 1 && t[0][0] < e[0], (t, e) => e[0][0] - t[0][0]), a = [0, n - 1];
			}
			if (-1 === s) t.push(a);
			else if (0 === s) t.push([t[0][0], t[0][1]]), o.push(t), i.shift();
			else {
				const e = i[s];
				i.splice(s, 1);
				for (const n of e) t.push(n);
			}
		}
		for (let s = 0; s < o.length; s++) o[s].length < 4 && (o.splice(s, 1), s--);
		return o;
	}
	function Ia(t) {
		const e = t.map(function(t) {
			return {
				ring: t,
				area: wt(m([t]))
			};
		});
		return e.sort(function(t, e) {
			return e.area - t.area;
		}), e.map(function(t) {
			return t.ring;
		});
	}
	function Na(t) {
		const e = t.map((t) => ({
			lrCoordinates: t,
			grouped: !1
		})), n = [];
		for (; !Sa(e);) for (let t = 0; t < e.length; t++) if (!e[t].grouped) {
			const r = [];
			r.push(e[t].lrCoordinates), e[t].grouped = !0;
			const i = m([e[t].lrCoordinates]);
			t: for (let n = t + 1; n < e.length; n++) if (!e[n].grouped) {
				const t = m([e[n].lrCoordinates]);
				if (Ma(t, i)) {
					for (let e = 1; e < r.length; e++) if (Ma(t, m([r[e]]))) continue t;
					r.push(e[n].lrCoordinates), e[n].grouped = !0;
				}
			}
			n.push(r);
		}
		return n;
	}
	function Ma(t, e) {
		const n = Js(t);
		for (let r = 0; r < n.features.length; r++) if (!Zt(n.features[r], e)) return !1;
		return !0;
	}
	function Sa(t) {
		for (let e = 0; e < t.length; e++) if (!1 === t[e].grouped) return !1;
		return !0;
	}
	function La(t, e, n) {
		let r = -1;
		for (let i = 0; i < t.length; i++) e(t[i]) && (-1 === r || n(t[r], t[i]) > 0) && (r = i);
		return r;
	}
	var Pa = Object.defineProperty, Oa = Object.getOwnPropertySymbols, Ta = Object.prototype.hasOwnProperty, Ca = Object.prototype.propertyIsEnumerable, Ra = (t, e, n) => e in t ? Pa(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n, Aa = (t, e) => {
		for (var n in e || (e = {})) Ta.call(e, n) && Ra(t, n, e[n]);
		if (Oa) for (var n of Oa(e)) Ca.call(e, n) && Ra(t, n, e[n]);
		return t;
	};
	function Da(t, e, n) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		const r = n.zProperty || "elevation", i = n.commonProperties || {}, o = n.breaksProperties || [];
		if (Z(t, "Point", "Input must contain Points"), !e) throw new Error("breaks is required");
		if (!Array.isArray(e)) throw new Error("breaks must be an Array");
		if (!z(i)) throw new Error("commonProperties must be an Object");
		if (!Array.isArray(o)) throw new Error("breaksProperties must be an Array");
		const s = function(t, e = {}) {
			if (!z(e)) throw new Error("options is invalid");
			const { zProperty: n = "elevation", flip: r = !1, flags: i = !1 } = e;
			Z(t, "Point", "input must contain Points");
			for (var o = function(t, e) {
				var n = {};
				lt(t, (t) => {
					var e = X(t)[1];
					n[e] || (n[e] = []), n[e].push(t);
				});
				const r = [];
				for (const i of Object.values(n)) r.push(i.sort((t, e) => X(t)[0] - X(e)[0]));
				return r.sort(e ? (t, e) => X(t[0])[1] - X(e[0])[1] : (t, e) => X(e[0])[1] - X(t[0])[1]), r;
			}(t, r), s = [], a = 0; a < o.length; a++) {
				for (var u = o[a], l = [], c = 0; c < u.length; c++) {
					var h = u[c];
					null == h.properties && (h.properties = {}), h.properties[n] ? l.push(h.properties[n]) : l.push(0), !0 === i && (h.properties.matrixPosition = [a, c]);
				}
				s.push(l);
			}
			return s;
		}(t, {
			zProperty: r,
			flip: !0
		}), a = s[0].length;
		if (s.length < 2 || a < 2) throw new Error("Matrix of points must be at least 2x2");
		for (let l = 1; l < s.length; l++) if (s[l].length !== a) throw new Error("Matrix of points is not uniform in the x dimension");
		return w(function(t, e, n) {
			const r = Mt(n), i = r[2] - r[0], o = r[3] - r[1], s = r[0], a = r[1], u = e[0].length - 1, l = e.length - 1, c = i / u, h = o / l, f = (t) => {
				t[0] = t[0] * c + s, t[1] = t[1] * h + a;
			};
			return t.forEach((t) => {
				ot(t, f);
			}), t;
		}(function(t, e, n, r, i) {
			const o = [];
			for (let s = 0; s < e.length; s++) {
				const a = +e[s], u = Aa(Aa({}, r), i[s]);
				u[n] = a;
				const l = b(Fa(t, a), u);
				o.push(l);
			}
			return o;
		}(s, e, r, i, o), s, t));
	}
	function Fa(t, e) {
		const n = [], r = t.length, i = t[0].length;
		for (let a = 0; a < r - 1; a++) for (let r = 0; r < i - 1; r++) {
			const i = t[a + 1][r + 1], o = t[a][r + 1], u = t[a][r], l = t[a + 1][r];
			switch ((l >= e ? 8 : 0) | (i >= e ? 4 : 0) | (o >= e ? 2 : 0) | (u >= e ? 1 : 0)) {
				case 0:
				case 15: continue;
				case 1:
					n.push([[r + s(u, o), a], [r, a + s(u, l)]]);
					break;
				case 2:
					n.push([[r + 1, a + s(o, i)], [r + s(u, o), a]]);
					break;
				case 3:
					n.push([[r + 1, a + s(o, i)], [r, a + s(u, l)]]);
					break;
				case 4:
					n.push([[r + s(l, i), a + 1], [r + 1, a + s(o, i)]]);
					break;
				case 5:
					(l + i + o + u) / 4 >= e ? n.push([[r + s(l, i), a + 1], [r, a + s(u, l)]], [[r + s(u, o), a], [r + 1, a + s(o, i)]]) : n.push([[r + s(l, i), a + 1], [r + 1, a + s(o, i)]], [[r + s(u, o), a], [r, a + s(u, l)]]);
					break;
				case 6:
					n.push([[r + s(l, i), a + 1], [r + s(u, o), a]]);
					break;
				case 7:
					n.push([[r + s(l, i), a + 1], [r, a + s(u, l)]]);
					break;
				case 8:
					n.push([[r, a + s(u, l)], [r + s(l, i), a + 1]]);
					break;
				case 9:
					n.push([[r + s(u, o), a], [r + s(l, i), a + 1]]);
					break;
				case 10:
					(l + i + o + u) / 4 >= e ? n.push([[r, a + s(u, l)], [r + s(u, o), a]], [[r + 1, a + s(o, i)], [r + s(l, i), a + 1]]) : n.push([[r, a + s(u, l)], [r + s(l, i), a + 1]], [[r + 1, a + s(o, i)], [r + s(u, o), a]]);
					break;
				case 11:
					n.push([[r + 1, a + s(o, i)], [r + s(l, i), a + 1]]);
					break;
				case 12:
					n.push([[r, a + s(u, l)], [r + 1, a + s(o, i)]]);
					break;
				case 13:
					n.push([[r + s(u, o), a], [r + 1, a + s(o, i)]]);
					break;
				case 14: n.push([[r, a + s(u, l)], [r + s(u, o), a]]);
			}
		}
		const o = [];
		for (; n.length > 0;) {
			const t = [...n.shift()];
			let e;
			o.push(t);
			do {
				e = !1;
				for (let r = 0; r < n.length; r++) {
					const i = n[r];
					if (i[0][0] === t[t.length - 1][0] && i[0][1] === t[t.length - 1][1]) {
						e = !0, t.push(i[1]), n.splice(r, 1);
						break;
					}
					if (i[1][0] === t[0][0] && i[1][1] === t[0][1]) {
						e = !0, t.unshift(i[0]), n.splice(r, 1);
						break;
					}
				}
			} while (e);
		}
		return o;
		function s(t, n) {
			if (t === n) return .5;
			let r = (e - t) / (n - t);
			return r > 1 ? 1 : r < 0 ? 0 : r;
		}
	}
	function za(t) {
		let e, n;
		const r = {
			type: "FeatureCollection",
			features: []
		};
		if (n = "Feature" === t.type ? t.geometry : t, "LineString" === n.type) e = [n.coordinates];
		else if ("MultiLineString" === n.type) e = n.coordinates;
		else if ("MultiPolygon" === n.type) e = [].concat(...n.coordinates);
		else {
			if ("Polygon" !== n.type) throw new Error("Input must be a LineString, MultiLineString, Polygon, or MultiPolygon Feature or Geometry");
			e = n.coordinates;
		}
		return e.forEach((t) => {
			e.forEach((e) => {
				for (let n = 0; n < t.length - 1; n++) for (let i = n; i < e.length - 1; i++) {
					if (t === e) {
						if (1 === Math.abs(n - i)) continue;
						if (0 === n && i === t.length - 2 && t[n][0] === t[t.length - 1][0] && t[n][1] === t[t.length - 1][1]) continue;
					}
					const o = qa(t[n][0], t[n][1], t[n + 1][0], t[n + 1][1], e[i][0], e[i][1], e[i + 1][0], e[i + 1][1]);
					o && r.features.push(y([o[0], o[1]]));
				}
			});
		}), r;
	}
	function qa(t, e, n, r, i, o, s, a) {
		let u, l, c, h, f;
		const d = {
			x: null,
			y: null,
			onLine1: !1,
			onLine2: !1
		};
		return u = (a - o) * (n - t) - (s - i) * (r - e), 0 === u ? null !== d.x && null !== d.y && d : (l = e - o, c = t - i, h = (s - i) * l - (a - o) * c, f = (n - t) * l - (r - e) * c, l = h / u, c = f / u, d.x = t + l * (n - t), d.y = e + l * (r - e), l >= 0 && l <= 1 && (d.onLine1 = !0), c >= 0 && c <= 1 && (d.onLine2 = !0), !(!d.onLine1 || !d.onLine2) && [d.x, d.y]);
	}
	function Ga(t, e = {}) {
		return vt(t, (t, n) => {
			const r = n.geometry.coordinates;
			return t + Q(r[0], r[1], e);
		}, 0);
	}
	function Ba(t, e, n, r, i = {}) {
		const o = i.steps || 64, s = Ya(n), a = Ya(r), u = Array.isArray(t) || "Feature" !== t.type ? {} : t.properties;
		if (s === a) return x(Ti(t, e, i).geometry.coordinates[0], u);
		const l = s, c = s < a ? a : a + 360, h = [], f = (c - l) / o;
		for (let d = 0; d <= o; d++) {
			const n = d === o ? c : l + d * f;
			h.push(K(t, e, n, i).geometry.coordinates);
		}
		return x(h, u);
	}
	function Ya(t) {
		let e = t % 360;
		return e < 0 && (e += 360), e;
	}
	function ja(t, e, n, r = {}) {
		if (!z(r)) throw new Error("options is invalid");
		const { units: i = "kilometers" } = r;
		var o, s = [];
		if ("Feature" === t.type) o = t.geometry.coordinates;
		else {
			if ("LineString" !== t.type) throw new Error("input must be a LineString Feature or Geometry");
			o = t.coordinates;
		}
		const a = o.length;
		let u, l, c, h = 0;
		for (let d = 0; d < o.length && !(e >= h && d === o.length - 1); d++) {
			if (h > e && 0 === s.length) {
				let t = e - h;
				if (!t) return s.push(o[d]), x(s);
				l = J(o[d], o[d - 1]) - 180, c = K(o[d], t, l, { units: i }), s.push(c.geometry.coordinates);
			}
			if (h >= n) return u = n - h, u ? (l = J(o[d], o[d - 1]) - 180, c = K(o[d], u, l, { units: i }), s.push(c.geometry.coordinates), x(s)) : (s.push(o[d]), x(s));
			if (h >= e && s.push(o[d]), d === o.length - 1) return x(s);
			h += Q(o[d], o[d + 1], { units: i });
		}
		if (h < e && o.length === a) throw new Error("Start position is beyond line");
		var f = o[o.length - 1];
		return x([f, f]);
	}
	function Xa(t, e, n = {}) {
		if (!z(n)) throw new Error("options is invalid");
		const { units: r = "kilometers", reverse: i = !1 } = n;
		if (!t) throw new Error("geojson is required");
		if (e <= 0) throw new Error("segmentLength must be greater than 0");
		const o = [];
		return gt(t, (t) => {
			i && (t.geometry.coordinates = t.geometry.coordinates.reverse()), function(t, e, n, r) {
				var i = Ga(t, { units: n });
				if (i <= e) return r(t);
				var o = i / e;
				Number.isInteger(o) || (o = Math.floor(o) + 1);
				for (var s = 0; s < o; s++) r(ja(t, e * s, e * (s + 1), { units: n }));
			}(t, e, r, (t) => {
				o.push(t);
			});
		}), w(o);
	}
	function Ua(t) {
		var e = t[0], n = t[1];
		return [n[0] - e[0], n[1] - e[1]];
	}
	function Va(t, e) {
		return t[0] * e[1] - e[0] * t[1];
	}
	function Ha(t, e, n = {}) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		const { units: r = "kilometers" } = n;
		if (!t) throw new Error("geojson is required");
		if (null == e || isNaN(e)) throw new Error("distance is required");
		var i = $(t), o = "Feature" === t.type ? t.properties : {};
		switch (i) {
			case "LineString": return Za(t, e, r);
			case "MultiLineString":
				var s = [];
				return gt(t, function(t) {
					s.push(Za(t, e, r).geometry.coordinates);
				}), b(s, o);
			default: throw new Error("geometry " + i + " is not supported");
		}
	}
	function Za(t, e, n) {
		var r = [], i = P(e, n), o = X(t), s = [];
		return o.forEach(function(t, e) {
			if (e !== o.length - 1) {
				var n = (h = t, f = o[e + 1], d = i, g = Math.sqrt((h[0] - f[0]) * (h[0] - f[0]) + (h[1] - f[1]) * (h[1] - f[1])), p = h[0] + d * (f[1] - h[1]) / g, y = f[0] + d * (f[1] - h[1]) / g, [[p, h[1] + d * (h[0] - f[0]) / g], [y, f[1] + d * (h[0] - f[0]) / g]]);
				if (r.push(n), e > 0) {
					var a = r[e - 1], u = !function(t, e) {
						return 0 === Va(Ua(t), Ua(e));
					}(l = n, c = a) && function(t, e) {
						var n, r, i = t[0], o = Ua(t), s = e[0], a = Ua(e), u = Va(o, a);
						return function(t, e) {
							return [t[0] + e[0], t[1] + e[1]];
						}(i, function(t, e) {
							return [t * e[0], t * e[1]];
						}(Va((r = i, [(n = s)[0] - r[0], n[1] - r[1]]), a) / u, o));
					}(l, c);
					!1 !== u && (a[1] = u, n[0] = u), s.push(a[0]), e === o.length - 2 && (s.push(n[0]), s.push(n[1]));
				}
				2 === o.length && (s.push(n[0]), s.push(n[1]));
			}
			var l, c, h, f, d, g, p, y;
		}), x(s, "Feature" === t.type ? t.properties : {});
	}
	function Wa(t, e, n) {
		const r = X(n);
		if ("LineString" !== $(n)) throw new Error("line must be a LineString");
		const i = qe(n, t), o = qe(n, e);
		$a(n, i), $a(n, o);
		const s = i.properties.segmentIndex <= o.properties.segmentIndex ? [i, o] : [o, i], a = [s[0].geometry.coordinates];
		for (let u = s[0].properties.segmentIndex + 1; u < s[1].properties.segmentIndex + 1; u++) a.push(r[u]);
		return a.push(s[1].geometry.coordinates), x(a, "Feature" === n.type ? n.properties : {});
	}
	function $a(t, e) {
		let n = "Feature" === t.type ? t.geometry : t;
		e.properties.segmentIndex >= n.coordinates.length - 1 && (e.properties.segmentIndex = n.coordinates.length - 2);
	}
	function Ja(t, e = {}) {
		var n, r, i, o = e.properties, s = null == (n = e.autoComplete) || n, a = null == (r = e.orderCoords) || r;
		if (null != (i = e.mutate) && i || (t = Ci(t)), "FeatureCollection" === t.type) {
			var u = [];
			return t.features.forEach(function(t) {
				u.push(X(Ka(t, {}, s, a)));
			}), I(u, o);
		}
		return Ka(t, o, s, a);
	}
	function Ka(t, e, n, r) {
		e = e || ("Feature" === t.type ? t.properties : {});
		var i = W(t), o = i.coordinates, s = i.type;
		if (!o.length) throw new Error("line must contain coordinates");
		switch (s) {
			case "LineString": return n && (o = Qa(o)), m([o], e);
			case "MultiLineString":
				var a = [], u = 0;
				return o.forEach(function(t) {
					if (n && (t = Qa(t)), r) {
						var e = (i = Mt(x(t)), o = i[0], s = i[1], l = i[2], c = i[3], Math.abs(o - l) * Math.abs(s - c));
						e > u ? (a.unshift(t), u = e) : a.push(t);
					} else a.push(t);
					var i, o, s, l, c;
				}), m(a, e);
			default: throw new Error("geometry type " + s + " is not supported");
		}
	}
	function Qa(t) {
		var e = t[0], n = e[0], r = e[1], i = t[t.length - 1], o = i[0], s = i[1];
		return n === o && r === s || t.push(e), t;
	}
	function tu(t, e, n) {
		var r;
		const i = null != (r = null == n ? void 0 : n.mutate) && r;
		let o = e;
		e && !1 === i && (o = Ci(e));
		const s = nu(o);
		let a = null;
		var u;
		return a = "FeatureCollection" === t.type ? eu(2 === (u = t).features.length ? Ds(u.features[0].geometry.coordinates, u.features[1].geometry.coordinates) : Ds.apply(as, u.features.map(function(t) {
			return t.geometry.coordinates;
		}))) : "Feature" === t.type ? eu(Ds(t.geometry.coordinates)) : eu(Ds(t.coordinates)), a.geometry.coordinates.forEach(function(t) {
			s.geometry.coordinates.push(t[0]);
		}), s;
	}
	function eu(t) {
		return I(t);
	}
	function nu(t) {
		let e = [[
			[180, 90],
			[-180, 90],
			[-180, -90],
			[180, -90],
			[180, 90]
		]];
		return t && (e = "Feature" === t.type ? t.geometry.coordinates : t.coordinates), m(e);
	}
	function ru(t, e) {
		return K(t, Q(t, e) / 2, J(t, e));
	}
	function iu(t, e) {
		var n, r;
		const i = e.inputField, o = e.threshold || 1e5, s = e.p || 2, a = null != (n = e.binary) && n, u = Us(t, {
			alpha: e.alpha || -1,
			binary: a,
			p: s,
			standardization: null == (r = e.standardization) || r,
			threshold: o
		}), l = [];
		lt(t, (t) => {
			const e = t.properties || {};
			l.push(e[i]);
		});
		const c = ou(l), h = function(t) {
			const e = ou(t);
			let n = 0;
			for (const r of t) n += Math.pow(r - e, 2);
			return n / t.length;
		}(l);
		let f = 0, d = 0, g = 0, p = 0;
		const y = u.length;
		for (let E = 0; E < y; E++) {
			let t = 0;
			for (let e = 0; e < y; e++) f += u[E][e] * (l[E] - c) * (l[e] - c), d += u[E][e], g += Math.pow(u[E][e] + u[e][E], 2), t += u[E][e] + u[e][E];
			p += Math.pow(t, 2);
		}
		g *= .5;
		const v = f / d / h, m = -1 / (y - 1), _ = (y * y * g - y * p + d * d * 3) / ((y - 1) * (y + 1) * (d * d)) - m * m, x = Math.sqrt(_);
		return {
			expectedMoranIndex: m,
			moranIndex: v,
			stdNorm: x,
			zNorm: (v - m) / x
		};
	}
	function ou(t) {
		let e = 0;
		for (const n of t) e += n;
		return e / t.length;
	}
	var su = Object.defineProperty, au = Object.defineProperties, uu = Object.getOwnPropertyDescriptors, lu = Object.getOwnPropertySymbols, cu = Object.prototype.hasOwnProperty, hu = Object.prototype.propertyIsEnumerable, fu = (t, e, n) => e in t ? su(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n, du = (t, e) => {
		for (var n in e || (e = {})) cu.call(e, n) && fu(t, n, e[n]);
		if (lu) for (var n of lu(e)) hu.call(e, n) && fu(t, n, e[n]);
		return t;
	}, gu = (t, e) => au(t, uu(e));
	function pu(t, e, n = {}) {
		if (!t) throw new Error("targetPoint is required");
		if (!e) throw new Error("points is required");
		let r = 1 / 0, i = 0;
		lt(e, (e, o) => {
			const s = Q(t, e, n);
			s < r && (i = o, r = s);
		});
		const o = Ci(e.features[i]);
		return gu(du({}, o), { properties: gu(du({}, o.properties), {
			featureIndex: i,
			distanceToPoint: r
		}) });
	}
	function yu(t, e) {
		const n = (e = e || {}).studyArea || Ct(Mt(t)), r = e.properties || {}, i = e.units || "kilometers", o = [];
		lt(t, (t) => {
			o.push(Ei(t));
		});
		const s = o.length, a = o.map((t, e) => Q(t, pu(t, w(o.filter((t, n) => n !== e))).geometry.coordinates, { units: i })).reduce((t, e) => t + e, 0) / s, u = s / D(wt(n), "meters", i), l = 1 / (2 * Math.sqrt(u)), c = .26136 / Math.sqrt(s * u);
		return r.nearestNeighborAnalysis = {
			units: i,
			arealUnits: i + "²",
			observedMeanDistance: a,
			expectedMeanDistance: l,
			nearestNeighborIndex: a / l,
			numberOfPoints: s,
			zScore: (a - l) / c
		}, n.properties = r, n;
	}
	function vu(t, e, n = {}) {
		var r, i;
		const o = null != (r = n.method) ? r : "geodesic", s = null != (i = n.units) ? i : "kilometers";
		if (!t) throw new Error("pt is required");
		if (Array.isArray(t) ? t = y(t) : "Point" === t.type ? t = g(t) : H(t, "Point", "point"), !e) throw new Error("line is required");
		Array.isArray(e) ? e = x(e) : "LineString" === e.type ? e = g(e) : H(e, "LineString", "line");
		let a = 1 / 0;
		const u = t.geometry.coordinates;
		return yt(e, (t) => {
			if (t) {
				const e = t.geometry.coordinates[0], n = t.geometry.coordinates[1], r = function(t, e, n, r) {
					if ("geodesic" === r.method) return qe(x([e, n]).geometry, t, { units: "degrees" }).properties.pointDistance;
					const i = [n[0] - e[0], n[1] - e[1]], o = mu([t[0] - e[0], t[1] - e[1]], i);
					if (o <= 0) return Vs(t, e, { units: "degrees" });
					const s = mu(i, i);
					if (s <= o) return Vs(t, n, { units: "degrees" });
					const a = o / s;
					return Vs(t, [e[0] + a * i[0], e[1] + a * i[1]], { units: "degrees" });
				}(u, e, n, { method: o });
				r < a && (a = r);
			}
		}), A(a, "degrees", s);
	}
	function mu(t, e) {
		return t[0] * e[0] + t[1] * e[1];
	}
	var _u = Object.defineProperty, xu = Object.getOwnPropertySymbols, Eu = Object.prototype.hasOwnProperty, wu = Object.prototype.propertyIsEnumerable, bu = (t, e, n) => e in t ? _u(t, e, {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: n
	}) : t[e] = n, ku = (t, e) => {
		for (var n in e || (e = {})) Eu.call(e, n) && bu(t, n, e[n]);
		if (xu) for (var n of xu(e)) wu.call(e, n) && bu(t, n, e[n]);
		return t;
	};
	function Iu(t, e, n = {}) {
		const r = n.units, i = n.properties || {}, o = function(t) {
			const e = [];
			switch (t.geometry ? t.geometry.type : t.type) {
				case "GeometryCollection": return ft(t, (t) => {
					"Point" === t.type && e.push({
						type: "Feature",
						properties: {},
						geometry: t
					});
				}), {
					type: "FeatureCollection",
					features: e
				};
				case "FeatureCollection": return t.features = t.features.filter((t) => "Point" === t.geometry.type), t;
				default: throw new Error("points must be a Point Collection");
			}
		}(t);
		if (!o.features.length) throw new Error("points must contain features");
		if (!e) throw new Error("line is required");
		if ("LineString" !== $(e)) throw new Error("line must be a LineString");
		let s = 1 / 0, a = null;
		return lt(o, (t) => {
			const n = vu(t, e, { units: r });
			n < s && (s = n, a = t);
		}), a && (a.properties = ku(ku(ku({}, { dist: s }), a.properties), i)), a;
	}
	function Nu(t, e) {
		const n = j(t), r = W(e).coordinates[0];
		if (r.length < 4) throw new Error("OuterRing of a Polygon must have 4 or more Positions.");
		const i = "Feature" === e.type && e.properties || {}, o = i.a, s = i.b, a = i.c, u = n[0], l = n[1], c = r[0][0], h = r[0][1], f = void 0 !== o ? o : r[0][2], d = r[1][0], g = r[1][1], p = void 0 !== s ? s : r[1][2], y = r[2][0], v = r[2][1], m = void 0 !== a ? a : r[2][2];
		return (m * (u - c) * (l - g) + f * (u - d) * (l - v) + p * (u - y) * (l - h) - p * (u - c) * (l - v) - m * (u - d) * (l - h) - f * (u - y) * (l - g)) / ((u - c) * (l - g) + (u - d) * (l - v) + (u - y) * (l - h) - (u - c) * (l - v) - (u - d) * (l - h) - (u - y) * (l - g));
	}
	function Mu(t) {
		const e = function(t) {
			return "FeatureCollection" !== t.type ? "Feature" !== t.type ? w([g(t)]) : w([t]) : t;
		}(t), n = Jn(e);
		let r = !1, i = 0;
		for (; !r && i < e.features.length;) {
			const t = e.features[i].geometry;
			let o, s, a, u, l, c, h = !1;
			if ("Point" === t.type) n.geometry.coordinates[0] === t.coordinates[0] && n.geometry.coordinates[1] === t.coordinates[1] && (r = !0);
			else if ("MultiPoint" === t.type) {
				let e = !1, i = 0;
				for (; !e && i < t.coordinates.length;) n.geometry.coordinates[0] === t.coordinates[i][0] && n.geometry.coordinates[1] === t.coordinates[i][1] && (r = !0, e = !0), i++;
			} else if ("LineString" === t.type) {
				let e = 0;
				for (; !h && e < t.coordinates.length - 1;) o = n.geometry.coordinates[0], s = n.geometry.coordinates[1], a = t.coordinates[e][0], u = t.coordinates[e][1], l = t.coordinates[e + 1][0], c = t.coordinates[e + 1][1], Su(o, s, a, u, l, c) && (h = !0, r = !0), e++;
			} else if ("MultiLineString" === t.type) {
				let e = 0;
				for (; e < t.coordinates.length;) {
					h = !1;
					let i = 0;
					const f = t.coordinates[e];
					for (; !h && i < f.length - 1;) o = n.geometry.coordinates[0], s = n.geometry.coordinates[1], a = f[i][0], u = f[i][1], l = f[i + 1][0], c = f[i + 1][1], Su(o, s, a, u, l, c) && (h = !0, r = !0), i++;
					e++;
				}
			} else "Polygon" !== t.type && "MultiPolygon" !== t.type || Zt(n, t) && (r = !0);
			i++;
		}
		if (r) return n;
		{
			const t = w([]);
			for (let n = 0; n < e.features.length; n++) t.features = t.features.concat(Js(e.features[n]).features);
			return y(pu(n, t).geometry.coordinates);
		}
	}
	function Su(t, e, n, r, i, o) {
		return Math.sqrt((i - n) * (i - n) + (o - r) * (o - r)) === Math.sqrt((t - n) * (t - n) + (e - r) * (e - r)) + Math.sqrt((i - t) * (i - t) + (o - e) * (o - e));
	}
	function Lu(t, e) {
		const n = [];
		return lt(t, function(t) {
			let r = !1;
			if ("Point" === t.geometry.type) ft(e, function(e) {
				Zt(t, e) && (r = !0);
			}), r && n.push(t);
			else {
				if ("MultiPoint" !== t.geometry.type) throw new Error("Input geometry must be a Point or MultiPoint");
				var i = [];
				ft(e, function(e) {
					ot(t, function(t) {
						Zt(t, e) && (r = !0, i.push(t));
					});
				}), r && n.push(k(i, t.properties));
			}
		}), w(n);
	}
	function Pu(t, e, n = {}) {
		var r, i;
		const o = null != (r = n.method) ? r : "geodesic", s = null != (i = n.units) ? i : "kilometers";
		if (!t) throw new Error("point is required");
		if (!e) throw new Error("polygon or multi-polygon is required");
		const a = W(e);
		if ("MultiPolygon" === a.type) {
			const n = a.coordinates.map((e) => Pu(t, m(e), {
				method: o,
				units: s
			}));
			return Math.min(...n.map(Math.abs)) * (Zt(t, e) ? -1 : 1);
		}
		if (a.coordinates.length > 1) {
			const [e, ...n] = a.coordinates.map((e) => Pu(t, m([e]), {
				method: o,
				units: s
			}));
			if (e >= 0) return e;
			const r = Math.min(...n);
			return r < 0 ? Math.abs(r) : Math.max(-1 * r, e);
		}
		const u = ln(a);
		let l = 1 / 0;
		return gt(u, (e) => {
			l = Math.min(l, vu(t, e, {
				method: o,
				units: s
			}));
		}), Zt(t, a) ? -l : l;
	}
	function Ou(t, e, n) {
		const r = e[0] - t[0], i = e[1] - t[1], o = n[0] - e[0];
		return function(t) {
			return (t > 0) - (t < 0) || +t;
		}(r * (n[1] - e[1]) - o * i);
	}
	function Tu(t, e) {
		return e.geometry.coordinates[0].every((e) => Zt(y(e), t));
	}
	var Cu = class {
		constructor(t, e) {
			this.id = t, this.coordinates = e, this.innerEdges = [], this.outerEdges = [], this.outerEdgesSorted = !1;
		}
		removeInnerEdge(t) {
			this.innerEdges = this.innerEdges.filter((e) => e.from.id !== t.from.id);
		}
		removeOuterEdge(t) {
			this.outerEdges = this.outerEdges.filter((e) => e.to.id !== t.to.id);
		}
		addOuterEdge(t) {
			this.outerEdges.push(t), this.outerEdgesSorted = !1;
		}
		sortOuterEdges() {
			this.outerEdgesSorted || (this.outerEdges.sort((t, e) => {
				const n = t.to, r = e.to;
				if (n.coordinates[0] - this.coordinates[0] >= 0 && r.coordinates[0] - this.coordinates[0] < 0) return 1;
				if (n.coordinates[0] - this.coordinates[0] < 0 && r.coordinates[0] - this.coordinates[0] >= 0) return -1;
				if (n.coordinates[0] - this.coordinates[0] === 0 && r.coordinates[0] - this.coordinates[0] === 0) return n.coordinates[1] - this.coordinates[1] >= 0 || r.coordinates[1] - this.coordinates[1] >= 0 ? n.coordinates[1] - r.coordinates[1] : r.coordinates[1] - n.coordinates[1];
				const i = Ou(this.coordinates, n.coordinates, r.coordinates);
				return i < 0 ? 1 : i > 0 ? -1 : Math.pow(n.coordinates[0] - this.coordinates[0], 2) + Math.pow(n.coordinates[1] - this.coordinates[1], 2) - (Math.pow(r.coordinates[0] - this.coordinates[0], 2) + Math.pow(r.coordinates[1] - this.coordinates[1], 2));
			}), this.outerEdgesSorted = !0);
		}
		getOuterEdges() {
			return this.sortOuterEdges(), this.outerEdges;
		}
		getOuterEdge(t) {
			return this.sortOuterEdges(), this.outerEdges[t];
		}
		addInnerEdge(t) {
			this.innerEdges.push(t);
		}
	}, Ru = class t {
		getSymetric() {
			return this.symetric || (this.symetric = new t(this.to, this.from), this.symetric.symetric = this), this.symetric;
		}
		constructor(t, e) {
			this.from = t, this.to = e, this.next = void 0, this.label = void 0, this.symetric = void 0, this.ring = void 0, this.from.addOuterEdge(this), this.to.addInnerEdge(this);
		}
		deleteEdge() {
			this.from.removeOuterEdge(this), this.to.removeInnerEdge(this);
		}
		isEqual(t) {
			return this.from.id === t.from.id && this.to.id === t.to.id;
		}
		toString() {
			return `Edge { ${this.from.id} -> ${this.to.id} }`;
		}
		toLineString() {
			return x([this.from.coordinates, this.to.coordinates]);
		}
		compareTo(t) {
			return Ou(t.from.coordinates, t.to.coordinates, this.to.coordinates);
		}
	}, Au = class {
		constructor() {
			this.edges = [], this.polygon = void 0, this.envelope = void 0;
		}
		push(t) {
			this.edges.push(t), this.polygon = this.envelope = void 0;
		}
		get(t) {
			return this.edges[t];
		}
		get length() {
			return this.edges.length;
		}
		forEach(t) {
			this.edges.forEach(t);
		}
		map(t) {
			return this.edges.map(t);
		}
		some(t) {
			return this.edges.some(t);
		}
		isValid() {
			return !0;
		}
		isHole() {
			const t = this.edges.reduce((t, e, n) => (e.from.coordinates[1] > this.edges[t].from.coordinates[1] && (t = n), t), 0), e = (0 === t ? this.length : t) - 1, n = (t + 1) % this.length, r = Ou(this.edges[e].from.coordinates, this.edges[t].from.coordinates, this.edges[n].from.coordinates);
			return 0 === r ? this.edges[e].from.coordinates[0] > this.edges[n].from.coordinates[0] : r > 0;
		}
		toMultiPoint() {
			return k(this.edges.map((t) => t.from.coordinates));
		}
		toPolygon() {
			if (this.polygon) return this.polygon;
			const t = this.edges.map((t) => t.from.coordinates);
			return t.push(this.edges[0].from.coordinates), this.polygon = m([t]);
		}
		getEnvelope() {
			return this.envelope ? this.envelope : this.envelope = $s(this.toPolygon());
		}
		static findEdgeRingContaining(t, e) {
			const n = t.getEnvelope();
			let r, i;
			return e.forEach((e) => {
				const o = e.getEnvelope();
				if (i && (r = i.getEnvelope()), !function(t, e) {
					const n = t.geometry.coordinates[0].map((t) => t[0]), r = t.geometry.coordinates[0].map((t) => t[1]), i = e.geometry.coordinates[0].map((t) => t[0]), o = e.geometry.coordinates[0].map((t) => t[1]);
					return Math.max.apply(null, n) === Math.max.apply(null, i) && Math.max.apply(null, r) === Math.max.apply(null, o) && Math.min.apply(null, n) === Math.min.apply(null, i) && Math.min.apply(null, r) === Math.min.apply(null, o);
				}(o, n) && Tu(o, n)) {
					const n = t.map((t) => t.from.coordinates);
					let s;
					for (const t of n) e.some((e) => {
						return n = t, r = e.from.coordinates, n[0] === r[0] && n[1] === r[1];
						var n, r;
					}) || (s = t);
					s && e.inside(y(s)) && (i && !Tu(r, o) || (i = e));
				}
			}), i;
		}
		inside(t) {
			return Zt(t, this.toPolygon());
		}
	}, Du = class t {
		constructor() {
			this.nodes = /* @__PURE__ */ new Map(), this.nodeId = 0, this.edges = /* @__PURE__ */ new Map();
		}
		static fromGeoJson(e) {
			(function(t) {
				if (!t) throw new Error("No geojson passed");
				if ("FeatureCollection" !== t.type && "GeometryCollection" !== t.type && "MultiLineString" !== t.type && "LineString" !== t.type && "Feature" !== t.type) throw new Error(`Invalid input type '${t.type}'. Geojson must be FeatureCollection, GeometryCollection, LineString, MultiLineString or Feature`);
			})(e);
			const n = new t();
			return gt(e, (t) => {
				H(t, "LineString", "Graph::fromGeoJson"), st(t, (t, e) => {
					if (t) {
						const r = n.getNode(t), i = n.getNode(e);
						n.addEdge(r, i);
					}
					return e;
				});
			}), n;
		}
		getNode(t) {
			var e;
			let n = null == (e = this.nodes.get(t[0])) ? void 0 : e.get(t[1]);
			if (null == n) {
				const e = new Cu(this.nodeId++, t);
				let n = this.nodes.get(t[0]);
				return null == n && (n = /* @__PURE__ */ new Map(), this.nodes.set(t[0], n)), n.set(t[1], e), e;
			}
			return n;
		}
		addEdge(t, e) {
			var n;
			if (null == (n = this.edges.get(t)) ? void 0 : n.has(e)) return;
			const r = new Ru(t, e), i = r.getSymetric();
			let o = this.edges.get(t);
			null == o && (o = /* @__PURE__ */ new Map(), this.edges.set(t, o)), o.set(e, r);
			let s = this.edges.get(e);
			null == s && (s = /* @__PURE__ */ new Map(), this.edges.set(e, s)), s.set(t, i);
		}
		deleteDangles() {
			this._forEachNode((t) => this._removeIfDangle(t));
		}
		_removeIfDangle(t) {
			if (t.innerEdges.length <= 1) {
				const e = t.getOuterEdges().map((t) => t.to);
				this.removeNode(t), e.forEach((t) => this._removeIfDangle(t));
			}
		}
		deleteCutEdges() {
			this._computeNextCWEdges(), this._findLabeledEdgeRings(), this._forEachEdge((t) => {
				t.label === t.symetric.label && (this.removeEdge(t.symetric), this.removeEdge(t));
			});
		}
		_computeNextCWEdges(t) {
			null == t ? this._forEachNode((t) => this._computeNextCWEdges(t)) : t.getOuterEdges().forEach((e, n) => {
				t.getOuterEdge((0 === n ? t.getOuterEdges().length : n) - 1).symetric.next = e;
			});
		}
		_computeNextCCWEdges(t, e) {
			const n = t.getOuterEdges();
			let r, i;
			for (let o = n.length - 1; o >= 0; --o) {
				let t, s, a = n[o], u = a.symetric;
				a.label === e && (t = a), u.label === e && (s = u), t && s && (s && (i = s), t && (i && (i.next = t, i = void 0), r || (r = t)));
			}
			i && (i.next = r);
		}
		_findLabeledEdgeRings() {
			const t = [];
			let e = 0;
			return this._forEachEdge((n) => {
				if (n.label >= 0) return;
				t.push(n);
				let r = n;
				do
					r.label = e, r = r.next;
				while (!n.isEqual(r));
				e++;
			}), t;
		}
		getEdgeRings() {
			this._computeNextCWEdges(), this._forEachEdge((t) => {
				t.label = void 0;
			}), this._findLabeledEdgeRings().forEach((t) => {
				this._findIntersectionNodes(t).forEach((e) => {
					this._computeNextCCWEdges(e, t.label);
				});
			});
			const t = [];
			return this._forEachEdge((e) => {
				e.ring || t.push(this._findEdgeRing(e));
			}), t;
		}
		_findIntersectionNodes(t) {
			const e = [];
			let n = t;
			do {
				let r = 0;
				n.from.getOuterEdges().forEach((e) => {
					e.label === t.label && ++r;
				}), r > 1 && e.push(n.from), n = n.next;
			} while (!t.isEqual(n));
			return e;
		}
		_findEdgeRing(t) {
			let e = t;
			const n = new Au();
			do
				n.push(e), e.ring = n, e = e.next;
			while (!t.isEqual(e));
			return n;
		}
		removeNode(t) {
			var e;
			t.getOuterEdges().forEach((t) => this.removeEdge(t)), t.innerEdges.forEach((t) => this.removeEdge(t)), null == (e = this.nodes.get(t.coordinates[0])) || e.delete(t.coordinates[1]);
		}
		removeEdge(t) {
			var e;
			null == (e = this.edges.get(t.from)) || e.delete(t.to), t.deleteEdge();
		}
		_forEachNode(t) {
			for (const e of this.nodes.values()) for (const n of e.values()) t(n);
		}
		_forEachEdge(t) {
			for (const e of this.edges.values()) for (const n of e.values()) t(n);
		}
	};
	function Fu(t) {
		const e = Du.fromGeoJson(t);
		e.deleteDangles(), e.deleteCutEdges();
		const n = [], r = [];
		return e.getEdgeRings().filter((t) => t.isValid()).forEach((t) => {
			t.isHole() ? n.push(t) : r.push(t);
		}), n.forEach((t) => {
			Au.findEdgeRingContaining(t, r) && r.push(t);
		}), w(r.map((t) => t.toPolygon()));
	}
	function zu(t, e) {
		(e = e || {}).iterations = e.iterations || 1;
		const { iterations: n } = e, r = [];
		if (!t) throw new Error("inputPolys is required");
		return ft(t, function(t, e, i) {
			if ("Polygon" === t.type) {
				let e = [[]];
				for (let r = 0; r < n; r++) {
					let n = [], i = t;
					r > 0 && (i = m(e).geometry), qu(i, n), e = n.slice(0);
				}
				r.push(m(e, i));
			} else {
				if ("MultiPolygon" !== t.type) throw new Error("geometry is invalid, must be Polygon or MultiPolygon");
				{
					let e = [[[]]];
					for (let r = 0; r < n; r++) {
						let n = [], i = t;
						r > 0 && (i = I(e).geometry), Gu(i, n), e = n.slice(0);
					}
					r.push(I(e, i));
				}
			}
		}), w(r);
	}
	function qu(t, e) {
		var n, r;
		ot(t, function(t, i, o, s, a) {
			if (r !== a) e.push([]);
			else {
				var u = n[0], l = n[1], c = t[0], h = t[1];
				e[a].push([.75 * u + .25 * c, .75 * l + .25 * h]), e[a].push([.25 * u + .75 * c, .25 * l + .75 * h]);
			}
			n = t, r = a;
		}, !1), e.forEach(function(t) {
			t.push(t[0]);
		});
	}
	function Gu(t, e) {
		let n, r, i;
		ot(t, function(t, o, s, a, u) {
			if (r !== a) e.push([[]]);
			else if (i !== u) e[a].push([]);
			else {
				var l = n[0], c = n[1], h = t[0], f = t[1];
				e[a][u].push([.75 * l + .25 * h, .75 * c + .25 * f]), e[a][u].push([.25 * l + .75 * h, .25 * c + .75 * f]);
			}
			n = t, r = a, i = u;
		}, !1), e.forEach(function(t) {
			t.forEach(function(t) {
				t.push(t[0]);
			});
		});
	}
	function Bu(t, e) {
		const n = X(t), r = X(e);
		let i, o = [], s = [];
		const a = Mt(e);
		let u = 0, l = null;
		switch (n[0] > a[0] && n[0] < a[2] && n[1] > a[1] && n[1] < a[3] && (l = pu(t, Js(e)), u = l.properties.featureIndex), $(e)) {
			case "Polygon":
				o = r[0][u], s = r[0][0], null !== l && l.geometry.coordinates[1] < n[1] && (s = r[0][u]), i = Uu(r[0][0], r[0][r[0].length - 1], n), [o, s] = Yu(r[0], n, i, o, s);
				break;
			case "MultiPolygon":
				for (var c = 0, h = 0, f = 0, d = 0; d < r[0].length; d++) {
					c = d;
					for (var g = !1, p = 0; p < r[0][d].length; p++) {
						if (h = p, f === u) {
							g = !0;
							break;
						}
						f++;
					}
					if (g) break;
				}
				o = r[0][c][h], s = r[0][c][h], i = Uu(r[0][0][0], r[0][0][r[0][0].length - 1], n), r.forEach(function(t) {
					[o, s] = Yu(t[0], n, i, o, s);
				});
		}
		return w([y(o), y(s)]);
	}
	function Yu(t, e, n, r, i) {
		for (let o = 0; o < t.length; o++) {
			const s = t[o];
			let a = t[o + 1];
			o === t.length - 1 && (a = t[0]);
			const u = Uu(s, a, e);
			n <= 0 && u > 0 ? Xu(e, s, r) || (r = s) : n > 0 && u <= 0 && (ju(e, s, i) || (i = s)), n = u;
		}
		return [r, i];
	}
	function ju(t, e, n) {
		return Uu(t, e, n) > 0;
	}
	function Xu(t, e, n) {
		return Uu(t, e, n) < 0;
	}
	function Uu(t, e, n) {
		return (e[0] - t[0]) * (n[1] - t[1]) - (n[0] - t[0]) * (e[1] - t[1]);
	}
	var Vu = a({
		toMercator: () => Hu,
		toWgs84: () => Zu
	});
	function Hu(t, e = {}) {
		return Wu(t, "mercator", e);
	}
	function Zu(t, e = {}) {
		return Wu(t, "wgs84", e);
	}
	function Wu(t, e, n = {}) {
		var r = (n = n || {}).mutate;
		if (!t) throw new Error("geojson is required");
		return Array.isArray(t) && F(t[0]) ? t = "mercator" === e ? $u(t) : Ju(t) : (!0 !== r && (t = Ci(t)), ot(t, function(t) {
			var n = "mercator" === e ? $u(t) : Ju(t);
			t[0] = n[0], t[1] = n[1];
		})), t;
	}
	function $u(t) {
		var e = Math.PI / 180, n = 6378137, r = 20037508.342789244, i = [n * (Math.abs(t[0]) <= 180 ? t[0] : t[0] - 360 * Ku(t[0])) * e, n * Math.log(Math.tan(.25 * Math.PI + .5 * t[1] * e))];
		return i[0] > r && (i[0] = r), i[0] < -r && (i[0] = -r), i[1] > r && (i[1] = r), i[1] < -r && (i[1] = -r), i;
	}
	function Ju(t) {
		var e = 180 / Math.PI, n = 6378137;
		return [t[0] * e / n, (.5 * Math.PI - 2 * Math.atan(Math.exp(-t[1] / n))) * e];
	}
	function Ku(t) {
		return t < 0 ? -1 : t > 0 ? 1 : 0;
	}
	function Qu(t, e) {
		const n = (e = e || {}).studyBbox || Mt(t), r = e.confidenceLevel || 20, i = t.features, o = i.length, s = wt(Ct(n)), a = da(n, Math.sqrt(s / o * 2), { units: "meters" }).features, u = {};
		for (let x = 0; x < a.length; x++) u[x] = {
			box: Mt(a[x]),
			cnt: 0
		};
		let l = 0;
		for (const x of i) for (const t of Object.keys(u)) {
			const e = u[t].box;
			if (el(j(x), e)) {
				u[t].cnt += 1, l += 1;
				break;
			}
		}
		let c = 0;
		for (const x of Object.keys(u)) {
			const t = u[x].cnt;
			t > c && (c = t);
		}
		const h = [], f = Object.keys(u).length, d = l / f;
		let g = 0;
		for (let x = 0; x < c + 1; x++) g += Math.exp(-d) * Math.pow(d, x) / nl(x), h.push(g);
		const p = [];
		let y = 0;
		for (let x = 0; x < c + 1; x++) {
			for (const e of Object.keys(u)) u[e].cnt === x && (y += 1);
			const t = y / f;
			p.push(t);
		}
		let v = 0;
		for (let x = 0; x < c + 1; x++) {
			const t = Math.abs(h[x] - p[x]);
			t > v && (v = t);
		}
		const m = tl[r] / Math.sqrt(f), _ = {
			criticalValue: m,
			isRandom: !0,
			maxAbsoluteDifference: v,
			observedDistribution: p
		};
		return v > m && (_.isRandom = !1), _;
	}
	var tl = {
		20: 1.07275,
		15: 1.13795,
		10: 1.22385,
		5: 1.3581,
		2: 1.51743,
		1: 1.62762
	};
	function el(t, e) {
		return e[0] <= t[0] && e[1] <= t[1] && e[2] >= t[0] && e[3] >= t[1];
	}
	function nl(t) {
		const e = [];
		return function t(n) {
			return 0 === n || 1 === n ? 1 : e[n] > 0 ? e[n] : e[n] = t(n - 1) * n;
		}(t);
	}
	var rl = a({
		randomLineString: () => ll,
		randomPoint: () => al,
		randomPolygon: () => ul,
		randomPosition: () => il
	});
	function il(t) {
		return sl(t), ol(t);
	}
	function ol(t) {
		return Array.isArray(t) ? fl(t) : t && t.bbox ? fl(t.bbox) : [360 * hl(), 180 * hl()];
	}
	function sl(t) {
		null != t && (Array.isArray(t) ? G(t) : null != t.bbox && G(t.bbox));
	}
	function al(t, e = {}) {
		sl(e.bbox), null == t && (t = 1);
		const n = [];
		for (let r = 0; r < t; r++) n.push(y(ol(e.bbox)));
		return w(n);
	}
	function ul(t, e = {}) {
		sl(e.bbox), null == t && (t = 1), void 0 !== e.bbox && null !== e.bbox || (e.bbox = [
			-180,
			-90,
			180,
			90
		]), F(e.num_vertices) && void 0 !== e.num_vertices || (e.num_vertices = 10), F(e.max_radial_length) && void 0 !== e.max_radial_length || (e.max_radial_length = 10);
		const n = Math.abs(e.bbox[0] - e.bbox[2]), r = Math.abs(e.bbox[1] - e.bbox[3]), i = Math.min(n / 2, r / 2);
		if (e.max_radial_length > i) throw new Error("max_radial_length is greater than the radius of the bbox");
		const o = [
			e.bbox[0] + e.max_radial_length,
			e.bbox[1] + e.max_radial_length,
			e.bbox[2] - e.max_radial_length,
			e.bbox[3] - e.max_radial_length
		], s = [];
		for (let a = 0; a < t; a++) {
			let t = [];
			const n = [...Array(e.num_vertices + 1)].map(Math.random);
			n.forEach((t, e, n) => {
				n[e] = e > 0 ? t + n[e - 1] : t;
			}), n.forEach((r) => {
				r = 2 * r * Math.PI / n[n.length - 1];
				const i = Math.random();
				t.push([i * (e.max_radial_length || 10) * Math.sin(r), i * (e.max_radial_length || 10) * Math.cos(r)]);
			}), t[t.length - 1] = t[0], t = t.reverse().map(cl(ol(o))), s.push(m([t]));
		}
		return w(s);
	}
	function ll(t, e = {}) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		const n = e.bbox;
		sl(n);
		let r = e.num_vertices, i = e.max_length, o = e.max_rotation;
		null == t && (t = 1), (!F(r) || void 0 === r || r < 2) && (r = 10), F(i) && void 0 !== i || (i = 1e-4), F(o) && void 0 !== o || (o = Math.PI / 8);
		const s = [];
		for (let a = 0; a < t; a++) {
			const t = [ol(n)];
			for (let e = 0; e < r - 1; e++) {
				const n = (0 === e ? 2 * Math.random() * Math.PI : Math.tan((t[e][1] - t[e - 1][1]) / (t[e][0] - t[e - 1][0]))) + (Math.random() - .5) * o * 2, r = Math.random() * i;
				t.push([t[e][0] + r * Math.cos(n), t[e][1] + r * Math.sin(n)]);
			}
			s.push(x(t));
		}
		return w(s);
	}
	function cl(t) {
		return (e) => [e[0] + t[0], e[1] + t[1]];
	}
	function hl() {
		return Math.random() - .5;
	}
	function fl(t) {
		return [Math.random() * (t[2] - t[0]) + t[0], Math.random() * (t[3] - t[1]) + t[1]];
	}
	function dl(t, e = {}) {
		var n, r;
		if (!z(e = e || {})) throw new Error("options is invalid");
		const i = null != (n = e.mutate) && n, o = null != (r = e.reverse) && r;
		if (!t) throw new Error("<geojson> is required");
		if ("boolean" != typeof o) throw new Error("<reverse> must be a boolean");
		if ("boolean" != typeof i) throw new Error("<mutate> must be a boolean");
		i || "Point" === t.type || "MultiPoint" === t.type || (t = Ci(t));
		const s = [];
		switch (t.type) {
			case "GeometryCollection": return ft(t, function(t) {
				gl(t, o);
			}), t;
			case "FeatureCollection": return lt(t, function(t) {
				lt(gl(t, o), function(t) {
					s.push(t);
				});
			}), w(s);
		}
		return gl(t, o);
	}
	function gl(t, e) {
		switch ("Feature" === t.type ? t.geometry.type : t.type) {
			case "GeometryCollection": return ft(t, function(t) {
				gl(t, e);
			}), t;
			case "LineString": return pl(X(t), e), t;
			case "Polygon": return yl(X(t), e), t;
			case "MultiLineString": return X(t).forEach(function(t) {
				pl(t, e);
			}), t;
			case "MultiPolygon": return X(t).forEach(function(t) {
				yl(t, e);
			}), t;
			case "Point":
			case "MultiPoint": return t;
		}
	}
	function pl(t, e) {
		Dt(t) === e && t.reverse();
	}
	function yl(t, e) {
		Dt(t[0]) !== e && t[0].reverse();
		for (let n = 1; n < t.length; n++) Dt(t[n]) === e && t[n].reverse();
	}
	function vl(t, e) {
		if (!t) throw new Error("fc is required");
		if (null == e) throw new Error("num is required");
		if ("number" != typeof e) throw new Error("num must be a number");
		return w(function(t, e) {
			for (var n, r, i = t.slice(0), o = t.length, s = o - e; o-- > s;) n = i[r = Math.floor((o + 1) * Math.random())], i[r] = i[o], i[o] = n;
			return i.slice(s);
		}(t.features, e));
	}
	function ml(t, e, n, r, i = {}) {
		if (!z(i = i || {})) throw new Error("options is invalid");
		const o = i.properties;
		if (!t) throw new Error("center is required");
		if (null == n) throw new Error("bearing1 is required");
		if (null == r) throw new Error("bearing2 is required");
		if (!e) throw new Error("radius is required");
		if ("object" != typeof i) throw new Error("options must be an object");
		if (_l(n) === _l(r)) return Ti(t, e, i);
		const s = X(t), a = Ba(t, e, n, r, i), u = [[s]];
		return ot(a, function(t) {
			u[0].push(t);
		}), u[0].push(s), m(u, o);
	}
	function _l(t) {
		let e = t % 360;
		return e < 0 && (e += 360), e;
	}
	function xl(t, e, n) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		const r = n.origin || "centroid", i = n.mutate || !1;
		if (!t) throw new Error("geojson required");
		if ("number" != typeof e || e <= 0) throw new Error("invalid factor");
		const o = Array.isArray(r) || "object" == typeof r;
		return !0 !== i && (t = Ci(t)), "FeatureCollection" !== t.type || o ? El(t, e, r) : (lt(t, function(n, i) {
			t.features[i] = El(n, e, r);
		}), 1 !== e && delete t.bbox, t);
	}
	function El(t, e, n) {
		const r = "Point" === $(t), i = function(t, e) {
			if (null == e && (e = "centroid"), Array.isArray(e) || "object" == typeof e) return j(e);
			const n = t.bbox ? t.bbox : Mt(t, { recompute: !0 }), r = n[0], i = n[1], o = n[2], s = n[3];
			switch (e) {
				case "sw":
				case "southwest":
				case "westsouth":
				case "bottomleft": return y([r, i]);
				case "se":
				case "southeast":
				case "eastsouth":
				case "bottomright": return y([o, i]);
				case "nw":
				case "northwest":
				case "westnorth":
				case "topleft": return y([r, s]);
				case "ne":
				case "northeast":
				case "eastnorth":
				case "topright": return y([o, s]);
				case "center": return Jn(t);
				case void 0:
				case null:
				case "centroid": return Ei(t);
				default: throw new Error("invalid origin");
			}
		}(t, n);
		return 1 === e || r || (ot(t, function(t) {
			const n = Vs(i, t), r = et(i, t), o = X(Hs(i, n * e, r));
			t[0] = o[0], t[1] = o[1], 3 === t.length && (t[2] *= e);
		}), q(t)), t;
	}
	function wl(t) {
		for (var e = t, n = []; e.parent;) n.unshift(e), e = e.parent;
		return n;
	}
	var bl = {
		search: function(t, e, n, r = {}) {
			var i;
			t.cleanDirty(), r = r || {};
			var o = bl.heuristics.manhattan, s = null != (i = r.closest) && i, a = new Nl(function(t) {
				return t.f;
			}), u = e;
			for (e.h = o(e, n), a.push(e); a.size() > 0;) {
				var l = a.pop();
				if (l === n) return wl(l);
				l.closed = !0;
				for (var c = t.neighbors(l), h = 0, f = c.length; h < f; ++h) {
					var d = c[h];
					if (!d.closed && !d.isWall()) {
						var g = l.g + d.getCost(l), p = d.visited;
						(!p || g < d.g) && (d.visited = !0, d.parent = l, d.h = d.h || o(d, n), d.g = g, d.f = d.g + d.h, t.markDirty(d), s && (d.h < u.h || d.h === u.h && d.g < u.g) && (u = d), p ? a.rescoreElement(d) : a.push(d));
					}
				}
			}
			return s ? wl(u) : [];
		},
		heuristics: {
			manhattan: function(t, e) {
				return Math.abs(e.x - t.x) + Math.abs(e.y - t.y);
			},
			diagonal: function(t, e) {
				var n = Math.sqrt(2), r = Math.abs(e.x - t.x), i = Math.abs(e.y - t.y);
				return 1 * (r + i) + (n - 2) * Math.min(r, i);
			}
		},
		cleanNode: function(t) {
			t.f = 0, t.g = 0, t.h = 0, t.visited = !1, t.closed = !1, t.parent = void 0;
		}
	}, kl = class {
		constructor(t, e = {}) {
			this.nodes = [], this.grid = [], this.dirtyNodes = [], this.diagonal = !!e.diagonal;
			for (var n = 0; n < t.length; n++) {
				this.grid[n] = [];
				for (var r = 0, i = t[n]; r < i.length; r++) {
					var o = new Il(n, r, i[r]);
					this.grid[n][r] = o, this.nodes.push(o);
				}
			}
			this.init();
		}
		init() {
			this.dirtyNodes = [];
			for (var t = 0; t < this.nodes.length; t++) bl.cleanNode(this.nodes[t]);
		}
		cleanDirty() {
			for (var t = 0; t < this.dirtyNodes.length; t++) bl.cleanNode(this.dirtyNodes[t]);
			this.dirtyNodes = [];
		}
		markDirty(t) {
			this.dirtyNodes.push(t);
		}
		neighbors(t) {
			var e = [], n = t.x, r = t.y, i = this.grid;
			return i[n - 1] && i[n - 1][r] && e.push(i[n - 1][r]), i[n + 1] && i[n + 1][r] && e.push(i[n + 1][r]), i[n] && i[n][r - 1] && e.push(i[n][r - 1]), i[n] && i[n][r + 1] && e.push(i[n][r + 1]), this.diagonal && (i[n - 1] && i[n - 1][r - 1] && e.push(i[n - 1][r - 1]), i[n + 1] && i[n + 1][r - 1] && e.push(i[n + 1][r - 1]), i[n - 1] && i[n - 1][r + 1] && e.push(i[n - 1][r + 1]), i[n + 1] && i[n + 1][r + 1] && e.push(i[n + 1][r + 1])), e;
		}
		toString() {
			for (var t, e, n, r, i = [], o = this.grid, s = 0, a = o.length; s < a; s++) {
				for (t = [], n = 0, r = (e = o[s]).length; n < r; n++) t.push(e[n].weight);
				i.push(t.join(" "));
			}
			return i.join("\n");
		}
	}, Il = class {
		constructor(t, e, n) {
			this.visited = !1, this.h = 0, this.g = 0, this.f = 0, this.closed = !1, this.x = t, this.y = e, this.weight = n;
		}
		toString() {
			return "[" + this.x + " " + this.y + "]";
		}
		getCost(t) {
			return t && t.x !== this.x && t.y !== this.y ? 1.41421 * this.weight : this.weight;
		}
		isWall() {
			return 0 === this.weight;
		}
	}, Nl = class {
		constructor(t) {
			this.content = [], this.scoreFunction = t;
		}
		push(t) {
			this.content.push(t), this.sinkDown(this.content.length - 1);
		}
		pop() {
			var t = this.content[0], e = this.content.pop();
			return this.content.length > 0 && (this.content[0] = e, this.bubbleUp(0)), t;
		}
		remove(t) {
			var e = this.content.indexOf(t), n = this.content.pop();
			e !== this.content.length - 1 && (this.content[e] = n, this.scoreFunction(n) < this.scoreFunction(t) ? this.sinkDown(e) : this.bubbleUp(e));
		}
		size() {
			return this.content.length;
		}
		rescoreElement(t) {
			this.sinkDown(this.content.indexOf(t));
		}
		sinkDown(t) {
			for (var e = this.content[t]; t > 0;) {
				var n = (t + 1 >> 1) - 1, r = this.content[n];
				if (!(this.scoreFunction(e) < this.scoreFunction(r))) break;
				this.content[n] = e, this.content[t] = r, t = n;
			}
		}
		bubbleUp(t) {
			for (var e = this.content.length, n = this.content[t], r = this.scoreFunction(n);;) {
				var i, o = t + 1 << 1, s = o - 1, a = null;
				if (s < e) {
					var u = this.content[s];
					(i = this.scoreFunction(u)) < r && (a = s);
				}
				if (o < e) {
					var l = this.content[o];
					this.scoreFunction(l) < (null === a ? r : i) && (a = o);
				}
				if (null === a) break;
				this.content[t] = this.content[a], this.content[a] = n, t = a;
			}
		}
	};
	function Ml(t, e, n = {}) {
		if (!z(n = n || {})) throw new Error("options is invalid");
		let r = n.obstacles || w([]), i = n.resolution || 100;
		if (!t) throw new Error("start is required");
		if (!e) throw new Error("end is required");
		if (i && (!F(i) || i <= 0)) throw new Error("options.resolution must be a number, greater than 0");
		const o = j(t), s = j(e);
		if (t = y(o), e = y(s), "FeatureCollection" === r.type) {
			if (0 === r.features.length) return x([o, s]);
		} else if ("Feature" === r.type && "Polygon" === r.geometry.type) r = w([r]);
		else {
			if ("Polygon" !== r.type) throw new Error("invalid obstacles");
			r = w([g(W(r))]);
		}
		const a = r;
		a.features.push(t), a.features.push(e);
		const [u, l, c, h] = Mt(xl(Ct(Mt(a)), 1.15));
		a.features.pop(), a.features.pop();
		const f = Q([u, l], [c, l], n) / i, d = (c - u) / f, p = Q([u, l], [u, h], n) / i, v = (h - l) / p, m = f % 1 * d / 2, _ = [], E = [];
		let b, k, I = 1 / 0, N = 1 / 0, M = h - p % 1 * v / 2, S = 0;
		for (; M >= l;) {
			const n = [], i = [];
			let o = u + m, s = 0;
			for (; o <= c;) {
				const a = y([o, M]), u = Sl(a, r);
				n.push(u ? 0 : 1), i.push(o + "|" + M);
				const l = Q(a, t);
				!u && l < I && (I = l, b = {
					x: s,
					y: S
				});
				const c = Q(a, e);
				!u && c < N && (N = c, k = {
					x: s,
					y: S
				}), o += d, s++;
			}
			E.push(n), _.push(i), M -= v, S++;
		}
		const L = new kl(E, { diagonal: !0 }), P = L.grid[b.y][b.x], O = L.grid[k.y][k.x], T = bl.search(L, P, O), C = [o];
		return T.forEach(function(t) {
			const e = _[t.x][t.y].split("|");
			C.push([+e[0], +e[1]]);
		}), C.push(s), xn(x(C));
	}
	function Sl(t, e) {
		for (let n = 0; n < e.features.length; n++) if (Zt(t, e.features[n])) return !0;
		return !1;
	}
	function Ll(t, e) {
		var n = t[0] - e[0], r = t[1] - e[1];
		return n * n + r * r;
	}
	function Pl(t, e, n) {
		var r = e[0], i = e[1], o = n[0] - r, s = n[1] - i;
		if (0 !== o || 0 !== s) {
			var a = ((t[0] - r) * o + (t[1] - i) * s) / (o * o + s * s);
			a > 1 ? (r = n[0], i = n[1]) : a > 0 && (r += o * a, i += s * a);
		}
		return (o = t[0] - r) * o + (s = t[1] - i) * s;
	}
	function Ol(t, e, n, r, i) {
		for (var o, s = r, a = e + 1; a < n; a++) {
			var u = Pl(t[a], t[e], t[n]);
			u > s && (o = a, s = u);
		}
		s > r && (o - e > 1 && Ol(t, e, o, r, i), i.push(t[o]), n - o > 1 && Ol(t, o, n, r, i));
	}
	function Tl(t, e) {
		var n = t.length - 1, r = [t[0]];
		return Ol(t, 0, n, e, r), r.push(t[n]), r;
	}
	function Cl(t, e, n) {
		if (t.length <= 2) return t;
		var r = void 0 !== e ? e * e : 1;
		return t = n ? t : function(t, e) {
			for (var n, r = t[0], i = [r], o = 1, s = t.length; o < s; o++) Ll(n = t[o], r) > e && (i.push(n), r = n);
			return r !== n && i.push(n), i;
		}(t, r), Tl(t, r);
	}
	function Rl(t, e = {}) {
		var n, r, i;
		if (!z(e = null != e ? e : {})) throw new Error("options is invalid");
		const o = null != (n = e.tolerance) ? n : 1, s = null != (r = e.highQuality) && r, a = null != (i = e.mutate) && i;
		if (!t) throw new Error("geojson is required");
		if (o && o < 0) throw new Error("invalid tolerance");
		return !0 !== a && (t = Ci(t)), ft(t, function(t) {
			(function(t, e, n) {
				const r = t.type;
				if ("Point" === r || "MultiPoint" === r) return t;
				if (xn(t, { mutate: !0 }), "GeometryCollection" !== r) switch (r) {
					case "LineString":
						t.coordinates = Cl(t.coordinates, e, n);
						break;
					case "MultiLineString":
						t.coordinates = t.coordinates.map((t) => Cl(t, e, n));
						break;
					case "Polygon":
						t.coordinates = Al(t.coordinates, e, n);
						break;
					case "MultiPolygon": t.coordinates = t.coordinates.map((t) => Al(t, e, n));
				}
			})(t, o, s);
		}), t;
	}
	function Al(t, e, n) {
		return t.map(function(t) {
			if (t.length < 4) throw new Error("invalid polygon");
			let r = e, i = Cl(t, r, n);
			for (; !Dl(i) && r >= Number.EPSILON;) r -= .01 * r, i = Cl(t, r, n);
			return Dl(i) ? (i[i.length - 1][0] === i[0][0] && i[i.length - 1][1] === i[0][1] || i.push(i[0]), i) : t;
		});
	}
	function Dl(t) {
		return !(t.length < 3 || 3 === t.length && t[2][0] === t[0][0] && t[2][1] === t[0][1]);
	}
	function Fl(t) {
		var e = t[0], n = t[1], r = t[2], i = t[3];
		if (Q(t.slice(0, 2), [r, n]) >= Q(t.slice(0, 2), [e, i])) {
			var o = (n + i) / 2;
			return [
				e,
				o - (r - e) / 2,
				r,
				o + (r - e) / 2
			];
		}
		var s = (e + r) / 2;
		return [
			s - (i - n) / 2,
			n,
			s + (i - n) / 2,
			i
		];
	}
	function zl(t, e) {
		var n;
		if (!z(e = e || {})) throw new Error("options is invalid");
		const r = e.steps || 64, i = e.weight, o = e.properties || {};
		if (!F(r)) throw new Error("steps must be a number");
		if (!z(o)) throw new Error("properties must be a number");
		const s = ht(t).length, a = xi(t, { weight: i });
		let u = 0, l = 0, c = 0;
		lt(t, function(t) {
			var e;
			const n = i && (null == (e = t.properties) ? void 0 : e[i]) || 1, r = ql(X(t), X(a));
			u += Math.pow(r.x, 2) * n, l += Math.pow(r.y, 2) * n, c += r.x * r.y * n;
		});
		const h = u - l, f = Math.sqrt(Math.pow(h, 2) + 4 * Math.pow(c, 2)), d = 2 * c, g = Math.atan((h + f) / d), p = 180 * g / Math.PI;
		let y = 0, v = 0, m = 0;
		lt(t, function(t) {
			var e;
			const n = i && (null == (e = t.properties) ? void 0 : e[i]) || 1, r = ql(X(t), X(a));
			y += Math.pow(r.x * Math.cos(g) - r.y * Math.sin(g), 2) * n, v += Math.pow(r.x * Math.sin(g) + r.y * Math.cos(g), 2) * n, m += n;
		});
		const _ = Math.sqrt(2 * y / m), x = Math.sqrt(2 * v / m), E = Ws(a, _, x, {
			units: "degrees",
			angle: p,
			steps: r,
			properties: o
		}), b = Lu(t, w([E])), k = {
			meanCenterCoordinates: X(a),
			semiMajorAxis: _,
			semiMinorAxis: x,
			numberOfFeatures: s,
			angle: p,
			percentageWithinEllipse: 100 * ht(b).length / s
		};
		return E.properties = null != (n = E.properties) ? n : {}, E.properties.standardDeviationalEllipse = k, E;
	}
	function ql(t, e) {
		return {
			x: t[0] - e[0],
			y: t[1] - e[1]
		};
	}
	function Gl(t, e, n, r) {
		return t = Ci(t), e = Ci(e), lt(t, function(t) {
			t.properties || (t.properties = {}), lt(e, function(e) {
				t.properties && e.properties && void 0 === t.properties[r] && Zt(t, e) && (t.properties[r] = e.properties[n]);
			});
		}), t;
	}
	var Yl = l(s((t, e) => {
		function n(t, e, n) {
			n = n || 2;
			var i, s, a, u, l, f, d, p = e && e.length, y = p ? e[0] * n : t.length, v = r(t, 0, y, n, !0), m = [];
			if (!v || v.next === v.prev) return m;
			if (p && (v = function(t, e, n, i) {
				for (var o, s = [], a = 0, u = e.length; a < u; a++) (o = r(t, e[a] * i, a < u - 1 ? e[a + 1] * i : t.length, i, !1)) === o.next && (o.steiner = !0), s.push(g(o));
				for (s.sort(c), a = 0; a < s.length; a++) n = h(s[a], n);
				return n;
			}(t, e, v, n)), t.length > 80 * n) {
				i = a = t[0], s = u = t[1];
				for (var _ = n; _ < y; _ += n) (l = t[_]) < i && (i = l), (f = t[_ + 1]) < s && (s = f), l > a && (a = l), f > u && (u = f);
				d = 0 !== (d = Math.max(a - i, u - s)) ? 32767 / d : 0;
			}
			return o(v, m, n, i, s, d, 0), m;
		}
		function r(t, e, n, r, i) {
			var o, s;
			if (i === M(t, e, n, r) > 0) for (o = e; o < n; o += r) s = k(o, t[o], t[o + 1], s);
			else for (o = n - r; o >= e; o -= r) s = k(o, t[o], t[o + 1], s);
			return s && m(s, s.next) && (I(s), s = s.next), s;
		}
		function i(t, e) {
			if (!t) return t;
			e || (e = t);
			var n, r = t;
			do
				if (n = !1, r.steiner || !m(r, r.next) && 0 !== v(r.prev, r, r.next)) r = r.next;
				else {
					if (I(r), (r = e = r.prev) === r.next) break;
					n = !0;
				}
			while (n || r !== e);
			return e;
		}
		function o(t, e, n, r, c, h, f) {
			if (t) {
				!f && h && function(t, e, n, r) {
					var i = t;
					do
						0 === i.z && (i.z = d(i.x, i.y, e, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
					while (i !== t);
					i.prevZ.nextZ = null, i.prevZ = null, function(t) {
						var e, n, r, i, o, s, a, u, l = 1;
						do {
							for (n = t, t = null, o = null, s = 0; n;) {
								for (s++, r = n, a = 0, e = 0; e < l && (a++, r = r.nextZ); e++);
								for (u = l; a > 0 || u > 0 && r;) 0 !== a && (0 === u || !r || n.z <= r.z) ? (i = n, n = n.nextZ, a--) : (i = r, r = r.nextZ, u--), o ? o.nextZ = i : t = i, i.prevZ = o, o = i;
								n = r;
							}
							o.nextZ = null, l *= 2;
						} while (s > 1);
					}(i);
				}(t, r, c, h);
				for (var g, p, y = t; t.prev !== t.next;) if (g = t.prev, p = t.next, h ? a(t, r, c, h) : s(t)) e.push(g.i / n | 0), e.push(t.i / n | 0), e.push(p.i / n | 0), I(t), t = p.next, y = p.next;
				else if ((t = p) === y) {
					f ? 1 === f ? o(t = u(i(t), e, n), e, n, r, c, h, 2) : 2 === f && l(t, e, n, r, c, h) : o(i(t), e, n, r, c, h, 1);
					break;
				}
			}
		}
		function s(t) {
			var e = t.prev, n = t, r = t.next;
			if (v(e, n, r) >= 0) return !1;
			for (var i = e.x, o = n.x, s = r.x, a = e.y, u = n.y, l = r.y, c = i < o ? i < s ? i : s : o < s ? o : s, h = a < u ? a < l ? a : l : u < l ? u : l, f = i > o ? i > s ? i : s : o > s ? o : s, d = a > u ? a > l ? a : l : u > l ? u : l, g = r.next; g !== e;) {
				if (g.x >= c && g.x <= f && g.y >= h && g.y <= d && p(i, a, o, u, s, l, g.x, g.y) && v(g.prev, g, g.next) >= 0) return !1;
				g = g.next;
			}
			return !0;
		}
		function a(t, e, n, r) {
			var i = t.prev, o = t, s = t.next;
			if (v(i, o, s) >= 0) return !1;
			for (var a = i.x, u = o.x, l = s.x, c = i.y, h = o.y, f = s.y, g = a < u ? a < l ? a : l : u < l ? u : l, y = c < h ? c < f ? c : f : h < f ? h : f, m = a > u ? a > l ? a : l : u > l ? u : l, _ = c > h ? c > f ? c : f : h > f ? h : f, x = d(g, y, e, n, r), E = d(m, _, e, n, r), w = t.prevZ, b = t.nextZ; w && w.z >= x && b && b.z <= E;) {
				if (w.x >= g && w.x <= m && w.y >= y && w.y <= _ && w !== i && w !== s && p(a, c, u, h, l, f, w.x, w.y) && v(w.prev, w, w.next) >= 0) return !1;
				if (w = w.prevZ, b.x >= g && b.x <= m && b.y >= y && b.y <= _ && b !== i && b !== s && p(a, c, u, h, l, f, b.x, b.y) && v(b.prev, b, b.next) >= 0) return !1;
				b = b.nextZ;
			}
			for (; w && w.z >= x;) {
				if (w.x >= g && w.x <= m && w.y >= y && w.y <= _ && w !== i && w !== s && p(a, c, u, h, l, f, w.x, w.y) && v(w.prev, w, w.next) >= 0) return !1;
				w = w.prevZ;
			}
			for (; b && b.z <= E;) {
				if (b.x >= g && b.x <= m && b.y >= y && b.y <= _ && b !== i && b !== s && p(a, c, u, h, l, f, b.x, b.y) && v(b.prev, b, b.next) >= 0) return !1;
				b = b.nextZ;
			}
			return !0;
		}
		function u(t, e, n) {
			var r = t;
			do {
				var o = r.prev, s = r.next.next;
				!m(o, s) && _(o, r, r.next, s) && w(o, s) && w(s, o) && (e.push(o.i / n | 0), e.push(r.i / n | 0), e.push(s.i / n | 0), I(r), I(r.next), r = t = s), r = r.next;
			} while (r !== t);
			return i(r);
		}
		function l(t, e, n, r, s, a) {
			var u = t;
			do {
				for (var l = u.next.next; l !== u.prev;) {
					if (u.i !== l.i && y(u, l)) {
						var c = b(u, l);
						u = i(u, u.next), c = i(c, c.next), o(u, e, n, r, s, a, 0), o(c, e, n, r, s, a, 0);
						return;
					}
					l = l.next;
				}
				u = u.next;
			} while (u !== t);
		}
		function c(t, e) {
			return t.x - e.x;
		}
		function h(t, e) {
			var n = function(t, e) {
				var n, r = e, i = t.x, o = t.y, s = -1 / 0;
				do {
					if (o <= r.y && o >= r.next.y && r.next.y !== r.y) {
						var a = r.x + (o - r.y) * (r.next.x - r.x) / (r.next.y - r.y);
						if (a <= i && a > s && (s = a, n = r.x < r.next.x ? r : r.next, a === i)) return n;
					}
					r = r.next;
				} while (r !== e);
				if (!n) return null;
				var u, l = n, c = n.x, h = n.y, d = 1 / 0;
				r = n;
				do
					i >= r.x && r.x >= c && i !== r.x && p(o < h ? i : s, o, c, h, o < h ? s : i, o, r.x, r.y) && (u = Math.abs(o - r.y) / (i - r.x), w(r, t) && (u < d || u === d && (r.x > n.x || r.x === n.x && f(n, r))) && (n = r, d = u)), r = r.next;
				while (r !== l);
				return n;
			}(t, e);
			if (!n) return e;
			var r = b(n, t);
			return i(r, r.next), i(n, n.next);
		}
		function f(t, e) {
			return v(t.prev, t, e.prev) < 0 && v(e.next, t, t.next) < 0;
		}
		function d(t, e, n, r, i) {
			return (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t = (t - n) * i | 0) | t << 8)) | t << 4)) | t << 2)) | t << 1)) | (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e = (e - r) * i | 0) | e << 8)) | e << 4)) | e << 2)) | e << 1)) << 1;
		}
		function g(t) {
			var e = t, n = t;
			do
				(e.x < n.x || e.x === n.x && e.y < n.y) && (n = e), e = e.next;
			while (e !== t);
			return n;
		}
		function p(t, e, n, r, i, o, s, a) {
			return (i - s) * (e - a) >= (t - s) * (o - a) && (t - s) * (r - a) >= (n - s) * (e - a) && (n - s) * (o - a) >= (i - s) * (r - a);
		}
		function y(t, e) {
			return t.next.i !== e.i && t.prev.i !== e.i && !function(t, e) {
				var n = t;
				do {
					if (n.i !== t.i && n.next.i !== t.i && n.i !== e.i && n.next.i !== e.i && _(n, n.next, t, e)) return !0;
					n = n.next;
				} while (n !== t);
				return !1;
			}(t, e) && (w(t, e) && w(e, t) && function(t, e) {
				var n = t, r = !1, i = (t.x + e.x) / 2, o = (t.y + e.y) / 2;
				do
					n.y > o != n.next.y > o && n.next.y !== n.y && i < (n.next.x - n.x) * (o - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
				while (n !== t);
				return r;
			}(t, e) && (v(t.prev, t, e.prev) || v(t, e.prev, e)) || m(t, e) && v(t.prev, t, t.next) > 0 && v(e.prev, e, e.next) > 0);
		}
		function v(t, e, n) {
			return (e.y - t.y) * (n.x - e.x) - (e.x - t.x) * (n.y - e.y);
		}
		function m(t, e) {
			return t.x === e.x && t.y === e.y;
		}
		function _(t, e, n, r) {
			var i = E(v(t, e, n)), o = E(v(t, e, r)), s = E(v(n, r, t)), a = E(v(n, r, e));
			return i !== o && s !== a || !(0 !== i || !x(t, n, e)) || !(0 !== o || !x(t, r, e)) || !(0 !== s || !x(n, t, r)) || !(0 !== a || !x(n, e, r));
		}
		function x(t, e, n) {
			return e.x <= Math.max(t.x, n.x) && e.x >= Math.min(t.x, n.x) && e.y <= Math.max(t.y, n.y) && e.y >= Math.min(t.y, n.y);
		}
		function E(t) {
			return t > 0 ? 1 : t < 0 ? -1 : 0;
		}
		function w(t, e) {
			return v(t.prev, t, t.next) < 0 ? v(t, e, t.next) >= 0 && v(t, t.prev, e) >= 0 : v(t, e, t.prev) < 0 || v(t, t.next, e) < 0;
		}
		function b(t, e) {
			var n = new N(t.i, t.x, t.y), r = new N(e.i, e.x, e.y), i = t.next, o = e.prev;
			return t.next = e, e.prev = t, n.next = i, i.prev = n, r.next = n, n.prev = r, o.next = r, r.prev = o, r;
		}
		function k(t, e, n, r) {
			var i = new N(t, e, n);
			return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
		}
		function I(t) {
			t.next.prev = t.prev, t.prev.next = t.next, t.prevZ && (t.prevZ.nextZ = t.nextZ), t.nextZ && (t.nextZ.prevZ = t.prevZ);
		}
		function N(t, e, n) {
			this.i = t, this.x = e, this.y = n, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
		}
		function M(t, e, n, r) {
			for (var i = 0, o = e, s = n - r; o < n; o += r) i += (t[s] - t[o]) * (t[o + 1] + t[s + 1]), s = o;
			return i;
		}
		e.exports = n, e.exports.default = n, n.deviation = function(t, e, n, r) {
			var i = e && e.length, o = i ? e[0] * n : t.length, s = Math.abs(M(t, 0, o, n));
			if (i) for (var a = 0, u = e.length; a < u; a++) {
				var l = e[a] * n, c = a < u - 1 ? e[a + 1] * n : t.length;
				s -= Math.abs(M(t, l, c, n));
			}
			var h = 0;
			for (a = 0; a < r.length; a += 3) {
				var f = r[a] * n, d = r[a + 1] * n, g = r[a + 2] * n;
				h += Math.abs((t[f] - t[g]) * (t[d + 1] - t[f + 1]) - (t[f] - t[d]) * (t[g + 1] - t[f + 1]));
			}
			return 0 === s && 0 === h ? 0 : Math.abs((h - s) / s);
		}, n.flatten = function(t) {
			for (var e = t[0][0].length, n = {
				vertices: [],
				holes: [],
				dimensions: e
			}, r = 0, i = 0; i < t.length; i++) {
				for (var o = 0; o < t[i].length; o++) for (var s = 0; s < e; s++) n.vertices.push(t[i][o][s]);
				i > 0 && (r += t[i - 1].length, n.holes.push(r));
			}
			return n;
		};
	})(), 1);
	function jl(t) {
		if (!t.geometry || "Polygon" !== t.geometry.type && "MultiPolygon" !== t.geometry.type) throw new Error("input must be a Polygon or MultiPolygon");
		const e = {
			type: "FeatureCollection",
			features: []
		};
		return "Polygon" === t.geometry.type ? e.features = Xl(t.geometry.coordinates) : t.geometry.coordinates.forEach(function(t) {
			e.features = e.features.concat(Xl(t));
		}), e;
	}
	function Xl(t) {
		const e = function(t) {
			const e = {
				vertices: [],
				holes: [],
				dimensions: 3
			};
			let n = 0;
			for (let r = 0; r < t.length; r++) {
				for (let n = 0; n < t[r].length; n++) for (let i = 0; i < 3; i++) e.vertices.push(t[r][n][i]);
				r > 0 && (n += t[r - 1].length, e.holes.push(n));
			}
			return e;
		}(t), n = (0, Yl.default)(e.vertices, e.holes, 3), r = [], i = [];
		n.forEach(function(t, r) {
			const o = n[r];
			void 0 !== e.vertices[3 * o + 2] ? i.push([
				e.vertices[3 * o],
				e.vertices[3 * o + 1],
				e.vertices[3 * o + 2]
			]) : i.push([e.vertices[3 * o], e.vertices[3 * o + 1]]);
		});
		for (var o = 0; o < i.length; o += 3) {
			const t = i.slice(o, o + 3);
			t.push(i[o]), r.push(m([t]));
		}
		return r;
	}
	function Ul(t, e, n, r) {
		if (!z(r = r || {})) throw new Error("options is invalid");
		var i = r.units, o = r.zTranslation, s = r.mutate;
		if (!t) throw new Error("geojson is required");
		if (null == e || isNaN(e)) throw new Error("distance is required");
		if (o && "number" != typeof o && isNaN(o)) throw new Error("zTranslation is not a number");
		if (o = void 0 !== o ? o : 0, 0 === e && 0 === o) return t;
		if (null == n || isNaN(n)) throw new Error("direction is required");
		return e < 0 && (e = -e, n += 180), !1 !== s && void 0 !== s || (t = Ci(t)), ot(t, function(t) {
			var r = X(Hs(t, e, n, { units: i }));
			t[0] = r[0], t[1] = r[1], o && 3 === t.length && (t[2] += o);
		}), q(t), t;
	}
	function Vl(t, e = {}) {
		const n = [];
		if (ft(t, (t) => {
			n.push(t.coordinates);
		}), n.length < 2) throw new Error("Must have at least 2 geometries");
		const r = Ds(n[0], ...n.slice(1));
		return 0 === r.length ? null : 1 === r.length ? m(r[0], e.properties) : I(r, e.properties);
	}
	function Hl(t, e) {
		if (!t || !e) return !1;
		if (t.length !== e.length) return !1;
		for (var n = 0, r = t.length; n < r; n++) if (t[n] instanceof Array && e[n] instanceof Array) {
			if (!Hl(t[n], e[n])) return !1;
		} else if (t[n] !== e[n]) return !1;
		return !0;
	}
	function Zl(t) {
		if ("Feature" != t.type) throw new Error("The input must a geojson object of type Feature");
		if (void 0 === t.geometry || null == t.geometry) throw new Error("The input must a geojson object with a non-empty geometry");
		if ("Polygon" != t.geometry.type) throw new Error("The input must be a geojson Polygon");
		for (var e = t.geometry.coordinates.length, n = [], r = 0; r < e; r++) {
			var i = t.geometry.coordinates[r];
			Ql(i[0], i[i.length - 1]) || i.push(i[0]);
			for (var o = 0; o < i.length - 1; o++) n.push(i[o]);
		}
		if (!function(t) {
			for (var e = {}, n = 1, r = 0, i = t.length; r < i; ++r) {
				if (Object.prototype.hasOwnProperty.call(e, t[r].toString())) {
					n = 0;
					break;
				}
				e[t[r].toString()] = 1;
			}
			return n;
		}(n)) throw new Error("The input polygon may not have duplicate vertices (except for the first and last vertex of each ring)");
		var s = n.length, a = function(t, e) {
			if ("Polygon" !== t.geometry.type) throw new Error("The input feature must be a Polygon");
			for (var n = t.geometry.coordinates, r = [], i = {}, o = [], s = 0; s < n.length; s++) for (var a = 0; a < n[s].length - 1; a++) o.push(f(s, a));
			var u = new Kt.default();
			u.load(o);
			for (var l = 0; l < n.length; l++) for (var c = 0; c < n[l].length - 1; c++) u.search(f(l, c)).forEach(function(t) {
				var e = t.ring, n = t.edge;
				h(l, c, e, n);
			});
			return r;
			function h(t, o, s, a) {
				var u, l, c = n[t][o], h = n[t][o + 1], f = n[s][a], d = n[s][a + 1], g = function(t, e, n, r) {
					if (Hl(t, n) || Hl(t, r) || Hl(e, n) || Hl(r, n)) return null;
					var i = t[0], o = t[1], s = e[0], a = e[1], u = n[0], l = n[1], c = r[0], h = r[1], f = (i - s) * (l - h) - (o - a) * (u - c);
					return 0 === f ? null : [((i * a - o * s) * (u - c) - (i - s) * (u * h - l * c)) / f, ((i * a - o * s) * (l - h) - (o - a) * (u * h - l * c)) / f];
				}(c, h, f, d);
				if (null !== g && (u = h[0] !== c[0] ? (g[0] - c[0]) / (h[0] - c[0]) : (g[1] - c[1]) / (h[1] - c[1]), l = d[0] !== f[0] ? (g[0] - f[0]) / (d[0] - f[0]) : (g[1] - f[1]) / (d[1] - f[1]), !(u >= 1 || u <= 0 || l >= 1 || l <= 0))) {
					var p = g, y = !i[p.toString()];
					y && (i[p.toString()] = !0), e && r.push(e(g, t, o, c, h, u, s, a, f, d, l, y));
				}
			}
			function f(t, e) {
				var r, i, o, s, a = n[t][e], u = n[t][e + 1];
				return a[0] < u[0] ? (r = a[0], i = u[0]) : (r = u[0], i = a[0]), a[1] < u[1] ? (o = a[1], s = u[1]) : (o = u[1], s = a[1]), {
					minX: r,
					minY: o,
					maxX: i,
					maxY: s,
					ring: t,
					edge: e
				};
			}
		}(t, function(t, e, n, r, i, o, s, a, u, l, c, h) {
			return [
				t,
				e,
				n,
				r,
				i,
				o,
				s,
				a,
				u,
				l,
				c,
				h
			];
		}), u = a.length;
		if (0 == u) {
			var l = [];
			for (r = 0; r < e; r++) l.push(m([t.geometry.coordinates[r]], {
				parent: -1,
				winding: Kl(t.geometry.coordinates[r])
			}));
			let n = w(l);
			return F(n), z(n), n;
		}
		var c = [], h = [];
		for (r = 0; r < e; r++) for (c.push([]), o = 0; o < t.geometry.coordinates[r].length - 1; o++) c[r].push([new Wl(t.geometry.coordinates[r][tc(o + 1, t.geometry.coordinates[r].length - 1)], 1, [r, o], [r, tc(o + 1, t.geometry.coordinates[r].length - 1)], void 0)]), h.push(new $l(t.geometry.coordinates[r][o], [r, tc(o - 1, t.geometry.coordinates[r].length - 1)], [r, o], void 0, void 0, !1, !0));
		for (r = 0; r < u; r++) c[a[r][1]][a[r][2]].push(new Wl(a[r][0], a[r][5], [a[r][1], a[r][2]], [a[r][6], a[r][7]], void 0)), a[r][11] && h.push(new $l(a[r][0], [a[r][1], a[r][2]], [a[r][6], a[r][7]], void 0, void 0, !0, !0));
		var f = h.length;
		for (r = 0; r < c.length; r++) for (o = 0; o < c[r].length; o++) c[r][o].sort(function(t, e) {
			return t.param < e.param ? -1 : 1;
		});
		var d = [];
		for (r = 0; r < f; r++) d.push({
			minX: h[r].coord[0],
			minY: h[r].coord[1],
			maxX: h[r].coord[0],
			maxY: h[r].coord[1],
			index: r
		});
		var g = new Kt.default();
		for (g.load(d), r = 0; r < c.length; r++) for (o = 0; o < c[r].length; o++) for (var p = 0; p < c[r][o].length; p++) {
			let e;
			e = p == c[r][o].length - 1 ? c[r][tc(o + 1, t.geometry.coordinates[r].length - 1)][0].coord : c[r][o][p + 1].coord;
			var y = g.search({
				minX: e[0],
				minY: e[1],
				maxX: e[0],
				maxY: e[1]
			})[0];
			c[r][o][p].nxtIsectAlongEdgeIn = y.index;
		}
		for (r = 0; r < c.length; r++) for (o = 0; o < c[r].length; o++) for (p = 0; p < c[r][o].length; p++) {
			let t = c[r][o][p].coord;
			var v = (y = g.search({
				minX: t[0],
				minY: t[1],
				maxX: t[0],
				maxY: t[1]
			})[0]).index;
			v < s ? h[v].nxtIsectAlongRingAndEdge2 = c[r][o][p].nxtIsectAlongEdgeIn : Ql(h[v].ringAndEdge1, c[r][o][p].ringAndEdgeIn) ? h[v].nxtIsectAlongRingAndEdge1 = c[r][o][p].nxtIsectAlongEdgeIn : h[v].nxtIsectAlongRingAndEdge2 = c[r][o][p].nxtIsectAlongEdgeIn;
		}
		var _ = [];
		for (r = 0, o = 0; o < e; o++) {
			var x = r;
			for (p = 0; p < t.geometry.coordinates[o].length - 1; p++) h[r].coord[0] < h[x].coord[0] && (x = r), r++;
			var E = h[x].nxtIsectAlongRingAndEdge2;
			for (p = 0; p < h.length; p++) if (h[p].nxtIsectAlongRingAndEdge1 == x || h[p].nxtIsectAlongRingAndEdge2 == x) {
				var b = p;
				break;
			}
			var k = Jl([
				h[b].coord,
				h[x].coord,
				h[E].coord
			], !0) ? 1 : -1;
			_.push({
				isect: x,
				parent: -1,
				winding: k
			});
		}
		for (_.sort(function(t, e) {
			return h[t.isect].coord > h[e.isect].coord ? -1 : 1;
		}), l = []; _.length > 0;) {
			var I = _.pop(), N = I.isect, M = I.parent, S = I.winding, L = l.length, P = [h[N].coord], O = N;
			if (h[N].ringAndEdge1Walkable) var T = h[N].ringAndEdge1, C = h[N].nxtIsectAlongRingAndEdge1;
			else T = h[N].ringAndEdge2, C = h[N].nxtIsectAlongRingAndEdge2;
			for (; !Ql(h[N].coord, h[C].coord);) {
				P.push(h[C].coord);
				var R = void 0;
				for (r = 0; r < _.length; r++) if (_[r].isect == C) {
					R = r;
					break;
				}
				if (null != R && _.splice(R, 1), Ql(T, h[C].ringAndEdge1)) {
					if (T = h[C].ringAndEdge2, h[C].ringAndEdge2Walkable = !1, h[C].ringAndEdge1Walkable) {
						var A = { isect: C };
						Jl([
							h[O].coord,
							h[C].coord,
							h[h[C].nxtIsectAlongRingAndEdge2].coord
						], 1 == S) ? (A.parent = M, A.winding = -S) : (A.parent = L, A.winding = S), _.push(A);
					}
					O = C, C = h[C].nxtIsectAlongRingAndEdge2;
				} else T = h[C].ringAndEdge1, h[C].ringAndEdge1Walkable = !1, h[C].ringAndEdge2Walkable && (A = { isect: C }, Jl([
					h[O].coord,
					h[C].coord,
					h[h[C].nxtIsectAlongRingAndEdge1].coord
				], 1 == S) ? (A.parent = M, A.winding = -S) : (A.parent = L, A.winding = S), _.push(A)), O = C, C = h[C].nxtIsectAlongRingAndEdge1;
			}
			P.push(h[C].coord), l.push(m([P], {
				index: L,
				parent: M,
				winding: S,
				netWinding: void 0
			}));
		}
		let D = w(l);
		function F(t) {
			for (var e = [], n = 0; n < t.features.length; n++) -1 == t.features[n].properties.parent && e.push(n);
			if (e.length > 1) for (n = 0; n < e.length; n++) {
				for (var r = -1, i = 1 / 0, o = 0; o < t.features.length; o++) e[n] != o && Zt(t.features[e[n]].geometry.coordinates[0][0], t.features[o], { ignoreBoundary: !0 }) && wt(t.features[o]) < i && (r = o);
				t.features[e[n]].properties.parent = r;
			}
		}
		function z(t) {
			for (var e = 0; e < t.features.length; e++) if (-1 == t.features[e].properties.parent) {
				var n = t.features[e].properties.winding;
				t.features[e].properties.netWinding = n, q(t, e, n);
			}
		}
		function q(t, e, n) {
			for (var r = 0; r < t.features.length; r++) if (t.features[r].properties.parent == e) {
				var i = n + t.features[r].properties.winding;
				t.features[r].properties.netWinding = i, q(t, r, i);
			}
		}
		return F(D), z(D), D;
	}
	var Wl = class {
		constructor(t, e, n, r, i) {
			this.coord = t, this.param = e, this.ringAndEdgeIn = n, this.ringAndEdgeOut = r, this.nxtIsectAlongEdgeIn = i;
		}
	}, $l = class {
		constructor(t, e, n, r, i, o, s) {
			this.coord = t, this.ringAndEdge1 = e, this.ringAndEdge2 = n, this.nxtIsectAlongRingAndEdge1 = r, this.nxtIsectAlongRingAndEdge2 = i, this.ringAndEdge1Walkable = o, this.ringAndEdge2Walkable = s;
		}
	};
	function Jl(t, e) {
		if (void 0 === e && (e = !0), 3 != t.length) throw new Error("This function requires an array of three points [x,y]");
		return (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) >= 0 == e;
	}
	function Kl(t) {
		for (var e = 0, n = 0; n < t.length - 1; n++) t[n][0] < t[e][0] && (e = n);
		if (Jl([
			t[tc(e - 1, t.length - 1)],
			t[e],
			t[tc(e + 1, t.length - 1)]
		], !0)) var r = 1;
		else r = -1;
		return r;
	}
	function Ql(t, e) {
		if (!t || !e) return !1;
		if (t.length != e.length) return !1;
		for (var n = 0, r = t.length; n < r; n++) if (t[n] instanceof Array && e[n] instanceof Array) {
			if (!Ql(t[n], e[n])) return !1;
		} else if (t[n] != e[n]) return !1;
		return !0;
	}
	function tc(t, e) {
		return (t % e + e) % e;
	}
	function ec(t) {
		var e = [];
		return gt(t, function(t) {
			"Polygon" === t.geometry.type && lt(Zl(t), function(n) {
				e.push(m(n.geometry.coordinates, t.properties));
			});
		}), w(e);
	}
	function nc(t) {
		return function() {
			return t;
		};
	}
	function rc(t) {
		return t[0];
	}
	function ic(t) {
		return t[1];
	}
	function oc() {
		this._ = null;
	}
	function sc(t) {
		t.U = t.C = t.L = t.R = t.P = t.N = null;
	}
	function ac(t, e) {
		var n = e, r = e.R, i = n.U;
		i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.R = r.L, n.R && (n.R.U = n), r.L = n;
	}
	function uc(t, e) {
		var n = e, r = e.L, i = n.U;
		i ? i.L === n ? i.L = r : i.R = r : t._ = r, r.U = i, n.U = r, n.L = r.R, n.L && (n.L.U = n), r.R = n;
	}
	function lc(t) {
		for (; t.L;) t = t.L;
		return t;
	}
	function cc(t, e, n, r) {
		var i = [null, null], o = Rc.push(i) - 1;
		return i.left = t, i.right = e, n && fc(i, t, e, n), r && fc(i, e, t, r), Tc[t.index].halfedges.push(o), Tc[e.index].halfedges.push(o), i;
	}
	function hc(t, e, n) {
		var r = [e, n];
		return r.left = t, r;
	}
	function fc(t, e, n, r) {
		t[0] || t[1] ? t.left === n ? t[1] = r : t[0] = r : (t[0] = r, t.left = e, t.right = n);
	}
	function dc(t, e, n, r, i) {
		var o = t[0], s = t[1], a = o[0], u = o[1], l = 0, c = 1, h = s[0] - a, f = s[1] - u, d = e - a;
		if (h || !(d > 0)) {
			if (d /= h, h < 0) {
				if (d < l) return;
				d < c && (c = d);
			} else if (h > 0) {
				if (d > c) return;
				d > l && (l = d);
			}
			if (d = r - a, h || !(d < 0)) {
				if (d /= h, h < 0) {
					if (d > c) return;
					d > l && (l = d);
				} else if (h > 0) {
					if (d < l) return;
					d < c && (c = d);
				}
				if (d = n - u, f || !(d > 0)) {
					if (d /= f, f < 0) {
						if (d < l) return;
						d < c && (c = d);
					} else if (f > 0) {
						if (d > c) return;
						d > l && (l = d);
					}
					if (d = i - u, f || !(d < 0)) {
						if (d /= f, f < 0) {
							if (d > c) return;
							d > l && (l = d);
						} else if (f > 0) {
							if (d < l) return;
							d < c && (c = d);
						}
						return !(l > 0 || c < 1) || (l > 0 && (t[0] = [a + l * h, u + l * f]), c < 1 && (t[1] = [a + c * h, u + c * f]), !0);
					}
				}
			}
		}
	}
	function gc(t, e, n, r, i) {
		var o = t[1];
		if (o) return !0;
		var s, a, u = t[0], l = t.left, c = t.right, h = l[0], f = l[1], d = c[0], g = c[1], p = (h + d) / 2, y = (f + g) / 2;
		if (g === f) {
			if (p < e || p >= r) return;
			if (h > d) {
				if (u) {
					if (u[1] >= i) return;
				} else u = [p, n];
				o = [p, i];
			} else {
				if (u) {
					if (u[1] < n) return;
				} else u = [p, i];
				o = [p, n];
			}
		} else if (a = y - (s = (h - d) / (g - f)) * p, s < -1 || s > 1) if (h > d) {
			if (u) {
				if (u[1] >= i) return;
			} else u = [(n - a) / s, n];
			o = [(i - a) / s, i];
		} else {
			if (u) {
				if (u[1] < n) return;
			} else u = [(i - a) / s, i];
			o = [(n - a) / s, n];
		}
		else if (f < g) {
			if (u) {
				if (u[0] >= r) return;
			} else u = [e, s * e + a];
			o = [r, s * r + a];
		} else {
			if (u) {
				if (u[0] < e) return;
			} else u = [r, s * r + a];
			o = [e, s * e + a];
		}
		return t[0] = u, t[1] = o, !0;
	}
	function pc(t, e) {
		var n = t.site, r = e.left, i = e.right;
		return n === i && (i = r, r = n), i ? Math.atan2(i[1] - r[1], i[0] - r[0]) : (n === r ? (r = e[1], i = e[0]) : (r = e[0], i = e[1]), Math.atan2(r[0] - i[0], i[1] - r[1]));
	}
	function yc(t, e) {
		return e[+(e.left !== t.site)];
	}
	function vc(t, e) {
		return e[+(e.left === t.site)];
	}
	oc.prototype = {
		constructor: oc,
		insert: function(t, e) {
			var n, r, i;
			if (t) {
				if (e.P = t, e.N = t.N, t.N && (t.N.P = e), t.N = e, t.R) {
					for (t = t.R; t.L;) t = t.L;
					t.L = e;
				} else t.R = e;
				n = t;
			} else this._ ? (t = lc(this._), e.P = null, e.N = t, t.P = t.L = e, n = t) : (e.P = e.N = null, this._ = e, n = null);
			for (e.L = e.R = null, e.U = n, e.C = !0, t = e; n && n.C;) n === (r = n.U).L ? (i = r.R) && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.R && (ac(this, n), n = (t = n).U), n.C = !1, r.C = !0, uc(this, r)) : (i = r.L) && i.C ? (n.C = i.C = !1, r.C = !0, t = r) : (t === n.L && (uc(this, n), n = (t = n).U), n.C = !1, r.C = !0, ac(this, r)), n = t.U;
			this._.C = !1;
		},
		remove: function(t) {
			t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
			var e, n, r, i = t.U, o = t.L, s = t.R;
			if (n = o ? s ? lc(s) : o : s, i ? i.L === t ? i.L = n : i.R = n : this._ = n, o && s ? (r = n.C, n.C = t.C, n.L = o, o.U = n, n !== s ? (i = n.U, n.U = t.U, t = n.R, i.L = t, n.R = s, s.U = n) : (n.U = i, i = n, t = n.R)) : (r = t.C, t = n), t && (t.U = i), !r) if (t && t.C) t.C = !1;
			else {
				do {
					if (t === this._) break;
					if (t === i.L) {
						if ((e = i.R).C && (e.C = !1, i.C = !0, ac(this, i), e = i.R), e.L && e.L.C || e.R && e.R.C) {
							e.R && e.R.C || (e.L.C = !1, e.C = !0, uc(this, e), e = i.R), e.C = i.C, i.C = e.R.C = !1, ac(this, i), t = this._;
							break;
						}
					} else if ((e = i.L).C && (e.C = !1, i.C = !0, uc(this, i), e = i.L), e.L && e.L.C || e.R && e.R.C) {
						e.L && e.L.C || (e.R.C = !1, e.C = !0, ac(this, e), e = i.L), e.C = i.C, i.C = e.L.C = !1, uc(this, i), t = this._;
						break;
					}
					e.C = !0, t = i, i = i.U;
				} while (!t.C);
				t && (t.C = !1);
			}
		}
	};
	var mc, _c = [];
	function xc() {
		sc(this), this.x = this.y = this.arc = this.site = this.cy = null;
	}
	function Ec(t) {
		var e = t.P, n = t.N;
		if (e && n) {
			var r = e.site, i = t.site, o = n.site;
			if (r !== o) {
				var s = i[0], a = i[1], u = r[0] - s, l = r[1] - a, c = o[0] - s, h = o[1] - a, f = 2 * (u * h - l * c);
				if (!(f >= -1e-12)) {
					var d = u * u + l * l, g = c * c + h * h, p = (h * d - l * g) / f, y = (u * g - c * d) / f, v = _c.pop() || new xc();
					v.arc = t, v.site = i, v.x = p + s, v.y = (v.cy = y + a) + Math.sqrt(p * p + y * y), t.circle = v;
					for (var m = null, _ = Cc._; _;) if (v.y < _.y || v.y === _.y && v.x <= _.x) {
						if (!_.L) {
							m = _.P;
							break;
						}
						_ = _.L;
					} else {
						if (!_.R) {
							m = _;
							break;
						}
						_ = _.R;
					}
					Cc.insert(m, v), m || (mc = v);
				}
			}
		}
	}
	function wc(t) {
		var e = t.circle;
		e && (e.P || (mc = e.N), Cc.remove(e), _c.push(e), sc(e), t.circle = null);
	}
	var bc = [];
	function kc() {
		sc(this), this.edge = this.site = this.circle = null;
	}
	function Ic(t) {
		var e = bc.pop() || new kc();
		return e.site = t, e;
	}
	function Nc(t) {
		wc(t), Oc.remove(t), bc.push(t), sc(t);
	}
	function Mc(t) {
		var e = t.circle, n = e.x, r = e.cy, i = [n, r], o = t.P, s = t.N, a = [t];
		Nc(t);
		for (var u = o; u.circle && Math.abs(n - u.circle.x) < 1e-6 && Math.abs(r - u.circle.cy) < 1e-6;) o = u.P, a.unshift(u), Nc(u), u = o;
		a.unshift(u), wc(u);
		for (var l = s; l.circle && Math.abs(n - l.circle.x) < 1e-6 && Math.abs(r - l.circle.cy) < 1e-6;) s = l.N, a.push(l), Nc(l), l = s;
		a.push(l), wc(l);
		for (var c = a.length, h = 1; h < c; ++h) l = a[h], u = a[h - 1], fc(l.edge, u.site, l.site, i);
		u = a[0], (l = a[c - 1]).edge = cc(u.site, l.site, null, i), Ec(u), Ec(l);
	}
	function Sc(t) {
		for (var e, n, r, i, o = t[0], s = t[1], a = Oc._; a;) if ((r = Lc(a, s) - o) > 1e-6) a = a.L;
		else {
			if (!((i = o - Pc(a, s)) > 1e-6)) {
				r > -1e-6 ? (e = a.P, n = a) : i > -1e-6 ? (e = a, n = a.N) : e = n = a;
				break;
			}
			if (!a.R) {
				e = a;
				break;
			}
			a = a.R;
		}
		(function(t) {
			Tc[t.index] = {
				site: t,
				halfedges: []
			};
		})(t);
		var u = Ic(t);
		if (Oc.insert(e, u), e || n) {
			if (e === n) return wc(e), n = Ic(e.site), Oc.insert(u, n), u.edge = n.edge = cc(e.site, u.site), Ec(e), void Ec(n);
			if (n) {
				wc(e), wc(n);
				var l = e.site, c = l[0], h = l[1], f = t[0] - c, d = t[1] - h, g = n.site, p = g[0] - c, y = g[1] - h, v = 2 * (f * y - d * p), m = f * f + d * d, _ = p * p + y * y, x = [(y * m - d * _) / v + c, (f * _ - p * m) / v + h];
				fc(n.edge, l, g, x), u.edge = cc(l, t, null, x), n.edge = cc(t, g, null, x), Ec(e), Ec(n);
			} else u.edge = cc(e.site, u.site);
		}
	}
	function Lc(t, e) {
		var n = t.site, r = n[0], i = n[1], o = i - e;
		if (!o) return r;
		var s = t.P;
		if (!s) return -1 / 0;
		var a = (n = s.site)[0], u = n[1], l = u - e;
		if (!l) return a;
		var c = a - r, h = 1 / o - 1 / l, f = c / l;
		return h ? (-f + Math.sqrt(f * f - 2 * h * (c * c / (-2 * l) - u + l / 2 + i - o / 2))) / h + r : (r + a) / 2;
	}
	function Pc(t, e) {
		var n = t.N;
		if (n) return Lc(n, e);
		var r = t.site;
		return r[1] === e ? r[0] : 1 / 0;
	}
	var Oc, Tc, Cc, Rc, Ac = 1e-6;
	function Dc(t, e, n) {
		return (t[0] - n[0]) * (e[1] - t[1]) - (t[0] - e[0]) * (n[1] - t[1]);
	}
	function Fc(t, e) {
		return e[1] - t[1] || e[0] - t[0];
	}
	function zc(t, e) {
		var n, r, i, o = t.sort(Fc).pop();
		for (Rc = [], Tc = new Array(t.length), Oc = new oc(), Cc = new oc();;) if (i = mc, o && (!i || o[1] < i.y || o[1] === i.y && o[0] < i.x)) o[0] === n && o[1] === r || (Sc(o), n = o[0], r = o[1]), o = t.pop();
		else {
			if (!i) break;
			Mc(i.arc);
		}
		if (function() {
			for (var t, e, n, r, i = 0, o = Tc.length; i < o; ++i) if ((t = Tc[i]) && (r = (e = t.halfedges).length)) {
				var s = new Array(r), a = new Array(r);
				for (n = 0; n < r; ++n) s[n] = n, a[n] = pc(t, Rc[e[n]]);
				for (s.sort(function(t, e) {
					return a[e] - a[t];
				}), n = 0; n < r; ++n) a[n] = e[s[n]];
				for (n = 0; n < r; ++n) e[n] = a[n];
			}
		}(), e) {
			var s = +e[0][0], a = +e[0][1], u = +e[1][0], l = +e[1][1];
			(function(t, e, n, r) {
				for (var i, o = Rc.length; o--;) gc(i = Rc[o], t, e, n, r) && dc(i, t, e, n, r) && (Math.abs(i[0][0] - i[1][0]) > 1e-6 || Math.abs(i[0][1] - i[1][1]) > 1e-6) || delete Rc[o];
			})(s, a, u, l), function(t, e, n, r) {
				var i, o, s, a, u, l, c, h, f, d, g, p, y = Tc.length, v = !0;
				for (i = 0; i < y; ++i) if (o = Tc[i]) {
					for (s = o.site, a = (u = o.halfedges).length; a--;) Rc[u[a]] || u.splice(a, 1);
					for (a = 0, l = u.length; a < l;) g = (d = vc(o, Rc[u[a]]))[0], p = d[1], h = (c = yc(o, Rc[u[++a % l]]))[0], f = c[1], (Math.abs(g - h) > 1e-6 || Math.abs(p - f) > 1e-6) && (u.splice(a, 0, Rc.push(hc(s, d, Math.abs(g - t) < 1e-6 && r - p > 1e-6 ? [t, Math.abs(h - t) < 1e-6 ? f : r] : Math.abs(p - r) < 1e-6 && n - g > 1e-6 ? [Math.abs(f - r) < 1e-6 ? h : n, r] : Math.abs(g - n) < 1e-6 && p - e > 1e-6 ? [n, Math.abs(h - n) < 1e-6 ? f : e] : Math.abs(p - e) < 1e-6 && g - t > 1e-6 ? [Math.abs(f - e) < 1e-6 ? h : t, e] : null)) - 1), ++l);
					l && (v = !1);
				}
				if (v) {
					var m, _, x, E = 1 / 0;
					for (i = 0, v = null; i < y; ++i) (o = Tc[i]) && (x = (m = (s = o.site)[0] - t) * m + (_ = s[1] - e) * _) < E && (E = x, v = o);
					if (v) {
						var w = [t, e], b = [t, r], k = [n, r], I = [n, e];
						v.halfedges.push(Rc.push(hc(s = v.site, w, b)) - 1, Rc.push(hc(s, b, k)) - 1, Rc.push(hc(s, k, I)) - 1, Rc.push(hc(s, I, w)) - 1);
					}
				}
				for (i = 0; i < y; ++i) (o = Tc[i]) && (o.halfedges.length || delete Tc[i]);
			}(s, a, u, l);
		}
		this.edges = Rc, this.cells = Tc, Oc = Cc = Rc = Tc = null;
	}
	function qc(t, e) {
		if (!z(e = e || {})) throw new Error("options is invalid");
		const n = e.bbox || [
			-180,
			-85,
			180,
			85
		];
		if (!t) throw new Error("points is required");
		if (!Array.isArray(n)) throw new Error("bbox is invalid");
		return Z(t, "Point", "points"), w(function() {
			var t = rc, e = ic, n = null;
			function r(r) {
				return new zc(r.map(function(n, i) {
					var o = [Math.round(t(n, i, r) / Ac) * Ac, Math.round(e(n, i, r) / Ac) * Ac];
					return o.index = i, o.data = n, o;
				}), n);
			}
			return r.polygons = function(t) {
				return r(t).polygons();
			}, r.links = function(t) {
				return r(t).links();
			}, r.triangles = function(t) {
				return r(t).triangles();
			}, r.x = function(e) {
				return arguments.length ? (t = "function" == typeof e ? e : nc(+e), r) : t;
			}, r.y = function(t) {
				return arguments.length ? (e = "function" == typeof t ? t : nc(+t), r) : e;
			}, r.extent = function(t) {
				return arguments.length ? (n = null == t ? null : [[+t[0][0], +t[0][1]], [+t[1][0], +t[1][1]]], r) : n && [[n[0][0], n[0][1]], [n[1][0], n[1][1]]];
			}, r.size = function(t) {
				return arguments.length ? (n = null == t ? null : [[0, 0], [+t[0], +t[1]]], r) : n && [n[1][0] - n[0][0], n[1][1] - n[0][1]];
			}, r;
		}().x((t) => t.geometry.coordinates[0]).y((t) => t.geometry.coordinates[1]).extent([[n[0], n[1]], [n[2], n[3]]]).polygons(t.features).map(function(e, n) {
			return Object.assign(function(t) {
				return (t = t.slice()).push(t[0]), m([t]);
			}(e), { properties: Ai(t.features[n].properties) });
		}));
	}
	function Gc(t, e = {}) {
		var n;
		const r = !!e.planar, i = null != (n = e.segment) && n;
		let o = 0, s = 0, a = 0, u = 0;
		const l = [];
		i ? yt(t, (t) => {
			const [e, n] = jc(t.geometry.coordinates, r), i = Bc(t, r);
			isNaN(e) || isNaN(n) || (o += e, s += n, a += 1, u += i, l.push(Ei(t)));
		}) : lt(t, (t) => {
			if ("LineString" !== t.geometry.type) throw new Error("shold to support MultiLineString?");
			const [e, n] = jc(t.geometry.coordinates, r), i = Bc(t, r);
			isNaN(e) || isNaN(n) || (o += e, s += n, a += 1, u += i, l.push(Ei(t)));
		});
		const c = function(t, e) {
			let n = 0;
			return n = Math.abs(e) < 1e-9 ? 90 : 180 * Math.atan2(t, e) / Math.PI, t >= 0 ? e < 0 && (n += 180) : e < 0 && (n -= 180), n;
		}(o, s), h = Yc(c), f = function(t, e, n) {
			if (0 === n) throw new Error("the size of the features set must be greater than 0");
			return 1 - Math.sqrt(Math.pow(t, 2) + Math.pow(e, 2)) / n;
		}(o, s, a), d = u / a, [p, v] = j(Ei(w(l)));
		let m;
		return m = function(t, e, n, r) {
			if (r) {
				const [r, i] = t;
				let o, s, a, u;
				const l = e * Math.PI / 180, c = Math.sin(l), h = Math.cos(l);
				return o = r - n / 2 * h, s = i - n / 2 * c, a = r + n / 2 * h, u = i + n / 2 * c, [[o, s], [a, u]];
			}
			{
				const r = K(y(t), n / 2, e, { units: "meters" });
				return [j(K(y(t), -n / 2, e, { units: "meters" })), j(r)];
			}
		}([p, v], r ? c : h, d, r), x(m, {
			averageLength: d,
			averageX: p,
			averageY: v,
			bearingAngle: h,
			cartesianAngle: c,
			circularVariance: f,
			countOfLines: a
		});
	}
	function Bc(t, e) {
		return e ? vt(t, (t, e) => t + function(t) {
			const [e, n] = t[0], [r, i] = t[1], o = r - e, s = i - n;
			return Math.sqrt(Math.pow(o, 2) + Math.pow(s, 2));
		}(e.geometry.coordinates), 0) : Ga(t, { units: "meters" });
	}
	function Yc(t) {
		let e = 90 - t;
		return e > 180 && (e -= 360), e;
	}
	function jc(t, e) {
		const n = t[0], r = t[t.length - 1];
		if (e) {
			const [t, e] = n, [i, o] = r, s = i - t, a = o - e, u = Math.sqrt(Math.pow(s, 2) + Math.pow(a, 2));
			return u < 1e-9 ? [NaN, NaN] : [a / u, s / u];
		}
		{
			const t = Yc(J(n, r)) * Math.PI / 180;
			return [Math.sin(t), Math.cos(t)];
		}
	}
	zc.prototype = {
		constructor: zc,
		polygons: function() {
			var t = this.edges;
			return this.cells.map(function(e) {
				var n = e.halfedges.map(function(n) {
					return yc(e, t[n]);
				});
				return n.data = e.site.data, n;
			});
		},
		triangles: function() {
			var t = [], e = this.edges;
			return this.cells.forEach(function(n, r) {
				if (o = (i = n.halfedges).length) for (var i, o, s, a = n.site, u = -1, l = e[i[o - 1]], c = l.left === a ? l.right : l.left; ++u < o;) s = c, c = (l = e[i[u]]).left === a ? l.right : l.left, s && c && r < s.index && r < c.index && Dc(a, s, c) < 0 && t.push([
					a.data,
					s.data,
					c.data
				]);
			}), t;
		},
		links: function() {
			return this.edges.filter(function(t) {
				return t.right;
			}).map(function(t) {
				return {
					source: t.left.data,
					target: t.right.data
				};
			});
		},
		find: function(t, e, n) {
			for (var r, i, o = this, s = o._found || 0, a = o.cells.length; !(i = o.cells[s]);) if (++s >= a) return null;
			var u = t - i.site[0], l = e - i.site[1], c = u * u + l * l;
			do
				i = o.cells[r = s], s = null, i.halfedges.forEach(function(n) {
					var r = o.edges[n], a = r.left;
					if (a !== i.site && a || (a = r.right)) {
						var u = t - a[0], l = e - a[1], h = u * u + l * l;
						h < c && (c = h, s = a.index);
					}
				});
			while (null !== s);
			return o._found = r, null == n || c <= n * n ? i.site : null;
		}
	};
	var Xc = a({
		along: () => tt,
		angle: () => rt,
		applyFilter: () => ji,
		area: () => wt,
		areaFactors: () => d,
		azimuthToBearing: () => T,
		bbox: () => Mt,
		bboxClip: () => Ot,
		bboxPolygon: () => Ct,
		bearing: () => J,
		bearingToAzimuth: () => O,
		bezierSpline: () => At,
		booleanClockwise: () => Dt,
		booleanConcave: () => Ft,
		booleanContains: () => Je,
		booleanCrosses: () => kn,
		booleanDisjoint: () => Ln,
		booleanEqual: () => bn,
		booleanIntersects: () => Cn,
		booleanOverlap: () => zn,
		booleanParallel: () => qn,
		booleanPointInPolygon: () => Zt,
		booleanPointOnLine: () => Wt,
		booleanTouches: () => Yn,
		booleanValid: () => Vn,
		booleanWithin: () => $n,
		buffer: () => pi,
		center: () => Jn,
		centerMean: () => xi,
		centerMedian: () => wi,
		centerOfMass: () => Oi,
		centroid: () => Ei,
		circle: () => Ti,
		cleanCoords: () => xn,
		clone: () => Ci,
		cloneProperties: () => Ai,
		clusterEach: () => Gi,
		clusterReduce: () => Bi,
		clusters: () => zi,
		clustersDbscan: () => Vi,
		clustersKmeans: () => Ji,
		collect: () => Ki,
		collectionOf: () => Z,
		combine: () => Qi,
		concave: () => Mo,
		containsNumber: () => U,
		convertArea: () => D,
		convertLength: () => A,
		convex: () => Pi,
		coordAll: () => ht,
		coordEach: () => ot,
		coordReduce: () => st,
		createBins: () => Yi,
		degreesToRadians: () => R,
		destination: () => K,
		difference: () => Bs,
		directionalMean: () => Gc,
		dissolve: () => js,
		distance: () => Q,
		distanceWeight: () => Us,
		earthRadius: () => h,
		ellipse: () => Ws,
		envelope: () => $s,
		explode: () => Js,
		factors: () => f,
		feature: () => g,
		featureCollection: () => w,
		featureEach: () => lt,
		featureOf: () => H,
		featureReduce: () => ct,
		filterProperties: () => Ui,
		findPoint: () => Et,
		findSegment: () => xt,
		flatten: () => Ys,
		flattenEach: () => gt,
		flattenReduce: () => pt,
		flip: () => Ks,
		geojsonRbush: () => ee,
		geojsonType: () => V,
		geomEach: () => ft,
		geomReduce: () => dt,
		geometry: () => p,
		geometryCollection: () => N,
		getCluster: () => qi,
		getCoord: () => j,
		getCoords: () => X,
		getGeom: () => W,
		getType: () => $,
		greatCircle: () => sa,
		helpers: () => c,
		hexGrid: () => ua,
		interpolate: () => pa,
		intersect: () => aa,
		invariant: () => Y,
		isNumber: () => F,
		isObject: () => z,
		isobands: () => wa,
		isolines: () => Da,
		kinks: () => za,
		length: () => Ga,
		lengthToDegrees: () => P,
		lengthToRadians: () => L,
		lineArc: () => Ba,
		lineChunk: () => Xa,
		lineEach: () => mt,
		lineIntersect: () => Le,
		lineOffset: () => Ha,
		lineOverlap: () => Dn,
		lineReduce: () => _t,
		lineSegment: () => re,
		lineSlice: () => Wa,
		lineSliceAlong: () => ja,
		lineSplit: () => Ve,
		lineString: () => x,
		lineStrings: () => E,
		lineToPolygon: () => Ja,
		mask: () => tu,
		meta: () => it,
		midpoint: () => ru,
		moranIndex: () => iu,
		multiLineString: () => b,
		multiPoint: () => k,
		multiPolygon: () => I,
		nearestNeighborAnalysis: () => yu,
		nearestPoint: () => pu,
		nearestPointOnLine: () => qe,
		nearestPointToLine: () => Iu,
		planepoint: () => Nu,
		point: () => y,
		pointGrid: () => ha,
		pointOnFeature: () => Mu,
		pointToLineDistance: () => vu,
		pointToPolygonDistance: () => Pu,
		points: () => v,
		pointsWithinPolygon: () => Lu,
		polygon: () => m,
		polygonSmooth: () => zu,
		polygonTangents: () => Bu,
		polygonToLine: () => ln,
		polygonize: () => Fu,
		polygons: () => _,
		projection: () => Vu,
		propEach: () => at,
		propReduce: () => ut,
		propertiesContainsFilter: () => Xi,
		quadratAnalysis: () => Qu,
		radiansToDegrees: () => C,
		radiansToLength: () => S,
		random: () => rl,
		randomLineString: () => ll,
		randomPoint: () => al,
		randomPolygon: () => ul,
		randomPosition: () => il,
		rectangleGrid: () => fa,
		removeBbox: () => q,
		rewind: () => dl,
		rhumbBearing: () => et,
		rhumbDestination: () => Hs,
		rhumbDistance: () => Vs,
		round: () => M,
		sample: () => vl,
		sector: () => ml,
		segmentEach: () => yt,
		segmentReduce: () => vt,
		shortestPath: () => Ml,
		simplify: () => Rl,
		square: () => Fl,
		squareGrid: () => da,
		standardDeviationalEllipse: () => zl,
		tag: () => Gl,
		tesselate: () => jl,
		tin: () => to,
		toMercator: () => Hu,
		toWgs84: () => Zu,
		transformRotate: () => Zs,
		transformScale: () => xl,
		transformTranslate: () => Ul,
		triangleGrid: () => ga,
		truncate: () => ne,
		union: () => Vl,
		unkinkPolygon: () => ec,
		validateBBox: () => G,
		validateId: () => B,
		voronoi: () => qc
	});
	"undefined" != typeof window && (window.turf = Xc);
	const Uc = 4096, Vc = Object.freeze({
		PONTO: 1,
		LINHA: 2,
		POLIGONO: 3
	}), Hc = 4294967296, Zc = new TextDecoder("utf-8"), Wc = (t) => t % 2 == 1 ? (t + 1) / -2 : t / 2;
	var $c = class {
		constructor(t) {
			this.b = t, this.p = 0, this.fim = t.length;
		}
		varint(t = !1) {
			const e = this.b;
			if (this.p >= this.fim) throw new Error("Tile vetorial corrompido: fim inesperado.");
			let n = e[this.p++];
			if (n < 128) return n;
			let r = 127 & n;
			if (n = e[this.p++], r |= (127 & n) << 7, n < 128) return r;
			if (n = e[this.p++], r |= (127 & n) << 14, n < 128) return r;
			if (n = e[this.p++], r |= (127 & n) << 21, n < 128) return r;
			n = e[this.p++], r |= (15 & n) << 28;
			let i = (112 & n) >> 4;
			for (let o = 3; n >= 128; o += 7) {
				if (o > 31) throw new Error("Tile vetorial corrompido: varint sem fim.");
				n = e[this.p++], i |= (127 & n) << o;
			}
			return t ? i * Hc + (r >>> 0) : (i >>> 0) * Hc + (r >>> 0);
		}
		bytes() {
			const t = this.varint(), e = this.b.subarray(this.p, this.p + t);
			return this.p += t, e;
		}
		texto() {
			return Zc.decode(this.bytes());
		}
		pular(t) {
			const e = 7 & t;
			if (0 === e) this.varint();
			else if (1 === e) this.p += 8;
			else if (2 === e) this.p += this.varint();
			else {
				if (5 !== e) throw new Error(`Tile vetorial corrompido: tipo de campo ${e}.`);
				this.p += 4;
			}
		}
		f32() {
			const t = new DataView(this.b.buffer, this.b.byteOffset + this.p, 4).getFloat32(0, !0);
			return this.p += 4, t;
		}
		f64() {
			const t = new DataView(this.b.buffer, this.b.byteOffset + this.p, 8).getFloat64(0, !0);
			return this.p += 8, t;
		}
	};
	function Jc(t) {
		const e = new $c(t);
		let n = null;
		for (; e.p < e.fim;) {
			const t = e.varint();
			10 === t ? n = e.texto() : 21 === t ? n = e.f32() : 25 === t ? n = e.f64() : 32 === t ? n = e.varint(!0) : 40 === t ? n = e.varint() : 48 === t ? n = Wc(e.varint()) : 56 === t ? n = 0 !== e.varint() : e.pular(t);
		}
		return n;
	}
	var Kc = class {
		constructor(t, e, n, r) {
			this.id = t, this.tipo = e, this.props = n, this._geometria = r, this._partes = null;
		}
		get partes() {
			return this._partes || (this._partes = this._geometria ? function(t, e) {
				const n = new $c(t), r = [];
				let i = null, o = 1, s = 0, a = 0, u = 0;
				for (; n.p < n.fim;) {
					if (s <= 0) {
						const t = n.varint();
						if (o = 7 & t, s = t >> 3, 0 === s) continue;
					}
					if (s--, 1 === o) a += Wc(n.varint()), u += Wc(n.varint()), i && r.push(i), i = [[a, u]];
					else if (2 === o) a += Wc(n.varint()), u += Wc(n.varint()), i && i.push([a, u]);
					else {
						if (7 !== o) throw new Error(`Tile vetorial corrompido: comando de geometria ${o}.`);
						i && i.push([i[0][0], i[0][1]]);
					}
				}
				return i && r.push(i), e === Vc.PONTO ? r.map((t) => t[0]) : r;
			}(this._geometria, this.tipo) : []), this._partes;
		}
	}, Qc = class {
		constructor(t, e, n, r, i) {
			this.nome = t, this.extent = e, this.length = n.length, this._brutas = n, this._chaves = r, this._valoresBrutos = i, this._features = null;
		}
		get features() {
			if (!this._features) {
				const t = this._valoresBrutos.map(Jc);
				this._features = this._brutas.map((e) => function(t, e, n) {
					const r = new $c(t), i = {};
					let o, s = 0, a = null;
					for (; r.p < r.fim;) {
						const t = r.varint();
						if (8 === t) o = r.varint();
						else if (18 === t) {
							const t = r.varint() + r.p;
							for (; r.p < t;) i[e[r.varint()]] = n[r.varint()];
						} else 24 === t ? s = r.varint() : 34 === t ? a = r.bytes() : r.pular(t);
					}
					return new Kc(o, s, i, a);
				}(e, this._chaves, t)), this._brutas = null, this._valoresBrutos = null;
			}
			return this._features;
		}
	};
	function th(t) {
		const e = new $c(t), n = [], r = [], i = [];
		let o = "", s = Uc;
		for (; e.p < e.fim;) {
			const t = e.varint();
			10 === t ? o = e.texto() : 18 === t ? n.push(e.bytes()) : 26 === t ? r.push(e.texto()) : 34 === t ? i.push(e.bytes()) : 40 === t ? s = e.varint() : e.pular(t);
		}
		return new Qc(o, s, n, r, i);
	}
	function eh(t) {
		if (t.length <= 1) return [t];
		const e = [];
		let n, r = null;
		for (const i of t) {
			const t = nh(i);
			0 !== t && (void 0 === n && (n = t < 0), n === t < 0 ? (r && e.push(r), r = [i]) : r && r.push(i));
		}
		return r && e.push(r), e;
	}
	function nh(t) {
		let e = 0;
		for (let n = 0, r = t.length - 1; n < t.length; r = n++) e += (t[r][0] - t[n][0]) * (t[n][1] + t[r][1]);
		return e / 2;
	}
	const rh = /* @__PURE__ */ new Set(["cobertura"]), ih = Object.freeze([
		"classe",
		"tipo",
		"subtipo",
		"intermitente"
	]), oh = 1 / 1024, sh = Object.freeze({
		NAO_ACHOU: "nao-achou",
		NAO_CABE_NUM_TILE: "nao-cabe-num-tile"
	}), ah = (t, e) => `${t}/${e}`;
	function uh(t, e, n, r) {
		const i = 2 ** n * r, o = Math.sin(e * Math.PI / 180);
		return [(t + 180) / 360 * i, (.5 - Math.log((1 + o) / (1 - o)) / (4 * Math.PI)) * i];
	}
	function lh(t) {
		let e = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0;
		const o = t.tipo === Vc.PONTO ? [t.partes] : t.partes;
		for (const s of o) for (const [t, o] of s) t < e && (e = t), t > r && (r = t), o < n && (n = o), o > i && (i = o);
		return [
			e,
			n,
			r,
			i
		];
	}
	function ch(t, e = 64) {
		const n = /* @__PURE__ */ new Map();
		return {
			ler(r, i, o) {
				const s = `${r}/${i}/${o}`, a = n.get(s);
				if (a) return a;
				if (n.size >= e) return Promise.resolve({ estado: "teto" });
				const u = Promise.resolve().then(() => t(r, i, o)).then((t) => t ? {
					estado: "ok",
					tile: t
				} : { estado: "ausente" }, () => ({ estado: "falhou" }));
				return n.set(s, u), u;
			},
			lidos: () => n.size
		};
	}
	async function hh({ lerTile: t, orcamento: e, camada: n, id: r, casa: i, z: o, partida: s, tetoDeTiles: a = 64 }) {
		const u = e ?? ch(t, a), l = i ?? ((t) => t.id === r), c = 2 ** o, h = [s], f = /* @__PURE__ */ new Set([ah(s[0], s[1])]), d = {
			camada: n,
			z: o,
			extent: Uc,
			pedacos: [],
			tilesLidos: 0,
			tilesComPedaco: 0,
			tilesAusentes: [],
			tilesFalhos: [],
			cortou: !1
		};
		for (; h.length;) {
			const [t, e] = h.shift(), r = await u.ler(o, t, e);
			if ("teto" === r.estado) {
				d.cortou = !0;
				break;
			}
			if (d.tilesLidos++, "falhou" === r.estado) {
				d.tilesFalhos.push([t, e]);
				continue;
			}
			if ("ausente" === r.estado) {
				d.tilesAusentes.push([t, e]);
				continue;
			}
			const i = r.tile[n];
			if (!i) continue;
			const s = i.extent;
			let a = !1;
			for (const n of i.features) {
				if (!l(n)) continue;
				const r = lh(n);
				if (r[0] === 1 / 0) continue;
				a || (d.extent = s), a = !0, d.pedacos.push({
					tx: t,
					ty: e,
					feicao: n,
					caixa: r
				});
				const i = [0], o = [0];
				r[0] < 0 && i.push(-1), r[2] > s && i.push(1), r[1] < 0 && o.push(-1), r[3] > s && o.push(1);
				for (const n of i) for (const r of o) {
					const i = t + n, o = e + r;
					if (!n && !r || i < 0 || o < 0 || i >= c || o >= c) continue;
					const s = ah(i, o);
					f.has(s) || (f.add(s), h.push([i, o]));
				}
			}
			a && d.tilesComPedaco++;
		}
		return d;
	}
	function fh(t, e, n) {
		const r = 2 ** n, [i, o] = function(t, e, n) {
			const r = 2 ** n, [i, o] = uh(t, e, n, 1), s = (t) => Math.max(0, Math.min(r - 1, Math.floor(t)));
			return [s(i), s(o)];
		}(t, e, n), [s, a] = uh(t, e, n, 1), u = s - i, l = a - o, c = [];
		for (let h = -1; h <= 1; h++) for (let t = -1; t <= 1; t++) {
			const e = i + h, n = o + t;
			if (!h && !t || e < 0 || n < 0 || e >= r || n >= r) continue;
			const s = h < 0 ? u : h > 0 ? 1 - u : 0, a = t < 0 ? l : t > 0 ? 1 - l : 0;
			c.push({
				tile: [e, n],
				distancia: Math.hypot(s, a)
			});
		}
		return c.sort((t, e) => t.distancia - e.distancia), [{
			tile: [i, o],
			distancia: 0
		}, ...c];
	}
	function dh(t, e, n, r) {
		const i = r[0] - n[0], o = r[1] - n[1], s = i * i + o * o;
		let a = s ? ((t - n[0]) * i + (e - n[1]) * o) / s : 0;
		a = Math.max(0, Math.min(1, a));
		const u = n[0] + a * i - t, l = n[1] + a * o - e;
		return u * u + l * l;
	}
	function gh(t, e, n) {
		if (t.tipo === Vc.PONTO) {
			let r = 1 / 0;
			for (const [i, o] of t.partes) r = Math.min(r, Math.hypot(i - e, o - n));
			return r;
		}
		let r = 1 / 0, i = !1;
		for (const o of t.partes) for (let t = 1; t < o.length; t++) {
			const s = o[t - 1], a = o[t];
			r = Math.min(r, dh(e, n, s, a)), s[1] > n != a[1] > n && e < s[0] + (n - s[1]) * (a[0] - s[0]) / (a[1] - s[1]) && (i = !i);
		}
		return t.tipo === Vc.POLIGONO && i ? 0 : Math.sqrt(r);
	}
	function ph(t) {
		return JSON.stringify(ih.map((e) => t?.[e] ?? null));
	}
	function yh(t, e, n, r) {
		const [i, o] = "x" === e ? [0, 1] : [1, 0], s = [];
		for (const u of t.partes) for (let t = 0; t < u.length; t++) {
			const e = u[t], r = u[(t + 1) % u.length];
			e[i] > n != r[i] > n && s.push(e[o] + (n - e[i]) * (r[o] - e[o]) / (r[i] - e[i]));
		}
		s.sort((t, e) => t - e);
		const a = [];
		for (let u = 0; u + 1 < s.length; u += 2) {
			const t = Math.max(0, s[u]) / r, e = Math.min(r, s[u + 1]) / r;
			e > t && a.push([t, e]);
		}
		return a;
	}
	function vh(t, e) {
		let n = 0;
		for (const [r, i] of t) for (const [t, o] of e) n += Math.max(0, Math.min(i, o) - Math.max(r, t));
		return n;
	}
	const mh = Object.freeze([
		{
			dx: 1,
			dy: 0,
			eixo: "x",
			aqui: (t) => t,
			ali: () => 0,
			passa: (t, e) => t[2] > e
		},
		{
			dx: -1,
			dy: 0,
			eixo: "x",
			aqui: () => 0,
			ali: (t) => t,
			passa: (t) => t[0] < 0
		},
		{
			dx: 0,
			dy: 1,
			eixo: "y",
			aqui: (t) => t,
			ali: () => 0,
			passa: (t, e) => t[3] > e
		},
		{
			dx: 0,
			dy: -1,
			eixo: "y",
			aqui: () => 0,
			ali: (t) => t,
			passa: (t) => t[1] < 0
		}
	]);
	async function _h({ leitor: t, camada: e, z: n, partida: r, extent: i, lidosAntes: o = null }) {
		const s = 2 ** n, a = ph(r.feicao.props), u = {
			camada: e,
			z: n,
			extent: i,
			pedacos: [r],
			tilesLidos: o?.tilesLidos ?? 1,
			tilesComPedaco: 1,
			tilesAusentes: [...o?.tilesAusentes ?? []],
			tilesFalhos: [...o?.tilesFalhos ?? []],
			cortou: !1,
			semId: !0,
			motivo: null
		}, l = /* @__PURE__ */ new Set([r.feicao]), c = /* @__PURE__ */ new Set([ah(r.tx, r.ty)]), h = /* @__PURE__ */ new Set([ah(r.tx, r.ty)]), f = [{
			...r,
			extent: i
		}];
		for (; f.length;) {
			const r = f.shift();
			for (const i of mh) {
				if (!i.passa(r.caixa, r.extent)) continue;
				const o = r.tx + i.dx, d = r.ty + i.dy;
				if (o < 0 || d < 0 || o >= s || d >= s) continue;
				const g = yh(r.feicao, i.eixo, i.aqui(r.extent), r.extent);
				if (!g.length) continue;
				const p = await t.ler(n, o, d), y = !h.has(ah(o, d));
				if ("teto" === p.estado) {
					u.cortou = !0;
					continue;
				}
				y && (h.add(ah(o, d)), u.tilesLidos++, "falhou" === p.estado && u.tilesFalhos.push([o, d]), "ausente" === p.estado && u.tilesAusentes.push([o, d]));
				const v = "ok" === p.estado ? p.tile[e] : null;
				if (!v) continue;
				const m = v.extent;
				for (const t of v.features) {
					if (l.has(t) || t.tipo !== Vc.POLIGONO || ph(t.props) !== a) continue;
					if (vh(g, yh(t, i.eixo, i.ali(m), m)) <= oh) continue;
					const e = lh(t);
					l.add(t), u.pedacos.push({
						tx: o,
						ty: d,
						feicao: t,
						caixa: e
					}), c.add(ah(o, d)), f.push({
						tx: o,
						ty: d,
						feicao: t,
						caixa: e,
						extent: m
					});
				}
			}
		}
		return u.tilesComPedaco = c.size, u;
	}
	const xh = (t, e, n) => Math.abs(t - e) < 1e-9 ? e : Math.abs(t - n) < 1e-9 ? n : t;
	function Eh(t, e, n, r, i, o) {
		let s = 0, a = 1;
		const u = e[0] - t[0], l = e[1] - t[1], c = [
			-u,
			u,
			-l,
			l
		], h = [
			t[0] - n,
			i - t[0],
			t[1] - r,
			o - t[1]
		];
		for (let f = 0; f < 4; f++) {
			if (0 === c[f]) {
				if (h[f] < 0) return null;
				continue;
			}
			const t = h[f] / c[f];
			if (c[f] < 0) {
				if (t > a) return null;
				t > s && (s = t);
			} else {
				if (t < s) return null;
				t < a && (a = t);
			}
		}
		return {
			t0: s,
			t1: a
		};
	}
	function wh(t) {
		let e = 0;
		for (let n = 1; n < t.length; n++) e += Math.hypot(t[n][0] - t[n - 1][0], t[n][1] - t[n - 1][1]);
		return e;
	}
	function bh(t, e, n, r, i) {
		const o = [];
		let s = null;
		for (let a = 1; a < t.length; a++) {
			const u = t[a - 1], l = t[a], c = Eh(u, l, e, n, r, i);
			if (!c) {
				s = null;
				continue;
			}
			const { t0: h, t1: f } = c, d = l[0] - u[0], g = l[1] - u[1], p = 0 === h ? u : [xh(u[0] + h * d, e, r), xh(u[1] + h * g, n, i)], y = 1 === f ? l : [xh(u[0] + f * d, e, r), xh(u[1] + f * g, n, i)];
			s && 0 === h || (s = [p], o.push(s));
			const v = s[s.length - 1];
			v[0] === y[0] && v[1] === y[1] || s.push(y), 1 !== f && (s = null);
		}
		return o.filter((t) => t.length > 1);
	}
	function kh(t, e, n) {
		const r = n[0] - e[0], i = n[1] - e[1], o = r * r + i * i;
		let s = o ? ((t[0] - e[0]) * r + (t[1] - e[1]) * i) / o : 0;
		return s = Math.max(0, Math.min(1, s)), Math.hypot(e[0] + s * r - t[0], e[1] + s * i - t[1]);
	}
	function Ih(t, { candidato: e, fechado: n = !1, tolerancia: r = .75 }) {
		const i = n ? 3 : 2, o = n ? t.slice(0, -1) : t.slice();
		let s = !0;
		for (; s && o.length > i;) {
			s = !1;
			const t = n ? 0 : 1, i = n ? o.length : o.length - 1;
			for (let n = t; n < i; n++) {
				const t = o[n];
				if (e(t) && !(kh(t, o[(n - 1 + o.length) % o.length], o[(n + 1) % o.length]) > r)) {
					o.splice(n, 1), s = !0;
					break;
				}
			}
		}
		return n && o.push([o[0][0], o[0][1]]), o;
	}
	function Nh(t, e) {
		const n = (t[0] % e + e) % e, r = (t[1] % e + e) % e;
		return Math.min(n, e - n) < .01 || Math.min(r, e - r) < .01;
	}
	function Mh(t) {
		const e = t.map((t) => `${t[0]},${t[1]}`), n = e.join(";"), r = e.reverse().join(";");
		return n < r ? n : r;
	}
	function Sh(t) {
		const e = t.extent, n = [], r = /* @__PURE__ */ new Set(), [i, o] = 1 === new Set(t.pedacos.map(({ tx: t, ty: e }) => `${t}/${e}`)).size ? [-1 / 0, 1 / 0] : [0, e];
		for (const { tx: l, ty: c, feicao: h } of t.pedacos) if (h.tipo === Vc.LINHA) for (const t of h.partes) for (const s of bh(t, i, i, o, o)) {
			const t = s.map(([t, n]) => [l * e + t, c * e + n]), i = Mh(t);
			r.has(i) || (r.add(i), n.push(t));
		}
		const { linhas: s, juncoes: a, maiorSalto: u } = function(t, { tolerancia: e = 2, podeEmendar: n = null } = {}) {
			const r = t.map((t) => t.slice()), i = [], o = /* @__PURE__ */ new Set();
			let s = 0;
			for (; r.length;) {
				let t = r.shift();
				for (;;) {
					let i = null;
					for (let o = 0; o < r.length; o++) {
						const s = r[o];
						for (const r of [!0, !1]) {
							const a = r ? t[t.length - 1] : t[0];
							for (const t of [!0, !1]) {
								const u = t ? s[0] : s[s.length - 1], l = Math.hypot(a[0] - u[0], a[1] - u[1]);
								l > e || i && l >= i.d || n && !n(a, u) || (i = {
									i: o,
									noFim: r,
									peloInicio: t,
									d: l
								});
							}
						}
					}
					if (!i) break;
					const [a] = r.splice(i.i, 1);
					if (i.noFim) {
						const e = i.peloInicio ? a : a.slice().reverse();
						o.add(t[t.length - 1]), t = t.concat(e.slice(1));
					} else {
						const e = i.peloInicio ? a.slice().reverse() : a;
						o.add(e[e.length - 1]), t = e.concat(t.slice(1));
					}
					i.d > s && (s = i.d);
				}
				i.push(t);
			}
			return {
				linhas: i,
				juncoes: o,
				maiorSalto: s
			};
		}(n, {
			tolerancia: 2,
			podeEmendar: (t, n) => Nh(t, e) && Nh(n, e)
		});
		return {
			linhas: s.map((t) => Ih(t, { candidato: (t) => a.has(t) })),
			trechos: n.length,
			emendas: a.size,
			maiorSalto: u
		};
	}
	var Lh = class extends Error {
		constructor(t) {
			super("A união dos pedaços do polígono falhou.", { cause: t }), this.name = "FalhaNaUniao";
		}
	};
	const Ph = {
		[Vc.PONTO]: "Point",
		[Vc.LINHA]: "LineString",
		[Vc.POLIGONO]: "Polygon"
	};
	function Oh(t, e, n, r) {
		if (!e.length) return null;
		const i = ([t, e]) => function(t, e, n, r) {
			const i = 2 ** n * r, o = t / i * 360 - 180, s = 180 * Math.atan(Math.sinh(Math.PI * (1 - 2 * e / i))) / Math.PI;
			return [+o.toFixed(7), +s.toFixed(7)];
		}(t, e, n, r), o = t === Vc.PONTO ? i : t === Vc.LINHA ? (t) => t.map(i) : (t) => t.map((t) => t.map(i)), s = e.map(o);
		return 1 === s.length ? {
			type: Ph[t],
			coordinates: s[0]
		} : {
			type: `Multi${Ph[t]}`,
			coordinates: s
		};
	}
	function Th(t, { unir: e } = {}) {
		const n = t.pedacos[0]?.feicao.tipo ?? 0;
		let r = [], i = {};
		if (n === Vc.LINHA) {
			const { linhas: e, ...n } = Sh(t);
			r = e, i = n;
		} else if (n === Vc.POLIGONO) {
			const { poligonos: n, ...o } = function(t, { unir: e } = {}) {
				const n = t.extent, r = /* @__PURE__ */ new Set();
				let i = [], o = 0;
				for (const { tx: l, ty: c, feicao: h, caixa: f } of t.pedacos) {
					if (h.tipo !== Vc.POLIGONO) continue;
					const [t, e, s, a] = f, u = ([r, i]) => t < 0 && r === t || s > n && r === s || e < 0 && i === e || a > n && i === a;
					let d = !1;
					for (const o of eh(h.partes)) {
						const t = o.filter((t, e) => t.length >= 4 && 0 !== nh(t) || 0 === e);
						!t.length || t[0].length < 4 || 0 === nh(t[0]) || (d = !0, i.push(t.map((t) => t.map((t) => {
							const e = [l * n + t[0], c * n + t[1]];
							return u(t) && r.add(`${e[0]},${e[1]}`), e;
						}))));
					}
					d && o++;
				}
				const s = o > 1 && i.length > 1;
				let a = 0;
				if (s) {
					if ("function" != typeof e) throw new TypeError("A feição tem mais de um pedaço e a união de polígonos não foi informada.");
					let t;
					try {
						t = e(i);
					} catch (u) {
						throw new Lh(u);
					}
					const n = (t) => !Number.isInteger(t[0]) || !Number.isInteger(t[1]) || r.has(`${t[0]},${t[1]}`);
					if (i = t.map((t) => t.map((t) => Ih(t, {
						candidato: n,
						fechado: !0
					})).filter((t, e) => t.length >= 4 || 0 === e)).filter((t) => t.length && t[0].length >= 4), i.length > 1) {
						const t = i.map((t) => Math.abs(nh(t[0]))), e = Math.max(...t), n = i.filter((n, r) => t[r] >= 4 || t[r] === e);
						a = i.length - n.length, i = n;
					}
				}
				return i = i.map((t) => t.map((t, e) => function(t, e) {
					return nh(t) > 0 === e ? t : t.slice().reverse();
				}(t, e > 0))), {
					poligonos: i,
					uniu: s,
					lascas: a
				};
			}(t, { unir: e });
			r = n, i = o;
		} else n === Vc.PONTO && (r = function(t) {
			const e = t.extent, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
			for (const { tx: i, ty: o, feicao: s } of t.pedacos) if (s.tipo === Vc.PONTO) for (const [t, a] of s.partes) {
				const s = [i * e + t, o * e + a];
				(t >= 0 && t < e && a >= 0 && a < e ? n : r).set(`${s[0]},${s[1]}`, s);
			}
			for (const [i, o] of r) n.has(i) || n.set(i, o);
			return { pontos: [...n.values()] };
		}(t).pontos);
		return {
			tipo: n,
			geometry: Oh(n, r, t.z, t.extent),
			partes: r.length,
			detalhes: i
		};
	}
	function Ch(t) {
		if (!t) return 0;
		const e = (t) => "number" == typeof t[0] ? 1 : t.reduce((t, n) => t + e(n), 0);
		return e(t.coordinates);
	}
	const Rh = Object.freeze({
		INCOMPLETA: "incompleta",
		DISCORDANTE: "discordante",
		CORTADA: "cortada"
	});
	function Ah(t, e, n, r) {
		const i = r[0] - n[0], o = r[1] - n[1], s = i * i + o * o;
		let a = s ? ((t - n[0]) * i + (e - n[1]) * o) / s : 0;
		return a = Math.max(0, Math.min(1, a)), Math.hypot(n[0] + a * i - t, n[1] + a * o - e);
	}
	const Dh = (t) => {
		const e = [];
		for (const n of t) for (let t = 1; t < n.length; t++) e.push([n[t - 1], n[t]]);
		return e;
	}, Fh = 32;
	function zh(t, e) {
		const n = Dh(t), r = Dh(e);
		if (!n.length) return 0;
		const i = t.reduce((t, e) => t + wh(e), 0);
		if (!r.length) return i;
		const o = Math.max(1, i / 2e4), s = function(t) {
			let e = 1 / 0, n = 1 / 0;
			for (const [o, s] of t) e = Math.min(e, o[0], s[0]), n = Math.min(n, o[1], s[1]);
			const r = /* @__PURE__ */ new Map(), i = (t, e) => 65536 * t + e;
			for (const o of t) {
				const [t, s] = o, a = Math.floor((Math.min(t[0], s[0]) - e) / Fh), u = Math.floor((Math.max(t[0], s[0]) - e) / Fh), l = Math.floor((Math.min(t[1], s[1]) - n) / Fh), c = Math.floor((Math.max(t[1], s[1]) - n) / Fh);
				for (let e = a; e <= u; e++) for (let t = l; t <= c; t++) {
					const n = i(e, t);
					r.has(n) || r.set(n, []), r.get(n).push(o);
				}
			}
			return (o, s) => {
				const a = Math.floor((o - e) / Fh), u = Math.floor((s - n) / Fh);
				let l = 1 / 0;
				for (let t = 0; t <= 8; t++) {
					for (let e = a - t; e <= a + t; e++) for (let n = u - t; n <= u + t; n++) {
						if (Math.max(Math.abs(e - a), Math.abs(n - u)) !== t || e < 0 || n < 0) continue;
						const c = r.get(i(e, n));
						if (c) for (const [t, e] of c) l = Math.min(l, Ah(o, s, t, e));
					}
					if (l <= t * Fh) return l;
				}
				for (const [e, n] of t) l = Math.min(l, Ah(o, s, e, n));
				return l;
			};
		}(r);
		let a = 0;
		for (const [u, l] of n) {
			const t = Math.max(1, Math.ceil(Math.hypot(l[0] - u[0], l[1] - u[1]) / o));
			for (let e = 0; e <= t; e++) {
				const n = s(u[0] + (l[0] - u[0]) * e / t, u[1] + (l[1] - u[1]) * e / t);
				n > a && (a = n);
			}
		}
		return a;
	}
	function qh(t, e) {
		const n = function(t) {
			const e = t.extent, n = 2 ** t.z, r = new Set(t.pedacos.map(({ tx: t, ty: e }) => `${t}/${e}`)), i = /* @__PURE__ */ new Map(), o = (t, e) => {
				t < 0 || e < 0 || t >= n || e >= n || r.has(`${t}/${e}`) || i.set(`${t}/${e}`, [t, e]);
			};
			for (const { tx: s, ty: a, feicao: u, caixa: l } of t.pedacos) {
				const [t, n, r, i] = l;
				if (t < 0 && o(s - 1, a), r > e && o(s + 1, a), n < 0 && o(s, a - 1), i > e && o(s, a + 1), t >= 0 && r <= e || n >= 0 && i <= e) continue;
				const c = u.tipo === Vc.PONTO ? [u.partes] : u.partes;
				for (const u of c) for (const [t, n] of u) {
					const r = t < 0 ? -1 : t > e ? 1 : 0, i = n < 0 ? -1 : n > e ? 1 : 0;
					r && i && o(s + r, a + i);
				}
			}
			return [...i.values()];
		}(t), r = function(t, { folgaMaxima: e = 64 } = {}) {
			const n = t.extent;
			let r = 0;
			for (const { caixa: [a, u, l, c] } of t.pedacos) r = Math.max(r, -a, -u, l - n, c - n);
			const i = Math.max(0, Math.min(e, r)), o = {
				pares: 0,
				maiorDiscordancia: 0,
				folga: i
			};
			if (0 === i) return o;
			const s = t.pedacos.map(({ tx: t, ty: e, feicao: r }) => ((t) => t.tipo === Vc.PONTO ? [] : t.partes)(r).map((r) => r.map(([r, i]) => [t * n + r, e * n + i])));
			for (let a = 0; a < t.pedacos.length; a++) for (let e = a + 1; e < t.pedacos.length; e++) {
				const r = t.pedacos[a], u = t.pedacos[e];
				if (r.tx === u.tx && r.ty === u.ty || Math.abs(r.tx - u.tx) > 1 || Math.abs(r.ty - u.ty) > 1) continue;
				if (r.feicao.tipo === Vc.PONTO || r.feicao.tipo !== u.feicao.tipo) continue;
				const l = Math.max(r.tx, u.tx) * n - i, c = Math.min(r.tx, u.tx) * n + n + i, h = Math.max(r.ty, u.ty) * n - i, f = Math.min(r.ty, u.ty) * n + n + i;
				if (c - l <= 2 || f - h <= 2) continue;
				const d = (t, e) => t.flatMap((t) => bh(t, l + e, h + e, c - e, f - e)), g = [d(s[a], 1), d(s[e], 1)];
				if (!g[0].length && !g[1].length) continue;
				o.pares++;
				const p = [d(s[a], 0), d(s[e], 0)], y = Math.max(zh(g[0], p[1]), zh(g[1], p[0]));
				y > o.maiorDiscordancia && (o.maiorDiscordancia = y);
			}
			return o;
		}(t, e), i = 0 === n.length && 0 === t.tilesFalhos.length, o = r.maiorDiscordancia <= 2, s = Boolean(t.cortou), a = [];
		return i || a.push(Rh.INCOMPLETA), o || a.push(Rh.DISCORDANTE), s && a.push(Rh.CORTADA), {
			aprovada: 0 === a.length,
			avisos: a,
			completa: i,
			tilesSemPedaco: n,
			tilesFalhos: t.tilesFalhos.length,
			concorda: o,
			maiorDiscordancia: r.maiorDiscordancia,
			paresComparados: r.pares,
			folga: r.folga,
			cortou: s
		};
	}
	function Gh(t, { cortou: e = !1 } = {}) {
		const n = {
			aprovada: !0,
			avisos: [],
			completa: t.every((t) => t.completa),
			tilesSemPedaco: t.flatMap((t) => t.tilesSemPedaco),
			tilesFalhos: t.reduce((t, e) => t + e.tilesFalhos, 0),
			concorda: t.every((t) => t.concorda),
			maiorDiscordancia: t.reduce((t, e) => Math.max(t, e.maiorDiscordancia), 0),
			paresComparados: t.reduce((t, e) => t + e.paresComparados, 0),
			folga: t.reduce((t, e) => Math.max(t, e.folga), 0),
			cortou: e || t.some((t) => t.cortou)
		};
		return n.completa || n.avisos.push(Rh.INCOMPLETA), n.concorda || n.avisos.push(Rh.DISCORDANTE), n.cortou && n.avisos.push(Rh.CORTADA), n.aprovada = 0 === n.avisos.length, n;
	}
	const Bh = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
	function Yh(t) {
		return null != t?.id ? t.id : function(t) {
			const e = t?.id;
			return "string" == typeof e && Bh.test(e) ? e : null;
		}(t?.props) ?? void 0;
	}
	const jh = Math.cos(135 * Math.PI / 180), Xh = Math.cos(45 * Math.PI / 180), Uh = Object.freeze({
		SEGMENTOS: "segmentos",
		TILES: "tiles"
	});
	function Vh(t, e, n) {
		const r = 2 ** e * n, i = Math.atan(Math.sinh(Math.PI * (1 - 2 * t / r)));
		return 40075016.686 * Math.cos(i) / r;
	}
	function Hh(t, e) {
		let n = 1 / 0;
		for (let r = 1; r < e.length; r++) n = Math.min(n, kh(t, e[r - 1], e[r]));
		return n;
	}
	function Zh(t, e = 24) {
		let n = 0, r = t[0];
		for (let a = 1; a < t.length && (n += Math.hypot(t[a][0] - t[a - 1][0], t[a][1] - t[a - 1][1]), r = t[a], !(n >= e)); a++);
		const i = r[0] - t[0][0], o = r[1] - t[0][1], s = Math.hypot(i, o);
		return s > 0 ? [i / s, o / s] : null;
	}
	function Wh(t, e) {
		let n = {
			d: 1 / 0,
			i: 1,
			q: e[0]
		};
		for (let r = 1; r < e.length; r++) {
			const i = e[r - 1], o = e[r], s = o[0] - i[0], a = o[1] - i[1], u = s * s + a * a, l = u ? Math.max(0, Math.min(1, ((t[0] - i[0]) * s + (t[1] - i[1]) * a) / u)) : 0, c = [i[0] + l * s, i[1] + l * a], h = Math.hypot(c[0] - t[0], c[1] - t[1]);
			h < n.d && (n = {
				d: h,
				i: r,
				q: c
			});
		}
		return n;
	}
	function $h(t, e, n, r) {
		if (t.length < 2) return [];
		const i = (t) => Math.hypot(t[0] - e[0], t[1] - e[1]) <= n, o = [];
		if (i(t[0]) && o.push({
			vertices: t,
			rumo: Zh(t)
		}), i(t[t.length - 1])) {
			const e = [...t].reverse();
			o.push({
				vertices: e,
				rumo: Zh(e)
			});
		}
		if (o.length || !r) return o;
		const { d: s, i: a, q: u } = Wh(e, t);
		if (s > n) return o;
		const l = t.slice(a), c = t.slice(0, a).reverse();
		for (const h of [l, c]) {
			const t = h.length ? Zh([u, ...h]) : null;
			t && o.push({
				vertices: h,
				rumo: t
			});
		}
		return o;
	}
	const Jh = (t) => [...new Map(t.pedacos.map(({ tx: t, ty: e }) => [`${t}/${e}`, [t, e]])).values()], Kh = Object.freeze({
		PONTA: "ponta",
		TELA: "tela",
		LACO: "laco",
		TETO: "teto"
	});
	const Qh = Object.freeze({
		NAO_ACHOU: "nao-achou",
		FALHA_NA_LEITURA: "falha-na-leitura",
		NAO_CABE_NUM_TILE: "nao-cabe-num-tile",
		GRANDE_DEMAIS: "grande-demais",
		SEM_GEOMETRIA: "sem-geometria",
		FALHA_NA_UNIAO: "falha-na-uniao"
	}), tf = (t, e, n = null) => ({
		recusa: t,
		erro: n,
		geometry: null,
		propriedades: null,
		origem: null,
		reguas: null,
		coleta: e
	});
	function ef({ lerTile: t, orcamento: e, camada: n, id: r, casa: i, tipo: o, z: s, lngLat: a, semId: u, toleranciaSemId: l }) {
		return u ?? (null == r && !i) ? async function({ lerTile: t, orcamento: e, camada: n, z: r, lngLat: i, tipo: o, tolerancia: s = 8, casa: a }) {
			const u = rh.has(n), l = u ? e ?? ch(t, 64) : ch(t, 9), c = {
				camada: n,
				z: r,
				extent: Uc,
				pedacos: [],
				tilesLidos: 0,
				tilesComPedaco: 0,
				tilesAusentes: [],
				tilesFalhos: [],
				cortou: !1,
				semId: !0,
				motivo: sh.NAO_ACHOU
			};
			for (const { tile: [h, f], distancia: d } of fh(i.lng, i.lat, r)) {
				if (d * c.extent > s) break;
				const t = await l.ler(r, h, f);
				c.tilesLidos++, "falhou" === t.estado && c.tilesFalhos.push([h, f]), "ausente" === t.estado && c.tilesAusentes.push([h, f]);
				const e = "ok" === t.estado ? t.tile[n] : null;
				if (!e) continue;
				const g = e.extent;
				c.extent = g;
				const [p, y] = uh(i.lng, i.lat, r, g), v = p - h * g, m = y - f * g;
				let _ = null;
				for (const n of e.features) {
					if (o && n.tipo !== o || a && !a(n)) continue;
					const t = lh(n);
					if (t[0] - s > v || t[2] + s < v || t[1] - s > m || t[3] + s < m) continue;
					const e = gh(n, v, m);
					if (e > s) continue;
					const r = (t[2] - t[0]) * (t[3] - t[1]);
					(!_ || e < _.d || e === _.d && r < _.tamanho) && (_ = {
						feicao: n,
						caixa: t,
						d: e,
						tamanho: r
					});
				}
				if (!_) continue;
				const [x, E, w, b] = _.caixa;
				if (!(x < 0 || E < 0 || w > g || b > g)) return c.pedacos.push({
					tx: h,
					ty: f,
					feicao: _.feicao,
					caixa: _.caixa
				}), c.tilesComPedaco = 1, c.motivo = null, c;
				if (u && _.feicao.tipo === Vc.POLIGONO) return _h({
					leitor: l,
					camada: n,
					z: r,
					partida: {
						tx: h,
						ty: f,
						feicao: _.feicao,
						caixa: _.caixa
					},
					extent: g,
					lidosAntes: c
				});
				c.motivo = sh.NAO_CABE_NUM_TILE;
			}
			return c;
		}({
			lerTile: t,
			orcamento: e,
			camada: n,
			z: s,
			lngLat: a,
			tipo: o,
			casa: i,
			...void 0 === l ? {} : { tolerancia: l }
		}) : async function({ lerTile: t, orcamento: e, camada: n, id: r, casa: i, z: o, lngLat: s, tetoDeTiles: a = 64 }) {
			const u = e ?? ch(t, a), l = {
				camada: n,
				z: o,
				extent: Uc,
				pedacos: [],
				tilesLidos: 0,
				tilesComPedaco: 0,
				tilesAusentes: [],
				tilesFalhos: [],
				cortou: !1,
				motivo: sh.NAO_ACHOU
			};
			for (const { tile: c } of fh(s.lng, s.lat, o)) {
				const t = await hh({
					orcamento: u,
					camada: n,
					id: r,
					casa: i,
					z: o,
					partida: c
				});
				if (t.pedacos.length) return t;
				l.tilesLidos += t.tilesLidos, l.tilesAusentes.push(...t.tilesAusentes), l.tilesFalhos.push(...t.tilesFalhos), l.cortou = l.cortou || t.cortou;
			}
			return l;
		}({
			orcamento: e,
			camada: n,
			id: r,
			casa: i,
			z: s,
			lngLat: a
		});
	}
	function nf(t, { unir: e, aceitarCorte: n }) {
		if (!t.pedacos.length) return tf(function(t) {
			return t.motivo === sh.NAO_CABE_NUM_TILE ? Qh.NAO_CABE_NUM_TILE : t.tilesFalhos.length ? Qh.FALHA_NA_LEITURA : Qh.NAO_ACHOU;
		}(t), t);
		if (t.cortou && !n) return tf(Qh.GRANDE_DEMAIS, t);
		let r;
		try {
			r = Th(t, { unir: e });
		} catch (i) {
			if (!(i instanceof Lh)) throw i;
			return tf(Qh.FALHA_NA_UNIAO, t, i);
		}
		return r.geometry ? {
			recusa: null,
			erro: null,
			geometry: r.geometry,
			propriedades: { ...t.pedacos[0].feicao.props },
			origem: {
				camada: t.camada,
				z: t.z,
				tipo: r.tipo,
				pedacos: t.pedacos.length,
				tiles: t.tilesComPedaco,
				tilesLidos: t.tilesLidos,
				partes: r.partes,
				vertices: Ch(r.geometry),
				semId: Boolean(t.semId),
				inteira: !1,
				segmentos: 1,
				cortou: t.cortou ? Uh.TILES : null
			},
			reguas: qh(t),
			coleta: t
		} : tf(Qh.SEM_GEOMETRIA, t);
	}
	async function rf({ lerTile: t, camada: e, id: n, casa: r, tipo: i, z: o, lngLat: s, unir: a, tetoDeTiles: u = 64, aceitarCorte: l = !1, semId: c, toleranciaSemId: h }) {
		return nf(await ef({
			lerTile: t,
			orcamento: ch(t, u),
			camada: e,
			id: n,
			casa: r,
			tipo: i,
			z: o,
			lngLat: s,
			semId: c,
			toleranciaSemId: h
		}), {
			unir: a,
			aceitarCorte: l
		});
	}
	async function of({ lerTile: t, camada: e, id: n, casa: r, tipo: i, z: o, lngLat: s, unir: a, regra: u, vista: l = null, tetoDeSegmentos: c = 2e3, tetoDeTiles: h = 600, aceitarCorte: f = !1, semId: d, toleranciaSemId: g, aoProgredir: p }) {
		const y = ch(t, h), v = await ef({
			lerTile: t,
			orcamento: y,
			camada: e,
			id: n,
			casa: r,
			tipo: i,
			z: o,
			lngLat: s,
			semId: d,
			toleranciaSemId: g
		}), m = v.pedacos[0]?.feicao, _ = m && m.tipo === Vc.LINHA && void 0 !== Yh(m) && !v.semId ? u?.(m.props) ?? null : null;
		if (!_) return nf(v, {
			unir: a,
			aceitarCorte: f
		});
		const x = (t, e) => uh(t, e, v.z, v.extent);
		let E = null;
		if (Array.isArray(l) && 4 === l.length && l.every(Number.isFinite)) {
			const [t, e] = x(l[0], l[3]), [n, r] = x(l[2], l[1]);
			E = {
				x0: t,
				y0: e,
				x1: n,
				y1: r
			};
		}
		const w = await async function({ semente: t, lerTile: e, orcamento: n, regra: r, clique: i = null, vista: o = null, tetoDeSegmentos: s = 2e3, tetoDeTiles: a = 600, aoProgredir: u }) {
			const l = n ?? ch(e, a), { camada: c, z: h, extent: f } = t, d = t.pedacos[0], g = d.feicao.props, p = Yh(d.feicao), y = !0 === r?.meio, v = function(t, e, n, r) {
				return t > 0 ? Math.max(1.5, Math.min(48, t / Vh(e, n, r))) : 1.5;
			}(r?.folgaEmMetros, d.ty * f + d.caixa[1], h, f), m = {
				propriedades: g,
				camada: c,
				z: h,
				extent: f,
				toque: v
			}, _ = Vh(d.ty * f + d.caixa[1], h, f), x = 2e3 / _, E = "function" == typeof r?.atravessa && r.travessiaEmMetros > 0 ? r.travessiaEmMetros / _ : 0, w = (t) => t.pedacos[0].feicao.props, b = Sh(t).linhas.filter((t) => t.length > 1);
			if (!b.length) return {
				...m,
				linhas: [],
				segmentos: 0,
				ramos: 0,
				semNome: 0,
				fins: {
					frente: null,
					tras: null
				},
				coletas: [t],
				cortou: null
			};
			const k = i ? b.reduce((t, e) => Hh(i, e) < Hh(i, t) ? e : t) : b.reduce((t, e) => wh(e) > wh(t) ? e : t), I = /* @__PURE__ */ new Set([p]), N = [t], M = {
				andado: [...k],
				daSemente: k.length,
				ultimo: [0, k.length],
				tiles: Jh(t),
				fim: null,
				props: g,
				semNome: 0
			}, S = {
				andado: [...k].reverse(),
				daSemente: k.length,
				ultimo: [0, k.length],
				tiles: M.tiles,
				fim: null,
				props: g,
				semNome: 0
			};
			let L = null, P = 0, O = 0;
			Boolean(r) && void 0 !== p ? t.cortou && (L = Uh.TILES, M.fim = S.fim = Kh.TETO) : M.fim = S.fim = Kh.PONTA;
			const T = (t) => !o || t[0] >= o.x0 && t[0] <= o.x1 && t[1] >= o.y0 && t[1] <= o.y1, C = (t, e) => t[0] * e[0] + t[1] * e[1], R = (t, e = null, n = r.mesma) => t.features.filter((t) => {
				const r = t.tipo === Vc.LINHA ? Yh(t) : void 0;
				return void 0 !== r && !I.has(r) && !e?.has(r) && n(t.props);
			}), A = async (t, e, n, r, i) => {
				const o = await hh({
					orcamento: l,
					camada: c,
					casa: (s = t, (t) => Yh(t) === s),
					z: h,
					partida: e
				});
				var s;
				const a = o.pedacos.length ? Sh(o).linhas : [];
				let u = null;
				for (const l of a) for (const t of $h(l, n, 1.01 * v, i)) {
					const e = r && t.rumo ? C(r, t.rumo) : 0;
					(!u || e > u.alinhamento) && (u = {
						alinhamento: e,
						vertices: t.vertices
					});
				}
				return u ? {
					id: t,
					coleta: o,
					vertices: u.vertices
				} : null;
			}, D = (t) => {
				const e = Zh(t.slice(-64).reverse());
				return e ? [-e[0], -e[1]] : null;
			}, F = async (t, e, n, i = r.mesma, o = jh) => {
				const s = Math.floor(t[0] / f), a = Math.floor(t[1] / f), u = await l.ler(h, s, a);
				if ("teto" === u.estado) return {
					teto: !0,
					partida: [s, a],
					opcoes: []
				};
				const d = "ok" === u.estado ? u.tile[c] : null, g = [t[0] - s * f, t[1] - a * f], p = /* @__PURE__ */ new Map();
				for (const r of d ? R(d, n, i) : []) {
					const t = Yh(r);
					for (const n of r.partes) for (const r of $h(n, g, v, y)) {
						const n = e && r.rumo ? C(e, r.rumo) : 0;
						p.get(t) >= n || p.set(t, n);
					}
				}
				const m = [...p].filter(([, t]) => t >= o).sort((t, e) => e[1] - t[1] || (String(t[0]) < String(e[0]) ? -1 : 1)).map(([t]) => t);
				return {
					teto: !1,
					partida: [s, a],
					opcoes: m
				};
			}, z = async (t, e, n, i, o) => {
				if (!(E > 0 && e)) return null;
				const { teto: s, partida: a, opcoes: u } = await F(t, e, n, (t) => r.atravessa(t, i), Xh);
				if (s) return null;
				for (const r of u) {
					const i = await A(r, a, t, e, !1);
					if (!i) continue;
					const s = o + wh(i.vertices);
					if (s > E) continue;
					const u = i.vertices[i.vertices.length - 1], l = D(i.vertices), c = /* @__PURE__ */ new Set([...n ?? [], r]), h = await F(u, l, c);
					if (!h.teto && (h.opcoes.length > 0 || await z(u, l, c, w(i.coleta), s))) return {
						id: r,
						partida: a
					};
				}
				return null;
			}, q = async (t, e, n, r, i) => {
				const o = await F(t, e, n);
				if (o.teto || o.opcoes.length > 0) return {
					...o,
					cruzando: !1
				};
				const s = await z(t, e, n, r, i);
				return s ? {
					teto: !1,
					partida: s.partida,
					opcoes: [s.id],
					cruzando: !0
				} : {
					...o,
					cruzando: !1
				};
			}, G = async (t, e, n) => {
				if (t.coleta.cortou) return e;
				const r = wh(t.vertices);
				if (r >= e) return e;
				const i = t.vertices[t.vertices.length - 1];
				if (!T(i)) return e;
				const o = D(t.vertices), { teto: s, partida: a, opcoes: u } = await q(i, o, n, w(t.coleta), 0);
				if (s) return e;
				let l = r;
				for (const c of u) {
					const t = await A(c, a, i, o, y);
					if (!t) continue;
					const s = e - r, u = await G(t, s, /* @__PURE__ */ new Set([...n, c]));
					if (u >= s) return e;
					l = Math.max(l, r + u);
				}
				return l;
			}, B = async (t) => {
				const e = t.andado[t.andado.length - 1];
				if (!T(e)) return { fim: Kh.TELA };
				const n = D(t.andado), { teto: r, partida: i, opcoes: o, cruzando: s } = await q(e, n, null, t.props, t.semNome);
				if (r) return { fim: Kh.TETO };
				let a = null;
				for (const u of o) {
					const t = await A(u, i, e, n, y);
					if (!t) continue;
					const r = 1 === o.length ? x : await G(t, x, /* @__PURE__ */ new Set([u]));
					if ((!a || r > a.vai) && (a = {
						tomado: t,
						vai: r
					}), r >= x) break;
				}
				return a ? {
					...a.tomado,
					ramos: o.length - 1,
					cruzando: s
				} : y && await (async (t) => {
					const [e, n] = t.ultimo, r = 0 === e ? Math.ceil(t.daSemente / 2) : 1, i = t.andado.slice(e, n), o = i[i.length - 1];
					let s = null;
					for (const [u, d] of t.tiles) {
						const t = await l.ler(h, u, d), n = "ok" === t.estado ? t.tile[c] : null;
						if (n) {
							for (const a of R(n)) for (const t of a.partes) if (!(t.length < 2)) for (const [n, l] of [t[0], t[t.length - 1]]) {
								if (n < -v || l < -v || n > f + v || l > f + v) continue;
								const t = [u * f + n, d * f + l], { d: c, i: h } = Wh(t, i), g = Math.hypot(t[0] - o[0], t[1] - o[1]);
								c > v || g > 96 || h < r || (!s || g < s.doFim) && (s = {
									doFim: g,
									id: Yh(a),
									partida: [u, d],
									ponta: t,
									corte: e + h
								});
							}
						}
					}
					if (!s) return null;
					const a = await A(s.id, s.partida, s.ponta, null, !1);
					return a ? {
						...a,
						ramos: 0,
						corte: s.corte
					} : null;
				})(t) || { fim: Kh.PONTA };
			}, Y = [M, S];
			for (; !L && Y.some((t) => !t.fim);) {
				const t = Y.filter((t) => !t.fim), e = await Promise.all(t.map(B));
				t.forEach((t, n) => {
					const r = e[n];
					if (r.fim) return t.fim = r.fim, void (r.fim === Kh.TETO && (L = Uh.TILES));
					if (I.has(r.id)) return void (t.fim = Kh.LACO);
					if (I.size >= s) return t.fim = Kh.TETO, void (L = Uh.SEGMENTOS);
					I.add(r.id), N.push(r.coleta), P += r.ramos, void 0 !== r.corte && (t.andado.length = r.corte, t.daSemente = Math.min(t.daSemente, r.corte));
					const i = t.andado[t.andado.length - 1], o = i && Math.hypot(r.vertices[0][0] - i[0], r.vertices[0][1] - i[1]) <= 1.5, a = t.andado.length;
					for (const e of o ? r.vertices.slice(1) : r.vertices) t.andado.push(e);
					t.props = w(r.coleta), t.semNome = r.cruzando ? t.semNome + wh(r.vertices) : 0, r.cruzando && O++, t.tiles = Jh(r.coleta), t.ultimo = [Math.max(0, a - 1), t.andado.length], r.coleta.cortou && (t.fim = Kh.TETO, L = Uh.TILES);
				}), u?.({
					segmentos: I.size,
					tiles: l.lidos()
				});
			}
			const j = [
				...S.andado.slice(S.daSemente).reverse(),
				...k.slice(k.length - S.daSemente, M.daSemente),
				...M.andado.slice(M.daSemente)
			];
			return {
				...m,
				linhas: [j],
				segmentos: I.size,
				ramos: P,
				semNome: O,
				fins: {
					frente: M.fim,
					tras: S.fim
				},
				coletas: N,
				cortou: L
			};
		}({
			semente: v,
			orcamento: y,
			regra: _,
			clique: x(s.lng, s.lat),
			vista: E,
			tetoDeSegmentos: c,
			aoProgredir: p
		}), b = Oh(Vc.LINHA, w.linhas, w.z, w.extent);
		if (!b) return tf(Qh.SEM_GEOMETRIA, v);
		const k = w.coletas.flatMap((t) => t.pedacos);
		return {
			recusa: null,
			erro: null,
			geometry: b,
			propriedades: { ...w.propriedades },
			origem: {
				camada: w.camada,
				z: w.z,
				tipo: Vc.LINHA,
				pedacos: k.length,
				tiles: new Set(k.map(({ tx: t, ty: e }) => `${t}/${e}`)).size,
				tilesLidos: y.lidos(),
				partes: w.linhas.length,
				vertices: Ch(b),
				semId: !1,
				inteira: !0,
				segmentos: w.segmentos,
				ramos: w.ramos,
				naTela: null !== E,
				cortou: w.cortou
			},
			reguas: Gh(w.coletas.map((t) => qh(t)), { cortou: null !== w.cortou }),
			coleta: v
		};
	}
	Object.freeze(["map", "viewport"]), Object.freeze([
		"standard",
		"basic",
		"combined",
		"igor",
		"multidirectional"
	]), Object.freeze(["nenhuma", "hipsometrica"]), Object.freeze({
		NA_TELA: "na-tela",
		INTEIRA: "inteira",
		PARTE: "parte"
	}), Object.freeze({
		RETANGULO: "retangulo",
		POLIGONO: "poligono",
		DO_MAPA: "do-mapa"
	}), Object.freeze([
		"Point",
		"LineString",
		"Polygon"
	]), Object.freeze({
		Point: "Ponto",
		LineString: "Linha",
		Polygon: "Área"
	}), Object.freeze(["vegetacao"]), Object.freeze({
		fill: ["Polygon"],
		"fill-extrusion": ["Polygon"],
		line: ["LineString", "Polygon"],
		circle: ["Point"]
	}), Object.freeze({
		OCULTO_NO_MAPA: "oculto-no-mapa",
		TIPO_DESMARCADO: "tipo-desmarcado"
	}), Object.freeze({
		ocean: "oceano",
		water: "água",
		river: "rio",
		stream: "arroio",
		canal: "canal",
		ditch: "vala",
		drain: "dreno",
		lake: "lago",
		pond: "açude",
		reservoir: "reservatório",
		reservoir_covered: "reservatório coberto",
		lagoon: "laguna",
		basin: "bacia",
		bay: "baía",
		spring: "nascente",
		waterfall: "cachoeira",
		wastewater: "esgoto",
		swimming_pool: "piscina",
		reflecting_pool: "espelho d'água",
		salt_pond: "salina",
		tidal_channel: "canal de maré",
		human_made: "artificial",
		physical: "natural",
		fountain: "chafariz",
		weir: "vertedouro",
		dock: "doca",
		marina: "marina",
		breakwater: "quebra-mar",
		water_tower: "caixa d'água",
		drinking_water: "água potável",
		land: "terra",
		tree: "árvore",
		tree_row: "fileira de árvores",
		forest: "floresta",
		wood: "mata",
		grass: "campo",
		grassland: "campo nativo",
		meadow: "pradaria",
		shrub: "arbustiva",
		scrub: "cerrado",
		heath: "charneca",
		wetland: "banhado",
		mangrove: "mangue",
		barren: "solo exposto",
		bare_rock: "rocha exposta",
		rock: "rocha",
		stone: "pedra",
		sand: "areia",
		beach: "praia",
		shingle: "cascalho",
		glacier: "geleira",
		snow: "neve",
		crop: "lavoura",
		urban: "área urbana",
		moss: "musgo",
		cliff: "falésia",
		ridge: "crista",
		peak: "pico",
		cape: "cabo",
		island: "ilha",
		islet: "ilhota",
		cave_entrance: "entrada de caverna",
		valley: "vale",
		residential: "residencial",
		commercial: "comercial",
		retail: "comércio",
		industrial: "industrial",
		developed: "área edificada",
		construction: "em construção",
		brownfield: "terreno a reaproveitar",
		greenfield: "terreno a urbanizar",
		agriculture: "agricultura",
		farmland: "lavoura",
		farmyard: "sede de fazenda",
		horticulture: "horticultura",
		plant_nursery: "viveiro",
		allotments: "hortas",
		orchard: "pomar",
		managed: "área manejada",
		park: "parque",
		garden: "jardim",
		plaza: "praça",
		village_green: "praça",
		recreation: "lazer",
		recreation_ground: "área de lazer",
		playground: "parquinho",
		pitch: "quadra",
		stadium: "estádio",
		grandstand: "arquibancada",
		dog_park: "parque para cães",
		theme_park: "parque temático",
		zoo: "zoológico",
		fairway: "campo de golfe",
		entertainment: "entretenimento",
		education: "ensino",
		school: "escola",
		kindergarten: "educação infantil",
		college: "faculdade",
		university: "universidade",
		driving_school: "autoescola",
		medical: "saúde",
		hospital: "hospital",
		clinic: "clínica",
		doctors: "consultório",
		military: "área militar",
		military_hospital: "hospital militar",
		barracks: "quartel",
		danger_area: "área de risco",
		obstacle_course: "pista de obstáculos",
		defensive: "defesa",
		religious: "religioso",
		cemetery: "cemitério",
		grave_yard: "cemitério",
		protected: "área protegida",
		nature_reserve: "reserva natural",
		national_park: "parque nacional",
		natural_monument: "monumento natural",
		wilderness_area: "área selvagem",
		protected_landscape_seascape: "paisagem protegida",
		species_management_area: "área de manejo de espécies",
		landfill: "aterro",
		quarry: "pedreira",
		resource_extraction: "extração mineral",
		waste_disposal: "descarte de lixo",
		waste_management: "resíduos",
		institutional: "institucional",
		government: "governo",
		civic: "cívico",
		public: "público",
		flowerbed: "canteiro",
		airfield: "aeródromo",
		marina_area: "marina",
		road: "rodoviária",
		rail: "ferroviária",
		motorway: "autoestrada",
		motorway_junction: "trevo de autoestrada",
		trunk: "via expressa",
		primary: "arterial",
		secondary: "coletora",
		tertiary: "local principal",
		residential_road: "residencial",
		service: "de serviço",
		living_street: "via compartilhada",
		unclassified: "sem classificação",
		unknown: "sem classificação",
		track: "estrada vicinal",
		path: "trilha",
		footway: "calçada",
		pedestrian: "pedestre",
		steps: "escadaria",
		cycleway: "ciclovia",
		bridleway: "trilha equestre",
		standard_gauge: "bitola padrão",
		light_rail: "VLT",
		tram: "bonde",
		subway: "metrô",
		funicular: "funicular",
		railway: "ferrovia",
		transportation: "transporte",
		transit: "transporte público",
		bus_stop: "ponto de ônibus",
		bus_station: "rodoviária",
		stop: "parada",
		stop_position: "parada",
		platform: "plataforma",
		subway_station: "estação de metrô",
		railway_station: "estação ferroviária",
		train_station: "estação ferroviária",
		terminal: "terminal",
		ferry_terminal: "terminal de balsa",
		crossing: "travessia",
		traffic_signals: "semáforo",
		give_way: "dê a preferência",
		parking: "estacionamento",
		parking_space: "vaga",
		parking_entrance: "entrada de estacionamento",
		motorcycle_parking: "estacionamento de motos",
		bicycle_parking: "bicicletário",
		bicycle_rental: "aluguel de bicicletas",
		charging_station: "eletroposto",
		garage: "garagem",
		garages: "garagens",
		carport: "garagem coberta",
		bridge: "ponte",
		bridge_structure: "ponte",
		bridge_support: "pilar de ponte",
		viaduct: "viaduto",
		boardwalk: "passarela",
		pier: "píer",
		aerialway: "teleférico",
		aerialway_station: "estação de teleférico",
		cable_car: "bondinho",
		portal: "boca de túnel",
		height_restrictor: "limitador de altura",
		airport: "aeroporto",
		international_airport: "aeroporto internacional",
		regional_airport: "aeroporto regional",
		military_airport: "aeroporto militar",
		municipal_airport: "aeroporto municipal",
		private_airport: "aeroporto privado",
		airstrip: "pista de pouso",
		heliport: "heliporto",
		helipad: "heliponto",
		runway: "pista",
		stopway: "zona de parada",
		taxiway: "pista de táxi",
		taxilane: "faixa de táxi",
		apron: "pátio",
		hangar: "hangar",
		airport_gate: "portão de embarque",
		power: "energia",
		power_line: "linha de transmissão",
		minor_line: "linha de distribuição",
		cable: "cabo",
		power_tower: "torre de transmissão",
		power_pole: "poste de energia",
		utility_pole: "poste",
		substation: "subestação",
		transformer: "transformador",
		generator: "gerador",
		plant: "usina",
		insulator: "isolador",
		communication: "comunicações",
		communication_tower: "torre de comunicação",
		mobile_phone_tower: "torre de celular",
		tower: "torre",
		radar: "radar",
		utility: "utilidade pública",
		pipeline: "duto",
		storage_tank: "tanque",
		gasometer: "gasômetro",
		silo: "silo",
		sewage: "esgoto",
		manhole: "bueiro",
		street_cabinet: "armário de rua",
		street_lamp: "poste de iluminação",
		lighting: "iluminação",
		fire_hydrant: "hidrante",
		emergency: "emergência",
		barrier: "barreira",
		wall: "muro",
		retaining_wall: "muro de arrimo",
		fence: "cerca",
		hedge: "cerca viva",
		gate: "portão",
		lift_gate: "cancela",
		swing_gate: "porteira",
		kissing_gate: "passagem de pedestre",
		hampshire_gate: "porteira de arame",
		bollard: "balizador",
		kerb: "meio-fio",
		jersey_barrier: "barreira de concreto",
		guard_rail: "guarda-corpo",
		handrail: "corrimão",
		chain: "corrente",
		block: "bloco",
		"full-height_turnstile": "catraca",
		entrance: "entrada",
		bench: "banco",
		waste_basket: "lixeira",
		recycling: "reciclagem",
		toilets: "banheiro",
		atm: "caixa eletrônico",
		vending_machine: "máquina automática",
		post_box: "caixa de correio",
		information: "informação",
		viewpoint: "mirante",
		artwork: "obra de arte",
		observation: "observação",
		covered: "coberto",
		connection: "conexão",
		house: "casa",
		detached: "casa isolada",
		semidetached_house: "casa geminada",
		terrace: "casas em fila",
		apartments: "apartamentos",
		dormitory: "alojamento",
		hotel: "hotel",
		hut: "cabana",
		cabin: "chalé",
		shed: "galpão",
		roof: "cobertura",
		outbuilding: "edícula",
		warehouse: "armazém",
		office: "escritório",
		supermarket: "supermercado",
		church: "igreja",
		chapel: "capela",
		cathedral: "catedral",
		library: "biblioteca",
		fire_station: "bombeiros",
		post_office: "correios",
		maritime: "marítimo",
		agricultural: "agrícola",
		country: "país",
		dependency: "dependência",
		region: "estado",
		county: "município",
		locality: "localidade",
		city: "cidade",
		town: "cidade",
		village: "vila",
		hamlet: "povoado",
		macrohood: "região",
		neighborhood: "bairro",
		microhood: "sub-bairro"
	}), Object.freeze({
		paved: "pavimentado",
		unpaved: "não pavimentado",
		gravel: "cascalho",
		dirt: "terra",
		paving_stones: "paralelepípedo",
		metal: "metálico",
		unknown: "desconhecido",
		asphalt: "asfalto",
		concrete: "concreto",
		compacted: "terra compactada",
		ground: "terra",
		sand: "areia",
		grass: "grama",
		cobblestone: "pedra",
		sett: "paralelepípedo",
		wood: "madeira"
	});
	const sf = "cobertura";
	function af(t) {
		const e = Object.entries(t ?? {}).filter(([, t]) => ((t) => "string" == typeof t || "boolean" == typeof t || "number" == typeof t && Number.isFinite(t))(t));
		return 0 === e.length ? null : (t) => {
			const n = t?.props;
			return Boolean(n) && e.every(([t, e]) => n[t] === e);
		};
	}
	Object.freeze({
		vegetacao: "Vegetação",
		massa_dagua: "Massa d'água",
		area_edificada: "Área edificada",
		oceano: "Oceano"
	}), Object.freeze({
		601: "Floresta",
		1296: "Silvicultura",
		1200: "Savana",
		901: "Campo",
		198: "Pastagem",
		195: "Lavoura temporária",
		194: "Lavoura perene",
		301: "Campo alagado",
		201: "Mangue",
		1002: "Praia ou duna",
		1003: "Afloramento rochoso",
		1e3: "Terreno exposto",
		1101: "Gelo ou neve"
	}), Object.freeze(["fill", "border"]), Object.freeze({
		pais: "nome",
		estado: "NM_UF",
		municipio: "NM_MUN",
		distrito: "NM_DIST",
		moldura: "identificadorINOM",
		bacia: "nome"
	}), Object.freeze({
		aux_moldura: "Moldura da carta",
		aux_moldura_area_continua: "Moldura da área contínua",
		aux_observacao: "Observação da carta",
		aux_reambulacao: "Ponto de reambulação",
		aux_revisao: "Marca de revisão",
		cabo_submarino: "Cabo submarino",
		cabo_submarino_pouso: "Chegada de cabo submarino",
		centroide_area_edificada: "Área edificada",
		centroide_elemento_hidrografico: "Elemento hidrográfico",
		centroide_ilha: "Ilha",
		centroide_limite_especial: "Limite especial",
		centroide_massa_dagua: "Massa d'água",
		centroide_vegetacao: "Vegetação",
		cobter_area_construida: "Área construída",
		cobter_area_edificada: "Área edificada",
		cobter_massa_dagua: "Massa d'água",
		cobter_vegetacao: "Vegetação",
		constr_area_uso_especifico: "Área de uso específico",
		constr_deposito: "Depósito",
		constr_edificacao: "Edificação",
		constr_extracao_mineral: "Extração mineral",
		constr_ocupacao_solo: "Ocupação do solo",
		delimitador_area_edificada: "Contorno de área edificada",
		delimitador_elemento_hidrografico: "Contorno de elemento hidrográfico",
		delimitador_limite_especial: "Contorno de limite especial",
		delimitador_massa_dagua: "Contorno de massa d'água",
		delimitador_vegetacao: "Contorno de vegetação",
		edicao_grid_edicao: "Quadriculado da carta",
		edicao_identificador_trecho_rod: "Identificador de trecho rodoviário",
		edicao_limite_legal: "Limite legal",
		edicao_simb_area: "Símbolo de área",
		edicao_simb_cota_mestra: "Cota de curva mestra",
		edicao_simb_direcao_corrente: "Direção da corrente",
		edicao_simb_torre_energia: "Torre de energia",
		edicao_simb_vegetacao: "Símbolo de vegetação",
		edicao_texto_generico: "Texto da carta",
		elemnat_curva_nivel: "Curva de nível",
		elemnat_elemento_fisiografico: "Elemento fisiográfico",
		elemnat_elemento_hidrografico: "Elemento hidrográfico",
		elemnat_ilha: "Ilha",
		elemnat_ponto_cotado: "Ponto cotado",
		elemnat_sumidouro_vertedouro: "Sumidouro ou vertedouro",
		elemnat_terreno_sujeito_inundacao: "Terreno sujeito a inundação",
		elemnat_toponimo_fisiografico_natural: "Nome de acidente natural",
		elemnat_trecho_drenagem: "Trecho de drenagem",
		infra_alteracao_fisiografica_antropica: "Alteração fisiográfica antrópica",
		infra_barragem: "Barragem",
		infra_elemento_energia: "Elemento de energia",
		infra_elemento_infraestrutura: "Elemento de infraestrutura",
		infra_elemento_viario: "Elemento viário",
		infra_ferrovia: "Ferrovia",
		infra_mobilidade_urbana: "Mobilidade urbana",
		infra_pista_pouso: "Pista de pouso",
		infra_travessia_hidroviaria: "Travessia hidroviária",
		infra_trecho_duto: "Trecho de duto",
		infra_trecho_hidroviario: "Trecho hidroviário",
		infra_vala: "Vala",
		infra_via_deslocamento: "Via de deslocamento",
		llo_localidade: "Localidade",
		llp_limite_especial: "Limite especial",
		llp_limite_legal: "Limite legal",
		llp_localidade: "Localidade",
		llp_municipio: "Município",
		llp_pais: "País",
		llp_ponto_controle: "Ponto de controle",
		llp_unidade_federacao: "Unidade da Federação"
	});
	const uf = Object.freeze({
		tipo: "Tipo",
		sigla: "Sigla",
		sigla_uf: "UF",
		situacao_fisica: "Situação física",
		revestimento: "Revestimento",
		material_construcao: "Material de construção",
		nr_pistas: "Pistas",
		nr_faixas: "Faixas",
		trafego: "Tráfego",
		canteiro_divisorio: "Canteiro divisório",
		jurisdicao: "Jurisdição",
		administracao: "Administração",
		concessionaria: "Concessionária",
		nome_elemento_viario: "Nome do elemento viário",
		tipo_elemento_viario: "Elemento viário",
		material_construcao_elemento_viario: "Material do elemento viário",
		posicao_pista_elemento_viario: "Posição das pistas",
		posicao_pista: "Posição das pistas",
		modal_uso: "Modal",
		bitola: "Bitola",
		nr_linhas: "Linhas",
		eletrificada: "Eletrificada",
		em_arruamento: "Em arruamento",
		posicao_relativa: "Posição relativa",
		regime: "Regime",
		em_galeria_bueiro: "Em galeria ou bueiro",
		situacao_em_poligono: "Situação em polígono",
		sujeito_inundacao: "Sujeito a inundação",
		cota: "Cota",
		indice: "Curva",
		depressao: "Depressão",
		dentro_de_massa_dagua: "Dentro de massa d'água",
		dentro_massa_dagua: "Dentro de massa d'água",
		cota_comprovada: "Cota comprovada",
		cota_mais_alta: "Cota mais alta",
		altitude: "Altitude",
		altitude_geometrica: "Altitude geométrica",
		altitude_ortometrica: "Altitude ortométrica",
		uso_pista: "Uso da pista",
		finalidade: "Finalidade",
		tipo_exposicao: "Exposição",
		tipo_produto: "Produto",
		forma_extracao: "Forma de extração",
		assentamento_precario: "Assentamento precário",
		densamente_edificada: "Densamente edificada",
		geometria_aproximada: "Geometria aproximada",
		populacao: "População",
		area_km2: "Área",
		pais: "País",
		nome_pt: "Nome em português",
		inom: "INOM",
		mi: "MI",
		cod_ponto: "Código do ponto",
		orgao_responsavel: "Órgão responsável",
		sistema_geodesico: "Sistema geodésico",
		referencial_altim: "Referencial altimétrico",
		referencial_grav: "Referencial gravimétrico",
		situacao_marco: "Situação do marco",
		tipo_ref: "Tipo de referência",
		latitude: "Latitude",
		longitude: "Longitude",
		descricao: "Descrição"
	}), lf = Object.freeze({
		owners: "Proprietários",
		suppliers: "Fornecedores",
		rfs: "Em operação desde",
		length_km: "Comprimento",
		n_landing_points: "Pontos de chegada",
		n_countries: "Países",
		is_planned: "Planejado",
		country: "País",
		n_cables: "Cabos",
		cable_names: "Nomes dos cabos",
		is_tbd: "A definir"
	}), cf = (Object.freeze({
		cobter_massa_dagua: Object.freeze({
			3: "Oceano",
			7: "Lago ou Lagoa",
			11: "Represa/açude"
		}),
		llp_limite_legal: Object.freeze({
			1: "Internacional",
			2: "Estadual"
		}),
		llp_localidade: Object.freeze({
			1: "Cidade",
			2: "Capital estadual",
			3: "Capital federal",
			8: "Nome local"
		}),
		elemnat_trecho_drenagem: Object.freeze({ 1: "Rio" })
	}), Object.freeze({
		...uf,
		...lf
	}), Object.freeze({
		cota: " m",
		altitude: " m",
		altitude_geometrica: " m",
		altitude_ortometrica: " m",
		area_km2: " km²",
		length_km: " km"
	}), Object.freeze({
		Point: "circle",
		LineString: "line",
		Polygon: "fill"
	}), Object.freeze({
		Point: 0,
		LineString: 1,
		Polygon: 2
	}), Object.freeze([
		"@name",
		"name",
		"nome",
		"name:pt"
	]));
	function hf(t) {
		if (!t) return null;
		for (const e of cf) {
			const n = t[e];
			if ("string" == typeof n && "" !== n.trim()) return e;
		}
		return null;
	}
	function ff(t, e) {
		return t?.subtype === e?.subtype;
	}
	Object.freeze({
		Point: 0,
		LineString: 1,
		Polygon: 2
	}), Object.freeze({
		building: "Edificação",
		building_part: "Edificação",
		land_use: "Uso do solo",
		[sf]: "Cobertura do solo",
		land: "Terreno",
		infrastructure: "Infraestrutura",
		bathymetry: "Batimetria",
		division_area: "Limite",
		division_boundary: "Limite",
		place: "Lugar",
		connector: "Cruzamento",
		address: "Endereço",
		energia_linha: "Linha de energia",
		aerodromo: "Aeródromo",
		aerodromo_pt: "Aeródromo",
		pista: "Pista de pouso",
		curva_nivel: "Curva de nível",
		division: "Localidade",
		limite_disputado: "Limite em disputa",
		rotulo_land: "Terreno",
		rotulo_land_use: "Uso do solo",
		rotulo_water: "Água",
		rotulo_infrastructure: "Infraestrutura",
		world_cabo_submarino_l: "Cabo submarino",
		world_cabo_submarino_pouso_p: "Chegada de cabo submarino",
		area_edificada_centroides: "Área edificada",
		area_com_dados_full: "Área com dados"
	}), Object.freeze([
		"uso-solo",
		"Uso do solo",
		"Cobertura do solo",
		"Oceano",
		"terra",
		"mar",
		"lagos-mar",
		"areas-urbanas",
		"terras-indigenas-ucs",
		"areas-especiais",
		"areas-militares"
	]);
	const df = Object.freeze({
		AGUA: "agua",
		VIA: "via",
		ENERGIA: "energia",
		NOME: "nome"
	}), gf = Object.freeze({
		NOME: "nome",
		SIGLA: "sigla",
		NOME_OU_SIGLA: "nome-ou-sigla",
		TENSAO: "tensao",
		TIPO: "tipo"
	}), pf = (t) => "string" == typeof t ? t.trim() : "";
	function yf(t) {
		const e = /* @__PURE__ */ new Set(), n = (t) => {
			const n = pf(t).toUpperCase();
			n && e.add(n);
		};
		"string" == typeof t?.sigla && t.sigla.split(/[;,/|]/).forEach(n);
		let r = t?.routes;
		if ("string" == typeof r) try {
			r = JSON.parse(r);
		} catch {
			r = null;
		}
		if (Array.isArray(r)) for (const i of r) i && "" !== pf(i.network) && n(i.ref);
		return [...e].sort();
	}
	const vf = Object.freeze([
		"class",
		"tensao_kv",
		"tipo_code"
	]);
	const mf = (t, e, n) => Math.max(e, Math.min(n, t));
	function _f({ zMin: t, zMax: e, zTela: n }) {
		return mf(Number.isFinite(n) ? Math.floor(n) : e, t, e);
	}
	function xf(t) {
		const e = t?.extent;
		let n = 1 / 0, r = 1 / 0, i = -1 / 0, o = -1 / 0;
		for (const { tx: s, ty: a, caixa: u } of t?.pedacos ?? []) n = Math.min(n, s * e + u[0]), r = Math.min(r, a * e + u[1]), i = Math.max(i, s * e + u[2]), o = Math.max(o, a * e + u[3]);
		return n === 1 / 0 ? null : [
			n,
			r,
			i,
			o
		];
	}
	function Ef(t, e, n) {
		let r = !1;
		for (const i of t) for (let t = 1; t < i.length; t++) {
			const o = i[t - 1], s = i[t];
			o[1] > n != s[1] > n && e < o[0] + (n - o[1]) * (s[0] - o[0]) / (s[1] - o[1]) && (r = !r);
		}
		return r;
	}
	function wf(t, e, n = 1 / 0) {
		const r = t.extent, i = 2 ** (e - t.z), o = r / i, s = /* @__PURE__ */ new Set();
		for (const { tx: a, ty: u, feicao: l, caixa: c } of t.pedacos) {
			const t = (t, e) => `${a * i + t}/${u * i + e}`, e = (e, n) => {
				const r = Math.floor(e / o), a = Math.floor(n / o);
				r >= 0 && a >= 0 && r < i && a < i && s.add(t(r, a));
			};
			if (l.tipo === Vc.PONTO) {
				for (const [t, n] of l.partes) e(t, n);
				continue;
			}
			for (const r of l.partes) {
				for (let t = 0; t < r.length; t++) {
					const n = r[t];
					if (0 === t) {
						e(n[0], n[1]);
						continue;
					}
					const i = r[t - 1], s = Math.max(1, Math.ceil(Math.max(Math.abs(n[0] - i[0]), Math.abs(n[1] - i[1])) / (o / 2)));
					for (let t = 1; t <= s; t++) e(i[0] + (n[0] - i[0]) * t / s, i[1] + (n[1] - i[1]) * t / s);
				}
				if (s.size > n) return s.size;
			}
			if (l.tipo !== Vc.POLIGONO) continue;
			const h = Math.floor(Math.max(0, c[0]) / o), f = Math.min(i - 1, Math.floor(Math.min(r, c[2]) / o)), d = Math.floor(Math.max(0, c[1]) / o), g = Math.min(i - 1, Math.floor(Math.min(r, c[3]) / o));
			for (let r = d; r <= g; r++) {
				for (let e = h; e <= f; e++) !s.has(t(e, r)) && Ef(l.partes, (e + .5) * o, (r + .5) * o) && s.add(t(e, r));
				if (s.size > n) return s.size;
			}
		}
		return s.size;
	}
	function bf(t, e) {
		const n = xf(t), r = xf(e);
		if (!n || !r) return !1;
		const i = 2 ** (e.z - t.z) * (e.extent / t.extent), [o, s, a, u] = n.map((t) => t * i);
		return o <= r[0] + 16 && s <= r[1] + 16 && a >= r[2] - 16 && u >= r[3] - 16;
	}
	async function kf({ lerTile: t, unir: e, camada: n, id: r, casa: i, tipo: o, lngLat: s, zMin: a, zMax: u, zTela: l, aceitarCorte: c = !1 }) {
		const h = {
			lerTile: t,
			camada: n,
			id: r,
			...i ? { casa: i } : {},
			tipo: o,
			lngLat: s,
			unir: e
		}, f = _f({
			zMin: a,
			zMax: u,
			zTela: l
		});
		if (!i || c) return rf({
			...h,
			z: f,
			aceitarCorte: c
		});
		let d = f, g = await rf({
			...h,
			z: d
		});
		for (; g.recusa === Qh.GRANDE_DEMAIS && d > a;) {
			const t = Math.max(a, d - 2), e = await rf({
				...h,
				z: t
			});
			if (e.recusa === Qh.NAO_ACHOU) break;
			d = t, g = e;
		}
		if (g.recusa) return g;
		const p = function(t, e, n = 32) {
			let r = t.z;
			for (; r < e && wf(t, r + 1, n) <= n;) r++;
			return r;
		}(g.coleta, u);
		for (let y = p; y > d; y--) {
			const t = await rf({
				...h,
				z: y
			});
			if (t.recusa !== Qh.NAO_ACHOU && t.recusa !== Qh.GRANDE_DEMAIS) return t.recusa || !bf(t.coleta, g.coleta) || !1 === t.reguas.completa && !1 !== g.reguas.completa ? g : t;
		}
		return g;
	}
	function If({ recusa: t, erro: e, geometry: n, propriedades: r, origem: i, reguas: o }) {
		return {
			recusa: t,
			erro: e ? String(e.message ?? e) : null,
			geometry: n,
			propriedades: r,
			origem: i,
			reguas: o
		};
	}
	Object.freeze({
		Point: Vc.PONTO,
		LineString: Vc.LINHA,
		Polygon: Vc.POLIGONO
	});
	const Nf = Object.freeze({
		recusa: Qh.GRANDE_DEMAIS,
		erro: null,
		geometry: null,
		propriedades: null,
		origem: null,
		reguas: null
	});
	function Mf(t) {
		let e = [];
		"LineString" === t?.type ? e = [t.coordinates] : "MultiLineString" === t?.type && (e = t.coordinates);
		let n = 0;
		for (const r of e) for (let t = 1; t < r.length; t++) {
			const [e, i] = r[t - 1], [o, s] = r[t];
			n += Math.hypot((o - e) * Math.cos((i + s) / 2 * Math.PI / 180), s - i);
		}
		return n;
	}
	async function Sf({ lerTile: t, unir: e, pedido: n, peloTamanho: r = !0, aoProgredir: i }) {
		if (n.dado) return If(await async function({ lerTile: t, unir: e, pedido: n }) {
			const { camada: r, id: i, tipo: o, lngLat: s, aceitarCorte: a, dado: u } = n, l = n.z, c = mf(Number.isInteger(u?.zMin) ? u.zMin : 0, 0, l);
			return kf({
				lerTile: t,
				unir: e,
				camada: r,
				id: i,
				casa: af(u?.atributos),
				tipo: o,
				lngLat: s,
				zMin: c,
				zMax: l,
				zTela: u?.zTela,
				aceitarCorte: a
			});
		}({
			lerTile: t,
			unir: e,
			pedido: n
		}));
		const { camada: o, id: s, tipo: a, z: u, lngLat: l, aceitarCorte: c } = n, h = null == s && n.idDeOrigem ? function(t) {
			const e = String(t);
			return (t) => {
				const n = t?.props?.id;
				return "string" == typeof n && "" !== n || "number" == typeof n && Number.isFinite(n) ? String(n) === e : "number" == typeof t?.id && Number.isFinite(t.id) && String(t.id) === e;
			};
		}(n.idDeOrigem) : void 0, f = {
			lerTile: t,
			camada: o,
			id: s,
			...h ? { casa: h } : {},
			tipo: a,
			z: u,
			lngLat: l,
			unir: e
		}, d = n.sonda && h ? n.sonda : null, g = d ? Math.max(0, Math.min(u, Number.isInteger(d.zMin) ? d.zMin : 0)) : 0, p = n.zooms ? Math.max(0, Math.min(u, Number.isInteger(n.zooms.zMin) ? n.zooms.zMin : 0)) : null;
		let y;
		y = d ? await kf({
			lerTile: t,
			unir: e,
			camada: o,
			id: s,
			casa: h,
			tipo: a,
			lngLat: l,
			zMin: g,
			zMax: u,
			zTela: d.zTela,
			aceitarCorte: c
		}) : !0 !== n.grande || c ? await rf({
			...f,
			aceitarCorte: c
		}) : Nf;
		const v = h ?? (null != s ? (t) => t.id === s : null);
		if (!d && r && y.recusa === Qh.GRANDE_DEMAIS && !c && v && null !== p && u - 2 >= p) {
			const r = Math.min(Number.isFinite(n.zooms.zTela) ? n.zooms.zTela : u, u - 2), i = await kf({
				lerTile: t,
				unir: e,
				camada: o,
				id: s,
				casa: v,
				tipo: a,
				lngLat: l,
				zMin: p,
				zMax: u - 1,
				zTela: r
			});
			return If(i.recusa ? y : i);
		}
		const m = (t) => function(t, e) {
			if (!e) return null;
			const n = function(t, e) {
				const n = String(t ?? "");
				return "water" === n || n.includes("trecho_drenagem") || "cobertura" === n && "massa_dagua" === e?.classe ? df.AGUA : "segment" === n && "road" === e?.subtype || n.includes("via_deslocamento") ? df.VIA : "energia_linha" === n || n.includes("elemento_energia") ? df.ENERGIA : df.NOME;
			}(t, e), r = hf(e), i = r ? e[r] : null, o = (t) => null !== i && t?.[r] === i, s = {
				familia: n,
				siglas: [],
				meio: !1,
				folgaEmMetros: 0,
				zoomMenor: !1,
				atravessa: null,
				travessiaEmMetros: 0
			};
			if (n === df.AGUA) return null === i ? null : {
				...s,
				criterio: gf.NOME,
				mesma: o,
				meio: !0,
				folgaEmMetros: 25,
				zoomMenor: !0
			};
			if (n === df.VIA) {
				const t = yf(e);
				if (null === i && 0 === t.length) return null;
				const n = (e) => {
					if (0 === t.length) return !1;
					if ("string" != typeof e?.routes && "string" != typeof e?.sigla) return !1;
					const n = yf(e);
					return t.every((t) => n.includes(t));
				};
				let r = gf.NOME_OU_SIGLA;
				0 === t.length ? r = gf.NOME : null === i && (r = gf.SIGLA);
				const a = (t) => {
					const e = hf(t);
					return !(e && "" !== pf(t[e])) && 0 === yf(t).length;
				}, u = (t, n) => ff(t, e) && a(t) && "" !== pf(t?.class) && t.class === n?.class;
				return {
					...s,
					criterio: r,
					siglas: t,
					atravessa: u,
					travessiaEmMetros: 500,
					mesma: (t) => ff(t, e) && (o(t) || n(t))
				};
			}
			if (n === df.ENERGIA) {
				if (vf.every((t) => void 0 === e[t] || null === e[t])) return null;
				const t = (t) => {
					const e = hf(t);
					return null === i || !e || t[e] === i;
				}, n = Number(e.tensao_kv);
				return {
					...s,
					criterio: null != e.tensao_kv && Number.isFinite(n) && n > 0 ? gf.TENSAO : gf.TIPO,
					mesma: (n) => vf.every((t) => (n?.[t] ?? null) === (e[t] ?? null)) && t(n),
					zoomMenor: !0
				};
			}
			return null === i ? null : {
				...s,
				criterio: gf.NOME,
				mesma: (t) => o(t) && ff(t, e)
			};
		}(o, t), _ = !n.inteira || y.recusa || y.origem.tipo !== Vc.LINHA || y.origem.semId ? null : m(y.propriedades);
		if (!_) return If(y);
		const x = d ? _f({
			zMin: g,
			zMax: u,
			zTela: d.zTela
		}) : u, E = n.vista ?? null, w = n.tetos ? {
			tetoDeSegmentos: n.tetos.segmentos,
			tetoDeTiles: n.tetos.tiles
		} : {};
		let b = await of({
			...f,
			...w,
			z: x,
			regra: m,
			vista: E,
			aceitarCorte: !0,
			aoProgredir: i
		});
		if (b.recusa) return If(y);
		if (!d && _.zoomMenor && null !== p) {
			let t = u;
			for (; b.origem.cortou === Uh.TILES && t - 2 >= p;) {
				t -= 2;
				const e = await of({
					...f,
					...w,
					z: t,
					regra: m,
					vista: E,
					aceitarCorte: !0,
					aoProgredir: i
				});
				if (e.recusa || !e.origem.inteira || Mf(e.geometry) <= Mf(b.geometry)) break;
				b = e;
			}
		}
		return If(b);
	}
	const Lf = (Pf = {
		union: Vl,
		polygon: m,
		featureCollection: w
	}, (t) => {
		const e = Pf.union(Pf.featureCollection(t.map((t) => Pf.polygon(t))));
		return e ? "Polygon" === e.geometry.type ? [e.geometry.coordinates] : e.geometry.coordinates : [];
	});
	var Pf;
	const Of = /* @__PURE__ */ new Map(), Tf = /* @__PURE__ */ new Map();
	let Cf = 1;
	const Rf = /* @__PURE__ */ new Set();
	function Af(t) {
		if (!Of.has(t)) {
			const e = (e, n, r) => new Promise((i, o) => {
				const s = Cf++;
				Tf.set(s, {
					resolve: i,
					reject: o
				}), self.postMessage({
					tipo: "tile",
					pedido: s,
					fonte: t,
					z: e,
					x: n,
					y: r
				});
			});
			Of.set(t, function({ buscarBytes: t, teto: e = 60 }) {
				const n = /* @__PURE__ */ new Map(), r = (r, i, o) => {
					const s = `${r}/${i}/${o}`, a = n.get(s);
					if (a) return n.delete(s), n.set(s, a), a;
					const u = Promise.resolve().then(() => t(r, i, o)).then((t) => t && t.byteLength ? function(t) {
						const n = new $c(t instanceof Uint8Array ? t : new Uint8Array(t)), r = {};
						for (; n.p < n.fim;) {
							const t = n.varint();
							if (26 !== t) {
								n.pular(t);
								continue;
							}
							const e = th(n.bytes());
							e.length && (r[e.nome] = e);
						}
						return r;
					}(t) : null);
					for (n.set(s, u), u.catch(() => {
						n.get(s) === u && n.delete(s);
					}); n.size > e;) n.delete(n.keys().next().value);
					return u;
				};
				return r.esquecer = () => n.clear(), r.tamanho = () => n.size, r;
			}({
				buscarBytes: e,
				teto: 60
			}));
		}
		return Of.get(t);
	}
	self.onmessage = ({ data: t }) => {
		if ("tile" === t?.tipo) {
			const e = Tf.get(t.pedido);
			if (!e) return;
			Tf.delete(t.pedido), t.falhou ? e.reject(/* @__PURE__ */ new Error("tile não lido")) : e.resolve(t.bytes ?? null);
			return;
		}
		"cancelar" !== t?.tipo ? "extrair" === t?.tipo && async function({ job: t, pedidos: e }) {
			const n = [];
			for (let i = 0; i < e.length && !Rf.has(t); i++) {
				const r = 1 === e.length ? ({ segmentos: e }) => self.postMessage({
					tipo: "progresso",
					job: t,
					feitas: 0,
					total: 1,
					trechos: e
				}) : void 0;
				n.push(await Sf({
					lerTile: Af(e[i].fonte),
					unir: Lf,
					pedido: e[i],
					aoProgredir: r
				})), (i + 1) % 10 != 0 && i + 1 !== e.length || self.postMessage({
					tipo: "progresso",
					job: t,
					feitas: i + 1,
					total: e.length
				});
			}
			const r = Rf.delete(t);
			self.postMessage({
				tipo: "pronto",
				job: t,
				resultados: n,
				cancelado: r
			});
		}(t).catch((e) => {
			self.postMessage({
				tipo: "erro",
				job: t.job,
				mensagem: String(e?.message ?? e)
			});
		}) : Rf.add(t.job);
	};
})();
