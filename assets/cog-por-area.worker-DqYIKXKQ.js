(function() {
	var A = Object.create, I = Object.defineProperty, g = Object.getOwnPropertyDescriptor, B = Object.getOwnPropertyNames, C = Object.getPrototypeOf, i = Object.prototype.hasOwnProperty, Q = (A, I, g) => () => {
		if (g) throw g[0];
		try {
			return A && (I = A(A = 0)), I;
		} catch (B) {
			throw g = [B], B;
		}
	}, e = (A, I) => () => (I || (A((I = { exports: {} }).exports, I, I.exports), A = null), I.exports), t = (A, g) => {
		let B = {};
		for (var C in A) I(B, C, {
			get: A[C],
			enumerable: !0
		});
		return g || I(B, Symbol.toStringTag, { value: "Module" }), B;
	}, E = (Q, e, t) => (t = null != Q ? A(C(Q)) : {}, ((A, C, Q, e) => {
		if (C && "object" == typeof C || "function" == typeof C) for (var t, E = B(C), a = 0, s = E.length; a < s; a++) t = E[a], i.call(A, t) || void 0 === t || I(A, t, {
			get: ((A) => C[A]).bind(null, t),
			enumerable: !(e = g(C, t)) || e.enumerable
		});
		return A;
	})(!e && Q && Q.__esModule && i.call(Q, "default") ? t : I(t, "default", {
		value: Q,
		enumerable: !0
	}), Q));
	function a(A) {
		return (I, ...g) => o(A, I, g);
	}
	function s(A, I) {
		return a(D(A, I).get);
	}
	const { apply: o, construct: r, defineProperty: n, get: h, getOwnPropertyDescriptor: D, getPrototypeOf: w, has: l, ownKeys: c, set: y, setPrototypeOf: d } = Reflect, { EPSILON: f, MAX_SAFE_INTEGER: S, isFinite: G, isNaN: N } = Number, { iterator: u, species: F, toStringTag: k, for: R } = Symbol, U = Object, { create: L, defineProperty: Y, freeze: p, is: M } = U, m = U.prototype, K = (m.__lookupGetter__ && m.__lookupGetter__, U.hasOwn || m.hasOwnProperty, Array), J = (K.isArray, K.prototype), H = (J.join, J.push, J.toLocaleString, J[u]), b = a(H), { abs: q, trunc: x } = Math, T = ArrayBuffer, _ = (T.isView, T.prototype), O = (_.slice, s(_, "byteLength"), "undefined" != typeof SharedArrayBuffer ? SharedArrayBuffer : null), P = (O && s(O.prototype, "byteLength"), w(Uint8Array)), v = (P.from, P.prototype), Z = (v[u], v.keys, v.values, v.entries, v.set, v.reverse, v.fill, v.copyWithin, v.sort, v.slice, v.subarray, s(v, "buffer"), s(v, "byteOffset"), s(v, "length"), s(v, k), Uint8Array), V = Uint16Array, j = Uint32Array, z = Float32Array, W = w([][u]()), X = a(W.next), $ = a(function* () {}().next), AA = w(W), IA = DataView.prototype, gA = a(IA.getUint16), BA = (IA.setUint16, WeakSet.prototype), CA = (BA.add, BA.has, WeakMap), iA = CA.prototype, QA = a(iA.get), eA = (iA.has, a(iA.set)), tA = new CA(), EA = L(null, {
		next: { value: function() {
			const A = QA(tA, this);
			return X(A);
		} },
		[u]: { value: function() {
			return this;
		} }
	}), aA = new CA(), sA = L(AA, { next: {
		value: function() {
			const A = QA(aA, this);
			return $(A);
		},
		writable: !0,
		configurable: !0
	} });
	for (const yQ of c(W)) "next" !== yQ && Y(sA, yQ, D(W, yQ));
	const oA = new T(4), rA = new z(oA), nA = new j(oA), hA = new V(512), DA = new Z(512);
	for (let yQ = 0; yQ < 256; ++yQ) {
		const A = yQ - 127;
		A < -24 ? (hA[yQ] = 0, hA[256 | yQ] = 32768, DA[yQ] = 24, DA[256 | yQ] = 24) : A < -14 ? (hA[yQ] = 1024 >> -A - 14, hA[256 | yQ] = 1024 >> -A - 14 | 32768, DA[yQ] = -A - 1, DA[256 | yQ] = -A - 1) : A <= 15 ? (hA[yQ] = A + 15 << 10, hA[256 | yQ] = A + 15 << 10 | 32768, DA[yQ] = 13, DA[256 | yQ] = 13) : A < 128 ? (hA[yQ] = 31744, hA[256 | yQ] = 64512, DA[yQ] = 24, DA[256 | yQ] = 24) : (hA[yQ] = 31744, hA[256 | yQ] = 64512, DA[yQ] = 13, DA[256 | yQ] = 13);
	}
	const wA = new j(2048);
	for (let yQ = 1; yQ < 1024; ++yQ) {
		let A = yQ << 13, I = 0;
		for (; !(8388608 & A);) A <<= 1, I -= 8388608;
		A &= -8388609, I += 947912704, wA[yQ] = A | I;
	}
	for (let yQ = 1024; yQ < 2048; ++yQ) wA[yQ] = 939524096 + (yQ - 1024 << 13);
	const lA = new j(64);
	for (let yQ = 1; yQ < 31; ++yQ) lA[yQ] = yQ << 23;
	lA[31] = 1199570944, lA[32] = 2147483648;
	for (let yQ = 33; yQ < 63; ++yQ) lA[yQ] = 2147483648 + (yQ - 32 << 23);
	lA[63] = 3347054592;
	const cA = new V(64);
	for (let yQ = 1; yQ < 64; ++yQ) 32 !== yQ && (cA[yQ] = 1024);
	function yA(A, I, ...g) {
		return function(A) {
			const I = A >> 10;
			return nA[0] = wA[cA[I] + (1023 & A)] + lA[I], rA[0];
		}(gA(A, I, ...function(A) {
			if (A[u] === H && W.next === X) return A;
			const I = L(EA);
			return eA(tA, I, b(A)), I;
		}(g)));
	}
	function dA(A, I, g) {
		const B = g && g.debug || !1;
		B && console.log("[xml-utils] getting " + I + " in " + A);
		const C = "object" == typeof A ? A.outer : A, i = C.slice(0, C.indexOf(">") + 1), Q = ["\"", "'"];
		for (let e = 0; e < Q.length; e++) {
			const A = Q[e], g = I + "\\=" + A + "([^" + A + "]*)" + A;
			B && console.log("[xml-utils] pattern:", g);
			const C = new RegExp(g).exec(i);
			if (B && console.log("[xml-utils] match:", C), C) return C[1];
		}
	}
	function fA(A, I, g) {
		const B = new RegExp(I).exec(A.slice(g));
		return B ? g + B.index + B[0].length - 1 : -1;
	}
	function SA(A, I) {
		const g = new RegExp(I, "g"), B = A.match(g);
		return B ? B.length : 0;
	}
	function GA(A, I, g) {
		const B = g && g.debug || !1, C = !(g && !1 === typeof g.nested), i = g && g.startIndex || 0;
		B && console.log("[xml-utils] starting findTagByName with", I, " and ", g);
		const Q = function(A, I, g) {
			const B = new RegExp(I).exec(A.slice(g));
			return B ? g + B.index : -1;
		}(A, `<${I}[ \n>/]`, i);
		if (B && console.log("[xml-utils] start:", Q), -1 === Q) return;
		const e = A.slice(Q + I.length);
		let t = fA(e, "^[^<]*[ /]>", 0);
		const E = -1 !== t && "/" === e[t - 1];
		if (B && console.log("[xml-utils] selfClosing:", E), !1 === E) if (C) {
			let A = 0, g = 1, B = 0;
			for (; -1 !== (t = fA(e, "[ /]" + I + ">", A));) {
				const C = e.substring(A, t + 1);
				if (g += SA(C, "<" + I + "[ \n	>]"), B += SA(C, "</" + I + ">"), B >= g) break;
				A = t;
			}
		} else t = fA(e, "[ /]" + I + ">", 0);
		const a = Q + I.length + t + 1;
		if (B && console.log("[xml-utils] end:", a), -1 === a) return;
		const s = A.slice(Q, a);
		let o;
		return o = E ? null : s.slice(s.indexOf(">") + 1, s.lastIndexOf("<")), {
			inner: o,
			outer: s,
			start: Q,
			end: a
		};
	}
	function NA(A) {
		const I = RA[A];
		if (void 0 === I) throw new RangeError(`Invalid field type: ${A}`);
		return I;
	}
	function uA(A, I, g, B = !1, C = !1) {
		LA[I] = A, YA[A] = {
			tag: A,
			name: I,
			type: "string" == typeof g ? kA[g] : g,
			isArray: B,
			eager: C
		};
	}
	function FA(A) {
		return "number" == typeof A ? A : LA[A];
	}
	var kA, RA, UA, LA, YA, pA, MA, mA, KA, JA, HA, bA = Q(() => {
		kA = {
			BYTE: 1,
			ASCII: 2,
			SHORT: 3,
			LONG: 4,
			RATIONAL: 5,
			SBYTE: 6,
			UNDEFINED: 7,
			SSHORT: 8,
			SLONG: 9,
			SRATIONAL: 10,
			FLOAT: 11,
			DOUBLE: 12,
			IFD: 13,
			LONG8: 16,
			SLONG8: 17,
			IFD8: 18
		}, RA = {
			[kA.BYTE]: 1,
			[kA.ASCII]: 1,
			[kA.SBYTE]: 1,
			[kA.UNDEFINED]: 1,
			[kA.SHORT]: 2,
			[kA.SSHORT]: 2,
			[kA.LONG]: 4,
			[kA.SLONG]: 4,
			[kA.FLOAT]: 4,
			[kA.IFD]: 4,
			[kA.RATIONAL]: 8,
			[kA.SRATIONAL]: 8,
			[kA.DOUBLE]: 8,
			[kA.LONG8]: 8,
			[kA.SLONG8]: 8,
			[kA.IFD8]: 8
		}, UA = {
			NewSubfileType: {
				tag: 254,
				type: kA.LONG,
				eager: !0
			},
			SubfileType: {
				tag: 255,
				type: kA.SHORT,
				eager: !0
			},
			ImageWidth: {
				tag: 256,
				type: kA.SHORT,
				eager: !0
			},
			ImageLength: {
				tag: 257,
				type: kA.SHORT,
				eager: !0
			},
			BitsPerSample: {
				tag: 258,
				type: kA.SHORT,
				isArray: !0,
				eager: !0
			},
			Compression: {
				tag: 259,
				type: kA.SHORT,
				eager: !0
			},
			PhotometricInterpretation: {
				tag: 262,
				type: kA.SHORT,
				eager: !0
			},
			Threshholding: {
				tag: 263,
				type: kA.SHORT
			},
			CellWidth: {
				tag: 264,
				type: kA.SHORT
			},
			CellLength: {
				tag: 265,
				type: kA.SHORT
			},
			FillOrder: {
				tag: 266,
				type: kA.SHORT
			},
			DocumentName: {
				tag: 269,
				type: kA.ASCII
			},
			ImageDescription: {
				tag: 270,
				type: kA.ASCII
			},
			Make: {
				tag: 271,
				type: kA.ASCII
			},
			Model: {
				tag: 272,
				type: kA.ASCII
			},
			StripOffsets: {
				tag: 273,
				type: kA.SHORT,
				isArray: !0
			},
			Orientation: {
				tag: 274,
				type: kA.SHORT
			},
			SamplesPerPixel: {
				tag: 277,
				type: kA.SHORT,
				eager: !0
			},
			RowsPerStrip: {
				tag: 278,
				type: kA.SHORT,
				eager: !0
			},
			StripByteCounts: {
				tag: 279,
				type: kA.LONG,
				isArray: !0
			},
			MinSampleValue: {
				tag: 280,
				type: kA.SHORT,
				isArray: !0
			},
			MaxSampleValue: {
				tag: 281,
				type: kA.SHORT,
				isArray: !0
			},
			XResolution: {
				tag: 282,
				type: kA.RATIONAL
			},
			YResolution: {
				tag: 283,
				type: kA.RATIONAL
			},
			PlanarConfiguration: {
				tag: 284,
				type: kA.SHORT,
				eager: !0
			},
			PageName: {
				tag: 285,
				type: kA.ASCII
			},
			XPosition: {
				tag: 286,
				type: kA.RATIONAL
			},
			YPosition: {
				tag: 287,
				type: kA.RATIONAL
			},
			FreeOffsets: {
				tag: 288,
				type: kA.LONG
			},
			FreeByteCounts: {
				tag: 289,
				type: kA.LONG
			},
			GrayResponseUnit: {
				tag: 290,
				type: kA.SHORT
			},
			GrayResponseCurve: {
				tag: 291,
				type: kA.SHORT,
				isArray: !0
			},
			T4Options: {
				tag: 292,
				type: kA.LONG
			},
			T6Options: {
				tag: 293,
				type: kA.LONG
			},
			ResolutionUnit: {
				tag: 296,
				type: kA.SHORT
			},
			PageNumber: {
				tag: 297,
				type: kA.SHORT,
				isArray: !0
			},
			TransferFunction: {
				tag: 301,
				type: kA.SHORT,
				isArray: !0
			},
			Software: {
				tag: 305,
				type: kA.ASCII
			},
			DateTime: {
				tag: 306,
				type: kA.ASCII
			},
			Artist: {
				tag: 315,
				type: kA.ASCII
			},
			HostComputer: {
				tag: 316,
				type: kA.ASCII
			},
			Predictor: {
				tag: 317,
				type: kA.SHORT
			},
			WhitePoint: {
				tag: 318,
				type: kA.RATIONAL,
				isArray: !0
			},
			PrimaryChromaticities: {
				tag: 319,
				type: kA.RATIONAL,
				isArray: !0
			},
			ColorMap: {
				tag: 320,
				type: kA.SHORT,
				isArray: !0
			},
			HalftoneHints: {
				tag: 321,
				type: kA.SHORT,
				isArray: !0
			},
			TileWidth: {
				tag: 322,
				type: kA.SHORT,
				eager: !0
			},
			TileLength: {
				tag: 323,
				type: kA.SHORT,
				eager: !0
			},
			TileOffsets: {
				tag: 324,
				type: kA.LONG,
				isArray: !0
			},
			TileByteCounts: {
				tag: 325,
				type: kA.SHORT,
				isArray: !0
			},
			InkSet: {
				tag: 332,
				type: kA.SHORT
			},
			InkNames: {
				tag: 333,
				type: kA.ASCII
			},
			NumberOfInks: {
				tag: 334,
				type: kA.SHORT
			},
			DotRange: {
				tag: 336,
				type: kA.BYTE,
				isArray: !0
			},
			TargetPrinter: {
				tag: 337,
				type: kA.ASCII
			},
			ExtraSamples: {
				tag: 338,
				type: kA.BYTE,
				isArray: !0,
				eager: !0
			},
			SampleFormat: {
				tag: 339,
				type: kA.SHORT,
				isArray: !0,
				eager: !0
			},
			SMinSampleValue: {
				tag: 340,
				isArray: !0
			},
			SMaxSampleValue: {
				tag: 341,
				isArray: !0
			},
			TransferRange: {
				tag: 342,
				type: kA.SHORT,
				isArray: !0
			},
			JPEGProc: {
				tag: 512,
				type: kA.SHORT
			},
			JPEGInterchangeFormat: {
				tag: 513,
				type: kA.LONG
			},
			JPEGInterchangeFormatLngth: {
				tag: 514,
				type: kA.LONG
			},
			JPEGRestartInterval: {
				tag: 515,
				type: kA.SHORT
			},
			JPEGLosslessPredictors: {
				tag: 517,
				type: kA.SHORT,
				isArray: !0
			},
			JPEGPointTransforms: {
				tag: 518,
				type: kA.SHORT,
				isArray: !0
			},
			JPEGQTables: {
				tag: 519,
				type: kA.LONG,
				isArray: !0
			},
			JPEGDCTables: {
				tag: 520,
				type: kA.LONG,
				isArray: !0
			},
			JPEGACTables: {
				tag: 521,
				type: kA.LONG,
				isArray: !0
			},
			YCbCrCoefficients: {
				tag: 529,
				type: kA.RATIONAL,
				isArray: !0
			},
			YCbCrSubSampling: {
				tag: 530,
				type: kA.SHORT,
				isArray: !0
			},
			YCbCrPositioning: {
				tag: 531,
				type: kA.SHORT
			},
			ReferenceBlackWhite: {
				tag: 532,
				type: kA.LONG,
				isArray: !0
			},
			Copyright: {
				tag: 33432,
				type: kA.ASCII
			},
			BadFaxLines: { tag: 326 },
			CleanFaxData: { tag: 327 },
			ClipPath: { tag: 343 },
			ConsecutiveBadFaxLines: { tag: 328 },
			Decode: { tag: 433 },
			DefaultImageColor: { tag: 434 },
			Indexed: { tag: 346 },
			JPEGTables: {
				tag: 347,
				isArray: !0,
				eager: !0
			},
			StripRowCounts: {
				tag: 559,
				isArray: !0
			},
			SubIFDs: {
				tag: 330,
				isArray: !0
			},
			XClipPathUnits: { tag: 344 },
			YClipPathUnits: { tag: 345 },
			ApertureValue: { tag: 37378 },
			ColorSpace: { tag: 40961 },
			DateTimeDigitized: { tag: 36868 },
			DateTimeOriginal: { tag: 36867 },
			ExifIFD: {
				tag: 34665,
				name: "Exif IFD",
				type: kA.LONG
			},
			ExifVersion: { tag: 36864 },
			ExposureTime: { tag: 33434 },
			FileSource: { tag: 41728 },
			Flash: { tag: 37385 },
			FlashpixVersion: { tag: 40960 },
			FNumber: { tag: 33437 },
			ImageUniqueID: { tag: 42016 },
			LightSource: { tag: 37384 },
			MakerNote: { tag: 37500 },
			ShutterSpeedValue: { tag: 37377 },
			UserComment: { tag: 37510 },
			IPTC: { tag: 33723 },
			CZ_LSMINFO: { tag: 34412 },
			ICCProfile: {
				tag: 34675,
				name: "ICC Profile"
			},
			XMP: { tag: 700 },
			GDAL_METADATA: { tag: 42112 },
			GDAL_NODATA: {
				tag: 42113,
				type: kA.ASCII,
				eager: !0
			},
			Photoshop: { tag: 34377 },
			ModelPixelScale: {
				tag: 33550,
				type: kA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTiepoint: {
				tag: 33922,
				type: kA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			ModelTransformation: {
				tag: 34264,
				type: kA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoKeyDirectory: {
				tag: 34735,
				type: kA.SHORT,
				isArray: !0,
				eager: !0
			},
			GeoDoubleParams: {
				tag: 34736,
				type: kA.DOUBLE,
				isArray: !0,
				eager: !0
			},
			GeoAsciiParams: {
				tag: 34737,
				type: kA.ASCII,
				eager: !0
			},
			LercParameters: {
				tag: 50674,
				eager: !0
			}
		}, LA = {}, YA = {};
		for (const [A, I] of Object.entries(UA)) {
			const g = I;
			uA(g.tag, g.name || A, g.type, g.isArray, g.eager);
		}
		pA = {
			WhiteIsZero: 0,
			BlackIsZero: 1,
			RGB: 2,
			Palette: 3,
			TransparencyMask: 4,
			CMYK: 5,
			YCbCr: 6,
			CIELab: 8,
			ICCLab: 9
		}, MA = {
			Unspecified: 0,
			Assocalpha: 1,
			Unassalpha: 2
		}, mA = {
			Version: 0,
			AddCompression: 1
		}, KA = {
			None: 0,
			Deflate: 1,
			Zstandard: 2
		}, JA = {
			1024: "GTModelTypeGeoKey",
			1025: "GTRasterTypeGeoKey",
			1026: "GTCitationGeoKey",
			2048: "GeographicTypeGeoKey",
			2049: "GeogCitationGeoKey",
			2050: "GeogGeodeticDatumGeoKey",
			2051: "GeogPrimeMeridianGeoKey",
			2052: "GeogLinearUnitsGeoKey",
			2053: "GeogLinearUnitSizeGeoKey",
			2054: "GeogAngularUnitsGeoKey",
			2055: "GeogAngularUnitSizeGeoKey",
			2056: "GeogEllipsoidGeoKey",
			2057: "GeogSemiMajorAxisGeoKey",
			2058: "GeogSemiMinorAxisGeoKey",
			2059: "GeogInvFlatteningGeoKey",
			2060: "GeogAzimuthUnitsGeoKey",
			2061: "GeogPrimeMeridianLongGeoKey",
			2062: "GeogTOWGS84GeoKey",
			3072: "ProjectedCSTypeGeoKey",
			3073: "PCSCitationGeoKey",
			3074: "ProjectionGeoKey",
			3075: "ProjCoordTransGeoKey",
			3076: "ProjLinearUnitsGeoKey",
			3077: "ProjLinearUnitSizeGeoKey",
			3078: "ProjStdParallel1GeoKey",
			3079: "ProjStdParallel2GeoKey",
			3080: "ProjNatOriginLongGeoKey",
			3081: "ProjNatOriginLatGeoKey",
			3082: "ProjFalseEastingGeoKey",
			3083: "ProjFalseNorthingGeoKey",
			3084: "ProjFalseOriginLongGeoKey",
			3085: "ProjFalseOriginLatGeoKey",
			3086: "ProjFalseOriginEastingGeoKey",
			3087: "ProjFalseOriginNorthingGeoKey",
			3088: "ProjCenterLongGeoKey",
			3089: "ProjCenterLatGeoKey",
			3090: "ProjCenterEastingGeoKey",
			3091: "ProjCenterNorthingGeoKey",
			3092: "ProjScaleAtNatOriginGeoKey",
			3093: "ProjScaleAtCenterGeoKey",
			3094: "ProjAzimuthAngleGeoKey",
			3095: "ProjStraightVertPoleLongGeoKey",
			3096: "ProjRectifiedGridAngleGeoKey",
			4096: "VerticalCSTypeGeoKey",
			4097: "VerticalCitationGeoKey",
			4098: "VerticalDatumGeoKey",
			4099: "VerticalUnitsGeoKey"
		}, HA = {};
		for (const [A, I] of Object.entries(JA)) HA[I] = parseInt(A, 10);
	});
	function qA(A, I) {
		let g = A.length - I, B = 0;
		do {
			for (let g = I; g > 0; g--) A[B + I] += A[B], B++;
			g -= I;
		} while (g > 0);
	}
	function xA(A, I, g) {
		let B = 0, C = A.length;
		const i = C / g;
		for (; C > I;) {
			for (let g = I; g > 0; --g) A[B + I] += A[B], ++B;
			C -= I;
		}
		const Q = A.slice();
		for (let e = 0; e < i; ++e) for (let I = 0; I < g; ++I) A[g * e + I] = Q[(g - I - 1) * i + e];
	}
	var TA, _A, OA, PA, vA, ZA, VA, jA = Q(() => {}), zA = Q(() => {
		jA(), TA = class {
			constructor(A) {
				this.parameters = A;
			}
			decodeBlock(A) {
				throw new Error("decodeBlock not implemented");
			}
			async decode(A) {
				const I = await this.decodeBlock(A), { tileWidth: g, tileHeight: B, predictor: C, bitsPerSample: i, planarConfiguration: Q } = this.parameters;
				return 1 !== C ? function(A, I, g, B, C, i) {
					if (!I || 1 === I) return A;
					for (let t = 0; t < C.length; ++t) {
						if (C[t] % 8 != 0) throw new Error("When decoding with predictor, only multiple of 8 bits are supported.");
						if (C[t] !== C[0]) throw new Error("When decoding with predictor, all samples must have the same size.");
					}
					const Q = C[0] / 8, e = 2 === i ? 1 : C.length;
					for (let t = 0; t < B && !(t * e * g * Q >= A.byteLength); ++t) {
						let B;
						if (2 === I) {
							switch (C[0]) {
								case 8:
									B = new Uint8Array(A, t * e * g * Q, e * g * Q);
									break;
								case 16:
									B = new Uint16Array(A, t * e * g * Q, e * g * Q / 2);
									break;
								case 32:
									B = new Uint32Array(A, t * e * g * Q, e * g * Q / 4);
									break;
								default: throw new Error(`Predictor 2 not allowed with ${C[0]} bits per sample.`);
							}
							qA(B, e);
						} else 3 === I && (B = new Uint8Array(A, t * e * g * Q, e * g * Q), xA(B, e, Q));
					}
					return A;
				}(I, C, g, B, Array.isArray(i) || ArrayBuffer.isView(i) ? Array.from(i) : [i], Q) : I;
			}
		};
	}), WA = t({ default: () => _A }), XA = Q(() => {
		zA(), _A = class extends TA {
			decodeBlock(A) {
				return A;
			}
		};
	}), $A = t({ default: () => VA });
	function AI(A, I) {
		for (let g = I.length - 1; g >= 0; g--) A.push(I[g]);
		return A;
	}
	var II, gI, BI, CI, iI, QI, eI, tI, EI, aI, sI, oI = Q(() => {
		zA(), OA = 9, PA = 256, vA = 257, ZA = 12, VA = class extends TA {
			decodeBlock(A) {
				return function(A) {
					const I = /* @__PURE__ */ new Uint16Array(4093), g = /* @__PURE__ */ new Uint8Array(4093);
					for (let n = 0; n <= 257; n++) I[n] = 4096, g[n] = n;
					let B = 258, C = OA, i = 0;
					function Q() {
						B = 258, C = OA;
					}
					function e(A) {
						const I = function(A, I, g) {
							const B = I % 8, C = Math.floor(I / 8), i = 8 - B, Q = I + g - 8 * (C + 1);
							let e = 8 * (C + 2) - (I + g);
							const t = 8 * (C + 2) - I;
							if (e = Math.max(0, e), C >= A.length) return console.warn("ran off the end of the buffer before finding EOI_CODE (end on input code)"), vA;
							let E = A[C] & 2 ** (8 - B) - 1;
							E <<= g - i;
							let a = E;
							if (C + 1 < A.length) {
								let I = A[C + 1] >>> e;
								I <<= Math.max(0, g - t), a += I;
							}
							if (Q > 8 && C + 2 < A.length) {
								const B = 8 * (C + 3) - (I + g);
								a += A[C + 2] >>> B;
							}
							return a;
						}(A, i, C);
						return i += C, I;
					}
					function t(A, C) {
						return g[B] = C, I[B] = A, B++, B - 1;
					}
					function E(A) {
						const B = [];
						for (let C = A; 4096 !== C; C = I[C]) B.push(g[C]);
						return B;
					}
					const a = [];
					Q();
					const s = new Uint8Array(A);
					let o, r = e(s);
					for (; r !== vA;) {
						if (r === PA) {
							for (Q(), r = e(s); r === PA;) r = e(s);
							if (r === vA) break;
							if (r > PA) throw new Error(`corrupted code at scanline ${r}`);
							AI(a, E(r)), o = r;
						} else if (r < B) {
							const A = E(r);
							AI(a, A), void 0 !== o && t(o, A[A.length - 1]), o = r;
						} else {
							if (void 0 === o) throw new Error(`Invalid LZW code: ${r} with no previous code`);
							const A = E(o);
							if (!A) throw new Error(`Bogus entry. Not in dictionary, ${o} / ${B}, position: ${i}`);
							AI(a, A), a.push(A[A.length - 1]), t(o, A[A.length - 1]), o = r;
						}
						B + 1 >= 2 ** C && (C === ZA ? o = void 0 : C++), r = e(s);
					}
					return new Uint8Array(a);
				}(A).buffer;
			}
		};
	}), rI = t({ default: () => sI });
	function nI(A, I) {
		let g = 0;
		const B = [];
		let C = 16;
		for (; C > 0 && !A[C - 1];) --C;
		B.push({
			children: [],
			index: 0
		});
		let i, Q = B[0];
		for (let e = 0; e < C; e++) {
			for (let C = 0; C < A[e]; C++) {
				if (Q = B.pop(), !Q) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (Q.children[Q.index] = I[g]; Q.index > 0;) if (Q = B.pop(), !Q) throw new Error("buildHuffmanTable: codeLength mismatch");
				for (Q.index++, B.push(Q); B.length <= e;) B.push(i = {
					children: [],
					index: 0
				}), Q.children[Q.index] = i.children, Q = i;
				g++;
			}
			e + 1 < C && (B.push(i = {
				children: [],
				index: 0
			}), Q.children[Q.index] = i.children, Q = i);
		}
		return B[0].children;
	}
	function hI(A, I, g, B, C, i, Q, e, t) {
		const { mcusPerLine: E, progressive: a } = g;
		if (B.length > 1 && (void 0 === E || void 0 === g.mcusPerColumn)) throw new Error("Missing MCU dimensions");
		if (1 === B.length && (void 0 === B[0].blocksPerLine || void 0 === B[0].blocksPerColumn)) throw new Error("Missing block dimensions");
		const s = I;
		let o = I, r = 0, n = 0;
		function h() {
			if (n > 0) return n--, r >> n & 1;
			if (r = A[o++], 255 === r) {
				const I = A[o++];
				if (I) throw new Error(`unexpected marker: ${(r << 8 | I).toString(16)}`);
			}
			return n = 7, r >>> 7;
		}
		function D(A) {
			if (!A) throw new Error("Huffman table not found");
			let I, g = A;
			for (; null !== (I = h());) {
				const A = g[I];
				if ("number" == typeof A) return A;
				if ("object" != typeof A) throw new Error("invalid huffman sequence");
				g = A;
			}
			return null;
		}
		function w(A) {
			let I = A, g = 0;
			for (; I > 0;) {
				const A = h();
				if (null === A) return;
				g = g << 1 | A, --I;
			}
			return g;
		}
		function l(A) {
			const I = w(A);
			if (void 0 !== I) return I >= 1 << A - 1 ? I : I + (-1 << A) + 1;
		}
		let c, y = 0, d = 0;
		function f(A, I, g, B, C) {
			const i = g % E, Q = (g / E | 0) * A.v + B, e = i * A.h + C;
			if (!A.blocks) throw new Error("Missing blocks");
			I(A, A.blocks[Q][e]);
		}
		function S(A, I, g) {
			const B = g / A.blocksPerLine | 0, C = g % A.blocksPerLine;
			if (!A.blocks) throw new Error("Missing blocks");
			I(A, A.blocks[B][C]);
		}
		const G = B.length;
		let N, u, F, k, R, U;
		U = a ? 0 === i ? 0 === e ? function(A, I) {
			const g = D(A.huffmanTableDC);
			if (null === g) throw new Error("Huffman error");
			const B = l(g);
			if (void 0 === B) throw new Error("Unexpected end of data in DC coefficient decoding");
			const C = 0 === g ? 0 : B << t;
			void 0 === A.pred && (A.pred = 0), A.pred += C, I[0] = A.pred;
		} : function(A, I) {
			const g = h();
			if (null === g) throw new Error("Unexpected end of data in DC coefficient decoding");
			I[0] |= g << t;
		} : 0 === e ? function(A, I) {
			if (y > 0) return void y--;
			let g = i;
			const B = Q;
			for (; g <= B;) {
				const B = D(A.huffmanTableAC);
				if (null === B) throw new Error("Unexpected end of data in AC coefficient decoding");
				const C = 15 & B, i = B >> 4;
				if (0 === C) {
					if (i < 15) {
						const A = w(i);
						if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						y = A + (1 << i) - 1;
						break;
					}
					g += 16;
				} else {
					g += i;
					const A = II[g], B = l(C);
					if (void 0 === B) throw new Error("Unexpected end of data in AC coefficient decoding");
					I[A] = B * (1 << t), g++;
				}
			}
		} : function(A, I) {
			let g = i;
			const B = Q;
			let C = 0;
			for (; g <= B;) {
				const B = II[g], i = I[B] < 0 ? -1 : 1;
				switch (d) {
					case 0: {
						const I = D(A.huffmanTableAC);
						if (null === I) throw new Error("Unexpected end of data in AC coefficient decoding");
						const g = 15 & I;
						if (C = I >> 4, 0 === g) if (C < 15) {
							const A = w(C);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							y = A + (1 << C), d = 4;
						} else C = 16, d = 1;
						else {
							if (1 !== g) throw new Error("invalid ACn encoding");
							const A = l(g);
							if (void 0 === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							c = A, d = C ? 2 : 3;
						}
						continue;
					}
					case 1:
					case 2:
						if (I[B]) {
							const A = h();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							I[B] += (A << t) * i;
						} else C--, 0 === C && (d = 2 === d ? 3 : 0);
						break;
					case 3:
						if (I[B]) {
							const A = h();
							if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
							I[B] += (A << t) * i;
						} else I[B] = c << t, d = 0;
						break;
					case 4: if (I[B]) {
						const A = h();
						if (null === A) throw new Error("Unexpected end of data in AC coefficient decoding");
						I[B] += (A << t) * i;
					}
				}
				g++;
			}
			4 === d && (y--, 0 === y && (d = 0));
		} : function(A, I) {
			const g = D(A.huffmanTableDC);
			if (null === g) throw new Error("Huffman error");
			const B = 0 === g ? 0 : l(g);
			if (void 0 === B) throw new Error("Unexpected end of stream");
			void 0 === A.pred && (A.pred = 0), A.pred += B, I[0] = A.pred;
			let C = 1;
			for (; C < 64;) {
				const g = D(A.huffmanTableAC);
				if (null === g) throw new Error("Unexpected end of data in AC coefficient decoding");
				const B = 15 & g, i = g >> 4;
				if (0 === B) {
					if (i < 15) break;
					C += 16;
				} else {
					C += i;
					const A = II[C], g = l(B);
					if (void 0 === g) throw new Error("Unexpected end of stream");
					I[A] = g, C++;
				}
			}
		};
		let L, Y, p = 0;
		Y = 1 === G ? B[0].blocksPerLine * B[0].blocksPerColumn : E * g.mcusPerColumn;
		const M = C || Y;
		for (; p < Y;) {
			for (u = 0; u < G; u++) B[u].pred = 0;
			if (y = 0, 1 === G) for (N = B[0], R = 0; R < M; R++) S(N, U, p), p++;
			else for (R = 0; R < M; R++) {
				for (u = 0; u < G; u++) {
					N = B[u];
					const { h: A, v: I } = N;
					for (F = 0; F < I; F++) for (k = 0; k < A; k++) f(N, U, p, F, k);
				}
				if (p++, p === Y) break;
			}
			if (n = 0, L = A[o] << 8 | A[o + 1], L < 65280) throw new Error("marker was not found");
			if (!(L >= 65488 && L <= 65495)) break;
			o += 2;
		}
		return o - s;
	}
	function DI(A) {
		const I = [], { blocksPerLine: g, blocksPerColumn: B } = A;
		if (!g || !B || !A.blocks) throw new Error("Missing component data");
		const C = g << 3, i = /* @__PURE__ */ new Int32Array(64), Q = /* @__PURE__ */ new Uint8Array(64);
		function e(I, g, B) {
			const C = A.quantizationTable;
			if (!C) throw new Error("No quantization table found");
			let i, Q, e, t, E, a, s, o, r;
			const n = B;
			let h = 0;
			for (; h < 64; h++) n[h] = I[h] * C[h];
			for (h = 0; h < 8; ++h) {
				const A = 8 * h;
				0 !== n[1 + A] || 0 !== n[2 + A] || 0 !== n[3 + A] || 0 !== n[4 + A] || 0 !== n[5 + A] || 0 !== n[6 + A] || 0 !== n[7 + A] ? (i = tI * n[0 + A] + 128 >> 8, Q = tI * n[4 + A] + 128 >> 8, e = n[2 + A], t = n[6 + A], E = EI * (n[1 + A] - n[7 + A]) + 128 >> 8, o = EI * (n[1 + A] + n[7 + A]) + 128 >> 8, a = n[3 + A] << 4, s = n[5 + A] << 4, r = i - Q + 1 >> 1, i = i + Q + 1 >> 1, Q = r, r = e * eI + t * QI + 128 >> 8, e = e * QI - t * eI + 128 >> 8, t = r, r = E - s + 1 >> 1, E = E + s + 1 >> 1, s = r, r = o + a + 1 >> 1, a = o - a + 1 >> 1, o = r, r = i - t + 1 >> 1, i = i + t + 1 >> 1, t = r, r = Q - e + 1 >> 1, Q = Q + e + 1 >> 1, e = r, r = E * iI + o * CI + 2048 >> 12, E = E * CI - o * iI + 2048 >> 12, o = r, r = a * BI + s * gI + 2048 >> 12, a = a * gI - s * BI + 2048 >> 12, s = r, n[0 + A] = i + o, n[7 + A] = i - o, n[1 + A] = Q + s, n[6 + A] = Q - s, n[2 + A] = e + a, n[5 + A] = e - a, n[3 + A] = t + E, n[4 + A] = t - E) : (r = tI * n[0 + A] + 512 >> 10, n[0 + A] = r, n[1 + A] = r, n[2 + A] = r, n[3 + A] = r, n[4 + A] = r, n[5 + A] = r, n[6 + A] = r, n[7 + A] = r);
			}
			for (h = 0; h < 8; ++h) {
				const A = h;
				0 !== n[8 + A] || 0 !== n[16 + A] || 0 !== n[24 + A] || 0 !== n[32 + A] || 0 !== n[40 + A] || 0 !== n[48 + A] || 0 !== n[56 + A] ? (i = tI * n[0 + A] + 2048 >> 12, Q = tI * n[32 + A] + 2048 >> 12, e = n[16 + A], t = n[48 + A], E = EI * (n[8 + A] - n[56 + A]) + 2048 >> 12, o = EI * (n[8 + A] + n[56 + A]) + 2048 >> 12, a = n[24 + A], s = n[40 + A], r = i - Q + 1 >> 1, i = i + Q + 1 >> 1, Q = r, r = e * eI + t * QI + 2048 >> 12, e = e * QI - t * eI + 2048 >> 12, t = r, r = E - s + 1 >> 1, E = E + s + 1 >> 1, s = r, r = o + a + 1 >> 1, a = o - a + 1 >> 1, o = r, r = i - t + 1 >> 1, i = i + t + 1 >> 1, t = r, r = Q - e + 1 >> 1, Q = Q + e + 1 >> 1, e = r, r = E * iI + o * CI + 2048 >> 12, E = E * CI - o * iI + 2048 >> 12, o = r, r = a * BI + s * gI + 2048 >> 12, a = a * gI - s * BI + 2048 >> 12, s = r, n[0 + A] = i + o, n[56 + A] = i - o, n[8 + A] = Q + s, n[48 + A] = Q - s, n[16 + A] = e + a, n[40 + A] = e - a, n[24 + A] = t + E, n[32 + A] = t - E) : (r = tI * B[h + 0] + 8192 >> 14, n[0 + A] = r, n[8 + A] = r, n[16 + A] = r, n[24 + A] = r, n[32 + A] = r, n[40 + A] = r, n[48 + A] = r, n[56 + A] = r);
			}
			for (h = 0; h < 64; ++h) {
				const A = 128 + (n[h] + 8 >> 4);
				g[h] = A < 0 ? 0 : A > 255 ? 255 : A;
			}
		}
		for (let t = 0; t < B; t++) {
			const B = t << 3;
			for (let A = 0; A < 8; A++) I.push(new Uint8Array(C));
			for (let C = 0; C < g; C++) {
				e(A.blocks[t][C], Q, i);
				let g = 0;
				const E = C << 3;
				for (let A = 0; A < 8; A++) {
					const C = I[B + A];
					for (let A = 0; A < 8; A++) C[E + A] = Q[g++];
				}
			}
		}
		return I;
	}
	var wI, lI, cI, yI, dI, fI, SI, GI, NI, uI, FI, kI, RI, UI, LI, YI, pI, MI, mI, KI, JI, HI, bI, qI, xI, TI, _I, OI, PI, vI, ZI, VI, jI, zI, WI, XI, $I, Ag, Ig, gg, Bg, Cg, ig, Qg, eg, tg, Eg, ag, sg, og, rg, ng, hg, Dg, wg, lg, cg, yg, dg, fg, Sg, Gg, Ng, ug, Fg, kg, Rg, Ug, Lg, Yg, pg, Mg, mg, Kg, Jg, Hg, bg, qg, xg, Tg, _g, Og, Pg, vg, Zg, Vg, jg, zg, Wg, Xg, $g, AB, IB, gB, BB, CB, iB, QB, eB, tB, EB, aB, sB, oB, rB, nB, hB, DB, wB, lB, cB, yB, dB, fB, SB, GB, NB, uB, FB, kB, RB, UB, LB, YB, pB, MB, mB, KB, JB, HB, bB, qB, xB, TB, _B, OB, PB, vB, ZB, VB, jB, zB, WB, XB, $B, AC, IC, gC, BC, CC, iC, QC, eC, tC, EC, aC, sC, oC, rC, nC, hC, DC, wC, lC, cC, yC, dC, fC, SC, GC, NC, uC, FC, kC, RC, UC, LC, YC = Q(() => {
		zA(), II = new Int32Array([
			0,
			1,
			8,
			16,
			9,
			2,
			3,
			10,
			17,
			24,
			32,
			25,
			18,
			11,
			4,
			5,
			12,
			19,
			26,
			33,
			40,
			48,
			41,
			34,
			27,
			20,
			13,
			6,
			7,
			14,
			21,
			28,
			35,
			42,
			49,
			56,
			57,
			50,
			43,
			36,
			29,
			22,
			15,
			23,
			30,
			37,
			44,
			51,
			58,
			59,
			52,
			45,
			38,
			31,
			39,
			46,
			53,
			60,
			61,
			54,
			47,
			55,
			62,
			63
		]), gI = 4017, BI = 799, CI = 3406, iI = 2276, QI = 1567, eI = 3784, tI = 5793, EI = 2896, aI = class {
			constructor() {
				this.jfif = null, this.adobe = null, this.resetInterval = 0, this.quantizationTables = [], this.huffmanTablesAC = [], this.huffmanTablesDC = [], this.frames = [];
			}
			resetFrames() {
				this.frames = [];
			}
			parse(A) {
				let I = 0;
				function g() {
					const g = A[I] << 8 | A[I + 1];
					return I += 2, g;
				}
				function B() {
					const B = g(), C = A.subarray(I, I + B - 2);
					return I += C.length, C;
				}
				function C(A) {
					let I, g, B = 0, C = 0;
					for (g in A.components) A.components.hasOwnProperty(g) && (I = A.components[g], B < I.h && (B = I.h), C < I.v && (C = I.v));
					const i = Math.ceil(A.samplesPerLine / 8 / B), Q = Math.ceil(A.scanLines / 8 / C);
					for (g in A.components) if (A.components.hasOwnProperty(g)) {
						I = A.components[g];
						const e = Math.ceil(Math.ceil(A.samplesPerLine / 8) * I.h / B), t = Math.ceil(Math.ceil(A.scanLines / 8) * I.v / C), E = i * I.h, a = Q * I.v, s = [];
						for (let A = 0; A < a; A++) {
							const A = [];
							for (let I = 0; I < E; I++) A.push(/* @__PURE__ */ new Int32Array(64));
							s.push(A);
						}
						I.blocksPerLine = e, I.blocksPerColumn = t, I.blocks = s;
					}
					A.maxH = B, A.maxV = C, A.mcusPerLine = i, A.mcusPerColumn = Q;
				}
				let i = g();
				if (65496 !== i) throw new Error("SOI not found");
				for (i = g(); 65497 !== i;) {
					switch (i) {
						case 65280: break;
						case 65504:
						case 65505:
						case 65506:
						case 65507:
						case 65508:
						case 65509:
						case 65510:
						case 65511:
						case 65512:
						case 65513:
						case 65514:
						case 65515:
						case 65516:
						case 65517:
						case 65518:
						case 65519:
						case 65534: {
							const A = B();
							65504 === i && 74 === A[0] && 70 === A[1] && 73 === A[2] && 70 === A[3] && 0 === A[4] && (this.jfif = {
								version: {
									major: A[5],
									minor: A[6]
								},
								densityUnits: A[7],
								xDensity: A[8] << 8 | A[9],
								yDensity: A[10] << 8 | A[11],
								thumbWidth: A[12],
								thumbHeight: A[13],
								thumbData: A.subarray(14, 14 + 3 * A[12] * A[13])
							}), 65518 === i && 65 === A[0] && 100 === A[1] && 111 === A[2] && 98 === A[3] && 101 === A[4] && 0 === A[5] && (this.adobe = {
								version: A[6],
								flags0: A[7] << 8 | A[8],
								flags1: A[9] << 8 | A[10],
								transformCode: A[11]
							});
							break;
						}
						case 65499: {
							const B = g() + I - 2;
							for (; I < B;) {
								const B = A[I++], C = /* @__PURE__ */ new Int32Array(64);
								if (B >> 4) {
									if (B >> 4 != 1) throw new Error("DQT: invalid table spec");
									for (let A = 0; A < 64; A++) C[II[A]] = g();
								} else for (let g = 0; g < 64; g++) C[II[g]] = A[I++];
								this.quantizationTables[15 & B] = C;
							}
							break;
						}
						case 65472:
						case 65473:
						case 65474: {
							g();
							const B = {
								extended: 65473 === i,
								progressive: 65474 === i,
								precision: A[I++],
								scanLines: g(),
								samplesPerLine: g(),
								components: {},
								componentsOrder: [],
								maxH: 0,
								maxV: 0,
								mcusPerLine: 0,
								mcusPerColumn: 0
							}, Q = A[I++];
							let e;
							for (let g = 0; g < Q; g++) {
								e = A[I];
								const g = A[I + 1] >> 4, C = 15 & A[I + 1], i = A[I + 2];
								B.componentsOrder.push(e), B.components[e] = {
									h: g,
									v: C,
									quantizationIdx: i,
									blocksPerLine: 0,
									blocksPerColumn: 0,
									blocks: []
								}, I += 3;
							}
							C(B), this.frames.push(B);
							break;
						}
						case 65476: {
							const B = g();
							for (let g = 2; g < B;) {
								const B = A[I++], C = /* @__PURE__ */ new Uint8Array(16);
								let i = 0;
								for (let g = 0; g < 16; g++, I++) C[g] = A[I], i += C[g];
								const Q = new Uint8Array(i);
								for (let g = 0; g < i; g++, I++) Q[g] = A[I];
								g += 17 + i, B >> 4 ? this.huffmanTablesAC[15 & B] = nI(C, Q) : this.huffmanTablesDC[15 & B] = nI(C, Q);
							}
							break;
						}
						case 65501:
							g(), this.resetInterval = g();
							break;
						case 65498: {
							g();
							const B = A[I++], C = [], i = this.frames[0];
							for (let g = 0; g < B; g++) {
								const g = i.components[A[I++]], B = A[I++];
								g.huffmanTableDC = this.huffmanTablesDC[B >> 4], g.huffmanTableAC = this.huffmanTablesAC[15 & B], C.push(g);
							}
							const Q = A[I++], e = A[I++], t = A[I++], E = hI(A, I, i, C, this.resetInterval, Q, e, t >> 4, 15 & t);
							I += E;
							break;
						}
						case 65535:
							255 !== A[I] && I--;
							break;
						default:
							if (255 === A[I - 3] && A[I - 2] >= 192 && A[I - 2] <= 254) {
								I -= 3;
								break;
							}
							throw new Error(`unknown JPEG marker ${i.toString(16)}`);
					}
					i = g();
				}
			}
			getResult() {
				const { frames: A } = this;
				if (0 === this.frames.length) throw new Error("no frames were decoded");
				this.frames.length > 1 && console.warn("more than one frame is not supported");
				for (let E = 0; E < this.frames.length; E++) {
					const A = this.frames[E].components;
					for (const I of Object.keys(A)) {
						const g = A[I].quantizationIdx;
						"number" == typeof g && (A[I].quantizationTable = this.quantizationTables[g], delete A[I].quantizationIdx);
					}
				}
				const I = A[0];
				if (!I.maxH || !I.maxV) throw new Error("Invalid frame dimensions");
				const { components: g, componentsOrder: B } = I, C = [], i = I.samplesPerLine, Q = I.scanLines;
				for (let E = 0; E < B.length; E++) {
					const A = g[B[E]];
					C.push({
						lines: DI(A),
						scaleX: A.h / I.maxH,
						scaleY: A.v / I.maxV
					});
				}
				const e = new Uint8Array(i * Q * C.length);
				let t = 0;
				for (let E = 0; E < Q; ++E) for (let A = 0; A < i; ++A) for (let I = 0; I < C.length; ++I) {
					const g = C[I];
					e[t] = g.lines[0 | E * g.scaleY][0 | A * g.scaleX], ++t;
				}
				return e;
			}
		}, sI = class extends TA {
			constructor(A) {
				super(A), this.reader = new aI(), A.JPEGTables && this.reader.parse(A.JPEGTables);
			}
			decodeBlock(A) {
				return this.reader.resetFrames(), this.reader.parse(new Uint8Array(A)), this.reader.getResult().buffer;
			}
		};
	});
	function pC(A) {
		let I = A.length;
		for (; --I >= 0;) A[I] = 0;
	}
	function MC(A, I, g, B, C) {
		this.static_tree = A, this.extra_bits = I, this.extra_base = g, this.elems = B, this.max_length = C, this.has_stree = A && A.length;
	}
	function mC(A, I) {
		this.dyn_tree = A, this.max_code = 0, this.stat_desc = I;
	}
	function KC(A, I, g, B, C) {
		this.good_length = A, this.max_lazy = I, this.nice_length = g, this.max_chain = B, this.func = C;
	}
	function JC() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Fg, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.legacy_hash = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new Uint16Array(2 * kg), this.dyn_dtree = /* @__PURE__ */ new Uint16Array(122), this.bl_tree = /* @__PURE__ */ new Uint16Array(78), Kg(this.dyn_ltree), Kg(this.dyn_dtree), Kg(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = /* @__PURE__ */ new Uint16Array(16), this.heap = /* @__PURE__ */ new Uint16Array(573), Kg(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = /* @__PURE__ */ new Uint16Array(573), Kg(this.depth), this.sym_buf = 0, this.lit_bufsize = 0, this.sym_next = 0, this.sym_end = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function HC() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	function bC(A) {
		this.options = eB.assign({}, SB, A || {});
		let I = this.options;
		I.raw && I.windowBits > 0 ? I.windowBits = -I.windowBits : I.gzip && I.windowBits > 0 && I.windowBits < 16 && (I.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new oB(), this.strm.avail_out = 0;
		let g = CB.deflateInit2(this.strm, I.level, I.method, I.windowBits, I.memLevel, I.strategy, I.legacyHash);
		if (g !== lB) throw new Error(Bg[g]);
		if (I.header && CB.deflateSetHeader(this.strm, I.header), I.dictionary) {
			let A;
			if (A = "string" == typeof I.dictionary ? sB.string2buf(I.dictionary) : "[object ArrayBuffer]" === rB.call(I.dictionary) ? new Uint8Array(I.dictionary) : I.dictionary, g = CB.deflateSetDictionary(this.strm, A), g !== lB) throw new Error(Bg[g]);
			this._dict_set = !0;
		}
	}
	function qC(A, I) {
		const g = new bC(I);
		if (g.push(A, !0), g.err) throw g.msg || Bg[g.err];
		return g.result;
	}
	function xC(A, I) {
		return (I = I || {}).raw = !0, qC(A, I);
	}
	function TC(A, I) {
		return (I = I || {}).gzip = !0, qC(A, I);
	}
	function _C() {
		this.strm = null, this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = /* @__PURE__ */ new Uint16Array(320), this.work = /* @__PURE__ */ new Uint16Array(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function OC() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	function PC(A) {
		this.options = eB.assign({}, dC, A || {});
		const I = this.options;
		I.raw && I.windowBits >= 0 && I.windowBits < 16 && (I.windowBits = -I.windowBits, 0 === I.windowBits && (I.windowBits = -15)), !(I.windowBits >= 0 && I.windowBits < 16) || A && A.windowBits || (I.windowBits += 32), I.windowBits > 15 && I.windowBits < 48 && (15 & I.windowBits || (I.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new oB(), this.strm.avail_out = 0;
		let g = EC.inflateInit2(this.strm, I.windowBits);
		if (g !== nC) throw new Error(Bg[g]);
		if (this.header = new aC(), EC.inflateGetHeader(this.strm, this.header), I.dictionary && ("string" == typeof I.dictionary ? I.dictionary = sB.string2buf(I.dictionary) : "[object ArrayBuffer]" === sC.call(I.dictionary) && (I.dictionary = new Uint8Array(I.dictionary)), I.raw && (g = EC.inflateSetDictionary(this.strm, I.dictionary), g !== nC))) throw new Error(Bg[g]);
	}
	function vC(A, I) {
		const g = new PC(I);
		if (g.push(A, !0), g.err) throw g.msg || Bg[g.err];
		return g.result;
	}
	function ZC(A, I) {
		return (I = I || {}).raw = !0, vC(A, I);
	}
	var VC, jC, zC, WC, XC, $C, Ai, Ii, gi, Bi, Ci, ii, Qi, ei, ti, Ei, ai, si, oi, ri, ni, hi = Q(() => {
		wI = new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			2,
			2,
			2,
			2,
			3,
			3,
			3,
			3,
			4,
			4,
			4,
			4,
			5,
			5,
			5,
			5,
			0
		]), lI = new Uint8Array([
			0,
			0,
			0,
			0,
			1,
			1,
			2,
			2,
			3,
			3,
			4,
			4,
			5,
			5,
			6,
			6,
			7,
			7,
			8,
			8,
			9,
			9,
			10,
			10,
			11,
			11,
			12,
			12,
			13,
			13
		]), cI = new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			2,
			3,
			7
		]), yI = new Uint8Array([
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		]), pC(dI = new Array(576)), pC(fI = new Array(60)), pC(SI = new Array(512)), pC(GI = new Array(256)), pC(NI = new Array(29)), pC(uI = new Array(30)), UI = (A) => A < 256 ? SI[A] : SI[256 + (A >>> 7)], LI = (A, I) => {
			A.pending_buf[A.pending++] = 255 & I, A.pending_buf[A.pending++] = I >>> 8 & 255;
		}, YI = (A, I, g) => {
			A.bi_valid > 16 - g ? (A.bi_buf |= I << A.bi_valid & 65535, LI(A, A.bi_buf), A.bi_buf = I >> 16 - A.bi_valid, A.bi_valid += g - 16) : (A.bi_buf |= I << A.bi_valid & 65535, A.bi_valid += g);
		}, pI = (A, I, g) => {
			YI(A, g[2 * I], g[2 * I + 1]);
		}, MI = (A, I) => {
			let g = 0;
			do
				g |= 1 & A, A >>>= 1, g <<= 1;
			while (--I > 0);
			return g >>> 1;
		}, mI = (A) => {
			16 === A.bi_valid ? (LI(A, A.bi_buf), A.bi_buf = 0, A.bi_valid = 0) : A.bi_valid >= 8 && (A.pending_buf[A.pending++] = 255 & A.bi_buf, A.bi_buf >>= 8, A.bi_valid -= 8);
		}, KI = (A, I) => {
			const g = I.dyn_tree, B = I.max_code, C = I.stat_desc.static_tree, i = I.stat_desc.has_stree, Q = I.stat_desc.extra_bits, e = I.stat_desc.extra_base, t = I.stat_desc.max_length;
			let E, a, s, o, r, n, h = 0;
			for (o = 0; o <= 15; o++) A.bl_count[o] = 0;
			for (g[2 * A.heap[A.heap_max] + 1] = 0, E = A.heap_max + 1; E < 573; E++) a = A.heap[E], o = g[2 * g[2 * a + 1] + 1] + 1, o > t && (o = t, h++), g[2 * a + 1] = o, a > B || (A.bl_count[o]++, r = 0, a >= e && (r = Q[a - e]), n = g[2 * a], A.opt_len += n * (o + r), i && (A.static_len += n * (C[2 * a + 1] + r)));
			if (0 !== h) {
				do {
					for (o = t - 1; 0 === A.bl_count[o];) o--;
					A.bl_count[o]--, A.bl_count[o + 1] += 2, A.bl_count[t]--, h -= 2;
				} while (h > 0);
				for (o = t; 0 !== o; o--) for (a = A.bl_count[o]; 0 !== a;) s = A.heap[--E], s > B || (g[2 * s + 1] !== o && (A.opt_len += (o - g[2 * s + 1]) * g[2 * s], g[2 * s + 1] = o), a--);
			}
		}, JI = (A, I, g) => {
			const B = new Array(16);
			let C, i, Q = 0;
			for (C = 1; C <= 15; C++) Q = Q + g[C - 1] << 1, B[C] = Q;
			for (i = 0; i <= I; i++) {
				let I = A[2 * i + 1];
				0 !== I && (A[2 * i] = MI(B[I]++, I));
			}
		}, HI = () => {
			let A, I, g, B, C;
			const i = new Array(16);
			for (g = 0, B = 0; B < 28; B++) for (NI[B] = g, A = 0; A < 1 << wI[B]; A++) GI[g++] = B;
			for (GI[g - 1] = B, C = 0, B = 0; B < 16; B++) for (uI[B] = C, A = 0; A < 1 << lI[B]; A++) SI[C++] = B;
			for (C >>= 7; B < 30; B++) for (uI[B] = C << 7, A = 0; A < 1 << lI[B] - 7; A++) SI[256 + C++] = B;
			for (I = 0; I <= 15; I++) i[I] = 0;
			for (A = 0; A <= 143;) dI[2 * A + 1] = 8, A++, i[8]++;
			for (; A <= 255;) dI[2 * A + 1] = 9, A++, i[9]++;
			for (; A <= 279;) dI[2 * A + 1] = 7, A++, i[7]++;
			for (; A <= 287;) dI[2 * A + 1] = 8, A++, i[8]++;
			for (JI(dI, 287, i), A = 0; A < 30; A++) fI[2 * A + 1] = 5, fI[2 * A] = MI(A, 5);
			FI = new MC(dI, wI, 257, 286, 15), kI = new MC(fI, lI, 0, 30, 15), RI = new MC(new Array(0), cI, 0, 19, 7);
		}, bI = (A) => {
			let I = 0;
			for (; I < 286; I++) A.dyn_ltree[2 * I] = 0;
			for (I = 0; I < 30; I++) A.dyn_dtree[2 * I] = 0;
			for (I = 0; I < 19; I++) A.bl_tree[2 * I] = 0;
			A.dyn_ltree[512] = 1, A.opt_len = A.static_len = 0, A.sym_next = A.matches = 0;
		}, qI = (A) => {
			A.bi_valid > 8 ? LI(A, A.bi_buf) : A.bi_valid > 0 && (A.pending_buf[A.pending++] = A.bi_buf), A.bi_buf = 0, A.bi_valid = 0;
		}, xI = (A, I, g, B) => {
			const C = 2 * I, i = 2 * g;
			return A[C] < A[i] || A[C] === A[i] && B[I] <= B[g];
		}, TI = (A, I, g) => {
			const B = A.heap[g];
			let C = g << 1;
			for (; C <= A.heap_len && (C < A.heap_len && xI(I, A.heap[C + 1], A.heap[C], A.depth) && C++, !xI(I, B, A.heap[C], A.depth));) A.heap[g] = A.heap[C], g = C, C <<= 1;
			A.heap[g] = B;
		}, _I = (A, I, g) => {
			let B, C, i, Q, e = 0;
			if (0 !== A.sym_next) do
				B = 255 & A.pending_buf[A.sym_buf + e++], B += (255 & A.pending_buf[A.sym_buf + e++]) << 8, C = A.pending_buf[A.sym_buf + e++], 0 === B ? pI(A, C, I) : (i = GI[C], pI(A, i + 256 + 1, I), Q = wI[i], 0 !== Q && (C -= NI[i], YI(A, C, Q)), B--, i = UI(B), pI(A, i, g), Q = lI[i], 0 !== Q && (B -= uI[i], YI(A, B, Q)));
			while (e < A.sym_next);
			pI(A, 256, I);
		}, OI = (A, I) => {
			const g = I.dyn_tree, B = I.stat_desc.static_tree, C = I.stat_desc.has_stree, i = I.stat_desc.elems;
			let Q, e, t, E = -1;
			for (A.heap_len = 0, A.heap_max = 573, Q = 0; Q < i; Q++) 0 !== g[2 * Q] ? (A.heap[++A.heap_len] = E = Q, A.depth[Q] = 0) : g[2 * Q + 1] = 0;
			for (; A.heap_len < 2;) t = A.heap[++A.heap_len] = E < 2 ? ++E : 0, g[2 * t] = 1, A.depth[t] = 0, A.opt_len--, C && (A.static_len -= B[2 * t + 1]);
			for (I.max_code = E, Q = A.heap_len >> 1; Q >= 1; Q--) TI(A, g, Q);
			t = i;
			do
				Q = A.heap[1], A.heap[1] = A.heap[A.heap_len--], TI(A, g, 1), e = A.heap[1], A.heap[--A.heap_max] = Q, A.heap[--A.heap_max] = e, g[2 * t] = g[2 * Q] + g[2 * e], A.depth[t] = (A.depth[Q] >= A.depth[e] ? A.depth[Q] : A.depth[e]) + 1, g[2 * Q + 1] = g[2 * e + 1] = t, A.heap[1] = t++, TI(A, g, 1);
			while (A.heap_len >= 2);
			A.heap[--A.heap_max] = A.heap[1], KI(A, I), JI(g, E, A.bl_count);
		}, PI = (A, I, g) => {
			let B, C, i = -1, Q = I[1], e = 0, t = 7, E = 4;
			for (0 === Q && (t = 138, E = 3), I[2 * (g + 1) + 1] = 65535, B = 0; B <= g; B++) C = Q, Q = I[2 * (B + 1) + 1], ++e < t && C === Q || (e < E ? A.bl_tree[2 * C] += e : 0 !== C ? (C !== i && A.bl_tree[2 * C]++, A.bl_tree[32]++) : e <= 10 ? A.bl_tree[34]++ : A.bl_tree[36]++, e = 0, i = C, 0 === Q ? (t = 138, E = 3) : C === Q ? (t = 6, E = 3) : (t = 7, E = 4));
		}, vI = (A, I, g) => {
			let B, C, i = -1, Q = I[1], e = 0, t = 7, E = 4;
			for (0 === Q && (t = 138, E = 3), B = 0; B <= g; B++) if (C = Q, Q = I[2 * (B + 1) + 1], !(++e < t && C === Q)) {
				if (e < E) do
					pI(A, C, A.bl_tree);
				while (0 !== --e);
				else 0 !== C ? (C !== i && (pI(A, C, A.bl_tree), e--), pI(A, 16, A.bl_tree), YI(A, e - 3, 2)) : e <= 10 ? (pI(A, 17, A.bl_tree), YI(A, e - 3, 3)) : (pI(A, 18, A.bl_tree), YI(A, e - 11, 7));
				e = 0, i = C, 0 === Q ? (t = 138, E = 3) : C === Q ? (t = 6, E = 3) : (t = 7, E = 4);
			}
		}, ZI = (A) => {
			let I;
			for (PI(A, A.dyn_ltree, A.l_desc.max_code), PI(A, A.dyn_dtree, A.d_desc.max_code), OI(A, A.bl_desc), I = 18; I >= 3 && 0 === A.bl_tree[2 * yI[I] + 1]; I--);
			return A.opt_len += 3 * (I + 1) + 5 + 5 + 4, I;
		}, VI = (A, I, g, B) => {
			let C;
			for (YI(A, I - 257, 5), YI(A, g - 1, 5), YI(A, B - 4, 4), C = 0; C < B; C++) YI(A, A.bl_tree[2 * yI[C] + 1], 3);
			vI(A, A.dyn_ltree, I - 1), vI(A, A.dyn_dtree, g - 1);
		}, jI = (A) => {
			let I = 4093624447, g = 0;
			for (; g <= 31; g++, I >>>= 1) if (1 & I && 0 !== A.dyn_ltree[2 * g]) return 0;
			if (0 !== A.dyn_ltree[18] || 0 !== A.dyn_ltree[20] || 0 !== A.dyn_ltree[26]) return 1;
			for (g = 32; g < 256; g++) if (0 !== A.dyn_ltree[2 * g]) return 1;
			return 0;
		}, zI = !1, XI = (A, I, g, B) => {
			let C, i, Q = 0;
			A.level > 0 ? (2 === A.strm.data_type && (A.strm.data_type = jI(A)), OI(A, A.l_desc), OI(A, A.d_desc), Q = ZI(A), C = A.opt_len + 3 + 7 >>> 3, i = A.static_len + 3 + 7 >>> 3, i <= C && (C = i)) : C = i = g + 5, g + 4 <= C && -1 !== I ? WI(A, I, g, B) : 4 === A.strategy || i === C ? (YI(A, 2 + (B ? 1 : 0), 3), _I(A, dI, fI)) : (YI(A, 4 + (B ? 1 : 0), 3), VI(A, A.l_desc.max_code + 1, A.d_desc.max_code + 1, Q + 1), _I(A, A.dyn_ltree, A.dyn_dtree)), bI(A), B && qI(A);
		}, $I = {
			_tr_init: (A) => {
				zI || (HI(), zI = !0), A.l_desc = new mC(A.dyn_ltree, FI), A.d_desc = new mC(A.dyn_dtree, kI), A.bl_desc = new mC(A.bl_tree, RI), A.bi_buf = 0, A.bi_valid = 0, bI(A);
			},
			_tr_stored_block: WI = (A, I, g, B) => {
				YI(A, 0 + (B ? 1 : 0), 3), qI(A), LI(A, g), LI(A, ~g), g && A.pending_buf.set(A.window.subarray(I, I + g), A.pending), A.pending += g;
			},
			_tr_flush_block: XI,
			_tr_tally: (A, I, g) => (A.pending_buf[A.sym_buf + A.sym_next++] = I, A.pending_buf[A.sym_buf + A.sym_next++] = I >> 8, A.pending_buf[A.sym_buf + A.sym_next++] = g, 0 === I ? A.dyn_ltree[2 * g]++ : (A.matches++, I--, A.dyn_ltree[2 * (GI[g] + 256 + 1)]++, A.dyn_dtree[2 * UI(I)]++), A.sym_next === A.sym_end),
			_tr_align: (A) => {
				YI(A, 2, 3), pI(A, 256, dI), mI(A);
			}
		}, Ag = (A, I, g, B) => {
			let C = 65535 & A, i = A >>> 16 & 65535, Q = 0;
			for (; 0 !== g;) {
				Q = g > 2e3 ? 2e3 : g, g -= Q;
				do
					C = C + I[B++] | 0, i = i + C | 0;
				while (--Q);
				C %= 65521, i %= 65521;
			}
			return C | i << 16;
		}, Ig = new Uint32Array((() => {
			let A, I = [];
			for (var g = 0; g < 256; g++) {
				A = g;
				for (var B = 0; B < 8; B++) A = 1 & A ? 3988292384 ^ A >>> 1 : A >>> 1;
				I[g] = A;
			}
			return I;
		})()), gg = (A, I, g, B) => {
			const C = Ig, i = B + g;
			A ^= -1;
			for (let Q = B; Q < i; Q++) A = A >>> 8 ^ C[255 & (A ^ I[Q])];
			return -1 ^ A;
		}, Bg = {
			2: "need dictionary",
			1: "stream end",
			0: "",
			"-1": "file error",
			"-2": "stream error",
			"-3": "data error",
			"-4": "insufficient memory",
			"-5": "buffer error",
			"-6": "incompatible version"
		}, Cg = {
			Z_NO_FLUSH: 0,
			Z_PARTIAL_FLUSH: 1,
			Z_SYNC_FLUSH: 2,
			Z_FULL_FLUSH: 3,
			Z_FINISH: 4,
			Z_BLOCK: 5,
			Z_TREES: 6,
			Z_OK: 0,
			Z_STREAM_END: 1,
			Z_NEED_DICT: 2,
			Z_ERRNO: -1,
			Z_STREAM_ERROR: -2,
			Z_DATA_ERROR: -3,
			Z_MEM_ERROR: -4,
			Z_BUF_ERROR: -5,
			Z_NO_COMPRESSION: 0,
			Z_BEST_SPEED: 1,
			Z_BEST_COMPRESSION: 9,
			Z_DEFAULT_COMPRESSION: -1,
			Z_FILTERED: 1,
			Z_HUFFMAN_ONLY: 2,
			Z_RLE: 3,
			Z_FIXED: 4,
			Z_DEFAULT_STRATEGY: 0,
			Z_BINARY: 0,
			Z_TEXT: 1,
			Z_UNKNOWN: 2,
			Z_DEFLATED: 8
		}, {_tr_init: ig, _tr_stored_block: Qg, _tr_flush_block: eg, _tr_tally: tg, _tr_align: Eg} = $I, {Z_NO_FLUSH: ag, Z_PARTIAL_FLUSH: sg, Z_FULL_FLUSH: og, Z_FINISH: rg, Z_BLOCK: ng, Z_OK: hg, Z_STREAM_END: Dg, Z_STREAM_ERROR: wg, Z_DATA_ERROR: lg, Z_BUF_ERROR: cg, Z_DEFAULT_COMPRESSION: yg, Z_FILTERED: dg, Z_HUFFMAN_ONLY: fg, Z_RLE: Sg, Z_FIXED: Gg, Z_DEFAULT_STRATEGY: Ng, Z_UNKNOWN: ug, Z_DEFLATED: Fg} = Cg, kg = 573, Rg = 258, Ug = 262, Lg = 42, Yg = 113, pg = 666, Mg = (A, I) => (A.msg = Bg[I], I), mg = (A) => 2 * A - (A > 4 ? 9 : 0), Kg = (A) => {
			let I = A.length;
			for (; --I >= 0;) A[I] = 0;
		}, Jg = (A) => {
			let I, g, B, C = A.w_size;
			I = A.hash_size, B = I;
			do
				g = A.head[--B], A.head[B] = g >= C ? g - C : 0;
			while (--I);
			I = C, B = I;
			do
				g = A.prev[--B], A.prev[B] = g >= C ? g - C : 0;
			while (--I);
		}, Hg = (A, I, g) => (I << A.hash_shift ^ g) & A.hash_mask, bg = (A, I) => {
			let g;
			if (A.legacy_hash) g = A.ins_h = Hg(A, A.ins_h, A.window[I + 3 - 1]);
			else {
				const B = A.window, C = B[I] | B[I + 1] << 8 | B[I + 2] << 16 | B[I + 3] << 24;
				g = A.ins_h = Math.imul(C, 66521) + 66521 >>> 16 & A.hash_mask;
			}
			const B = A.prev[I & A.w_mask] = A.head[g];
			return A.head[g] = I, B;
		}, qg = (A) => {
			const I = A.state;
			let g = I.pending;
			g > A.avail_out && (g = A.avail_out), 0 !== g && (A.output.set(I.pending_buf.subarray(I.pending_out, I.pending_out + g), A.next_out), A.next_out += g, I.pending_out += g, A.total_out += g, A.avail_out -= g, I.pending -= g, 0 === I.pending && (I.pending_out = 0));
		}, xg = (A, I) => {
			eg(A, A.block_start >= 0 ? A.block_start : -1, A.strstart - A.block_start, I), A.block_start = A.strstart, qg(A.strm);
		}, Tg = (A, I) => {
			A.pending_buf[A.pending++] = I;
		}, _g = (A, I) => {
			A.pending_buf[A.pending++] = I >>> 8 & 255, A.pending_buf[A.pending++] = 255 & I;
		}, Og = (A, I, g, B) => {
			let C = A.avail_in;
			return C > B && (C = B), 0 === C ? 0 : (A.avail_in -= C, I.set(A.input.subarray(A.next_in, A.next_in + C), g), 1 === A.state.wrap ? A.adler = Ag(A.adler, I, C, g) : 2 === A.state.wrap && (A.adler = gg(A.adler, I, C, g)), A.next_in += C, A.total_in += C, C);
		}, Pg = (A, I) => {
			let g, B, C = A.max_chain_length, i = A.strstart, Q = A.prev_length, e = A.nice_match;
			const t = A.strstart > A.w_size - Ug ? A.strstart - (A.w_size - Ug) : 0, E = A.window, a = A.w_mask, s = A.prev, o = A.strstart + Rg;
			let r = E[i + Q - 1], n = E[i + Q];
			A.prev_length >= A.good_match && (C >>= 2), e > A.lookahead && (e = A.lookahead);
			do
				if (g = I, E[g + Q] === n && E[g + Q - 1] === r && E[g] === E[i] && E[++g] === E[i + 1]) {
					i += 2, g++;
					do;
					while (E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && E[++i] === E[++g] && i < o);
					if (B = Rg - (o - i), i = o - Rg, B > Q) {
						if (A.match_start = I, Q = B, B >= e) break;
						r = E[i + Q - 1], n = E[i + Q];
					}
				}
			while ((I = s[I & a]) > t && 0 !== --C);
			return Q <= A.lookahead ? Q : A.lookahead;
		}, vg = (A) => {
			const I = A.w_size;
			let g, B, C;
			do {
				if (B = A.window_size - A.lookahead - A.strstart, A.strstart >= I + (I - Ug) && (A.window.set(A.window.subarray(I, I + I - B), 0), A.match_start -= I, A.strstart -= I, A.block_start -= I, A.insert > A.strstart && (A.insert = A.strstart), Jg(A), B += I), 0 === A.strm.avail_in) break;
				if (g = Og(A.strm, A.window, A.strstart + A.lookahead, B), A.lookahead += g, A.legacy_hash) {
					if (A.lookahead + A.insert >= 3) for (C = A.strstart - A.insert, A.ins_h = A.window[C], A.ins_h = Hg(A, A.ins_h, A.window[C + 1]); A.insert && (bg(A, C), C++, A.insert--, !(A.lookahead + A.insert < 3)););
				} else if (A.lookahead + A.insert > 3) for (C = A.strstart - A.insert; A.insert && (bg(A, C), C++, A.insert--, !(A.lookahead + A.insert <= 3)););
			} while (A.lookahead < Ug && 0 !== A.strm.avail_in);
		}, Vg = (A, I) => {
			let g, B;
			for (;;) {
				if (A.lookahead < Ug) {
					if (vg(A), A.lookahead < Ug && I === ag) return 1;
					if (0 === A.lookahead) break;
				}
				if (g = 0, A.lookahead >= 3 && (g = bg(A, A.strstart)), 0 !== g && A.strstart - g <= A.w_size - Ug && (A.match_length = Pg(A, g)), A.match_length >= 3) if (B = tg(A, A.strstart - A.match_start, A.match_length - 3), A.lookahead -= A.match_length, A.match_length <= A.max_lazy_match && A.lookahead >= 3) {
					A.match_length--;
					do
						A.strstart++, g = bg(A, A.strstart);
					while (0 !== --A.match_length);
					A.strstart++;
				} else A.strstart += A.match_length, A.match_length = 0, A.legacy_hash && (A.ins_h = A.window[A.strstart], A.ins_h = Hg(A, A.ins_h, A.window[A.strstart + 1]));
				else B = tg(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++;
				if (B && (xg(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = A.strstart < 2 ? A.strstart : 2, I === rg ? (xg(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xg(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, jg = (A, I) => {
			let g, B, C;
			for (;;) {
				if (A.lookahead < Ug) {
					if (vg(A), A.lookahead < Ug && I === ag) return 1;
					if (0 === A.lookahead) break;
				}
				if (g = 0, A.lookahead >= 3 && (g = bg(A, A.strstart)), A.prev_length = A.match_length, A.prev_match = A.match_start, A.match_length = 2, 0 !== g && A.prev_length < A.max_lazy_match && A.strstart - g <= A.w_size - Ug && (A.match_length = Pg(A, g), A.match_length <= 5 && (A.strategy === dg || 3 === A.match_length && A.strstart - A.match_start > 4096) && (A.match_length = 2)), A.prev_length >= 3 && A.match_length <= A.prev_length) {
					C = A.strstart + A.lookahead - 3, B = tg(A, A.strstart - 1 - A.prev_match, A.prev_length - 3), A.lookahead -= A.prev_length - 1, A.prev_length -= 2;
					do
						++A.strstart <= C && (g = bg(A, A.strstart));
					while (0 !== --A.prev_length);
					if (A.match_available = 0, A.match_length = 2, A.strstart++, B && (xg(A, !1), 0 === A.strm.avail_out)) return 1;
				} else if (A.match_available) {
					if (B = tg(A, 0, A.window[A.strstart - 1]), B && xg(A, !1), A.strstart++, A.lookahead--, 0 === A.strm.avail_out) return 1;
				} else A.match_available = 1, A.strstart++, A.lookahead--;
			}
			return A.match_available && (B = tg(A, 0, A.window[A.strstart - 1]), A.match_available = 0), A.insert = A.strstart < 2 ? A.strstart : 2, I === rg ? (xg(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xg(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, zg = (A, I) => {
			let g, B, C, i;
			const Q = A.window;
			for (;;) {
				if (A.lookahead <= Rg) {
					if (vg(A), A.lookahead <= Rg && I === ag) return 1;
					if (0 === A.lookahead) break;
				}
				if (A.match_length = 0, A.lookahead >= 3 && A.strstart > 0 && (C = A.strstart - 1, B = Q[C], B === Q[++C] && B === Q[++C] && B === Q[++C])) {
					i = A.strstart + Rg;
					do;
					while (B === Q[++C] && B === Q[++C] && B === Q[++C] && B === Q[++C] && B === Q[++C] && B === Q[++C] && B === Q[++C] && B === Q[++C] && C < i);
					A.match_length = Rg - (i - C), A.match_length > A.lookahead && (A.match_length = A.lookahead);
				}
				if (A.match_length >= 3 ? (g = tg(A, 1, A.match_length - 3), A.lookahead -= A.match_length, A.strstart += A.match_length, A.match_length = 0) : (g = tg(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++), g && (xg(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, I === rg ? (xg(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xg(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, Wg = (A, I) => {
			let g;
			for (;;) {
				if (0 === A.lookahead && (vg(A), 0 === A.lookahead)) {
					if (I === ag) return 1;
					break;
				}
				if (A.match_length = 0, g = tg(A, 0, A.window[A.strstart]), A.lookahead--, A.strstart++, g && (xg(A, !1), 0 === A.strm.avail_out)) return 1;
			}
			return A.insert = 0, I === rg ? (xg(A, !0), 0 === A.strm.avail_out ? 3 : 4) : A.sym_next && (xg(A, !1), 0 === A.strm.avail_out) ? 1 : 2;
		}, Xg = [
			new KC(0, 0, 0, 0, Zg = (A, I) => {
				let g, B, C, i = A.pending_buf_size - 5 > A.w_size ? A.w_size : A.pending_buf_size - 5, Q = 0, e = A.strm.avail_in;
				do {
					if (g = 65535, C = A.bi_valid + 42 >> 3, A.strm.avail_out < C) break;
					if (C = A.strm.avail_out - C, B = A.strstart - A.block_start, g > B + A.strm.avail_in && (g = B + A.strm.avail_in), g > C && (g = C), g < i && (0 === g && I !== rg || I === ag || g !== B + A.strm.avail_in)) break;
					Q = I === rg && g === B + A.strm.avail_in ? 1 : 0, Qg(A, 0, 0, Q), A.pending_buf[A.pending - 4] = g, A.pending_buf[A.pending - 3] = g >> 8, A.pending_buf[A.pending - 2] = ~g, A.pending_buf[A.pending - 1] = ~g >> 8, qg(A.strm), B && (B > g && (B = g), A.strm.output.set(A.window.subarray(A.block_start, A.block_start + B), A.strm.next_out), A.strm.next_out += B, A.strm.avail_out -= B, A.strm.total_out += B, A.block_start += B, g -= B), g && (Og(A.strm, A.strm.output, A.strm.next_out, g), A.strm.next_out += g, A.strm.avail_out -= g, A.strm.total_out += g);
				} while (0 === Q);
				return e -= A.strm.avail_in, e && (e >= A.w_size ? (A.matches = 2, A.window.set(A.strm.input.subarray(A.strm.next_in - A.w_size, A.strm.next_in), 0), A.strstart = A.w_size, A.insert = A.strstart) : (A.window_size - A.strstart <= e && (A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, A.insert > A.strstart && (A.insert = A.strstart)), A.window.set(A.strm.input.subarray(A.strm.next_in - e, A.strm.next_in), A.strstart), A.strstart += e, A.insert += e > A.w_size - A.insert ? A.w_size - A.insert : e), A.block_start = A.strstart), A.high_water < A.strstart && (A.high_water = A.strstart), Q ? 4 : I !== ag && I !== rg && 0 === A.strm.avail_in && A.strstart === A.block_start ? 2 : (C = A.window_size - A.strstart, A.strm.avail_in > C && A.block_start >= A.w_size && (A.block_start -= A.w_size, A.strstart -= A.w_size, A.window.set(A.window.subarray(A.w_size, A.w_size + A.strstart), 0), A.matches < 2 && A.matches++, C += A.w_size, A.insert > A.strstart && (A.insert = A.strstart)), C > A.strm.avail_in && (C = A.strm.avail_in), C && (Og(A.strm, A.window, A.strstart, C), A.strstart += C, A.insert += C > A.w_size - A.insert ? A.w_size - A.insert : C), A.high_water < A.strstart && (A.high_water = A.strstart), C = A.bi_valid + 42 >> 3, C = A.pending_buf_size - C > 65535 ? 65535 : A.pending_buf_size - C, i = C > A.w_size ? A.w_size : C, B = A.strstart - A.block_start, (B >= i || (B || I === rg) && I !== ag && 0 === A.strm.avail_in && B <= C) && (g = B > C ? C : B, Q = I === rg && 0 === A.strm.avail_in && g === B ? 1 : 0, Qg(A, A.block_start, g, Q), A.block_start += g, qg(A.strm)), Q ? 3 : 1);
			}),
			new KC(4, 4, 8, 4, Vg),
			new KC(4, 5, 16, 8, Vg),
			new KC(4, 6, 32, 32, Vg),
			new KC(4, 4, 16, 16, jg),
			new KC(8, 16, 32, 32, jg),
			new KC(8, 16, 128, 128, jg),
			new KC(8, 32, 128, 256, jg),
			new KC(32, 128, 258, 1024, jg),
			new KC(32, 258, 258, 4096, jg)
		], $g = (A) => {
			A.window_size = 2 * A.w_size, Kg(A.head), A.max_lazy_match = Xg[A.level].max_lazy, A.good_match = Xg[A.level].good_length, A.nice_match = Xg[A.level].nice_length, A.max_chain_length = Xg[A.level].max_chain, A.strstart = 0, A.block_start = 0, A.lookahead = 0, A.insert = 0, A.match_length = A.prev_length = 2, A.match_available = 0, A.ins_h = 0;
		}, AB = (A) => {
			if (!A) return 1;
			const I = A.state;
			return !I || I.strm !== A || I.status !== Lg && 57 !== I.status && 69 !== I.status && 73 !== I.status && 91 !== I.status && 103 !== I.status && I.status !== Yg && I.status !== pg ? 1 : 0;
		}, CB = {
			deflateInit: (A, I) => BB(A, I, Fg, 15, 8, Ng),
			deflateInit2: BB = (A, I, g, B, C, i, Q) => {
				if (!A) return wg;
				let e = 1;
				if (I === yg && (I = 6), B < 0 ? (e = 0, B = -B) : B > 15 && (e = 2, B -= 16), C < 1 || C > 9 || g !== Fg || B < 8 || B > 15 || I < 0 || I > 9 || i < 0 || i > Gg || 8 === B && 1 !== e) return Mg(A, wg);
				8 === B && (B = 9);
				const t = new JC();
				return A.state = t, t.strm = A, t.status = Lg, t.wrap = e, t.gzhead = null, t.w_bits = B, t.w_size = 1 << t.w_bits, t.w_mask = t.w_size - 1, t.legacy_hash = Q ? 1 : 0, t.hash_bits = C + 7, !t.legacy_hash && t.hash_bits < 15 && (t.hash_bits = 15), t.hash_size = 1 << t.hash_bits, t.hash_mask = t.hash_size - 1, t.hash_shift = ~~((t.hash_bits + 3 - 1) / 3), t.window = new Uint8Array(2 * t.w_size), t.head = new Uint16Array(t.hash_size), t.prev = new Uint16Array(t.w_size), t.lit_bufsize = 1 << C + 6, t.pending_buf_size = 4 * t.lit_bufsize, t.pending_buf = new Uint8Array(t.pending_buf_size), t.sym_buf = t.lit_bufsize, t.sym_end = 3 * (t.lit_bufsize - 1), t.level = I, t.strategy = i, t.method = g, gB(A);
			},
			deflateReset: gB = (A) => {
				const I = IB(A);
				return I === hg && $g(A.state), I;
			},
			deflateResetKeep: IB = (A) => {
				if (AB(A)) return Mg(A, wg);
				A.total_in = A.total_out = 0, A.data_type = ug;
				const I = A.state;
				return I.pending = 0, I.pending_out = 0, I.wrap < 0 && (I.wrap = -I.wrap), I.status = 2 === I.wrap ? 57 : I.wrap ? Lg : Yg, A.adler = 2 === I.wrap ? 0 : 1, I.last_flush = -2, ig(I), hg;
			},
			deflateSetHeader: (A, I) => AB(A) || 2 !== A.state.wrap ? wg : (A.state.gzhead = I, hg),
			deflate: (A, I) => {
				if (AB(A) || I > ng || I < 0) return A ? Mg(A, wg) : wg;
				const g = A.state;
				if (!A.output || 0 !== A.avail_in && !A.input || g.status === pg && I !== rg) return Mg(A, 0 === A.avail_out ? cg : wg);
				const B = g.last_flush;
				if (g.last_flush = I, 0 !== g.pending) {
					if (qg(A), 0 === A.avail_out) return g.last_flush = -1, hg;
				} else if (0 === A.avail_in && mg(I) <= mg(B) && I !== rg) return Mg(A, cg);
				if (g.status === pg && 0 !== A.avail_in) return Mg(A, cg);
				if (g.status === Lg && 0 === g.wrap && (g.status = Yg), g.status === Lg) {
					let I = Fg + (g.w_bits - 8 << 4) << 8, B = -1;
					if (B = g.strategy >= fg || g.level < 2 ? 0 : g.level < 6 ? 1 : 6 === g.level ? 2 : 3, I |= B << 6, 0 !== g.strstart && (I |= 32), I += 31 - I % 31, _g(g, I), 0 !== g.strstart && (_g(g, A.adler >>> 16), _g(g, 65535 & A.adler)), A.adler = 1, g.status = Yg, qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
				}
				if (57 === g.status) {
					if (A.adler = 0, Tg(g, 31), Tg(g, 139), Tg(g, 8), g.gzhead) Tg(g, (g.gzhead.text ? 1 : 0) + (g.gzhead.hcrc ? 2 : 0) + (g.gzhead.extra ? 4 : 0) + (g.gzhead.name ? 8 : 0) + (g.gzhead.comment ? 16 : 0)), Tg(g, 255 & g.gzhead.time), Tg(g, g.gzhead.time >> 8 & 255), Tg(g, g.gzhead.time >> 16 & 255), Tg(g, g.gzhead.time >> 24 & 255), Tg(g, 9 === g.level ? 2 : g.strategy >= fg || g.level < 2 ? 4 : 0), Tg(g, 255 & g.gzhead.os), g.gzhead.extra && g.gzhead.extra.length && (Tg(g, 255 & g.gzhead.extra.length), Tg(g, g.gzhead.extra.length >> 8 & 255)), g.gzhead.hcrc && (A.adler = gg(A.adler, g.pending_buf, g.pending, 0)), g.gzindex = 0, g.status = 69;
					else if (Tg(g, 0), Tg(g, 0), Tg(g, 0), Tg(g, 0), Tg(g, 0), Tg(g, 9 === g.level ? 2 : g.strategy >= fg || g.level < 2 ? 4 : 0), Tg(g, 3), g.status = Yg, qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
				}
				if (69 === g.status) {
					if (g.gzhead.extra) {
						let I = g.pending, B = (65535 & g.gzhead.extra.length) - g.gzindex;
						for (; g.pending + B > g.pending_buf_size;) {
							let C = g.pending_buf_size - g.pending;
							if (g.pending_buf.set(g.gzhead.extra.subarray(g.gzindex, g.gzindex + C), g.pending), g.pending = g.pending_buf_size, g.gzhead.hcrc && g.pending > I && (A.adler = gg(A.adler, g.pending_buf, g.pending - I, I)), g.gzindex += C, qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
							I = 0, B -= C;
						}
						let C = new Uint8Array(g.gzhead.extra);
						g.pending_buf.set(C.subarray(g.gzindex, g.gzindex + B), g.pending), g.pending += B, g.gzhead.hcrc && g.pending > I && (A.adler = gg(A.adler, g.pending_buf, g.pending - I, I)), g.gzindex = 0;
					}
					g.status = 73;
				}
				if (73 === g.status) {
					if (g.gzhead.name) {
						let I, B = g.pending;
						do {
							if (g.pending === g.pending_buf_size) {
								if (g.gzhead.hcrc && g.pending > B && (A.adler = gg(A.adler, g.pending_buf, g.pending - B, B)), qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
								B = 0;
							}
							I = g.gzindex < g.gzhead.name.length ? 255 & g.gzhead.name.charCodeAt(g.gzindex++) : 0, Tg(g, I);
						} while (0 !== I);
						g.gzhead.hcrc && g.pending > B && (A.adler = gg(A.adler, g.pending_buf, g.pending - B, B)), g.gzindex = 0;
					}
					g.status = 91;
				}
				if (91 === g.status) {
					if (g.gzhead.comment) {
						let I, B = g.pending;
						do {
							if (g.pending === g.pending_buf_size) {
								if (g.gzhead.hcrc && g.pending > B && (A.adler = gg(A.adler, g.pending_buf, g.pending - B, B)), qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
								B = 0;
							}
							I = g.gzindex < g.gzhead.comment.length ? 255 & g.gzhead.comment.charCodeAt(g.gzindex++) : 0, Tg(g, I);
						} while (0 !== I);
						g.gzhead.hcrc && g.pending > B && (A.adler = gg(A.adler, g.pending_buf, g.pending - B, B));
					}
					g.status = 103;
				}
				if (103 === g.status) {
					if (g.gzhead.hcrc) {
						if (g.pending + 2 > g.pending_buf_size && (qg(A), 0 !== g.pending)) return g.last_flush = -1, hg;
						Tg(g, 255 & A.adler), Tg(g, A.adler >> 8 & 255), A.adler = 0;
					}
					if (g.status = Yg, qg(A), 0 !== g.pending) return g.last_flush = -1, hg;
				}
				if (0 !== A.avail_in || 0 !== g.lookahead || I !== ag && g.status !== pg) {
					let B = 0 === g.level ? Zg(g, I) : g.strategy === fg ? Wg(g, I) : g.strategy === Sg ? zg(g, I) : Xg[g.level].func(g, I);
					if (3 !== B && 4 !== B || (g.status = pg), 1 === B || 3 === B) return 0 === A.avail_out && (g.last_flush = -1), hg;
					if (2 === B && (I === sg ? Eg(g) : I !== ng && (Qg(g, 0, 0, !1), I === og && (Kg(g.head), 0 === g.lookahead && (g.strstart = 0, g.block_start = 0, g.insert = 0))), qg(A), 0 === A.avail_out)) return g.last_flush = -1, hg;
				}
				return I !== rg ? hg : g.wrap <= 0 ? Dg : (2 === g.wrap ? (Tg(g, 255 & A.adler), Tg(g, A.adler >> 8 & 255), Tg(g, A.adler >> 16 & 255), Tg(g, A.adler >> 24 & 255), Tg(g, 255 & A.total_in), Tg(g, A.total_in >> 8 & 255), Tg(g, A.total_in >> 16 & 255), Tg(g, A.total_in >> 24 & 255)) : (_g(g, A.adler >>> 16), _g(g, 65535 & A.adler)), qg(A), g.wrap > 0 && (g.wrap = -g.wrap), 0 !== g.pending ? hg : Dg);
			},
			deflateEnd: (A) => {
				if (AB(A)) return wg;
				const I = A.state.status;
				return A.state = null, I === Yg ? Mg(A, lg) : hg;
			},
			deflateSetDictionary: (A, I) => {
				let g = I.length;
				if (AB(A)) return wg;
				const B = A.state, C = B.wrap;
				if (2 === C || 1 === C && B.status !== Lg || B.lookahead) return wg;
				if (1 === C && (A.adler = Ag(A.adler, I, g, 0)), B.wrap = 0, g >= B.w_size) {
					0 === C && (Kg(B.head), B.strstart = 0, B.block_start = 0, B.insert = 0);
					let A = new Uint8Array(B.w_size);
					A.set(I.subarray(g - B.w_size, g), 0), I = A, g = B.w_size;
				}
				const i = A.avail_in, Q = A.next_in, e = A.input;
				for (A.avail_in = g, A.next_in = 0, A.input = I, vg(B); B.lookahead >= 3;) {
					let A = B.strstart, I = B.lookahead - 2;
					do
						bg(B, A), A++;
					while (--I);
					B.strstart = A, B.lookahead = 2, vg(B);
				}
				return B.strstart += B.lookahead, B.block_start = B.strstart, B.insert = B.lookahead, B.lookahead = 0, B.match_length = B.prev_length = 2, B.match_available = 0, A.next_in = Q, A.input = e, A.avail_in = i, B.wrap = C, hg;
			},
			deflateInfo: "pako deflate (from Nodeca project)"
		}, iB = (A, I) => Object.prototype.hasOwnProperty.call(A, I), QB = function(A) {
			const I = Array.prototype.slice.call(arguments, 1);
			for (; I.length;) {
				const g = I.shift();
				if (g) {
					if ("object" != typeof g) throw new TypeError(g + "must be non-object");
					for (const I in g) iB(g, I) && (A[I] = g[I]);
				}
			}
			return A;
		}, eB = {
			assign: QB,
			flattenChunks: (A) => {
				let I = 0;
				for (let B = 0, C = A.length; B < C; B++) I += A[B].length;
				const g = new Uint8Array(I);
				for (let B = 0, C = 0, i = A.length; B < i; B++) {
					let I = A[B];
					g.set(I, C), C += I.length;
				}
				return g;
			}
		}, tB = !0;
		try {
			String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
		} catch (A) {
			tB = !1;
		}
		EB = /* @__PURE__ */ new Uint8Array(256);
		for (let I = 0; I < 256; I++) EB[I] = I >= 252 ? 6 : I >= 248 ? 5 : I >= 240 ? 4 : I >= 224 ? 3 : I >= 192 ? 2 : 1;
		EB[254] = EB[255] = 1, aB = (A, I) => {
			if (I < 65534 && A.subarray && tB) return String.fromCharCode.apply(null, A.length === I ? A : A.subarray(0, I));
			let g = "";
			for (let B = 0; B < I; B++) g += String.fromCharCode(A[B]);
			return g;
		}, sB = {
			string2buf: (A) => {
				if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return new TextEncoder().encode(A);
				let I, g, B, C, i, Q = A.length, e = 0;
				for (C = 0; C < Q; C++) g = A.charCodeAt(C), 55296 == (64512 & g) && C + 1 < Q && (B = A.charCodeAt(C + 1), 56320 == (64512 & B) && (g = 65536 + (g - 55296 << 10) + (B - 56320), C++)), e += g < 128 ? 1 : g < 2048 ? 2 : g < 65536 ? 3 : 4;
				for (I = new Uint8Array(e), i = 0, C = 0; i < e; C++) g = A.charCodeAt(C), 55296 == (64512 & g) && C + 1 < Q && (B = A.charCodeAt(C + 1), 56320 == (64512 & B) && (g = 65536 + (g - 55296 << 10) + (B - 56320), C++)), g < 128 ? I[i++] = g : g < 2048 ? (I[i++] = 192 | g >>> 6, I[i++] = 128 | 63 & g) : g < 65536 ? (I[i++] = 224 | g >>> 12, I[i++] = 128 | g >>> 6 & 63, I[i++] = 128 | 63 & g) : (I[i++] = 240 | g >>> 18, I[i++] = 128 | g >>> 12 & 63, I[i++] = 128 | g >>> 6 & 63, I[i++] = 128 | 63 & g);
				return I;
			},
			buf2string: (A, I) => {
				const g = I || A.length;
				if ("function" == typeof TextDecoder && TextDecoder.prototype.decode) return new TextDecoder().decode(A.subarray(0, I));
				let B, C;
				const i = new Array(2 * g);
				for (C = 0, B = 0; B < g;) {
					let I = A[B++];
					if (I < 128) {
						i[C++] = I;
						continue;
					}
					let Q = EB[I];
					if (Q > 4) i[C++] = 65533, B += Q - 1;
					else {
						for (I &= 2 === Q ? 31 : 3 === Q ? 15 : 7; Q > 1 && B < g;) I = I << 6 | 63 & A[B++], Q--;
						Q > 1 ? i[C++] = 65533 : I < 65536 ? i[C++] = I : (I -= 65536, i[C++] = 55296 | I >> 10 & 1023, i[C++] = 56320 | 1023 & I);
					}
				}
				return aB(i, C);
			},
			utf8border: (A, I) => {
				(I = I || A.length) > A.length && (I = A.length);
				let g = I - 1;
				for (; g >= 0 && 128 == (192 & A[g]);) g--;
				return g < 0 || 0 === g ? I : g + EB[A[g]] > I ? g : I;
			}
		}, oB = HC, rB = Object.prototype.toString, {Z_NO_FLUSH: nB, Z_SYNC_FLUSH: hB, Z_FULL_FLUSH: DB, Z_FINISH: wB, Z_OK: lB, Z_STREAM_END: cB, Z_DEFAULT_COMPRESSION: yB, Z_DEFAULT_STRATEGY: dB, Z_DEFLATED: fB} = Cg, SB = {
			level: yB,
			method: fB,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: dB,
			legacyHash: !0
		}, bC.prototype.push = function(A, I) {
			const g = this.strm, B = this.options.chunkSize;
			let C, i;
			if (this.ended) return !1;
			for (i = I === ~~I ? I : !0 === I ? wB : nB, "string" == typeof A ? g.input = sB.string2buf(A) : "[object ArrayBuffer]" === rB.call(A) ? g.input = new Uint8Array(A) : g.input = A, g.next_in = 0, g.avail_in = g.input.length;;) if (0 === g.avail_out && (g.output = new Uint8Array(B), g.next_out = 0, g.avail_out = B), (i === hB || i === DB) && g.avail_out <= 6) this.onData(g.output.subarray(0, g.next_out)), g.avail_out = 0;
			else {
				if (C = CB.deflate(g, i), C === cB) return g.next_out > 0 && this.onData(g.output.subarray(0, g.next_out)), C = CB.deflateEnd(this.strm), this.onEnd(C), this.ended = !0, C === lB;
				if (0 !== g.avail_out) {
					if (i > 0 && g.next_out > 0) this.onData(g.output.subarray(0, g.next_out)), g.avail_out = 0;
					else if (0 === g.avail_in) break;
				} else this.onData(g.output);
			}
			return !0;
		}, bC.prototype.onData = function(A) {
			this.chunks.push(A);
		}, bC.prototype.onEnd = function(A) {
			A === lB && (this.result = eB.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, GB = {
			Deflate: bC,
			deflate: qC,
			deflateRaw: xC,
			gzip: TC,
			constants: Cg
		}, NB = 16209, uB = function(A, I) {
			let g, B, C, i, Q, e, t, E, a, s, o, r, n, h, D, w, l, c, y, d, f, S, G, N;
			const u = A.state;
			g = A.next_in, G = A.input, B = g + (A.avail_in - 5), C = A.next_out, N = A.output, i = C - (I - A.avail_out), Q = C + (A.avail_out - 257), e = u.dmax, t = u.wsize, E = u.whave, a = u.wnext, s = u.window, o = u.hold, r = u.bits, n = u.lencode, h = u.distcode, D = (1 << u.lenbits) - 1, w = (1 << u.distbits) - 1;
			A: do {
				r < 15 && (o += G[g++] << r, r += 8, o += G[g++] << r, r += 8), l = n[o & D];
				I: for (;;) {
					if (c = l >>> 24, o >>>= c, r -= c, c = l >>> 16 & 255, 0 === c) N[C++] = 65535 & l;
					else {
						if (!(16 & c)) {
							if (64 & c) {
								if (32 & c) {
									u.mode = 16191;
									break A;
								}
								A.msg = "invalid literal/length code", u.mode = NB;
								break A;
							}
							l = n[(65535 & l) + (o & (1 << c) - 1)];
							continue I;
						}
						for (y = 65535 & l, c &= 15, c && (r < c && (o += G[g++] << r, r += 8), y += o & (1 << c) - 1, o >>>= c, r -= c), r < 15 && (o += G[g++] << r, r += 8, o += G[g++] << r, r += 8), l = h[o & w];;) {
							if (c = l >>> 24, o >>>= c, r -= c, c = l >>> 16 & 255, 16 & c) {
								if (d = 65535 & l, c &= 15, r < c && (o += G[g++] << r, r += 8, r < c && (o += G[g++] << r, r += 8)), d += o & (1 << c) - 1, d > e) {
									A.msg = "invalid distance too far back", u.mode = NB;
									break A;
								}
								if (o >>>= c, r -= c, c = C - i, d > c) {
									if (c = d - c, c > E && u.sane) {
										A.msg = "invalid distance too far back", u.mode = NB;
										break A;
									}
									if (f = 0, S = s, 0 === a) {
										if (f += t - c, c < y) {
											y -= c;
											do
												N[C++] = s[f++];
											while (--c);
											f = C - d, S = N;
										}
									} else if (a < c) {
										if (f += t + a - c, c -= a, c < y) {
											y -= c;
											do
												N[C++] = s[f++];
											while (--c);
											if (f = 0, a < y) {
												c = a, y -= c;
												do
													N[C++] = s[f++];
												while (--c);
												f = C - d, S = N;
											}
										}
									} else if (f += a - c, c < y) {
										y -= c;
										do
											N[C++] = s[f++];
										while (--c);
										f = C - d, S = N;
									}
									for (; y > 2;) N[C++] = S[f++], N[C++] = S[f++], N[C++] = S[f++], y -= 3;
									y && (N[C++] = S[f++], y > 1 && (N[C++] = S[f++]));
								} else {
									f = C - d;
									do
										N[C++] = N[f++], N[C++] = N[f++], N[C++] = N[f++], y -= 3;
									while (y > 2);
									y && (N[C++] = N[f++], y > 1 && (N[C++] = N[f++]));
								}
								break;
							}
							if (64 & c) {
								A.msg = "invalid distance code", u.mode = NB;
								break A;
							}
							l = h[(65535 & l) + (o & (1 << c) - 1)];
						}
					}
					break;
				}
			} while (g < B && C < Q);
			y = r >> 3, g -= y, r -= y << 3, o &= (1 << r) - 1, A.next_in = g, A.next_out = C, A.avail_in = g < B ? B - g + 5 : 5 - (g - B), A.avail_out = C < Q ? Q - C + 257 : 257 - (C - Q), u.hold = o, u.bits = r;
		}, FB = new Uint16Array([
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11,
			13,
			15,
			17,
			19,
			23,
			27,
			31,
			35,
			43,
			51,
			59,
			67,
			83,
			99,
			115,
			131,
			163,
			195,
			227,
			258,
			0,
			0
		]), kB = new Uint8Array([
			16,
			16,
			16,
			16,
			16,
			16,
			16,
			16,
			17,
			17,
			17,
			17,
			18,
			18,
			18,
			18,
			19,
			19,
			19,
			19,
			20,
			20,
			20,
			20,
			21,
			21,
			21,
			21,
			16,
			199,
			75
		]), RB = new Uint16Array([
			1,
			2,
			3,
			4,
			5,
			7,
			9,
			13,
			17,
			25,
			33,
			49,
			65,
			97,
			129,
			193,
			257,
			385,
			513,
			769,
			1025,
			1537,
			2049,
			3073,
			4097,
			6145,
			8193,
			12289,
			16385,
			24577,
			0,
			0
		]), UB = new Uint8Array([
			16,
			16,
			16,
			16,
			17,
			17,
			18,
			18,
			19,
			19,
			20,
			20,
			21,
			21,
			22,
			22,
			23,
			23,
			24,
			24,
			25,
			25,
			26,
			26,
			27,
			27,
			28,
			28,
			29,
			29,
			64,
			64
		]), LB = (A, I, g, B, C, i, Q, e) => {
			const t = e.bits;
			let E, a, s, o, r, n, h = 0, D = 0, w = 0, l = 0, c = 0, y = 0, d = 0, f = 0, S = 0, G = 0, N = null;
			const u = /* @__PURE__ */ new Uint16Array(16), F = /* @__PURE__ */ new Uint16Array(16);
			let k, R, U, L = null;
			for (h = 0; h <= 15; h++) u[h] = 0;
			for (D = 0; D < B; D++) u[I[g + D]]++;
			for (c = t, l = 15; l >= 1 && 0 === u[l]; l--);
			if (c > l && (c = l), 0 === l) return C[i++] = 20971520, C[i++] = 20971520, e.bits = 1, 0;
			for (w = 1; w < l && 0 === u[w]; w++);
			for (c < w && (c = w), f = 1, h = 1; h <= 15; h++) if (f <<= 1, f -= u[h], f < 0) return -1;
			if (f > 0 && (0 === A || 1 !== l)) return -1;
			for (F[1] = 0, h = 1; h < 15; h++) F[h + 1] = F[h] + u[h];
			for (D = 0; D < B; D++) 0 !== I[g + D] && (Q[F[I[g + D]]++] = D);
			if (0 === A ? (N = L = Q, n = 20) : 1 === A ? (N = FB, L = kB, n = 257) : (N = RB, L = UB, n = 0), G = 0, D = 0, h = w, r = i, y = c, d = 0, s = -1, S = 1 << c, o = S - 1, 1 === A && S > 852 || 2 === A && S > 592) return 1;
			for (;;) {
				k = h - d, Q[D] + 1 < n ? (R = 0, U = Q[D]) : Q[D] >= n ? (R = L[Q[D] - n], U = N[Q[D] - n]) : (R = 96, U = 0), E = 1 << h - d, a = 1 << y, w = a;
				do
					a -= E, C[r + (G >> d) + a] = k << 24 | R << 16 | U;
				while (0 !== a);
				for (E = 1 << h - 1; G & E;) E >>= 1;
				if (0 !== E ? (G &= E - 1, G += E) : G = 0, D++, 0 === --u[h]) {
					if (h === l) break;
					h = I[g + Q[D]];
				}
				if (h > c && (G & o) !== s) {
					for (0 === d && (d = c), r += w, y = h - d, f = 1 << y; y + d < l && (f -= u[y + d], !(f <= 0));) y++, f <<= 1;
					if (S += 1 << y, 1 === A && S > 852 || 2 === A && S > 592) return 1;
					s = G & o, C[s] = c << 24 | y << 16 | r - i;
				}
			}
			return 0 !== G && (C[r + G] = h - d << 24 | 4194304), e.bits = c, 0;
		}, {Z_FINISH: YB, Z_BLOCK: pB, Z_TREES: MB, Z_OK: mB, Z_STREAM_END: KB, Z_NEED_DICT: JB, Z_STREAM_ERROR: HB, Z_DATA_ERROR: bB, Z_MEM_ERROR: qB, Z_BUF_ERROR: xB, Z_DEFLATED: TB} = Cg, _B = 16180, OB = 16190, PB = 16191, vB = 16192, ZB = 16194, VB = 16199, jB = 16200, zB = 16206, WB = 16209, XB = (A) => (A >>> 24 & 255) + (A >>> 8 & 65280) + ((65280 & A) << 8) + ((255 & A) << 24), $B = (A) => {
			if (!A) return 1;
			const I = A.state;
			return !I || I.strm !== A || I.mode < _B || I.mode > 16211 ? 1 : 0;
		}, gC = (A, I) => {
			let g;
			if ($B(A)) return HB;
			const B = A.state;
			return I < 0 ? (g = 0, I = -I) : (g = 5 + (I >> 4), I < 48 && (I &= 15)), I && (I < 8 || I > 15) ? HB : (null !== B.window && B.wbits !== I && (B.window = null), B.wrap = g, B.wbits = I, IC(A));
		}, BC = (A, I) => {
			if (!A) return HB;
			const g = new _C();
			A.state = g, g.strm = A, g.window = null, g.mode = _B;
			const B = gC(A, I);
			return B !== mB && (A.state = null), B;
		}, CC = !0, eC = (A) => {
			if (CC) {
				iC = /* @__PURE__ */ new Int32Array(512), QC = /* @__PURE__ */ new Int32Array(32);
				let I = 0;
				for (; I < 144;) A.lens[I++] = 8;
				for (; I < 256;) A.lens[I++] = 9;
				for (; I < 280;) A.lens[I++] = 7;
				for (; I < 288;) A.lens[I++] = 8;
				for (LB(1, A.lens, 0, 288, iC, 0, A.work, { bits: 9 }), I = 0; I < 32;) A.lens[I++] = 5;
				LB(2, A.lens, 0, 32, QC, 0, A.work, { bits: 5 }), CC = !1;
			}
			A.lencode = iC, A.lenbits = 9, A.distcode = QC, A.distbits = 5;
		}, tC = (A, I, g, B) => {
			let C;
			const i = A.state;
			return null === i.window && (i.window = new Uint8Array(1 << i.wbits)), 0 === i.wsize && (i.wsize = 1 << i.wbits, i.wnext = 0, i.whave = 0), B >= i.wsize ? (i.window.set(I.subarray(g - i.wsize, g), 0), i.wnext = 0, i.whave = i.wsize) : (C = i.wsize - i.wnext, C > B && (C = B), i.window.set(I.subarray(g - B, g - B + C), i.wnext), (B -= C) ? (i.window.set(I.subarray(g - B, g), 0), i.wnext = B, i.whave = i.wsize) : (i.wnext += C, i.wnext === i.wsize && (i.wnext = 0), i.whave < i.wsize && (i.whave += C))), 0;
		}, EC = {
			inflateReset: IC = (A) => {
				if ($B(A)) return HB;
				const I = A.state;
				return I.wsize = 0, I.whave = 0, I.wnext = 0, AC(A);
			},
			inflateReset2: gC,
			inflateResetKeep: AC = (A) => {
				if ($B(A)) return HB;
				const I = A.state;
				return A.total_in = A.total_out = I.total = 0, A.msg = "", I.wrap && (A.adler = 1 & I.wrap), I.mode = _B, I.last = 0, I.havedict = 0, I.flags = -1, I.dmax = 32768, I.head = null, I.hold = 0, I.bits = 0, I.lencode = I.lendyn = /* @__PURE__ */ new Int32Array(852), I.distcode = I.distdyn = /* @__PURE__ */ new Int32Array(592), I.sane = 1, I.back = -1, mB;
			},
			inflateInit: (A) => BC(A, 15),
			inflateInit2: BC,
			inflate: (A, I) => {
				let g, B, C, i, Q, e, t, E, a, s, o, r, n, h, D, w, l, c, y, d, f, S, G = 0;
				const N = /* @__PURE__ */ new Uint8Array(4);
				let u, F;
				const k = new Uint8Array([
					16,
					17,
					18,
					0,
					8,
					7,
					9,
					6,
					10,
					5,
					11,
					4,
					12,
					3,
					13,
					2,
					14,
					1,
					15
				]);
				if ($B(A) || !A.output || !A.input && 0 !== A.avail_in) return HB;
				g = A.state, g.mode === PB && (g.mode = vB), Q = A.next_out, C = A.output, t = A.avail_out, i = A.next_in, B = A.input, e = A.avail_in, E = g.hold, a = g.bits, s = e, o = t, S = mB;
				A: for (;;) switch (g.mode) {
					case _B:
						if (0 === g.wrap) {
							g.mode = vB;
							break;
						}
						for (; a < 16;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if (2 & g.wrap && 35615 === E) {
							0 === g.wbits && (g.wbits = 15), g.check = 0, N[0] = 255 & E, N[1] = E >>> 8 & 255, g.check = gg(g.check, N, 2, 0), E = 0, a = 0, g.mode = 16181;
							break;
						}
						if (g.head && (g.head.done = !1), !(1 & g.wrap) || (((255 & E) << 8) + (E >> 8)) % 31) {
							A.msg = "incorrect header check", g.mode = WB;
							break;
						}
						if ((15 & E) !== TB) {
							A.msg = "unknown compression method", g.mode = WB;
							break;
						}
						if (E >>>= 4, a -= 4, f = 8 + (15 & E), 0 === g.wbits && (g.wbits = f), f > 15 || f > g.wbits) {
							A.msg = "invalid window size", g.mode = WB;
							break;
						}
						g.dmax = 1 << g.wbits, g.flags = 0, A.adler = g.check = 1, g.mode = 512 & E ? 16189 : PB, E = 0, a = 0;
						break;
					case 16181:
						for (; a < 16;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if (g.flags = E, (255 & g.flags) !== TB) {
							A.msg = "unknown compression method", g.mode = WB;
							break;
						}
						if (57344 & g.flags) {
							A.msg = "unknown header flags set", g.mode = WB;
							break;
						}
						g.head && (g.head.text = E >> 8 & 1), 512 & g.flags && 4 & g.wrap && (N[0] = 255 & E, N[1] = E >>> 8 & 255, g.check = gg(g.check, N, 2, 0)), E = 0, a = 0, g.mode = 16182;
					case 16182:
						for (; a < 32;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						g.head && (g.head.time = E), 512 & g.flags && 4 & g.wrap && (N[0] = 255 & E, N[1] = E >>> 8 & 255, N[2] = E >>> 16 & 255, N[3] = E >>> 24 & 255, g.check = gg(g.check, N, 4, 0)), E = 0, a = 0, g.mode = 16183;
					case 16183:
						for (; a < 16;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						g.head && (g.head.xflags = 255 & E, g.head.os = E >> 8), 512 & g.flags && 4 & g.wrap && (N[0] = 255 & E, N[1] = E >>> 8 & 255, g.check = gg(g.check, N, 2, 0)), E = 0, a = 0, g.mode = 16184;
					case 16184:
						if (1024 & g.flags) {
							for (; a < 16;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							g.length = E, g.head && (g.head.extra_len = E), 512 & g.flags && 4 & g.wrap && (N[0] = 255 & E, N[1] = E >>> 8 & 255, g.check = gg(g.check, N, 2, 0)), E = 0, a = 0;
						} else g.head && (g.head.extra = null);
						g.mode = 16185;
					case 16185:
						if (1024 & g.flags && (r = g.length, r > e && (r = e), r && (g.head && (f = g.head.extra_len - g.length, g.head.extra || (g.head.extra = new Uint8Array(g.head.extra_len)), g.head.extra.set(B.subarray(i, i + r), f)), 512 & g.flags && 4 & g.wrap && (g.check = gg(g.check, B, r, i)), e -= r, i += r, g.length -= r), g.length)) break A;
						g.length = 0, g.mode = 16186;
					case 16186:
						if (2048 & g.flags) {
							if (0 === e) break A;
							r = 0;
							do
								f = B[i + r++], g.head && f && g.length < 65536 && (g.head.name += String.fromCharCode(f));
							while (f && r < e);
							if (512 & g.flags && 4 & g.wrap && (g.check = gg(g.check, B, r, i)), e -= r, i += r, f) break A;
						} else g.head && (g.head.name = null);
						g.length = 0, g.mode = 16187;
					case 16187:
						if (4096 & g.flags) {
							if (0 === e) break A;
							r = 0;
							do
								f = B[i + r++], g.head && f && g.length < 65536 && (g.head.comment += String.fromCharCode(f));
							while (f && r < e);
							if (512 & g.flags && 4 & g.wrap && (g.check = gg(g.check, B, r, i)), e -= r, i += r, f) break A;
						} else g.head && (g.head.comment = null);
						g.mode = 16188;
					case 16188:
						if (512 & g.flags) {
							for (; a < 16;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							if (4 & g.wrap && E !== (65535 & g.check)) {
								A.msg = "header crc mismatch", g.mode = WB;
								break;
							}
							E = 0, a = 0;
						}
						g.head && (g.head.hcrc = g.flags >> 9 & 1, g.head.done = !0), A.adler = g.check = 0, g.mode = PB;
						break;
					case 16189:
						for (; a < 32;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						A.adler = g.check = XB(E), E = 0, a = 0, g.mode = OB;
					case OB:
						if (0 === g.havedict) return A.next_out = Q, A.avail_out = t, A.next_in = i, A.avail_in = e, g.hold = E, g.bits = a, JB;
						A.adler = g.check = 1, g.mode = PB;
					case PB: if (I === pB || I === MB) break A;
					case vB:
						if (g.last) {
							E >>>= 7 & a, a -= 7 & a, g.mode = zB;
							break;
						}
						for (; a < 3;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						switch (g.last = 1 & E, E >>>= 1, a -= 1, 3 & E) {
							case 0:
								g.mode = 16193;
								break;
							case 1:
								if (eC(g), g.mode = VB, I === MB) {
									E >>>= 2, a -= 2;
									break A;
								}
								break;
							case 2:
								g.mode = 16196;
								break;
							case 3: A.msg = "invalid block type", g.mode = WB;
						}
						E >>>= 2, a -= 2;
						break;
					case 16193:
						for (E >>>= 7 & a, a -= 7 & a; a < 32;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if ((65535 & E) != (E >>> 16 ^ 65535)) {
							A.msg = "invalid stored block lengths", g.mode = WB;
							break;
						}
						if (g.length = 65535 & E, E = 0, a = 0, g.mode = ZB, I === MB) break A;
					case ZB: g.mode = 16195;
					case 16195:
						if (r = g.length, r) {
							if (r > e && (r = e), r > t && (r = t), 0 === r) break A;
							C.set(B.subarray(i, i + r), Q), e -= r, i += r, t -= r, Q += r, g.length -= r;
							break;
						}
						g.mode = PB;
						break;
					case 16196:
						for (; a < 14;) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if (g.nlen = 257 + (31 & E), E >>>= 5, a -= 5, g.ndist = 1 + (31 & E), E >>>= 5, a -= 5, g.ncode = 4 + (15 & E), E >>>= 4, a -= 4, g.nlen > 286 || g.ndist > 30) {
							A.msg = "too many length or distance symbols", g.mode = WB;
							break;
						}
						g.have = 0, g.mode = 16197;
					case 16197:
						for (; g.have < g.ncode;) {
							for (; a < 3;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							g.lens[k[g.have++]] = 7 & E, E >>>= 3, a -= 3;
						}
						for (; g.have < 19;) g.lens[k[g.have++]] = 0;
						if (g.lencode = g.lendyn, g.lenbits = 7, u = { bits: g.lenbits }, S = LB(0, g.lens, 0, 19, g.lencode, 0, g.work, u), g.lenbits = u.bits, S) {
							A.msg = "invalid code lengths set", g.mode = WB;
							break;
						}
						g.have = 0, g.mode = 16198;
					case 16198:
						for (; g.have < g.nlen + g.ndist;) {
							for (; G = g.lencode[E & (1 << g.lenbits) - 1], D = G >>> 24, w = G >>> 16 & 255, l = 65535 & G, !(D <= a);) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							if (l < 16) E >>>= D, a -= D, g.lens[g.have++] = l;
							else {
								if (16 === l) {
									for (F = D + 2; a < F;) {
										if (0 === e) break A;
										e--, E += B[i++] << a, a += 8;
									}
									if (E >>>= D, a -= D, 0 === g.have) {
										A.msg = "invalid bit length repeat", g.mode = WB;
										break;
									}
									f = g.lens[g.have - 1], r = 3 + (3 & E), E >>>= 2, a -= 2;
								} else if (17 === l) {
									for (F = D + 3; a < F;) {
										if (0 === e) break A;
										e--, E += B[i++] << a, a += 8;
									}
									E >>>= D, a -= D, f = 0, r = 3 + (7 & E), E >>>= 3, a -= 3;
								} else {
									for (F = D + 7; a < F;) {
										if (0 === e) break A;
										e--, E += B[i++] << a, a += 8;
									}
									E >>>= D, a -= D, f = 0, r = 11 + (127 & E), E >>>= 7, a -= 7;
								}
								if (g.have + r > g.nlen + g.ndist) {
									A.msg = "invalid bit length repeat", g.mode = WB;
									break;
								}
								for (; r--;) g.lens[g.have++] = f;
							}
						}
						if (g.mode === WB) break;
						if (0 === g.lens[256]) {
							A.msg = "invalid code -- missing end-of-block", g.mode = WB;
							break;
						}
						if (g.lenbits = 9, u = { bits: g.lenbits }, S = LB(1, g.lens, 0, g.nlen, g.lencode, 0, g.work, u), g.lenbits = u.bits, S) {
							A.msg = "invalid literal/lengths set", g.mode = WB;
							break;
						}
						if (g.distbits = 6, g.distcode = g.distdyn, u = { bits: g.distbits }, S = LB(2, g.lens, g.nlen, g.ndist, g.distcode, 0, g.work, u), g.distbits = u.bits, S) {
							A.msg = "invalid distances set", g.mode = WB;
							break;
						}
						if (g.mode = VB, I === MB) break A;
					case VB: g.mode = jB;
					case jB:
						if (e >= 6 && t >= 258) {
							A.next_out = Q, A.avail_out = t, A.next_in = i, A.avail_in = e, g.hold = E, g.bits = a, uB(A, o), Q = A.next_out, C = A.output, t = A.avail_out, i = A.next_in, B = A.input, e = A.avail_in, E = g.hold, a = g.bits, g.mode === PB && (g.back = -1);
							break;
						}
						for (g.back = 0; G = g.lencode[E & (1 << g.lenbits) - 1], D = G >>> 24, w = G >>> 16 & 255, l = 65535 & G, !(D <= a);) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if (w && !(240 & w)) {
							for (c = D, y = w, d = l; G = g.lencode[d + ((E & (1 << c + y) - 1) >> c)], D = G >>> 24, w = G >>> 16 & 255, l = 65535 & G, !(c + D <= a);) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							E >>>= c, a -= c, g.back += c;
						}
						if (E >>>= D, a -= D, g.back += D, g.length = l, 0 === w) {
							g.mode = 16205;
							break;
						}
						if (32 & w) {
							g.back = -1, g.mode = PB;
							break;
						}
						if (64 & w) {
							A.msg = "invalid literal/length code", g.mode = WB;
							break;
						}
						g.extra = 15 & w, g.mode = 16201;
					case 16201:
						if (g.extra) {
							for (F = g.extra; a < F;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							g.length += E & (1 << g.extra) - 1, E >>>= g.extra, a -= g.extra, g.back += g.extra;
						}
						g.was = g.length, g.mode = 16202;
					case 16202:
						for (; G = g.distcode[E & (1 << g.distbits) - 1], D = G >>> 24, w = G >>> 16 & 255, l = 65535 & G, !(D <= a);) {
							if (0 === e) break A;
							e--, E += B[i++] << a, a += 8;
						}
						if (!(240 & w)) {
							for (c = D, y = w, d = l; G = g.distcode[d + ((E & (1 << c + y) - 1) >> c)], D = G >>> 24, w = G >>> 16 & 255, l = 65535 & G, !(c + D <= a);) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							E >>>= c, a -= c, g.back += c;
						}
						if (E >>>= D, a -= D, g.back += D, 64 & w) {
							A.msg = "invalid distance code", g.mode = WB;
							break;
						}
						g.offset = l, g.extra = 15 & w, g.mode = 16203;
					case 16203:
						if (g.extra) {
							for (F = g.extra; a < F;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							g.offset += E & (1 << g.extra) - 1, E >>>= g.extra, a -= g.extra, g.back += g.extra;
						}
						if (g.offset > g.dmax) {
							A.msg = "invalid distance too far back", g.mode = WB;
							break;
						}
						g.mode = 16204;
					case 16204:
						if (0 === t) break A;
						if (r = o - t, g.offset > r) {
							if (r = g.offset - r, r > g.whave && g.sane) {
								A.msg = "invalid distance too far back", g.mode = WB;
								break;
							}
							r > g.wnext ? (r -= g.wnext, n = g.wsize - r) : n = g.wnext - r, r > g.length && (r = g.length), h = g.window;
						} else h = C, n = Q - g.offset, r = g.length;
						r > t && (r = t), t -= r, g.length -= r;
						do
							C[Q++] = h[n++];
						while (--r);
						0 === g.length && (g.mode = jB);
						break;
					case 16205:
						if (0 === t) break A;
						C[Q++] = g.length, t--, g.mode = jB;
						break;
					case zB:
						if (g.wrap) {
							for (; a < 32;) {
								if (0 === e) break A;
								e--, E |= B[i++] << a, a += 8;
							}
							if (o -= t, A.total_out += o, g.total += o, 4 & g.wrap && o && (A.adler = g.check = g.flags ? gg(g.check, C, o, Q - o) : Ag(g.check, C, o, Q - o)), o = t, 4 & g.wrap && (g.flags ? E : XB(E)) !== g.check) {
								A.msg = "incorrect data check", g.mode = WB;
								break;
							}
							E = 0, a = 0;
						}
						g.mode = 16207;
					case 16207:
						if (g.wrap && g.flags) {
							for (; a < 32;) {
								if (0 === e) break A;
								e--, E += B[i++] << a, a += 8;
							}
							if (4 & g.wrap && E !== (4294967295 & g.total)) {
								A.msg = "incorrect length check", g.mode = WB;
								break;
							}
							E = 0, a = 0;
						}
						g.mode = 16208;
					case 16208:
						S = KB;
						break A;
					case WB:
						S = bB;
						break A;
					case 16210: return qB;
					default: return HB;
				}
				return A.next_out = Q, A.avail_out = t, A.next_in = i, A.avail_in = e, g.hold = E, g.bits = a, (g.wsize || o !== A.avail_out && g.mode < WB && (g.mode < zB || I !== YB)) && tC(A, A.output, A.next_out, o - A.avail_out), s -= A.avail_in, o -= A.avail_out, A.total_in += s, A.total_out += o, g.total += o, 4 & g.wrap && o && (A.adler = g.check = g.flags ? gg(g.check, C, o, A.next_out - o) : Ag(g.check, C, o, A.next_out - o)), A.data_type = g.bits + (g.last ? 64 : 0) + (g.mode === PB ? 128 : 0) + (g.mode === VB || g.mode === ZB ? 256 : 0), (0 === s && 0 === o || I === YB) && S === mB && (S = xB), S;
			},
			inflateEnd: (A) => {
				if ($B(A)) return HB;
				let I = A.state;
				return I.window && (I.window = null), A.state = null, mB;
			},
			inflateGetHeader: (A, I) => {
				if ($B(A)) return HB;
				const g = A.state;
				return 2 & g.wrap ? (g.head = I, I.done = !1, mB) : HB;
			},
			inflateSetDictionary: (A, I) => {
				const g = I.length;
				let B, C, i;
				return $B(A) ? HB : (B = A.state, 0 !== B.wrap && B.mode !== OB ? HB : B.mode === OB && (C = 1, C = Ag(C, I, g, 0), C !== B.check) ? bB : (i = tC(A, I, g, g), i ? (B.mode = 16210, qB) : (B.havedict = 1, mB)));
			},
			inflateInfo: "pako inflate (from Nodeca project)"
		}, aC = OC, sC = Object.prototype.toString, {Z_NO_FLUSH: oC, Z_FINISH: rC, Z_OK: nC, Z_STREAM_END: hC, Z_NEED_DICT: DC, Z_STREAM_ERROR: wC, Z_DATA_ERROR: lC, Z_MEM_ERROR: cC, Z_BUF_ERROR: yC} = Cg, dC = {
			chunkSize: 65536,
			windowBits: 15,
			to: ""
		}, PC.prototype.push = function(A, I) {
			const g = this.strm, B = this.options.chunkSize, C = this.options.dictionary;
			let i, Q, e;
			if (this.ended) return !1;
			for (Q = I === ~~I ? I : !0 === I ? rC : oC, "[object ArrayBuffer]" === sC.call(A) ? g.input = new Uint8Array(A) : g.input = A, g.next_in = 0, g.avail_in = g.input.length;;) {
				for (0 === g.avail_out && (g.output = new Uint8Array(B), g.next_out = 0, g.avail_out = B), i = EC.inflate(g, Q), i === DC && C && (i = EC.inflateSetDictionary(g, C), i === nC ? i = EC.inflate(g, Q) : i === lC && (i = DC)); g.avail_in > 0 && i === hC && 2 & g.state.wrap && 0 !== g.state.flags && 0 !== g.input[g.next_in];) EC.inflateReset(g), i = EC.inflate(g, Q);
				switch (i) {
					case wC:
					case lC:
					case DC:
					case cC: return this.onEnd(i), this.ended = !0, !1;
				}
				if (e = g.avail_out, g.next_out && (0 === g.avail_out || i === hC || Q > 0)) if ("string" === this.options.to) {
					let A = sB.utf8border(g.output, g.next_out), I = g.next_out - A, C = sB.buf2string(g.output, A);
					g.next_out = I, g.avail_out = B - I, I && g.output.set(g.output.subarray(A, A + I), 0), this.onData(C);
				} else this.onData(g.output.length === g.next_out ? g.output : g.output.subarray(0, g.next_out)), g.avail_out = 0, g.next_out = 0;
				if (i !== nC && i !== yC || 0 !== e) {
					if (i === hC) return i = EC.inflateEnd(this.strm), this.onEnd(i), this.ended = !0, !0;
					if (0 === g.avail_in) {
						if (Q === rC) return i = EC.inflateEnd(this.strm), this.onEnd(i === nC ? yC : i), this.ended = !0, !1;
						break;
					}
				}
			}
			return !0;
		}, PC.prototype.onData = function(A) {
			this.chunks.push(A);
		}, PC.prototype.onEnd = function(A) {
			A === nC && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = eB.flattenChunks(this.chunks)), this.chunks = [], this.err = A, this.msg = this.strm.msg;
		}, fC = {
			Inflate: PC,
			inflate: vC,
			inflateRaw: ZC,
			ungzip: vC,
			constants: Cg
		}, {Deflate: SC, deflate: GC, deflateRaw: NC, gzip: uC} = GB, {Inflate: FC, inflate: kC, inflateRaw: RC, ungzip: UC} = fC, LC = kC;
	}), Di = t({ default: () => VC }), wi = Q(() => {
		hi(), zA(), VC = class extends TA {
			decodeBlock(A) {
				return LC(new Uint8Array(A)).buffer;
			}
		};
	}), li = t({ default: () => jC }), ci = Q(() => {
		zA(), jC = class extends TA {
			decodeBlock(A) {
				const I = new DataView(A), g = [];
				for (let B = 0; B < A.byteLength; ++B) {
					let A = I.getInt8(B);
					if (A < 0) {
						const C = I.getUint8(B + 1);
						A = -A;
						for (let I = 0; I <= A; ++I) g.push(C);
						B += 1;
					} else {
						for (let C = 0; C <= A; ++C) g.push(I.getUint8(B + C + 1));
						B += A + 1;
					}
				}
				return new Uint8Array(g).buffer;
			}
		};
	}), yi = e((A, I) => {
		(function() {
			var A, g, B, C, i, Q, e, t, E = (A = {
				defaultNoDataValue: -34027999387901484e22,
				decode: function(I, Q) {
					var e = (Q = Q || {}).encodedMaskData || null === Q.encodedMaskData, t = i(I, Q.inputOffset || 0, e), E = null !== Q.noDataValue ? Q.noDataValue : A.defaultNoDataValue, a = g(t, Q.pixelType || Float32Array, Q.encodedMaskData, E, Q.returnMask), s = {
						width: t.width,
						height: t.height,
						pixelData: a.resultPixels,
						minValue: a.minValue,
						maxValue: t.pixels.maxValue,
						noDataValue: E
					};
					return a.resultMask && (s.maskData = a.resultMask), Q.returnEncodedMask && t.mask && (s.encodedMaskData = t.mask.bitset ? t.mask.bitset : null), Q.returnFileInfo && (s.fileInfo = B(t), Q.computeUsedBitDepths && (s.fileInfo.bitDepths = C(t))), s;
				}
			}, g = function(A, I, g, B, C) {
				var i, e = 0, t = A.pixels.numBlocksX, E = A.pixels.numBlocksY, a = Math.floor(A.width / t), s = Math.floor(A.height / E), o = 2 * A.maxZError, r = Number.MAX_VALUE;
				g = g || (A.mask ? A.mask.bitset : null);
				var n, h = new I(A.width * A.height);
				C && g && (n = new Uint8Array(A.width * A.height));
				for (var D, w, l = new Float32Array(a * s), c = 0; c <= E; c++) {
					var y = c !== E ? s : A.height % E;
					if (0 !== y) for (var d = 0; d <= t; d++) {
						var f = d !== t ? a : A.width % t;
						if (0 !== f) {
							var S, G, N, u, F = c * A.width * s + d * a, k = A.width - f, R = A.pixels.blocks[e];
							if (R.encoding < 2 ? (0 === R.encoding ? S = R.rawData : (Q(R.stuffedData, R.bitsPerPixel, R.numValidPixels, R.offset, o, l, A.pixels.maxValue), S = l), G = 0) : N = 2 === R.encoding ? 0 : R.offset, g) for (w = 0; w < y; w++) {
								for (7 & F && (u = g[F >> 3], u <<= 7 & F), D = 0; D < f; D++) 7 & F || (u = g[F >> 3]), 128 & u ? (n && (n[F] = 1), r = r > (i = R.encoding < 2 ? S[G++] : N) ? i : r, h[F++] = i) : (n && (n[F] = 0), h[F++] = B), u <<= 1;
								F += k;
							}
							else if (R.encoding < 2) for (w = 0; w < y; w++) {
								for (D = 0; D < f; D++) r = r > (i = S[G++]) ? i : r, h[F++] = i;
								F += k;
							}
							else for (r = r > N ? N : r, w = 0; w < y; w++) {
								for (D = 0; D < f; D++) h[F++] = N;
								F += k;
							}
							if (1 === R.encoding && G !== R.numValidPixels) throw "Block and Mask do not match";
							e++;
						}
					}
				}
				return {
					resultPixels: h,
					resultMask: n,
					minValue: r
				};
			}, B = function(A) {
				return {
					fileIdentifierString: A.fileIdentifierString,
					fileVersion: A.fileVersion,
					imageType: A.imageType,
					height: A.height,
					width: A.width,
					maxZError: A.maxZError,
					eofOffset: A.eofOffset,
					mask: A.mask ? {
						numBlocksX: A.mask.numBlocksX,
						numBlocksY: A.mask.numBlocksY,
						numBytes: A.mask.numBytes,
						maxValue: A.mask.maxValue
					} : null,
					pixels: {
						numBlocksX: A.pixels.numBlocksX,
						numBlocksY: A.pixels.numBlocksY,
						numBytes: A.pixels.numBytes,
						maxValue: A.pixels.maxValue,
						noDataValue: A.noDataValue
					}
				};
			}, C = function(A) {
				for (var I = A.pixels.numBlocksX * A.pixels.numBlocksY, g = {}, B = 0; B < I; B++) {
					var C = A.pixels.blocks[B];
					0 === C.encoding ? g.float32 = !0 : 1 === C.encoding ? g[C.bitsPerPixel] = !0 : g[0] = !0;
				}
				return Object.keys(g);
			}, i = function(A, I, g) {
				var B = {}, C = new Uint8Array(A, I, 10);
				if (B.fileIdentifierString = String.fromCharCode.apply(null, C), "CntZImage" !== B.fileIdentifierString.trim()) throw "Unexpected file identifier string: " + B.fileIdentifierString;
				I += 10;
				var i = new DataView(A, I, 24);
				if (B.fileVersion = i.getInt32(0, !0), B.imageType = i.getInt32(4, !0), B.height = i.getUint32(8, !0), B.width = i.getUint32(12, !0), B.maxZError = i.getFloat64(16, !0), I += 24, !g) if (i = new DataView(A, I, 16), B.mask = {}, B.mask.numBlocksY = i.getUint32(0, !0), B.mask.numBlocksX = i.getUint32(4, !0), B.mask.numBytes = i.getUint32(8, !0), B.mask.maxValue = i.getFloat32(12, !0), I += 16, B.mask.numBytes > 0) {
					var Q = new Uint8Array(Math.ceil(B.width * B.height / 8)), e = (i = new DataView(A, I, B.mask.numBytes)).getInt16(0, !0), t = 2, E = 0;
					do {
						if (e > 0) for (; e--;) Q[E++] = i.getUint8(t++);
						else {
							var a = i.getUint8(t++);
							for (e = -e; e--;) Q[E++] = a;
						}
						e = i.getInt16(t, !0), t += 2;
					} while (t < B.mask.numBytes);
					if (-32768 !== e || E < Q.length) throw "Unexpected end of mask RLE encoding";
					B.mask.bitset = Q, I += B.mask.numBytes;
				} else 0 === (B.mask.numBytes | B.mask.numBlocksY | B.mask.maxValue) && (B.mask.bitset = new Uint8Array(Math.ceil(B.width * B.height / 8)));
				i = new DataView(A, I, 16), B.pixels = {}, B.pixels.numBlocksY = i.getUint32(0, !0), B.pixels.numBlocksX = i.getUint32(4, !0), B.pixels.numBytes = i.getUint32(8, !0), B.pixels.maxValue = i.getFloat32(12, !0), I += 16;
				var s = B.pixels.numBlocksX, o = B.pixels.numBlocksY, r = s + (B.width % s > 0 ? 1 : 0), n = o + (B.height % o > 0 ? 1 : 0);
				B.pixels.blocks = new Array(r * n);
				for (var h = 0, D = 0; D < n; D++) for (var w = 0; w < r; w++) {
					var l = 0, c = A.byteLength - I;
					i = new DataView(A, I, Math.min(10, c));
					var y = {};
					B.pixels.blocks[h++] = y;
					var d = i.getUint8(0);
					if (l++, y.encoding = 63 & d, y.encoding > 3) throw "Invalid block encoding (" + y.encoding + ")";
					if (2 !== y.encoding) {
						if (0 !== d && 2 !== d) {
							if (d >>= 6, y.offsetType = d, 2 === d) y.offset = i.getInt8(1), l++;
							else if (1 === d) y.offset = i.getInt16(1, !0), l += 2;
							else {
								if (0 !== d) throw "Invalid block offset type";
								y.offset = i.getFloat32(1, !0), l += 4;
							}
							if (1 === y.encoding) if (d = i.getUint8(l), l++, y.bitsPerPixel = 63 & d, d >>= 6, y.numValidPixelsType = d, 2 === d) y.numValidPixels = i.getUint8(l), l++;
							else if (1 === d) y.numValidPixels = i.getUint16(l, !0), l += 2;
							else {
								if (0 !== d) throw "Invalid valid pixel count type";
								y.numValidPixels = i.getUint32(l, !0), l += 4;
							}
						}
						var f;
						if (I += l, 3 !== y.encoding) {
							if (0 === y.encoding) {
								var S = (B.pixels.numBytes - 1) / 4;
								if (S !== Math.floor(S)) throw "uncompressed block has invalid length";
								f = /* @__PURE__ */ new ArrayBuffer(4 * S), new Uint8Array(f).set(new Uint8Array(A, I, 4 * S)), y.rawData = new Float32Array(f), I += 4 * S;
							} else if (1 === y.encoding) {
								var G = Math.ceil(y.numValidPixels * y.bitsPerPixel / 8), N = Math.ceil(G / 4);
								f = /* @__PURE__ */ new ArrayBuffer(4 * N), new Uint8Array(f).set(new Uint8Array(A, I, G)), y.stuffedData = new Uint32Array(f), I += G;
							}
						}
					} else I++;
				}
				return B.eofOffset = I, B;
			}, Q = function(A, I, g, B, C, i, Q) {
				var e, t, E, a = (1 << I) - 1, s = 0, o = 0, r = Math.ceil((Q - B) / C), n = 4 * A.length - Math.ceil(I * g / 8);
				for (A[A.length - 1] <<= 8 * n, e = 0; e < g; e++) {
					if (0 === o && (E = A[s++], o = 32), o >= I) t = E >>> o - I & a, o -= I;
					else {
						var h = I - o;
						t = (E & a) << h & a, t += (E = A[s++]) >>> (o = 32 - h);
					}
					i[e] = t < r ? B + t * C : Q;
				}
				return i;
			}, A), a = function() {
				"use strict";
				var A = function(A, I, g, B, C, i, Q, e) {
					var t, E, a, s, o, r = (1 << g) - 1, n = 0, h = 0, D = 4 * A.length - Math.ceil(g * B / 8);
					if (A[A.length - 1] <<= 8 * D, C) for (t = 0; t < B; t++) 0 === h && (a = A[n++], h = 32), h >= g ? (E = a >>> h - g & r, h -= g) : (E = (a & r) << (s = g - h) & r, E += (a = A[n++]) >>> (h = 32 - s)), I[t] = C[E];
					else for (o = Math.ceil((e - i) / Q), t = 0; t < B; t++) 0 === h && (a = A[n++], h = 32), h >= g ? (E = a >>> h - g & r, h -= g) : (E = (a & r) << (s = g - h) & r, E += (a = A[n++]) >>> (h = 32 - s)), I[t] = E < o ? i + E * Q : e;
				}, I = function(A, I, g, B, C, i, Q, e) {
					var t, E, a, s, o = (1 << g) - 1, r = 0, n = 0, h = 0;
					if (C) for (t = 0; t < B; t++) 0 === n && (a = A[r++], n = 32, h = 0), n >= g ? (E = a >>> h & o, n -= g, h += g) : (E = a >>> h & o, n = 32 - (s = g - n), E |= ((a = A[r++]) & (1 << s) - 1) << g - s, h = s), I[t] = C[E];
					else {
						var D = Math.ceil((e - i) / Q);
						for (t = 0; t < B; t++) 0 === n && (a = A[r++], n = 32, h = 0), n >= g ? (E = a >>> h & o, n -= g, h += g) : (E = a >>> h & o, n = 32 - (s = g - n), E |= ((a = A[r++]) & (1 << s) - 1) << g - s, h = s), I[t] = E < D ? i + E * Q : e;
					}
					return I;
				}, g = {
					HUFFMAN_LUT_BITS_MAX: 12,
					computeChecksumFletcher32: function(A) {
						for (var I = 65535, g = 65535, B = A.length, C = Math.floor(B / 2), i = 0; C;) {
							var Q = C >= 359 ? 359 : C;
							C -= Q;
							do
								I += A[i++] << 8, g += I += A[i++];
							while (--Q);
							I = (65535 & I) + (I >>> 16), g = (65535 & g) + (g >>> 16);
						}
						return 1 & B && (g += I += A[i] << 8), ((g = (65535 & g) + (g >>> 16)) << 16 | (I = (65535 & I) + (I >>> 16))) >>> 0;
					},
					readHeaderInfo: function(A, I) {
						var g = I.ptr, B = new Uint8Array(A, g, 6), C = {};
						if (C.fileIdentifierString = String.fromCharCode.apply(null, B), 0 !== C.fileIdentifierString.lastIndexOf("Lerc2", 0)) throw "Unexpected file identifier string (expect Lerc2 ): " + C.fileIdentifierString;
						g += 6;
						var i, Q = new DataView(A, g, 8), e = Q.getInt32(0, !0);
						if (C.fileVersion = e, g += 4, e >= 3 && (C.checksum = Q.getUint32(4, !0), g += 4), Q = new DataView(A, g, 12), C.height = Q.getUint32(0, !0), C.width = Q.getUint32(4, !0), g += 8, e >= 4 ? (C.numDims = Q.getUint32(8, !0), g += 4) : C.numDims = 1, Q = new DataView(A, g, 40), C.numValidPixel = Q.getUint32(0, !0), C.microBlockSize = Q.getInt32(4, !0), C.blobSize = Q.getInt32(8, !0), C.imageType = Q.getInt32(12, !0), C.maxZError = Q.getFloat64(16, !0), C.zMin = Q.getFloat64(24, !0), C.zMax = Q.getFloat64(32, !0), g += 40, I.headerInfo = C, I.ptr = g, e >= 3 && (i = e >= 4 ? 52 : 48, this.computeChecksumFletcher32(new Uint8Array(A, g - i, C.blobSize - 14)) !== C.checksum)) throw "Checksum failed.";
						return !0;
					},
					checkMinMaxRanges: function(A, I) {
						var g = I.headerInfo, B = this.getDataTypeArray(g.imageType), C = g.numDims * this.getDataTypeSize(g.imageType), i = this.readSubArray(A, I.ptr, B, C), Q = this.readSubArray(A, I.ptr + C, B, C);
						I.ptr += 2 * C;
						var e, t = !0;
						for (e = 0; e < g.numDims; e++) if (i[e] !== Q[e]) {
							t = !1;
							break;
						}
						return g.minValues = i, g.maxValues = Q, t;
					},
					readSubArray: function(A, I, g, B) {
						var C;
						if (g === Uint8Array) C = new Uint8Array(A, I, B);
						else {
							var i = new ArrayBuffer(B);
							new Uint8Array(i).set(new Uint8Array(A, I, B)), C = new g(i);
						}
						return C;
					},
					readMask: function(A, I) {
						var g, B, C = I.ptr, i = I.headerInfo, Q = i.width * i.height, e = i.numValidPixel, t = new DataView(A, C, 4), E = {};
						if (E.numBytes = t.getUint32(0, !0), C += 4, (0 === e || Q === e) && 0 !== E.numBytes) throw "invalid mask";
						if (0 === e) g = new Uint8Array(Math.ceil(Q / 8)), E.bitset = g, B = new Uint8Array(Q), I.pixels.resultMask = B, C += E.numBytes;
						else if (E.numBytes > 0) {
							g = new Uint8Array(Math.ceil(Q / 8));
							var a = (t = new DataView(A, C, E.numBytes)).getInt16(0, !0), s = 2, o = 0, r = 0;
							do {
								if (a > 0) for (; a--;) g[o++] = t.getUint8(s++);
								else for (r = t.getUint8(s++), a = -a; a--;) g[o++] = r;
								a = t.getInt16(s, !0), s += 2;
							} while (s < E.numBytes);
							if (-32768 !== a || o < g.length) throw "Unexpected end of mask RLE encoding";
							B = new Uint8Array(Q);
							var n = 0, h = 0;
							for (h = 0; h < Q; h++) 7 & h ? (n = g[h >> 3], n <<= 7 & h) : n = g[h >> 3], 128 & n && (B[h] = 1);
							I.pixels.resultMask = B, E.bitset = g, C += E.numBytes;
						}
						return I.ptr = C, I.mask = E, !0;
					},
					readDataOneSweep: function(A, I, B, C) {
						var i, Q = I.ptr, e = I.headerInfo, t = e.numDims, E = e.width * e.height, a = e.imageType, s = e.numValidPixel * g.getDataTypeSize(a) * t, o = I.pixels.resultMask;
						if (B === Uint8Array) i = new Uint8Array(A, Q, s);
						else {
							var r = new ArrayBuffer(s);
							new Uint8Array(r).set(new Uint8Array(A, Q, s)), i = new B(r);
						}
						if (i.length === E * t) I.pixels.resultPixels = C ? g.swapDimensionOrder(i, E, t, B, !0) : i;
						else {
							I.pixels.resultPixels = new B(E * t);
							var n = 0, h = 0, D = 0, w = 0;
							if (t > 1) {
								if (C) {
									for (h = 0; h < E; h++) if (o[h]) for (w = h, D = 0; D < t; D++, w += E) I.pixels.resultPixels[w] = i[n++];
								} else for (h = 0; h < E; h++) if (o[h]) for (w = h * t, D = 0; D < t; D++) I.pixels.resultPixels[w + D] = i[n++];
							} else for (h = 0; h < E; h++) o[h] && (I.pixels.resultPixels[h] = i[n++]);
						}
						return Q += s, I.ptr = Q, !0;
					},
					readHuffmanTree: function(A, I) {
						var C = this.HUFFMAN_LUT_BITS_MAX, i = new DataView(A, I.ptr, 16);
						if (I.ptr += 16, i.getInt32(0, !0) < 2) throw "unsupported Huffman version";
						var Q = i.getInt32(4, !0), e = i.getInt32(8, !0), t = i.getInt32(12, !0);
						if (e >= t) return !1;
						var E = new Uint32Array(t - e);
						g.decodeBits(A, I, E);
						for (var a, s, o, r = [], n = e; n < t; n++) r[a = n - (n < Q ? 0 : Q)] = {
							first: E[n - e],
							second: null
						};
						var h = A.byteLength - I.ptr, D = Math.ceil(h / 4), w = /* @__PURE__ */ new ArrayBuffer(4 * D);
						new Uint8Array(w).set(new Uint8Array(A, I.ptr, h));
						var l, c = new Uint32Array(w), y = 0, d = 0;
						for (l = c[0], n = e; n < t; n++) (o = r[a = n - (n < Q ? 0 : Q)].first) > 0 && (r[a].second = l << y >>> 32 - o, 32 - y >= o ? 32 === (y += o) && (y = 0, l = c[++d]) : (y += o - 32, l = c[++d], r[a].second |= l >>> 32 - y));
						var f, S = 0, G = new B();
						for (n = 0; n < r.length; n++) void 0 !== r[n] && (S = Math.max(S, r[n].first));
						f = S >= C ? C : S;
						var N, u, F, k, R, U = [];
						for (n = e; n < t; n++) if ((o = r[a = n - (n < Q ? 0 : Q)].first) > 0) if (N = [o, a], o <= f) for (u = r[a].second << f - o, F = 1 << f - o, s = 0; s < F; s++) U[u | s] = N;
						else for (u = r[a].second, R = G, k = o - 1; k >= 0; k--) u >>> k & 1 ? (R.right || (R.right = new B()), R = R.right) : (R.left || (R.left = new B()), R = R.left), 0 !== k || R.val || (R.val = N[1]);
						return {
							decodeLut: U,
							numBitsLUTQick: f,
							numBitsLUT: S,
							tree: G,
							stuffedData: c,
							srcPtr: d,
							bitPos: y
						};
					},
					readHuffman: function(A, I, B, C) {
						var i, Q, e, t, E, a, s, o, r, n = I.headerInfo.numDims, h = I.headerInfo.height, D = I.headerInfo.width, w = D * h, l = this.readHuffmanTree(A, I), c = l.decodeLut, y = l.tree, d = l.stuffedData, f = l.srcPtr, S = l.bitPos, G = l.numBitsLUTQick, N = l.numBitsLUT, u = 0 === I.headerInfo.imageType ? 128 : 0, F = I.pixels.resultMask, k = 0;
						S > 0 && (f++, S = 0);
						var R, U = d[f], L = 1 === I.encodeMode, Y = new B(w * n), p = Y;
						if (n < 2 || L) {
							for (R = 0; R < n; R++) if (n > 1 && (p = new B(Y.buffer, w * R, w), k = 0), I.headerInfo.numValidPixel === D * h) for (o = 0, a = 0; a < h; a++) for (s = 0; s < D; s++, o++) {
								if (Q = 0, E = t = U << S >>> 32 - G, 32 - S < G && (E = t |= d[f + 1] >>> 64 - S - G), c[E]) Q = c[E][1], S += c[E][0];
								else for (E = t = U << S >>> 32 - N, 32 - S < N && (E = t |= d[f + 1] >>> 64 - S - N), i = y, r = 0; r < N; r++) if (!(i = t >>> N - r - 1 & 1 ? i.right : i.left).left && !i.right) {
									Q = i.val, S = S + r + 1;
									break;
								}
								S >= 32 && (S -= 32, U = d[++f]), e = Q - u, L ? (e += s > 0 ? k : a > 0 ? p[o - D] : k, e &= 255, p[o] = e, k = e) : p[o] = e;
							}
							else for (o = 0, a = 0; a < h; a++) for (s = 0; s < D; s++, o++) if (F[o]) {
								if (Q = 0, E = t = U << S >>> 32 - G, 32 - S < G && (E = t |= d[f + 1] >>> 64 - S - G), c[E]) Q = c[E][1], S += c[E][0];
								else for (E = t = U << S >>> 32 - N, 32 - S < N && (E = t |= d[f + 1] >>> 64 - S - N), i = y, r = 0; r < N; r++) if (!(i = t >>> N - r - 1 & 1 ? i.right : i.left).left && !i.right) {
									Q = i.val, S = S + r + 1;
									break;
								}
								S >= 32 && (S -= 32, U = d[++f]), e = Q - u, L ? (s > 0 && F[o - 1] ? e += k : a > 0 && F[o - D] ? e += p[o - D] : e += k, e &= 255, p[o] = e, k = e) : p[o] = e;
							}
						} else for (o = 0, a = 0; a < h; a++) for (s = 0; s < D; s++) if (o = a * D + s, !F || F[o]) for (R = 0; R < n; R++, o += w) {
							if (Q = 0, E = t = U << S >>> 32 - G, 32 - S < G && (E = t |= d[f + 1] >>> 64 - S - G), c[E]) Q = c[E][1], S += c[E][0];
							else for (E = t = U << S >>> 32 - N, 32 - S < N && (E = t |= d[f + 1] >>> 64 - S - N), i = y, r = 0; r < N; r++) if (!(i = t >>> N - r - 1 & 1 ? i.right : i.left).left && !i.right) {
								Q = i.val, S = S + r + 1;
								break;
							}
							S >= 32 && (S -= 32, U = d[++f]), e = Q - u, p[o] = e;
						}
						I.ptr = I.ptr + 4 * (f + 1) + (S > 0 ? 4 : 0), I.pixels.resultPixels = Y, n > 1 && !C && (I.pixels.resultPixels = g.swapDimensionOrder(Y, w, n, B));
					},
					decodeBits: function(g, B, C, i, Q) {
						var e = B.headerInfo, t = e.fileVersion, E = 0, a = g.byteLength - B.ptr >= 5 ? 5 : g.byteLength - B.ptr, s = new DataView(g, B.ptr, a), o = s.getUint8(0);
						E++;
						var r = o >> 6, n = 0 === r ? 4 : 3 - r, h = (32 & o) > 0, D = 31 & o, w = 0;
						if (1 === n) w = s.getUint8(E), E++;
						else if (2 === n) w = s.getUint16(E, !0), E += 2;
						else {
							if (4 !== n) throw "Invalid valid pixel count type";
							w = s.getUint32(E, !0), E += 4;
						}
						var l, c, y, d, f, S, G, N, u, F = 2 * e.maxZError, k = e.numDims > 1 ? e.maxValues[Q] : e.zMax;
						if (h) {
							for (B.counter.lut++, N = s.getUint8(E), E++, d = Math.ceil((N - 1) * D / 8), f = Math.ceil(d / 4), c = /* @__PURE__ */ new ArrayBuffer(4 * f), y = new Uint8Array(c), B.ptr += E, y.set(new Uint8Array(g, B.ptr, d)), G = new Uint32Array(c), B.ptr += d, u = 0; N - 1 >>> u;) u++;
							d = Math.ceil(w * u / 8), f = Math.ceil(d / 4), c = /* @__PURE__ */ new ArrayBuffer(4 * f), (y = new Uint8Array(c)).set(new Uint8Array(g, B.ptr, d)), l = new Uint32Array(c), B.ptr += d, S = t >= 3 ? function(A, I, g, B, C, i) {
								var Q, e = (1 << I) - 1, t = 0, E = 0, a = 0, s = 0, o = 0, r = 0, n = [], h = Math.ceil((i - B) / C);
								for (E = 0; E < g; E++) 0 === s && (Q = A[t++], s = 32, r = 0), s >= I ? (o = Q >>> r & e, s -= I, r += I) : (o = Q >>> r & e, s = 32 - (a = I - s), o |= ((Q = A[t++]) & (1 << a) - 1) << I - a, r = a), n[E] = o < h ? B + o * C : i;
								return n.unshift(B), n;
							}(G, D, N - 1, i, F, k) : function(A, I, g, B, C, i) {
								var Q, e = (1 << I) - 1, t = 0, E = 0, a = 0, s = 0, o = 0, r = [], n = 4 * A.length - Math.ceil(I * g / 8);
								A[A.length - 1] <<= 8 * n;
								var h = Math.ceil((i - B) / C);
								for (E = 0; E < g; E++) 0 === s && (Q = A[t++], s = 32), s >= I ? (o = Q >>> s - I & e, s -= I) : (o = (Q & e) << (a = I - s) & e, o += (Q = A[t++]) >>> (s = 32 - a)), r[E] = o < h ? B + o * C : i;
								return r.unshift(B), r;
							}(G, D, N - 1, i, F, k), t >= 3 ? I(l, C, u, w, S) : A(l, C, u, w, S);
						} else B.counter.bitstuffer++, u = D, B.ptr += E, u > 0 && (d = Math.ceil(w * u / 8), f = Math.ceil(d / 4), c = /* @__PURE__ */ new ArrayBuffer(4 * f), (y = new Uint8Array(c)).set(new Uint8Array(g, B.ptr, d)), l = new Uint32Array(c), B.ptr += d, t >= 3 ? null == i ? function(A, I, g, B) {
							var C, i, Q, e, t = (1 << g) - 1, E = 0, a = 0, s = 0;
							for (C = 0; C < B; C++) 0 === a && (Q = A[E++], a = 32, s = 0), a >= g ? (i = Q >>> s & t, a -= g, s += g) : (i = Q >>> s & t, a = 32 - (e = g - a), i |= ((Q = A[E++]) & (1 << e) - 1) << g - e, s = e), I[C] = i;
						}(l, C, u, w) : I(l, C, u, w, !1, i, F, k) : null == i ? function(A, I, g, B) {
							var C, i, Q, e, t = (1 << g) - 1, E = 0, a = 0, s = 4 * A.length - Math.ceil(g * B / 8);
							for (A[A.length - 1] <<= 8 * s, C = 0; C < B; C++) 0 === a && (Q = A[E++], a = 32), a >= g ? (i = Q >>> a - g & t, a -= g) : (i = (Q & t) << (e = g - a) & t, i += (Q = A[E++]) >>> (a = 32 - e)), I[C] = i;
						}(l, C, u, w) : A(l, C, u, w, !1, i, F, k));
					},
					readTiles: function(A, I, B, C) {
						var i = I.headerInfo, Q = i.width, e = i.height, t = Q * e, E = i.microBlockSize, a = i.imageType, s = g.getDataTypeSize(a), o = Math.ceil(Q / E), r = Math.ceil(e / E);
						I.pixels.numBlocksY = r, I.pixels.numBlocksX = o, I.pixels.ptr = 0;
						var n, h, D, w, l, c, y, d, f, S, G = 0, N = 0, u = 0, F = 0, k = 0, R = 0, U = 0, L = 0, Y = 0, p = 0, M = 0, m = 0, K = 0, J = 0, H = 0, b = new B(E * E), q = e % E || E, x = Q % E || E, T = i.numDims, _ = I.pixels.resultMask, O = I.pixels.resultPixels, P = i.fileVersion >= 5 ? 14 : 15, v = i.zMax;
						for (u = 0; u < r; u++) for (k = u !== r - 1 ? E : q, F = 0; F < o; F++) for (p = u * Q * E + F * E, M = Q - (R = F !== o - 1 ? E : x), d = 0; d < T; d++) {
							if (T > 1 ? (S = O, p = u * Q * E + F * E, O = new B(I.pixels.resultPixels.buffer, t * d * s, t), v = i.maxValues[d]) : S = null, U = A.byteLength - I.ptr, h = {}, H = 0, L = (n = new DataView(A, I.ptr, Math.min(10, U))).getUint8(0), H++, f = i.fileVersion >= 5 ? 4 & L : 0, Y = L >> 6 & 255, (L >> 2 & P) != (F * E >> 3 & P)) throw "integrity issue";
							if (f && 0 === d) throw "integrity issue";
							if ((l = 3 & L) > 3) throw I.ptr += H, "Invalid block encoding (" + l + ")";
							if (2 !== l) if (0 === l) {
								if (f) throw "integrity issue";
								if (I.counter.uncompressed++, I.ptr += H, m = (m = k * R * s) < (K = A.byteLength - I.ptr) ? m : K, D = new ArrayBuffer(m % s === 0 ? m : m + s - m % s), new Uint8Array(D).set(new Uint8Array(A, I.ptr, m)), w = new B(D), J = 0, _) for (G = 0; G < k; G++) {
									for (N = 0; N < R; N++) _[p] && (O[p] = w[J++]), p++;
									p += M;
								}
								else for (G = 0; G < k; G++) {
									for (N = 0; N < R; N++) O[p++] = w[J++];
									p += M;
								}
								I.ptr += J * s;
							} else if (c = g.getDataTypeUsed(f && a < 6 ? 4 : a, Y), y = g.getOnePixel(h, H, c, n), H += g.getDataTypeSize(c), 3 === l) if (I.ptr += H, I.counter.constantoffset++, _) for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) _[p] && (O[p] = f ? Math.min(v, S[p] + y) : y), p++;
								p += M;
							}
							else for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) O[p] = f ? Math.min(v, S[p] + y) : y, p++;
								p += M;
							}
							else if (I.ptr += H, g.decodeBits(A, I, b, y, d), H = 0, f) if (_) for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) _[p] && (O[p] = b[H++] + S[p]), p++;
								p += M;
							}
							else for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) O[p] = b[H++] + S[p], p++;
								p += M;
							}
							else if (_) for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) _[p] && (O[p] = b[H++]), p++;
								p += M;
							}
							else for (G = 0; G < k; G++) {
								for (N = 0; N < R; N++) O[p++] = b[H++];
								p += M;
							}
							else {
								if (f) if (_) for (G = 0; G < k; G++) for (N = 0; N < R; N++) _[p] && (O[p] = S[p]), p++;
								else for (G = 0; G < k; G++) for (N = 0; N < R; N++) O[p] = S[p], p++;
								I.counter.constant++, I.ptr += H;
							}
						}
						T > 1 && !C && (I.pixels.resultPixels = g.swapDimensionOrder(I.pixels.resultPixels, t, T, B));
					},
					formatFileInfo: function(A) {
						return {
							fileIdentifierString: A.headerInfo.fileIdentifierString,
							fileVersion: A.headerInfo.fileVersion,
							imageType: A.headerInfo.imageType,
							height: A.headerInfo.height,
							width: A.headerInfo.width,
							numValidPixel: A.headerInfo.numValidPixel,
							microBlockSize: A.headerInfo.microBlockSize,
							blobSize: A.headerInfo.blobSize,
							maxZError: A.headerInfo.maxZError,
							pixelType: g.getPixelType(A.headerInfo.imageType),
							eofOffset: A.eofOffset,
							mask: A.mask ? { numBytes: A.mask.numBytes } : null,
							pixels: {
								numBlocksX: A.pixels.numBlocksX,
								numBlocksY: A.pixels.numBlocksY,
								maxValue: A.headerInfo.zMax,
								minValue: A.headerInfo.zMin,
								noDataValue: A.noDataValue
							}
						};
					},
					constructConstantSurface: function(A, I) {
						var g = A.headerInfo.zMax, B = A.headerInfo.zMin, C = A.headerInfo.maxValues, i = A.headerInfo.numDims, Q = A.headerInfo.height * A.headerInfo.width, e = 0, t = 0, E = 0, a = A.pixels.resultMask, s = A.pixels.resultPixels;
						if (a) if (i > 1) {
							if (I) for (e = 0; e < i; e++) for (E = e * Q, g = C[e], t = 0; t < Q; t++) a[t] && (s[E + t] = g);
							else for (t = 0; t < Q; t++) if (a[t]) for (E = t * i, e = 0; e < i; e++) s[E + i] = C[e];
						} else for (t = 0; t < Q; t++) a[t] && (s[t] = g);
						else if (i > 1 && B !== g) if (I) for (e = 0; e < i; e++) for (E = e * Q, g = C[e], t = 0; t < Q; t++) s[E + t] = g;
						else for (t = 0; t < Q; t++) for (E = t * i, e = 0; e < i; e++) s[E + e] = C[e];
						else for (t = 0; t < Q * i; t++) s[t] = g;
					},
					getDataTypeArray: function(A) {
						var I;
						switch (A) {
							case 0:
								I = Int8Array;
								break;
							case 1:
								I = Uint8Array;
								break;
							case 2:
								I = Int16Array;
								break;
							case 3:
								I = Uint16Array;
								break;
							case 4:
								I = Int32Array;
								break;
							case 5:
								I = Uint32Array;
								break;
							case 6:
							default:
								I = Float32Array;
								break;
							case 7: I = Float64Array;
						}
						return I;
					},
					getPixelType: function(A) {
						var I;
						switch (A) {
							case 0:
								I = "S8";
								break;
							case 1:
								I = "U8";
								break;
							case 2:
								I = "S16";
								break;
							case 3:
								I = "U16";
								break;
							case 4:
								I = "S32";
								break;
							case 5:
								I = "U32";
								break;
							case 6:
							default:
								I = "F32";
								break;
							case 7: I = "F64";
						}
						return I;
					},
					isValidPixelValue: function(A, I) {
						if (null == I) return !1;
						var g;
						switch (A) {
							case 0:
								g = I >= -128 && I <= 127;
								break;
							case 1:
								g = I >= 0 && I <= 255;
								break;
							case 2:
								g = I >= -32768 && I <= 32767;
								break;
							case 3:
								g = I >= 0 && I <= 65536;
								break;
							case 4:
								g = I >= -2147483648 && I <= 2147483647;
								break;
							case 5:
								g = I >= 0 && I <= 4294967296;
								break;
							case 6:
								g = I >= -34027999387901484e22 && I <= 34027999387901484e22;
								break;
							case 7:
								g = I >= -17976931348623157e292 && I <= 17976931348623157e292;
								break;
							default: g = !1;
						}
						return g;
					},
					getDataTypeSize: function(A) {
						var I = 0;
						switch (A) {
							case 0:
							case 1:
								I = 1;
								break;
							case 2:
							case 3:
								I = 2;
								break;
							case 4:
							case 5:
							case 6:
								I = 4;
								break;
							case 7:
								I = 8;
								break;
							default: I = A;
						}
						return I;
					},
					getDataTypeUsed: function(A, I) {
						var g = A;
						switch (A) {
							case 2:
							case 4:
								g = A - I;
								break;
							case 3:
							case 5:
								g = A - 2 * I;
								break;
							case 6:
								g = 0 === I ? A : 1 === I ? 2 : 1;
								break;
							case 7:
								g = 0 === I ? A : A - 2 * I + 1;
								break;
							default: g = A;
						}
						return g;
					},
					getOnePixel: function(A, I, g, B) {
						var C = 0;
						switch (g) {
							case 0:
								C = B.getInt8(I);
								break;
							case 1:
								C = B.getUint8(I);
								break;
							case 2:
								C = B.getInt16(I, !0);
								break;
							case 3:
								C = B.getUint16(I, !0);
								break;
							case 4:
								C = B.getInt32(I, !0);
								break;
							case 5:
								C = B.getUInt32(I, !0);
								break;
							case 6:
								C = B.getFloat32(I, !0);
								break;
							case 7:
								C = B.getFloat64(I, !0);
								break;
							default: throw "the decoder does not understand this pixel type";
						}
						return C;
					},
					swapDimensionOrder: function(A, I, g, B, C) {
						var i = 0, Q = 0, e = 0, t = 0, E = A;
						if (g > 1) if (E = new B(I * g), C) for (i = 0; i < I; i++) for (t = i, e = 0; e < g; e++, t += I) E[t] = A[Q++];
						else for (i = 0; i < I; i++) for (t = i, e = 0; e < g; e++, t += I) E[Q++] = A[t];
						return E;
					}
				}, B = function(A, I, g) {
					this.val = A, this.left = I, this.right = g;
				};
				return {
					decode: function(A, I) {
						var B = (I = I || {}).noDataValue, C = 0, i = {};
						if (i.ptr = I.inputOffset || 0, i.pixels = {}, g.readHeaderInfo(A, i)) {
							var Q = i.headerInfo, e = Q.fileVersion, t = g.getDataTypeArray(Q.imageType);
							if (e > 5) throw "unsupported lerc version 2." + e;
							g.readMask(A, i), Q.numValidPixel === Q.width * Q.height || i.pixels.resultMask || (i.pixels.resultMask = I.maskData);
							var E = Q.width * Q.height;
							i.pixels.resultPixels = new t(E * Q.numDims), i.counter = {
								onesweep: 0,
								uncompressed: 0,
								lut: 0,
								bitstuffer: 0,
								constant: 0,
								constantoffset: 0
							};
							var a, s = !I.returnPixelInterleavedDims;
							if (0 !== Q.numValidPixel) if (Q.zMax === Q.zMin) g.constructConstantSurface(i, s);
							else if (e >= 4 && g.checkMinMaxRanges(A, i)) g.constructConstantSurface(i, s);
							else {
								var o = new DataView(A, i.ptr, 2), r = o.getUint8(0);
								if (i.ptr++, r) g.readDataOneSweep(A, i, t, s);
								else if (e > 1 && Q.imageType <= 1 && Math.abs(Q.maxZError - .5) < 1e-5) {
									var n = o.getUint8(1);
									if (i.ptr++, i.encodeMode = n, n > 2 || e < 4 && n > 1) throw "Invalid Huffman flag " + n;
									n ? g.readHuffman(A, i, t, s) : g.readTiles(A, i, t, s);
								} else g.readTiles(A, i, t, s);
							}
							i.eofOffset = i.ptr, I.inputOffset ? (a = i.headerInfo.blobSize + I.inputOffset - i.ptr, Math.abs(a) >= 1 && (i.eofOffset = I.inputOffset + i.headerInfo.blobSize)) : (a = i.headerInfo.blobSize - i.ptr, Math.abs(a) >= 1 && (i.eofOffset = i.headerInfo.blobSize));
							var h = {
								width: Q.width,
								height: Q.height,
								pixelData: i.pixels.resultPixels,
								minValue: Q.zMin,
								maxValue: Q.zMax,
								validPixelCount: Q.numValidPixel,
								dimCount: Q.numDims,
								dimStats: {
									minValues: Q.minValues,
									maxValues: Q.maxValues
								},
								maskData: i.pixels.resultMask
							};
							if (i.pixels.resultMask && g.isValidPixelValue(Q.imageType, B)) {
								var D = i.pixels.resultMask;
								for (C = 0; C < E; C++) D[C] || (h.pixelData[C] = B);
								h.noDataValue = B;
							}
							return i.noDataValue = B, I.returnFileInfo && (h.fileInfo = g.formatFileInfo(i)), h;
						}
					},
					getBandCount: function(A) {
						for (var I = 0, B = 0, C = {
							ptr: 0,
							pixels: {}
						}; B < A.byteLength - 58;) g.readHeaderInfo(A, C), B += C.headerInfo.blobSize, I++, C.ptr = B;
						return I;
					}
				};
			}(), s = (e = /* @__PURE__ */ new ArrayBuffer(4), t = new Uint8Array(e), new Uint32Array(e)[0] = 1, 1 === t[0]), o = { decode: function(A, I) {
				if (!s) throw "Big endian system is not supported.";
				var g, B, C = (I = I || {}).inputOffset || 0, i = new Uint8Array(A, C, 10), Q = String.fromCharCode.apply(null, i);
				if ("CntZImage" === Q.trim()) g = E, B = 1;
				else {
					if ("Lerc2" !== Q.substring(0, 5)) throw "Unexpected file identifier string: " + Q;
					g = a, B = 2;
				}
				for (var e, t, o, r, n, h, D = 0, w = A.byteLength - 10, l = [], c = {
					width: 0,
					height: 0,
					pixels: [],
					pixelType: I.pixelType,
					mask: null,
					statistics: []
				}, y = 0; C < w;) {
					var d = g.decode(A, {
						inputOffset: C,
						encodedMaskData: e,
						maskData: o,
						returnMask: 0 === D,
						returnEncodedMask: 0 === D,
						returnFileInfo: !0,
						returnPixelInterleavedDims: I.returnPixelInterleavedDims,
						pixelType: I.pixelType || null,
						noDataValue: I.noDataValue || null
					});
					C = d.fileInfo.eofOffset, o = d.maskData, 0 === D && (e = d.encodedMaskData, c.width = d.width, c.height = d.height, c.dimCount = d.dimCount || 1, c.pixelType = d.pixelType || d.fileInfo.pixelType, c.mask = o), B > 1 && (o && l.push(o), d.fileInfo.mask && d.fileInfo.mask.numBytes > 0 && y++), D++, c.pixels.push(d.pixelData), c.statistics.push({
						minValue: d.minValue,
						maxValue: d.maxValue,
						noDataValue: d.noDataValue,
						dimStats: d.dimStats
					});
				}
				if (B > 1 && y > 1) {
					for (h = c.width * c.height, c.bandMasks = l, (o = new Uint8Array(h)).set(l[0]), r = 1; r < l.length; r++) for (t = l[r], n = 0; n < h; n++) o[n] = o[n] & t[n];
					c.maskData = o;
				}
				return c;
			} };
			"function" == typeof define && define.amd ? define([], function() {
				return o;
			}) : void 0 !== I && I.exports ? I.exports = o : this.Lerc = o;
		})();
	}), di = Q(() => {
		$C = { env: { emscripten_notify_memory_growth: (A) => {
			XC = new Uint8Array(WC.exports.memory.buffer);
		} } }, Ai = class {
			init() {
				return zC || (zC = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${Ii}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, $C)).then(this._init) : WebAssembly.instantiate(Buffer.from(Ii, "base64"), $C).then(this._init));
			}
			_init(A) {
				WC = A.instance, $C.env.emscripten_notify_memory_growth(0);
			}
			decode(A, I = 0) {
				if (!WC) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const g = A.byteLength, B = WC.exports.malloc(g);
				XC.set(A, B), I = I || Number(WC.exports.ZSTD_findDecompressedSize(B, g));
				const C = WC.exports.malloc(I), i = WC.exports.ZSTD_decompress(C, I, B, g), Q = XC.slice(C, C + i);
				return WC.exports.free(B), WC.exports.free(C), Q;
			}
		}, Ii = "AGFzbQEAAAABoAEUYAF/AGADf39/AGACf38AYAF/AX9gBX9/f39/AX9gA39/fwF/YAR/f39/AX9gAn9/AX9gAAF/YAd/f39/f39/AX9gB39/f39/f38AYAR/f39/AX5gAn9/AX5gBn9/f39/fwBgDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADJyYDAAMACAQJBQEHBwADBgoLBAQDBAEABgUMBQ0OAQEBDxAREgYAEwQFAXABAgIFBwEBggKAgAIGCAF/AUGgnwQLB9MBCgZtZW1vcnkCAAxaU1REX2lzRXJyb3IADRlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplABkPWlNURF9kZWNvbXByZXNzACQGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAJQkHAQBBAQsBJgwBCgqtkgMm1ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALCAAgAEGIf0sLxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgufAwIBfgF/AkACQAJAAkACQAJAQQEgBCADa3QiCEEBaw4IAAEEAgQEBAMECyAGQRh0IANBEHRqIQMDQCABIAJGDQUgACABLQAAIgQgBEEIdCAFciAGQQFGGyADcjYBACABQQFqIQEgAEEEaiEADAALAAsgBkEYdCADQRB0aiEDA0AgASACRg0EIAAgAS0AACIEIARBCHQgBXIgBkEBRhsgA3IiBDYBBCAAIAQ2AQAgAUEBaiEBIABBCGohAAwACwALA0AgASACRg0DIAAgAS0AACADIAUgBhAQIgc3AQggACAHNwEAIAFBAWohASAAQRBqIQAMAAsACwNAIAEgAkYNAiAAIAEtAAAgAyAFIAYQECIHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIAFBAWohASAAQSBqIQAMAAsACwNAIAEgAkYNASAAIAhBAnRqIQQgAS0AACADIAUgBhAQIQcDQCAAIARGRQRAIAAgBzcBGCAAIAc3ARAgACAHNwEIIAAgBzcBACAAQSBqIQAMAQsLIAFBAWohASAEIQAMAAsACwsmACADQRh0IAFBEHRqIAAgAEEIdCACciADQQFGG3KtQoGAgIAQfgu7BgEKfyMAQSBrIgUkACAELwECIQsgBUEMaiACIAMQCCIDQYh/TQRAIARBBGohCCAAIAFqIQkCQAJAAkAgAUEETwRAIAlBA2shDUEAIAtrQR9xIQwgBSgCFCEDIAUoAhghByAFKAIcIQ4gBSgCDCEGIAUoAhAhBANAIARBIEsEQEGwGiEDDAQLAkAgAyAOTwRAIARBB3EhAiAEQQN2IQZBASEEDAELIAMgB0YNBCAEIARBA3YiAiADIAdrIAMgAmsgB08iBBsiBkEDdGshAgsgAyAGayIDKAAAIQYgBEUgACANT3INAiAIIAYgAnQgDHZBAXRqIgQtAAAhCiAAIAQtAAE6AAAgCCAGIAIgCmoiAnQgDHZBAXRqIgQtAAAhCiAAIAQtAAE6AAEgAiAKaiEEIABBAmohAAwACwALIAUoAhAiBEEhTwRAIAVBsBo2AhQMAwsgBSgCFCIDIAUoAhxPBEAgBSAEQQdxIgI2AhAgBSADIARBA3ZrIgM2AhQgBSADKAAANgIMIAIhBAwDCyADIAUoAhgiAkYNAiAFIAQgAyACayAEQQN2IgQgAyAEayACSRsiAkEDdGsiBDYCECAFIAMgAmsiAjYCFCAFIAIoAAA2AgwMAgsgAiEECyAFIAQ2AhAgBSADNgIUIAUgBjYCDAtBACALa0EfcSEHA0ACQCAEQSFPBEAgBUGwGjYCFAwBCyAFAn8gBSgCFCICIAUoAhxPBEAgBSACIARBA3ZrIgM2AhRBASEGIARBB3EMAQsgAiAFKAIYIgNGDQEgBSACIARBA3YiBiACIANrIAIgBmsgA08iBhsiAmsiAzYCFCAEIAJBA3RrCyIENgIQIAUgAygAACICNgIMIAZFIAAgCU9yDQAgCCACIAR0IAd2QQF0aiICLQABIQMgBSAEIAItAABqNgIQIAAgAzoAACAAQQFqIQAgBSgCECEEDAELCwNAIAAgCU9FBEAgCCAFKAIMIAUoAhAiAnQgB3ZBAXRqIgMtAAEhBCAFIAIgAy0AAGo2AhAgACAEOgAAIABBAWohAAwBCwtBbEFsIAEgBSgCEEEgRxsgBSgCFCAFKAIYRxshAwsgBUEgaiQAIAML/SEBGX8jAEHQAGsiBSQAQWwhBgJAIAFBBkkgA0EKSXINAAJAIAMgAi8ABCIHIAIvAAAiCiACLwACIglqakEGaiILSQ0AIAAgAUEDakECdiIMaiIIIAxqIg0gDGoiDCAAIAFqIhFLDQAgBC8BAiEOIAVBPGogAkEGaiICIAoQCCIGQYh/Sw0BIAVBKGogAiAKaiICIAkQCCIGQYh/Sw0BIAVBFGogAiAJaiICIAcQCCIGQYh/Sw0BIAUgAiAHaiADIAtrEAgiBkGIf0sNASAEQQRqIQogEUEDayESAkAgESAMa0EESQRAIAwhAyANIQIgCCEEDAELQQAgDmtBH3EhBkEAIQkgDCEDIA0hAiAIIQQDQCAJQQFxIAMgEk9yDQEgACAKIAUoAjwiCSAFKAJAIgt0IAZ2QQJ0aiIHLwEAOwAAIActAAIhECAHLQADIQ8gBCAKIAUoAigiEyAFKAIsIhR0IAZ2QQJ0aiIHLwEAOwAAIActAAIhFSAHLQADIRYgAiAKIAUoAhQiFyAFKAIYIhh0IAZ2QQJ0aiIHLwEAOwAAIActAAIhGSAHLQADIRogAyAKIAUoAgAiGyAFKAIEIhx0IAZ2QQJ0aiIHLwEAOwAAIActAAIhHSAHLQADIQcgACAPaiIPIAogCSALIBBqIgl0IAZ2QQJ0aiIALwEAOwAAIAUgCSAALQACajYCQCAALQADIQkgBCAWaiIEIAogEyAUIBVqIgt0IAZ2QQJ0aiIALwEAOwAAIAUgCyAALQACajYCLCAALQADIQsgAiAaaiICIAogFyAYIBlqIhB0IAZ2QQJ0aiIALwEAOwAAIAUgECAALQACajYCGCAALQADIRAgAyAHaiIHIAogGyAcIB1qIgB0IAZ2QQJ0aiIDLwEAOwAAIAUgACADLQACajYCBCAJIA9qIQAgBCALaiEEIAIgEGohAiAHIAMtAANqIQMgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQkMAAsACyAAIAhLIAQgDUtyDQBBbCEGIAIgDEsNAQJAAkAgCCAAayIJQQRPBEAgCEEDayEQQQAgDmtBH3EhCyAFKAJAIQYDQCAGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQMgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgEE9yDQIgACAKIAkgBnQgC3ZBAnRqIgYvAQA7AAAgBSAFKAJAIAYtAAJqIgc2AkAgACAGLQADaiIJIAogBSgCPCAHdCALdkECdGoiAC8BADsAACAFIAUoAkAgAC0AAmoiBjYCQCAJIAAtAANqIQAMAAsACyAFKAJAIgZBIU8EQCAFQbAaNgJEDAILIAUoAkQiCyAFKAJMTwRAIAUgBkEHcSIHNgJAIAUgCyAGQQN2ayIGNgJEIAUgBigAADYCPCAHIQYMAgsgCyAFKAJIIgdGDQEgBSAGIAsgB2sgBkEDdiIGIAsgBmsgB0kbIgdBA3RrIgY2AkAgBSALIAdrIgc2AkQgBSAHKAAANgI8DAELIAggAGshCQsCQCAJQQJJDQAgCEECayELQQAgDmtBH3EhEANAAkAgBkEhTwRAIAVBsBo2AkQMAQsgBQJ/IAUoAkQiByAFKAJMTwRAIAUgByAGQQN2ayIJNgJEQQEhByAGQQdxDAELIAcgBSgCSCIJRg0BIAUgByAGQQN2Ig8gByAJayAHIA9rIAlPIgcbIg9rIgk2AkQgBiAPQQN0awsiBjYCQCAFIAkoAAAiCTYCPCAHRSAAIAtLcg0AIAAgCiAJIAZ0IBB2QQJ0aiIHLwEAOwAAIAUgBSgCQCAHLQACaiIGNgJAIAAgBy0AA2ohAAwBCwsDQCAAIAtLDQEgACAKIAUoAjwgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAALAAsCQCAAIAhPDQAgACAKIAUoAjwgBnRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAJAIAAtAAJqDAELIAUoAkAiCEEfSw0BQSAgCCAALQACaiIAIABBIE8bCzYCQAsCQAJAIA0gBGsiBkEETwRAIA1BA2shCUEAIA5rQR9xIQcgBSgCLCEAA0AgAEEhTwRAIAVBsBo2AjAMAwsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhCCAAQQdxDAELIAggBSgCNCIGRg0DIAUgCCAAQQN2IgsgCCAGayAIIAtrIAZPIggbIgtrIgY2AjAgACALQQN0awsiADYCLCAFIAYoAAAiBjYCKCAIRSAEIAlPcg0CIAQgCiAGIAB0IAd2QQJ0aiIALwEAOwAAIAUgBSgCLCAALQACaiIINgIsIAQgAC0AA2oiBiAKIAUoAiggCHQgB3ZBAnRqIgQvAQA7AAAgBSAFKAIsIAQtAAJqIgA2AiwgBiAELQADaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwCCyAFKAIwIgcgBSgCOE8EQCAFIABBB3EiCDYCLCAFIAcgAEEDdmsiADYCMCAFIAAoAAA2AiggCCEADAILIAcgBSgCNCIIRg0BIAUgACAHIAhrIABBA3YiACAHIABrIAhJGyIIQQN0ayIANgIsIAUgByAIayIINgIwIAUgCCgAADYCKAwBCyANIARrIQYLAkAgBkECSQ0AIA1BAmshCUEAIA5rQR9xIQsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgggBSgCOE8EQCAFIAggAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAIIAUoAjQiBkYNASAFIAggAEEDdiIHIAggBmsgCCAHayAGTyIHGyIIayIGNgIwIAAgCEEDdGsLIgA2AiwgBSAGKAAAIgg2AiggB0UgBCAJS3INACAEIAogCCAAdCALdkECdGoiCC8BADsAACAFIAUoAiwgCC0AAmoiADYCLCAEIAgtAANqIQQMAQsLA0AgBCAJSw0BIAQgCiAFKAIoIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwACwALAkAgBCANTw0AIAQgCiAFKAIoIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCLCAALQACagwBCyAFKAIsIgRBH0sNAUEgIAQgAC0AAmoiACAAQSBPGws2AiwLAkACQCAMIAJrIgZBBE8EQCAMQQNrIQdBACAOa0EfcSEIIAUoAhghAANAIABBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQkgAEEHcQwBCyAEIAUoAiAiDUYNAyAFIAQgAEEDdiIGIAQgDWsgBCAGayANTyIJGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCUUgAiAHT3INAiACIAogBCAAdCAIdkECdGoiAC8BADsAACAFIAUoAhggAC0AAmoiBDYCGCACIAAtAANqIg0gCiAFKAIUIAR0IAh2QQJ0aiICLwEAOwAAIAUgBSgCGCACLQACaiIANgIYIA0gAi0AA2ohAgwACwALIAUoAhgiAEEhTwRAIAVBsBo2AhwMAgsgBSgCHCIIIAUoAiRPBEAgBSAAQQdxIgQ2AhggBSAIIABBA3ZrIgA2AhwgBSAAKAAANgIUIAQhAAwCCyAIIAUoAiAiBEYNASAFIAAgCCAEayAAQQN2IgAgCCAAayAESRsiBEEDdGsiADYCGCAFIAggBGsiBDYCHCAFIAQoAAA2AhQMAQsgDCACayEGCwJAIAZBAkkNACAMQQJrIQ1BACAOa0EfcSEHA0ACQCAAQSFPBEAgBUGwGjYCHAwBCyAFAn8gBSgCHCIEIAUoAiRPBEAgBSAEIABBA3ZrIgY2AhxBASEIIABBB3EMAQsgBCAFKAIgIghGDQEgBSAEIABBA3YiBiAEIAhrIAQgBmsgCE8iCBsiBGsiBjYCHCAAIARBA3RrCyIANgIYIAUgBigAACIENgIUIAhFIAIgDUtyDQAgAiAKIAQgAHQgB3ZBAnRqIgQvAQA7AAAgBSAFKAIYIAQtAAJqIgA2AhggAiAELQADaiECDAELCwNAIAIgDUsNASACIAogBSgCFCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAAsACwJAIAIgDE8NACACIAogBSgCFCAAdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAhggAC0AAmoMAQsgBSgCGCICQR9LDQFBICACIAAtAAJqIgAgAEEgTxsLNgIYCwJAIBEgA2tBBE8EQEEAIA5rQR9xIQQgBSgCBCEAA0AgAEEhTwRAIAVBsBo2AggMAwsgBQJ/IAUoAggiAiAFKAIQTwRAIAUgAiAAQQN2ayIGNgIIQQEhAiAAQQdxDAELIAIgBSgCDCIMRg0DIAUgAiAAQQN2IgggAiAMayACIAhrIAxPIgIbIgxrIgY2AgggACAMQQN0awsiADYCBCAFIAYoAAAiDDYCACACRSADIBJPcg0CIAMgCiAMIAB0IAR2QQJ0aiIALwEAOwAAIAUgBSgCBCAALQACaiICNgIEIAMgAC0AA2oiAyAKIAUoAgAgAnQgBHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsCQCARIANrQQJJDQAgEUECayEEQQAgDmtBH3EhDANAAkAgAEEhTwRAIAVBsBo2AggMAQsgBQJ/IAUoAggiAiAFKAIQTwRAIAUgAiAAQQN2ayIGNgIIQQEhCSAAQQdxDAELIAIgBSgCDCIIRg0BIAUgAiAAQQN2Ig0gAiAIayACIA1rIAhPIgkbIgJrIgY2AgggACACQQN0awsiADYCBCAFIAYoAAAiAjYCACAJRSADIARLcg0AIAMgCiACIAB0IAx2QQJ0aiICLwEAOwAAIAUgBSgCBCACLQACaiIANgIEIAMgAi0AA2ohAwwBCwsDQCADIARLDQEgAyAKIAUoAgAgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAALAAsCQCADIBFPDQAgAyAKIAUoAgAgAHRBACAOa3ZBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAUoAgQgAi0AAmohAAwBCyAFKAIEIgBBH0sNAEEgIAAgAi0AAmoiACAAQSBPGyEAC0FsQWxBbEFsQWxBbEFsQWwgASAAQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEGDAELQWwhBgsgBUHQAGokACAGCxkAIAAoAgggACgCEEkEQEEDDwsgABAMQQAL8xwBFn8jAEHQAGsiBSQAQWwhCAJAIAFBBkkgA0EKSXINAAJAIAMgAi8ABCIGIAIvAAAiCiACLwACIglqakEGaiISSQ0AIAAgAUEDakECdiILaiIHIAtqIg4gC2oiCyAAIAFqIg9LDQAgBC8BAiEMIAVBPGogAkEGaiICIAoQCCIIQYh/Sw0BIAVBKGogAiAKaiICIAkQCCIIQYh/Sw0BIAVBFGogAiAJaiICIAYQCCIIQYh/Sw0BIAUgAiAGaiADIBJrEAgiCEGIf0sNASAEQQRqIQogD0EDayESAkAgDyALa0EESQRAIAshAyAOIQIgByEEDAELQQAgDGtBH3EhCEEAIQYgCyEDIA4hAiAHIQQDQCAGQQFxIAMgEk9yDQEgCiAFKAI8IgYgBSgCQCIJdCAIdkEBdGoiDS0AACEQIAAgDS0AAToAACAKIAUoAigiDSAFKAIsIhF0IAh2QQF0aiITLQAAIRUgBCATLQABOgAAIAogBSgCFCITIAUoAhgiFnQgCHZBAXRqIhQtAAAhFyACIBQtAAE6AAAgCiAFKAIAIhQgBSgCBCIYdCAIdkEBdGoiGS0AACEaIAMgGS0AAToAACAKIAYgCSAQaiIGdCAIdkEBdGoiCS0AASEQIAUgBiAJLQAAajYCQCAAIBA6AAEgCiANIBEgFWoiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AiwgBCANOgABIAogEyAWIBdqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIYIAIgDToAASAKIBQgGCAaaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCBCADIA06AAEgA0ECaiEDIAJBAmohAiAEQQJqIQQgAEECaiEAIAVBPGoQEyAFQShqEBNyIAVBFGoQE3IgBRATckEARyEGDAALAAsgACAHSyAEIA5Lcg0AQWwhCCACIAtLDQECQCAHIABrQQROBEAgB0EDayEQQQAgDGtBH3EhDQNAIAUoAkAiBkEhTwRAIAVBsBo2AkQMAwsgBQJ/IAUoAkQiCCAFKAJMTwRAIAUgCCAGQQN2ayIINgJEQQEhCSAGQQdxDAELIAggBSgCSCIJRg0DIAUgCCAGQQN2IhEgCCAJayAIIBFrIAlPIgkbIhFrIgg2AkQgBiARQQN0awsiBjYCQCAFIAgoAAAiCDYCPCAJRSAAIBBPcg0CIAogCCAGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAAgCiAFKAI8IAUoAkAiBnQgDXZBAXRqIggtAAEhCSAFIAYgCC0AAGo2AkAgACAJOgABIABBAmohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAQsgBSgCRCIJIAUoAkxPBEAgBSAGQQdxIgg2AkAgBSAJIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAghBgwBCyAJIAUoAkgiCEYNACAFIAYgCSAIayAGQQN2IgYgCSAGayAISRsiCEEDdGsiBjYCQCAFIAkgCGsiCDYCRCAFIAgoAAA2AjwLQQAgDGtBH3EhCANAAkAgBkEhTwRAIAVBsBo2AkQMAQsgBQJ/IAUoAkQiCSAFKAJMTwRAIAUgCSAGQQN2ayIMNgJEQQEhCSAGQQdxDAELIAkgBSgCSCIMRg0BIAUgCSAGQQN2Ig0gCSAMayAJIA1rIAxPIgkbIg1rIgw2AkQgBiANQQN0awsiBjYCQCAFIAwoAAAiDDYCPCAJRSAAIAdPcg0AIAogDCAGdCAIdkEBdGoiCS0AASEMIAUgBiAJLQAAajYCQCAAIAw6AAAgAEEBaiEAIAUoAkAhBgwBCwsDQCAAIAdPRQRAIAogBSgCPCAFKAJAIgZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAMAQsLAkAgDiAEa0EETgRAIA5BA2shCQNAIAUoAiwiAEEhTwRAIAVBsBo2AjAMAwsgBQJ/IAUoAjAiByAFKAI4TwRAIAUgByAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAcgBSgCNCIGRg0DIAUgByAAQQN2IgwgByAGayAHIAxrIAZPIgcbIgxrIgY2AjAgACAMQQN0awsiADYCLCAFIAYoAAAiBjYCKCAHRSAEIAlPcg0CIAogBiAAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgCiAFKAIoIAUoAiwiAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgABIARBAmohBAwACwALIAUoAiwiAEEhTwRAIAVBsBo2AjAMAQsgBSgCMCIGIAUoAjhPBEAgBSAAQQdxIgc2AiwgBSAGIABBA3ZrIgA2AjAgBSAAKAAANgIoIAchAAwBCyAGIAUoAjQiB0YNACAFIAAgBiAHayAAQQN2IgAgBiAAayAHSRsiB0EDdGsiADYCLCAFIAYgB2siBzYCMCAFIAcoAAA2AigLA0ACQCAAQSFPBEAgBUGwGjYCMAwBCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQEgBSAHIABBA3YiCSAHIAZrIAcgCWsgBk8iBxsiCWsiBjYCMCAAIAlBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgDk9yDQAgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAEQQFqIQQgBSgCLCEADAELCwNAIAQgDk9FBEAgCiAFKAIoIAUoAiwiAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBAwBCwsCQCALIAJrQQROBEAgC0EDayEOA0AgBSgCGCIAQSFPBEAgBUGwGjYCHAwDCyAFAn8gBSgCHCIEIAUoAiRPBEAgBSAEIABBA3ZrIgQ2AhxBASEGIABBB3EMAQsgBCAFKAIgIgdGDQMgBSAEIABBA3YiBiAEIAdrIAQgBmsgB08iBhsiB2siBDYCHCAAIAdBA3RrCyIANgIYIAUgBCgAACIENgIUIAZFIAIgDk9yDQIgCiAEIAB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACAKIAUoAhQgBSgCGCIAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAEgAkECaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwBCyAFKAIcIgcgBSgCJE8EQCAFIABBB3EiBDYCGCAFIAcgAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAELIAcgBSgCICIERg0AIAUgACAHIARrIABBA3YiACAHIABrIARJGyIEQQN0ayIANgIYIAUgByAEayIENgIcIAUgBCgAADYCFAsDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNASAFIAQgAEEDdiIOIAQgB2sgBCAOayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiALT3INACAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAJBAWohAiAFKAIYIQAMAQsLA0AgAiALT0UEQCAKIAUoAhQgBSgCGCIAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECDAELCwJAIA8gA2tBBE4EQANAIAUoAgQiAEEhTwRAIAVBsBo2AggMAwsgBQJ/IAUoAggiAiAFKAIQTwRAIAUgAiAAQQN2ayIENgIIQQEhAiAAQQdxDAELIAIgBSgCDCIERg0DIAUgAiAAQQN2IgsgAiAEayACIAtrIARPIgIbIgtrIgQ2AgggACALQQN0awsiADYCBCAFIAQoAAAiBDYCACACRSADIBJPcg0CIAogBCAAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgCiAFKAIAIAUoAgQiAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgABIANBAmohAwwACwALIAUoAgQiAEEhTwRAIAVBsBo2AggMAQsgBSgCCCIEIAUoAhBPBEAgBSAAQQdxIgI2AgQgBSAEIABBA3ZrIgA2AgggBSAAKAAANgIAIAIhAAwBCyAEIAUoAgwiAkYNACAFIAAgBCACayAAQQN2IgAgBCAAayACSRsiAkEDdGsiADYCBCAFIAQgAmsiAjYCCCAFIAIoAAA2AgALA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQEgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgD09yDQAgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACADQQFqIQMgBSgCBCEADAELCwNAIAMgD09FBEAgCiAFKAIAIAUoAgQiAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAwwBCwtBbEFsQWxBbEFsQWxBbEFsIAEgBSgCBEEgRxsgBSgCCCAFKAIMRxsgBSgCGEEgRxsgBSgCHCAFKAIgRxsgBSgCLEEgRxsgBSgCMCAFKAI0RxsgBSgCQEEgRxsgBSgCRCAFKAJIRxshCAwBC0FsIQgLIAVB0ABqJAAgCAsaACAABEAgAQRAIAIgACABEQIADwsgABACCwtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhECAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAYIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLxAICBH8CfiMAQUBqIgQkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQYgAUEISQ0EIAAoAAQiA0F3Sw0EIANBCGoiAiABSw0EIANBgX9JDQEMBAsgBEEQaiIDIAAgAUEAEBchAkJ+IAQpAxBCACAEKAIkQQFHGyACGyIGQn1WDQMgBiAHfCIHIAZUIQJCfiEGIAINAyADIAAgAUEAEBciAkGIf0sgAnINAyABIAQoAigiA2shAiAAIANqIQMDQCADIAIgBEEEahAaIgVBiH9LDQQgAiAFQQNqIgVJDQQgAiAFayECIAMgBWohAyAEKAIIRQ0ACyAEKAIwBH8gAkEESQ0EIANBBGoFIAMLIABrIgJBiH9LDQMLIAEgAmshASAAIAJqIQAMAQsLQn4gByABGyEGCyAEQUBrJAAgBgtkAQF/Qbh/IQMCQCABQQNJDQAgAC0AAiEBIAIgAC8AACIAQQFxNgIEIAIgAEEBdkEDcSIDNgIAIAIgACABQRB0ckEDdiIANgIIAkACQCADQQFrDgMCAQABC0FsDwsgACEDCyADC7ABAAJ/IAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgIgA2pBQGtLBEAgACABIAJqQSBqIgE2AvzrAUEBIQIgASADagwBCyADQYCABE0EQCAAIABBiOwBaiIBNgL86wFBACECIAEgA2oMAQsgACABIARqIgEgA2siAkHg/wNqIgQgAiAFGzYC/OsBQQIhAiADIARqQYCABGsgASAFGwshAyAAIAI2AoTsASAAIAM2AoDsAQuyBwIEfwF+IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgNBiH9LDQEgDigCeCICIARLDQEgAEEMaiEMIA4oAnxBAWohEUGAgAIgAnRBEHYhEEEAIQRBASEFQQEgAnQiCkEBayILIQkDQCAEIBFHBEACQCAOIARBAXQiD2ovAQAiBkH//wNGBEAgDCAJQQN0aiAENgIAIAlBAWshCUEBIQYMAQsgBUEAIBAgBsFKGyEFCyANIA9qIAY7AQAgBEEBaiEEDAELCyAAIAI2AgQgACAFNgIAAkAgCSALRgRAIA1B6gBqIRBBACEJQQAhBQNAIAkgEUYEQCAKQQN2IApBAXZqQQNqIglBAXQhEUEAIQZBACEFA0AgBSAKTw0EIAUgEGohD0EAIQQDQCAEQQJHBEAgDCAEIAlsIAZqIAtxQQN0aiAEIA9qLQAANgIAIARBAWohBAwBCwsgBUECaiEFIAYgEWogC3EhBgwACwAFIA4gCUEBdGouAQAhBiAFIBBqIg8gEjcAAEEIIQQDQCAEIAZIBEAgBCAPaiASNwAAIARBCGohBAwBCwsgEkKBgoSIkKDAgAF8IRIgCUEBaiEJIAUgBmohBQwBCwALAAsgCkEDdiAKQQF2akEDaiEQQQAhBUEAIQYDQCAFIBFGDQFBACEEIA4gBUEBdGouAQAiD0EAIA9BAEobIQ8DQCAEIA9HBEAgDCAGQQN0aiAFNgIAA0AgBiAQaiALcSIGIAlLDQALIARBAWohBAwBCwsgBUEBaiEFDAALAAsgAEEIaiEJIAJBH2shC0EAIQYDQCAGIApHBEAgDSAJIAZBA3RqIgIoAgQiBEEBdGoiBSAFLwEAIgVBAWo7AQAgAiALIAVnaiIMOgADIAIgBSAMdCAKazsBACACIAQgCGotAAA6AAIgAiAHIARBAnRqKAIANgIEIAZBAWohBgwBCwsgASAANgIAIAMhCgwBC0FsIQoLIA5BgAFqJAAgCgtwAQR/IABCADcCACACBEAgAUEKaiEGIAEoAgQhBEEAIQJBACEBA0AgASAEdkUEQCACIAYgAUEDdGotAAAiBSACIAVLGyECIAFBAWohASADIAVBFktqIQMMAQsLIAAgAjYCBCAAIANBCCAEa3Q2AgALC64BAQR/IAEgAigCBCIDIAEoAgRqIgQ2AgQgACADQQJ0QbAZaigCACABKAIAQQAgBGt2cTYCAAJAIARBIU8EQCABQbAaNgIIDAELIAEoAggiAyABKAIQTwRAIAEQDAwBCyADIAEoAgwiBUYNACABIAMgAyAFayAEQQN2IgYgAyAGayAFSRsiA2siBTYCCCABIAQgA0EDdGs2AgQgASAFKAAANgIACyAAIAJBCGo2AgQLjQICA38BfiAAIAJqIQQCQAJAIAJBCE4EQCAAIAFrIgJBeUgNAQsDQCAAIARPDQIgACABLQAAOgAAIABBAWohACABQQFqIQEMAAsACwJAAkAgAkFvSw0AIAAgBEEgayICSw0AIAEpAAAhBiAAIAEpAAg3AAggACAGNwAAIAIgAGsiBUERTgRAIABBEGohACABIQMDQCADKQAQIQYgACADKQAYNwAIIAAgBjcAACADKQAgIQYgACADKQAoNwAYIAAgBjcAECADQSBqIQMgAEEgaiIAIAJJDQALCyABIAVqIQEMAQsgACECCwNAIAIgBE8NASACIAEtAAA6AAAgAkEBaiECIAFBAWohAQwACwALC98BAQZ/Qbp/IQoCQCACKAIEIgggAigCACIJaiINIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQIgACABQSBrIgEgCyAJQQAQIyADIAkgC2o2AgACQAJAIAQgBWsgDE8EQCACIQUMAQsgDCAEIAZrSw0CIAcgByACIAVrIgNqIgIgCGpPBEAgCEUNAiAEIAIgCPwKAAAMAgtBACADayIABEAgBCACIAD8CgAACyADIAhqIQggBCADayEECyAEIAEgBSAIQQEQIwsgDSEKCyAKC+sBAQZ/Qbp/IQsCQCADKAIEIgkgAygCACIKaiINIAEgAGtLDQAgBSAEKAIAIgVrIApJBEBBbA8LIAMoAgghDCAAIAVLIAUgCmoiDiAAS3ENACAAIApqIgMgDGshASAAIAUgChAfIAQgDjYCAAJAAkAgAyAGayAMTwRAIAEhBgwBC0FsIQsgDCADIAdrSw0CIAggCCABIAZrIgBqIgEgCWpPBEAgCUUNAiADIAEgCfwKAAAMAgtBACAAayIEBEAgAyABIAT8CgAACyAAIAlqIQkgAyAAayEDCyADIAIgBiAJQQEQIwsgDSELCyALC6sCAQJ/IAJBH3EhAyABIQQDQCADQQhJRQRAIANBCGshAyAEKQAAQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef34gAIVCG4lCh5Wvr5i23puef35CnaO16oOxjYr6AH0hACAEQQhqIQQMAQsLIAEgAkEYcWohASACQQdxIgNBBEkEfyABBSADQQRrIQMgATUAAEKHla+vmLbem55/fiAAhUIXiULP1tO+0ser2UJ+Qvnz3fGZ9pmrFnwhACABQQRqCyEEA0AgAwRAIANBAWshAyAEMQAAQsXP2bLx5brqJ34gAIVCC4lCh5Wvr5i23puef34hACAEQQFqIQQMAQsLIABCIYggAIVCz9bTvtLHq9lCfiIAQh2IIACFQvnz3fGZ9pmrFn4iAEIgiCAAhQvhBAIBfgJ/IAAgA2ohBwJAIANBB0wEQANAIAAgB08NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwACwALIAQEQAJAIAAgAmsiBkEHTQRAIAAgAi0AADoAACAAIAItAAE6AAEgACACLQACOgACIAAgAi0AAzoAAyAAIAIgBkECdCIGQeAaaigCAGoiAigAADYABCACIAZBgBtqKAIAayECDAELIAAgAikAADcAAAsgA0EIayEDIAJBCGohAiAAQQhqIQALIAEgB08EQCAAIANqIQEgBEUgACACa0EPSnJFBEADQCAAIAIpAAA3AAAgAkEIaiECIABBCGoiACABSQ0ADAMLAAsgAikAACEFIAAgAikACDcACCAAIAU3AAAgA0ERSQ0BIABBEGohAANAIAIpABAhBSAAIAIpABg3AAggACAFNwAAIAIpACAhBSAAIAIpACg3ABggACAFNwAQIAJBIGohAiAAQSBqIgAgAUkNAAsMAQsCQCAAIAFLBEAgACEBDAELIAEgAGshBgJAIARFIAAgAmtBD0pyRQRAIAIhAwNAIAAgAykAADcAACADQQhqIQMgAEEIaiIAIAFJDQALDAELIAIpAAAhBSAAIAIpAAg3AAggACAFNwAAIAZBEUgNACAAQRBqIQAgAiEDA0AgAykAECEFIAAgAykAGDcACCAAIAU3AAAgAykAICEFIAAgAykAKDcAGCAAIAU3ABAgA0EgaiEDIABBIGoiACABSQ0ACwsgAiAGaiECCwNAIAEgB08NASABIAItAAA6AAAgAUEBaiEBIAJBAWohAgwACwALC6HFAQI2fwV+IwBBEGsiMSQAAkBBwOwFEAEiCEUEQEFAIQYMAQsgCEIANwL86gEgCEEANgKc6wEgCEEANgKQ6wEgCEEANgLU6wEgCEEANgLE6wEgCEIANwKk6wEgCEEANgK46QEgCEEANgK87AUgCEIANwK86wEgCEEANgKs6wEgCEIBNwKU6wEgCEIANwPo6wEgCEGBgIDAADYCzOsBIAhCADcC7OoBIAhCADcDsOsBIAhBADYCuOsBIAhBhOsBakEANgIAIAgQFiAIQbjqAWohNCAIQcDpAWohNiAIQZDqAWohNyAAISwCQAJAAkACQANAQQFBBSAIKALs6gEiCxshEwJAA0AgAyATSQ0BAkAgA0EESSALcg0AIAIoAABBcHFB0NS0wgFHDQBBuH8hBiADQQhJDQcgAigABCIHQXdLBEBBciEGDAgLIAMgB0EIaiIESQ0HIAdBgH9LBEAgBCEGDAgLIAMgBGshAyACIARqIQIMAQsLIAhCADcCrOkBIAhCADcD8OkBIAhBjICA4AA2AqhQIAhBADYCoOsBIAhCADcDiOoBIAhBATYClOsBIAhCAzcDgOoBIAhBtOkBakIANwIAIAhB+OkBakIANwMAIAhB9A4pAgA3AqzQASAIQbTQAWpB/A4oAgA2AgAgCCAIQRBqNgIAIAggCEGgMGo2AgQgCCAIQZggajYCCCAIIAhBqNAAajYCDCAIQQFBBSAIKALs6gEbNgK86QECQCABRQ0AICwgCCgCrOkBIgZGDQAgCCAGNgK46QEgCCAsNgKs6QEgCCgCsOkBIQQgCCAsNgKw6QEgCCAsIAQgBmtqNgK06QELQbh/IQYgA0EFQQkgCCgC7OoBIhMbSQ0FIAJBAUEFIBMbIBMQGCIEQYh/Sw0EIAMgBEEDakkNBSA2IAIgBCATEBciBkGIf0sEQCAGIQQMBQsgBg0DAkACQCAIKAKw6wFBAUcNACAIKAKs6wEiC0UNACAIKAKc6wFFDQAgCygCBCEGIDEgCCgC3OkBIgo2AgQgBkEBayIHQsnP2bLx5brqJyAxQQRqQQQQIqdxIRMgCygCACELA0AgCiALIBNBAnRqKAIAIgwEfyAMKAKo1QEFQQALIgZHBEAgByATcUEBaiETIAYNAQsLIAxFDQAgCBAWIAhBfzYCqOsBIAggDDYCnOsBIAggCCgC3OkBIhM2AqDrAQwBCyAIKALc6QEhEwsCQCATRQ0AIAgoAqDrASATRg0AQWAhBAwFCwJAIAgoAuDpAQRAIAggCCgC8OoBIgZFNgL06gEgBg0BIDdBAEHYAPwLACAIQvnq0NDnyaHk4QA3A7DqASAIQs/W077Sx6vZQjcDoOoBIAhC1uuC7ur9ifXgADcDmOoBDAELIAhBADYC9OoBCyAIIAgpA/DpASAErXw3A/DpASAIKAK46wEiEwRAIAggCCgC0OkBIgYgEyAGIBNJGzYC0OkBCyABICxqITUgAyAEayEDIAIgBGohAiAsIRMDQCACIAMgMUEEahAaIiBBiH9LBEAgICEEDAYLIANBA2siOCAgSQ0EIAJBA2oiHSA1IB0gNUkbIDUgEyAdTRshAkFsIQQCQAJAAkACQAJAAkACQAJAIDEoAgQOAwECAA0LIAIgE2shFEEAITMjAEHQAmsiBSQAAkACQCAIKAKU6wEiAgR/IAgoAtDpAQVBgIAICyAgSQ0AAkAgIEECSQ0AIB0tAAAiA0EDcSEaIAIEfyAIKALQ6QEFQYCACAshBgJAAkACQAJAAkACQAJAAkACQAJAIBpBAWsOAwMBAAILIAgoAojqAQ0AQWIhAwwLCyAgQQVJDQhBAyEMIB0oAAAhBAJ/An8CQAJAAkAgA0ECdkEDcSICQQJrDgIBAgALIARBDnZB/wdxIQ0gBEEEdkH/B3EhECACQQBHDAMLIARBEnYhDSAEQQR2Qf//AHEhEEEEDAELIB0tAARBCnQgBEEWdnIhDSAEQQR2Qf//D3EhEEEFCyEMQQELIQRBun8hAyATQQEgEBtFDQogBiAQSQ0IIBBBBkkgBHEEQEFoIQMMCwsgDCANaiIKICBLDQggBiAUIAYgFEkbIgIgEEkNCiAIIBMgFCAQIAJBABAbAkAgCCgCpOsBRSAQQYEGSXINAEEAIQMDQCADQYOAAUsNASADQUBrIQMMAAsACyAaQQNGBEAgDCAdaiEGIAgoAgwiCy0AAUEIdCECIAgoAvzrASEDIARFBEAgAgRAIAVB4AFqIAYgDRAIIg5BiH9LDQkgC0EEaiEZIAMgEGohESALLwECIQkgEEEETwRAIBFBA2shBkEAIAlrQR9xIQcgBSgC6AEhDCAFKALsASEPIAUoAvABIQQgBSgC4AEhDSAFKALkASEOA0AgDkEgSwRAQbAaIQwMCgsCQCAEIAxNBEAgDkEHcSESIA5BA3YhDUEBIQ4MAQsgDCAPRg0KIA4gDkEDdiICIAwgD2sgDCACayAPTyIOGyINQQN0ayESCyAMIA1rIgwoAAAhDSAORSADIAZPcg0IIAMgGSANIBJ0IAd2QQJ0aiICLwEAOwAAIAMgAi0AA2oiAyAZIA0gEiACLQACaiICdCAHdkECdGoiCy8BADsAACADIAstAANqIQMgAiALLQACaiEODAALAAsgBSgC5AEiDkEhTwRAIAVBsBo2AugBDAkLIAUoAugBIgYgBSgC8AFPBEAgBSAOQQdxIgI2AuQBIAUgBiAOQQN2ayIENgLoASAFIAQoAAA2AuABIAIhDgwJCyAGIAUoAuwBIgRGDQggBSAOIAYgBGsgDkEDdiICIAYgAmsgBEkbIgJBA3RrIg42AuQBIAUgBiACayICNgLoASAFIAIoAAA2AuABDAgLIAMgECAGIA0gCxARIQ4MCAsgAgRAIAMgECAGIA0gCxASIQ4MCAsgAyAQIAYgDSALEBQhDgwHCyAIQazVAWohFyAMIB1qISEgCEGo0ABqIQcgCCgC/OsBIRYgBEUEQCAHICEgDSAXEA4iDkGIf0sNByANIA5NDQMgFiAQIA4gIWogDSAOayAHEBEhDgwHCyAQRQRAQbp/IQ4MBwsgDUUEQEFsIQ4MBwsgEEEIdiIDIA0gEEkEfyANQQR0IBBuBUEPC0EEdCIEQYwIaigCAGwgBEGICGooAgBqIgJBBXYgAmogBEGACGooAgAgBEGECGooAgAgA2xqSQRAIwBBEGsiLSQAIAcoAgAhESAXQfAEaiIeQQBB8AD8CwBBVCEDAkAgEUH/AXEiL0EMSw0AIBdB4AdqIgkgHiAtQQhqIC1BDGogISANIBdB4AlqEAciBEGIf00EQCAtKAIMIgsgL0sNASAXQagFaiEZIBdBpAVqITAgB0EEaiEbIBFBgICAeHEhJCALQQFqIjIhAyALIQYDQCADIgJBAWshAyAGIgxBAWshBiAeIAxBAnRqKAIARQ0AC0EBIAIgAkEBTRshDkEAIQZBASEDA0AgAyAORwRAIB4gA0ECdCIPaigCACECIA8gGWogBjYCACADQQFqIQMgAiAGaiEGDAELCyAXIAY2AqgFIBkgDEEBaiIfQQJ0aiAGNgIAIBdB4AVqISZBACEDIC0oAgghBgNAIAMgBkcEQCAZIAMgCWotAABBAnRqIgIgAigCACICQQFqNgIAIAIgJmogAzoAACADQQFqIQMMAQsLQQAhBiAZQQA2AgBBCyAvIBFB/wFxQQxGGyAvIAtBDEkbIikgC0F/c2ohD0EBIQMDQCADIA5HBEAgHiADQQJ0IgtqKAIAIQIgCyAXaiAGNgIAIAIgAyAPanQgBmohBiADQQFqIQMMAQsLICkgMiAMayILa0EBaiEJIAshBgNAIAYgCUkEQCAXIAZBNGxqIQ9BASEDA0AgAyAORwRAIA8gA0ECdCICaiACIBdqKAIAIAZ2NgIAIANBAWohAwwBCwsgBkEBaiEGDAELCyAyIClrIRUgDEEAIAxBAEobQQFqISdBASEuA0AgJyAuRwRAIDIgLmshBiAXIC5BAnQiAmooAgAhJSACIDBqKAIAISogMCAuQQFqIi5BAnRqKAIAIRggCyApIAZrIgNNBEAgHyAGIBVqIgJBASACQQFKIhIbIgIgAiAfSBshHCAXIAZBNGxqIh4gAkECdGohGSAGIDJqIREgBkEQdEGAgIAIaiEOQQEgA3QiCUECayEPA0AgGCAqRg0DIBsgJUECdGohKCAmICpqLQAAISsgAiEDIBIEQCAOICtyrUKBgICAEH4hOiAZKAIAIQZBACEDAkACQAJAAkAgDw4DAQIAAgsgKCA6NwEICyAoIDo3AQAMAQsDQCADIAZODQEgKCADQQJ0aiIMIDo3ARggDCA6NwEQIAwgOjcBCCAMIDo3AQAgA0EIaiEDDAALAAsgAiEDCwNAIAMgHEcEQCARIANrIQwgKCAeIANBAnQiBmooAgBBAnRqICYgBiAwaigCAGogJiAwIANBAWoiA0ECdGooAgBqIAwgKSArQQIQDwwBCwsgKkEBaiEqIAkgJWohJQwACwAFIBsgJUECdGogJiAqaiAYICZqIAYgKUEAQQEQDwwCCwALCyAHIClBEHQgJHIgL3JBgAJyNgIACyAEIQMLIC1BEGokACADIg5BiH9LDQcgAyANTw0DIBYgECADICFqIA0gA2sgBxASIQ4MBwsgByAhIA0gFxAOIg5BiH9LDQYgDSAOTQ0CIBYgECAOICFqIA0gDmsgBxAUIQ4MBgtBAiEQAn8CQAJAAkAgA0ECdkEDcUEBaw4DAQACAAtBASEQIANBA3YMAgsgHS8AAEEEdgwBCyAgQQJGDQhBAyEQIB0vAAAgHS0AAkEQdHJBBHYLIQtBun8hAyATQQEgCxtFDQkgBiALSQ0HIAsgFEsNCSAIIBMgFCALIAYgFCAGIBRJG0EBEBsgICALIBBqIgpBIGpJBEAgCiAgSw0IIBAgHWohBCAIKAL86wEhAwJAIAgoAoTsAUECRgRAIAtBgIAEayICBEAgAyAEIAL8CgAACyAIQYjsAWogAiAEakGAgAT8CgAADAELIAtFDQAgAyAEIAv8CgAACyAIIAs2AojrASAIIAgoAvzrATYC+OoBDAcLIAhBADYChOwBIAggCzYCiOsBIAggECAdaiICNgL46gEgCCACIAtqNgKA7AEMBgsCfwJAAkACQCADQQJ2QQNxQQFrDgMBAAIAC0EBIRAgA0EDdgwCCyAgQQJGDQhBAiEQIB0vAABBBHYMAQsgIEEESQ0HQQMhECAdLwAAIB0tAAJBEHRyQQR2CyELQbp/IQMgE0EBIAsbRQ0IIAYgC0kNBiALIBRLDQggCCATIBQgCyAGIBQgBiAUSRtBARAbIBAgHWoiAy0AACEGIAgoAvzrASEEAkAgCCgChOwBQQJGBEAgC0GAgARrIgIEQCAEIAYgAvwLAAsgCEGI7AFqIAMtAABBgIAE/AsADAELIAtFDQAgBCAGIAv8CwALIAggCzYCiOsBIAggCCgC/OsBNgL46gEgEEEBaiEKDAULQbh/IQ4MAwsgEiEOCyAFIA42AuQBIAUgDDYC6AEgBSANNgLgAQsCQCARIANrQQJJDQAgEUECayELQQAgCWtBH3EhBgNAAkAgDkEhTwRAIAVBsBo2AugBDAELIAUCfyAFKALoASIHIAUoAvABTwRAIAUgByAOQQN2ayIMNgLoAUEBISUgDkEHcQwBCyAHIAUoAuwBIgRGDQEgBSAHIA5BA3YiAiAHIARrIAcgAmsgBE8iJRsiAmsiDDYC6AEgDiACQQN0awsiDjYC5AEgBSAMKAAAIgI2AuABICVFIAMgC0tyDQAgAyAZIAIgDnQgBnZBAnRqIgIvAQA7AAAgBSAFKALkASACLQACaiIONgLkASADIAItAANqIQMMAQsLA0AgAyALSw0BIAMgGSAFKALgASAOdCAGdkECdGoiAi8BADsAACAFIAUoAuQBIAItAAJqIg42AuQBIAMgAi0AA2ohAwwACwALAkAgAyARTw0AIAMgGSAFKALgASAOdEEAIAlrdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgC5AEgAi0AAmohDgwBCyAFKALkASIOQR9LDQBBICAOIAItAAJqIgIgAkEgTxshDgtBbEFsIBAgDkEgRxsgBSgC6AEgBSgC7AFHGyEOCyAIKAKE7AFBAkYEQCAIQYjsAWogCCgCgOwBQYCABGtBgIAE/AoAACAQQYCABGsiAwRAIAgoAvzrASICQeD/A2ogAiAD/AoAAAsgCCAIKAL86wFB4P8DajYC/OsBIAggCCgCgOwBQSBrNgKA7AELIA5BiH9LDQEgCCAQNgKI6wEgCEEBNgKI6gEgCCAIKAL86wE2AvjqASAaQQJGBEAgCCAIQajQAGo2AgwLIAoiA0GIf0sNAwsgCCgClOsBBH8gCCgC0OkBBUGAgAgLIQwgCiAgRg0BICAgCmshCSAIKAK06QEhCyAdICBqIQ0gCCgCpOsBIQYCfwJAAn8gCiAdaiIRLQAAIg7AIgJBAE4EQCARQQFqDAELIAJBf0YEQCAJQQNJDQUgEUEDaiEEIBEvAAFBgP4BaiEODAILIAlBAUYNBCARLQABIA5BCHRyQYCAAmshDiARQQJqCyEEIA4NAEFsIQMgBCANRw0EQQAhDiAJDAELQbh/IQMgBEEBaiIPIA1LDQMgBC0AACIKQQNxDQEgCEEQaiAIIApBBnZBI0EJIA8gDSAPa0HADUHQDkGADyAIKAKM6gEgBiAOIAhBrNUBaiIHEBwiAkGIf0sNASAIQZggaiAIQQhqIApBBHZBA3FBH0EIIAIgD2oiBCANIARrQYAKQYALQZATIAgoAozqASAIKAKk6wEgDiAHEBwiAkGIf0sNAUFsIQMgCEGgMGogCEEEaiAKQQJ2QQNxQTRBCSACIARqIgQgDSAEa0GgC0GADUGgFSAIKAKM6gEgCCgCpOsBIA4gBxAcIgJBiH9LDQMgAiAEaiARawsiA0GIf0sNAgJAIBNBAEcgFEEAR3FFIA5BAEpxDQACQAJAIBMgFCAMIAwgFEsbIgJBACACQQBKG2ogC2siAkH8//8fTQRAIAYgAkGBgIAISXIgDkEJSHINAiAFQeABaiAIKAIIIA4QHQwBCyAFQeABaiAIKAIIIA4QHSAFKALkAUEZSyEzIAYNAQsgBSgC4AFBE0shBgsgCSADayEHIAMgEWohBCAIQQA2AqTrASAIKAKE7AEhAgJAIAYEQAJ/IAJBAUYEQCAIKAL86wEMAQsgEyAUQQAgFEEAShtqCyEUIAUgCCgC+OoBIgM2AswCIAgoAoDsASEcIA5FBEAgEyEJDAILIAgoArjpASEiIAgoArTpASEXIAgoArDpASELIAhBATYCjOoBIAhBrNABaiEyIAVB1AFqISZBACECA0AgAkEDRwRAICYgAkECdCIDaiADIDJqKAIANgIAIAJBAWohAgwBCwtBbCEDIAVBqAFqIgIgBCAHEAhBiH9LDQUgBUG8AWogAiAIKAIAEB4gBUHEAWogAiAIKAIIEB4gBUHMAWogAiAIKAIEEB5BCCAOIA5BCE4bIihBACAoQQBKGyElIA5BAWshGiATIAtrIS0gBSgCsAEhAiAFKALYASEGIAUoAtQBIRIgBSgCrAEhBCAFKAK0ASEjIAUoArgBISkgBSgCyAEhGCAFKALQASErIAUoAsABISQgBSgCqAEhCSAFKALEASEhIAUoAswBISogBSgCvAEhMCAzRSEVQQAhEANAIBIhESAQICVGBEAgBSAqNgLMASAFIDA2ArwBIAUgAjYCsAEgBSAhNgLEASAFIAk2AqgBIAhBmOwBaiEeIAhBiOwFaiEZIAhBiOwBaiEWIBRBIGshGyAzRSEnIBMhCQNAIA4gJUcEQCAFKALAASAFKAK8AUEDdGoiBi0AAiEfIAUoAtABIAUoAswBQQN0aiIELQACIRggBSgCyAEgBSgCxAFBA3RqIgItAAMhKyAELQADISQgBi0AAyEVIAIvAQAhEiAELwEAIREgBi8BACEKIAIoAgQhByAGKAIEIRAgBCgCBCEMAkAgAi0AAiINQQJPBEACQCAnIA1BGUlyRQRAIAcgBSgCqAEiDyAFKAKsASICdEEFIA1rdkEFdGohBwJAIAIgDWpBBWsiAkEhTwRAIAVBsBo2ArABDAELIAUoArABIgYgBSgCuAFPBEAgBSACQQdxIgQ2AqwBIAUgBiACQQN2ayICNgKwASAFIAIoAAAiDzYCqAEgBCECDAELIAYgBSgCtAEiBEYNACAFIAIgBiAEayACQQN2IgIgBiACayAESRsiBEEDdGsiAjYCrAEgBSAGIARrIgQ2ArABIAUgBCgAACIPNgKoAQsgBSACQQVqIgY2AqwBIAcgDyACdEEbdmohDQwBCyAFIAUoAqwBIgIgDWoiBjYCrAEgBSgCqAEgAnRBACANa3YgB2ohDSAGQSFPBEAgBUGwGjYCsAEMAQsgBSgCsAEiByAFKAK4AU8EQCAFIAZBB3EiAjYCrAEgBSAHIAZBA3ZrIgQ2ArABIAUgBCgAADYCqAEgAiEGDAELIAcgBSgCtAEiBEYNACAFIAYgByAEayAGQQN2IgIgByACayAESRsiAkEDdGsiBjYCrAEgBSAHIAJrIgI2ArABIAUgAigAADYCqAELIAUpAtQBITogBSANNgLUASAFIDo3AtgBDAELIBBFIQQgDUUEQCAmIBBBAEdBAnRqKAIAIQIgBSAmIARBAnRqKAIAIg02AtQBIAUgAjYC2AEgBSgCrAEhBgwBCyAFIAUoAqwBIgJBAWoiBjYCrAECQAJAIAQgB2ogBSgCqAEgAnRBH3ZqIgRBA0YEQCAFKALUAUEBayICQX8gAhshDQwBCyAmIARBAnRqKAIAIgJBfyACGyENIARBAUYNAQsgBSAFKALYATYC3AELIAUgBSgC1AE2AtgBIAUgDTYC1AELIBggH2ohBAJAIBhFBEAgBiECDAELIAUgBiAYaiICNgKsASAFKAKoASAGdEEAIBhrdiAMaiEMCwJAIARBFEkNACACQSFPBEAgBUGwGjYCsAEMAQsgBSgCsAEiBiAFKAK4AU8EQCAFIAJBB3EiBDYCrAEgBSAGIAJBA3ZrIgI2ArABIAUgAigAADYCqAEgBCECDAELIAYgBSgCtAEiBEYNACAFIAIgBiAEayACQQN2IgIgBiACayAESRsiBEEDdGsiAjYCrAEgBSAGIARrIgQ2ArABIAUgBCgAADYCqAELAkAgH0UEQCACIQQMAQsgBSACIB9qIgQ2AqwBIAUoAqgBIAJ0QQAgH2t2IBBqIRALAkAgBEEhTwRAQbAaIQIgBUGwGjYCsAEMAQsgBSgCsAEiAiAFKAK4AU8EQCAFIARBB3EiBjYCrAEgBSACIARBA3ZrIgI2ArABIAUgAigAADYCqAEgBiEEDAELIAIgBSgCtAEiB0YNACAFIAIgAiAHayAEQQN2IgYgAiAGayAHSRsiBmsiAjYCsAEgBSAEIAZBA3RrIgQ2AqwBIAUgAigAADYCqAELAkAgGiAlRg0AIAUgFUECdEGwGWooAgAgBSgCqAEiB0EAIAQgFWoiBGt2cSAKajYCvAEgBSAkQQJ0QbAZaigCACAHQQAgBCAkaiIEa3ZxIBFqNgLMAQJAIARBIU8EQEGwGiECIAVBsBo2ArABDAELIAUoArgBIAJNBEAgBSAEQQdxIgY2AqwBIAUgAiAEQQN2ayICNgKwASAFIAIoAAAiBzYCqAEgBiEEDAELIAIgBSgCtAEiCkYNACAFIAIgAiAKayAEQQN2IgYgAiAGayAKSRsiBmsiAjYCsAEgBSAEIAZBA3RrIgQ2AqwBIAUgAigAACIHNgKoAQsgBSAEICtqIgQ2AqwBIAUgK0ECdEGwGWooAgAgB0EAIARrdnEgEmo2AsQBIARBIU8EQCAFQbAaNgKwAQwBCyAFKAK4ASACTQRAIAUgBEEHcTYCrAEgBSACIARBA3ZrIgI2ArABIAUgAigAADYCqAEMAQsgAiAFKAK0ASIGRg0AIAUgBCACIAZrIARBA3YiBCACIARrIAZJGyIEQQN0azYCrAEgBSACIARrIgI2ArABIAUgAigAADYCqAELAkACQCAIKAKE7AFBAkYEQCAFKALMAiIHIAVB4AFqICVBB3FBDGxqIhUoAgAiAmoiCiAIKAKA7AEiBEsEQCAEIAdHBEAgBCAHayIEIBQgCWtLDQsgCSAHIAQQHyAVIAIgBGsiAjYCACAEIAlqIQkLIAUgFjYCzAIgCEEANgKE7AECQAJAAkAgAkGAgARKDQAgCSAVKAIEIhIgAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgFSgCCDYCgAEgBSAVKQIANwN4IAkgFCAFQfgAaiAFQcwCaiAZIAsgFyAiECAhBgwBCyACIBZqIQcgAiAJaiEEIBUoAgghESAWKQAAITogCSAWKQAINwAIIAkgOjcAAAJAIAJBEUkNACAeKQAAITogCSAeKQAINwAYIAkgOjcAECACQRBrQRFIDQAgCUEgaiECIB4hDwNAIA8pABAhOiACIA8pABg3AAggAiA6NwAAIA8pACAhOiACIA8pACg3ABggAiA6NwAQIA9BIGohDyACQSBqIgIgBEkNAAsLIAQgEWshAiAFIAc2AswCIAQgC2sgEUkEQCARIAQgF2tLDQ8gIiAiIAIgC2siCmoiByASak8EQCASRQ0CIAQgByAS/AoAAAwCC0EAIAprIgIEQCAEIAcgAvwKAAALIAogEmohEiAEIAprIQQgCyECCyARQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgEkERSA0BIAQgEmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgEUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgEUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgEkEJSQ0AIAQgEmohCiAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgCkkNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIBJBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIApJDQALCyAGQYh/SwRAIAYhAwwOCyAVIA02AgggFSAMNgIEIBUgEDYCACAZIRwMAwsgCkEgayEEAkACQCAKIBxLDQAgCSAVKAIEIhEgAmoiBmogBEsNACAGQSBqIBQgCWtNDQELIAUgFSgCCDYCkAEgBSAVKQIANwOIASAJIBQgBCAFQYgBaiAFQcwCaiAcIAsgFyAiECEhBgwCCyACIAlqIQQgFSgCCCEPIAcpAAAhOiAJIAcpAAg3AAggCSA6NwAAAkAgAkERSQ0AIAcpABAhOiAJIAcpABg3ABggCSA6NwAQIAJBEGtBEUgNACAHQRBqIQIgCUEgaiEHA0AgAikAECE6IAcgAikAGDcACCAHIDo3AAAgAikAICE6IAcgAikAKDcAGCAHIDo3ABAgAkEgaiECIAdBIGoiByAESQ0ACwsgBCAPayECIAUgCjYCzAIgBCALayAPSQRAIA8gBCAXa0sNDSAiICIgAiALayIKaiIHIBFqTwRAIBFFDQMgBCAHIBH8CgAADAMLQQAgCmsiAgRAIAQgByAC/AoAAAsgCiARaiERIAQgCmshBCALIQILIA9BEE8EQCACKQAAITogBCACKQAINwAIIAQgOjcAACARQRFIDQIgBCARaiEHIARBEGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgB0kNAAsMAgsCQCAPQQdNBEAgBCACLQAAOgAAIAQgAi0AAToAASAEIAItAAI6AAIgBCACLQADOgADIAQgAiAPQQJ0IgdB4BpqKAIAaiICKAAANgAEIAIgB0GAG2ooAgBrIQIMAQsgBCACKQAANwAACyARQQlJDQEgBCARaiEKIARBCGoiByACQQhqIgJrQQ9MBEADQCAHIAIpAAA3AAAgAkEIaiECIAdBCGoiByAKSQ0ADAMLAAsgAikAACE6IAcgAikACDcACCAHIDo3AAAgEUEZSA0BIARBGGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgCkkNAAsMAQsCQAJAIAUoAswCIhEgBUHgAWogJUEHcUEMbGoiDygCACICaiIHIBxLDQAgCSAPKAIEIgogAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgDygCCDYCoAEgBSAPKQIANwOYASAJIBQgBUGYAWogBUHMAmogHCALIBcgIhAgIQYMAQsgAiAJaiEEIA8oAgghFSARKQAAITogCSARKQAINwAIIAkgOjcAAAJAIAJBEUkNACARKQAQITogCSARKQAYNwAYIAkgOjcAECACQRBrQRFIDQAgEUEQaiECIAlBIGohEgNAIAIpABAhOiASIAIpABg3AAggEiA6NwAAIAIpACAhOiASIAIpACg3ABggEiA6NwAQIAJBIGohAiASQSBqIhIgBEkNAAsLIAQgFWshAiAFIAc2AswCIAQgC2sgFUkEQCAVIAQgF2tLDQwgIiAiIAIgC2siD2oiByAKak8EQCAKRQ0CIAQgByAK/AoAAAwCC0EAIA9rIgIEQCAEIAcgAvwKAAALIAogD2ohCiAEIA9rIQQgCyECCyAVQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgCkERSA0BIAQgCmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgFUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgFUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgCkEJSQ0AIAQgCmohDyAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgD0kNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIApBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIA9JDQALCyAGQYh/SwRAIAYhAwwLCyAFQeABaiAlQQdxQQxsaiICIA02AgggAiAMNgIEIAIgEDYCAAsgBiAJaiEJICVBAWohJSAQIC1qIAxqIS0MAQsLIAUoArABIAUoArQBRw0HIAUoAqwBQSBHDQcgDiAoayEQA0ACQCAOIBBMBEBBACECA0AgAkEDRg0CIDIgAkECdCIDaiADICZqKAIANgIAIAJBAWohAgwACwALIAVB4AFqIBBBB3FBDGxqIQoCfwJAIAgoAoTsAUECRgRAIAUoAswCIg8gCigCACIEaiIHIAgoAoDsASICSwRAIAIgD0cEQCACIA9rIgIgFCAJa0sNCyAJIA8gAhAfIAogBCACayIENgIAIAIgCWohCQsgBSAWNgLMAiAIQQA2AoTsAQJAAkACQCAEQYCABEoNACAJIAooAgQiDSAEaiIGaiAbSw0AIAZBIGogFCAJa00NAQsgBSAKKAIINgJQIAUgCikCADcDSCAJIBQgBUHIAGogBUHMAmogGSALIBcgIhAgIQYMAQsgBCAWaiEHIAQgCWohDCAKKAIIIQogFikAACE6IAkgFikACDcACCAJIDo3AAACQCAEQRFJDQAgHikAACE6IAkgHikACDcAGCAJIDo3ABAgBEEQa0ERSA0AIAlBIGohAiAeIQQDQCAEKQAQITogAiAEKQAYNwAIIAIgOjcAACAEKQAgITogAiAEKQAoNwAYIAIgOjcAECAEQSBqIQQgAkEgaiICIAxJDQALCyAMIAprIQIgBSAHNgLMAiAMIAtrIApJBEAgCiAMIBdrSw0PICIgIiACIAtrIgdqIgQgDWpPBEAgDUUNAiAMIAQgDfwKAAAMAgtBACAHayICBEAgDCAEIAL8CgAACyAHIA1qIQ0gDCAHayEMIAshAgsgCkEQTwRAIAIpAAAhOiAMIAIpAAg3AAggDCA6NwAAIA1BEUgNASAMIA1qIQcgDEEQaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwwBCwJAIApBB00EQCAMIAItAAA6AAAgDCACLQABOgABIAwgAi0AAjoAAiAMIAItAAM6AAMgDCACIApBAnQiBEHgGmooAgBqIgIoAAA2AAQgAiAEQYAbaigCAGshAgwBCyAMIAIpAAA3AAALIA1BCUkNACAMIA1qIQcgDEEIaiIEIAJBCGoiAmtBD0wEQANAIAQgAikAADcAACACQQhqIQIgBEEIaiIEIAdJDQAMAgsACyACKQAAITogBCACKQAINwAIIAQgOjcAACANQRlIDQAgDEEYaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwsgBkGJf08EQCAGIQMMDgsgGSEcIAYgCWoMAwsgB0EgayECAkACQCAHIBxLDQAgCSAKKAIEIhIgBGoiDGogAksNACAMQSBqIBQgCWtNDQELIAUgCigCCDYCYCAFIAopAgA3A1ggCSAUIAIgBUHYAGogBUHMAmogHCALIBcgIhAhIQwMAgsgBCAJaiEGIAooAgghCiAPKQAAITogCSAPKQAINwAIIAkgOjcAAAJAIARBEUkNACAPKQAQITogCSAPKQAYNwAYIAkgOjcAECAEQRBrQRFIDQAgD0EQaiECIAlBIGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgBkkNAAsLIAYgCmshAiAFIAc2AswCIAYgC2sgCkkEQCAKIAYgF2tLDQ0gIiAiIAIgC2siB2oiBCASak8EQCASRQ0DIAYgBCAS/AoAAAwDC0EAIAdrIgIEQCAGIAQgAvwKAAALIAcgEmohEiAGIAdrIQYgCyECCyAKQRBPBEAgAikAACE6IAYgAikACDcACCAGIDo3AAAgEkERSA0CIAYgEmohByAGQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAILAkAgCkEHTQRAIAYgAi0AADoAACAGIAItAAE6AAEgBiACLQACOgACIAYgAi0AAzoAAyAGIAIgCkECdCIEQeAaaigCAGoiAigAADYABCACIARBgBtqKAIAayECDAELIAYgAikAADcAAAsgEkEJSQ0BIAYgEmohByAGQQhqIgQgAkEIaiICa0EPTARAA0AgBCACKQAANwAAIAJBCGohAiAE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";
	}), fi = t({
		default: () => Ci,
		zstd: () => Bi
	}), Si = Q(() => {
		hi(), gi = E(yi(), 1), di(), zA(), bA(), Bi = new Ai(), Ci = class extends TA {
			decodeBlock(A) {
				const I = this.parameters.LercParameters?.[mA.AddCompression];
				let g = A;
				switch (I) {
					case KA.None: break;
					case KA.Deflate:
						g = LC(new Uint8Array(g)).buffer;
						break;
					case KA.Zstandard:
						g = Bi.decode(new Uint8Array(g)).buffer;
						break;
					default: throw new Error(`Unsupported LERC additional compression method identifier: ${I}`);
				}
				return gi.default.decode(g, { returnPixelInterleavedDims: 1 === this.parameters.planarConfiguration }).pixels[0].buffer;
			}
		};
	}), Gi = Q(() => {
		Ei = { env: { emscripten_notify_memory_growth: (A) => {
			ei = new Uint8Array(Qi.exports.memory.buffer), ti = new DataView(ei.buffer);
		} } }, ai = class {
			init() {
				return ii || (ii = "undefined" != typeof fetch ? fetch(`data:application/wasm;base64,${si}`).then((A) => A.arrayBuffer()).then((A) => WebAssembly.instantiate(A, Ei)).then(this._init) : WebAssembly.instantiate(Buffer.from(si, "base64"), Ei).then(this._init));
			}
			_init(A) {
				Qi = A.instance, Ei.env.emscripten_notify_memory_growth(0);
			}
			decode(A, I = 0) {
				if (!Qi) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const g = A.byteLength, B = Qi.exports.malloc(g);
				if (ei.set(A, B), 0 === I && (I = Number(Qi.exports.ZSTD_findDecompressedSize(B, g))), -1 === I) {
					Qi.exports.free(B);
					const I = [];
					for (const B of this.decodeStreaming([A])) I.push(B);
					if (1 === I.length) return I[0];
					const g = I.reduce((A, I) => A + I.byteLength, 0), C = new Uint8Array(g);
					let i = 0;
					for (const A of I) C.set(A, i), i += A.byteLength;
					return C;
				}
				const C = Qi.exports.malloc(I), i = Qi.exports.ZSTD_decompress(C, I, B, g), Q = ei.slice(C, C + i);
				return Qi.exports.free(B), Qi.exports.free(C), Q;
			}
			*decodeStreaming(A) {
				if (!Qi) throw new Error("ZSTDDecoder: Await .init() before decoding.");
				const I = Qi.exports.ZSTD_DStreamInSize(), g = Qi.exports.malloc(I), B = Qi.exports.ZSTD_DStreamOutSize(), C = Qi.exports.malloc(B), i = Qi.exports.ZSTD_createDCtx(), Q = Qi.exports.malloc(12), e = Qi.exports.malloc(12);
				let t = 0;
				for (const E of A) {
					const A = Qi.exports.malloc(E.byteLength);
					for (ei.set(E, A), ti.setInt32(Q, A, !0), ti.setInt32(Q + 4, E.byteLength, !0), ti.setInt32(Q + 4 + 4, 0, !0); ti.getUint32(Q + 4 + 4, !0) < ti.getUint32(Q + 4, !0);) {
						ti.setInt32(e, C, !0), ti.setInt32(e + 4, B, !0), ti.setInt32(e + 4 + 4, 0, !0), t = Qi.exports.ZSTD_decompressStream(i, e, Q);
						const A = ti.getUint32(e + 4 + 4, !0);
						yield ei.slice(C, C + A);
					}
					Qi.exports.free(A);
				}
				if (Qi.exports.ZSTD_freeDCtx(i), Qi.exports.free(g), Qi.exports.free(C), Qi.exports.free(Q), Qi.exports.free(e), 0 !== t) throw new Error("Incomplete stream, more data expected.");
			}
		}, si = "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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";
	}), Ni = t({
		default: () => ri,
		zstd: () => oi
	}), ui = Q(() => {
		Gi(), zA(), oi = new ai(), ri = class extends TA {
			decodeBlock(A) {
				return oi.decode(new Uint8Array(A)).buffer;
			}
		};
	}), Fi = t({ default: () => ni }), ki = Q(() => {
		zA(), ni = class extends TA {
			constructor(A) {
				if (super(A), "undefined" == typeof createImageBitmap) throw new Error("Cannot decode WebImage as `createImageBitmap` is not available");
				if ("undefined" == typeof document && "undefined" == typeof OffscreenCanvas) throw new Error("Cannot decode WebImage as neither `document` nor `OffscreenCanvas` is not available");
			}
			async decodeBlock(A) {
				const I = new Blob([A]), g = await createImageBitmap(I);
				let B;
				"undefined" != typeof document ? (B = document.createElement("canvas"), B.width = g.width, B.height = g.height) : B = new OffscreenCanvas(g.width, g.height);
				const C = B.getContext("2d");
				C.drawImage(g, 0, 0);
				const i = C.getImageData(0, 0, g.width, g.height).data, Q = this.parameters.samplesPerPixel || 4;
				if (4 === Q) return i.buffer;
				if (3 === Q) {
					const A = new Uint8ClampedArray(g.width * g.height * 3);
					for (let I = 0, g = 0; I < A.length; I += 3, g += 4) A[I] = i[g], A[I + 1] = i[g + 1], A[I + 2] = i[g + 2];
					return A.buffer;
				}
				throw new Error(`Unsupported SamplesPerPixel value: ${Q}`);
			}
		};
	});
	const Ri = /* @__PURE__ */ new Map();
	async function Ui(A) {
		const I = !A.hasTag("StripOffsets");
		return {
			tileWidth: I ? await A.loadValue("TileWidth") : await A.loadValue("ImageWidth"),
			tileHeight: I ? await A.loadValue("TileLength") : await A.loadValue("RowsPerStrip") || await A.loadValue("ImageLength"),
			planarConfiguration: await A.loadValue("PlanarConfiguration"),
			bitsPerSample: await A.loadValue("BitsPerSample"),
			predictor: await A.loadValue("Predictor") || 1
		};
	}
	function Li(A, I, g = Ui, B = !0) {
		Array.isArray(A) || (A = [A]), A.forEach((A) => {
			Ri.set(A, {
				importFn: I,
				decoderParameterFn: g,
				preferWorker: B
			});
		});
	}
	const Yi = [
		{
			cases: [void 0, 1],
			importFn: () => Promise.resolve().then(() => (XA(), WA)).then((A) => A.default),
			preferWorker: !1
		},
		{
			cases: 5,
			importFn: () => Promise.resolve().then(() => (oI(), $A)).then((A) => A.default)
		},
		{
			cases: 6,
			importFn: () => {
				throw new Error("old style JPEG compression is not supported.");
			}
		},
		{
			cases: 7,
			importFn: () => Promise.resolve().then(() => (YC(), rI)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await Ui(A),
				JPEGTables: await A.loadValue("JPEGTables")
			})
		},
		{
			cases: [8, 32946],
			importFn: () => Promise.resolve().then(() => (wi(), Di)).then((A) => A.default)
		},
		{
			cases: 32773,
			importFn: () => Promise.resolve().then(() => (ci(), li)).then((A) => A.default)
		},
		{
			cases: 34887,
			importFn: () => Promise.resolve().then(() => (Si(), fi)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await Ui(A),
				LercParameters: await A.loadValue("LercParameters")
			})
		},
		{
			cases: 5e4,
			importFn: () => Promise.resolve().then(() => (ui(), Ni)).then(async (A) => (await A.zstd.init(), A)).then((A) => A.default)
		},
		{
			cases: 50001,
			importFn: () => Promise.resolve().then(() => (ki(), Fi)).then((A) => A.default),
			decoderParameterFn: async (A) => ({
				...await Ui(A),
				samplesPerPixel: Number(await A.loadValue("SamplesPerPixel")) || 4
			}),
			preferWorker: !1
		}
	];
	for (const yQ of Yi) {
		const { cases: A, importFn: I, decoderParameterFn: g, preferWorker: B } = yQ;
		Li(A, I, g, B);
	}
	function pi(A, I, g, B = 1) {
		return new (Object.getPrototypeOf(A)).constructor(I * g * B);
	}
	function Mi(A, I, g) {
		return (1 - g) * A + g * I;
	}
	function mi(A, I, g) {
		let B = 0;
		for (let C = I; C < g; ++C) B += A[C];
		return B;
	}
	function Ki(A, I, g) {
		let B;
		switch (A) {
			case 1:
				I <= 8 ? B = Uint8Array : I <= 16 ? B = Uint16Array : I <= 32 && (B = Uint32Array);
				break;
			case 2:
				8 === I ? B = Int8Array : 16 === I ? B = Int16Array : 32 === I && (B = Int32Array);
				break;
			case 3: switch (I) {
				case 16:
				case 32:
					B = Float32Array;
					break;
				case 64: B = Float64Array;
			}
		}
		if (B) {
			if ("number" == typeof g) return new B(g);
			if (g instanceof ArrayBuffer) return new B(g);
		}
		throw Error("Unsupported data format/bitsPerSample");
	}
	bA();
	var Ji = class {
		constructor(A, I, g, B) {
			this.fileDirectory = A, this.littleEndian = I, this.tiles = g ? [] : null, this.isTiled = !A.hasTag("StripOffsets");
			const C = A.getValue("PlanarConfiguration") ?? 1;
			if (1 !== C && 2 !== C) throw new Error("Invalid planar configuration.");
			this.planarConfiguration = C, this.source = B;
		}
		getFileDirectory() {
			return this.fileDirectory;
		}
		getGeoKeys() {
			return this.fileDirectory.parseGeoKeyDirectory();
		}
		getWidth() {
			return this.fileDirectory.getValue("ImageWidth") || 0;
		}
		getHeight() {
			return this.fileDirectory.getValue("ImageLength") || 0;
		}
		getSamplesPerPixel() {
			return this.fileDirectory.getValue("SamplesPerPixel") ?? 1;
		}
		getTileWidth() {
			return this.isTiled ? this.fileDirectory.getValue("TileWidth") || 0 : this.getWidth();
		}
		getTileHeight() {
			if (this.isTiled) return this.fileDirectory.getValue("TileLength") || 0;
			const A = this.fileDirectory.hasTag("RowsPerStrip") && this.fileDirectory.getValue("RowsPerStrip");
			return A ? Math.min(A, this.getHeight()) : this.getHeight();
		}
		getBlockWidth() {
			return this.getTileWidth();
		}
		getBlockHeight(A) {
			return this.isTiled || (A + 1) * this.getTileHeight() <= this.getHeight() ? this.getTileHeight() : this.getHeight() - A * this.getTileHeight();
		}
		getBytesPerPixel() {
			let A = 0;
			const I = this.fileDirectory.getValue("BitsPerSample") || [];
			for (let g = 0; g < I.length; ++g) A += this.getSampleByteSize(g);
			return A;
		}
		getSampleByteSize(A) {
			const I = this.fileDirectory.getValue("BitsPerSample") || [];
			if (A >= I.length) throw new RangeError(`Sample index ${A} is out of range.`);
			return Math.ceil(I[A] / 8);
		}
		getReaderForSample(A) {
			const I = this.fileDirectory.getValue("SampleFormat"), g = I ? I[A] : 1, B = (this.fileDirectory.getValue("BitsPerSample") || [])[A];
			switch (g) {
				case 1:
					if (B <= 8) return DataView.prototype.getUint8;
					if (B <= 16) return DataView.prototype.getUint16;
					if (B <= 32) return DataView.prototype.getUint32;
					break;
				case 2:
					if (B <= 8) return DataView.prototype.getInt8;
					if (B <= 16) return DataView.prototype.getInt16;
					if (B <= 32) return DataView.prototype.getInt32;
					break;
				case 3: switch (B) {
					case 16: return function(A, I) {
						return yA(this, A, I);
					};
					case 32: return DataView.prototype.getFloat32;
					case 64: return DataView.prototype.getFloat64;
				}
			}
			throw Error("Unsupported data format/bitsPerSample");
		}
		getSampleFormat(A = 0) {
			const I = this.fileDirectory.getValue("SampleFormat");
			return I ? I[A] : 1;
		}
		getBitsPerSample(A = 0) {
			const I = this.fileDirectory.getValue("BitsPerSample");
			return I ? I[A] : 0;
		}
		getArrayForSample(A, I) {
			return Ki(this.getSampleFormat(A), this.getBitsPerSample(A), I);
		}
		async getTileOrStrip(A, I, g, B, C) {
			const i = Math.ceil(this.getWidth() / this.getTileWidth()), Q = Math.ceil(this.getHeight() / this.getTileHeight());
			let e;
			const { tiles: t } = this;
			if (1 === this.planarConfiguration ? e = I * i + A : 2 === this.planarConfiguration && (e = g * i * Q + I * i + A), void 0 === e) throw new Error("Could not determine tile or strip index.");
			let E, a;
			if (this.isTiled ? (E = Number(await this.fileDirectory.loadValueIndexed("TileOffsets", e)), a = Number(await this.fileDirectory.loadValueIndexed("TileByteCounts", e))) : (E = Number(await this.fileDirectory.loadValueIndexed("StripOffsets", e)), a = Number(await this.fileDirectory.loadValueIndexed("StripByteCounts", e))), 0 === a) {
				const B = this.getBlockHeight(I) * this.getTileWidth(), C = 2 === this.planarConfiguration ? this.getSampleByteSize(g) : this.getBytesPerPixel(), i = new ArrayBuffer(B * C);
				return this.getArrayForSample(g, i).fill(this.getGDALNoData() || 0), {
					x: A,
					y: I,
					sample: g,
					data: i
				};
			}
			const s = (await this.source.fetch([{
				offset: E,
				length: a
			}], C))[0];
			let o;
			return null !== t && t[e] ? o = t[e] : (o = (async () => {
				let A = await B.decode(s);
				const g = this.getSampleFormat(), C = this.getBitsPerSample();
				return function(A, I) {
					return (1 !== A && 2 !== A || !(I <= 32) || I % 8 != 0) && (3 !== A || 16 !== I && 32 !== I && 64 !== I);
				}(g, C) && (A = function(A, I, g, B, C, i, Q) {
					const e = new DataView(A), t = 2 === g ? 1 : B, E = Ki(I, C, 2 === g ? Q * i : Q * i * B), a = parseInt("1".repeat(C), 2);
					if (1 === I) {
						let A;
						A = 1 === g ? B * C : C;
						let I = i * A;
						7 & I && (I = I + 7 & -8);
						for (let g = 0; g < Q; ++g) {
							const A = g * I;
							for (let I = 0; I < i; ++I) {
								const B = A + I * t * C;
								for (let A = 0; A < t; ++A) {
									const Q = B + A * C, s = (g * i + I) * t + A, o = Math.floor(Q / 8), r = Q % 8;
									E[s] = r + C <= 8 ? e.getUint8(o) >> 8 - C - r & a : r + C <= 16 ? e.getUint16(o) >> 16 - C - r & a : r + C <= 24 ? (e.getUint16(o) << 8 | e.getUint8(o + 2)) >> 24 - C - r & a : e.getUint32(o) >> 32 - C - r & a;
								}
							}
						}
					}
					return E.buffer;
				}(A, g, this.planarConfiguration, this.getSamplesPerPixel(), C, this.getTileWidth(), this.getBlockHeight(I))), A;
			})(), null !== t && (t[e] = o)), {
				x: A,
				y: I,
				sample: g,
				data: await o
			};
		}
		async _readRaster(A, I, g, B, C, i, Q, e, t) {
			const E = this.getTileWidth(), a = this.getTileHeight(), s = this.getWidth(), o = this.getHeight(), r = Math.max(Math.floor(A[0] / E), 0), n = Math.min(Math.ceil(A[2] / E), Math.ceil(s / E)), h = Math.max(Math.floor(A[1] / a), 0), D = Math.min(Math.ceil(A[3] / a), Math.ceil(o / a)), w = A[2] - A[0];
			let l = this.getBytesPerPixel();
			const c = [], y = [];
			for (let G = 0; G < I.length; ++G) {
				if (1 === this.planarConfiguration) {
					const A = await this.fileDirectory.loadValue("BitsPerSample");
					if ("object" != typeof A) throw new Error("Expected BitsPerSample to be an array or typed array.");
					c.push(mi(A, 0, I[G]) / 8);
				} else c.push(0);
				y.push(this.getReaderForSample(I[G]));
			}
			const d = [], { littleEndian: f } = this;
			for (let G = h; G < D; ++G) for (let i = r; i < n; ++i) {
				let Q;
				1 === this.planarConfiguration && (Q = this.getTileOrStrip(i, G, 0, C, t));
				for (let e = 0; e < I.length; ++e) {
					const r = e, n = I[e];
					if (2 === this.planarConfiguration && (l = this.getSampleByteSize(n), Q = this.getTileOrStrip(i, G, n, C, t)), !Q) throw new Error("Could not get tile or strip data.");
					const h = Q.then((C) => {
						const i = C.data, Q = new DataView(i), e = this.getBlockHeight(C.y), t = C.y * a, n = C.x * E, h = t + e, D = (C.x + 1) * E, d = y[r], S = Math.min(e, e - (h - A[3]), o - t), G = Math.min(E, E - (D - A[2]), s - n);
						for (let a = Math.max(0, A[1] - t); a < S; ++a) for (let C = Math.max(0, A[0] - n); C < G; ++C) {
							const i = (a * E + C) * l, e = d.call(Q, i + c[r], f);
							let s;
							B ? (s = (a + t - A[1]) * w * I.length + (C + n - A[0]) * I.length + r, g[s] = e) : (s = (a + t - A[1]) * w + C + n - A[0], g[r][s] = e);
						}
					});
					d.push(h);
				}
			}
			if (await Promise.all(d), i && A[2] - A[0] !== i || Q && A[3] - A[1] !== Q) {
				let C;
				C = B ? function(A, I, g, B, C, i, Q = "nearest") {
					switch (Q.toLowerCase()) {
						case "nearest": return function(A, I, g, B, C, i) {
							const Q = I / B, e = g / C, t = pi(A, B, C, i);
							for (let E = 0; E < C; ++E) {
								const C = Math.min(Math.round(e * E), g - 1);
								for (let g = 0; g < B; ++g) {
									const e = Math.min(Math.round(Q * g), I - 1);
									for (let Q = 0; Q < i; ++Q) {
										const a = A[C * I * i + e * i + Q];
										t[E * B * i + g * i + Q] = a;
									}
								}
							}
							return t;
						}(A, I, g, B, C, i);
						case "bilinear":
						case "linear": return function(A, I, g, B, C, i) {
							const Q = I / B, e = g / C, t = pi(A, B, C, i);
							for (let E = 0; E < C; ++E) {
								const C = e * E, a = Math.floor(C), s = Math.min(Math.ceil(C), g - 1);
								for (let g = 0; g < B; ++g) {
									const e = Q * g, o = e % 1, r = Math.floor(e), n = Math.min(Math.ceil(e), I - 1);
									for (let Q = 0; Q < i; ++Q) {
										const e = A[a * I * i + r * i + Q], h = A[a * I * i + n * i + Q], D = A[s * I * i + r * i + Q], w = A[s * I * i + n * i + Q], l = Mi(Mi(e, h, o), Mi(D, w, o), C % 1);
										t[E * B * i + g * i + Q] = l;
									}
								}
							}
							return t;
						}(A, I, g, B, C, i);
						default: throw new Error(`Unsupported resampling method: '${Q}'`);
					}
				}(g, A[2] - A[0], A[3] - A[1], i, Q, I.length, e) : function(A, I, g, B, C, i = "nearest") {
					switch (i.toLowerCase()) {
						case "nearest": return function(A, I, g, B, C) {
							const i = I / B, Q = g / C;
							return A.map((A) => {
								const e = pi(A, B, C);
								for (let t = 0; t < C; ++t) {
									const C = Math.min(Math.round(Q * t), g - 1);
									for (let g = 0; g < B; ++g) {
										const Q = Math.min(Math.round(i * g), I - 1), E = A[C * I + Q];
										e[t * B + g] = E;
									}
								}
								return e;
							});
						}(A, I, g, B, C);
						case "bilinear":
						case "linear": return function(A, I, g, B, C) {
							const i = I / B, Q = g / C;
							return A.map((A) => {
								const e = pi(A, B, C);
								for (let t = 0; t < C; ++t) {
									const C = Q * t, E = Math.floor(C), a = Math.min(Math.ceil(C), g - 1);
									for (let g = 0; g < B; ++g) {
										const Q = i * g, s = Q % 1, o = Math.floor(Q), r = Math.min(Math.ceil(Q), I - 1), n = A[E * I + o], h = A[E * I + r], D = A[a * I + o], w = A[a * I + r], l = Mi(Mi(n, h, s), Mi(D, w, s), C % 1);
										e[t * B + g] = l;
									}
								}
								return e;
							});
						}(A, I, g, B, C);
						default: throw new Error(`Unsupported resampling method: '${i}'`);
					}
				}(g, A[2] - A[0], A[3] - A[1], i, Q, e);
				const t = C;
				return t.width = i ?? A[2] - A[0], t.height = Q ?? A[3] - A[1], t;
			}
			const S = g;
			return S.width = i || A[2] - A[0], S.height = Q || A[3] - A[1], S;
		}
		async readRasters(A = {}) {
			const { window: I, samples: g = [], pool: B = null, width: C, height: i, resampleMethod: Q, fillValue: e, signal: t } = A, E = "interleave" in A && A.interleave, a = I || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (a[0] > a[2] || a[1] > a[3]) throw new Error("Invalid subsets");
			const s = (a[2] - a[0]) * (a[3] - a[1]), o = this.getSamplesPerPixel();
			if (g && g.length) {
				for (let w = 0; w < g.length; ++w) if (g[w] >= o) return Promise.reject(/* @__PURE__ */ new RangeError(`Invalid sample index '${g[w]}'.`));
			} else for (let w = 0; w < o; ++w) g.push(w);
			let r;
			if (E) {
				const { fileDirectory: A } = this, I = A.getValue("SampleFormat"), B = I ? Math.max.apply(null, Array.from(I)) : 1;
				if (1 !== B && 2 !== B && 3 !== B) throw new Error("Unsupported sample format for interleaved data. Must be 1, 2, or 3.");
				const C = A.getValue("BitsPerSample");
				if (r = Ki(B, C ? Math.max.apply(null, Array.from(C)) : 8, s * g.length), e) {
					if (Array.isArray(e)) throw new Error("When reading interleaved data, fillValue must be a single number.");
					r.fill(e);
				}
			} else {
				r = [];
				for (let A = 0; A < g.length; ++A) {
					const I = this.getArrayForSample(g[A], s);
					Array.isArray(e) && A < e.length ? I.fill(e[A]) : e && !Array.isArray(e) && I.fill(e), r.push(I);
				}
			}
			const n = this.fileDirectory.getValue("Compression") || 1, h = await async function(A, I) {
				if (!Ri.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
				const { decoderParameterFn: g } = Ri.get(A);
				return g(I);
			}(n, this.fileDirectory), D = B ? B.bindParameters(n, h) : await async function(A, I) {
				if (!Ri.has(A)) throw new Error(`Unknown compression method identifier: ${A}`);
				const { importFn: g } = Ri.get(A);
				return new (await (g()))(I);
			}(n, h);
			return await this._readRaster(a, g, r, E, D, C, i, Q, t);
		}
		async readRGB(A = {}) {
			const { window: I, pool: g = null, width: B, height: C, resampleMethod: i, enableAlpha: Q = !1, signal: e } = A, t = ("interleave" in A && A.interleave) ?? !1, E = I || [
				0,
				0,
				this.getWidth(),
				this.getHeight()
			];
			if (E[0] > E[2] || E[1] > E[3]) throw new Error("Invalid subsets");
			const a = this.fileDirectory.getValue("PhotometricInterpretation");
			if (a === pA.RGB) {
				let A = [
					0,
					1,
					2
				];
				const E = this.fileDirectory.getValue("ExtraSamples");
				if (E && E[0] !== MA.Unspecified && Q) {
					A = [];
					const I = this.fileDirectory.getValue("BitsPerSample") || [];
					for (let g = 0; g < I.length; g += 1) A.push(g);
				}
				return this.readRasters({
					window: I,
					interleave: t,
					samples: A,
					pool: g,
					width: B,
					height: C,
					resampleMethod: i,
					signal: e
				});
			}
			let s;
			switch (a) {
				case pA.WhiteIsZero:
				case pA.BlackIsZero:
				case pA.Palette:
					s = [0];
					break;
				case pA.CMYK:
					s = [
						0,
						1,
						2,
						3
					];
					break;
				case pA.YCbCr:
				case pA.CIELab:
					s = [
						0,
						1,
						2
					];
					break;
				default: throw new Error("Invalid or unsupported photometric interpretation.");
			}
			const o = {
				window: E,
				interleave: !0,
				samples: s,
				pool: g,
				width: B,
				height: C,
				resampleMethod: i,
				signal: e
			}, { fileDirectory: r } = this, n = await this.readRasters(o), h = 2 ** this.getBitsPerSample(0);
			let D;
			switch (a) {
				case pA.WhiteIsZero:
					D = function(A, I) {
						const { width: g, height: B } = A, C = new Uint8Array(g * B * 3);
						let i;
						for (let Q = 0, e = 0; Q < A.length; ++Q, e += 3) i = 256 - A[Q] / I * 256, C[e] = i, C[e + 1] = i, C[e + 2] = i;
						return C;
					}(n, h);
					break;
				case pA.BlackIsZero:
					D = function(A, I) {
						const { width: g, height: B } = A, C = new Uint8Array(g * B * 3);
						let i;
						for (let Q = 0, e = 0; Q < A.length; ++Q, e += 3) i = A[Q] / I * 256, C[e] = i, C[e + 1] = i, C[e + 2] = i;
						return C;
					}(n, h);
					break;
				case pA.Palette:
					D = function(A, I) {
						const { width: g, height: B } = A, C = new Uint8Array(g * B * 3), i = I.length / 3, Q = I.length / 3 * 2;
						for (let e = 0, t = 0; e < A.length; ++e, t += 3) {
							const g = A[e];
							C[t] = I[g] / 65536 * 256, C[t + 1] = I[g + i] / 65536 * 256, C[t + 2] = I[g + Q] / 65536 * 256;
						}
						return C;
					}(n, await r.loadValue("ColorMap"));
					break;
				case pA.CMYK:
					D = function(A) {
						const { width: I, height: g } = A, B = new Uint8Array(I * g * 3);
						for (let C = 0, i = 0; C < A.length; C += 4, i += 3) {
							const I = A[C], g = A[C + 1], Q = A[C + 2], e = A[C + 3];
							B[i] = (255 - I) / 256 * 255 * ((255 - e) / 256), B[i + 1] = (255 - g) / 256 * 255 * ((255 - e) / 256), B[i + 2] = (255 - Q) / 256 * 255 * ((255 - e) / 256);
						}
						return B;
					}(n);
					break;
				case pA.YCbCr:
					D = function(A) {
						const { width: I, height: g } = A, B = new Uint8ClampedArray(I * g * 3);
						for (let C = 0, i = 0; C < A.length; C += 3, i += 3) {
							const I = A[C], g = A[C + 1], Q = A[C + 2];
							B[i] = I + 1.402 * (Q - 128), B[i + 1] = I - .34414 * (g - 128) - .71414 * (Q - 128), B[i + 2] = I + 1.772 * (g - 128);
						}
						return B;
					}(n);
					break;
				case pA.CIELab:
					D = function(A) {
						const { width: I, height: g } = A, B = new Uint8Array(I * g * 3);
						for (let C = 0, i = 0; C < A.length; C += 3, i += 3) {
							let I, g, Q, e = (A[C + 0] + 16) / 116, t = (A[C + 1] << 24 >> 24) / 500 + e, E = e - (A[C + 2] << 24 >> 24) / 200;
							t = .95047 * (t * t * t > .008856 ? t * t * t : (t - 16 / 116) / 7.787), e = 1 * (e * e * e > .008856 ? e * e * e : (e - 16 / 116) / 7.787), E = 1.08883 * (E * E * E > .008856 ? E * E * E : (E - 16 / 116) / 7.787), I = 3.2406 * t + -1.5372 * e + -.4986 * E, g = -.9689 * t + 1.8758 * e + .0415 * E, Q = .0557 * t + -.204 * e + 1.057 * E, I = I > .0031308 ? 1.055 * I ** (1 / 2.4) - .055 : 12.92 * I, g = g > .0031308 ? 1.055 * g ** (1 / 2.4) - .055 : 12.92 * g, Q = Q > .0031308 ? 1.055 * Q ** (1 / 2.4) - .055 : 12.92 * Q, B[i] = 255 * Math.max(0, Math.min(1, I)), B[i + 1] = 255 * Math.max(0, Math.min(1, g)), B[i + 2] = 255 * Math.max(0, Math.min(1, Q));
						}
						return B;
					}(n);
					break;
				default: throw new Error("Unsupported photometric interpretation.");
			}
			if (!t) {
				const A = new Uint8Array(D.length / 3), I = new Uint8Array(D.length / 3), g = new Uint8Array(D.length / 3);
				for (let B = 0, C = 0; B < D.length; B += 3, ++C) A[C] = D[B], I[C] = D[B + 1], g[C] = D[B + 2];
				D = [
					A,
					I,
					g
				];
			}
			const w = D;
			return w.width = n.width, w.height = n.height, w;
		}
		async getTiePoints() {
			if (!this.fileDirectory.hasTag("ModelTiepoint")) return [];
			const A = await this.fileDirectory.loadValue("ModelTiepoint");
			if ("object" != typeof A) throw new Error("Expected ModelTiepoint to be an array or typed array.");
			const I = [];
			for (let g = 0; g < A.length; g += 6) I.push({
				i: A[g],
				j: A[g + 1],
				k: A[g + 2],
				x: A[g + 3],
				y: A[g + 4],
				z: A[g + 5]
			});
			return I;
		}
		async getGDALMetadata(A = null) {
			const I = {};
			if (!this.fileDirectory.hasTag("GDAL_METADATA")) return null;
			let g = function(A, I) {
				const g = [], B = !1;
				let C, i = 0;
				for (; C = GA(A, I, {
					debug: B,
					startIndex: i
				});) i = C.start + 1 + 4, g.push(C);
				return g;
			}(await this.fileDirectory.loadValue("GDAL_METADATA"), "Item");
			g = null === A ? g.filter((A) => void 0 === dA(A, "sample")) : g.filter((I) => Number(dA(I, "sample")) === A);
			for (let B = 0; B < g.length; ++B) {
				const A = g[B];
				I[dA(A, "name")] = A.inner;
			}
			return I;
		}
		getGDALNoData() {
			const A = this.fileDirectory.hasTag("GDAL_NODATA") && this.fileDirectory.getValue("GDAL_NODATA");
			return A ? Number(A.substring(0, A.length - 1)) : null;
		}
		getOrigin() {
			const A = this.fileDirectory.getValue("ModelTiepoint"), I = this.fileDirectory.getValue("ModelTransformation");
			if (A && 6 === A.length) return [
				A[3],
				A[4],
				A[5]
			];
			if (I) return [
				I[3],
				I[7],
				I[11]
			];
			throw new Error("The image does not have an affine transformation.");
		}
		getResolution(A = null) {
			const I = this.fileDirectory.getValue("ModelPixelScale"), g = this.fileDirectory.getValue("ModelTransformation");
			if (I) return [
				I[0],
				-I[1],
				I[2]
			];
			if (g) return 0 === g[1] && 0 === g[4] ? [
				g[0],
				-g[5],
				g[10]
			] : [
				Math.sqrt(g[0] * g[0] + g[4] * g[4]),
				-Math.sqrt(g[1] * g[1] + g[5] * g[5]),
				g[10]
			];
			if (A) {
				const [I, g, B] = A.getResolution();
				return [
					I * A.getWidth() / this.getWidth(),
					g * A.getHeight() / this.getHeight(),
					B * A.getWidth() / this.getWidth()
				];
			}
			throw new Error("The image does not have an affine transformation.");
		}
		pixelIsArea() {
			return 1 === this.getGeoKeys()?.GTRasterTypeGeoKey;
		}
		getBoundingBox(A = !1) {
			const I = this.getHeight(), g = this.getWidth(), B = this.fileDirectory.getValue("ModelTransformation");
			if (B && !A) {
				const [A, C, , i, Q, e, , t] = B, E = [
					[0, 0],
					[0, I],
					[g, 0],
					[g, I]
				].map(([I, g]) => [i + A * I + C * g, t + Q * I + e * g]), a = E.map((A) => A[0]), s = E.map((A) => A[1]);
				return [
					Math.min(...a),
					Math.min(...s),
					Math.max(...a),
					Math.max(...s)
				];
			}
			{
				const A = this.getOrigin(), B = this.getResolution(), C = A[0], i = A[1], Q = C + B[0] * g, e = i + B[1] * I;
				return [
					Math.min(C, Q),
					Math.min(i, e),
					Math.max(C, Q),
					Math.max(i, e)
				];
			}
		}
	}, Hi = class {
		constructor(A) {
			this._dataView = new DataView(A);
		}
		get buffer() {
			return this._dataView.buffer;
		}
		getUint64(A, I) {
			const g = this.getUint32(A, I), B = this.getUint32(A + 4, I);
			let C;
			if (I) {
				if (C = g + 2 ** 32 * B, !Number.isSafeInteger(C)) throw new Error(`${C} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return C;
			}
			if (C = 2 ** 32 * g + B, !Number.isSafeInteger(C)) throw new Error(`${C} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return C;
		}
		getInt64(A, I) {
			let g = 0;
			const B = (128 & this._dataView.getUint8(A + (I ? 7 : 0))) > 0;
			let C = !0;
			for (let i = 0; i < 8; i++) {
				let Q = this._dataView.getUint8(A + (I ? i : 7 - i));
				B && (C ? 0 !== Q && (Q = 255 & ~(Q - 1), C = !1) : Q = 255 & ~Q), g += Q * 256 ** i;
			}
			return B && (g = -g), g;
		}
		getUint8(A) {
			return this._dataView.getUint8(A);
		}
		getInt8(A) {
			return this._dataView.getInt8(A);
		}
		getUint16(A, I) {
			return this._dataView.getUint16(A, I);
		}
		getInt16(A, I) {
			return this._dataView.getInt16(A, I);
		}
		getUint32(A, I) {
			return this._dataView.getUint32(A, I);
		}
		getInt32(A, I) {
			return this._dataView.getInt32(A, I);
		}
		getFloat16(A, I) {
			return yA(this._dataView, A, I);
		}
		getFloat32(A, I) {
			return this._dataView.getFloat32(A, I);
		}
		getFloat64(A, I) {
			return this._dataView.getFloat64(A, I);
		}
	}, bi = class {
		constructor(A, I, g, B) {
			this._dataView = new DataView(A), this._sliceOffset = I, this._littleEndian = g, this._bigTiff = B;
		}
		get sliceOffset() {
			return this._sliceOffset;
		}
		get sliceTop() {
			return this._sliceOffset + this.buffer.byteLength;
		}
		get littleEndian() {
			return this._littleEndian;
		}
		get bigTiff() {
			return this._bigTiff;
		}
		get buffer() {
			return this._dataView.buffer;
		}
		covers(A, I) {
			return this.sliceOffset <= A && this.sliceTop >= A + I;
		}
		readUint8(A) {
			return this._dataView.getUint8(A - this._sliceOffset);
		}
		readInt8(A) {
			return this._dataView.getInt8(A - this._sliceOffset);
		}
		readUint16(A) {
			return this._dataView.getUint16(A - this._sliceOffset, this._littleEndian);
		}
		readInt16(A) {
			return this._dataView.getInt16(A - this._sliceOffset, this._littleEndian);
		}
		readUint32(A) {
			return this._dataView.getUint32(A - this._sliceOffset, this._littleEndian);
		}
		readInt32(A) {
			return this._dataView.getInt32(A - this._sliceOffset, this._littleEndian);
		}
		readFloat32(A) {
			return this._dataView.getFloat32(A - this._sliceOffset, this._littleEndian);
		}
		readFloat64(A) {
			return this._dataView.getFloat64(A - this._sliceOffset, this._littleEndian);
		}
		readUint64(A) {
			const I = this.readUint32(A), g = this.readUint32(A + 4);
			let B;
			if (this._littleEndian) {
				if (B = I + 2 ** 32 * g, !Number.isSafeInteger(B)) throw new Error(`${B} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
				return B;
			}
			if (B = 2 ** 32 * I + g, !Number.isSafeInteger(B)) throw new Error(`${B} exceeds MAX_SAFE_INTEGER. Precision may be lost. Please report if you get this message to https://github.com/geotiffjs/geotiff.js/issues`);
			return B;
		}
		readInt64(A) {
			let I = 0;
			const g = (128 & this._dataView.getUint8(A + (this._littleEndian ? 7 : 0))) > 0;
			let B = !0;
			for (let C = 0; C < 8; C++) {
				let i = this._dataView.getUint8(A + (this._littleEndian ? C : 7 - C));
				g && (B ? 0 !== i && (i = 255 & ~(i - 1), B = !1) : i = 255 & ~i), I += i * 256 ** C;
			}
			return g && (I = -I), I;
		}
		readOffset(A) {
			return this._bigTiff ? this.readUint64(A) : this.readUint32(A);
		}
	};
	function qi(A) {
		if (void 0 !== Object.fromEntries) return Object.fromEntries(A);
		const I = {};
		for (const [g, B] of A) I[g.toLowerCase()] = B;
		return I;
	}
	function xi(A) {
		return qi(A.split("\r\n").map((A) => {
			const I = A.split(":").map((A) => A.trim());
			return I[0] = I[0].toLowerCase(), I;
		}));
	}
	function Ti(A) {
		let I = NaN, g = NaN, B = NaN;
		return A && ([, I, g, B] = (A.match(/bytes (\d+)-(\d+)\/(\d+)/) || []).map(Number)), {
			start: I,
			end: g,
			total: B
		};
	}
	var _i = class {
		async fetch(A, I) {
			return Promise.all(A.map(async (A) => (await this.fetchSlice(A, I)).data));
		}
		async fetchSlice(A, I) {
			throw new Error(`fetching of slice ${A} not possible, not implemented`);
		}
		get fileSize() {
			return null;
		}
		async close() {}
	}, Oi = class extends Map {
		constructor(A = {}) {
			if (super(), !(A.maxSize && A.maxSize > 0)) throw new TypeError("`maxSize` must be a number greater than 0");
			if ("number" == typeof A.maxAge && 0 === A.maxAge) throw new TypeError("`maxAge` must be a number greater than 0");
			this.maxSize = A.maxSize, this.maxAge = A.maxAge || Number.POSITIVE_INFINITY, this.onEviction = A.onEviction, this.cache = /* @__PURE__ */ new Map(), this.oldCache = /* @__PURE__ */ new Map(), this._size = 0;
		}
		_emitEvictions(A) {
			if ("function" == typeof this.onEviction) for (const [I, g] of A) this.onEviction(I, g.value);
		}
		_deleteIfExpired(A, I) {
			return "number" == typeof I.expiry && I.expiry <= Date.now() && ("function" == typeof this.onEviction && this.onEviction(A, I.value), this.delete(A));
		}
		_getOrDeleteIfExpired(A, I) {
			if (!1 === this._deleteIfExpired(A, I)) return I.value;
		}
		_getItemValue(A, I) {
			return I.expiry ? this._getOrDeleteIfExpired(A, I) : I.value;
		}
		_peek(A, I) {
			const g = I.get(A);
			return this._getItemValue(A, g);
		}
		_set(A, I) {
			this.cache.set(A, I), this._size++, this._size >= this.maxSize && (this._size = 0, this._emitEvictions(this.oldCache), this.oldCache = this.cache, this.cache = /* @__PURE__ */ new Map());
		}
		_moveToRecent(A, I) {
			this.oldCache.delete(A), this._set(A, I);
		}
		*_entriesAscending() {
			for (const A of this.oldCache) {
				const [I, g] = A;
				this.cache.has(I) || !1 === this._deleteIfExpired(I, g) && (yield A);
			}
			for (const A of this.cache) {
				const [I, g] = A;
				!1 === this._deleteIfExpired(I, g) && (yield A);
			}
		}
		get(A) {
			if (this.cache.has(A)) {
				const I = this.cache.get(A);
				return this._getItemValue(A, I);
			}
			if (this.oldCache.has(A)) {
				const I = this.oldCache.get(A);
				if (!1 === this._deleteIfExpired(A, I)) return this._moveToRecent(A, I), I.value;
			}
		}
		set(A, I, { maxAge: g = this.maxAge } = {}) {
			const B = "number" == typeof g && g !== Number.POSITIVE_INFINITY ? Date.now() + g : void 0;
			return this.cache.has(A) ? this.cache.set(A, {
				value: I,
				expiry: B
			}) : this._set(A, {
				value: I,
				expiry: B
			}), this;
		}
		has(A) {
			return this.cache.has(A) ? !this._deleteIfExpired(A, this.cache.get(A)) : !!this.oldCache.has(A) && !this._deleteIfExpired(A, this.oldCache.get(A));
		}
		peek(A) {
			return this.cache.has(A) ? this._peek(A, this.cache) : this.oldCache.has(A) ? this._peek(A, this.oldCache) : void 0;
		}
		delete(A) {
			const I = this.cache.delete(A);
			return I && this._size--, this.oldCache.delete(A) || I;
		}
		clear() {
			this.cache.clear(), this.oldCache.clear(), this._size = 0;
		}
		resize(A) {
			if (!(A && A > 0)) throw new TypeError("`maxSize` must be a number greater than 0");
			const I = [...this._entriesAscending()], g = I.length - A;
			g < 0 ? (this.cache = new Map(I), this.oldCache = /* @__PURE__ */ new Map(), this._size = I.length) : (g > 0 && this._emitEvictions(I.slice(0, g)), this.oldCache = new Map(I.slice(g)), this.cache = /* @__PURE__ */ new Map(), this._size = 0), this.maxSize = A;
		}
		*keys() {
			for (const [A] of this) yield A;
		}
		*values() {
			for (const [, A] of this) yield A;
		}
		*[Symbol.iterator]() {
			for (const A of this.cache) {
				const [I, g] = A;
				!1 === this._deleteIfExpired(I, g) && (yield [I, g.value]);
			}
			for (const A of this.oldCache) {
				const [I, g] = A;
				this.cache.has(I) || !1 === this._deleteIfExpired(I, g) && (yield [I, g.value]);
			}
		}
		*entriesDescending() {
			let A = [...this.cache];
			for (let I = A.length - 1; I >= 0; --I) {
				const [g, B] = A[I];
				!1 === this._deleteIfExpired(g, B) && (yield [g, B.value]);
			}
			A = [...this.oldCache];
			for (let I = A.length - 1; I >= 0; --I) {
				const [g, B] = A[I];
				this.cache.has(g) || !1 === this._deleteIfExpired(g, B) && (yield [g, B.value]);
			}
		}
		*entriesAscending() {
			for (const [A, I] of this._entriesAscending()) yield [A, I.value];
		}
		get size() {
			if (!this._size) return this.oldCache.size;
			let A = 0;
			for (const I of this.oldCache.keys()) this.cache.has(I) || A++;
			return Math.min(this._size + A, this.maxSize);
		}
		entries() {
			return this.entriesAscending();
		}
		forEach(A, I = this) {
			for (const [g, B] of this.entriesAscending()) A.call(I, B, g, this);
		}
		get [Symbol.toStringTag]() {
			return JSON.stringify([...this.entriesAscending()]);
		}
	}, Pi = class A extends Error {
		constructor(...I) {
			super(...I), Error.captureStackTrace && Error.captureStackTrace(this, A), this.name = "AbortError", this.signal = void 0;
		}
	};
	const vi = class extends Error {
		constructor(A, I) {
			super(I), this.errors = A, this.message = I, this.name = "AggregateError";
		}
	};
	var Zi = class {
		constructor(A, I, g) {
			this.offset = A, this.length = I, this.data = g;
		}
		get top() {
			return this.offset + this.length;
		}
	}, Vi = class {
		constructor(A, I, g) {
			this.offset = A, this.length = I, this.blockIds = g;
		}
	}, ji = class extends _i {
		constructor(A, { blockSize: I = 65536, cacheSize: g = 100 } = {}) {
			super(), this.source = A, this.blockSize = I, this.blockCache = new Oi({
				maxSize: g,
				onEviction: (A, I) => {
					this.evictedBlocks.set(A, I);
				}
			}), this.evictedBlocks = /* @__PURE__ */ new Map(), this.blockRequests = /* @__PURE__ */ new Map(), this.blockIdsToFetch = /* @__PURE__ */ new Set(), this.abortedBlockIds = /* @__PURE__ */ new Set();
		}
		get fileSize() {
			return this.source.fileSize;
		}
		async fetch(A, I) {
			const g = [], B = [], C = [];
			this.evictedBlocks.clear();
			for (const { offset: s, length: o } of A) {
				let A = s + o;
				const { fileSize: I } = this;
				null !== I && (A = Math.min(A, I));
				for (let i = Math.floor(s / this.blockSize) * this.blockSize; i < A; i += this.blockSize) {
					const A = Math.floor(i / this.blockSize);
					this.blockCache.has(A) || this.blockRequests.has(A) || (this.blockIdsToFetch.add(A), B.push(A)), this.blockRequests.has(A) && g.push(this.blockRequests.get(A)), C.push(A);
				}
			}
			await async function() {
				return new Promise((A) => setTimeout(A, void 0));
			}(), this.fetchBlocks(I);
			const i = [];
			for (const s of B) this.blockRequests.has(s) && i.push(this.blockRequests.get(s));
			await Promise.allSettled(g), await Promise.allSettled(i);
			const Q = [], e = C.filter((A) => this.abortedBlockIds.has(A) || !this.blockCache.has(A));
			if (e.forEach((A) => this.blockIdsToFetch.add(A)), e.length > 0 && I && !I.aborted) {
				this.fetchBlocks();
				for (const A of e) {
					const I = this.blockRequests.get(A);
					if (!I) throw new Error(`Block ${A} is not in the block requests`);
					Q.push(I);
				}
				await Promise.allSettled(Q);
			}
			if (I && I.aborted) throw new Pi("Request was aborted");
			const t = C.map((A) => this.blockCache.get(A) || this.evictedBlocks.get(A)), E = t.filter((A) => !A);
			if (E.length) throw new vi(E, "Request failed");
			const a = new Map(function(A, I) {
				const g = Array.isArray(A) ? A : Array.from(A), B = Array.isArray(I) ? I : Array.from(I);
				return g.map((A, I) => [A, B[I]]);
			}(C, t));
			return this.readSliceData(A, a);
		}
		fetchBlocks(A) {
			if (this.blockIdsToFetch.size > 0) {
				const I = this.groupBlocks(this.blockIdsToFetch), g = I.map(async (I) => ({
					...I,
					...await this.source.fetchSlice(I, A)
				}));
				for (let B = 0; B < I.length; ++B) {
					const C = I[B];
					for (const I of C.blockIds) this.blockRequests.set(I, (async () => {
						try {
							const A = (await Promise.all(g))[B], C = I * this.blockSize, i = C - A.offset, Q = Math.min(i + this.blockSize, A.data.byteLength), e = A.data.slice(i, Q), t = new Zi(C, e.byteLength, e);
							this.blockCache.set(I, t), this.abortedBlockIds.delete(I);
						} catch (Mg) {
							if (!(Mg instanceof Pi && "AbortError" === Mg.name)) throw Mg;
							Mg.signal = A, this.blockCache.delete(I), this.abortedBlockIds.add(I);
						} finally {
							this.blockRequests.delete(I);
						}
					})());
				}
				this.blockIdsToFetch.clear();
			}
		}
		groupBlocks(A) {
			const I = Array.from(A).sort((A, I) => A - I);
			if (0 === I.length) return [];
			let g = [], B = null;
			const C = [];
			for (const i of I) null === B || B + 1 === i ? (g.push(i), B = i) : (C.push(new Vi(g[0] * this.blockSize, g.length * this.blockSize, g)), g = [i], B = i);
			return C.push(new Vi(g[0] * this.blockSize, g.length * this.blockSize, g)), C;
		}
		readSliceData(A, I) {
			return A.map((A) => {
				let g = A.offset + A.length;
				null !== this.fileSize && (g = Math.min(this.fileSize, g));
				const B = Math.floor(A.offset / this.blockSize), C = Math.floor((g - 1) / this.blockSize), i = new ArrayBuffer(A.length), Q = new Uint8Array(i);
				for (let e = B; e <= C; ++e) {
					const B = I.get(e);
					if (!B) continue;
					const C = B.offset - A.offset;
					let i, t = 0, E = 0;
					C < 0 ? t = -C : C > 0 && (E = C), i = B.top - g < 0 ? B.length - t : g - B.offset - t;
					const a = new Uint8Array(B.data, t, i);
					Q.set(a, E);
				}
				return i;
			});
		}
	}, zi = class {
		constructor(A) {
			this.url = A;
		}
		async request(A) {
			throw new Error("request is not implemented");
		}
	}, Wi = class extends _i {
		constructor(A, { headers: I, maxRanges: g = 0, allowFullFile: B } = {}) {
			super(), this.client = A, this.headers = I, this.maxRanges = g, this.allowFullFile = B, this._fileSize = null;
		}
		async fetch(A, I) {
			return this.maxRanges >= A.length ? this.fetchSlices(A, I).then((A) => A.map((A) => A.data)) : (this.maxRanges > 0 && A.length, Promise.all(A.map(async (A) => (await this.fetchSlice(A, I)).data)));
		}
		async fetchSlices(A, I) {
			const g = await this.client.request({
				headers: {
					...this.headers,
					Range: `bytes=${A.map(({ offset: A, length: I }) => `${A}-${A + I - 1}`).join(",")}`
				},
				signal: I
			});
			if (g.ok) {
				if (206 === g.status) {
					const { type: B, params: C } = function(A) {
						if (!A) return {
							type: null,
							params: {}
						};
						const [I, ...g] = A.split(";").map((A) => A.trim());
						return {
							type: I,
							params: qi(g.map((A) => A.split("=")))
						};
					}(g.getHeader("content-type"));
					if ("multipart/byteranges" === B) {
						const A = function(A, I) {
							let g = -1;
							const B = new TextDecoder("ascii"), C = [], i = `--${I}`, Q = `${i}--`;
							for (let e = 0; e < 10; ++e) B.decode(new Uint8Array(A, e, i.length)) === i && (g = e);
							if (-1 === g) throw new Error("Could not find initial boundary");
							for (; g < A.byteLength;) {
								const I = B.decode(new Uint8Array(A, g, Math.min(i.length + 1024, A.byteLength - g)));
								if (0 === I.length || I.startsWith(Q)) break;
								if (!I.startsWith(i)) throw new Error("Part does not start with boundary");
								const e = I.substr(i.length + 2);
								if (0 === e.length) break;
								const t = e.indexOf("\r\n\r\n"), E = xi(e.substr(0, t)), { start: a, end: s, total: o } = Ti(E["content-range"]), r = g + i.length + t + 4, n = s + 1 - a;
								C.push({
									headers: E,
									data: A.slice(r, r + n),
									offset: a,
									length: n,
									fileSize: o
								}), g = r + n + 4;
							}
							return C;
						}(await g.getData(), C.boundary);
						return this._fileSize = A[0].fileSize || null, A;
					}
					const i = await g.getData(), { start: Q, end: e, total: t } = Ti(g.getHeader("content-range"));
					this._fileSize = t || null;
					const E = [{
						data: i,
						offset: Q,
						length: e + 1 - Q
					}];
					if (A.length > 1) {
						const g = await Promise.all(A.slice(1).map((A) => this.fetchSlice(A, I)));
						return E.concat(g);
					}
					return E;
				}
				{
					if (!this.allowFullFile) throw new Error("Server responded with full file");
					const A = await g.getData();
					return this._fileSize = A.byteLength, [{
						data: A,
						offset: 0,
						length: A.byteLength
					}];
				}
			}
			throw new Error("Error fetching data.");
		}
		async fetchSlice(A, I) {
			const { offset: g, length: B } = A, C = await this.client.request({
				headers: {
					...this.headers,
					Range: `bytes=${g}-${g + B - 1}`
				},
				signal: I
			});
			if (C.ok) {
				if (206 === C.status) {
					const A = await C.getData(), { total: I } = Ti(C.getHeader("content-range"));
					return this._fileSize = I || null, {
						data: A,
						offset: g,
						length: B
					};
				}
				{
					if (!this.allowFullFile) throw new Error("Server responded with full file");
					const A = await C.getData();
					return this._fileSize = A.byteLength, {
						data: A,
						offset: 0,
						length: A.byteLength
					};
				}
			}
			throw new Error("Error fetching data.");
		}
		get fileSize() {
			return this._fileSize;
		}
	};
	function Xi(A, I) {
		switch (A) {
			case kA.BYTE:
			case kA.ASCII:
			case kA.UNDEFINED: return new Uint8Array(I);
			case kA.SBYTE: return new Int8Array(I);
			case kA.SHORT: return new Uint16Array(I);
			case kA.SSHORT: return new Int16Array(I);
			case kA.LONG:
			case kA.IFD: return new Uint32Array(I);
			case kA.SLONG: return new Int32Array(I);
			case kA.LONG8:
			case kA.IFD8:
			case kA.SLONG8: return new Array(I);
			case kA.RATIONAL: return new Uint32Array(2 * I);
			case kA.SRATIONAL: return new Int32Array(2 * I);
			case kA.FLOAT: return new Float32Array(I);
			case kA.DOUBLE: return new Float64Array(I);
			default: throw new RangeError(`Invalid field type: ${A}`);
		}
	}
	function $i(A, I) {
		switch (I) {
			case kA.BYTE:
			case kA.ASCII:
			case kA.UNDEFINED: return A.readUint8;
			case kA.SBYTE: return A.readInt8;
			case kA.SHORT: return A.readUint16;
			case kA.SSHORT: return A.readInt16;
			case kA.LONG:
			case kA.IFD: return A.readUint32;
			case kA.SLONG: return A.readInt32;
			case kA.LONG8:
			case kA.IFD8: return A.readUint64;
			case kA.SLONG8: return A.readInt64;
			case kA.RATIONAL: return A.readUint32;
			case kA.SRATIONAL: return A.readInt32;
			case kA.FLOAT: return A.readFloat32;
			case kA.DOUBLE: return A.readFloat64;
			default: throw new RangeError(`Invalid field type: ${I}`);
		}
	}
	function AQ(A = null, I, g, B, C, i, Q = !1) {
		const e = NA(B), t = A || Xi(B, C), E = B === kA.RATIONAL || B === kA.SRATIONAL;
		if (E) for (let a = 0; a < C; a += 2) t[a] = I.call(g, i + a * e), t[a + 1] = I.call(g, i + (a * e + 4));
		else for (let a = 0; a < C; ++a) t[a] = I.call(g, i + a * e);
		return B === kA.ASCII ? new TextDecoder("utf-8").decode(t) : 1 !== C || Q || E ? t : t[0];
	}
	bA();
	var IQ = class {
		constructor(A, I, g, B, C) {
			this.source = A, this.arrayOffset = I, this.littleEndian = g, this.fieldType = B, this.length = C, this.data = Xi(B, C), this.itemSize = NA(B), this.maskBitmap = new Uint8Array(Math.ceil(C / 8)), this.fetchIndexPromises = /* @__PURE__ */ new Map(), this.fullFetchPromise = null;
		}
		async loadAll() {
			return this.fullFetchPromise || (this.fullFetchPromise = this.source.fetch([{
				offset: this.arrayOffset,
				length: this.itemSize * this.length
			}]).then((A) => {
				const I = new bi(A[0], this.arrayOffset, !0, !1), g = AQ(this.data, $i(I, this.fieldType), I, this.fieldType, this.length, this.arrayOffset, !0);
				return this.maskBitmap.fill(255), this.fetchIndexPromises.clear(), g;
			})), this.fullFetchPromise;
		}
		async get(A) {
			if (A < 0 || A >= this.data.length) throw new RangeError(`Index ${A} out of bounds for length ${this.data.length}`);
			const I = Math.floor(A / 8), g = 1 << A % 8, B = this.arrayOffset + A * this.itemSize;
			if (0 === (this.maskBitmap[I] & g)) {
				if (!this.fetchIndexPromises.has(A)) {
					const C = this.source.fetch([{
						offset: B,
						length: this.itemSize
					}]).then((C) => {
						const i = new bi(C[0], this.arrayOffset + A * this.itemSize, !0, !1), Q = $i(i, this.fieldType).call(i, B);
						return this.data[A] = Q, this.maskBitmap[I] |= g, this.fetchIndexPromises.delete(A), Q;
					});
					this.fetchIndexPromises.set(A, C);
				}
				return this.fetchIndexPromises.get(A);
			}
			return this.data[A];
		}
	}, gQ = class {
		constructor(A, I, g, B) {
			this.actualizedFields = A, this.deferredFields = I, this.deferredFieldsBeingResolved = /* @__PURE__ */ new Map(), this.deferredArrays = g, this.nextIFDByteOffset = B;
		}
		hasTag(A) {
			const I = FA(A);
			return this.actualizedFields.has(I) || this.deferredFields.has(I) || this.deferredArrays.has(I);
		}
		getValue(A) {
			const I = FA(A);
			if (this.deferredFields.has(I) || this.deferredArrays.has(I)) {
				const A = YA[I]?.name || `Tag${I}`;
				throw new Error(`Field '${A}' (${I}) is deferred. Use loadValue() to load it asynchronously.`);
			}
			if (this.actualizedFields.has(I)) return this.actualizedFields.get(I);
		}
		async loadValue(A) {
			const I = FA(A);
			if (this.actualizedFields.has(I)) return this.actualizedFields.get(I);
			if (this.deferredFieldsBeingResolved.has(I)) return this.deferredFieldsBeingResolved.get(I);
			const g = this.deferredFields.get(I);
			if (g) {
				this.deferredFields.delete(I);
				const A = (async () => {
					try {
						const A = await g();
						return this.actualizedFields.set(I, A), A;
					} finally {
						this.deferredFieldsBeingResolved.delete(I);
					}
				})();
				return this.deferredFieldsBeingResolved.set(I, A), A;
			}
			const B = this.deferredArrays.get(I);
			return B ? B.loadAll() : void 0;
		}
		async loadValueIndexed(A, I) {
			const g = FA(A);
			if (this.actualizedFields.has(g)) return this.actualizedFields.get(g)[I];
			if (this.deferredArrays.has(g)) return this.deferredArrays.get(g).get(I);
			if (this.hasTag(g)) {
				const A = await this.loadValue(g);
				if (A && "number" != typeof A) return A[I];
			}
		}
		parseGeoKeyDirectory() {
			const A = this.getValue("GeoKeyDirectory");
			if (!A) return null;
			const I = {};
			for (let g = 4; g <= 4 * A[3]; g += 4) {
				const B = JA[A[g]], C = A[g + 1] || null, i = A[g + 2], Q = A[g + 3];
				let e = null;
				if (C) {
					if (e = this.getValue(C), null == e) throw new Error(`Could not get value of geoKey '${B}'.`);
					"string" == typeof e ? e = e.substring(Q, Q + i - 1) : e.subarray && (e = e.subarray(Q, Q + i), 1 === i && (e = e[0]));
				} else e = Q;
				I[B] = e;
			}
			return I;
		}
		toObject() {
			const A = {};
			for (const [I, g] of this.actualizedFields.entries()) {
				const B = "number" == typeof I ? YA[I] : void 0;
				A[B ? B.name : `Tag${I}`] = g;
			}
			return A;
		}
	}, BQ = class {
		constructor(A, I, g, B = !1) {
			this.source = A, this.littleEndian = I, this.bigTiff = g, this.eager = B;
		}
		async getSlice(A, I) {
			const g = this.bigTiff ? 4048 : 1024;
			return new bi((await this.source.fetch([{
				offset: A,
				length: void 0 !== I ? I : g
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async parseFileDirectoryAt(A) {
			const I = this.bigTiff ? 20 : 12, g = this.bigTiff ? 8 : 2;
			let B = await this.getSlice(A);
			const C = this.bigTiff ? B.readUint64(A) : B.readUint16(A), i = C * (I + (this.bigTiff ? 16 : 6));
			B.covers(A, i) || (B = await this.getSlice(A, i));
			const Q = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
			let E = A + (this.bigTiff ? 8 : 2);
			for (let s = 0; s < C; E += I, ++s) {
				const A = B.readUint16(E), I = B.readUint16(E + 2), g = this.bigTiff ? B.readUint64(E + 4) : B.readUint32(E + 4);
				let C = null, i = null, a = null;
				const s = NA(I), o = E + (this.bigTiff ? 12 : 8), r = YA[A]?.isArray, n = YA[A]?.eager || this.eager;
				if (s * g <= (this.bigTiff ? 8 : 4)) C = AQ(Xi(I, g), $i(B, I), B, I, g, o, r);
				else {
					const A = B.readOffset(o), Q = NA(I) * g;
					if (B.covers(A, Q)) C = AQ(Xi(I, g), $i(B, I), B, I, g, A, r);
					else if (n) {
						const B = await this.getSlice(A, Q);
						C = AQ(Xi(I, g), $i(B, I), B, I, g, A, r);
					} else r ? a = new IQ(this.source, A, this.littleEndian, I, g) : i = async () => {
						const B = await this.getSlice(A, Q);
						return AQ(Xi(I, g), $i(B, I), B, I, g, A, r);
					};
				}
				null !== C ? Q.set(A, C) : null !== i ? e.set(A, i) : null !== a && t.set(A, a);
			}
			return new gQ(Q, e, t, B.readOffset(A + g + I * C));
		}
	};
	function CQ(A, I, g, B) {
		let C = null, i = null;
		const Q = NA(I);
		switch (I) {
			case kA.BYTE:
			case kA.ASCII:
			case kA.UNDEFINED:
				C = new Uint8Array(g), i = A.readUint8;
				break;
			case kA.SBYTE:
				C = new Int8Array(g), i = A.readInt8;
				break;
			case kA.SHORT:
				C = new Uint16Array(g), i = A.readUint16;
				break;
			case kA.SSHORT:
				C = new Int16Array(g), i = A.readInt16;
				break;
			case kA.LONG:
			case kA.IFD:
				C = new Uint32Array(g), i = A.readUint32;
				break;
			case kA.SLONG:
				C = new Int32Array(g), i = A.readInt32;
				break;
			case kA.LONG8:
			case kA.IFD8:
				C = new Array(g), i = A.readUint64;
				break;
			case kA.SLONG8:
				C = new Array(g), i = A.readInt64;
				break;
			case kA.RATIONAL:
				C = new Uint32Array(2 * g), i = A.readUint32;
				break;
			case kA.SRATIONAL:
				C = new Int32Array(2 * g), i = A.readInt32;
				break;
			case kA.FLOAT:
				C = new Float32Array(g), i = A.readFloat32;
				break;
			case kA.DOUBLE: C = new Float64Array(g), i = A.readFloat64;
		}
		if (null === C || null === i) throw new RangeError(`Invalid field type: ${I}`);
		if (I !== kA.RATIONAL && I !== kA.SRATIONAL) for (let e = 0; e < g; ++e) C[e] = i.call(A, B + e * Q);
		else for (let e = 0; e < g; e += 2) C[e] = i.call(A, B + e * Q), C[e + 1] = i.call(A, B + (e * Q + 4));
		return I === kA.ASCII ? new TextDecoder("utf-8").decode(C) : C;
	}
	bA();
	var iQ = class extends Error {
		constructor(A) {
			super(`No image at index ${A}`), this.index = A;
		}
	}, QQ = class {
		async getImage(A = 0) {
			throw new Error("Not implemented");
		}
		async getImageCount() {
			throw new Error("Not implemented");
		}
		async readRasters(A = {}) {
			const { window: I, width: g, height: B } = A;
			let { resX: C, resY: i, bbox: Q } = A;
			const e = await this.getImage();
			let t = e;
			const E = await this.getImageCount(), a = e.getBoundingBox();
			if (I && Q) throw new Error("Both \"bbox\" and \"window\" passed.");
			if (g || B) {
				if (I) {
					const [A, g] = e.getOrigin(), [B, C] = e.getResolution();
					Q = [
						A + I[0] * B,
						g + I[1] * C,
						A + I[2] * B,
						g + I[3] * C
					];
				}
				const A = Q || a;
				if (g) {
					if (C) throw new Error("Both width and resX passed");
					C = (A[2] - A[0]) / g;
				}
				if (B) {
					if (i) throw new Error("Both width and resY passed");
					i = (A[3] - A[1]) / B;
				}
			}
			if (C || i) {
				const A = [];
				for (let I = 0; I < E; ++I) {
					const g = await this.getImage(I), B = g.fileDirectory.getValue("SubfileType"), C = g.fileDirectory.getValue("NewSubfileType");
					(0 === I || 2 === B || 1 & (C || 0)) && A.push(g);
				}
				A.sort((A, I) => A.getWidth() - I.getWidth());
				for (let I = 0; I < A.length; ++I) {
					const g = A[I], B = (a[2] - a[0]) / g.getWidth(), Q = (a[3] - a[1]) / g.getHeight();
					if (t = g, C && C > B || i && i > Q) break;
				}
			}
			let s = I;
			if (Q) {
				const [A, I] = e.getOrigin(), [g, B] = t.getResolution(e);
				s = [
					Math.round((Q[0] - A) / g),
					Math.round((Q[1] - I) / B),
					Math.round((Q[2] - A) / g),
					Math.round((Q[3] - I) / B)
				], s = [
					Math.min(s[0], s[2]),
					Math.min(s[1], s[3]),
					Math.max(s[0], s[2]),
					Math.max(s[1], s[3])
				];
			}
			return t.readRasters({
				...A,
				window: s
			});
		}
	}, eQ = class A extends QQ {
		constructor(A, I, g, B, C = {}) {
			super(), this.source = A, this.parser = new BQ(A, I, g, !1), this.littleEndian = I, this.bigTiff = g, this.firstIFDOffset = B, this.cache = C.cache || !1, this.ifdRequests = [], this.ghostValues = null;
		}
		async getSlice(A, I) {
			const g = this.bigTiff ? 4048 : 1024;
			return new bi((await this.source.fetch([{
				offset: A,
				length: void 0 !== I ? I : g
			}]))[0], A, this.littleEndian, this.bigTiff);
		}
		async requestIFD(A) {
			if (this.ifdRequests[A]) return this.ifdRequests[A];
			if (0 === A) return this.ifdRequests[A] = this.parser.parseFileDirectoryAt(this.firstIFDOffset), this.ifdRequests[A];
			if (!this.ifdRequests[A - 1]) try {
				this.ifdRequests[A - 1] = this.requestIFD(A - 1);
			} catch (I) {
				if (I instanceof iQ) throw new iQ(A);
				throw I;
			}
			return this.ifdRequests[A] = (async () => {
				const I = this.ifdRequests[A - 1];
				if (!I) throw new Error("Previous IFD request missing");
				const g = await I;
				if (0 === g.nextIFDByteOffset) throw new iQ(A);
				return this.parser.parseFileDirectoryAt(g.nextIFDByteOffset);
			})(), this.ifdRequests[A];
		}
		async getImage(A = 0) {
			return new Ji(await this.requestIFD(A), this.littleEndian, this.cache, this.source);
		}
		async getImageCount() {
			let A = 0, I = !0;
			for (; I;) try {
				await this.requestIFD(A), ++A;
			} catch (g) {
				if (!(g instanceof iQ)) throw g;
				I = !1;
			}
			return A;
		}
		async getGhostValues() {
			const A = this.bigTiff ? 16 : 8;
			if (null !== this.ghostValues) return this.ghostValues;
			let I = await this.getSlice(A, 130);
			if ("GDAL_STRUCTURAL_METADATA_SIZE=" === CQ(I, kA.ASCII, 30, A)) {
				const g = CQ(I, kA.ASCII, 130, A).split("\n")[0], B = Number(g.split("=")[1].split(" ")[0]) + g.length;
				B > 130 && (I = await this.getSlice(A, B));
				const C = CQ(I, kA.ASCII, B, A), i = {};
				C.split("\n").filter((A) => A.length > 0).map((A) => A.split("=")).forEach(([A, I]) => {
					i[A] = I;
				}), this.ghostValues = i;
			}
			return this.ghostValues;
		}
		static async fromSource(I, g, B) {
			const C = (await I.fetch([{
				offset: 0,
				length: 1024
			}], B))[0], i = new Hi(C), Q = i.getUint16(0, !1);
			let e;
			if (18761 === Q) e = !0;
			else {
				if (19789 !== Q) throw new TypeError("Invalid byte order value.");
				e = !1;
			}
			const t = i.getUint16(2, e);
			let E;
			if (42 === t) E = !1;
			else {
				if (43 !== t) throw new TypeError("Invalid magic number.");
				if (E = !0, 8 !== i.getUint16(4, e)) throw new Error("Unsupported offset byte-size.");
			}
			const a = E ? i.getUint64(8, e) : i.getUint32(4, e);
			return new A(I, e, E, a, g);
		}
		close() {
			return "function" == typeof this.source.close && this.source.close();
		}
	};
	function tQ(A, I) {
		let g = !1;
		const [B, C] = A;
		for (let i = 0, Q = I.length - 1; i < I.length; Q = i++) {
			const A = I[i][0], e = I[i][1], t = I[Q][0], E = I[Q][1];
			e > C != E > C && B < (t - A) * (C - e) / (E - e) + A && (g = !g);
		}
		return g;
	}
	function EQ(A, I) {
		if (!Array.isArray(I) || 0 === I.length || !tQ(A, I[0])) return !1;
		for (let g = 1; g < I.length; g++) if (tQ(A, I[g])) return !1;
		return !0;
	}
	function aQ(A, I) {
		return !(!A || !I) && ("Polygon" === I.type ? EQ(A, I.coordinates) : "MultiPolygon" === I.type && (I.coordinates || []).some((I) => EQ(A, I)));
	}
	const sQ = 6378137, oQ = Math.PI / 180;
	function rQ(A, I) {
		const g = Math.max(-85.05112878, Math.min(85.05112878, I));
		return [sQ * A * oQ, sQ * Math.log(Math.tan(Math.PI / 4 + g * oQ / 2))];
	}
	function nQ(A, I) {
		return [A / sQ / oQ, (2 * Math.atan(Math.exp(I / sQ)) - Math.PI / 2) / oQ];
	}
	function hQ(A, I, g) {
		const [B, C] = rQ(g.oeste, g.sul), [i, Q] = rQ(g.leste, g.norte), e = Math.max(0, Math.floor((B - I[0]) / A.resolucao)), t = Math.min(A.largura, Math.ceil((i - I[0]) / A.resolucao)), E = Math.max(0, Math.floor((I[3] - Q) / A.resolucao)), a = Math.min(A.altura, Math.ceil((I[3] - C) / A.resolucao));
		return t > e && a > E ? {
			x0: e,
			y0: E,
			x1: t,
			y1: a
		} : null;
	}
	const DQ = /* @__PURE__ */ new Set([
		3857,
		102113,
		900913
	]);
	var wQ = class extends zi {
		constructor(A, I) {
			super(A), this.cabecalho = I && "object" == typeof I ? I : {};
		}
		async request({ headers: A, signal: I } = {}) {
			const g = await fetch(this.url, {
				headers: {
					...A,
					...this.cabecalho
				},
				signal: I
			});
			return {
				get ok() {
					return g.ok;
				},
				get status() {
					return g.status;
				},
				getHeader: (A) => g.headers.get(A) || void 0,
				getData: () => g.arrayBuffer()
			};
		}
	};
	function lQ(A, I) {
		return Object.assign(new Error(I), { codigo: A });
	}
	async function cQ(A, { caixa: I, geometria: g = null, banda: B = 0, semDado: C = null, teto: i = 65536 }) {
		const { niveis: Q, bbox: e } = await async function(A) {
			const I = await A.getImage(0);
			let g;
			try {
				g = I.getGeoKeys?.()?.ProjectedCSTypeGeoKey;
			} catch {
				g = void 0;
			}
			if (void 0 !== g && !DQ.has(g)) throw lQ("projecao", `o arquivo está em EPSG:${g}, e não em EPSG:3857`);
			const B = I.getBoundingBox(), [C] = I.getResolution(), i = I.getWidth(), Q = await A.getImageCount(), e = [];
			for (let t = 0; t < Q; t++) {
				const g = 0 === t ? I : await A.getImage(t), B = g.fileDirectory;
				4 & (B?.hasTag?.("NewSubfileType") ? B.getValue("NewSubfileType") : 0) || e.push({
					img: g,
					largura: g.getWidth(),
					altura: g.getHeight(),
					resolucao: Math.abs(C) * (i / g.getWidth())
				});
			}
			return {
				niveis: e,
				bbox: B
			};
		}(A), t = function(A, I, g, B = 4194304) {
			const C = A.map((A, I) => ({
				n: A,
				indice: I
			})).sort((A, I) => A.n.resolucao - I.n.resolucao);
			let i = null;
			for (const { n: Q, indice: e } of C) {
				const A = hQ(Q, I, g);
				if (!A) return null;
				if (i = {
					indice: e,
					janela: A
				}, (A.x1 - A.x0) * (A.y1 - A.y0) <= B) return i;
			}
			return i;
		}(Q, e, I);
		if (!t) throw lQ("fora", "a área fica fora da camada");
		const E = Q[t.indice];
		if (B >= (E.img.getSamplesPerPixel?.() ?? 1 / 0)) throw lQ("banda", `o arquivo não tem a banda ${B + 1}`);
		const { x0: a, y0: s, x1: o, y1: r } = t.janela, [n] = await E.img.readRasters({
			window: [
				a,
				s,
				o,
				r
			],
			samples: [B]
		}), h = E.img.getGDALNoData?.(), D = E.resolucao;
		return function({ valores: A, largura: I, altura: g, x0: B, y0: C, res: i, semDado: Q = null }, e) {
			const t = Number.isFinite(Q);
			return function(A, { caixa: I, geometria: g = null, teto: B = 65536 }) {
				const C = (I.sul + I.norte) / 2, i = Math.cos(C * oQ), Q = {
					valores: /* @__PURE__ */ new Float32Array(0),
					passo: 1,
					pixelM: A.res * i,
					resolucaoM: A.res * i,
					lidos: 0
				}, [e, t] = rQ(I.oeste, I.sul), [E, a] = rQ(I.leste, I.norte), s = Math.max(0, Math.ceil((e - A.x0) / A.res - .5)), o = Math.min(A.colunas - 1, Math.floor((E - A.x0) / A.res - .5)), r = Math.max(0, Math.ceil((A.y0 - a) / A.res - .5)), n = Math.min(A.linhas - 1, Math.floor((A.y0 - t) / A.res - .5));
				if (o < s || n < r) return Q;
				const h = o - s + 1, D = n - r + 1, w = Number.isFinite(B) && B >= 1 ? Math.floor(B) : 65536, l = (A) => Math.ceil(h / A) * Math.ceil(D / A);
				let c = Math.max(1, Math.ceil(Math.sqrt(h * D / w)));
				for (; l(c) > w;) c += 1;
				const y = s + Math.floor((h - 1) % c / 2), d = r + Math.floor((D - 1) % c / 2), f = new Float32Array(l(c));
				let S = 0, G = 0;
				for (let N = d; N <= n; N += c) {
					const I = A.y0 - (N + .5) * A.res, B = g ? nQ(0, I)[1] : 0;
					for (let C = y; C <= o; C += c) {
						if (g && !aQ([(A.x0 + (C + .5) * A.res) / sQ / oQ, B], g)) continue;
						G += 1;
						const I = A.valor(C, N);
						Number.isFinite(I) && (f[S++] = I);
					}
				}
				return {
					valores: f.slice(0, S),
					passo: c,
					pixelM: A.res * i,
					resolucaoM: A.res * c * i,
					lidos: G
				};
			}({
				x0: B,
				y0: C,
				res: i,
				colunas: I,
				linhas: g,
				valor(g, B) {
					const C = A[B * I + g];
					return t && C === Q ? NaN : C;
				}
			}, e);
		}({
			valores: n,
			largura: o - a,
			altura: r - s,
			x0: e[0] + a * D,
			y0: e[3] - s * D,
			res: D,
			semDado: Number.isFinite(C) ? C : Number.isFinite(h) ? h : null
		}, {
			caixa: I,
			geometria: g,
			teto: i
		});
	}
	"undefined" != typeof self && "function" == typeof self.postMessage && "undefined" == typeof window && (self.onmessage = async ({ data: A }) => {
		try {
			const I = await cQ(await async function(A, I = {}, g) {
				return eQ.fromSource(function(A, { headers: I = {}, maxRanges: g = 0, allowFullFile: B = !1, ...C } = {}) {
					return function(A, { blockSize: I, cacheSize: g }) {
						return void 0 === I ? A : new ji(A, {
							blockSize: I,
							cacheSize: g
						});
					}(new Wi(A, {
						headers: I,
						maxRanges: g,
						allowFullFile: B
					}), C);
				}(A, I), void 0, g);
			}(new wQ(A.url, A.cabecalho), { blockSize: 65536 }), A);
			self.postMessage({
				tipo: "pronto",
				...I
			}, [I.valores.buffer]);
		} catch (I) {
			self.postMessage({
				tipo: "erro",
				mensagem: I?.message ?? String(I),
				codigo: I?.codigo
			});
		}
	});
})();
